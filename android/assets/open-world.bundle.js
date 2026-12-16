(()=>{var IH=Object.create;var{getPrototypeOf:_H,defineProperty:A$,getOwnPropertyNames:kH}=Object;var zH=Object.prototype.hasOwnProperty;var MW=(J,Q,$)=>{$=J!=null?IH(_H(J)):{};let Z=Q||!J||!J.__esModule?A$($,"default",{value:J,enumerable:!0}):$;for(let K of kH(J))if(!zH.call(Z,K))A$(Z,K,{get:()=>J[K],enumerable:!0});return Z};var CH=(J,Q)=>()=>(Q||J((Q={exports:{}}).exports,Q),Q.exports);var d7=(J,Q)=>{for(var $ in Q)A$(J,$,{get:Q[$],enumerable:!0,configurable:!0,set:(Z)=>Q[$]=()=>Z})};var rK=CH((dO,aK)=>{var NJ={};NJ.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};NJ.localCName=NJ.generateIdentifier();NJ.splitLines=function(J){return J.trim().split(`
`).map((Q)=>Q.trim())};NJ.splitSections=function(J){return J.split(`
m=`).map(($,Z)=>(Z>0?"m="+$:$).trim()+`\r
`)};NJ.getDescription=function(J){let Q=NJ.splitSections(J);return Q&&Q[0]};NJ.getMediaSections=function(J){let Q=NJ.splitSections(J);return Q.shift(),Q};NJ.matchPrefix=function(J,Q){return NJ.splitLines(J).filter(($)=>$.indexOf(Q)===0)};NJ.parseCandidate=function(J){let Q;if(J.indexOf("a=candidate:")===0)Q=J.substring(12).split(" ");else Q=J.substring(10).split(" ");let $={foundation:Q[0],component:{1:"rtp",2:"rtcp"}[Q[1]]||Q[1],protocol:Q[2].toLowerCase(),priority:parseInt(Q[3],10),ip:Q[4],address:Q[4],port:parseInt(Q[5],10),type:Q[7]};for(let Z=8;Z<Q.length;Z+=2)switch(Q[Z]){case"raddr":$.relatedAddress=Q[Z+1];break;case"rport":$.relatedPort=parseInt(Q[Z+1],10);break;case"tcptype":$.tcpType=Q[Z+1];break;case"ufrag":$.ufrag=Q[Z+1],$.usernameFragment=Q[Z+1];break;default:if($[Q[Z]]===void 0)$[Q[Z]]=Q[Z+1];break}return $};NJ.writeCandidate=function(J){let Q=[];Q.push(J.foundation);let $=J.component;if($==="rtp")Q.push(1);else if($==="rtcp")Q.push(2);else Q.push($);Q.push(J.protocol.toUpperCase()),Q.push(J.priority),Q.push(J.address||J.ip),Q.push(J.port);let Z=J.type;if(Q.push("typ"),Q.push(Z),Z!=="host"&&J.relatedAddress&&J.relatedPort!==void 0)Q.push("raddr"),Q.push(J.relatedAddress),Q.push("rport"),Q.push(J.relatedPort);if(J.tcpType&&J.protocol.toLowerCase()==="tcp")Q.push("tcptype"),Q.push(J.tcpType);if(J.usernameFragment||J.ufrag)Q.push("ufrag"),Q.push(J.usernameFragment||J.ufrag);return"candidate:"+Q.join(" ")};NJ.parseIceOptions=function(J){return J.substring(14).split(" ")};NJ.parseRtpMap=function(J){let Q=J.substring(9).split(" "),$={payloadType:parseInt(Q.shift(),10)};return Q=Q[0].split("/"),$.name=Q[0],$.clockRate=parseInt(Q[1],10),$.channels=Q.length===3?parseInt(Q[2],10):1,$.numChannels=$.channels,$};NJ.writeRtpMap=function(J){let Q=J.payloadType;if(J.preferredPayloadType!==void 0)Q=J.preferredPayloadType;let $=J.channels||J.numChannels||1;return"a=rtpmap:"+Q+" "+J.name+"/"+J.clockRate+($!==1?"/"+$:"")+`\r
`};NJ.parseExtmap=function(J){let Q=J.substring(9).split(" ");return{id:parseInt(Q[0],10),direction:Q[0].indexOf("/")>0?Q[0].split("/")[1]:"sendrecv",uri:Q[1],attributes:Q.slice(2).join(" ")}};NJ.writeExtmap=function(J){return"a=extmap:"+(J.id||J.preferredId)+(J.direction&&J.direction!=="sendrecv"?"/"+J.direction:"")+" "+J.uri+(J.attributes?" "+J.attributes:"")+`\r
`};NJ.parseFmtp=function(J){let Q={},$=J.substring(J.indexOf(" ")+1).split(";");for(let Z=0;Z<$.length;Z++){let[K,...W]=$[Z].trim().split("=");Q[K.trim()]=W.length?W.join("="):void 0}return Q};NJ.writeFmtp=function(J){let Q="",$=J.payloadType;if(J.preferredPayloadType!==void 0)$=J.preferredPayloadType;if(J.parameters&&Object.keys(J.parameters).length){let Z=[];Object.keys(J.parameters).forEach((K)=>{if(J.parameters[K]!==void 0)Z.push(K+"="+J.parameters[K]);else Z.push(K)}),Q+="a=fmtp:"+$+" "+Z.join(";")+`\r
`}return Q};NJ.parseRtcpFb=function(J){let Q=J.substring(J.indexOf(" ")+1).split(" ");return{type:Q.shift(),parameter:Q.join(" ")}};NJ.writeRtcpFb=function(J){let Q="",$=J.payloadType;if(J.preferredPayloadType!==void 0)$=J.preferredPayloadType;if(J.rtcpFeedback&&J.rtcpFeedback.length)J.rtcpFeedback.forEach((Z)=>{Q+="a=rtcp-fb:"+$+" "+Z.type+(Z.parameter&&Z.parameter.length?" "+Z.parameter:"")+`\r
`});return Q};NJ.parseSsrcMedia=function(J){let Q=J.indexOf(" "),$={ssrc:parseInt(J.substring(7,Q),10)},Z=J.indexOf(":",Q);if(Z>-1)$.attribute=J.substring(Q+1,Z),$.value=J.substring(Z+1);else $.attribute=J.substring(Q+1);return $};NJ.parseSsrcGroup=function(J){let Q=J.substring(13).split(" ");return{semantics:Q.shift(),ssrcs:Q.map(($)=>parseInt($,10))}};NJ.getMid=function(J){let Q=NJ.matchPrefix(J,"a=mid:")[0];if(Q)return Q.substring(6)};NJ.parseFingerprint=function(J){let Q=J.substring(14).split(" ");return{algorithm:Q[0].toLowerCase(),value:Q[1].toUpperCase()}};NJ.getDtlsParameters=function(J,Q){return{role:"auto",fingerprints:NJ.matchPrefix(J+Q,"a=fingerprint:").map(NJ.parseFingerprint)}};NJ.writeDtlsParameters=function(J,Q){let $="a=setup:"+Q+`\r
`;return J.fingerprints.forEach((Z)=>{$+="a=fingerprint:"+Z.algorithm+" "+Z.value+`\r
`}),$};NJ.parseCryptoLine=function(J){let Q=J.substring(9).split(" ");return{tag:parseInt(Q[0],10),cryptoSuite:Q[1],keyParams:Q[2],sessionParams:Q.slice(3)}};NJ.writeCryptoLine=function(J){return"a=crypto:"+J.tag+" "+J.cryptoSuite+" "+(typeof J.keyParams==="object"?NJ.writeCryptoKeyParams(J.keyParams):J.keyParams)+(J.sessionParams?" "+J.sessionParams.join(" "):"")+`\r
`};NJ.parseCryptoKeyParams=function(J){if(J.indexOf("inline:")!==0)return null;let Q=J.substring(7).split("|");return{keyMethod:"inline",keySalt:Q[0],lifeTime:Q[1],mkiValue:Q[2]?Q[2].split(":")[0]:void 0,mkiLength:Q[2]?Q[2].split(":")[1]:void 0}};NJ.writeCryptoKeyParams=function(J){return J.keyMethod+":"+J.keySalt+(J.lifeTime?"|"+J.lifeTime:"")+(J.mkiValue&&J.mkiLength?"|"+J.mkiValue+":"+J.mkiLength:"")};NJ.getCryptoParameters=function(J,Q){return NJ.matchPrefix(J+Q,"a=crypto:").map(NJ.parseCryptoLine)};NJ.getIceParameters=function(J,Q){let $=NJ.matchPrefix(J+Q,"a=ice-ufrag:")[0],Z=NJ.matchPrefix(J+Q,"a=ice-pwd:")[0];if(!($&&Z))return null;return{usernameFragment:$.substring(12),password:Z.substring(10)}};NJ.writeIceParameters=function(J){let Q="a=ice-ufrag:"+J.usernameFragment+`\r
a=ice-pwd:`+J.password+`\r
`;if(J.iceLite)Q+=`a=ice-lite\r
`;return Q};NJ.parseRtpParameters=function(J){let Q={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},Z=NJ.splitLines(J)[0].split(" ");Q.profile=Z[2];for(let W=3;W<Z.length;W++){let Y=Z[W],H=NJ.matchPrefix(J,"a=rtpmap:"+Y+" ")[0];if(H){let U=NJ.parseRtpMap(H),X=NJ.matchPrefix(J,"a=fmtp:"+Y+" ");switch(U.parameters=X.length?NJ.parseFmtp(X[0]):{},U.rtcpFeedback=NJ.matchPrefix(J,"a=rtcp-fb:"+Y+" ").map(NJ.parseRtcpFb),Q.codecs.push(U),U.name.toUpperCase()){case"RED":case"ULPFEC":Q.fecMechanisms.push(U.name.toUpperCase());break;default:break}}}NJ.matchPrefix(J,"a=extmap:").forEach((W)=>{Q.headerExtensions.push(NJ.parseExtmap(W))});let K=NJ.matchPrefix(J,"a=rtcp-fb:* ").map(NJ.parseRtcpFb);return Q.codecs.forEach((W)=>{K.forEach((Y)=>{if(!W.rtcpFeedback.find((U)=>{return U.type===Y.type&&U.parameter===Y.parameter}))W.rtcpFeedback.push(Y)})}),Q};NJ.writeRtpDescription=function(J,Q){let $="";$+="m="+J+" ",$+=Q.codecs.length>0?"9":"0",$+=" "+(Q.profile||"UDP/TLS/RTP/SAVPF")+" ",$+=Q.codecs.map((K)=>{if(K.preferredPayloadType!==void 0)return K.preferredPayloadType;return K.payloadType}).join(" ")+`\r
`,$+=`c=IN IP4 0.0.0.0\r
`,$+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,Q.codecs.forEach((K)=>{$+=NJ.writeRtpMap(K),$+=NJ.writeFmtp(K),$+=NJ.writeRtcpFb(K)});let Z=0;if(Q.codecs.forEach((K)=>{if(K.maxptime>Z)Z=K.maxptime}),Z>0)$+="a=maxptime:"+Z+`\r
`;if(Q.headerExtensions)Q.headerExtensions.forEach((K)=>{$+=NJ.writeExtmap(K)});return $};NJ.parseRtpEncodingParameters=function(J){let Q=[],$=NJ.parseRtpParameters(J),Z=$.fecMechanisms.indexOf("RED")!==-1,K=$.fecMechanisms.indexOf("ULPFEC")!==-1,W=NJ.matchPrefix(J,"a=ssrc:").map((q)=>NJ.parseSsrcMedia(q)).filter((q)=>q.attribute==="cname"),Y=W.length>0&&W[0].ssrc,H,U=NJ.matchPrefix(J,"a=ssrc-group:FID").map((q)=>{return q.substring(17).split(" ").map((N)=>parseInt(N,10))});if(U.length>0&&U[0].length>1&&U[0][0]===Y)H=U[0][1];if($.codecs.forEach((q)=>{if(q.name.toUpperCase()==="RTX"&&q.parameters.apt){let G={ssrc:Y,codecPayloadType:parseInt(q.parameters.apt,10)};if(Y&&H)G.rtx={ssrc:H};if(Q.push(G),Z)G=JSON.parse(JSON.stringify(G)),G.fec={ssrc:Y,mechanism:K?"red+ulpfec":"red"},Q.push(G)}}),Q.length===0&&Y)Q.push({ssrc:Y});let X=NJ.matchPrefix(J,"b=");if(X.length){if(X[0].indexOf("b=TIAS:")===0)X=parseInt(X[0].substring(7),10);else if(X[0].indexOf("b=AS:")===0)X=parseInt(X[0].substring(5),10)*1000*0.95-16000;else X=void 0;Q.forEach((q)=>{q.maxBitrate=X})}return Q};NJ.parseRtcpParameters=function(J){let Q={},$=NJ.matchPrefix(J,"a=ssrc:").map((W)=>NJ.parseSsrcMedia(W)).filter((W)=>W.attribute==="cname")[0];if($)Q.cname=$.value,Q.ssrc=$.ssrc;let Z=NJ.matchPrefix(J,"a=rtcp-rsize");Q.reducedSize=Z.length>0,Q.compound=Z.length===0;let K=NJ.matchPrefix(J,"a=rtcp-mux");return Q.mux=K.length>0,Q};NJ.writeRtcpParameters=function(J){let Q="";if(J.reducedSize)Q+=`a=rtcp-rsize\r
`;if(J.mux)Q+=`a=rtcp-mux\r
`;if(J.ssrc!==void 0&&J.cname)Q+="a=ssrc:"+J.ssrc+" cname:"+J.cname+`\r
`;return Q};NJ.parseMsid=function(J){let Q,$=NJ.matchPrefix(J,"a=msid:");if($.length===1)return Q=$[0].substring(7).split(" "),{stream:Q[0],track:Q[1]};let Z=NJ.matchPrefix(J,"a=ssrc:").map((K)=>NJ.parseSsrcMedia(K)).filter((K)=>K.attribute==="msid");if(Z.length>0)return Q=Z[0].value.split(" "),{stream:Q[0],track:Q[1]}};NJ.parseSctpDescription=function(J){let Q=NJ.parseMLine(J),$=NJ.matchPrefix(J,"a=max-message-size:"),Z;if($.length>0)Z=parseInt($[0].substring(19),10);if(isNaN(Z))Z=65536;let K=NJ.matchPrefix(J,"a=sctp-port:");if(K.length>0)return{port:parseInt(K[0].substring(12),10),protocol:Q.fmt,maxMessageSize:Z};let W=NJ.matchPrefix(J,"a=sctpmap:");if(W.length>0){let Y=W[0].substring(10).split(" ");return{port:parseInt(Y[0],10),protocol:Y[1],maxMessageSize:Z}}};NJ.writeSctpDescription=function(J,Q){let $=[];if(J.protocol!=="DTLS/SCTP")$=["m="+J.kind+" 9 "+J.protocol+" "+Q.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+Q.port+`\r
`];else $=["m="+J.kind+" 9 "+J.protocol+" "+Q.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+Q.port+" "+Q.protocol+` 65535\r
`];if(Q.maxMessageSize!==void 0)$.push("a=max-message-size:"+Q.maxMessageSize+`\r
`);return $.join("")};NJ.generateSessionId=function(){return Math.random().toString().substr(2,22)};NJ.writeSessionBoilerplate=function(J,Q,$){let Z,K=Q!==void 0?Q:2;if(J)Z=J;else Z=NJ.generateSessionId();return`v=0\r
o=`+($||"thisisadapterortc")+" "+Z+" "+K+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};NJ.getDirection=function(J,Q){let $=NJ.splitLines(J);for(let Z=0;Z<$.length;Z++)switch($[Z]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return $[Z].substring(2);default:}if(Q)return NJ.getDirection(Q);return"sendrecv"};NJ.getKind=function(J){return NJ.splitLines(J)[0].split(" ")[0].substring(2)};NJ.isRejected=function(J){return J.split(" ",2)[1]==="0"};NJ.parseMLine=function(J){let $=NJ.splitLines(J)[0].substring(2).split(" ");return{kind:$[0],port:parseInt($[1],10),protocol:$[2],fmt:$.slice(3).join(" ")}};NJ.parseOLine=function(J){let $=NJ.matchPrefix(J,"o=")[0].substring(2).split(" ");return{username:$[0],sessionId:$[1],sessionVersion:parseInt($[2],10),netType:$[3],addressType:$[4],address:$[5]}};NJ.isValidSDP=function(J){if(typeof J!=="string"||J.length===0)return!1;let Q=NJ.splitLines(J);for(let $=0;$<Q.length;$++)if(Q[$].length<2||Q[$].charAt(1)!=="=")return!1;return!0};if(typeof aK==="object")aK.exports=NJ});var iW="187";var oW=0,s$=1,aW=2;var Z7=1,rW=2,w6=3,f6=0,P9=1,G9=2,i8=0,K7=1,i$=2,o$=3,a$=4,tW=5;var v6=100,eW=101,JY=102,QY=103,$Y=104,ZY=200,KY=201,WY=202,YY=203,XY=204,HY=205,UY=206,qY=207,GY=208,NY=209,EY=210,FY=211,OY=212,RY=213,VY=214,LY=0,MY=1,DY=2,r$=3,BY=4,AY=5,IY=6,_Y=7,kY=0,zY=1,CY=2,$8=0,t$=1,e$=2,JZ=3,W7=4,QZ=5,$Z=6,ZZ=7;var Y7=301,y6=302,VQ=303,LQ=304,X7=1000,MQ=1001,PY=1002,j8=1003,TY=1004;var H7=1005;var m9=1006,DQ=1007;var w8=1008;var o9=1009,SY=1010,jY=1011,U7=1012,KZ=1013,f8=1014,V8=1015,Z8=1016,WZ=1017,YZ=1018,o8=1020,wY=35902,fY=35899,vY=1021,yY=1022,L8=1023,h6=1026,v8=1027,hY=1028,XZ=1029,a8=1030,HZ=1031;var UZ=1033,BQ=33776,AQ=33777,IQ=33778,_Q=33779,qZ=35840,GZ=35841,NZ=35842,EZ=35843,FZ=36196,OZ=37492,RZ=37496,VZ=37488,LZ=37489,kQ=37490,MZ=37491,DZ=37808,BZ=37809,AZ=37810,IZ=37811,_Z=37812,kZ=37813,zZ=37814,CZ=37815,PZ=37816,TZ=37817,SZ=37818,jZ=37819,wZ=37820,fZ=37821,vZ=36492,yZ=36494,hZ=36495,xZ=36283,bZ=36284,zQ=36285,gZ=36286;var pZ=0,xY=1,r8="",t8="srgb",mZ="srgb-linear",uZ="linear",P0="srgb";var bY=512,gY=513,pY=514,lZ=515,mY=516,uY=517,dZ=518,cZ=519;var nZ="300 es",sZ=2000;function PH(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}function TH(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function J7(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function lY(){let J=J7("canvas");return J.style.display="block",J}var DW={},j6=null;function Q7(...J){let Q="THREE."+J.shift();if(j6)j6("log",Q,...J);else console.log(Q,...J)}function dY(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let $=J[1];if($&&$.isStackTrace)J[0]+=" "+$.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function sJ(...J){J=dY(J);let Q="THREE."+J.shift();if(j6)j6("warn",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.warn($.getError(Q));else console.warn(Q,...J)}}function iJ(...J){J=dY(J);let Q="THREE."+J.shift();if(j6)j6("error",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.error($.getError(Q));else console.error(Q,...J)}}function e6(...J){let Q=J.join(" ");if(Q in DW)return;DW[Q]=!0,sJ(...J)}function cY(J,Q,$){return new Promise(function(Z,K){function W(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:K();break;case J.TIMEOUT_EXPIRED:setTimeout(W,$);break;default:Z()}}setTimeout(W,$)})}var nY={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class M8{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){let $=this._listeners;if($===void 0)return!1;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){let $=this._listeners;if($===void 0)return;let Z=$[J];if(Z!==void 0){let K=Z.indexOf(Q);if(K!==-1)Z.splice(K,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let $=Q[J.type];if($!==void 0){J.target=this;let Z=$.slice(0);for(let K=0,W=Z.length;K<W;K++)Z[K].call(this,J);J.target=null}}}var U9=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var I$=Math.PI/180,RQ=180/Math.PI;function e8(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,Z=Math.random()*4294967295|0;return(U9[J&255]+U9[J>>8&255]+U9[J>>16&255]+U9[J>>24&255]+"-"+U9[Q&255]+U9[Q>>8&255]+"-"+U9[Q>>16&15|64]+U9[Q>>24&255]+"-"+U9[$&63|128]+U9[$>>8&255]+"-"+U9[$>>16&255]+U9[$>>24&255]+U9[Z&255]+U9[Z>>8&255]+U9[Z>>16&255]+U9[Z>>24&255]).toLowerCase()}function U0(J,Q,$){return Math.max(Q,Math.min($,J))}function SH(J,Q){return(J%Q+Q)%Q}function _$(J,Q,$){return(1-$)*J+$*Q}function sY(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function CQ(J){switch(J.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function iY(J,Q){if(Q.constructor===Float32Array)return J;let $=CQ(Q);if($===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(J/$,-1)}function oY(J,Q){if(Q.constructor===Float32Array)return J;let $=CQ(Q);if($===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(J*$)}class bJ{static{this.prototype.isVector2=!0}constructor(J=0,Q=0){this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw new Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,Z=J.elements;return this.x=Z[0]*Q+Z[3]*$+Z[6],this.y=Z[1]*Q+Z[4]*$+Z[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=U0(this.x,J.x,Q.x),this.y=U0(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=U0(this.x,J,Q),this.y=U0(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(U0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(U0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),K=this.x-J.x,W=this.y-J.y;return this.x=K*$-W*Z+J.x,this.y=K*Z+W*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class D8{constructor(J=0,Q=0,$=0,Z=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=Z}static slerpFlat(J,Q,$,Z,K,W,Y){let H=$[Z+0],U=$[Z+1],X=$[Z+2],q=$[Z+3],G=K[W+0],N=K[W+1],O=K[W+2],V=K[W+3];if(q!==V||H!==G||U!==N||X!==O){let A=H*G+U*N+X*O+q*V;if(A<0)G=-G,N=-N,O=-O,V=-V,A=-A;let F=1-Y;if(A<0.9995){let E=Math.acos(A),_=Math.sin(E);F=Math.sin(F*E)/_,Y=Math.sin(Y*E)/_,H=H*F+G*Y,U=U*F+N*Y,X=X*F+O*Y,q=q*F+V*Y}else{H=H*F+G*Y,U=U*F+N*Y,X=X*F+O*Y,q=q*F+V*Y;let E=1/Math.sqrt(H*H+U*U+X*X+q*q);H*=E,U*=E,X*=E,q*=E}}J[Q]=H,J[Q+1]=U,J[Q+2]=X,J[Q+3]=q}static multiplyQuaternionsFlat(J,Q,$,Z,K,W){let Y=$[Z],H=$[Z+1],U=$[Z+2],X=$[Z+3],q=K[W],G=K[W+1],N=K[W+2],O=K[W+3];return J[Q]=Y*O+X*q+H*N-U*G,J[Q+1]=H*O+X*G+U*q-Y*N,J[Q+2]=U*O+X*N+Y*G-H*q,J[Q+3]=X*O-Y*q-H*G-U*N,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,Z){return this._x=J,this._y=Q,this._z=$,this._w=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:Z,_z:K,_order:W}=J,Y=Math.cos,H=Math.sin,U=Y($/2),X=Y(Z/2),q=Y(K/2),G=H($/2),N=H(Z/2),O=H(K/2);switch(W){case"XYZ":this._x=G*X*q+U*N*O,this._y=U*N*q-G*X*O,this._z=U*X*O+G*N*q,this._w=U*X*q-G*N*O;break;case"YXZ":this._x=G*X*q+U*N*O,this._y=U*N*q-G*X*O,this._z=U*X*O-G*N*q,this._w=U*X*q+G*N*O;break;case"ZXY":this._x=G*X*q-U*N*O,this._y=U*N*q+G*X*O,this._z=U*X*O+G*N*q,this._w=U*X*q-G*N*O;break;case"ZYX":this._x=G*X*q-U*N*O,this._y=U*N*q+G*X*O,this._z=U*X*O-G*N*q,this._w=U*X*q+G*N*O;break;case"YZX":this._x=G*X*q+U*N*O,this._y=U*N*q+G*X*O,this._z=U*X*O-G*N*q,this._w=U*X*q-G*N*O;break;case"XZY":this._x=G*X*q-U*N*O,this._y=U*N*q-G*X*O,this._z=U*X*O+G*N*q,this._w=U*X*q+G*N*O;break;default:sJ("Quaternion: .setFromEuler() encountered an unknown order: "+W)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,Z=Math.sin($);return this._x=J.x*Z,this._y=J.y*Z,this._z=J.z*Z,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],Z=Q[4],K=Q[8],W=Q[1],Y=Q[5],H=Q[9],U=Q[2],X=Q[6],q=Q[10],G=$+Y+q;if(G>0){let N=0.5/Math.sqrt(G+1);this._w=0.25/N,this._x=(X-H)*N,this._y=(K-U)*N,this._z=(W-Z)*N}else if($>Y&&$>q){let N=2*Math.sqrt(1+$-Y-q);this._w=(X-H)/N,this._x=0.25*N,this._y=(Z+W)/N,this._z=(K+U)/N}else if(Y>q){let N=2*Math.sqrt(1+Y-$-q);this._w=(K-U)/N,this._x=(Z+W)/N,this._y=0.25*N,this._z=(H+X)/N}else{let N=2*Math.sqrt(1+q-$-Y);this._w=(W-Z)/N,this._x=(K+U)/N,this._y=(H+X)/N,this._z=0.25*N}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<0.00000001)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(U0(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let Z=Math.min(1,Q/$);return this.slerp(J,Z),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:Z,_z:K,_w:W}=J,Y=Q._x,H=Q._y,U=Q._z,X=Q._w;return this._x=$*X+W*Y+Z*U-K*H,this._y=Z*X+W*H+K*Y-$*U,this._z=K*X+W*U+$*H-Z*Y,this._w=W*X-$*Y-Z*H-K*U,this._onChangeCallback(),this}slerp(J,Q){let{_x:$,_y:Z,_z:K,_w:W}=J,Y=this.dot(J);if(Y<0)$=-$,Z=-Z,K=-K,W=-W,Y=-Y;let H=1-Q;if(Y<0.9995){let U=Math.acos(Y),X=Math.sin(U);H=Math.sin(H*U)/X,Q=Math.sin(Q*U)/X,this._x=this._x*H+$*Q,this._y=this._y*H+Z*Q,this._z=this._z*H+K*Q,this._w=this._w*H+W*Q,this._onChangeCallback()}else this._x=this._x*H+$*Q,this._y=this._y*H+Z*Q,this._z=this._z*H+K*Q,this._w=this._w*H+W*Q,this.normalize();return this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),Z=Math.sqrt(1-$),K=Math.sqrt($);return this.set(Z*Math.sin(J),Z*Math.cos(J),K*Math.sin(Q),K*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class x{static{this.prototype.isVector3=!0}constructor(J=0,Q=0,$=0){this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw new Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(BW.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(BW.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements;return this.x=K[0]*Q+K[3]*$+K[6]*Z,this.y=K[1]*Q+K[4]*$+K[7]*Z,this.z=K[2]*Q+K[5]*$+K[8]*Z,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements,W=1/(K[3]*Q+K[7]*$+K[11]*Z+K[15]);return this.x=(K[0]*Q+K[4]*$+K[8]*Z+K[12])*W,this.y=(K[1]*Q+K[5]*$+K[9]*Z+K[13])*W,this.z=(K[2]*Q+K[6]*$+K[10]*Z+K[14])*W,this}applyQuaternion(J){let Q=this.x,$=this.y,Z=this.z,K=J.x,W=J.y,Y=J.z,H=J.w,U=2*(W*Z-Y*$),X=2*(Y*Q-K*Z),q=2*(K*$-W*Q);return this.x=Q+H*U+W*q-Y*X,this.y=$+H*X+Y*U-K*q,this.z=Z+H*q+K*X-W*U,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements;return this.x=K[0]*Q+K[4]*$+K[8]*Z,this.y=K[1]*Q+K[5]*$+K[9]*Z,this.z=K[2]*Q+K[6]*$+K[10]*Z,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=U0(this.x,J.x,Q.x),this.y=U0(this.y,J.y,Q.y),this.z=U0(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=U0(this.x,J,Q),this.y=U0(this.y,J,Q),this.z=U0(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(U0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:Z,z:K}=J,W=Q.x,Y=Q.y,H=Q.z;return this.x=Z*H-K*Y,this.y=K*W-$*H,this.z=$*Y-Z*W,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return k$.copy(this).projectOnVector(J),this.sub(k$)}reflect(J){return this.sub(k$.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(U0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,Z=this.z-J.z;return Q*Q+$*$+Z*Z}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let Z=Math.sin(Q)*J;return this.x=Z*Math.sin($),this.y=Math.cos(Q)*J,this.z=Z*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),Z=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=Z,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var k$=new x,BW=new D8;class aJ{static{this.prototype.isMatrix3=!0}constructor(J,Q,$,Z,K,W,Y,H,U){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,K,W,Y,H,U)}set(J,Q,$,Z,K,W,Y,H,U){let X=this.elements;return X[0]=J,X[1]=Z,X[2]=Y,X[3]=Q,X[4]=K,X[5]=H,X[6]=$,X[7]=W,X[8]=U,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,K=this.elements,W=$[0],Y=$[3],H=$[6],U=$[1],X=$[4],q=$[7],G=$[2],N=$[5],O=$[8],V=Z[0],A=Z[3],F=Z[6],E=Z[1],_=Z[4],k=Z[7],I=Z[2],P=Z[5],w=Z[8];return K[0]=W*V+Y*E+H*I,K[3]=W*A+Y*_+H*P,K[6]=W*F+Y*k+H*w,K[1]=U*V+X*E+q*I,K[4]=U*A+X*_+q*P,K[7]=U*F+X*k+q*w,K[2]=G*V+N*E+O*I,K[5]=G*A+N*_+O*P,K[8]=G*F+N*k+O*w,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],W=J[4],Y=J[5],H=J[6],U=J[7],X=J[8];return Q*W*X-Q*Y*U-$*K*X+$*Y*H+Z*K*U-Z*W*H}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],W=J[4],Y=J[5],H=J[6],U=J[7],X=J[8],q=X*W-Y*U,G=Y*H-X*K,N=U*K-W*H,O=Q*q+$*G+Z*N;if(O===0)return this.set(0,0,0,0,0,0,0,0,0);let V=1/O;return J[0]=q*V,J[1]=(Z*U-X*$)*V,J[2]=(Y*$-Z*W)*V,J[3]=G*V,J[4]=(X*Q-Z*H)*V,J[5]=(Z*K-Y*Q)*V,J[6]=N*V,J[7]=($*H-U*Q)*V,J[8]=(W*Q-$*K)*V,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,Z,K,W,Y){let H=Math.cos(K),U=Math.sin(K);return this.set($*H,$*U,-$*(H*W+U*Y)+W+J,-Z*U,Z*H,-Z*(-U*W+H*Y)+Y+Q,0,0,1),this}scale(J,Q){return e6("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(z$.makeScale(J,Q)),this}rotate(J){return e6("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(z$.makeRotation(-J)),this}translate(J,Q){return e6("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(z$.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<9;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var z$=new aJ,AW=new aJ().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),IW=new aJ().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function jH(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(K,W,Y){if(this.enabled===!1||W===Y||!W||!Y)return K;if(this.spaces[W].transfer==="srgb")K.r=O8(K.r),K.g=O8(K.g),K.b=O8(K.b);if(this.spaces[W].primaries!==this.spaces[Y].primaries)K.applyMatrix3(this.spaces[W].toXYZ),K.applyMatrix3(this.spaces[Y].fromXYZ);if(this.spaces[Y].transfer==="srgb")K.r=S6(K.r),K.g=S6(K.g),K.b=S6(K.b);return K},workingToColorSpace:function(K,W){return this.convert(K,this.workingColorSpace,W)},colorSpaceToWorking:function(K,W){return this.convert(K,W,this.workingColorSpace)},getPrimaries:function(K){return this.spaces[K].primaries},getTransfer:function(K){if(K==="")return"linear";return this.spaces[K].transfer},getToneMappingMode:function(K){return this.spaces[K].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(K,W=this.workingColorSpace){return K.fromArray(this.spaces[W].luminanceCoefficients)},define:function(K){Object.assign(this.spaces,K)},_getMatrix:function(K,W,Y){return K.copy(this.spaces[Y].fromXYZ).multiply(this.spaces[W].toXYZ)},_getDrawingBufferColorSpace:function(K){return this.spaces[K].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(K=this.workingColorSpace){return this.spaces[K].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],Z=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:Z,transfer:"linear",toXYZ:AW,fromXYZ:IW,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:Z,transfer:"srgb",toXYZ:AW,fromXYZ:IW,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var H0=jH();function O8(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function S6(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var E6;class iZ{static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement==="undefined")return J.src;let $;if(J instanceof HTMLCanvasElement)$=J;else{if(E6===void 0)E6=J7("canvas");E6.width=J.width,E6.height=J.height;let Z=E6.getContext("2d");if(J instanceof ImageData)Z.putImageData(J,0,0);else Z.drawImage(J,0,0,J.width,J.height);$=E6}return $.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap){let Q=J7("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let Z=$.getImageData(0,0,J.width,J.height),K=Z.data;for(let W=0;W<K.length;W++)K[W]=O8(K[W]/255)*255;return $.putImageData(Z,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(O8(Q[$]/255)*255);else Q[$]=O8(Q[$]);return{data:Q,width:J.width,height:J.height}}else return sJ("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var wH=0;class q7{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wH++}),this.uuid=e8(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement!=="undefined"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame!=="undefined"&&Q instanceof VideoFrame)J.set(Q.displayWidth,Q.displayHeight,0);else if(Q!==null)J.set(Q.width||0,Q.height||0,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},Z=this.data;if(Z!==null){let K;if(Array.isArray(Z)){K=[];for(let W=0,Y=Z.length;W<Y;W++)if(Z[W].isDataTexture)K.push(C$(Z[W].image));else K.push(C$(Z[W]))}else K=C$(Z);$.url=K}if(!Q)J.images[this.uuid]=$;return $}}function C$(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap)return iZ.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return sJ("Texture: Unable to serialize Texture."),{}}var fH=0,P$=new x;class Y9 extends M8{constructor(J=Y9.DEFAULT_IMAGE,Q=Y9.DEFAULT_MAPPING,$=1001,Z=1001,K=1006,W=1008,Y=1023,H=1009,U=Y9.DEFAULT_ANISOTROPY,X=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:fH++}),this.uuid=e8(),this.name="",this.source=new q7(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=Z,this.magFilter=K,this.minFilter=W,this.anisotropy=U,this.format=Y,this.internalFormat=null,this.type=H,this.offset=new bJ(0,0),this.repeat=new bJ(1,1),this.center=new bJ(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new aJ,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=X,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(P$).x}get height(){return this.source.getSize(P$).y}get depth(){return this.source.getSize(P$).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.mipmapsAutoUpdate=J.mipmapsAutoUpdate,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isPMREMTexture=J.isPMREMTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let $=J[Q];if($===void 0){sJ(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let Z=this[Q];if(Z===void 0){sJ(`Texture.setValues(): property '${Q}' does not exist.`);continue}if(Z&&$&&(Z.isVector2&&$.isVector2))Z.copy($);else if(Z&&$&&(Z.isVector3&&$.isVector3))Z.copy($);else if(Z&&$&&(Z.isMatrix3&&$.isMatrix3))Z.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}Y9.DEFAULT_IMAGE=null;Y9.DEFAULT_MAPPING=300;Y9.DEFAULT_ANISOTROPY=1;class x0{static{this.prototype.isVector4=!0}constructor(J=0,Q=0,$=0,Z=1){this.x=J,this.y=Q,this.z=$,this.w=Z}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,Z){return this.x=J,this.y=Q,this.z=$,this.w=Z,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw new Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,K=this.w,W=J.elements;return this.x=W[0]*Q+W[4]*$+W[8]*Z+W[12]*K,this.y=W[1]*Q+W[5]*$+W[9]*Z+W[13]*K,this.z=W[2]*Q+W[6]*$+W[10]*Z+W[14]*K,this.w=W[3]*Q+W[7]*$+W[11]*Z+W[15]*K,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Q=Math.sqrt(1-J.w*J.w);if(Q<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Q,this.y=J.y/Q,this.z=J.z/Q;return this}setAxisAngleFromRotationMatrix(J){let Q,$,Z,K,W=0.01,Y=0.1,H=J.elements,U=H[0],X=H[4],q=H[8],G=H[1],N=H[5],O=H[9],V=H[2],A=H[6],F=H[10];if(Math.abs(X-G)<0.01&&Math.abs(q-V)<0.01&&Math.abs(O-A)<0.01){if(Math.abs(X+G)<0.1&&Math.abs(q+V)<0.1&&Math.abs(O+A)<0.1&&Math.abs(U+N+F-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let _=(U+1)/2,k=(N+1)/2,I=(F+1)/2,P=(X+G)/4,w=(q+V)/4,R=(O+A)/4;if(_>k&&_>I)if(_<0.01)$=0,Z=0.707106781,K=0.707106781;else $=Math.sqrt(_),Z=P/$,K=w/$;else if(k>I)if(k<0.01)$=0.707106781,Z=0,K=0.707106781;else Z=Math.sqrt(k),$=P/Z,K=R/Z;else if(I<0.01)$=0.707106781,Z=0.707106781,K=0;else K=Math.sqrt(I),$=w/K,Z=R/K;return this.set($,Z,K,Q),this}let E=Math.sqrt((A-O)*(A-O)+(q-V)*(q-V)+(G-X)*(G-X));if(Math.abs(E)<0.001)E=1;return this.x=(A-O)/E,this.y=(q-V)/E,this.z=(G-X)/E,this.w=Math.acos((U+N+F-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=U0(this.x,J.x,Q.x),this.y=U0(this.y,J.y,Q.y),this.z=U0(this.z,J.z,Q.z),this.w=U0(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=U0(this.x,J,Q),this.y=U0(this.y,J,Q),this.z=U0(this.z,J,Q),this.w=U0(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(U0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class oZ extends M8{constructor(J=1,Q=1,$={}){super();$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},$),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=$.depth,this.scissor=new x0(0,0,J,Q),this.scissorTest=!1,this.viewport=new x0(0,0,J,Q),this.textures=[];let Z=$.count;for(let K=0;K<Z;K++)this.textures[K]=new Y9({width:J,height:Q,depth:$.depth}),this.textures[K].isRenderTargetTexture=!0,this.textures[K].renderTarget=this;this._setTextureOptions($),this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveColorBuffer=$.resolveColorBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this.storeMultisampledColorBuffer=$.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=$.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=$.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples,this.multiview=$.multiview,this.useArrayDepthTexture=$.useArrayDepthTexture}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.mipmapsAutoUpdate!==void 0)Q.mipmapsAutoUpdate=J.mipmapsAutoUpdate;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let $=0;$<this.textures.length;$++)this.textures[$].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let Z=0,K=this.textures.length;Z<K;Z++)if(this.textures[Z].image.width=J,this.textures[Z].image.height=Q,this.textures[Z].image.depth=$,this.textures[Z].isData3DTexture!==!0)this.textures[Z].isArrayTexture=this.textures[Z].image.depth>1;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,$=J.textures.length;Q<$;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let Z=Object.assign({},J.textures[Q].image);this.textures[Q].source=new q7(Z)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Q=J.depthTexture.clone();Q.renderTarget=null,this.depthTexture=Q}else this.depthTexture=J.depthTexture;else this.depthTexture=null;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class u9 extends oZ{constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class PQ extends Y9{constructor(J=null,Q=1,$=1,Z=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class aZ extends Y9{constructor(J=null,Q=1,$=1,Z=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class j0{static{this.prototype.isMatrix4=!0}constructor(J,Q,$,Z,K,W,Y,H,U,X,q,G,N,O,V,A){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,K,W,Y,H,U,X,q,G,N,O,V,A)}set(J,Q,$,Z,K,W,Y,H,U,X,q,G,N,O,V,A){let F=this.elements;return F[0]=J,F[4]=Q,F[8]=$,F[12]=Z,F[1]=K,F[5]=W,F[9]=Y,F[13]=H,F[2]=U,F[6]=X,F[10]=q,F[14]=G,F[3]=N,F[7]=O,F[11]=V,F[15]=A,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new j0().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){if(this.determinantAffine()===0)return J.set(1,0,0),Q.set(0,1,0),$.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Q=this.elements,$=J.elements,Z=1/F6.setFromMatrixColumn(J,0).length(),K=1/F6.setFromMatrixColumn(J,1).length(),W=1/F6.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*Z,Q[1]=$[1]*Z,Q[2]=$[2]*Z,Q[3]=0,Q[4]=$[4]*K,Q[5]=$[5]*K,Q[6]=$[6]*K,Q[7]=0,Q[8]=$[8]*W,Q[9]=$[9]*W,Q[10]=$[10]*W,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,Z=J.y,K=J.z,W=Math.cos($),Y=Math.sin($),H=Math.cos(Z),U=Math.sin(Z),X=Math.cos(K),q=Math.sin(K);if(J.order==="XYZ"){let G=W*X,N=W*q,O=Y*X,V=Y*q;Q[0]=H*X,Q[4]=-H*q,Q[8]=U,Q[1]=N+O*U,Q[5]=G-V*U,Q[9]=-Y*H,Q[2]=V-G*U,Q[6]=O+N*U,Q[10]=W*H}else if(J.order==="YXZ"){let G=H*X,N=H*q,O=U*X,V=U*q;Q[0]=G+V*Y,Q[4]=O*Y-N,Q[8]=W*U,Q[1]=W*q,Q[5]=W*X,Q[9]=-Y,Q[2]=N*Y-O,Q[6]=V+G*Y,Q[10]=W*H}else if(J.order==="ZXY"){let G=H*X,N=H*q,O=U*X,V=U*q;Q[0]=G-V*Y,Q[4]=-W*q,Q[8]=O+N*Y,Q[1]=N+O*Y,Q[5]=W*X,Q[9]=V-G*Y,Q[2]=-W*U,Q[6]=Y,Q[10]=W*H}else if(J.order==="ZYX"){let G=W*X,N=W*q,O=Y*X,V=Y*q;Q[0]=H*X,Q[4]=O*U-N,Q[8]=G*U+V,Q[1]=H*q,Q[5]=V*U+G,Q[9]=N*U-O,Q[2]=-U,Q[6]=Y*H,Q[10]=W*H}else if(J.order==="YZX"){let G=W*H,N=W*U,O=Y*H,V=Y*U;Q[0]=H*X,Q[4]=V-G*q,Q[8]=O*q+N,Q[1]=q,Q[5]=W*X,Q[9]=-Y*X,Q[2]=-U*X,Q[6]=N*q+O,Q[10]=G-V*q}else if(J.order==="XZY"){let G=W*H,N=W*U,O=Y*H,V=Y*U;Q[0]=H*X,Q[4]=-q,Q[8]=U*X,Q[1]=G*q+V,Q[5]=W*X,Q[9]=N*q-O,Q[2]=O*q-N,Q[6]=Y*X,Q[10]=V*q+G}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(vH,J,yH)}lookAt(J,Q,$){let Z=this.elements;if(f9.subVectors(J,Q),f9.lengthSq()===0)f9.z=1;if(f9.normalize(),z8.crossVectors($,f9),z8.lengthSq()===0){if(Math.abs($.z)===1)f9.x+=0.0001;else f9.z+=0.0001;f9.normalize(),z8.crossVectors($,f9)}return z8.normalize(),c7.crossVectors(f9,z8),Z[0]=z8.x,Z[4]=c7.x,Z[8]=f9.x,Z[1]=z8.y,Z[5]=c7.y,Z[9]=f9.y,Z[2]=z8.z,Z[6]=c7.z,Z[10]=f9.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,K=this.elements,W=$[0],Y=$[4],H=$[8],U=$[12],X=$[1],q=$[5],G=$[9],N=$[13],O=$[2],V=$[6],A=$[10],F=$[14],E=$[3],_=$[7],k=$[11],I=$[15],P=Z[0],w=Z[4],R=Z[8],D=Z[12],j=Z[1],l=Z[5],v=Z[9],u=Z[13],t=Z[2],T=Z[6],a=Z[10],$J=Z[14],m=Z[3],VJ=Z[7],o=Z[11],ZJ=Z[15];return K[0]=W*P+Y*j+H*t+U*m,K[4]=W*w+Y*l+H*T+U*VJ,K[8]=W*R+Y*v+H*a+U*o,K[12]=W*D+Y*u+H*$J+U*ZJ,K[1]=X*P+q*j+G*t+N*m,K[5]=X*w+q*l+G*T+N*VJ,K[9]=X*R+q*v+G*a+N*o,K[13]=X*D+q*u+G*$J+N*ZJ,K[2]=O*P+V*j+A*t+F*m,K[6]=O*w+V*l+A*T+F*VJ,K[10]=O*R+V*v+A*a+F*o,K[14]=O*D+V*u+A*$J+F*ZJ,K[3]=E*P+_*j+k*t+I*m,K[7]=E*w+_*l+k*T+I*VJ,K[11]=E*R+_*v+k*a+I*o,K[15]=E*D+_*u+k*$J+I*ZJ,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],Z=J[8],K=J[12],W=J[1],Y=J[5],H=J[9],U=J[13],X=J[2],q=J[6],G=J[10],N=J[14],O=J[3],V=J[7],A=J[11],F=J[15],E=H*N-U*G,_=Y*N-U*q,k=Y*G-H*q,I=W*N-U*X,P=W*G-H*X,w=W*q-Y*X;return Q*(V*E-A*_+F*k)-$*(O*E-A*I+F*P)+Z*(O*_-V*I+F*w)-K*(O*k-V*P+A*w)}determinantAffine(){let J=this.elements,Q=J[0],$=J[4],Z=J[8],K=J[1],W=J[5],Y=J[9],H=J[2],U=J[6],X=J[10];return Q*(W*X-Y*U)-$*(K*X-Y*H)+Z*(K*U-W*H)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let Z=this.elements;if(J.isVector3)Z[12]=J.x,Z[13]=J.y,Z[14]=J.z;else Z[12]=J,Z[13]=Q,Z[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],W=J[4],Y=J[5],H=J[6],U=J[7],X=J[8],q=J[9],G=J[10],N=J[11],O=J[12],V=J[13],A=J[14],F=J[15],E=Q*Y-$*W,_=Q*H-Z*W,k=Q*U-K*W,I=$*H-Z*Y,P=$*U-K*Y,w=Z*U-K*H,R=X*V-q*O,D=X*A-G*O,j=X*F-N*O,l=q*A-G*V,v=q*F-N*V,u=G*F-N*A,t=E*u-_*v+k*l+I*j-P*D+w*R;if(t===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/t;return J[0]=(Y*u-H*v+U*l)*T,J[1]=(Z*v-$*u-K*l)*T,J[2]=(V*w-A*P+F*I)*T,J[3]=(G*P-q*w-N*I)*T,J[4]=(H*j-W*u-U*D)*T,J[5]=(Q*u-Z*j+K*D)*T,J[6]=(A*k-O*w-F*_)*T,J[7]=(X*w-G*k+N*_)*T,J[8]=(W*v-Y*j+U*R)*T,J[9]=($*j-Q*v-K*R)*T,J[10]=(O*P-V*k+F*E)*T,J[11]=(q*k-X*P-N*E)*T,J[12]=(Y*D-W*l-H*R)*T,J[13]=(Q*l-$*D+Z*R)*T,J[14]=(V*_-O*I-A*E)*T,J[15]=(X*I-q*_+G*E)*T,this}scale(J){let Q=this.elements,$=J.x,Z=J.y,K=J.z;return Q[0]*=$,Q[4]*=Z,Q[8]*=K,Q[1]*=$,Q[5]*=Z,Q[9]*=K,Q[2]*=$,Q[6]*=Z,Q[10]*=K,Q[3]*=$,Q[7]*=Z,Q[11]*=K,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],Z=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,Z))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),K=1-$,W=J.x,Y=J.y,H=J.z,U=K*W,X=K*Y;return this.set(U*W+$,U*Y-Z*H,U*H+Z*Y,0,U*Y+Z*H,X*Y+$,X*H-Z*W,0,U*H-Z*Y,X*H+Z*W,K*H*H+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,Z,K,W){return this.set(1,$,K,0,J,1,W,0,Q,Z,1,0,0,0,0,1),this}compose(J,Q,$){let Z=this.elements,K=Q._x,W=Q._y,Y=Q._z,H=Q._w,U=K+K,X=W+W,q=Y+Y,G=K*U,N=K*X,O=K*q,V=W*X,A=W*q,F=Y*q,E=H*U,_=H*X,k=H*q,I=$.x,P=$.y,w=$.z;return Z[0]=(1-(V+F))*I,Z[1]=(N+k)*I,Z[2]=(O-_)*I,Z[3]=0,Z[4]=(N-k)*P,Z[5]=(1-(G+F))*P,Z[6]=(A+E)*P,Z[7]=0,Z[8]=(O+_)*w,Z[9]=(A-E)*w,Z[10]=(1-(G+V))*w,Z[11]=0,Z[12]=J.x,Z[13]=J.y,Z[14]=J.z,Z[15]=1,this}decompose(J,Q,$){let Z=this.elements;J.x=Z[12],J.y=Z[13],J.z=Z[14];let K=this.determinantAffine();if(K===0)return $.set(1,1,1),Q.identity(),this;let W=F6.set(Z[0],Z[1],Z[2]).length(),Y=F6.set(Z[4],Z[5],Z[6]).length(),H=F6.set(Z[8],Z[9],Z[10]).length();if(K<0)W=-W;n9.copy(this);let U=1/W,X=1/Y,q=1/H;return n9.elements[0]*=U,n9.elements[1]*=U,n9.elements[2]*=U,n9.elements[4]*=X,n9.elements[5]*=X,n9.elements[6]*=X,n9.elements[8]*=q,n9.elements[9]*=q,n9.elements[10]*=q,Q.setFromRotationMatrix(n9),$.x=W,$.y=Y,$.z=H,this}makePerspective(J,Q,$,Z,K,W,Y=2000,H=!1){let U=this.elements,X=2*K/(Q-J),q=2*K/($-Z),G=(Q+J)/(Q-J),N=($+Z)/($-Z),O,V;if(H)O=K/(W-K),V=W*K/(W-K);else if(Y===2000)O=-(W+K)/(W-K),V=-2*W*K/(W-K);else if(Y===2001)O=-W/(W-K),V=-W*K/(W-K);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+Y);return U[0]=X,U[4]=0,U[8]=G,U[12]=0,U[1]=0,U[5]=q,U[9]=N,U[13]=0,U[2]=0,U[6]=0,U[10]=O,U[14]=V,U[3]=0,U[7]=0,U[11]=-1,U[15]=0,this}makeOrthographic(J,Q,$,Z,K,W,Y=2000,H=!1){let U=this.elements,X=2/(Q-J),q=2/($-Z),G=-(Q+J)/(Q-J),N=-($+Z)/($-Z),O,V;if(H)O=1/(W-K),V=W/(W-K);else if(Y===2000)O=-2/(W-K),V=-(W+K)/(W-K);else if(Y===2001)O=-1/(W-K),V=-K/(W-K);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+Y);return U[0]=X,U[4]=0,U[8]=0,U[12]=G,U[1]=0,U[5]=q,U[9]=0,U[13]=N,U[2]=0,U[6]=0,U[10]=O,U[14]=V,U[3]=0,U[7]=0,U[11]=0,U[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<16;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var F6=new x,n9=new j0,vH=new x(0,0,0),yH=new x(1,1,1),z8=new x,c7=new x,f9=new x,_W=new j0,kW=new D8;class R8{constructor(J=0,Q=0,$=0,Z=R8.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=Z}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,Z=this._order){return this._x=J,this._y=Q,this._z=$,this._order=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let Z=J.elements,K=Z[0],W=Z[4],Y=Z[8],H=Z[1],U=Z[5],X=Z[9],q=Z[2],G=Z[6],N=Z[10];switch(Q){case"XYZ":if(this._y=Math.asin(U0(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-X,N),this._z=Math.atan2(-W,K);else this._x=Math.atan2(G,U),this._z=0;break;case"YXZ":if(this._x=Math.asin(-U0(X,-1,1)),Math.abs(X)<0.9999999)this._y=Math.atan2(Y,N),this._z=Math.atan2(H,U);else this._y=Math.atan2(-q,K),this._z=0;break;case"ZXY":if(this._x=Math.asin(U0(G,-1,1)),Math.abs(G)<0.9999999)this._y=Math.atan2(-q,N),this._z=Math.atan2(-W,U);else this._y=0,this._z=Math.atan2(H,K);break;case"ZYX":if(this._y=Math.asin(-U0(q,-1,1)),Math.abs(q)<0.9999999)this._x=Math.atan2(G,N),this._z=Math.atan2(H,K);else this._x=0,this._z=Math.atan2(-W,U);break;case"YZX":if(this._z=Math.asin(U0(H,-1,1)),Math.abs(H)<0.9999999)this._x=Math.atan2(-X,U),this._y=Math.atan2(-q,K);else this._x=0,this._y=Math.atan2(Y,N);break;case"XZY":if(this._z=Math.asin(-U0(W,-1,1)),Math.abs(W)<0.9999999)this._x=Math.atan2(G,U),this._y=Math.atan2(Y,K);else this._x=Math.atan2(-X,N),this._y=0;break;default:sJ("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return _W.makeRotationFromQuaternion(J),this.setFromRotationMatrix(_W,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return kW.setFromEuler(this),this.setFromQuaternion(kW,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}R8.DEFAULT_ORDER="XYZ";class TQ{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var hH=0,zW=new x,O6=new D8,q8=new j0,n7=new x,n6=new x,xH=new x,bH=new D8,CW=new x(1,0,0),PW=new x(0,1,0),TW=new x(0,0,1),SW={type:"added"},gH={type:"removed"},R6={type:"childadded",child:null},T$={type:"childremoved",child:null};class n0 extends M8{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:hH++}),this.uuid=e8(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n0.DEFAULT_UP.clone();let J=new x,Q=new R8,$=new D8,Z=new x(1,1,1);function K(){$.setFromEuler(Q,!1)}function W(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(K),$._onChange(W),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:Z},modelViewMatrix:{value:new j0},normalMatrix:{value:new aJ}}),this.matrix=new j0,this.matrixWorld=new j0,this.matrixAutoUpdate=n0.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n0.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new TQ,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return O6.setFromAxisAngle(J,Q),this.quaternion.multiply(O6),this}rotateOnWorldAxis(J,Q){return O6.setFromAxisAngle(J,Q),this.quaternion.premultiply(O6),this}rotateX(J){return this.rotateOnAxis(CW,J)}rotateY(J){return this.rotateOnAxis(PW,J)}rotateZ(J){return this.rotateOnAxis(TW,J)}translateOnAxis(J,Q){return zW.copy(J).applyQuaternion(this.quaternion),this.position.add(zW.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(CW,J)}translateY(J){return this.translateOnAxis(PW,J)}translateZ(J){return this.translateOnAxis(TW,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(q8.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)n7.copy(J);else n7.set(J,Q,$);let Z=this.parent;if(this.updateWorldMatrix(!0,!1),n6.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)q8.lookAt(n6,n7,this.up);else q8.lookAt(n7,n6,this.up);if(this.quaternion.setFromRotationMatrix(q8),Z)q8.extractRotation(Z.matrixWorld),O6.setFromRotationMatrix(q8),this.quaternion.premultiply(O6.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return iJ("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(SW),R6.child=J,this.dispatchEvent(R6),R6.child=null;else iJ("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(gH),T$.child=J,this.dispatchEvent(T$),T$.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),q8.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),q8.multiply(J.parent.matrixWorld);return J.applyMatrix4(q8),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(SW),R6.child=J,this.dispatchEvent(R6),R6.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,Z=this.children.length;$<Z;$++){let W=this.children[$].getObjectByProperty(J,Q);if(W!==void 0)return W}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let Z=this.children;for(let K=0,W=Z.length;K<W;K++)Z[K].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(n6,J,xH),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(n6,bH,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(J){J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:$,z:Z}=J,K=this.matrix.elements;K[12]+=Q-K[0]*Q-K[4]*$-K[8]*Z,K[13]+=$-K[1]*Q-K[5]*$-K[9]*Z,K[14]+=Z-K[2]*Q-K[6]*$-K[10]*Z}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q,$=!1){let Z=this.parent;if(J===!0&&Z!==null)Z.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||$){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,$=!0}if(Q===!0){let K=this.children;for(let W=0,Y=K.length;W<Y;W++)K[W].updateWorldMatrix(!1,!0,$)}}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let Z={};if(Z.uuid=this.uuid,Z.type=this.type,Z.name=this.name,Z.castShadow=this.castShadow,Z.receiveShadow=this.receiveShadow,Z.visible=this.visible,Z.frustumCulled=this.frustumCulled,Z.renderOrder=this.renderOrder,Z.static=this.static,Z.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)Z.userData=this.userData;if(Z.layers=this.layers.mask,Z.matrix=this.matrix.toArray(),Z.up=this.up.toArray(),this.pivot!==null)Z.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)Z.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)Z.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if(Z.type="InstancedMesh",Z.count=this.count,Z.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)Z.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(Z.type="BatchedMesh",Z.perObjectFrustumCulled=this.perObjectFrustumCulled,Z.sortObjects=this.sortObjects,Z.drawRanges=this._drawRanges,Z.reservedRanges=this._reservedRanges,Z.geometryInfo=this._geometryInfo.map((Y)=>({...Y,boundingBox:Y.boundingBox?Y.boundingBox.toJSON():void 0,boundingSphere:Y.boundingSphere?Y.boundingSphere.toJSON():void 0})),Z.instanceInfo=this._instanceInfo.map((Y)=>({...Y})),Z.availableInstanceIds=this._availableInstanceIds.slice(),Z.availableGeometryIds=this._availableGeometryIds.slice(),Z.nextIndexStart=this._nextIndexStart,Z.nextVertexStart=this._nextVertexStart,Z.geometryCount=this._geometryCount,Z.maxInstanceCount=this._maxInstanceCount,Z.maxVertexCount=this._maxVertexCount,Z.maxIndexCount=this._maxIndexCount,Z.geometryInitialized=this._geometryInitialized,Z.matricesTexture=this._matricesTexture.toJSON(J),Z.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)Z.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)Z.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)Z.boundingBox=this.boundingBox.toJSON()}function K(Y,H){if(Y[H.uuid]===void 0)Y[H.uuid]=H.toJSON(J);return H.uuid}if(this.isScene){if(this.background){if(this.background.isColor)Z.background=this.background.toJSON();else if(this.background.isTexture)Z.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)Z.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){Z.geometry=K(J.geometries,this.geometry);let Y=this.geometry.parameters;if(Y!==void 0&&Y.shapes!==void 0){let H=Y.shapes;if(Array.isArray(H))for(let U=0,X=H.length;U<X;U++){let q=H[U];K(J.shapes,q)}else K(J.shapes,H)}}if(this.isSkinnedMesh){if(Z.bindMode=this.bindMode,Z.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)K(J.skeletons,this.skeleton),Z.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let Y=[];for(let H=0,U=this.material.length;H<U;H++)Y.push(K(J.materials,this.material[H]));Z.material=Y}else Z.material=K(J.materials,this.material);if(this.children.length>0){Z.children=[];for(let Y=0;Y<this.children.length;Y++)Z.children.push(this.children[Y].toJSON(J).object)}if(this.animations.length>0){Z.animations=[];for(let Y=0;Y<this.animations.length;Y++){let H=this.animations[Y];Z.animations.push(K(J.animations,H))}}if(Q){let Y=W(J.geometries),H=W(J.materials),U=W(J.textures),X=W(J.images),q=W(J.shapes),G=W(J.skeletons),N=W(J.animations),O=W(J.nodes);if(Y.length>0)$.geometries=Y;if(H.length>0)$.materials=H;if(U.length>0)$.textures=U;if(X.length>0)$.images=X;if(q.length>0)$.shapes=q;if(G.length>0)$.skeletons=G;if(N.length>0)$.animations=N;if(O.length>0)$.nodes=O}return $.object=Z,$;function W(Y){let H=[];for(let U in Y){let X=Y[U];delete X.metadata,H.push(X)}return H}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let Z=J.children[$];this.add(Z.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}n0.DEFAULT_UP=new x(0,1,0);n0.DEFAULT_MATRIX_AUTO_UPDATE=!0;n0.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class C0 extends n0{constructor(){super();this.isGroup=!0,this.type="Group"}}var pH={type:"move"};class G7{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new C0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new C0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new x,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new x;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new C0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new x,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new x,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let Z=null,K=null,W=null,Y=this._targetRay,H=this._grip,U=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(U&&J.hand){W=!0;for(let V of J.hand.values()){let A=Q.getJointPose(V,$),F=this._getHandJoint(U,V);if(A!==null)F.matrix.fromArray(A.transform.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale),F.matrixWorldNeedsUpdate=!0,F.jointRadius=A.radius;F.visible=A!==null}let X=U.joints["index-finger-tip"],q=U.joints["thumb-tip"],G=X.position.distanceTo(q.position),N=0.02,O=0.005;if(U.inputState.pinching&&G>N+O)U.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!U.inputState.pinching&&G<=N-O)U.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(H!==null&&J.gripSpace){if(K=Q.getPose(J.gripSpace,$),K!==null){if(H.matrix.fromArray(K.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.matrixWorldNeedsUpdate=!0,K.linearVelocity)H.hasLinearVelocity=!0,H.linearVelocity.copy(K.linearVelocity);else H.hasLinearVelocity=!1;if(K.angularVelocity)H.hasAngularVelocity=!0,H.angularVelocity.copy(K.angularVelocity);else H.hasAngularVelocity=!1;if(H.eventsEnabled)H.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(Y!==null){if(Z=Q.getPose(J.targetRaySpace,$),Z===null&&K!==null)Z=K;if(Z!==null){if(Y.matrix.fromArray(Z.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldNeedsUpdate=!0,Z.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy(Z.linearVelocity);else Y.hasLinearVelocity=!1;if(Z.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy(Z.angularVelocity);else Y.hasAngularVelocity=!1;this.dispatchEvent(pH)}}}if(Y!==null)Y.visible=Z!==null;if(H!==null)H.visible=K!==null;if(U!==null)U.visible=W!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new C0;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}var aY={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},C8={h:0,s:0,l:0},s7={h:0,s:0,l:0};function S$(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class rJ{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let Z=J;if(Z&&Z.isColor)this.copy(Z);else if(typeof Z==="number")this.setHex(Z);else if(typeof Z==="string")this.setStyle(Z)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,H0.colorSpaceToWorking(this,Q),this}setRGB(J,Q,$,Z=H0.workingColorSpace){return this.r=J,this.g=Q,this.b=$,H0.colorSpaceToWorking(this,Z),this}setHSL(J,Q,$,Z=H0.workingColorSpace){if(J=SH(J,1),Q=U0(Q,0,1),$=U0($,0,1),Q===0)this.r=this.g=this.b=$;else{let K=$<=0.5?$*(1+Q):$+Q-$*Q,W=2*$-K;this.r=S$(W,K,J+0.3333333333333333),this.g=S$(W,K,J),this.b=S$(W,K,J-0.3333333333333333)}return H0.colorSpaceToWorking(this,Z),this}setStyle(J,Q="srgb"){function $(K){if(K===void 0)return;if(parseFloat(K)<1)sJ("Color: Alpha component of "+J+" will be ignored.")}let Z;if(Z=/^(\w+)\(([^\)]*)\)/.exec(J)){let K,W=Z[1],Y=Z[2];switch(W){case"rgb":case"rgba":if(K=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(Y))return $(K[4]),this.setRGB(Math.min(255,parseInt(K[1],10))/255,Math.min(255,parseInt(K[2],10))/255,Math.min(255,parseInt(K[3],10))/255,Q);if(K=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(Y))return $(K[4]),this.setRGB(Math.min(100,parseFloat(K[1]))/100,Math.min(100,parseFloat(K[2]))/100,Math.min(100,parseFloat(K[3]))/100,Q);break;case"hsl":case"hsla":if(K=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(Y))return $(K[4]),this.setHSL(parseFloat(K[1])/360,parseFloat(K[2])/100,parseFloat(K[3])/100,Q);break;default:sJ("Color: Unknown color model "+J)}}else if(Z=/^\#([A-Fa-f\d]+)$/.exec(J)){let K=Z[1],W=K.length;if(W===3)return this.setRGB(parseInt(K.charAt(0),16)/15,parseInt(K.charAt(1),16)/15,parseInt(K.charAt(2),16)/15,Q);else if(W===6)return this.setHex(parseInt(K,16),Q);else sJ("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=aY[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else sJ("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=O8(J.r),this.g=O8(J.g),this.b=O8(J.b),this}copyLinearToSRGB(J){return this.r=S6(J.r),this.g=S6(J.g),this.b=S6(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return H0.workingToColorSpace(q9.copy(this),J),Math.round(U0(q9.r*255,0,255))*65536+Math.round(U0(q9.g*255,0,255))*256+Math.round(U0(q9.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=H0.workingColorSpace){H0.workingToColorSpace(q9.copy(this),Q);let{r:$,g:Z,b:K}=q9,W=Math.max($,Z,K),Y=Math.min($,Z,K),H,U,X=(Y+W)/2;if(Y===W)H=0,U=0;else{let q=W-Y;switch(U=X<=0.5?q/(W+Y):q/(2-W-Y),W){case $:H=(Z-K)/q+(Z<K?6:0);break;case Z:H=(K-$)/q+2;break;case K:H=($-Z)/q+4;break}H/=6}return J.h=H,J.s=U,J.l=X,J}getRGB(J,Q=H0.workingColorSpace){return H0.workingToColorSpace(q9.copy(this),Q),J.r=q9.r,J.g=q9.g,J.b=q9.b,J}getStyle(J="srgb"){H0.workingToColorSpace(q9.copy(this),J);let{r:Q,g:$,b:Z}=q9;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${Z.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(Z*255)})`}offsetHSL(J,Q,$){return this.getHSL(C8),this.setHSL(C8.h+J,C8.s+Q,C8.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){this.getHSL(C8),J.getHSL(s7);let $=_$(C8.h,s7.h,Q),Z=_$(C8.s,s7.s,Q),K=_$(C8.l,s7.l,Q);return this.setHSL($,Z,K),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,Z=this.b,K=J.elements;return this.r=K[0]*Q+K[3]*$+K[6]*Z,this.g=K[1]*Q+K[4]*$+K[7]*Z,this.b=K[2]*Q+K[5]*$+K[8]*Z,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var q9=new rJ;rJ.NAMES=aY;class N7{constructor(J,Q=0.00025){this.isFogExp2=!0,this.name="",this.color=new rJ(J),this.density=Q}clone(){return new N7(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class SQ extends n0{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new R8,this.environmentIntensity=1,this.environmentRotation=new R8,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){return super.copy(J,Q),this.background=J.background!==null?J.background.clone():null,this.environment=J.environment!==null?J.environment.clone():null,this.fog=J.fog!==null?J.fog.clone():null,this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),this.overrideMaterial=J.overrideMaterial!==null?J.overrideMaterial.clone():null,this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();return Q.object.backgroundBlurriness=this.backgroundBlurriness,Q.object.backgroundIntensity=this.backgroundIntensity,Q.object.backgroundRotation=this.backgroundRotation.toArray(),Q.object.environmentIntensity=this.environmentIntensity,Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var s9=new x,G8=new x,j$=new x,N8=new x,V6=new x,L6=new x,jW=new x,w$=new x,f$=new x,v$=new x,y$=new x0,h$=new x0,x$=new x0;class y9{constructor(J=new x,Q=new x,$=new x){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,Z){Z.subVectors($,Q),s9.subVectors(J,Q),Z.cross(s9);let K=Z.lengthSq();if(K>0)return Z.multiplyScalar(1/Math.sqrt(K));return Z.set(0,0,0)}static getBarycoord(J,Q,$,Z,K){s9.subVectors(Z,Q),G8.subVectors($,Q),j$.subVectors(J,Q);let W=s9.dot(s9),Y=s9.dot(G8),H=s9.dot(j$),U=G8.dot(G8),X=G8.dot(j$),q=W*U-Y*Y;if(q===0)return K.set(0,0,0),null;let G=1/q,N=(U*H-Y*X)*G,O=(W*X-Y*H)*G;return K.set(1-N-O,O,N)}static containsPoint(J,Q,$,Z){if(this.getBarycoord(J,Q,$,Z,N8)===null)return!1;return N8.x>=0&&N8.y>=0&&N8.x+N8.y<=1}static getInterpolation(J,Q,$,Z,K,W,Y,H){if(this.getBarycoord(J,Q,$,Z,N8)===null){if(H.x=0,H.y=0,"z"in H)H.z=0;if("w"in H)H.w=0;return null}return H.setScalar(0),H.addScaledVector(K,N8.x),H.addScaledVector(W,N8.y),H.addScaledVector(Y,N8.z),H}static getInterpolatedAttribute(J,Q,$,Z,K,W){return y$.setScalar(0),h$.setScalar(0),x$.setScalar(0),y$.fromBufferAttribute(J,Q),h$.fromBufferAttribute(J,$),x$.fromBufferAttribute(J,Z),W.setScalar(0),W.addScaledVector(y$,K.x),W.addScaledVector(h$,K.y),W.addScaledVector(x$,K.z),W}static isFrontFacing(J,Q,$,Z){return s9.subVectors($,Q),G8.subVectors(J,Q),s9.cross(G8).dot(Z)<0}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,Z){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[Z]),this}setFromAttributeAndIndices(J,Q,$,Z){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,Z),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return s9.subVectors(this.c,this.b),G8.subVectors(this.a,this.b),s9.cross(G8).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return y9.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return y9.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,Z,K){return y9.getInterpolation(J,this.a,this.b,this.c,Q,$,Z,K)}containsPoint(J){return y9.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return y9.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,Z=this.b,K=this.c,W,Y;V6.subVectors(Z,$),L6.subVectors(K,$),w$.subVectors(J,$);let H=V6.dot(w$),U=L6.dot(w$);if(H<=0&&U<=0)return Q.copy($);f$.subVectors(J,Z);let X=V6.dot(f$),q=L6.dot(f$);if(X>=0&&q<=X)return Q.copy(Z);let G=H*q-X*U;if(G<=0&&H>=0&&X<=0&&H-X>0)return W=H/(H-X),Q.copy($).addScaledVector(V6,W);v$.subVectors(J,K);let N=V6.dot(v$),O=L6.dot(v$);if(O>=0&&N<=O)return Q.copy(K);let V=N*U-H*O;if(V<=0&&U>=0&&O<=0)return Y=U/(U-O),Q.copy($).addScaledVector(L6,Y);let A=X*O-N*q;if(A<=0&&q-X>=0&&N-O>=0)return jW.subVectors(K,Z),Y=(q-X)/(q-X+(N-O)),Q.copy(Z).addScaledVector(jW,Y);let F=1/(A+V+G);return W=V*F,Y=G*F,Q.copy($).addScaledVector(V6,W).addScaledVector(L6,Y)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class J6{constructor(J=new x(1/0,1/0,1/0),Q=new x(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(i9.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(i9.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=i9.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let K=$.getAttribute("position");if(Q===!0&&K!==void 0&&J.isInstancedMesh!==!0&&J.isBatchedMesh!==!0)for(let W=0,Y=K.count;W<Y;W++){if(J.isMesh===!0)J.getVertexPosition(W,i9);else i9.fromBufferAttribute(K,W);i9.applyMatrix4(J.matrixWorld),this.expandByPoint(i9)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();i7.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();i7.copy($.boundingBox)}i7.applyMatrix4(J.matrixWorld),this.union(i7)}}let Z=J.children;for(let K=0,W=Z.length;K<W;K++)this.expandByObject(Z[K],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,i9),i9.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(s6),o7.subVectors(this.max,s6),M6.subVectors(J.a,s6),D6.subVectors(J.b,s6),B6.subVectors(J.c,s6),P8.subVectors(D6,M6),T8.subVectors(B6,D6),l8.subVectors(M6,B6);let Q=[0,-P8.z,P8.y,0,-T8.z,T8.y,0,-l8.z,l8.y,P8.z,0,-P8.x,T8.z,0,-T8.x,l8.z,0,-l8.x,-P8.y,P8.x,0,-T8.y,T8.x,0,-l8.y,l8.x,0];if(!b$(Q,M6,D6,B6,o7))return!1;if(Q=[1,0,0,0,1,0,0,0,1],!b$(Q,M6,D6,B6,o7))return!1;return a7.crossVectors(P8,T8),Q=[a7.x,a7.y,a7.z],b$(Q,M6,D6,B6,o7)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,i9).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(i9).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return E8[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),E8[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),E8[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),E8[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),E8[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),E8[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),E8[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),E8[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(E8),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var E8=[new x,new x,new x,new x,new x,new x,new x,new x],i9=new x,i7=new J6,M6=new x,D6=new x,B6=new x,P8=new x,T8=new x,l8=new x,s6=new x,o7=new x,a7=new x,d8=new x;function b$(J,Q,$,Z,K){for(let W=0,Y=J.length-3;W<=Y;W+=3){d8.fromArray(J,W);let H=K.x*Math.abs(d8.x)+K.y*Math.abs(d8.y)+K.z*Math.abs(d8.z),U=Q.dot(d8),X=$.dot(d8),q=Z.dot(d8);if(Math.max(-Math.max(U,X,q),Math.min(U,X,q))>H)return!1}return!0}var c0=new x,r7=new bJ,mH=0;class h9 extends M8{constructor(J,Q,$=!1){super();if(Array.isArray(J))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mH++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=J!==void 0?CQ(J):void 0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this._normalizationScale=J._normalizationScale,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let Z=0,K=this.itemSize;Z<K;Z++)this.array[J+Z]=Q.array[$+Z];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)r7.fromBufferAttribute(this,Q),r7.applyMatrix3(J),this.setXY(Q,r7.x,r7.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)c0.fromBufferAttribute(this,Q),c0.applyMatrix3(J),this.setXYZ(Q,c0.x,c0.y,c0.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)c0.fromBufferAttribute(this,Q),c0.applyMatrix4(J),this.setXYZ(Q,c0.x,c0.y,c0.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)c0.fromBufferAttribute(this,Q),c0.applyNormalMatrix(J),this.setXYZ(Q,c0.x,c0.y,c0.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)c0.fromBufferAttribute(this,Q),c0.transformDirection(J),this.setXYZ(Q,c0.x,c0.y,c0.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=this._denormalize(Q);return Q}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=this._denormalize(Q);return Q}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=this._denormalize(Q);return Q}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=this._denormalize(Q);return Q}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,Z){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this}setXYZW(J,Q,$,Z,K){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z),K=this._normalize(K);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this.array[J+3]=K,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):iY(J,this.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):oY(J,this.array)}}class jQ extends h9{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class wQ extends h9{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class N0 extends h9{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var uH=new J6,i6=new x,g$=new x;class x6{constructor(J=new x,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else uH.setFromPoints(J).getCenter($);let Z=0;for(let K=0,W=J.length;K<W;K++)Z=Math.max(Z,$.distanceToSquared(J[K]));return this.radius=Math.sqrt(Z),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;i6.subVectors(J,this.center);let Q=i6.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),Z=($-this.radius)*0.5;this.center.addScaledVector(i6,Z/$),this.radius+=Z}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else g$.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(i6.copy(J.center).add(g$)),this.expandByPoint(i6.copy(J.center).sub(g$));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var lH=0,p9=new j0,p$=new n0,A6=new x,v9=new J6,o6=new J6,$9=new x;class s0 extends M8{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lH++}),this.uuid=e8(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((PH(J))?wQ:jQ)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let K=new aJ().getNormalMatrix(J);$.applyNormalMatrix(K),$.needsUpdate=!0}let Z=this.attributes.tangent;if(Z!==void 0)Z.transformDirection(J),Z.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return p9.makeRotationFromQuaternion(J),this.applyMatrix4(p9),this}rotateX(J){return p9.makeRotationX(J),this.applyMatrix4(p9),this}rotateY(J){return p9.makeRotationY(J),this.applyMatrix4(p9),this}rotateZ(J){return p9.makeRotationZ(J),this.applyMatrix4(p9),this}translate(J,Q,$){return p9.makeTranslation(J,Q,$),this.applyMatrix4(p9),this}scale(J,Q,$){return p9.makeScale(J,Q,$),this.applyMatrix4(p9),this}lookAt(J){return p$.lookAt(J),p$.updateMatrix(),this.applyMatrix4(p$.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(A6).negate(),this.translate(A6.x,A6.y,A6.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let Z=0,K=J.length;Z<K;Z++){let W=J[Z];$.push(W.x,W.y,W.z||0)}this.setAttribute("position",new N0($,3))}else{let $=Math.min(J.length,Q.count);for(let Z=0;Z<$;Z++){let K=J[Z];Q.setXYZ(Z,K.x,K.y,K.z||0)}if(J.length>Q.count)sJ("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new J6;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){iJ("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new x(-1/0,-1/0,-1/0),new x(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,Z=Q.length;$<Z;$++){let K=Q[$];if(v9.setFromBufferAttribute(K),this.morphTargetsRelative)$9.addVectors(this.boundingBox.min,v9.min),this.boundingBox.expandByPoint($9),$9.addVectors(this.boundingBox.max,v9.max),this.boundingBox.expandByPoint($9);else this.boundingBox.expandByPoint(v9.min),this.boundingBox.expandByPoint(v9.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))iJ('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new x6;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){iJ("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new x,1/0);return}if(J){let $=this.boundingSphere.center;if(v9.setFromBufferAttribute(J),Q)for(let K=0,W=Q.length;K<W;K++){let Y=Q[K];if(o6.setFromBufferAttribute(Y),this.morphTargetsRelative)$9.addVectors(v9.min,o6.min),v9.expandByPoint($9),$9.addVectors(v9.max,o6.max),v9.expandByPoint($9);else v9.expandByPoint(o6.min),v9.expandByPoint(o6.max)}v9.getCenter($);let Z=0;for(let K=0,W=J.count;K<W;K++)$9.fromBufferAttribute(J,K),Z=Math.max(Z,$.distanceToSquared($9));if(Q)for(let K=0,W=Q.length;K<W;K++){let Y=Q[K],H=this.morphTargetsRelative;for(let U=0,X=Y.count;U<X;U++){if($9.fromBufferAttribute(Y,U),H)A6.fromBufferAttribute(J,U),$9.add(A6);Z=Math.max(Z,$.distanceToSquared($9))}}if(this.boundingSphere.radius=Math.sqrt(Z),isNaN(this.boundingSphere.radius))iJ('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){iJ("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:Z,uv:K}=Q,W=this.getAttribute("tangent");if(W===void 0||W.count!==$.count)W=new h9(new Float32Array(4*$.count),4),this.setAttribute("tangent",W);let Y=[],H=[],U=new Uint8Array($.count);for(let D=0;D<$.count;D++)Y[D]=new x,H[D]=new x;let X=new x,q=new x,G=new x,N=new bJ,O=new bJ,V=new bJ,A=new x,F=new x;function E(D,j,l){U[D]=U[j]=U[l]=1,X.fromBufferAttribute($,D),q.fromBufferAttribute($,j),G.fromBufferAttribute($,l),N.fromBufferAttribute(K,D),O.fromBufferAttribute(K,j),V.fromBufferAttribute(K,l),q.sub(X),G.sub(X),O.sub(N),V.sub(N);let v=1/(O.x*V.y-V.x*O.y);if(!isFinite(v))return;A.copy(q).multiplyScalar(V.y).addScaledVector(G,-O.y).multiplyScalar(v),F.copy(G).multiplyScalar(O.x).addScaledVector(q,-V.x).multiplyScalar(v),Y[D].add(A),Y[j].add(A),Y[l].add(A),H[D].add(F),H[j].add(F),H[l].add(F)}let _=this.groups;if(_.length===0)_=[{start:0,count:J.count}];for(let D=0,j=_.length;D<j;++D){let l=_[D],v=l.start,u=l.count;for(let t=v,T=v+u;t<T;t+=3)E(J.getX(t+0),J.getX(t+1),J.getX(t+2))}let k=new x,I=new x,P=new x,w=new x;function R(D){P.fromBufferAttribute(Z,D),w.copy(P);let j=Y[D];k.copy(j),k.sub(P.multiplyScalar(P.dot(j))).normalize(),I.crossVectors(w,j);let v=I.dot(H[D])<0?-1:1;W.setXYZW(D,k.x,k.y,k.z,v)}for(let D=0,j=$.count;D<j;++D)if(U[D])R(D);this._transformed=!0}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0||$.count!==Q.count)$=new h9(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let G=0,N=$.count;G<N;G++)$.setXYZ(G,0,0,0);let Z=new x,K=new x,W=new x,Y=new x,H=new x,U=new x,X=new x,q=new x;if(J)for(let G=0,N=J.count;G<N;G+=3){let O=J.getX(G+0),V=J.getX(G+1),A=J.getX(G+2);Z.fromBufferAttribute(Q,O),K.fromBufferAttribute(Q,V),W.fromBufferAttribute(Q,A),X.subVectors(W,K),q.subVectors(Z,K),X.cross(q),Y.fromBufferAttribute($,O),H.fromBufferAttribute($,V),U.fromBufferAttribute($,A),Y.add(X),H.add(X),U.add(X),$.setXYZ(O,Y.x,Y.y,Y.z),$.setXYZ(V,H.x,H.y,H.z),$.setXYZ(A,U.x,U.y,U.z)}else for(let G=0,N=Q.count;G<N;G+=3)Z.fromBufferAttribute(Q,G+0),K.fromBufferAttribute(Q,G+1),W.fromBufferAttribute(Q,G+2),X.subVectors(W,K),q.subVectors(Z,K),X.cross(q),$.setXYZ(G+0,X.x,X.y,X.z),$.setXYZ(G+1,X.x,X.y,X.z),$.setXYZ(G+2,X.x,X.y,X.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)$9.fromBufferAttribute(J,Q),$9.normalize(),J.setXYZ(Q,$9.x,$9.y,$9.z)}toNonIndexed(){function J(Y,H){let{array:U,itemSize:X,normalized:q}=Y,G=new U.constructor(H.length*X),N=0,O=0;for(let V=0,A=H.length;V<A;V++){if(Y.isInterleavedBufferAttribute)N=H[V]*Y.data.stride+Y.offset;else N=H[V]*X;for(let F=0;F<X;F++)G[O++]=U[N++]}return new h9(G,X,q)}if(this.index===null)return sJ("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new s0,$=this.index.array,Z=this.attributes;for(let Y in Z){let H=Z[Y],U=J(H,$);Q.setAttribute(Y,U)}let K=this.morphAttributes;for(let Y in K){let H=[],U=K[Y];for(let X=0,q=U.length;X<q;X++){let G=U[X],N=J(G,$);H.push(N)}Q.morphAttributes[Y]=H}Q.morphTargetsRelative=this.morphTargetsRelative;let W=this.groups;for(let Y=0,H=W.length;Y<H;Y++){let U=W[Y];Q.addGroup(U.start,U.count,U.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let H=this.parameters;for(let U in H)if(H[U]!==void 0)J[U]=H[U];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let H in $){let U=$[H];J.data.attributes[H]=U.toJSON(J.data)}let Z={},K=!1;for(let H in this.morphAttributes){let U=this.morphAttributes[H],X=[];for(let q=0,G=U.length;q<G;q++){let N=U[q];X.push(N.toJSON(J.data))}if(X.length>0)Z[H]=X,K=!0}if(K)J.data.morphAttributes=Z,J.data.morphTargetsRelative=this.morphTargetsRelative;let W=this.groups;if(W.length>0)J.data.groups=JSON.parse(JSON.stringify(W));let Y=this.boundingSphere;if(Y!==null)J.data.boundingSphere=Y.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone());let Z=J.attributes;for(let U in Z){let X=Z[U];this.setAttribute(U,X.clone(Q))}let K=J.morphAttributes;for(let U in K){let X=[],q=K[U];for(let G=0,N=q.length;G<N;G++)X.push(q[G].clone(Q));this.morphAttributes[U]=X}this.morphTargetsRelative=J.morphTargetsRelative;let W=J.groups;for(let U=0,X=W.length;U<X;U++){let q=W[U];this.addGroup(q.start,q.count,q.materialIndex)}let Y=J.boundingBox;if(Y!==null)this.boundingBox=Y.clone();let H=J.boundingSphere;if(H!==null)this.boundingSphere=H.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class rZ{constructor(J,Q){this.isInterleavedBuffer=!0,this.array=J,this.stride=Q,this.count=J!==void 0?J.length/Q:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=e8()}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.array=new J.array.constructor(J.array),this.count=J.count,this.stride=J.stride,this.usage=J.usage,this}copyAt(J,Q,$){J*=this.stride,$*=Q.stride;for(let Z=0,K=this.stride;Z<K;Z++)this.array[J+Z]=Q.array[$+Z];return this}set(J,Q=0){return this.array.set(J,Q),this}clone(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=wW(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=this.array.slice(0).buffer;let $=new this.array.constructor(J.arrayBuffers[Q]),Z=new this.constructor($,this.stride);return Z.setUsage(this.usage),Z}onUpload(J){return this.onUploadCallback=J,this}toJSON(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=wW(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=Array.from(new Uint32Array(this.array.slice(0).buffer));let $={uuid:this.uuid,buffer:Q,type:this.array.constructor.name,stride:this.stride};return $.usage=this.usage,$}}function wW(J){if(J.buffer._uuid===void 0)J.buffer._uuid=e8();if(J.byteOffset===0&&J.byteLength===J.buffer.byteLength)return J.buffer._uuid;return J.buffer._uuid+":"+J.byteOffset+":"+J.byteLength}var A9=new x;class $7{constructor(J,Q,$,Z=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=J,this.itemSize=Q,this.offset=$,this.normalized=Z,this._normalizationScale=J!==void 0?CQ(J.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(J){this.data.needsUpdate=J}applyMatrix4(J){for(let Q=0,$=this.data.count;Q<$;Q++)A9.fromBufferAttribute(this,Q),A9.applyMatrix4(J),this.setXYZ(Q,A9.x,A9.y,A9.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)A9.fromBufferAttribute(this,Q),A9.applyNormalMatrix(J),this.setXYZ(Q,A9.x,A9.y,A9.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)A9.fromBufferAttribute(this,Q),A9.transformDirection(J),this.setXYZ(Q,A9.x,A9.y,A9.z);return this}getComponent(J,Q){let $=this.array[J*this.data.stride+this.offset+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.data.array[J*this.data.stride+this.offset+Q]=$,this}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset]=Q,this}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+1]=Q,this}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+2]=Q,this}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+3]=Q,this}getX(J){let Q=this.data.array[J*this.data.stride+this.offset];if(this.normalized)Q=this._denormalize(Q);return Q}getY(J){let Q=this.data.array[J*this.data.stride+this.offset+1];if(this.normalized)Q=this._denormalize(Q);return Q}getZ(J){let Q=this.data.array[J*this.data.stride+this.offset+2];if(this.normalized)Q=this._denormalize(Q);return Q}getW(J){let Q=this.data.array[J*this.data.stride+this.offset+3];if(this.normalized)Q=this._denormalize(Q);return Q}setXY(J,Q,$){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this}setXYZ(J,Q,$,Z){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=Z,this}setXYZW(J,Q,$,Z,K){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z),K=this._normalize(K);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=Z,this.data.array[J+3]=K,this}clone(J){if(J===void 0){Q7("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let Z=$*this.data.stride+this.offset;for(let K=0;K<this.itemSize;K++)Q.push(this.data.array[Z+K])}return new h9(new this.array.constructor(Q),this.itemSize,this.normalized)}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.clone(J);return new $7(J.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(J){if(J===void 0){Q7("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let Z=$*this.data.stride+this.offset;for(let K=0;K<this.itemSize;K++)Q.push(this.data.array[Z+K])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:Q,normalized:this.normalized}}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.toJSON(J);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):iY(J,this.data.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):oY(J,this.data.array)}}var m$=new x,dH=new x,cH=new aJ;class Q8{constructor(J=new x(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,Z){return this.normal.set(J,Q,$),this.constant=Z,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let Z=m$.subVectors($,Q).cross(dH.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(Z,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q,$=!0){let Z=J.delta(m$),K=this.normal.dot(Z);if(K===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let W=-(J.start.dot(this.normal)+this.constant)/K;if($===!0&&(W<0||W>1))return null;return Q.copy(J.start).addScaledVector(Z,W)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||cH.getNormalMatrix(J),Z=this.coplanarPoint(m$).applyMatrix4(J),K=this.normal.applyMatrix3($).normalize();return this.constant=-Z.dot(K),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var nH=0;class B8 extends M8{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:nH++}),this.uuid=e8(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rJ(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){sJ(`Material: parameter '${Q}' has value of undefined.`);continue}let Z=this[Q];if(Z===void 0){sJ(`Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(Z&&Z.isColor)Z.set($);else if(Z&&Z.isVector2&&($&&$.isVector2)||Z&&Z.isEuler&&($&&$.isEuler)||Z&&Z.isVector3&&($&&$.isVector3))Z.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,$.blending=this.blending,$.side=this.side,$.shadowSide=this.shadowSide,$.vertexColors=this.vertexColors,$.opacity=this.opacity,$.transparent=this.transparent,$.blendSrc=this.blendSrc,$.blendDst=this.blendDst,$.blendEquation=this.blendEquation,$.blendSrcAlpha=this.blendSrcAlpha,$.blendDstAlpha=this.blendDstAlpha,$.blendEquationAlpha=this.blendEquationAlpha,$.blendColor=this.blendColor.getHex(),$.blendAlpha=this.blendAlpha,$.depthFunc=this.depthFunc,$.depthTest=this.depthTest,$.depthWrite=this.depthWrite,$.colorWrite=this.colorWrite,$.clipIntersection=this.clipIntersection,$.clipShadows=this.clipShadows,$.stencilWriteMask=this.stencilWriteMask,$.stencilFunc=this.stencilFunc,$.stencilRef=this.stencilRef,$.stencilFuncMask=this.stencilFuncMask,$.stencilFail=this.stencilFail,$.stencilZFail=this.stencilZFail,$.stencilZPass=this.stencilZPass,$.stencilWrite=this.stencilWrite,$.polygonOffset=this.polygonOffset,$.polygonOffsetFactor=this.polygonOffsetFactor,$.polygonOffsetUnits=this.polygonOffsetUnits,$.dithering=this.dithering,$.alphaTest=this.alphaTest,$.alphaHash=this.alphaHash,$.alphaToCoverage=this.alphaToCoverage,$.premultipliedAlpha=this.premultipliedAlpha,$.forceSinglePass=this.forceSinglePass,$.allowOverride=this.allowOverride,$.visible=this.visible,$.toneMapped=this.toneMapped,$.name=this.name,this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)$.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)$.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(J).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)$.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)$.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)$.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)$.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)$.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)$.clippingPlanes=this.clippingPlanes.map((K)=>K.toJSON());if(this.rotation!==void 0)$.rotation=this.rotation;if(this.depthPacking!==void 0)$.depthPacking=this.depthPacking;if(this.linewidth!==void 0)$.linewidth=this.linewidth;if(this.linecap!==void 0)$.linecap=this.linecap;if(this.linejoin!==void 0)$.linejoin=this.linejoin;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.wireframe!==void 0)$.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)$.flatShading=this.flatShading;if(this.fog!==void 0)$.fog=this.fog;if(Object.keys(this.userData).length>0)$.userData=this.userData;function Z(K){let W=[];for(let Y in K){let H=K[Y];delete H.metadata,W.push(H)}return W}if(Q){let K=Z(J.textures),W=Z(J.images);if(K.length>0)$.textures=K;if(W.length>0)$.images=W}return $}fromJSON(J,Q){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new rJ().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.diffuseRoughness!==void 0)this.diffuseRoughness=J.diffuseRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum;if(J.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=J.iridescenceThicknessRange[1];if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map(($)=>new Q8().fromJSON($));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Q[J.map]||null;if(J.matcap!==void 0)this.matcap=Q[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Q[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Q[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Q[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let $=J.normalScale;if(Array.isArray($)===!1)$=[$,$];this.normalScale=new bJ().fromArray($)}if(J.displacementMap!==void 0)this.displacementMap=Q[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Q[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Q[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Q[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Q[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Q[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Q[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Q[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Q[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Q[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Q[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Q[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Q[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Q[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new bJ().fromArray(J.clearcoatNormalScale);if(J.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=Q[J.diffuseRoughnessMap]||null;if(J.iridescenceMap!==void 0)this.iridescenceMap=Q[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Q[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Q[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Q[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Q[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Q[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Q[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let Z=Q.length;$=new Array(Z);for(let K=0;K!==Z;++K)$[K]=Q[K].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}class E7 extends B8{constructor(J){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new rJ(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.rotation=J.rotation,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var I6,a6=new x,_6=new x,k6=new x,z6=new bJ,r6=new bJ,rY=new j0,t7=new x,t6=new x,e7=new x,fW=new bJ,u$=new bJ,vW=new bJ;class fQ extends n0{constructor(J=new E7){super();if(this.isSprite=!0,this.type="Sprite",I6===void 0){I6=new s0;let Q=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),$=new rZ(Q,5);I6.setIndex([0,1,2,0,2,3]),I6.setAttribute("position",new $7($,3,0,!1)),I6.setAttribute("uv",new $7($,2,3,!1))}this.geometry=I6,this.material=J,this.center=new bJ(0.5,0.5),this.count=1}intersectsFrustum(J){return J.intersectsSprite(this)}raycast(J,Q){if(J.camera===null)iJ('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(_6.setFromMatrixScale(this.matrixWorld),rY.copy(J.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(J.camera.matrixWorldInverse,this.matrixWorld),k6.setFromMatrixPosition(this.modelViewMatrix),J.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)_6.multiplyScalar(-k6.z);let $=this.material.rotation,Z,K;if($!==0)K=Math.cos($),Z=Math.sin($);let W=this.center;JQ(t7.set(-0.5,-0.5,0),k6,W,_6,Z,K),JQ(t6.set(0.5,-0.5,0),k6,W,_6,Z,K),JQ(e7.set(0.5,0.5,0),k6,W,_6,Z,K),fW.set(0,0),u$.set(1,0),vW.set(1,1);let Y=J.ray.intersectTriangle(t7,t6,e7,!1,a6);if(Y===null){if(JQ(t6.set(-0.5,0.5,0),k6,W,_6,Z,K),u$.set(0,1),Y=J.ray.intersectTriangle(t7,e7,t6,!1,a6),Y===null)return}let H=J.ray.origin.distanceTo(a6);if(H<J.near||H>J.far)return;Q.push({distance:H,point:a6.clone(),uv:y9.getInterpolation(a6,t7,t6,e7,fW,u$,vW,new bJ),face:null,object:this})}copy(J,Q){if(super.copy(J,Q),J.center!==void 0)this.center.copy(J.center);return this.material=J.material,this}toJSON(J){let Q=super.toJSON(J);return Q.object.center=this.center.toArray(),Q}}function JQ(J,Q,$,Z,K,W){if(z6.subVectors(J,$).addScalar(0.5).multiply(Z),K!==void 0)r6.x=W*z6.x-K*z6.y,r6.y=K*z6.x+W*z6.y;else r6.copy(z6);J.copy(Q),J.x+=r6.x,J.y+=r6.y,J.applyMatrix4(rY)}var F8=new x,l$=new x,QQ=new x,$Q=new x;class vQ{constructor(J=new x,Q=new x(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,F8)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=F8.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return F8.copy(this.origin).addScaledVector(this.direction,Q),F8.distanceToSquared(J)}distanceSqToSegment(J,Q,$,Z){l$.copy(J).add(Q).multiplyScalar(0.5),QQ.copy(Q).sub(J).normalize(),$Q.copy(this.origin).sub(l$);let K=J.distanceTo(Q)*0.5,W=-this.direction.dot(QQ),Y=$Q.dot(this.direction),H=-$Q.dot(QQ),U=$Q.lengthSq(),X=Math.abs(1-W*W),q,G,N,O;if(X>0)if(q=W*H-Y,G=W*Y-H,O=K*X,q>=0)if(G>=-O)if(G<=O){let V=1/X;q*=V,G*=V,N=q*(q+W*G+2*Y)+G*(W*q+G+2*H)+U}else G=K,q=Math.max(0,-(W*G+Y)),N=-q*q+G*(G+2*H)+U;else G=-K,q=Math.max(0,-(W*G+Y)),N=-q*q+G*(G+2*H)+U;else if(G<=-O)q=Math.max(0,-(-W*K+Y)),G=q>0?-K:Math.min(Math.max(-K,-H),K),N=-q*q+G*(G+2*H)+U;else if(G<=O)q=0,G=Math.min(Math.max(-K,-H),K),N=G*(G+2*H)+U;else q=Math.max(0,-(W*K+Y)),G=q>0?K:Math.min(Math.max(-K,-H),K),N=-q*q+G*(G+2*H)+U;else G=W>0?-K:K,q=Math.max(0,-(W*G+Y)),N=-q*q+G*(G+2*H)+U;if($)$.copy(this.origin).addScaledVector(this.direction,q);if(Z)Z.copy(l$).addScaledVector(QQ,G);return N}intersectSphere(J,Q){if(J.radius<0)return null;F8.subVectors(J.center,this.origin);let $=F8.dot(this.direction),Z=F8.dot(F8)-$*$,K=J.radius*J.radius;if(Z>K)return null;let W=Math.sqrt(K-Z),Y=$-W,H=$+W;if(H<0)return null;if(Y<0)return this.at(H,Q);return this.at(Y,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,Z,K,W,Y,H,U=1/this.direction.x,X=1/this.direction.y,q=1/this.direction.z,G=this.origin;if(U>=0)$=(J.min.x-G.x)*U,Z=(J.max.x-G.x)*U;else $=(J.max.x-G.x)*U,Z=(J.min.x-G.x)*U;if(X>=0)K=(J.min.y-G.y)*X,W=(J.max.y-G.y)*X;else K=(J.max.y-G.y)*X,W=(J.min.y-G.y)*X;if($>W||K>Z)return null;if(K>$||isNaN($))$=K;if(W<Z||isNaN(Z))Z=W;if(q>=0)Y=(J.min.z-G.z)*q,H=(J.max.z-G.z)*q;else Y=(J.max.z-G.z)*q,H=(J.min.z-G.z)*q;if($>H||Y>Z)return null;if(Y>$||$!==$)$=Y;if(H<Z||Z!==Z)Z=H;if(Z<0)return null;return this.at($>=0?$:Z,Q)}intersectsBox(J){return this.intersectBox(J,F8)!==null}intersectTriangle(J,Q,$,Z,K){let W=this.origin,Y=this.direction,H=Y.x,U=Y.y,X=Y.z,q=J.x-W.x,G=J.y-W.y,N=J.z-W.z,O=Q.x-W.x,V=Q.y-W.y,A=Q.z-W.z,F=$.x-W.x,E=$.y-W.y,_=$.z-W.z,k=Math.abs(H),I=Math.abs(U),P=Math.abs(X),w,R,D,j,l,v,u,t,T,a,$J,m;if(k>=I&&k>=P)if(D=H,v=q,T=O,m=F,H>=0)w=U,R=X,j=G,l=N,u=V,t=A,a=E,$J=_;else w=X,R=U,j=N,l=G,u=A,t=V,a=_,$J=E;else if(I>=P)if(D=U,v=G,T=V,m=E,U>=0)w=X,R=H,j=N,l=q,u=A,t=O,a=_,$J=F;else w=H,R=X,j=q,l=N,u=O,t=A,a=F,$J=_;else if(D=X,v=N,T=A,m=_,X>=0)w=H,R=U,j=q,l=G,u=O,t=V,a=F,$J=E;else w=U,R=H,j=G,l=q,u=V,t=O,a=E,$J=F;if(D===0)return null;let VJ=w/D,o=R/D,ZJ=1/D,FJ=j-VJ*v,SJ=l-o*v,QJ=u-VJ*T,GJ=t-o*T,vJ=a-VJ*m,uJ=$J-o*m,gJ=vJ*GJ-uJ*QJ,jJ=FJ*uJ-SJ*vJ,V0=QJ*SJ-GJ*FJ;if(Z){if(gJ<0||jJ<0||V0<0)return null}else if((gJ<0||jJ<0||V0<0)&&(gJ>0||jJ>0||V0>0))return null;let tJ=gJ+jJ+V0;if(tJ===0)return null;let eJ=ZJ*(gJ*v+jJ*T+V0*m);if(tJ>0?eJ<0:eJ>0)return null;return this.at(eJ/tJ,K)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class b0 extends B8{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rJ(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new R8,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var yW=new j0,c8=new vQ,ZQ=new x6,hW=new x,KQ=new x,WQ=new x,YQ=new x,d$=new x,XQ=new x,xW=new x,HQ=new x;class qJ extends n0{constructor(J=new s0,Q=new b0){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let Z=Q[$[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let K=0,W=Z.length;K<W;K++){let Y=Z[K].name||String(K);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Y]=K}}}}getVertexPosition(J,Q){let $=this.geometry,Z=$.attributes.position,K=$.morphAttributes.position,W=$.morphTargetsRelative;Q.fromBufferAttribute(Z,J);let Y=this.morphTargetInfluences;if(K&&Y){XQ.set(0,0,0);for(let H=0,U=K.length;H<U;H++){let X=Y[H],q=K[H];if(X===0)continue;if(d$.fromBufferAttribute(q,J),W)XQ.addScaledVector(d$,X);else XQ.addScaledVector(d$.sub(Q),X)}Q.add(XQ)}return Q}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,Z=this.material,K=this.matrixWorld;if(Z===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(ZQ.copy($.boundingSphere),ZQ.applyMatrix4(K),c8.copy(J.ray).recast(J.near),ZQ.containsPoint(c8.origin)===!1){if(c8.intersectSphere(ZQ,hW)===null)return;if(c8.origin.distanceToSquared(hW)>(J.far-J.near)**2)return}if(yW.copy(K).invert(),c8.copy(J.ray).applyMatrix4(yW),$.boundingBox!==null){if(c8.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,c8)}_computeIntersections(J,Q,$){let Z,K=this.geometry,W=this.material,Y=K.index,H=K.attributes.position,U=K.attributes.uv,X=K.attributes.uv1,q=K.attributes.normal,G=K.groups,N=K.drawRange;if(Y!==null)if(Array.isArray(W))for(let O=0,V=G.length;O<V;O++){let A=G[O],F=W[A.materialIndex],E=Math.max(A.start,N.start),_=Math.min(Y.count,Math.min(A.start+A.count,N.start+N.count));for(let k=E,I=_;k<I;k+=3){let P=Y.getX(k),w=Y.getX(k+1),R=Y.getX(k+2);if(Z=UQ(this,F,J,$,U,X,q,P,w,R),Z)Z.faceIndex=Math.floor(k/3),Z.face.materialIndex=A.materialIndex,Q.push(Z)}}else{let O=Math.max(0,N.start),V=Math.min(Y.count,N.start+N.count);for(let A=O,F=V;A<F;A+=3){let E=Y.getX(A),_=Y.getX(A+1),k=Y.getX(A+2);if(Z=UQ(this,W,J,$,U,X,q,E,_,k),Z)Z.faceIndex=Math.floor(A/3),Q.push(Z)}}else if(H!==void 0)if(Array.isArray(W))for(let O=0,V=G.length;O<V;O++){let A=G[O],F=W[A.materialIndex],E=Math.max(A.start,N.start),_=Math.min(H.count,Math.min(A.start+A.count,N.start+N.count));for(let k=E,I=_;k<I;k+=3){let P=k,w=k+1,R=k+2;if(Z=UQ(this,F,J,$,U,X,q,P,w,R),Z)Z.faceIndex=Math.floor(k/3),Z.face.materialIndex=A.materialIndex,Q.push(Z)}}else{let O=Math.max(0,N.start),V=Math.min(H.count,N.start+N.count);for(let A=O,F=V;A<F;A+=3){let E=A,_=A+1,k=A+2;if(Z=UQ(this,W,J,$,U,X,q,E,_,k),Z)Z.faceIndex=Math.floor(A/3),Q.push(Z)}}}}function sH(J,Q,$,Z,K,W,Y,H){let U;if(Q.side===1)U=Z.intersectTriangle(Y,W,K,!0,H);else U=Z.intersectTriangle(K,W,Y,Q.side===0,H);if(U===null)return null;HQ.copy(H),HQ.applyMatrix4(J.matrixWorld);let X=$.ray.origin.distanceTo(HQ);if(X<$.near||X>$.far)return null;return{distance:X,point:HQ.clone(),object:J}}function UQ(J,Q,$,Z,K,W,Y,H,U,X){J.getVertexPosition(H,KQ),J.getVertexPosition(U,WQ),J.getVertexPosition(X,YQ);let q=sH(J,Q,$,Z,KQ,WQ,YQ,xW);if(q){let G=new x;if(y9.getBarycoord(xW,KQ,WQ,YQ,G),K)q.uv=y9.getInterpolatedAttribute(K,H,U,X,G,new bJ);if(W)q.uv1=y9.getInterpolatedAttribute(W,H,U,X,G,new bJ);if(Y){if(q.normal=y9.getInterpolatedAttribute(Y,H,U,X,G,new x),q.normal.dot(Z.direction)>0)q.normal.multiplyScalar(-1)}let N={a:H,b:U,c:X,normal:new x,materialIndex:0};y9.getNormal(KQ,WQ,YQ,N.normal),q.face=N,q.barycoord=G}return q}class tZ extends Y9{constructor(J=null,Q=1,$=1,Z,K,W,Y,H,U=1003,X=1003,q,G){super(null,W,Y,H,U,X,Z,K,q,G);this.isDataTexture=!0,this.image={data:J,width:Q,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var n8=new x6,iH=new bJ(0.5,0.5),qQ=new x;class s8{constructor(J=new Q8,Q=new Q8,$=new Q8,Z=new Q8,K=new Q8,W=new Q8){this.planes=[J,Q,$,Z,K,W]}set(J,Q,$,Z,K,W){let Y=this.planes;return Y[0].copy(J),Y[1].copy(Q),Y[2].copy($),Y[3].copy(Z),Y[4].copy(K),Y[5].copy(W),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000,$=!1){let Z=this.planes,K=J.elements,W=K[0],Y=K[1],H=K[2],U=K[3],X=K[4],q=K[5],G=K[6],N=K[7],O=K[8],V=K[9],A=K[10],F=K[11],E=K[12],_=K[13],k=K[14],I=K[15];if(Z[0].setComponents(U-W,N-X,F-O,I-E).normalize(),Z[1].setComponents(U+W,N+X,F+O,I+E).normalize(),Z[2].setComponents(U+Y,N+q,F+V,I+_).normalize(),Z[3].setComponents(U-Y,N-q,F-V,I-_).normalize(),$)Z[4].setComponents(H,G,A,k).normalize(),Z[5].setComponents(U-H,N-G,F-A,I-k).normalize();else if(Z[4].setComponents(U-H,N-G,F-A,I-k).normalize(),Q===2000)Z[5].setComponents(U+H,N+G,F+A,I+k).normalize();else if(Q===2001)Z[5].setComponents(H,G,A,k).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();n8.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();n8.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(n8)}intersectsSprite(J){n8.center.set(0,0,0);let Q=iH.distanceTo(J.center);return n8.radius=0.7071067811865476+Q,n8.applyMatrix4(J.matrixWorld),this.intersectsSphere(n8)}intersectsSphere(J){let Q=this.planes,$=J.center,Z=-J.radius;for(let K=0;K<6;K++)if(Q[K].distanceToPoint($)<Z)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let Z=Q[$];if(qQ.x=Z.normal.x>0?J.max.x:J.min.x,qQ.y=Z.normal.y>0?J.max.y:J.min.y,qQ.z=Z.normal.z>0?J.max.z:J.min.z,Z.distanceToPoint(qQ)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var bW=new j0;class yQ{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(J){let Q=J.cameras,$=this._frustums;for(let Z=0;Z<Q.length;Z++){let K=Q[Z];if(bW.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),$[Z]===void 0)$[Z]=new s8;$[Z].setFromProjectionMatrix(bW,K.coordinateSystem,K.reversedDepth)}return this._count=Q.length,this}getFrustum(J){return this._frustums[J]}intersectsObject(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsObject(J))return!0;return!1}intersectsSprite(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSprite(J))return!0;return!1}intersectsSphere(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSphere(J))return!0;return!1}intersectsBox(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsBox(J))return!0;return!1}containsPoint(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].containsPoint(J))return!0;return!1}copy(J){this.coordinateSystem=J.coordinateSystem;let Q=this._frustums,$=J._frustums;for(let Z=0;Z<J._count;Z++){if(Q[Z]===void 0)Q[Z]=new s8;Q[Z].copy($[Z])}return this._count=J._count,this}clone(){return new yQ().copy(this)}}class F7 extends B8{constructor(J){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new rJ(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.size=J.size,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var gW=new j0,n$=new vQ,GQ=new x6,NQ=new x;class hQ extends n0{constructor(J=new s0,Q=new F7){super();this.isPoints=!0,this.type="Points",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,Z=this.matrixWorld,K=J.params.Points.threshold,W=$.drawRange;if($.boundingSphere===null)$.computeBoundingSphere();if(GQ.copy($.boundingSphere),GQ.applyMatrix4(Z),GQ.radius+=K,J.ray.intersectsSphere(GQ)===!1)return;gW.copy(Z).invert(),n$.copy(J.ray).applyMatrix4(gW);let Y=K/((this.scale.x+this.scale.y+this.scale.z)/3),H=Y*Y,U=$.index,q=$.attributes.position;if(U!==null){let G=Math.max(0,W.start),N=Math.min(U.count,W.start+W.count);for(let O=G,V=N;O<V;O++){let A=U.getX(O);NQ.fromBufferAttribute(q,A),pW(NQ,A,H,Z,J,Q,this)}}else{let G=Math.max(0,W.start),N=Math.min(q.count,W.start+W.count);for(let O=G,V=N;O<V;O++)NQ.fromBufferAttribute(q,O),pW(NQ,O,H,Z,J,Q,this)}}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let Z=Q[$[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let K=0,W=Z.length;K<W;K++){let Y=Z[K].name||String(K);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Y]=K}}}}}function pW(J,Q,$,Z,K,W,Y){let H=n$.distanceSqToPoint(J);if(H<$){let U=new x;n$.closestPointToPoint(J,U),U.applyMatrix4(Z);let X=K.ray.origin.distanceTo(U);if(X<K.near||X>K.far)return;W.push({distance:X,distanceToRay:Math.sqrt(H),point:U,index:Q,face:null,faceIndex:null,barycoord:null,object:Y})}}class xQ extends Y9{constructor(J=[],Q=301,$,Z,K,W,Y,H,U,X){super(J,Q,$,Z,K,W,Y,H,U,X);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class Q6 extends Y9{constructor(J,Q,$,Z,K,W,Y,H,U){super(J,Q,$,Z,K,W,Y,H,U);this.isCanvasTexture=!0,this.needsUpdate=!0}}class y8 extends Y9{constructor(J,Q,$=1014,Z,K,W,Y=1003,H=1003,U,X=1026,q=1){if(X!==1026&&X!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let G={width:J,height:Q,depth:q};super(G,Z,K,W,Y,H,X,$,U);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new q7(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);return Q.compareFunction=this.compareFunction,Q}}class bQ extends y8{constructor(J,Q=1014,$=301,Z,K,W=1003,Y=1003,H,U=1026){let X={width:J,height:J,depth:1},q=[X,X,X,X,X,X];super(J,J,Q,$,Z,K,W,Y,H,U);this.image=q,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class gQ extends Y9{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class d0 extends s0{constructor(J=1,Q=1,$=1,Z=1,K=1,W=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:Z,heightSegments:K,depthSegments:W};let Y=this;Z=Math.floor(Z),K=Math.floor(K),W=Math.floor(W);let H=[],U=[],X=[],q=[],G=0,N=0;O("z","y","x",-1,-1,$,Q,J,W,K,0),O("z","y","x",1,-1,$,Q,-J,W,K,1),O("x","z","y",1,1,J,$,Q,Z,W,2),O("x","z","y",1,-1,J,$,-Q,Z,W,3),O("x","y","z",1,-1,J,Q,$,Z,K,4),O("x","y","z",-1,-1,J,Q,-$,Z,K,5),this.setIndex(H),this.setAttribute("position",new N0(U,3)),this.setAttribute("normal",new N0(X,3)),this.setAttribute("uv",new N0(q,2));function O(V,A,F,E,_,k,I,P,w,R,D){let j=k/w,l=I/R,v=k/2,u=I/2,t=P/2,T=w+1,a=R+1,$J=0,m=0,VJ=new x;for(let o=0;o<a;o++){let ZJ=o*l-u;for(let FJ=0;FJ<T;FJ++){let SJ=FJ*j-v;VJ[V]=SJ*E,VJ[A]=ZJ*_,VJ[F]=t,U.push(VJ.x,VJ.y,VJ.z),VJ[V]=0,VJ[A]=0,VJ[F]=P>0?1:-1,X.push(VJ.x,VJ.y,VJ.z),q.push(FJ/w),q.push(1-o/R),$J+=1}}for(let o=0;o<R;o++)for(let ZJ=0;ZJ<w;ZJ++){let FJ=G+ZJ+T*o,SJ=G+ZJ+T*(o+1),QJ=G+(ZJ+1)+T*(o+1),GJ=G+(ZJ+1)+T*o;H.push(FJ,SJ,GJ),H.push(SJ,QJ,GJ),m+=6}Y.addGroup(N,m,D),N+=m,G+=$J}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new d0(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class A8 extends s0{constructor(J=1,Q=1,$=4,Z=8,K=1){super();this.type="CapsuleGeometry",this.parameters={radius:J,height:Q,capSegments:$,radialSegments:Z,heightSegments:K},Q=Math.max(0,Q),$=Math.max(1,Math.floor($)),Z=Math.max(3,Math.floor(Z)),K=Math.max(1,Math.floor(K));let W=[],Y=[],H=[],U=[],X=Q/2,q=Math.PI/2*J,G=Q,N=2*q+G,O=$*2+K,V=Z+1,A=new x,F=new x;for(let E=0;E<=O;E++){let _=0,k=0,I=0,P=0;if(E<=$){let D=E/$,j=D*Math.PI/2;k=-X-J*Math.cos(j),I=J*Math.sin(j),P=-J*Math.cos(j),_=D*q}else if(E<=$+K){let D=(E-$)/K;k=-X+D*Q,I=J,P=0,_=q+D*G}else{let D=(E-$-K)/$,j=D*Math.PI/2;k=X+J*Math.sin(j),I=J*Math.cos(j),P=J*Math.sin(j),_=q+G+D*q}let w=Math.max(0,Math.min(1,_/N)),R=0;if(E===0)R=0.5/Z;else if(E===O)R=-0.5/Z;for(let D=0;D<=Z;D++){let j=D/Z,l=j*Math.PI*2,v=Math.sin(l),u=Math.cos(l);F.x=-I*u,F.y=k,F.z=I*v,Y.push(F.x,F.y,F.z),A.set(-I*u,P,I*v),A.normalize(),H.push(A.x,A.y,A.z),U.push(j+R,w)}if(E>0){let D=(E-1)*V;for(let j=0;j<Z;j++){let l=D+j,v=D+j+1,u=E*V+j,t=E*V+j+1;W.push(l,v,u),W.push(v,t,u)}}}this.setIndex(W),this.setAttribute("position",new N0(Y,3)),this.setAttribute("normal",new N0(H,3)),this.setAttribute("uv",new N0(U,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new A8(J.radius,J.height,J.capSegments,J.radialSegments,J.heightSegments)}}class b6 extends s0{constructor(J=1,Q=32,$=0,Z=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Q,thetaStart:$,thetaLength:Z},Q=Math.max(3,Q);let K=[],W=[],Y=[],H=[],U=new x,X=new bJ;W.push(0,0,0),Y.push(0,0,1),H.push(0.5,0.5);for(let q=0,G=3;q<=Q;q++,G+=3){let N=$+q/Q*Z;U.x=J*Math.cos(N),U.y=J*Math.sin(N),W.push(U.x,U.y,U.z),Y.push(0,0,1),X.x=(W[G]/J+1)/2,X.y=(W[G+1]/J+1)/2,H.push(X.x,X.y)}for(let q=1;q<=Q;q++)K.push(q,q+1,0);this.setIndex(K),this.setAttribute("position",new N0(W,3)),this.setAttribute("normal",new N0(Y,3)),this.setAttribute("uv",new N0(H,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new b6(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class w0 extends s0{constructor(J=1,Q=1,$=1,Z=32,K=1,W=!1,Y=0,H=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:$,radialSegments:Z,heightSegments:K,openEnded:W,thetaStart:Y,thetaLength:H};let U=this;Z=Math.floor(Z),K=Math.floor(K);let X=[],q=[],G=[],N=[],O=0,V=[],A=$/2,F=0;if(E(),W===!1){if(J>0)_(!0);if(Q>0)_(!1)}this.setIndex(X),this.setAttribute("position",new N0(q,3)),this.setAttribute("normal",new N0(G,3)),this.setAttribute("uv",new N0(N,2));function E(){let k=new x,I=new x,P=0,w=(Q-J)/$;for(let R=0;R<=K;R++){let D=[],j=R/K,l=j*(Q-J)+J;for(let v=0;v<=Z;v++){let u=v/Z,t=u*H+Y,T=Math.sin(t),a=Math.cos(t);I.x=l*T,I.y=-j*$+A,I.z=l*a,q.push(I.x,I.y,I.z),k.set(T,w,a).normalize(),G.push(k.x,k.y,k.z),N.push(u,1-j),D.push(O++)}V.push(D)}for(let R=0;R<Z;R++)for(let D=0;D<K;D++){let j=V[D][R],l=V[D+1][R],v=V[D+1][R+1],u=V[D][R+1];if(J>0||D!==0)X.push(j,l,u),P+=3;if(Q>0||D!==K-1)X.push(l,v,u),P+=3}U.addGroup(F,P,0),F+=P}function _(k){let I=O,P=new bJ,w=new x,R=0,D=k===!0?J:Q,j=k===!0?1:-1;for(let v=1;v<=Z;v++)q.push(0,A*j,0),G.push(0,j,0),N.push(0.5,0.5),O++;let l=O;for(let v=0;v<=Z;v++){let t=v/Z*H+Y,T=Math.cos(t),a=Math.sin(t);w.x=D*a,w.y=A*j,w.z=D*T,q.push(w.x,w.y,w.z),G.push(0,j,0),P.x=T*0.5+0.5,P.y=a*0.5*j+0.5,N.push(P.x,P.y),O++}for(let v=0;v<Z;v++){let u=I+v,t=l+v;if(k===!0)X.push(t,t+1,u);else X.push(t+1,t,u);R+=3}U.addGroup(F,R,k===!0?1:2),F+=R}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new w0(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class x9 extends w0{constructor(J=1,Q=1,$=32,Z=1,K=!1,W=0,Y=Math.PI*2){super(0,J,Q,$,Z,K,W,Y);this.type="ConeGeometry",this.parameters={radius:J,height:Q,radialSegments:$,heightSegments:Z,openEnded:K,thetaStart:W,thetaLength:Y}}static fromJSON(J){return new x9(J.radius,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class pQ extends s0{constructor(J=[],Q=[],$=1,Z=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:J,indices:Q,radius:$,detail:Z};let K=[],W=[];if(Y(Z),U($),X(),this.setAttribute("position",new N0(K,3)),this.setAttribute("normal",new N0(K.slice(),3)),this.setAttribute("uv",new N0(W,2)),Z===0)this.computeVertexNormals();else this.normalizeNormals();function Y(E){let _=new x,k=new x,I=new x;for(let P=0;P<Q.length;P+=3)N(Q[P+0],_),N(Q[P+1],k),N(Q[P+2],I),H(_,k,I,E)}function H(E,_,k,I){let P=I+1,w=[];for(let R=0;R<=P;R++){w[R]=[];let D=E.clone().lerp(k,R/P),j=_.clone().lerp(k,R/P),l=P-R;for(let v=0;v<=l;v++)if(v===0&&R===P)w[R][v]=D;else w[R][v]=D.clone().lerp(j,v/l)}for(let R=0;R<P;R++)for(let D=0;D<2*(P-R)-1;D++){let j=Math.floor(D/2);if(D%2===0)G(w[R][j+1]),G(w[R+1][j]),G(w[R][j]);else G(w[R][j+1]),G(w[R+1][j+1]),G(w[R+1][j])}}function U(E){let _=new x;for(let k=0;k<K.length;k+=3)_.x=K[k+0],_.y=K[k+1],_.z=K[k+2],_.normalize().multiplyScalar(E),K[k+0]=_.x,K[k+1]=_.y,K[k+2]=_.z}function X(){let E=new x;for(let _=0;_<K.length;_+=3){E.x=K[_+0],E.y=K[_+1],E.z=K[_+2];let k=A(E)/2/Math.PI+0.5,I=F(E)/Math.PI+0.5;W.push(k,1-I)}O(),q()}function q(){for(let E=0;E<W.length;E+=6){let _=W[E+0],k=W[E+2],I=W[E+4],P=Math.max(_,k,I),w=Math.min(_,k,I);if(P>0.9&&w<0.1){if(_<0.2)W[E+0]+=1;if(k<0.2)W[E+2]+=1;if(I<0.2)W[E+4]+=1}}}function G(E){K.push(E.x,E.y,E.z)}function N(E,_){let k=E*3;_.x=J[k+0],_.y=J[k+1],_.z=J[k+2]}function O(){let E=new x,_=new x,k=new x,I=new x,P=new bJ,w=new bJ,R=new bJ;for(let D=0,j=0;D<K.length;D+=9,j+=6){E.set(K[D+0],K[D+1],K[D+2]),_.set(K[D+3],K[D+4],K[D+5]),k.set(K[D+6],K[D+7],K[D+8]),P.set(W[j+0],W[j+1]),w.set(W[j+2],W[j+3]),R.set(W[j+4],W[j+5]),I.copy(E).add(_).add(k).divideScalar(3);let l=A(I);V(P,j+0,E,l),V(w,j+2,_,l),V(R,j+4,k,l)}}function V(E,_,k,I){if(I<0&&E.x===1)W[_]=E.x-1;if(k.x===0&&k.z===0)W[_]=I/2/Math.PI+0.5}function A(E){return Math.atan2(E.z,-E.x)}function F(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new pQ(J.vertices,J.indices,J.radius,J.detail)}}class O7 extends s0{constructor(J=[new bJ(0,-0.5),new bJ(0.5,0),new bJ(0,0.5)],Q=12,$=0,Z=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:J,segments:Q,phiStart:$,phiLength:Z},Q=Math.floor(Q),Z=U0(Z,0,Math.PI*2);let K=[],W=[],Y=[],H=[],U=[],X=1/Q,q=new x,G=new bJ,N=new x,O=new x,V=new x,A=0,F=0;for(let E=0;E<=J.length-1;E++)switch(E){case 0:A=J[E+1].x-J[E].x,F=J[E+1].y-J[E].y,N.x=F*1,N.y=-A,N.z=F*0,V.copy(N),N.normalize(),H.push(N.x,N.y,N.z);break;case J.length-1:V.normalize(),H.push(V.x,V.y,V.z);break;default:A=J[E+1].x-J[E].x,F=J[E+1].y-J[E].y,N.x=F*1,N.y=-A,N.z=F*0,O.copy(N),N.x+=V.x,N.y+=V.y,N.z+=V.z,N.normalize(),H.push(N.x,N.y,N.z),V.copy(O)}for(let E=0;E<=Q;E++){let _=$+E*X*Z,k=Math.sin(_),I=Math.cos(_);for(let P=0;P<=J.length-1;P++){q.x=J[P].x*k,q.y=J[P].y,q.z=J[P].x*I,W.push(q.x,q.y,q.z),G.x=E/Q,G.y=P/(J.length-1),Y.push(G.x,G.y);let w=H[3*P+0]*k,R=H[3*P+1],D=H[3*P+0]*I;U.push(w,R,D)}}for(let E=0;E<Q;E++)for(let _=0;_<J.length-1;_++){let k=_+E*J.length,I=k,P=k+J.length,w=k+J.length+1,R=k+1;K.push(I,P,R),K.push(w,R,P)}this.setIndex(K),this.setAttribute("position",new N0(W,3)),this.setAttribute("uv",new N0(Y,2)),this.setAttribute("normal",new N0(U,3))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new O7(J.points,J.segments,J.phiStart,J.phiLength)}}class g6 extends pQ{constructor(J=1,Q=0){let $=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],Z=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super($,Z,J,Q);this.type="OctahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new g6(J.radius,J.detail)}}class I8 extends s0{constructor(J=1,Q=1,$=1,Z=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:Z};let K=J/2,W=Q/2,Y=Math.floor($),H=Math.floor(Z),U=Y+1,X=H+1,q=J/Y,G=Q/H,N=[],O=[],V=[],A=[];for(let F=0;F<X;F++){let E=F*G-W;for(let _=0;_<U;_++){let k=_*q-K;O.push(k,-E,0),V.push(0,0,1),A.push(_/Y),A.push(1-F/H)}}for(let F=0;F<H;F++)for(let E=0;E<Y;E++){let _=E+U*F,k=E+U*(F+1),I=E+1+U*(F+1),P=E+1+U*F;N.push(_,k,P),N.push(k,I,P)}this.setIndex(N),this.setAttribute("position",new N0(O,3)),this.setAttribute("normal",new N0(V,3)),this.setAttribute("uv",new N0(A,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new I8(J.width,J.height,J.widthSegments,J.heightSegments)}}class $6 extends s0{constructor(J=0.5,Q=1,$=32,Z=1,K=0,W=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:J,outerRadius:Q,thetaSegments:$,phiSegments:Z,thetaStart:K,thetaLength:W},$=Math.max(3,$),Z=Math.max(1,Z);let Y=[],H=[],U=[],X=[],q=J,G=(Q-J)/Z,N=new x,O=new bJ;for(let V=0;V<=Z;V++){for(let A=0;A<=$;A++){let F=K+A/$*W;N.x=q*Math.cos(F),N.y=q*Math.sin(F),H.push(N.x,N.y,N.z),U.push(0,0,1),O.x=(N.x/Q+1)/2,O.y=(N.y/Q+1)/2,X.push(O.x,O.y)}q+=G}for(let V=0;V<Z;V++){let A=V*($+1);for(let F=0;F<$;F++){let E=F+A,_=E,k=E+$+1,I=E+$+2,P=E+1;Y.push(_,k,P),Y.push(k,I,P)}}this.setIndex(Y),this.setAttribute("position",new N0(H,3)),this.setAttribute("normal",new N0(U,3)),this.setAttribute("uv",new N0(X,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new $6(J.innerRadius,J.outerRadius,J.thetaSegments,J.phiSegments,J.thetaStart,J.thetaLength)}}class T0 extends s0{constructor(J=1,Q=32,$=16,Z=0,K=Math.PI*2,W=0,Y=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:$,phiStart:Z,phiLength:K,thetaStart:W,thetaLength:Y},Q=Math.max(3,Math.floor(Q)),$=Math.max(2,Math.floor($));let H=Math.min(W+Y,Math.PI),U=0,X=[],q=new x,G=new x,N=[],O=[],V=[],A=[];for(let F=0;F<=$;F++){let E=[],_=F/$,k=W+_*Y,I=J*Math.cos(k),P=Math.sqrt(J*J-I*I),w=0;if(F===0&&W===0)w=0.5/Q;else if(F===$&&H===Math.PI)w=-0.5/Q;for(let R=0;R<=Q;R++){let D=R/Q,j=Z+D*K;q.x=-P*Math.cos(j),q.y=I,q.z=P*Math.sin(j),O.push(q.x,q.y,q.z),G.copy(q).normalize(),V.push(G.x,G.y,G.z),A.push(D+w,1-_),E.push(U++)}X.push(E)}for(let F=0;F<$;F++)for(let E=0;E<Q;E++){let _=X[F][E+1],k=X[F][E],I=X[F+1][E],P=X[F+1][E+1];if(F!==0||W>0)N.push(_,k,P);if(F!==$-1||H<Math.PI)N.push(k,I,P)}this.setIndex(N),this.setAttribute("position",new N0(O,3)),this.setAttribute("normal",new N0(V,3)),this.setAttribute("uv",new N0(A,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new T0(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class N9 extends s0{constructor(J=1,Q=0.4,$=12,Z=48,K=Math.PI*2,W=0,Y=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:$,tubularSegments:Z,arc:K,thetaStart:W,thetaLength:Y},$=Math.floor($),Z=Math.floor(Z);let H=[],U=[],X=[],q=[],G=new x,N=new x,O=new x;for(let V=0;V<=$;V++){let A=W+V/$*Y;for(let F=0;F<=Z;F++){let E=F/Z*K;N.x=(J+Q*Math.cos(A))*Math.cos(E),N.y=(J+Q*Math.cos(A))*Math.sin(E),N.z=Q*Math.sin(A),U.push(N.x,N.y,N.z),G.x=J*Math.cos(E),G.y=J*Math.sin(E),O.subVectors(N,G).normalize(),X.push(O.x,O.y,O.z),q.push(F/Z),q.push(V/$)}}for(let V=1;V<=$;V++)for(let A=1;A<=Z;A++){let F=(Z+1)*V+A-1,E=(Z+1)*(V-1)+A-1,_=(Z+1)*(V-1)+A,k=(Z+1)*V+A;H.push(F,E,k),H.push(E,_,k)}this.setIndex(H),this.setAttribute("position",new N0(U,3)),this.setAttribute("normal",new N0(X,3)),this.setAttribute("uv",new N0(q,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new N9(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc,J.thetaStart,J.thetaLength)}}function Z6(J){let Q={};for(let $ in J){Q[$]={};for(let Z in J[$]){let K=J[$][Z];if(mW(K))if(K.isRenderTargetTexture)sJ("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][Z]=null;else Q[$][Z]=K.clone();else if(Array.isArray(K))if(mW(K[0])){let W=[];for(let Y=0,H=K.length;Y<H;Y++)W[Y]=K[Y].clone();Q[$][Z]=W}else Q[$][Z]=K.slice();else Q[$][Z]=K}}return Q}function E9(J){let Q={};for(let $=0;$<J.length;$++){let Z=Z6(J[$]);for(let K in Z)Q[K]=Z[K]}return Q}function mW(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function oH(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function eZ(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return H0.workingColorSpace}var tY={clone:Z6,merge:E9},aH=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rH=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _8 extends B8{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=aH,this.fragmentShader=rH,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=Z6(J.uniforms),this.uniformsGroups=oH(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let Z in this.uniforms){let W=this.uniforms[Z].value;if(W&&W.isTexture)Q.uniforms[Z]={type:"t",value:W.toJSON(J).uuid};else if(W&&W.isColor)Q.uniforms[Z]={type:"c",value:W.getHex()};else if(W&&W.isVector2)Q.uniforms[Z]={type:"v2",value:W.toArray()};else if(W&&W.isVector3)Q.uniforms[Z]={type:"v3",value:W.toArray()};else if(W&&W.isVector4)Q.uniforms[Z]={type:"v4",value:W.toArray()};else if(W&&W.isMatrix3)Q.uniforms[Z]={type:"m3",value:W.toArray()};else if(W&&W.isMatrix4)Q.uniforms[Z]={type:"m4",value:W.toArray()};else Q.uniforms[Z]={value:W}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let Z in this.extensions)if(this.extensions[Z]===!0)$[Z]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}fromJSON(J,Q){if(super.fromJSON(J,Q),J.uniforms!==void 0)for(let $ in J.uniforms){let Z=J.uniforms[$];switch(this.uniforms[$]={},Z.type){case"t":this.uniforms[$].value=Q[Z.value]||null;break;case"c":this.uniforms[$].value=new rJ().setHex(Z.value);break;case"v2":this.uniforms[$].value=new bJ().fromArray(Z.value);break;case"v3":this.uniforms[$].value=new x().fromArray(Z.value);break;case"v4":this.uniforms[$].value=new x0().fromArray(Z.value);break;case"m3":this.uniforms[$].value=new aJ().fromArray(Z.value);break;case"m4":this.uniforms[$].value=new j0().fromArray(Z.value);break;default:this.uniforms[$].value=Z.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let $ in J.extensions)this.extensions[$]=J.extensions[$];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class JK extends _8{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Q0 extends B8{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new rJ(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rJ(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new bJ(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new R8,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class QK extends B8{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class $K extends B8{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function C6(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function EQ(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}class K6{constructor(J,Q,$,Z){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=Z!==void 0?Z:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,Z=Q[$],K=Q[$-1];$:{J:{let W;Q:{Z:if(!(J<Z)){for(let Y=$+2;;){if(Z===void 0){if(J<K)break Z;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===Y)break;if(K=Z,Z=Q[++$],J<Z)break J}W=Q.length;break Q}if(!(J>=K)){let Y=Q[1];if(J<Y)$=2,K=Y;for(let H=$-2;;){if(K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===H)break;if(Z=K,K=Q[--$-1],J>=K)break J}W=$,$=0;break Q}break $}while($<W){let Y=$+W>>>1;if(J<Q[Y])W=Y;else $=Y+1}if(Z=Q[$],K=Q[$-1],K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Z===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,K,Z)}return this.interpolate_($,K,J,Z)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,Z=this.valueSize,K=J*Z;for(let W=0;W!==Z;++W)Q[W]=$[K+W];return Q}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class ZK extends K6{constructor(J,Q,$,Z){super(J,Q,$,Z);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let Z=this.parameterPositions,K=J-2,W=J+1,Y=Z[K],H=Z[W];if(Y===void 0)switch(this.getSettings_().endingStart){case 2401:K=J,Y=2*Q-$;break;case 2402:K=Z.length-2,Y=Q+Z[K]-Z[K+1];break;default:K=J,Y=$}if(H===void 0)switch(this.getSettings_().endingEnd){case 2401:W=J,H=2*$-Q;break;case 2402:W=1,H=$+Z[1]-Z[0];break;default:W=J-1,H=Q}let U=($-Q)*0.5,X=this.valueSize;this._weightPrev=U/(Q-Y),this._weightNext=U/(H-$),this._offsetPrev=K*X,this._offsetNext=W*X}interpolate_(J,Q,$,Z){let K=this.resultBuffer,W=this.sampleValues,Y=this.valueSize,H=J*Y,U=H-Y,X=this._offsetPrev,q=this._offsetNext,G=this._weightPrev,N=this._weightNext,O=($-Q)/(Z-Q),V=O*O,A=V*O,F=-G*A+2*G*V-G*O,E=(1+G)*A+(-1.5-2*G)*V+(-0.5+G)*O+1,_=(-1-N)*A+(1.5+N)*V+0.5*O,k=N*A-N*V;for(let I=0;I!==Y;++I)K[I]=F*W[X+I]+E*W[U+I]+_*W[H+I]+k*W[q+I];return K}}class KK extends K6{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let K=this.resultBuffer,W=this.sampleValues,Y=this.valueSize,H=J*Y,U=H-Y,X=($-Q)/(Z-Q),q=1-X;for(let G=0;G!==Y;++G)K[G]=W[U+G]*q+W[H+G]*X;return K}}class WK extends K6{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J){return this.copySampleValue_(J-1)}}class YK extends K6{interpolate_(J,Q,$,Z){let K=this.resultBuffer,W=this.sampleValues,Y=this.valueSize,H=J*Y,U=H-Y,X=this.inTangents,q=this.outTangents;if(!X||!q){let O=($-Q)/(Z-Q),V=1-O;for(let A=0;A!==Y;++A)K[A]=W[U+A]*V+W[H+A]*O;return K}let G=Y*2,N=J-1;for(let O=0;O!==Y;++O){let V=W[U+O],A=W[H+O],F=N*G+O*2,E=q[F],_=q[F+1],k=J*G+O*2,I=X[k],P=X[k+1],w=eH($,Q,E,I,Z);K[O]=eY(w,V,_,P,A)}return K}}function eY(J,Q,$,Z,K){let W=1-J;return W*W*W*Q+3*W*W*J*$+3*W*J*J*Z+J*J*J*K}function tH(J,Q,$,Z,K){let W=1-J;return 3*W*W*($-Q)+6*W*J*(Z-$)+3*J*J*(K-Z)}function eH(J,Q,$,Z,K){let W=(J-Q)/(K-Q);for(let Y=0;Y<8;Y++){let H=eY(W,Q,$,Z,K)-J;if(Math.abs(H)<0.0000000001)break;let U=tH(W,Q,$,Z,K);if(Math.abs(U)<0.0000000001)break;W=Math.max(0,Math.min(1,W-H/U))}return W}class l9{constructor(J,Q,$,Z){if(J===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=C6(Q,this.TimeBufferType),this.values=C6($,this.ValueBufferType),this.setInterpolation(Z||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:C6(J.times,Array),values:C6(J.values,Array)};let Z=J.getInterpolation();if(Z!==J.DefaultInterpolation)$.interpolation=Z;if(EQ(J.settings))$.settings={inTangents:C6(J.settings.inTangents,Array),outTangents:C6(J.settings.outTangents,Array)}}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new WK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new KK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new ZK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new YK(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.inTangents=this.settings.inTangents,Q.outTangents=this.settings.outTangents;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error($);return sJ("KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]+=J;if(EQ(this.settings))uW(this.settings.inTangents,J),uW(this.settings.outTangents,J)}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]*=J;if(EQ(this.settings))lW(this.settings.inTangents,J),lW(this.settings.outTangents,J)}return this}trim(J,Q){let $=this.times,Z=$.length,K=0,W=Z-1;while(K!==Z&&$[K]<J)++K;while(W!==-1&&$[W]>Q)--W;if(++W,K!==0||W!==Z){if(K>=W)W=Math.max(W,1),K=W-1;let Y=this.getValueSize();this.times=$.slice(K,W),this.values=this.values.slice(K*Y,W*Y)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)iJ("KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,Z=this.values,K=$.length;if(K===0)iJ("KeyframeTrack: Track is empty.",this),J=!1;let W=null;for(let Y=0;Y!==K;Y++){let H=$[Y];if(typeof H==="number"&&isNaN(H)){iJ("KeyframeTrack: Time is not a valid number.",this,Y,H),J=!1;break}if(W!==null&&W>H){iJ("KeyframeTrack: Out of order keys.",this,Y,H,W),J=!1;break}W=H}if(Z!==void 0){if(TH(Z))for(let Y=0,H=Z.length;Y!==H;++Y){let U=Z[Y];if(isNaN(U)){iJ("KeyframeTrack: Value is not a valid number.",this,Y,U),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),Z=this.getInterpolation()===2302,K=J.length-1,W=1;for(let Y=1;Y<K;++Y){let H=!1,U=J[Y],X=J[Y+1];if(U!==X&&(Y!==1||U!==J[0]))if(!Z){let q=Y*$,G=q-$,N=q+$;for(let O=0;O!==$;++O){let V=Q[q+O];if(V!==Q[G+O]||V!==Q[N+O]){H=!0;break}}}else H=!0;if(H){if(Y!==W){J[W]=J[Y];let q=Y*$,G=W*$;for(let N=0;N!==$;++N)Q[G+N]=Q[q+N]}++W}}if(K>0){J[W]=J[K];for(let Y=K*$,H=W*$,U=0;U!==$;++U)Q[H+U]=Q[Y+U];++W}if(W!==J.length)this.times=J.slice(0,W),this.values=Q.slice(0,W*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),Z=new this.constructor(this.name,J,Q);if(Z.createInterpolant=this.createInterpolant,EQ(this.settings))Z.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return Z}}function uW(J,Q){for(let $=0,Z=J.length;$!==Z;$+=2)J[$]+=Q}function lW(J,Q){for(let $=0,Z=J.length;$!==Z;$+=2)J[$]*=Q}l9.prototype.ValueTypeName="";l9.prototype.TimeBufferType=Float32Array;l9.prototype.ValueBufferType=Float32Array;l9.prototype.DefaultInterpolation=2301;class W6 extends l9{constructor(J,Q,$){super(J,Q,$)}}W6.prototype.ValueTypeName="bool";W6.prototype.ValueBufferType=Array;W6.prototype.DefaultInterpolation=2300;W6.prototype.InterpolantFactoryMethodLinear=void 0;W6.prototype.InterpolantFactoryMethodSmooth=void 0;class XK extends l9{constructor(J,Q,$,Z){super(J,Q,$,Z)}}XK.prototype.ValueTypeName="color";class HK extends l9{constructor(J,Q,$,Z){super(J,Q,$,Z)}}HK.prototype.ValueTypeName="number";class UK extends K6{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let K=this.resultBuffer,W=this.sampleValues,Y=this.valueSize,H=($-Q)/(Z-Q),U=J*Y;for(let X=U+Y;U!==X;U+=4)D8.slerpFlat(K,0,W,U-Y,W,U,H);return K}}class mQ extends l9{constructor(J,Q,$,Z){super(J,Q,$,Z)}InterpolantFactoryMethodLinear(J){return new UK(this.times,this.values,this.getValueSize(),J)}}mQ.prototype.ValueTypeName="quaternion";mQ.prototype.InterpolantFactoryMethodSmooth=void 0;class Y6 extends l9{constructor(J,Q,$){super(J,Q,$)}}Y6.prototype.ValueTypeName="string";Y6.prototype.ValueBufferType=Array;Y6.prototype.DefaultInterpolation=2300;Y6.prototype.InterpolantFactoryMethodLinear=void 0;Y6.prototype.InterpolantFactoryMethodSmooth=void 0;class qK extends l9{constructor(J,Q,$,Z){super(J,Q,$,Z)}}qK.prototype.ValueTypeName="vector";class GK{constructor(J,Q,$){let Z=this,K=!1,W=0,Y=0,H=void 0,U=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this._abortController=null,this.itemStart=function(X){if(Y++,K===!1){if(Z.onStart!==void 0)Z.onStart(X,W,Y)}K=!0},this.itemEnd=function(X){if(W++,Z.onProgress!==void 0)Z.onProgress(X,W,Y);if(W===Y){if(K=!1,Z.onLoad!==void 0)Z.onLoad()}},this.itemError=function(X){if(Z.onError!==void 0)Z.onError(X)},this.resolveURL=function(X){if(X=X.normalize("NFC"),H)return H(X);return X},this.setURLModifier=function(X){return H=X,this},this.addHandler=function(X,q){return U.push(X,q),this},this.removeHandler=function(X){let q=U.indexOf(X);if(q!==-1)U.splice(q,2);return this},this.getHandler=function(X){for(let q=0,G=U.length;q<G;q+=2){let N=U[q],O=U[q+1];if(N.global)N.lastIndex=0;if(N.test(X))return O}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var JX=new GK;class NK{constructor(J){if(this.manager=J!==void 0?J:JX,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let $=this;return new Promise(function(Z,K){$.load(J,Z,Q,K)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}setPriority(J){return this.priority=J,this}setCache(J){return this.cache=J,this}abort(){return this}}NK.DEFAULT_MATERIAL_NAME="__DEFAULT";class R7 extends n0{static registerNode(J){this.prototype._lightNode=J}constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new rJ(J),this.intensity=Q}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);return Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,Q}}class uQ extends R7{constructor(J,Q,$){super(J,$);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(n0.DEFAULT_UP),this.updateMatrix(),this.groundColor=new rJ(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}toJSON(J){let Q=super.toJSON(J);return Q.object.groundColor=this.groundColor.getHex(),Q}}var c$=new j0,dW=new x,cW=new x;class lQ{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bJ(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new j0,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new s8,this._frameExtents=new bJ(1,1),this._viewportCount=1,this._viewports=[new x0(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera;dW.setFromMatrixPosition(J.matrixWorld),Q.position.copy(dW),cW.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(cW),Q.updateMatrixWorld(),this._updateMatrix(Q,this.matrix,this._frustum)}_updateMatrix(J,Q,$,Z){c$.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),$.setFromProjectionMatrix(c$,J.coordinateSystem,J.reversedDepth);let K=this._frameExtents,W=Z?Z.z/K.x:1,Y=Z?Z.w/K.y:1,H=Z?Z.x/K.x:0,U=Z?Z.y/K.y:0;if(J.coordinateSystem===2001||J.reversedDepth)Q.set(0.5*W,0,0,0.5*W+H,0,0.5*Y,0,0.5*Y+U,0,0,1,0,0,0,0,1);else Q.set(0.5*W,0,0,0.5*W+H,0,0.5*Y,0,0.5*Y+U,0,0,0.5,0.5,0,0,0,1);Q.multiply(c$)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.autoUpdate=J.autoUpdate,this.needsUpdate=J.needsUpdate,this.normalBias=J.normalBias,this.blurSamples=J.blurSamples,this.mapSize.copy(J.mapSize),this.mapType=J.mapType,this.biasNode=J.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};return J.intensity=this.intensity,J.bias=this.bias,J.normalBias=this.normalBias,J.radius=this.radius,J.blurSamples=this.blurSamples,J.mapSize=this.mapSize.toArray(),J.mapType=this.mapType,J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var FQ=new x,OQ=new D8,J8=new x;class dQ extends n0{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new j0,this.projectionMatrix=new j0,this.projectionMatrixInverse=new j0,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(FQ,OQ,J8),J8.x===1&&J8.y===1&&J8.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(FQ,OQ,J8.set(1,1,1)).invert()}updateWorldMatrix(J,Q,$=!1){if(super.updateWorldMatrix(J,Q,$),this.matrixWorld.decompose(FQ,OQ,J8),J8.x===1&&J8.y===1&&J8.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(FQ,OQ,J8.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}var S8=new x,nW=new bJ,sW=new bJ;class I9 extends dQ{constructor(J=50,Q=1,$=0.1,Z=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=Z,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=RQ*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(I$*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return RQ*2*Math.atan(Math.tan(I$*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){S8.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(S8.x,S8.y).multiplyScalar(-J/S8.z),S8.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(S8.x,S8.y).multiplyScalar(-J/S8.z)}getViewSize(J,Q){return this.getViewBounds(J,nW,sW),Q.subVectors(sW,nW)}setViewOffset(J,Q,$,Z,K,W){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=Z,this.view.width=K,this.view.height=W,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(I$*0.5*this.fov)/this.zoom,$=2*Q,Z=this.aspect*$,K=-0.5*Z,W=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:H,fullHeight:U}=W;K+=W.offsetX*Z/H,Q-=W.offsetY*$/U,Z*=W.width/H,$*=W.height/U}let Y=this.filmOffset;if(Y!==0)K+=J*Y/this.getFilmWidth();this.projectionMatrix.makePerspective(K,K+Z,Q,Q-$,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}class QX extends lQ{constructor(){super(new I9(90,1,0.5,500));this.isPointLightShadow=!0}}class k8 extends R7{constructor(J,Q,$=0,Z=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=$,this.decay=Z,this.shadow=new QX}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.distance=this.distance,Q.object.decay=this.decay,Q.object.shadow=this.shadow.toJSON(),Q}}class cQ extends dQ{constructor(J=-1,Q=1,$=1,Z=-1,K=0.1,W=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=Z,this.near=K,this.far=W,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,Z,K,W){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=Z,this.view.width=K,this.view.height=W,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,Z=(this.top+this.bottom)/2,K=$-J,W=$+J,Y=Z+Q,H=Z-Q;if(this.view!==null&&this.view.enabled){let U=(this.right-this.left)/this.view.fullWidth/this.zoom,X=(this.top-this.bottom)/this.view.fullHeight/this.zoom;K+=U*this.view.offsetX,W=K+U*this.view.width,Y-=X*this.view.offsetY,H=Y-X*this.view.height}this.projectionMatrix.makeOrthographic(K,W,Y,H,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class $X extends lQ{constructor(){super(new cQ(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class nQ extends R7{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(n0.DEFAULT_UP),this.updateMatrix(),this.target=new n0,this.shadow=new $X}dispose(){super.dispose(),this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.shadow=this.shadow.toJSON(),Q.object.target=this.target.uuid,Q}}var P6=-90,T6=1;class V7 extends n0{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let Z=new I9(P6,T6,J,Q);Z.layers=this.layers,this.add(Z);let K=new I9(P6,T6,J,Q);K.layers=this.layers,this.add(K);let W=new I9(P6,T6,J,Q);W.layers=this.layers,this.add(W);let Y=new I9(P6,T6,J,Q);Y.layers=this.layers,this.add(Y);let H=new I9(P6,T6,J,Q);H.layers=this.layers,this.add(H);let U=new I9(P6,T6,J,Q);U.layers=this.layers,this.add(U)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,Z,K,W,Y,H]=Q;for(let U of Q)this.remove(U);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),Z.up.set(0,1,0),Z.lookAt(-1,0,0),K.up.set(0,0,-1),K.lookAt(0,1,0),W.up.set(0,0,1),W.lookAt(0,-1,0),Y.up.set(0,1,0),Y.lookAt(0,0,1),H.up.set(0,1,0),H.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),Z.up.set(0,-1,0),Z.lookAt(1,0,0),K.up.set(0,0,1),K.lookAt(0,1,0),W.up.set(0,0,-1),W.lookAt(0,-1,0),Y.up.set(0,-1,0),Y.lookAt(0,0,1),H.up.set(0,-1,0),H.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let U of Q)this.add(U),U.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:Z}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[K,W,Y,H,U,X]=this.children,q=J.getRenderTarget(),G=J.getActiveCubeFace(),N=J.getActiveMipmapLevel(),O=J.xr.enabled;J.xr.enabled=!1;let V=$.texture.mipmapsAutoUpdate;$.texture.mipmapsAutoUpdate=!1;let A=!1;if(J.isWebGLRenderer===!0)A=J.state.buffers.depth.getReversed();else A=J.reversedDepthBuffer;if(J.setRenderTarget($,0,Z),A&&J.autoClear===!1)J.clearDepth();if(J.render(Q,K),J.setRenderTarget($,1,Z),A&&J.autoClear===!1)J.clearDepth();if(J.render(Q,W),J.setRenderTarget($,2,Z),A&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Y),J.setRenderTarget($,3,Z),A&&J.autoClear===!1)J.clearDepth();if(J.render(Q,H),J.setRenderTarget($,4,Z),A&&J.autoClear===!1)J.clearDepth();if(J.render(Q,U),$.texture.mipmapsAutoUpdate=V,J.setRenderTarget($,5,Z),A&&J.autoClear===!1)J.clearDepth();J.render(Q,X),J.setRenderTarget(q,G,N),J.xr.enabled=O,$.texture.needsPMREMUpdate=!0}}class EK extends I9{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J,this.perCameraFrustumCulled=!1}}var FK="\\[\\]\\.:\\/",J5=new RegExp("["+FK+"]","g"),OK="[^"+FK+"]",Q5="[^"+FK.replace("\\.","")+"]",$5=/((?:WC+[\/:])*)/.source.replace("WC",OK),Z5=/(WCOD+)?/.source.replace("WCOD",Q5),K5=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",OK),W5=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",OK),Y5=new RegExp("^"+$5+Z5+K5+W5+"$"),X5=["material","materials","bones","map"];class ZX{constructor(J,Q,$){let Z=$||B0.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,Z)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,Z=this._bindings[$];if(Z!==void 0)Z.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,K=$.length;Z!==K;++Z)$[Z].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class B0{constructor(J,Q,$){this.path=Q,this.parsedPath=$||B0.parseTrackName(Q),this.node=B0.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new B0(J,Q,$);else return new B0.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(J5,"")}static parseTrackName(J){let Q=Y5.exec(J);if(Q===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},Z=$.nodeName&&$.nodeName.lastIndexOf(".");if(Z!==void 0&&Z!==-1){let K=$.nodeName.substring(Z+1);if(X5.indexOf(K)!==-1)$.nodeName=$.nodeName.substring(0,Z),$.objectName=K}if($.propertyName===null||$.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(K){for(let W=0;W<K.length;W++){let Y=K[W];if(Y.name===Q||Y.uuid===Q)return Y;let H=$(Y.children);if(H)return H}return null},Z=$(J.children);if(Z)return Z}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)J[Q++]=$[Z]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,Z=Q.propertyName,K=Q.propertyIndex;if(!J)J=B0.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){sJ("PropertyBinding: No target node found for track: "+this.path+".");return}if($){let U=Q.objectIndex;switch($){case"materials":if(!J.material){iJ("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){iJ("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){iJ("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let X=0;X<J.length;X++)if(J[X].name===U){U=X;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){iJ("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){iJ("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){iJ("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(U!==void 0){if(J[U]===void 0){iJ("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[U]}}let W=J[Z];if(W===void 0){let U=Q.nodeName;iJ("PropertyBinding: Trying to update property for track: "+U+"."+Z+" but it wasn't found.",J);return}let Y=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)Y=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)Y=this.Versioning.MatrixWorldNeedsUpdate;let H=this.BindingType.Direct;if(K!==void 0){if(Z==="morphTargetInfluences"){if(!J.geometry){iJ("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){iJ("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[K]!==void 0)K=J.morphTargetDictionary[K]}H=this.BindingType.ArrayElement,this.resolvedProperty=W,this.propertyIndex=K}else if(W.fromArray!==void 0&&W.toArray!==void 0)H=this.BindingType.HasFromToArray,this.resolvedProperty=W;else if(Array.isArray(W))H=this.BindingType.EntireArray,this.resolvedProperty=W;else this.propertyName=Z;this.getValue=this.GetterByBindingType[H],this.setValue=this.SetterByBindingTypeAndVersioning[H][Y]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}B0.Composite=ZX;B0.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};B0.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};B0.prototype.GetterByBindingType=[B0.prototype._getValue_direct,B0.prototype._getValue_array,B0.prototype._getValue_arrayElement,B0.prototype._getValue_toArray];B0.prototype.SetterByBindingTypeAndVersioning=[[B0.prototype._setValue_direct,B0.prototype._setValue_direct_setNeedsUpdate,B0.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[B0.prototype._setValue_array,B0.prototype._setValue_array_setNeedsUpdate,B0.prototype._setValue_array_setMatrixWorldNeedsUpdate],[B0.prototype._setValue_arrayElement,B0.prototype._setValue_arrayElement_setNeedsUpdate,B0.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[B0.prototype._setValue_fromArray,B0.prototype._setValue_fromArray_setNeedsUpdate,B0.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var KE=new Float32Array(1);class KX{static{this.prototype.isMatrix2=!0}constructor(J,Q,$,Z){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,$,Z)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let $=0;$<4;$++)this.elements[$]=J[$+Q];return this}set(J,Q,$,Z){let K=this.elements;return K[0]=J,K[2]=Q,K[1]=$,K[3]=Z,this}}function RK(J,Q,$,Z){let K=H5(Z);switch($){case 1021:return J*Q;case 1028:return J*Q/K.components*K.byteLength;case 1029:return J*Q/K.components*K.byteLength;case 1030:return J*Q*2/K.components*K.byteLength;case 1031:return J*Q*2/K.components*K.byteLength;case 1022:return J*Q*3/K.components*K.byteLength;case 1023:return J*Q*4/K.components*K.byteLength;case 1033:return J*Q*4/K.components*K.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw new Error(`Unable to determine texture byte length for ${$} format.`)}function H5(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));if(typeof window!=="undefined")if(window.__THREE__)sJ("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="187";function zX(){let J=null,Q=!1,$=null,Z=null;function K(W,Y){Z=J.requestAnimationFrame(K),$(W,Y)}return{start:function(){if(Q===!0)return;if($===null)return;if(J===null)return;Z=J.requestAnimationFrame(K),Q=!0},stop:function(){if(J!==null)J.cancelAnimationFrame(Z);Q=!1},setAnimationLoop:function(W){$=W},setContext:function(W){J=W}}}function U5(J){let Q=new WeakMap;function $(H,U){let{array:X,usage:q}=H,G=X.byteLength,N=J.createBuffer();J.bindBuffer(U,N),J.bufferData(U,X,q),H.onUploadCallback();let O;if(X instanceof Float32Array)O=J.FLOAT;else if(typeof Float16Array!=="undefined"&&X instanceof Float16Array)O=J.HALF_FLOAT;else if(X instanceof Uint16Array)if(H.isFloat16BufferAttribute)O=J.HALF_FLOAT;else O=J.UNSIGNED_SHORT;else if(X instanceof Int16Array)O=J.SHORT;else if(X instanceof Uint32Array)O=J.UNSIGNED_INT;else if(X instanceof Int32Array)O=J.INT;else if(X instanceof Int8Array)O=J.BYTE;else if(X instanceof Uint8Array)O=J.UNSIGNED_BYTE;else if(X instanceof Uint8ClampedArray)O=J.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+X);return{buffer:N,type:O,bytesPerElement:X.BYTES_PER_ELEMENT,version:H.version,size:G}}function Z(H,U,X){let{array:q,updateRanges:G}=U;if(J.bindBuffer(X,H),G.length===0)J.bufferSubData(X,0,q);else{G.sort((O,V)=>O.start-V.start);let N=0;for(let O=1;O<G.length;O++){let V=G[N],A=G[O];if(A.start<=V.start+V.count+1)V.count=Math.max(V.count,A.start+A.count-V.start);else++N,G[N]=A}G.length=N+1;for(let O=0,V=G.length;O<V;O++){let A=G[O];J.bufferSubData(X,A.start*q.BYTES_PER_ELEMENT,q,A.start,A.count)}U.clearUpdateRanges()}U.onUploadCallback()}function K(H){if(H.isInterleavedBufferAttribute)H=H.data;return Q.get(H)}function W(H){if(H.isInterleavedBufferAttribute)H=H.data;let U=Q.get(H);if(U)J.deleteBuffer(U.buffer),Q.delete(H)}function Y(H,U){if(H.isInterleavedBufferAttribute)H=H.data;if(H.isGLBufferAttribute){let q=Q.get(H);if(!q||q.version<H.version)Q.set(H,{buffer:H.buffer,type:H.type,bytesPerElement:H.elementSize,version:H.version});return}let X=Q.get(H);if(X===void 0)Q.set(H,$(H,U));else if(X.version<H.version){if(X.size!==H.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");Z(X.buffer,H,U),X.version=H.version}}return{get:K,remove:W,update:Y}}var q5=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,G5=`#ifdef USE_ALPHAHASH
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
#endif`,N5=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,E5=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,F5=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,O5=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,R5=`#ifdef USE_AOMAP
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
#endif`,V5=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,L5=`#ifdef USE_BATCHING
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
#endif`,M5=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,D5=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,B5=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,A5=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,I5=`#ifdef USE_IRIDESCENCE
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
#endif`,_5=`#ifdef USE_BUMPMAP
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
#endif`,k5=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,z5=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,C5=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,P5=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,T5=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,S5=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,j5=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,w5=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,f5=`#define PI 3.141592653589793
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
} // validated`,v5=`vec3 transformedNormal = objectNormal;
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
#endif`,y5=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,h5=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,x5=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,b5=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,g5="gl_FragColor = linearToOutputTexel( gl_FragColor );",p5=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,m5=`#ifdef USE_ENVMAP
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
#endif`,u5=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,l5=`#ifdef USE_ENVMAP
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
#endif`,d5=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,c5=`#ifdef USE_ENVMAP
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
#endif`,n5=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,s5=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,i5=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,o5=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,a5=`#ifdef USE_GRADIENTMAP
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
}`,r5=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,t5=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,e5=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,JU=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,QU=`#ifdef USE_ENVMAP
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
#endif`,$U=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ZU=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,KU=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,WU=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,YU=`PhysicalMaterial material;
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
#endif`,XU=`uniform sampler2D dfgLUT;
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
}`,HU=`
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
#endif`,UU=`#if defined( RE_IndirectDiffuse )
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
#endif`,qU=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,GU=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,NU=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,EU=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,FU=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,OU=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,RU=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,VU=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,LU=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,MU=`#if defined( USE_POINTS_UV )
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
#endif`,DU=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,BU=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,AU=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,IU=`#if defined( USE_MORPHCOLORS )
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
#endif`,_U=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kU=`#ifdef USE_MORPHTARGETS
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
#endif`,zU=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,CU=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,PU=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,TU=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,SU=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jU=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,wU=`#ifdef USE_NORMALMAP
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
#endif`,fU=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vU=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yU=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hU=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xU=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bU=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gU=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pU=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mU=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,uU=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lU=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dU=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cU=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nU=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sU=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,iU=`float getShadowMask() {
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
}`,oU=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,aU=`#ifdef USE_SKINNING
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
#endif`,rU=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tU=`#ifdef USE_SKINNING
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
#endif`,eU=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jq=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qq=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$q=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zq=`#ifdef USE_TRANSMISSION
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
#endif`,Kq=`#ifdef USE_TRANSMISSION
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
#endif`,Wq=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yq=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xq=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hq=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Uq=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qq=`uniform sampler2D t2D;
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
}`,Gq=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nq=`uniform float backgroundBlurriness;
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
}`,Eq=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fq=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Oq=`#include <common>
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
}`,Rq=`#if DEPTH_PACKING == 3200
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
}`,Vq=`#define DISTANCE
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
}`,Lq=`#define DISTANCE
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
}`,Mq=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dq=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bq=`uniform float scale;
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
}`,Aq=`uniform vec3 diffuse;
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
}`,Iq=`#include <common>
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
}`,_q=`uniform vec3 diffuse;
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
}`,kq=`#define LAMBERT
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
}`,zq=`#define LAMBERT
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
}`,Cq=`#define MATCAP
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
}`,Pq=`#define MATCAP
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
}`,Tq=`#define NORMAL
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
}`,Sq=`#define NORMAL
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
}`,jq=`#define PHONG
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
}`,wq=`#define PHONG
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
}`,fq=`#define STANDARD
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
}`,vq=`#define STANDARD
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
}`,yq=`#define TOON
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
}`,hq=`#define TOON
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
}`,xq=`uniform float size;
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
}`,bq=`uniform vec3 diffuse;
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
}`,gq=`#include <common>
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
}`,pq=`uniform vec3 color;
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
}`,mq=`uniform float rotation;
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
}`,uq=`uniform vec3 diffuse;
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
}`,Z0={alphahash_fragment:q5,alphahash_pars_fragment:G5,alphamap_fragment:N5,alphamap_pars_fragment:E5,alphatest_fragment:F5,alphatest_pars_fragment:O5,aomap_fragment:R5,aomap_pars_fragment:V5,batching_pars_vertex:L5,batching_vertex:M5,begin_vertex:D5,beginnormal_vertex:B5,bsdfs:A5,iridescence_fragment:I5,bumpmap_pars_fragment:_5,clipping_planes_fragment:k5,clipping_planes_pars_fragment:z5,clipping_planes_pars_vertex:C5,clipping_planes_vertex:P5,color_fragment:T5,color_pars_fragment:S5,color_pars_vertex:j5,color_vertex:w5,common:f5,defaultnormal_vertex:v5,displacementmap_pars_vertex:y5,displacementmap_vertex:h5,emissivemap_fragment:x5,emissivemap_pars_fragment:b5,colorspace_fragment:g5,colorspace_pars_fragment:p5,envmap_fragment:m5,envmap_common_pars_fragment:u5,envmap_pars_fragment:l5,envmap_pars_vertex:d5,envmap_physical_pars_fragment:QU,envmap_vertex:c5,fog_vertex:n5,fog_pars_vertex:s5,fog_fragment:i5,fog_pars_fragment:o5,gradientmap_pars_fragment:a5,lightmap_pars_fragment:r5,lights_lambert_fragment:t5,lights_lambert_pars_fragment:e5,lights_pars_begin:JU,lights_toon_fragment:$U,lights_toon_pars_fragment:ZU,lights_phong_fragment:KU,lights_phong_pars_fragment:WU,lights_physical_fragment:YU,lights_physical_pars_fragment:XU,lights_fragment_begin:HU,lights_fragment_maps:UU,lights_fragment_end:qU,lightprobes_pars_fragment:GU,logdepthbuf_fragment:NU,logdepthbuf_pars_fragment:EU,logdepthbuf_pars_vertex:FU,logdepthbuf_vertex:OU,map_fragment:RU,map_pars_fragment:VU,map_particle_fragment:LU,map_particle_pars_fragment:MU,metalnessmap_fragment:DU,metalnessmap_pars_fragment:BU,morphinstance_vertex:AU,morphcolor_vertex:IU,morphnormal_vertex:_U,morphtarget_pars_vertex:kU,morphtarget_vertex:zU,normal_fragment_begin:CU,normal_fragment_maps:PU,normal_pars_fragment:TU,normal_pars_vertex:SU,normal_vertex:jU,normalmap_pars_fragment:wU,clearcoat_normal_fragment_begin:fU,clearcoat_normal_fragment_maps:vU,clearcoat_pars_fragment:yU,iridescence_pars_fragment:hU,opaque_fragment:xU,packing:bU,premultiplied_alpha_fragment:gU,project_vertex:pU,dithering_fragment:mU,dithering_pars_fragment:uU,roughnessmap_fragment:lU,roughnessmap_pars_fragment:dU,shadowmap_pars_fragment:cU,shadowmap_pars_vertex:nU,shadowmap_vertex:sU,shadowmask_pars_fragment:iU,skinbase_vertex:oU,skinning_pars_vertex:aU,skinning_vertex:rU,skinnormal_vertex:tU,specularmap_fragment:eU,specularmap_pars_fragment:Jq,tonemapping_fragment:Qq,tonemapping_pars_fragment:$q,transmission_fragment:Zq,transmission_pars_fragment:Kq,uv_pars_fragment:Wq,uv_pars_vertex:Yq,uv_vertex:Xq,worldpos_vertex:Hq,background_vert:Uq,background_frag:qq,backgroundCube_vert:Gq,backgroundCube_frag:Nq,cube_vert:Eq,cube_frag:Fq,depth_vert:Oq,depth_frag:Rq,distance_vert:Vq,distance_frag:Lq,equirect_vert:Mq,equirect_frag:Dq,linedashed_vert:Bq,linedashed_frag:Aq,meshbasic_vert:Iq,meshbasic_frag:_q,meshlambert_vert:kq,meshlambert_frag:zq,meshmatcap_vert:Cq,meshmatcap_frag:Pq,meshnormal_vert:Tq,meshnormal_frag:Sq,meshphong_vert:jq,meshphong_frag:wq,meshphysical_vert:fq,meshphysical_frag:vq,meshtoon_vert:yq,meshtoon_frag:hq,points_vert:xq,points_frag:bq,shadow_vert:gq,shadow_frag:pq,sprite_vert:mq,sprite_frag:uq},zJ={common:{diffuse:{value:new rJ(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new aJ},alphaMap:{value:null},alphaMapTransform:{value:new aJ},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new aJ}},envmap:{envMap:{value:null},envMapRotation:{value:new aJ},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new aJ}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new aJ}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new aJ},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new aJ},normalScale:{value:new bJ(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new aJ},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new aJ}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new aJ}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new aJ}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new rJ(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new rJ(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new aJ},alphaTest:{value:0},uvTransform:{value:new aJ}},sprite:{diffuse:{value:new rJ(16777215)},opacity:{value:1},center:{value:new bJ(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new aJ},alphaMap:{value:null},alphaMapTransform:{value:new aJ},alphaTest:{value:0}}},W8={basic:{uniforms:E9([zJ.common,zJ.specularmap,zJ.envmap,zJ.aomap,zJ.lightmap,zJ.fog]),vertexShader:Z0.meshbasic_vert,fragmentShader:Z0.meshbasic_frag},lambert:{uniforms:E9([zJ.common,zJ.specularmap,zJ.envmap,zJ.aomap,zJ.lightmap,zJ.emissivemap,zJ.bumpmap,zJ.normalmap,zJ.displacementmap,zJ.fog,zJ.lights,{emissive:{value:new rJ(0)},envMapIntensity:{value:1}}]),vertexShader:Z0.meshlambert_vert,fragmentShader:Z0.meshlambert_frag},phong:{uniforms:E9([zJ.common,zJ.specularmap,zJ.envmap,zJ.aomap,zJ.lightmap,zJ.emissivemap,zJ.bumpmap,zJ.normalmap,zJ.displacementmap,zJ.fog,zJ.lights,{emissive:{value:new rJ(0)},specular:{value:new rJ(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Z0.meshphong_vert,fragmentShader:Z0.meshphong_frag},standard:{uniforms:E9([zJ.common,zJ.envmap,zJ.aomap,zJ.lightmap,zJ.emissivemap,zJ.bumpmap,zJ.normalmap,zJ.displacementmap,zJ.roughnessmap,zJ.metalnessmap,zJ.fog,zJ.lights,{emissive:{value:new rJ(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Z0.meshphysical_vert,fragmentShader:Z0.meshphysical_frag},toon:{uniforms:E9([zJ.common,zJ.aomap,zJ.lightmap,zJ.emissivemap,zJ.bumpmap,zJ.normalmap,zJ.displacementmap,zJ.gradientmap,zJ.fog,zJ.lights,{emissive:{value:new rJ(0)}}]),vertexShader:Z0.meshtoon_vert,fragmentShader:Z0.meshtoon_frag},matcap:{uniforms:E9([zJ.common,zJ.bumpmap,zJ.normalmap,zJ.displacementmap,zJ.fog,{matcap:{value:null}}]),vertexShader:Z0.meshmatcap_vert,fragmentShader:Z0.meshmatcap_frag},points:{uniforms:E9([zJ.points,zJ.fog]),vertexShader:Z0.points_vert,fragmentShader:Z0.points_frag},dashed:{uniforms:E9([zJ.common,zJ.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Z0.linedashed_vert,fragmentShader:Z0.linedashed_frag},depth:{uniforms:E9([zJ.common,zJ.displacementmap]),vertexShader:Z0.depth_vert,fragmentShader:Z0.depth_frag},normal:{uniforms:E9([zJ.common,zJ.bumpmap,zJ.normalmap,zJ.displacementmap,{opacity:{value:1}}]),vertexShader:Z0.meshnormal_vert,fragmentShader:Z0.meshnormal_frag},sprite:{uniforms:E9([zJ.sprite,zJ.fog]),vertexShader:Z0.sprite_vert,fragmentShader:Z0.sprite_frag},background:{uniforms:{uvTransform:{value:new aJ},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Z0.background_vert,fragmentShader:Z0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new aJ}},vertexShader:Z0.backgroundCube_vert,fragmentShader:Z0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Z0.cube_vert,fragmentShader:Z0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Z0.equirect_vert,fragmentShader:Z0.equirect_frag},distance:{uniforms:E9([zJ.common,zJ.displacementmap,{referencePosition:{value:new x},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Z0.distance_vert,fragmentShader:Z0.distance_frag},shadow:{uniforms:E9([zJ.lights,zJ.fog,{color:{value:new rJ(0)},opacity:{value:1}}]),vertexShader:Z0.shadow_vert,fragmentShader:Z0.shadow_frag}};W8.physical={uniforms:E9([W8.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new aJ},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new aJ},clearcoatNormalScale:{value:new bJ(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new aJ},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new aJ},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new aJ},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new aJ},sheen:{value:0},sheenColor:{value:new rJ(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new aJ},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new aJ},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new aJ},transmissionSamplerSize:{value:new bJ},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new aJ},attenuationDistance:{value:0},attenuationColor:{value:new rJ(0)},specularColor:{value:new rJ(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new aJ},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new aJ},anisotropyVector:{value:new bJ},anisotropyMap:{value:null},anisotropyMapTransform:{value:new aJ}}]),vertexShader:Z0.meshphysical_vert,fragmentShader:Z0.meshphysical_frag};var sQ={r:0,b:0,g:0},lq=new j0,CX=new aJ;CX.set(-1,0,0,0,1,0,0,0,1);function dq(J,Q,$,Z,K,W){let Y=new rJ(0),H=K===!0?0:1,U,X,q=null,G=0,N=null;function O(_){let k=_.isScene===!0?_.background:null;if(k&&k.isTexture){let I=_.backgroundBlurriness>0;k=Q.get(k,I)}return k}function V(_){let k=!1,I=O(_);if(I===null)F(Y,H);else if(I&&I.isColor)F(I,1),k=!0;let P=J.xr.getEnvironmentBlendMode();if(P==="additive")$.buffers.color.setClear(0,0,0,1,W);else if(P==="alpha-blend")$.buffers.color.setClear(0,0,0,0,W);if(J.autoClear||k)$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function A(_,k){let I=O(k);if(I&&I.isCubeTexture){if(X===void 0)X=new qJ(new d0(1,1,1),new _8({name:"BackgroundCubeMaterial",uniforms:Z6(W8.backgroundCube.uniforms),vertexShader:W8.backgroundCube.vertexShader,fragmentShader:W8.backgroundCube.fragmentShader,side:P9,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),X.geometry.deleteAttribute("normal"),X.geometry.deleteAttribute("uv"),X.onBeforeRender=function(P,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(X.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),Z.update(X);if(X.material.uniforms.envMap.value=I,X.material.uniforms.backgroundBlurriness.value=k.backgroundBlurriness,X.material.uniforms.backgroundIntensity.value=k.backgroundIntensity,X.material.uniforms.backgroundRotation.value.setFromMatrix4(lq.makeRotationFromEuler(k.backgroundRotation)).transpose(),I.isRenderTargetTexture===!1)X.material.uniforms.backgroundRotation.value.premultiply(CX);if(X.material.toneMapped=H0.getTransfer(I.colorSpace)!==P0,q!==I||G!==I.version||N!==J.toneMapping)X.material.needsUpdate=!0,q=I,G=I.version,N=J.toneMapping;X.layers.enableAll(),_.unshift(X,X.geometry,X.material,0,0,null)}else if(I&&I.isTexture){if(U===void 0)U=new qJ(new I8(2,2),new _8({name:"BackgroundMaterial",uniforms:Z6(W8.background.uniforms),vertexShader:W8.background.vertexShader,fragmentShader:W8.background.fragmentShader,side:f6,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),U.geometry.deleteAttribute("normal"),Object.defineProperty(U.material,"map",{get:function(){return this.uniforms.t2D.value}}),Z.update(U);if(U.material.uniforms.t2D.value=I,U.material.uniforms.backgroundIntensity.value=k.backgroundIntensity,U.material.toneMapped=H0.getTransfer(I.colorSpace)!==P0,I.matrixAutoUpdate===!0)I.updateMatrix();if(U.material.uniforms.uvTransform.value.copy(I.matrix),q!==I||G!==I.version||N!==J.toneMapping)U.material.needsUpdate=!0,q=I,G=I.version,N=J.toneMapping;U.layers.enableAll(),_.unshift(U,U.geometry,U.material,0,0,null)}}function F(_,k){_.getRGB(sQ,eZ(J)),$.buffers.color.setClear(sQ.r,sQ.g,sQ.b,k,W)}function E(){if(X!==void 0)X.geometry.dispose(),X.material.dispose(),X=void 0;if(U!==void 0)U.geometry.dispose(),U.material.dispose(),U=void 0}return{getClearColor:function(){return Y},setClearColor:function(_,k=1){Y.set(_),H=k,F(Y,H)},getClearAlpha:function(){return H},setClearAlpha:function(_){H=_,F(Y,H)},render:V,addToRenderList:A,dispose:E}}function cq(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),Z={},K=N(null),W=K,Y=!1;function H(v,u,t,T,a){let $J=!1,m=G(v,T,t,u);if(W!==m)W=m,X(W.object);if($J=O(v,T,t,a),$J)V(v,T,t,a);if(a!==null)Q.update(a,J.ELEMENT_ARRAY_BUFFER);if($J||Y){if(Y=!1,I(v,u,t,T),a!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(a).buffer)}}function U(){return J.createVertexArray()}function X(v){return J.bindVertexArray(v)}function q(v){return J.deleteVertexArray(v)}function G(v,u,t,T){let a=T.wireframe===!0,$J=Z[u.id];if($J===void 0)$J={},Z[u.id]=$J;let m=v.isInstancedMesh===!0?v.id:0,VJ=$J[m];if(VJ===void 0)VJ={},$J[m]=VJ;let o=VJ[t.id];if(o===void 0)o={},VJ[t.id]=o;let ZJ=o[a];if(ZJ===void 0)ZJ=N(U()),o[a]=ZJ;return ZJ}function N(v){let u=[],t=[],T=[];for(let a=0;a<$;a++)u[a]=0,t[a]=0,T[a]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:u,enabledAttributes:t,attributeDivisors:T,object:v,attributes:{},index:null}}function O(v,u,t,T){let a=W.attributes,$J=u.attributes,m=0,VJ=t.getAttributes();for(let o in VJ)if(VJ[o].location>=0){let FJ=a[o],SJ=$J[o];if(SJ===void 0){if(o==="instanceMatrix"&&v.instanceMatrix)SJ=v.instanceMatrix;if(o==="instanceColor"&&v.instanceColor)SJ=v.instanceColor}if(FJ===void 0)return!0;if(FJ.attribute!==SJ)return!0;if(SJ&&FJ.data!==SJ.data)return!0;m++}if(W.attributesNum!==m)return!0;if(W.index!==T)return!0;return!1}function V(v,u,t,T){let a={},$J=u.attributes,m=0,VJ=t.getAttributes();for(let o in VJ)if(VJ[o].location>=0){let FJ=$J[o];if(FJ===void 0){if(o==="instanceMatrix"&&v.instanceMatrix)FJ=v.instanceMatrix;if(o==="instanceColor"&&v.instanceColor)FJ=v.instanceColor}let SJ={};if(SJ.attribute=FJ,FJ&&FJ.data)SJ.data=FJ.data;a[o]=SJ,m++}W.attributes=a,W.attributesNum=m,W.index=T}function A(){let v=W.newAttributes;for(let u=0,t=v.length;u<t;u++)v[u]=0}function F(v){E(v,0)}function E(v,u){let{newAttributes:t,enabledAttributes:T,attributeDivisors:a}=W;if(t[v]=1,T[v]===0)J.enableVertexAttribArray(v),T[v]=1;if(a[v]!==u)J.vertexAttribDivisor(v,u),a[v]=u}function _(){let{newAttributes:v,enabledAttributes:u}=W;for(let t=0,T=u.length;t<T;t++)if(u[t]!==v[t])J.disableVertexAttribArray(t),u[t]=0}function k(v,u,t,T,a,$J,m){if(m===!0)J.vertexAttribIPointer(v,u,t,a,$J);else J.vertexAttribPointer(v,u,t,T,a,$J)}function I(v,u,t,T){A();let a=T.attributes,$J=t.getAttributes(),m=u.defaultAttributeValues;for(let VJ in $J){let o=$J[VJ];if(o.location>=0){let ZJ=a[VJ];if(ZJ===void 0){if(VJ==="instanceMatrix"&&v.instanceMatrix)ZJ=v.instanceMatrix;if(VJ==="instanceColor"&&v.instanceColor)ZJ=v.instanceColor}if(ZJ!==void 0){let{normalized:FJ,itemSize:SJ}=ZJ,QJ=Q.get(ZJ);if(QJ===void 0)continue;let{buffer:GJ,type:vJ,bytesPerElement:uJ}=QJ,gJ=vJ===J.INT||vJ===J.UNSIGNED_INT||ZJ.gpuType===KZ;if(ZJ.isInterleavedBufferAttribute){let jJ=ZJ.data,V0=jJ.isInterleavedBuffer===!0?jJ.stride:jJ.itemSize,tJ=ZJ.offset;if(jJ.isInstancedInterleavedBuffer||jJ.isInstancedBufferAttribute){for(let eJ=0;eJ<o.locationSize;eJ++)E(o.location+eJ,jJ.meshPerAttribute);if(v.isInstancedMesh!==!0&&T._maxInstanceCount===void 0)T._maxInstanceCount=jJ.meshPerAttribute*jJ.count}else for(let eJ=0;eJ<o.locationSize;eJ++)F(o.location+eJ);J.bindBuffer(J.ARRAY_BUFFER,GJ);for(let eJ=0;eJ<o.locationSize;eJ++)k(o.location+eJ,SJ/o.locationSize,vJ,FJ,V0*uJ,(tJ+SJ/o.locationSize*eJ)*uJ,gJ)}else{if(ZJ.isInstancedBufferAttribute){for(let jJ=0;jJ<o.locationSize;jJ++)E(o.location+jJ,ZJ.meshPerAttribute);if(v.isInstancedMesh!==!0&&T._maxInstanceCount===void 0)T._maxInstanceCount=ZJ.meshPerAttribute*ZJ.count}else for(let jJ=0;jJ<o.locationSize;jJ++)F(o.location+jJ);J.bindBuffer(J.ARRAY_BUFFER,GJ);for(let jJ=0;jJ<o.locationSize;jJ++)k(o.location+jJ,SJ/o.locationSize,vJ,FJ,SJ*uJ,SJ/o.locationSize*jJ*uJ,gJ)}}else if(m!==void 0){let FJ=m[VJ];if(FJ!==void 0)switch(FJ.length){case 2:J.vertexAttrib2fv(o.location,FJ);break;case 3:J.vertexAttrib3fv(o.location,FJ);break;case 4:J.vertexAttrib4fv(o.location,FJ);break;default:J.vertexAttrib1fv(o.location,FJ)}}}}_()}function P(){j();for(let v in Z){let u=Z[v];for(let t in u){let T=u[t];for(let a in T){let $J=T[a];for(let m in $J)q($J[m].object),delete $J[m];delete T[a]}}delete Z[v]}}function w(v){if(Z[v.id]===void 0)return;let u=Z[v.id];for(let t in u){let T=u[t];for(let a in T){let $J=T[a];for(let m in $J)q($J[m].object),delete $J[m];delete T[a]}}delete Z[v.id]}function R(v){for(let u in Z){let t=Z[u];for(let T in t){let a=t[T];if(a[v.id]===void 0)continue;let $J=a[v.id];for(let m in $J)q($J[m].object),delete $J[m];delete a[v.id]}}}function D(v){for(let u in Z){let t=Z[u],T=v.isInstancedMesh===!0?v.id:0,a=t[T];if(a===void 0)continue;for(let $J in a){let m=a[$J];for(let VJ in m)q(m[VJ].object),delete m[VJ];delete a[$J]}if(delete t[T],Object.keys(t).length===0)delete Z[u]}}function j(){if(l(),Y=!0,W===K)return;W=K,X(W.object)}function l(){K.geometry=null,K.program=null,K.wireframe=!1}return{setup:H,reset:j,resetDefaultState:l,dispose:P,releaseStatesOfGeometry:w,releaseStatesOfObject:D,releaseStatesOfProgram:R,initAttributes:A,enableAttribute:F,disableUnusedAttributes:_}}function nq(J,Q,$){let Z;function K(U){Z=U}function W(U,X){J.drawArrays(Z,U,X),$.update(X,Z,1)}function Y(U,X,q){if(q===0)return;J.drawArraysInstanced(Z,U,X,q),$.update(X,Z,q)}function H(U,X,q){if(q===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(Z,U,0,X,0,q);let N=0;for(let O=0;O<q;O++)N+=X[O];$.update(N,Z,1)}this.setMode=K,this.render=W,this.renderInstances=Y,this.renderMultiDraw=H}function sq(J,Q,$,Z){let K;function W(){if(K!==void 0)return K;if(Q.has("EXT_texture_filter_anisotropic")===!0){let R=Q.get("EXT_texture_filter_anisotropic");K=J.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else K=0;return K}function Y(R){if(R!==L8&&Z.convert(R)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function H(R){let D=R===Z8&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(R!==o9&&R!==V8&&!D&&Z.convert(R)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function U(R){if(R==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";R="mediump"}if(R==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let X=$.precision!==void 0?$.precision:"highp",q=U(X);if(q!==X)sJ("WebGLRenderer:",X,"not supported, using",q,"instead."),X=q;let G=$.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),N=$.logarithmicDepthBuffer===!0&&G===!1;if($.reversedDepthBuffer===!0&&G===!1)sJ("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if($.logarithmicDepthBuffer===!0&&G===!0)sJ("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let O=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),V=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=J.getParameter(J.MAX_TEXTURE_SIZE),F=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),E=J.getParameter(J.MAX_VERTEX_ATTRIBS),_=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),k=J.getParameter(J.MAX_VARYING_VECTORS),I=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),P=J.getParameter(J.MAX_SAMPLES),w=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:W,getMaxPrecision:U,textureFormatReadable:Y,textureTypeReadable:H,precision:X,logarithmicDepthBuffer:N,reversedDepthBuffer:G,maxTextures:O,maxVertexTextures:V,maxTextureSize:A,maxCubemapSize:F,maxAttributes:E,maxVertexUniforms:_,maxVaryings:k,maxFragmentUniforms:I,maxSamples:P,samples:w}}function iq(J){let Q=this,$=null,Z=0,K=!1,W=!1,Y=new Q8,H=new aJ,U={value:null,needsUpdate:!1};this.uniform=U,this.numPlanes=0,this.numIntersection=0,this.init=function(G,N){let O=G.length!==0||N||Z!==0||K;return K=N,Z=G.length,O},this.beginShadows=function(){W=!0,q(null)},this.endShadows=function(){W=!1},this.setGlobalState=function(G,N){$=q(G,N,0)},this.setState=function(G,N,O){let{clippingPlanes:V,clipIntersection:A,clipShadows:F}=G,E=J.get(G);if(!K||V===null||V.length===0||W&&!F)if(W)q(null);else X();else{let _=W?0:Z,k=_*4,I=E.clippingState||null;U.value=I,I=q(V,N,k,O);for(let P=0;P!==k;++P)I[P]=$[P];E.clippingState=I,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=_}};function X(){if(U.value!==$)U.value=$,U.needsUpdate=Z>0;Q.numPlanes=Z,Q.numIntersection=0}function q(G,N,O,V){let A=G!==null?G.length:0,F=null;if(A!==0){if(F=U.value,V!==!0||F===null){let E=O+A*4,_=N.matrixWorldInverse;if(H.getNormalMatrix(_),F===null||F.length<E)F=new Float32Array(E);for(let k=0,I=O;k!==A;++k,I+=4)Y.copy(G[k]).applyMatrix4(_,H),Y.normal.toArray(F,I),F[I+3]=Y.constant}U.value=F,U.needsUpdate=!0}return Q.numPlanes=A,Q.numIntersection=0,F}}class aQ extends u9{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},Z=[$,$,$,$,$,$];this.texture=new xQ(Z),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},Z=new d0(5,5,5),K=new _8({name:"CubemapFromEquirect",uniforms:Z6($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:P9,blending:i8});K.uniforms.tEquirect.value=Q;let W=new qJ(Z,K),Y=Q.minFilter;if(Q.minFilter===w8)Q.minFilter=m9;return new V7(1,10,this).update(J,W),Q.minFilter=Y,W.geometry.dispose(),W.material.dispose(),this}clear(J,Q=!0,$=!0,Z=!0){let K=J.getRenderTarget();for(let W=0;W<6;W++)J.setRenderTarget(this,W),J.clear(Q,$,Z);J.setRenderTarget(K)}}var WX=256,oq=3,aq=20,PX=256,TX=16,rq=3,tq=new x,eq=new rJ;class oQ{constructor(J){this._renderer=J,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new V7(1,10,null),this._boxMesh=new qJ(new d0(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(J,Q=0,$=0.1,Z=100,K={}){let{size:W=256,position:Y=tq}=K,H=this._renderer;this._setSize(W);let U=this._allocateTarget(),X=this._getSourceTarget(!0);if(Q>0)X.texture.mipmapsAutoUpdate=!1;let{autoClear:q,autoClearColor:G,autoClearDepth:N,autoClearStencil:O}=H,V=J.background;if(H.autoClear=!0,H.autoClearColor=!0,H.autoClearDepth=!0,H.autoClearStencil=!0,V===null)J.background=H.getClearColor(eq);let A=new V7($,Z,X);if(A.position.copy(Y),A.update(H,J),H.autoClear=q,H.autoClearColor=G,H.autoClearDepth=N,H.autoClearStencil=O,J.background=V,Q>0)X.texture.mipmapsAutoUpdate=!0,this._blur(U,Q);return this._applyPMREM(U),U}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=HX(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=XX(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._boxMesh.geometry.dispose()}static lodToRoughness(J,Q){return Q>0?1-Math.sqrt(1-J/Q):0}_setSize(J){this._cubeSize=Math.max(WX,sY(J))}_fromTexture(J,Q){if(J.mapping===Y7||J.mapping===y6)this._setSize(J.image.length===0?WX:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);let $=Q||this._allocateTarget();return this._textureToCubemap(J),this._applyPMREM($),$}_allocateTarget(){let J=this._cubeSize,Q=YX(J,!1,!1),$=Math.log2(J)-oq;for(let Z=0;Z<=$;Z++)Q.texture.mipmaps.push({width:J>>Z,height:J>>Z});return Q.texture.name="PMREM",Q.texture.isPMREMTexture=!0,Q}_getSourceTarget(J=!1){let Q=this._cubeSize,$=this._sourceTarget;if($===null||$.width!==Q||J&&$.depthBuffer===!1){if($!==null)$.dispose();this._sourceTarget=YX(Q,!0,J)}return this._sourceTarget}_compileMaterial(J){this._boxMesh.material=J,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(J,Q,$){let Z=this._boxMesh,K=this._cubeCamera;Z.material=$,K.renderTarget=J,K.activeMipmapLevel=Q;let W=J.width>>Q;J.viewport.set(0,0,W,W),K.update(this._renderer,Z),J.viewport.set(0,0,J.width,J.height)}_textureToCubemap(J){let Q;if(J.mapping===Y7||J.mapping===y6){if(this._cubemapMaterial===null)this._cubemapMaterial=HX();Q=this._cubemapMaterial,Q.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=XX();Q=this._equirectMaterial}Q.uniforms.envMap.value=J,this._renderCube(this._getSourceTarget(),0,Q)}_applyPMREM(J){if(this._ggxMaterial===null)this._ggxMaterial=JG(),this._integrationMaterial=QG();let Q=this._cubeSize,$=J.texture.mipmaps.length-1,Z=this._ggxMaterial.uniforms;Z.envMap.value=this._sourceTarget.texture;let K=this._integrationMaterial.uniforms;K.envMap.value=this._sourceTarget.texture,K.sourceLod.value=Math.log2(Q/TX);for(let W=0;W<=$;W++){let Y=oQ.lodToRoughness(W,$);if(W>$-rq)K.roughness.value=Y,this._renderCube(J,W,this._integrationMaterial);else{let H=Y>0?Math.log2(Q)+0.5*Math.log2(6/(PX*Math.pow(Y,4)))+0.5:0;Z.roughness.value=Y,Z.lodBias.value=H,this._renderCube(J,W,this._ggxMaterial)}}}_blur(J,Q){if(this._blurMaterial===null)this._blurMaterial=$G();let $=this._blurMaterial,Z=$.uniforms,K=this._sourceTarget;Z.sigma.value=Math.min(Q,Math.PI)/Math.SQRT2,Z.envMap.value=K.texture,this._renderCube(J,0,$),Z.envMap.value=J.texture,this._renderCube(K,0,$)}}function YX(J,Q,$){return new aQ(J,{minFilter:w8,generateMipmaps:Q,type:Z8,colorSpace:mZ,depthBuffer:$})}function B7(J,Q,$){return new _8({name:J,uniforms:Q,vertexShader:Z0.cube_vert,fragmentShader:$,side:P9,blending:i8,depthTest:!1,depthWrite:!1})}function JG(){return B7("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${PX}u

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
	`)}function QG(){return B7("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:TX}},`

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
	`)}function $G(){return B7("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${aq}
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
	`)}function XX(){return B7("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function HX(){return B7("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ZG(J){let Q=new WeakMap,$=new WeakMap,Z=null;function K(N,O=!1){if(N===null||N===void 0)return null;if(O)return Y(N);return W(N)}function W(N){if(N&&N.isTexture){let O=N.mapping;if(O===VQ||O===LQ)if(Q.has(N)){let V=Q.get(N).texture;return H(V,N.mapping)}else{let V=N.image;if(V&&V.height>0){let A=new aQ(V.height);return A.fromEquirectangularTexture(J,N),Q.set(N,A),N.addEventListener("dispose",X),H(A.texture,N.mapping)}else return null}}return N}function Y(N){if(N&&N.isTexture&&N.isPMREMTexture!==!0){let O=N.mapping,V=O===VQ||O===LQ,A=O===Y7||O===y6;if(V||A){let F=$.get(N),E=F!==void 0?F.texture.pmremVersion:0;if(N.isRenderTargetTexture&&N.pmremVersion!==E){if(Z===null)Z=new oQ(J);return F=V?Z.fromEquirectangular(N,F):Z.fromCubemap(N,F),F.texture.pmremVersion=N.pmremVersion,$.set(N,F),F.texture}else if(F!==void 0)return F.texture;else{let _=N.image;if(V&&_&&_.height>0||A&&_&&U(_)){if(Z===null)Z=new oQ(J);return F=V?Z.fromEquirectangular(N):Z.fromCubemap(N),F.texture.pmremVersion=N.pmremVersion,$.set(N,F),N.addEventListener("dispose",q),F.texture}else return null}}}return N}function H(N,O){if(O===VQ)N.mapping=Y7;else if(O===LQ)N.mapping=y6;return N}function U(N){let O=0,V=6;for(let A=0;A<V;A++)if(N[A]!==void 0)O++;return O===V}function X(N){let O=N.target;O.removeEventListener("dispose",X);let V=Q.get(O);if(V!==void 0)Q.delete(O),V.dispose()}function q(N){let O=N.target;O.removeEventListener("dispose",q);let V=$.get(O);if(V!==void 0)$.delete(O),V.dispose()}function G(){if(Q=new WeakMap,$=new WeakMap,Z!==null)Z.dispose(),Z=null}return{get:K,dispose:G}}function KG(J){let Q={};function $(Z){if(Q[Z]!==void 0)return Q[Z];let K=J.getExtension(Z);return Q[Z]=K,K}return{has:function(Z){return $(Z)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(Z){let K=$(Z);if(K===null)e6("WebGLRenderer: "+Z+" extension not supported.");return K}}}function WG(J,Q,$,Z){let K={},W=new WeakMap,Y=new FinalizationRegistry((V)=>delete K[V]);function H(V){U(V.target)}function U(V){if(V.index!==null)Q.remove(V.index);for(let F in V.attributes)Q.remove(V.attributes[F]);V.removeEventListener("dispose",H),delete K[V.id],Y.unregister(V);let A=W.get(V);if(A)Q.remove(A),W.delete(V);if(Z.releaseStatesOfGeometry(V),V.isInstancedBufferGeometry===!0)delete V._maxInstanceCount;$.memory.geometries--}function X(V,A){if(K[A.id]!==void 0)return A;return A.addEventListener("dispose",H),K[A.id]=new WeakRef(A),Y.register(A,A.id,A),$.memory.geometries++,A}function q(V){let A=V.attributes;for(let F in A)Q.update(A[F],J.ARRAY_BUFFER)}function G(V){let A=V.index,F=V.attributes.position,E=0;if(F===void 0)return;let _=A!==null?A.array.length:F.array.length/3-1,I=new(F.count>=65535?wQ:jQ)(Math.ceil(_/3)*6,1),P=I.array;if(A!==null){let R=A.array;E=A.version;for(let D=0,j=0;D<_;D+=3){let l=R[D+0],v=R[D+1],u=R[D+2];P[j++]=l,P[j++]=v,P[j++]=v,P[j++]=u,P[j++]=u,P[j++]=l}}else{E=F.version;for(let R=0,D=0;R<_;R+=3){let j=R+0,l=R+1,v=R+2;P[D++]=j,P[D++]=l,P[D++]=l,P[D++]=v,P[D++]=v,P[D++]=j}}I.version=E;let w=W.get(V);if(w)Q.remove(w);W.set(V,I)}function N(V){let A=W.get(V);if(A){let F=V.index;if(F!==null){if(A.version<F.version)G(V)}}else G(V);return W.get(V)}function O(){for(let V in K){let A=K[V].deref();if(A!==void 0)U(A)}}return{get:X,update:q,getWireframeAttribute:N,dispose:O}}function YG(J,Q,$){let Z;function K(G){Z=G}let W,Y;function H(G){W=G.type,Y=G.bytesPerElement}function U(G,N){J.drawElements(Z,N,W,G*Y),$.update(N,Z,1)}function X(G,N,O){if(O===0)return;J.drawElementsInstanced(Z,N,W,G*Y,O),$.update(N,Z,O)}function q(G,N,O){if(O===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(Z,N,0,W,G,0,O);let A=0;for(let F=0;F<O;F++)A+=N[F];$.update(A,Z,1)}this.setMode=K,this.setIndex=H,this.render=U,this.renderInstances=X,this.renderMultiDraw=q}function XG(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function Z(W,Y,H){switch($.calls++,Y){case J.TRIANGLES:$.triangles+=H*(W/3);break;case J.LINES:$.lines+=H*(W/2);break;case J.LINE_STRIP:$.lines+=H*(W-1);break;case J.LINE_LOOP:$.lines+=H*W;break;case J.POINTS:$.points+=H*W;break;default:iJ("WebGLInfo: Unknown draw mode:",Y);break}}function K(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:K,update:Z}}function HG(J,Q,$){let Z=new WeakMap,K=new x0;function W(Y,H,U){let X=Y.morphTargetInfluences,q=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,G=q!==void 0?q.length:0,N=Z.get(H);if(N===void 0||N.count!==G){let j=function(){R.dispose(),Z.delete(H),H.removeEventListener("dispose",j)};if(N!==void 0)N.texture.dispose();let O=H.morphAttributes.position!==void 0,V=H.morphAttributes.normal!==void 0,A=H.morphAttributes.color!==void 0,F=H.morphAttributes.position||[],E=H.morphAttributes.normal||[],_=H.morphAttributes.color||[],k=0;if(O===!0)k=1;if(V===!0)k=2;if(A===!0)k=3;let I=H.attributes.position.count*k,P=1;if(I>Q.maxTextureSize)P=Math.ceil(I/Q.maxTextureSize),I=Q.maxTextureSize;let w=new Float32Array(I*P*4*G),R=new PQ(w,I,P,G);R.type=V8,R.needsUpdate=!0;let D=k*4;for(let l=0;l<G;l++){let v=F[l],u=E[l],t=_[l],T=I*P*4*l;for(let a=0;a<v.count;a++){let $J=a*D;if(O===!0)K.fromBufferAttribute(v,a),w[T+$J+0]=K.x,w[T+$J+1]=K.y,w[T+$J+2]=K.z,w[T+$J+3]=0;if(V===!0)K.fromBufferAttribute(u,a),w[T+$J+4]=K.x,w[T+$J+5]=K.y,w[T+$J+6]=K.z,w[T+$J+7]=0;if(A===!0)K.fromBufferAttribute(t,a),w[T+$J+8]=K.x,w[T+$J+9]=K.y,w[T+$J+10]=K.z,w[T+$J+11]=t.itemSize===4?K.w:1}}N={count:G,texture:R,size:new bJ(I,P)},Z.set(H,N),H.addEventListener("dispose",j)}if(Y.isInstancedMesh===!0&&Y.morphTexture!==null)U.getUniforms().setValue(J,"morphTexture",Y.morphTexture,$);else{let O=0;for(let A=0;A<X.length;A++)O+=X[A];let V=H.morphTargetsRelative?1:1-O;U.getUniforms().setValue(J,"morphTargetBaseInfluence",V),U.getUniforms().setValue(J,"morphTargetInfluences",X)}U.getUniforms().setValue(J,"morphTargetsTexture",N.texture,$),U.getUniforms().setValue(J,"morphTargetsTextureSize",N.size)}return{update:W}}function UG(J,Q,$,Z,K){let W=new WeakMap;function Y(X){let q=K.render.frame,G=X.geometry,N=Q.get(X,G);if(W.get(N)!==q)Q.update(N),W.set(N,q);if(X.isInstancedMesh){if(X.hasEventListener("dispose",U)===!1)X.addEventListener("dispose",U);if(W.get(X)!==q){if($.update(X.instanceMatrix,J.ARRAY_BUFFER),X.instanceColor!==null)$.update(X.instanceColor,J.ARRAY_BUFFER);W.set(X,q)}}if(X.isSkinnedMesh){let O=X.skeleton;if(W.get(O)!==q)O.update(),W.set(O,q)}return N}function H(){W=new WeakMap}function U(X){let q=X.target;if(q.removeEventListener("dispose",U),Z.releaseStatesOfObject(q),$.remove(q.instanceMatrix),q.instanceColor!==null)$.remove(q.instanceColor)}return{update:Y,dispose:H}}var qG={[t$]:"LINEAR_TONE_MAPPING",[e$]:"REINHARD_TONE_MAPPING",[JZ]:"CINEON_TONE_MAPPING",[W7]:"ACES_FILMIC_TONE_MAPPING",[$Z]:"AGX_TONE_MAPPING",[ZZ]:"NEUTRAL_TONE_MAPPING",[QZ]:"CUSTOM_TONE_MAPPING"};function GG(J,Q,$,Z,K,W){let Y=new u9(Q,$,{type:J,depthBuffer:K,stencilBuffer:W,samples:Z?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),H=null,U=null,X=null,q=new s0;q.setAttribute("position",new N0([-1,3,0,-1,-1,0,3,-1,0],3)),q.setAttribute("uv",new N0([0,2,0,0,2,0],2));let G=new JK({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),N=new qJ(q,G),O=new cQ(-1,1,1,-1,0,1),V=null,A=null,F=!1,E,_=null,k=[],I=!1;this.setSize=function(P,w){if(Y.setSize(P,w),H!==null)H.setSize(P,w);if(U!==null)U.setSize(P,w);for(let R=0;R<k.length;R++){let D=k[R];if(D.setSize)D.setSize(P,w)}},this.setEffects=function(P){k=P,I=k.length>0&&k[0].isRenderPass===!0;let{width:w,height:R}=Y;if(k.length>0&&H===null)H=new u9(w,R,{type:Z8,depthBuffer:!1,stencilBuffer:!1}),U=new u9(w,R,{type:Z8,depthBuffer:!1,stencilBuffer:!1});let D=K===!0&&k.some((j)=>j.needsDepthTexture===!0);if(D!==(Y.depthTexture!==null)){if(D===!0&&X===null){if(X=new y8(w,R),W===!0)X.format=v8,X.type=o8}Y.dispose(),Y.depthTexture=D?X:null,Y.resolveDepthBuffer=D,Y.storeMultisampledDepthBuffer=D}for(let j=0;j<k.length;j++){let l=k[j];if(l.setSize)l.setSize(w,R);if(D&&l.needsDepthTexture===!0&&l.setDepthTexture)l.setDepthTexture(X)}},this.begin=function(P,w){if(F)return!1;if(P.toneMapping===$8&&k.length===0)return!1;if(_=w,w!==null){let{width:R,height:D}=w;if(Y.width!==R||Y.height!==D)this.setSize(R,D)}if(I===!1)P.setRenderTarget(Y);return E=P.toneMapping,P.toneMapping=$8,!0},this.hasRenderPass=function(){return I},this.end=function(P,w){P.toneMapping=E,F=!0;let R=Y,D=H;for(let j=0;j<k.length;j++){let l=k[j];if(l.enabled===!1)continue;if(l.render(P,D,R,w),l.needsSwap!==!1)R=D,D=D===H?U:H}if(V!==P.outputColorSpace||A!==P.toneMapping){if(V=P.outputColorSpace,A=P.toneMapping,G.defines={},H0.getTransfer(V)===P0)G.defines.SRGB_TRANSFER="";let j=qG[A];if(j)G.defines[j]="";G.needsUpdate=!0}G.uniforms.tDiffuse.value=R.texture,P.setRenderTarget(_),P.render(N,O),_=null,F=!1},this.isCompositing=function(){return F},this.dispose=function(){if(Y.dispose(),H!==null)H.dispose();if(U!==null)U.dispose();q.dispose(),G.dispose()}}var SX=new Y9,jX=new y8(1,1),wX=new bQ(1),fX=new PQ,vX=new aZ,yX=new xQ,UX=[],qX=[],GX=new Float32Array(16),NX=new Float32Array(9),EX=new Float32Array(4);function p6(J,Q,$){let Z=J[0];if(Z<=0||Z>0)return J;let K=Q*$,W=UX[K];if(W===void 0)W=new Float32Array(K),UX[K]=W;if(Q!==0){Z.toArray(W,0);for(let Y=1,H=0;Y!==Q;++Y)H+=$,J[Y].toArray(W,H)}return W}function e0(J,Q){if(J.length!==Q.length)return!1;for(let $=0,Z=J.length;$<Z;$++)if(J[$]!==Q[$])return!1;return!0}function J9(J,Q){for(let $=0,Z=Q.length;$<Z;$++)J[$]=Q[$]}function rQ(J,Q){let $=qX[Q];if($===void 0)$=new Int32Array(Q),qX[Q]=$;for(let Z=0;Z!==Q;++Z)$[Z]=J.allocateTextureUnit();return $}function NG(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function EG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(e0($,Q))return;J.uniform2fv(this.addr,Q),J9($,Q)}}function FG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(e0($,Q))return;J.uniform3fv(this.addr,Q),J9($,Q)}}function OG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(e0($,Q))return;J.uniform4fv(this.addr,Q),J9($,Q)}}function RG(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(e0($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),J9($,Q)}else{if(e0($,Z))return;EX.set(Z),J.uniformMatrix2fv(this.addr,!1,EX),J9($,Z)}}function VG(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(e0($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),J9($,Q)}else{if(e0($,Z))return;NX.set(Z),J.uniformMatrix3fv(this.addr,!1,NX),J9($,Z)}}function LG(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(e0($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),J9($,Q)}else{if(e0($,Z))return;GX.set(Z),J.uniformMatrix4fv(this.addr,!1,GX),J9($,Z)}}function MG(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function DG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(e0($,Q))return;J.uniform2iv(this.addr,Q),J9($,Q)}}function BG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(e0($,Q))return;J.uniform3iv(this.addr,Q),J9($,Q)}}function AG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(e0($,Q))return;J.uniform4iv(this.addr,Q),J9($,Q)}}function IG(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function _G(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(e0($,Q))return;J.uniform2uiv(this.addr,Q),J9($,Q)}}function kG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(e0($,Q))return;J.uniform3uiv(this.addr,Q),J9($,Q)}}function zG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(e0($,Q))return;J.uniform4uiv(this.addr,Q),J9($,Q)}}function tQ(J){if(J.version===0)J.compareFunction=cZ,J.needsUpdate=!0;return J}function CG(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;let W;if(this.type===J.SAMPLER_2D_SHADOW)W=tQ(jX);else W=SX;$.setTexture2D(Q||W,K)}function PG(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;$.setTexture3D(Q||vX,K)}function TG(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;let W;if(this.type===J.SAMPLER_CUBE_SHADOW)W=tQ(wX);else W=yX;$.setTextureCube(Q||W,K)}function SG(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;$.setTexture2DArray(Q||fX,K)}function jG(J){switch(J){case 5126:return NG;case 35664:return EG;case 35665:return FG;case 35666:return OG;case 35674:return RG;case 35675:return VG;case 35676:return LG;case 5124:case 35670:return MG;case 35667:case 35671:return DG;case 35668:case 35672:return BG;case 35669:case 35673:return AG;case 5125:return IG;case 36294:return _G;case 36295:return kG;case 36296:return zG;case 35678:case 36198:case 36298:case 36306:case 35682:return CG;case 35679:case 36299:case 36307:return PG;case 35680:case 36300:case 36308:case 36293:return TG;case 36289:case 36303:case 36311:case 36292:return SG}}function wG(J,Q){J.uniform1fv(this.addr,Q)}function fG(J,Q){let $=p6(Q,this.size,2);J.uniform2fv(this.addr,$)}function vG(J,Q){let $=p6(Q,this.size,3);J.uniform3fv(this.addr,$)}function yG(J,Q){let $=p6(Q,this.size,4);J.uniform4fv(this.addr,$)}function hG(J,Q){let $=p6(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function xG(J,Q){let $=p6(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function bG(J,Q){let $=p6(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function gG(J,Q){J.uniform1iv(this.addr,Q)}function pG(J,Q){J.uniform2iv(this.addr,Q)}function mG(J,Q){J.uniform3iv(this.addr,Q)}function uG(J,Q){J.uniform4iv(this.addr,Q)}function lG(J,Q){J.uniform1uiv(this.addr,Q)}function dG(J,Q){J.uniform2uiv(this.addr,Q)}function cG(J,Q){J.uniform3uiv(this.addr,Q)}function nG(J,Q){J.uniform4uiv(this.addr,Q)}function sG(J,Q,$){let Z=this.cache,K=Q.length,W=rQ($,K);if(!e0(Z,W))J.uniform1iv(this.addr,W),J9(Z,W);let Y;if(this.type===J.SAMPLER_2D_SHADOW)Y=tQ(jX);else Y=SX;for(let H=0;H!==K;++H)$.setTexture2D(Q[H]||Y,W[H])}function iG(J,Q,$){let Z=this.cache,K=Q.length,W=rQ($,K);if(!e0(Z,W))J.uniform1iv(this.addr,W),J9(Z,W);for(let Y=0;Y!==K;++Y)$.setTexture3D(Q[Y]||vX,W[Y])}function oG(J,Q,$){let Z=this.cache,K=Q.length,W=rQ($,K);if(!e0(Z,W))J.uniform1iv(this.addr,W),J9(Z,W);let Y;if(this.type===J.SAMPLER_CUBE_SHADOW)Y=tQ(wX);else Y=yX;for(let H=0;H!==K;++H)$.setTextureCube(Q[H]||Y,W[H])}function aG(J,Q,$){let Z=this.cache,K=Q.length,W=rQ($,K);if(!e0(Z,W))J.uniform1iv(this.addr,W),J9(Z,W);for(let Y=0;Y!==K;++Y)$.setTexture2DArray(Q[Y]||fX,W[Y])}function rG(J){switch(J){case 5126:return wG;case 35664:return fG;case 35665:return vG;case 35666:return yG;case 35674:return hG;case 35675:return xG;case 35676:return bG;case 5124:case 35670:return gG;case 35667:case 35671:return pG;case 35668:case 35672:return mG;case 35669:case 35673:return uG;case 5125:return lG;case 36294:return dG;case 36295:return cG;case 36296:return nG;case 35678:case 36198:case 36298:case 36306:case 35682:return sG;case 35679:case 36299:case 36307:return iG;case 35680:case 36300:case 36308:case 36293:return oG;case 36289:case 36303:case 36311:case 36292:return aG}}class hX{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=jG(Q.type)}}class xX{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=rG(Q.type)}}class bX{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let Z=this.seq;for(let K=0,W=Z.length;K!==W;++K){let Y=Z[K];Y.setValue(J,Q[Y.id],$)}}}var VK=/(\w+)(\])?(\[|\.)?/g;function FX(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function tG(J,Q,$){let Z=J.name,K=Z.length;VK.lastIndex=0;while(!0){let W=VK.exec(Z),Y=VK.lastIndex,H=W[1],U=W[2]==="]",X=W[3];if(U)H=H|0;if(X===void 0||X==="["&&Y+2===K){FX($,X===void 0?new hX(H,J,Q):new xX(H,J,Q));break}else{let G=$.map[H];if(G===void 0)G=new bX(H),FX($,G);$=G}}}class D7{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let W=0;W<$;++W){let Y=J.getActiveUniform(Q,W),H=J.getUniformLocation(Q,Y.name);tG(Y,H,this)}let Z=[],K=[];for(let W of this.seq)if(W.type===J.SAMPLER_2D_SHADOW||W.type===J.SAMPLER_CUBE_SHADOW||W.type===J.SAMPLER_2D_ARRAY_SHADOW)Z.push(W);else K.push(W);if(Z.length>0)this.seq=Z.concat(K)}setValue(J,Q,$,Z){let K=this.map[Q];if(K!==void 0)K.setValue(J,$,Z)}setOptional(J,Q,$){let Z=Q[$];if(Z!==void 0)this.setValue(J,$,Z)}static upload(J,Q,$,Z){for(let K=0,W=Q.length;K!==W;++K){let Y=Q[K],H=$[Y.id];if(H.needsUpdate!==!1)Y.setValue(J,H.value,Z)}}static seqWithValue(J,Q){let $=[];for(let Z=0,K=J.length;Z!==K;++Z){let W=J[Z];if(W.id in Q)$.push(W)}return $}}function OX(J,Q,$){let Z=J.createShader(Q);return J.shaderSource(Z,$),J.compileShader(Z),Z}var eG=37297,JN=0;function QN(J,Q){let $=J.split(`
`),Z=[],K=Math.max(Q-6,0),W=Math.min(Q+6,$.length);for(let Y=K;Y<W;Y++){let H=Y+1;Z.push(`${H===Q?">":" "} ${H}: ${$[Y]}`)}return Z.join(`
`)}var RX=new aJ;function $N(J){H0._getMatrix(RX,H0.workingColorSpace,J);let Q=`mat3( ${RX.elements.map(($)=>$.toFixed(4))} )`;switch(H0.getTransfer(J)){case uZ:return[Q,"LinearTransferOETF"];case P0:return[Q,"sRGBTransferOETF"];default:return sJ("WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function VX(J,Q,$){let Z=J.getShaderParameter(Q,J.COMPILE_STATUS),W=(J.getShaderInfoLog(Q)||"").trim();if(Z&&W==="")return"";let Y=/ERROR: 0:(\d+)/.exec(W);if(Y){let H=parseInt(Y[1]);return $.toUpperCase()+`

`+W+`

`+QN(J.getShaderSource(Q),H)}else return W}function ZN(J,Q){let $=$N(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( ${$[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var KN={[t$]:"Linear",[e$]:"Reinhard",[JZ]:"Cineon",[W7]:"ACESFilmic",[$Z]:"AgX",[ZZ]:"Neutral",[QZ]:"Custom"};function WN(J,Q){let $=KN[Q];if($===void 0)return sJ("WebGLProgram: Unsupported toneMapping:",Q),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var iQ=new x;function YN(){H0.getLuminanceCoefficients(iQ);let J=iQ.x.toFixed(4),Q=iQ.y.toFixed(4),$=iQ.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function XN(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(M7).join(`
`)}function HN(J){let Q=[];for(let $ in J){let Z=J[$];if(Z===!1)continue;Q.push("#define "+$+" "+Z)}return Q.join(`
`)}function UN(J,Q){let $={},Z=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let K=0;K<Z;K++){let W=J.getActiveAttrib(Q,K),Y=W.name,H=1;if(W.type===J.FLOAT_MAT2)H=2;if(W.type===J.FLOAT_MAT3)H=3;if(W.type===J.FLOAT_MAT4)H=4;$[Y]={type:W.type,location:J.getAttribLocation(Q,Y),locationSize:H}}return $}function M7(J){return J!==""}function LX(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Q.numSunLights).replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Q.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Q.numLightProbeGrids)}function MX(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var qN=/^[ \t]*#include +<([\w\d./]+)>/gm;function MK(J){return J.replace(qN,GN)}function GN(J,Q){let $=Z0[Q];if($===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+Q+">");return MK($)}var NN=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function DX(J){return J.replace(NN,EN)}function EN(J,Q,$,Z){let K="";for(let W=parseInt(Q);W<parseInt($);W++)K+=Z.replace(/\[\s*i\s*\]/g,"[ "+W+" ]").replace(/UNROLLED_LOOP_INDEX/g,W);return K}function BX(J){let Q=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Q}var FN={[Z7]:"SHADOWMAP_TYPE_PCF",[w6]:"SHADOWMAP_TYPE_VSM"};function ON(J){return FN[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var RN={[y6]:"ENVMAP_MODE_REFRACTION"};function VN(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return RN[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var LN={[kY]:"ENVMAP_BLENDING_MULTIPLY",[zY]:"ENVMAP_BLENDING_MIX",[CY]:"ENVMAP_BLENDING_ADD"};function MN(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return LN[J.combine]||"ENVMAP_BLENDING_NONE"}function DN(J,Q,$,Z){let K=J.getContext(),W=$.defines,Y=$.vertexShader,H=$.fragmentShader,U=ON($),X=$.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",q=VN($),G=MN($),N=XN($),O=HN(W),V=K.createProgram(),A,F,E=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(A=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,O].filter(M7).join(`
`),A.length>0)A+=`
`;if(F=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,O].filter(M7).join(`
`),F.length>0)F+=`
`}else A=[BX($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,O,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+q:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+$.diffuseRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexNormals?"#define HAS_NORMAL":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+U:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(M7).join(`
`),F=[BX($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,O,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+X:"",$.envMap?"#define "+q:"",$.envMap?"#define "+G:"",$.envMapPMREM?"#define ENVMAP_MAX_LOD "+$.envMapMaxLod+".0":"",$.envMapPMREM?"#define ENVMAP_SIZE "+$.envMapSize+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.retroreflection?"#define USE_RETROREFLECTION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor?"#define USE_COLOR":"",$.vertexAlphas||$.batchingColor?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+U:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==$8?"#define TONE_MAPPING":"",$.toneMapping!==$8?Z0.tonemapping_pars_fragment:"",$.toneMapping!==$8?WN("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",Z0.colorspace_pars_fragment,ZN("linearToOutputTexel",$.outputColorSpace),YN(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(M7).join(`
`);if(Y=MK(Y),Y=LX(Y,$),Y=MX(Y,$),H=MK(H),H=LX(H,$),H=MX(H,$),Y=DX(Y),H=DX(H),$.isRawShaderMaterial!==!0)E=`#version 300 es
`,A=[N,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,F=["#define varying in",$.glslVersion===nZ?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===nZ?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+F;let _=E+A+Y,k=E+F+H,I=OX(K,K.VERTEX_SHADER,_),P=OX(K,K.FRAGMENT_SHADER,k);if(K.attachShader(V,I),K.attachShader(V,P),$.index0AttributeName!==void 0)K.bindAttribLocation(V,0,$.index0AttributeName);else if($.hasPositionAttribute===!0)K.bindAttribLocation(V,0,"position");K.linkProgram(V);function w(l){if(J.debug.checkShaderErrors){let v=K.getProgramInfoLog(V)||"",u=K.getShaderInfoLog(I)||"",t=K.getShaderInfoLog(P)||"",T=v.trim(),a=u.trim(),$J=t.trim(),m=!0,VJ=!0;if(K.getProgramParameter(V,K.LINK_STATUS)===!1)if(m=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(K,V,I,P);else{let o=VX(K,I,"vertex"),ZJ=VX(K,P,"fragment");iJ("WebGLProgram: Shader Error "+K.getError()+" - VALIDATE_STATUS "+K.getProgramParameter(V,K.VALIDATE_STATUS)+`

Material Name: `+l.name+`
Material Type: `+l.type+`

Program Info Log: `+T+`
`+o+`
`+ZJ)}else if(T!=="")sJ("WebGLProgram: Program Info Log:",T);else if(a===""||$J==="")VJ=!1;if(VJ)l.diagnostics={runnable:m,programLog:T,vertexShader:{log:a,prefix:A},fragmentShader:{log:$J,prefix:F}}}K.deleteShader(I),K.deleteShader(P),R=new D7(K,V),D=UN(K,V)}let R;this.getUniforms=function(){if(R===void 0)w(this);return R};let D;this.getAttributes=function(){if(D===void 0)w(this);return D};let j=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(j===!1)j=K.getProgramParameter(V,eG);return j},this.destroy=function(){Z.releaseStatesOfProgram(this),K.deleteProgram(V),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=JN++,this.cacheKey=Q,this.usedTimes=1,this.program=V,this.vertexShader=I,this.fragmentShader=P,this}var BN=0;class gX{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Q,$){let Z=this._getShaderCacheForMaterial(J);if(Z.has(Q)===!1)Z.add(Q),Q.usedTimes++;if(Z.has($)===!1)Z.add($),$.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new pX(J),Q.set(J,$);return $}}class pX{constructor(J){this.id=BN++,this.code=J,this.usedTimes=0}}function AN(J){return J===a8||J===kQ||J===zQ}function IN(J,Q,$,Z,K,W){let Y=new TQ,H=new gX,U=new Set,X=[],q=new Map,G=Z.logarithmicDepthBuffer,N={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function O(R){if(U.add(R),R===0)return"uv";return`uv${R}`}function V(R,D,j,l,v,u){let t=l.fog,T=v.geometry,a=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?l.environment:null,$J=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap,m=Q.get(R.envMap||a,$J),VJ=N[R.type],o=Z.precision;if(R.precision!==null){if(o=Z.getMaxPrecision(R.precision),o!==R.precision)sJ("WebGLProgram.getParameters:",R.precision,"not supported, using",o,"instead.")}let ZJ=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,FJ=ZJ!==void 0?ZJ.length:0,SJ=0;if(T.morphAttributes.position!==void 0)SJ=1;if(T.morphAttributes.normal!==void 0)SJ=2;if(T.morphAttributes.color!==void 0)SJ=3;let QJ,GJ,vJ,uJ;if(VJ){let AJ=W8[VJ];QJ=AJ.vertexShader,GJ=AJ.fragmentShader}else{QJ=R.vertexShader,GJ=R.fragmentShader;let AJ=H.getVertexShaderStage(R),L0=H.getFragmentShaderStage(R);H.update(R,AJ,L0),vJ=AJ.id,uJ=L0.id}let gJ=J.getRenderTarget(),jJ=J.state.buffers.depth.getReversed(),V0=v.isInstancedMesh===!0,tJ=v.isBatchedMesh===!0,eJ=!!R.map,k0=!!R.matcap,q0=!!m,S0=q0&&m.isPMREMTexture===!0,u0=!!R.aoMap,Z9=!!R.lightMap,k9=!!R.bumpMap&&R.wireframe===!1,v0=!!R.normalMap,g0=!!R.displacementMap,R9=!!R.emissiveMap,X9=!!R.metalnessMap,V9=!!R.roughnessMap,b=R.anisotropy>0,z9=R.clearcoat>0,E0=R.diffuseRoughness>0,o0=R.dispersion>0,_J=R.retroreflectivity>0,A0=R.iridescence>0,lJ=R.sheen>0,cJ=R.transmission>0,y0=b&&!!R.anisotropyMap,C=z9&&!!R.clearcoatMap,L=z9&&!!R.clearcoatNormalMap,g=z9&&!!R.clearcoatRoughnessMap,HJ=E0&&!!R.diffuseRoughnessMap,KJ=A0&&!!R.iridescenceMap,OJ=A0&&!!R.iridescenceThicknessMap,LJ=lJ&&!!R.sheenColorMap,s=lJ&&!!R.sheenRoughnessMap,r=!!R.specularMap,YJ=!!R.specularColorMap,f=!!R.specularIntensityMap,e=cJ&&!!R.transmissionMap,i=cJ&&!!R.thicknessMap,S=!!R.gradientMap,WJ=!!R.alphaMap,EJ=R.alphaTest>0,CJ=!!R.alphaHash,PJ=!!R.extensions,BJ=$8;if(R.toneMapped){if(gJ===null||gJ.isXRRenderTarget===!0)BJ=J.toneMapping}let yJ=S0?m.isCompressedCubeTexture?m.image[0].mipmaps:m.mipmaps:null,UJ={shaderID:VJ,shaderType:R.type,shaderName:R.name,vertexShader:QJ,fragmentShader:GJ,defines:R.defines,customVertexShaderID:vJ,customFragmentShaderID:uJ,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:o,batching:tJ,batchingColor:tJ&&v._colorsTexture!==null,instancing:V0,instancingColor:V0&&v.instanceColor!==null,instancingMorph:V0&&v.morphTexture!==null,outputColorSpace:gJ===null?J.outputColorSpace:gJ.isXRRenderTarget===!0?gJ.texture.colorSpace:H0.workingColorSpace,alphaToCoverage:!!R.alphaToCoverage,map:eJ,matcap:k0,envMap:q0,envMapMode:q0&&m.mapping,envMapPMREM:S0,envMapMaxLod:S0?yJ.length-1:null,envMapSize:S0?yJ[0].width:null,aoMap:u0,lightMap:Z9,bumpMap:k9,normalMap:v0,displacementMap:g0,emissiveMap:R9,normalMapObjectSpace:v0&&R.normalMapType===xY,normalMapTangentSpace:v0&&R.normalMapType===pZ,packedNormalMap:v0&&R.normalMapType===pZ&&AN(R.normalMap.format),metalnessMap:X9,roughnessMap:V9,anisotropy:b,anisotropyMap:y0,clearcoat:z9,clearcoatMap:C,clearcoatNormalMap:L,clearcoatRoughnessMap:g,diffuseRoughness:E0,diffuseRoughnessMap:HJ,dispersion:o0,retroreflection:_J,iridescence:A0,iridescenceMap:KJ,iridescenceThicknessMap:OJ,sheen:lJ,sheenColorMap:LJ,sheenRoughnessMap:s,specularMap:r,specularColorMap:YJ,specularIntensityMap:f,transmission:cJ,transmissionMap:e,thicknessMap:i,gradientMap:S,opaque:R.transparent===!1&&R.blending===K7&&R.alphaToCoverage===!1,alphaMap:WJ,alphaTest:EJ,alphaHash:CJ,combine:R.combine,mapUv:eJ&&O(R.map.channel),aoMapUv:u0&&O(R.aoMap.channel),lightMapUv:Z9&&O(R.lightMap.channel),bumpMapUv:k9&&O(R.bumpMap.channel),normalMapUv:v0&&O(R.normalMap.channel),displacementMapUv:g0&&O(R.displacementMap.channel),emissiveMapUv:R9&&O(R.emissiveMap.channel),metalnessMapUv:X9&&O(R.metalnessMap.channel),roughnessMapUv:V9&&O(R.roughnessMap.channel),anisotropyMapUv:y0&&O(R.anisotropyMap.channel),clearcoatMapUv:C&&O(R.clearcoatMap.channel),clearcoatNormalMapUv:L&&O(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:g&&O(R.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:HJ&&O(R.diffuseRoughnessMap.channel),iridescenceMapUv:KJ&&O(R.iridescenceMap.channel),iridescenceThicknessMapUv:OJ&&O(R.iridescenceThicknessMap.channel),sheenColorMapUv:LJ&&O(R.sheenColorMap.channel),sheenRoughnessMapUv:s&&O(R.sheenRoughnessMap.channel),specularMapUv:r&&O(R.specularMap.channel),specularColorMapUv:YJ&&O(R.specularColorMap.channel),specularIntensityMapUv:f&&O(R.specularIntensityMap.channel),transmissionMapUv:e&&O(R.transmissionMap.channel),thicknessMapUv:i&&O(R.thicknessMap.channel),alphaMapUv:WJ&&O(R.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(v0||b),vertexNormals:!!T.attributes.normal,vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:v.isPoints===!0&&!!T.attributes.uv&&(eJ||WJ),fog:!!t,useFog:R.fog===!0,fogExp2:!!t&&t.isFogExp2,flatShading:R.wireframe===!1&&(R.flatShading===!0||T.attributes.normal===void 0&&v0===!1&&(R.isMeshLambertMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isMeshPhysicalMaterial)),sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:G,reversedDepthBuffer:jJ,skinning:v.isSkinnedMesh===!0,hasPositionAttribute:T.attributes.position!==void 0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:FJ,morphTextureStride:SJ,numSunLights:D.sun.length,numDirLights:D.directional.length,numPointLights:D.point.length,numSpotLights:D.spot.length,numSpotLightMaps:D.spotLightMap.length,numRectAreaLights:D.rectArea.length,numHemiLights:D.hemi.length,numSunLightShadows:D.sunShadowMap.length,numDirLightShadows:D.directionalShadowMap.length,numPointLightShadows:D.pointShadowMap.length,numSpotLightShadows:D.spotShadowMap.length,numSpotLightShadowsWithMaps:D.numSpotLightShadowsWithMaps,numLightProbes:D.numLightProbes,numLightProbeGrids:u.filter((AJ)=>AJ.texture!==null).length,numClippingPlanes:W.numPlanes,numClipIntersection:W.numIntersection,dithering:R.dithering,shadowMapEnabled:J.shadowMap.enabled&&j.length>0,shadowMapType:J.shadowMap.type,toneMapping:BJ,decodeVideoTexture:eJ&&R.map.isVideoTexture===!0&&H0.getTransfer(R.map.colorSpace)===P0,decodeVideoTextureEmissive:R9&&R.emissiveMap.isVideoTexture===!0&&H0.getTransfer(R.emissiveMap.colorSpace)===P0,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===G9,flipSided:R.side===P9,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:PJ&&R.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(PJ&&R.extensions.multiDraw===!0||tJ)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return UJ.vertexUv1s=U.has(1),UJ.vertexUv2s=U.has(2),UJ.vertexUv3s=U.has(3),U.clear(),UJ}function A(R){let D=[];if(R.shaderID)D.push(R.shaderID);else D.push(R.customVertexShaderID),D.push(R.customFragmentShaderID);if(R.defines!==void 0)for(let j in R.defines)D.push(j),D.push(R.defines[j]);if(R.isRawShaderMaterial===!1)F(D,R),E(D,R),D.push(J.outputColorSpace);return D.push(R.customProgramCacheKey),D.join()}function F(R,D){R.push(D.precision),R.push(D.outputColorSpace),R.push(D.envMapMode),R.push(D.envMapPMREM),R.push(D.envMapMaxLod),R.push(D.envMapSize),R.push(D.mapUv),R.push(D.alphaMapUv),R.push(D.lightMapUv),R.push(D.aoMapUv),R.push(D.bumpMapUv),R.push(D.normalMapUv),R.push(D.displacementMapUv),R.push(D.emissiveMapUv),R.push(D.metalnessMapUv),R.push(D.roughnessMapUv),R.push(D.anisotropyMapUv),R.push(D.clearcoatMapUv),R.push(D.clearcoatNormalMapUv),R.push(D.clearcoatRoughnessMapUv),R.push(D.diffuseRoughnessMapUv),R.push(D.iridescenceMapUv),R.push(D.iridescenceThicknessMapUv),R.push(D.sheenColorMapUv),R.push(D.sheenRoughnessMapUv),R.push(D.specularMapUv),R.push(D.specularColorMapUv),R.push(D.specularIntensityMapUv),R.push(D.transmissionMapUv),R.push(D.thicknessMapUv),R.push(D.combine),R.push(D.fogExp2),R.push(D.sizeAttenuation),R.push(D.morphTargetsCount),R.push(D.numSunLights),R.push(D.numDirLights),R.push(D.numPointLights),R.push(D.numSpotLights),R.push(D.numSpotLightMaps),R.push(D.numHemiLights),R.push(D.numRectAreaLights),R.push(D.numSunLightShadows),R.push(D.numDirLightShadows),R.push(D.numPointLightShadows),R.push(D.numSpotLightShadows),R.push(D.numSpotLightShadowsWithMaps),R.push(D.numLightProbes),R.push(D.numLightProbeGrids),R.push(D.shadowMapType),R.push(D.toneMapping),R.push(D.numClippingPlanes),R.push(D.numClipIntersection),R.push(D.depthPacking)}function E(R,D){if(Y.disableAll(),D.instancing)Y.enable(0);if(D.instancingColor)Y.enable(1);if(D.instancingMorph)Y.enable(2);if(D.matcap)Y.enable(3);if(D.envMap)Y.enable(4);if(D.normalMapObjectSpace)Y.enable(5);if(D.normalMapTangentSpace)Y.enable(6);if(D.clearcoat)Y.enable(7);if(D.iridescence)Y.enable(8);if(D.alphaTest)Y.enable(9);if(D.vertexColors)Y.enable(10);if(D.vertexAlphas)Y.enable(11);if(D.vertexUv1s)Y.enable(12);if(D.vertexUv2s)Y.enable(13);if(D.vertexUv3s)Y.enable(14);if(D.vertexTangents)Y.enable(15);if(D.anisotropy)Y.enable(16);if(D.alphaHash)Y.enable(17);if(D.batching)Y.enable(18);if(D.dispersion)Y.enable(19);if(D.retroreflection)Y.enable(24);if(D.diffuseRoughness)Y.enable(25);if(D.batchingColor)Y.enable(20);if(D.gradientMap)Y.enable(21);if(D.packedNormalMap)Y.enable(22);if(D.vertexNormals)Y.enable(23);if(R.push(Y.mask),Y.disableAll(),D.fog)Y.enable(0);if(D.useFog)Y.enable(1);if(D.flatShading)Y.enable(2);if(D.logarithmicDepthBuffer)Y.enable(3);if(D.reversedDepthBuffer)Y.enable(4);if(D.skinning)Y.enable(5);if(D.morphTargets)Y.enable(6);if(D.morphNormals)Y.enable(7);if(D.morphColors)Y.enable(8);if(D.premultipliedAlpha)Y.enable(9);if(D.shadowMapEnabled)Y.enable(10);if(D.doubleSided)Y.enable(11);if(D.flipSided)Y.enable(12);if(D.useDepthPacking)Y.enable(13);if(D.dithering)Y.enable(14);if(D.transmission)Y.enable(15);if(D.sheen)Y.enable(16);if(D.opaque)Y.enable(17);if(D.pointsUvs)Y.enable(18);if(D.decodeVideoTexture)Y.enable(19);if(D.decodeVideoTextureEmissive)Y.enable(20);if(D.alphaToCoverage)Y.enable(21);if(D.numLightProbeGrids>0)Y.enable(22);if(D.hasPositionAttribute)Y.enable(23);R.push(Y.mask)}function _(R){let D=N[R.type],j;if(D){let l=W8[D];j=tY.clone(l.uniforms)}else j=R.uniforms;return j}function k(R,D){let j=q.get(D);if(j!==void 0)++j.usedTimes;else j=new DN(J,D,R,K),X.push(j),q.set(D,j);return j}function I(R){if(--R.usedTimes===0){let D=X.indexOf(R);X[D]=X[X.length-1],X.pop(),q.delete(R.cacheKey),R.destroy()}}function P(R){H.remove(R)}function w(){H.dispose()}return{getParameters:V,getProgramCacheKey:A,getUniforms:_,acquireProgram:k,releaseProgram:I,releaseShaderCache:P,programs:X,dispose:w}}function _N(){let J=new WeakMap;function Q(Y){return J.has(Y)}function $(Y){let H=J.get(Y);if(H===void 0)H={},J.set(Y,H);return H}function Z(Y){J.delete(Y)}function K(Y,H,U){J.get(Y)[H]=U}function W(){J=new WeakMap}return{has:Q,get:$,remove:Z,update:K,dispose:W}}function kN(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.materialVariant!==Q.materialVariant)return J.materialVariant-Q.materialVariant;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function AX(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function IX(){let J=[],Q=0,$=[],Z=[],K=[];function W(){Q=0,$.length=0,Z.length=0,K.length=0}function Y(N){let O=0;if(N.isInstancedMesh)O+=2;if(N.isSkinnedMesh)O+=1;return O}function H(N,O,V,A,F,E){let _=J[Q];if(_===void 0)_={id:N.id,object:N,geometry:O,material:V,materialVariant:Y(N),groupOrder:A,renderOrder:N.renderOrder,z:F,group:E},J[Q]=_;else _.id=N.id,_.object=N,_.geometry=O,_.material=V,_.materialVariant=Y(N),_.groupOrder=A,_.renderOrder=N.renderOrder,_.z=F,_.group=E;return Q++,_}function U(N,O,V,A,F,E,_){if(_.reversedDepth===!0)F=-F;let k=H(N,O,V,A,F,E);if(V.transmission>0)Z.push(k);else if(V.transparent===!0)K.push(k);else $.push(k)}function X(N,O,V,A,F,E){let _=H(N,O,V,A,F,E);if(V.transmission>0)Z.unshift(_);else if(V.transparent===!0)K.unshift(_);else $.unshift(_)}function q(N,O){if($.length>1)$.sort(N||kN);if(Z.length>1)Z.sort(O||AX);if(K.length>1)K.sort(O||AX)}function G(){for(let N=Q,O=J.length;N<O;N++){let V=J[N];if(V.id===null)break;V.id=null,V.object=null,V.geometry=null,V.material=null,V.group=null}}return{opaque:$,transmissive:Z,transparent:K,init:W,push:U,unshift:X,finish:G,sort:q}}function zN(){let J=new WeakMap;function Q(Z,K){let W=J.get(Z),Y;if(W===void 0)Y=new IX,J.set(Z,[Y]);else if(K>=W.length)Y=new IX,W.push(Y);else Y=W[K];return Y}function $(){J=new WeakMap}return{get:Q,dispose:$}}function CN(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={direction:new x,color:new rJ};break;case"SpotLight":$={position:new x,direction:new x,color:new rJ,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new x,color:new rJ,distance:0,decay:0};break;case"HemisphereLight":$={direction:new x,skyColor:new rJ,groundColor:new rJ};break;case"RectAreaLight":$={color:new rJ,position:new x,halfWidth:new x,halfHeight:new x};break}return J[Q.id]=$,$}}}function PN(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bJ};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bJ};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bJ,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var TN=0;function SN(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function jN(J){let Q=new CN,$=PN(),Z={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let X=0;X<9;X++)Z.probe.push(new x);let K=new x,W=new j0,Y=new j0;function H(X){let q=0,G=0,N=0;for(let u=0;u<9;u++)Z.probe[u].set(0,0,0);let O=0,V=0,A=0,F=0,E=0,_=0,k=0,I=0,P=0,w=0,R=0,D=0,j=0,l=0;X.sort(SN);for(let u=0,t=X.length;u<t;u++){let T=X[u],a=T.color,$J=T.intensity,m=T.distance,VJ=null;if(T.shadow&&T.shadow.map)if(T.shadow.map.texture.format===a8)VJ=T.shadow.map.texture;else VJ=T.shadow.map.depthTexture||T.shadow.map.texture;if(T.isAmbientLight)q+=a.r*$J,G+=a.g*$J,N+=a.b*$J;else if(T.isLightProbe){for(let o=0;o<9;o++)Z.probe[o].addScaledVector(T.sh.coefficients[o],$J);l++}else if(T.isSunLight){let o=Q.get(T);if(o.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let ZJ=T.shadow,FJ=$.get(T);FJ.shadowIntensity=ZJ.intensity,FJ.shadowBias=ZJ.bias,FJ.shadowNormalBias=ZJ.normalBias,FJ.shadowRadius=ZJ.radius,FJ.shadowMapSize.copy(ZJ.mapSize).multiply(ZJ.getFrameExtents()),Z.sunShadow[V]=FJ,Z.sunShadowMap[V]=VJ;let SJ=ZJ.getViewportCount();for(let QJ=0;QJ<SJ;QJ++)Z.sunShadowMatrix[A+QJ]=ZJ.getMatrix(QJ),Z.sunShadowCascade[A+QJ]=ZJ._cascadeData[QJ];A+=SJ,V++}Z.sun[O]=o,O++}else if(T.isDirectionalLight){let o=Q.get(T);if(o.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let ZJ=T.shadow,FJ=$.get(T);FJ.shadowIntensity=ZJ.intensity,FJ.shadowBias=ZJ.bias,FJ.shadowNormalBias=ZJ.normalBias,FJ.shadowRadius=ZJ.radius,FJ.shadowMapSize=ZJ.mapSize,Z.directionalShadow[F]=FJ,Z.directionalShadowMap[F]=VJ,Z.directionalShadowMatrix[F]=T.shadow.matrix,P++}Z.directional[F]=o,F++}else if(T.isSpotLight){let o=Q.get(T);o.position.setFromMatrixPosition(T.matrixWorld),o.color.copy(a).multiplyScalar($J),o.distance=m,o.coneCos=Math.cos(T.angle),o.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),o.decay=T.decay,Z.spot[_]=o;let ZJ=T.shadow;if(T.map){if(Z.spotLightMap[D]=T.map,D++,ZJ.updateMatrices(T),T.castShadow)j++}if(Z.spotLightMatrix[_]=ZJ.matrix,T.castShadow){let FJ=$.get(T);FJ.shadowIntensity=ZJ.intensity,FJ.shadowBias=ZJ.bias,FJ.shadowNormalBias=ZJ.normalBias,FJ.shadowRadius=ZJ.radius,FJ.shadowMapSize=ZJ.mapSize,Z.spotShadow[_]=FJ,Z.spotShadowMap[_]=VJ,R++}_++}else if(T.isRectAreaLight){let o=Q.get(T);o.color.copy(a).multiplyScalar($J),o.halfWidth.set(T.width*0.5,0,0),o.halfHeight.set(0,T.height*0.5,0),Z.rectArea[k]=o,k++}else if(T.isPointLight){let o=Q.get(T);if(o.color.copy(T.color).multiplyScalar(T.intensity),o.distance=T.distance,o.decay=T.decay,T.castShadow){let ZJ=T.shadow,FJ=$.get(T);FJ.shadowIntensity=ZJ.intensity,FJ.shadowBias=ZJ.bias,FJ.shadowNormalBias=ZJ.normalBias,FJ.shadowRadius=ZJ.radius,FJ.shadowMapSize=ZJ.mapSize,FJ.shadowCameraNear=ZJ.camera.near,FJ.shadowCameraFar=ZJ.camera.far,Z.pointShadow[E]=FJ,Z.pointShadowMap[E]=VJ,Z.pointShadowMatrix[E]=T.shadow.matrix,w++}Z.point[E]=o,E++}else if(T.isHemisphereLight){let o=Q.get(T);o.skyColor.copy(T.color).multiplyScalar($J),o.groundColor.copy(T.groundColor).multiplyScalar($J),Z.hemi[I]=o,I++}}if(k>0)if(J.has("OES_texture_float_linear")===!0)Z.rectAreaLTC1=zJ.LTC_FLOAT_1,Z.rectAreaLTC2=zJ.LTC_FLOAT_2;else Z.rectAreaLTC1=zJ.LTC_HALF_1,Z.rectAreaLTC2=zJ.LTC_HALF_2;Z.ambient[0]=q,Z.ambient[1]=G,Z.ambient[2]=N;let v=Z.hash;if(v.sunLength!==O||v.directionalLength!==F||v.pointLength!==E||v.spotLength!==_||v.rectAreaLength!==k||v.hemiLength!==I||v.numSunShadows!==V||v.numDirectionalShadows!==P||v.numPointShadows!==w||v.numSpotShadows!==R||v.numSpotMaps!==D||v.numLightProbes!==l)Z.sun.length=O,Z.directional.length=F,Z.spot.length=_,Z.rectArea.length=k,Z.point.length=E,Z.hemi.length=I,Z.sunShadow.length=V,Z.sunShadowMap.length=V,Z.sunShadowMatrix.length=A,Z.sunShadowCascade.length=A,Z.directionalShadow.length=P,Z.directionalShadowMap.length=P,Z.directionalShadowMatrix.length=P,Z.pointShadow.length=w,Z.pointShadowMap.length=w,Z.pointShadowMatrix.length=w,Z.spotShadow.length=R,Z.spotShadowMap.length=R,Z.spotLightMatrix.length=R+D-j,Z.spotLightMap.length=D,Z.numSpotLightShadowsWithMaps=j,Z.numLightProbes=l,v.sunLength=O,v.directionalLength=F,v.pointLength=E,v.spotLength=_,v.rectAreaLength=k,v.hemiLength=I,v.numSunShadows=V,v.numDirectionalShadows=P,v.numPointShadows=w,v.numSpotShadows=R,v.numSpotMaps=D,v.numLightProbes=l,Z.version=TN++}function U(X,q){let G=0,N=0,O=0,V=0,A=0,F=0,E=q.matrixWorldInverse;for(let _=0,k=X.length;_<k;_++){let I=X[_];if(I.isSunLight){let P=Z.sun[G];P.direction.setFromMatrixPosition(I.matrixWorld),P.direction.transformDirection(E),G++}else if(I.isDirectionalLight){let P=Z.directional[N];P.direction.setFromMatrixPosition(I.matrixWorld),K.setFromMatrixPosition(I.target.matrixWorld),P.direction.sub(K),P.direction.transformDirection(E),N++}else if(I.isSpotLight){let P=Z.spot[V];P.position.setFromMatrixPosition(I.matrixWorld),P.position.applyMatrix4(E),P.direction.setFromMatrixPosition(I.matrixWorld),K.setFromMatrixPosition(I.target.matrixWorld),P.direction.sub(K),P.direction.transformDirection(E),V++}else if(I.isRectAreaLight){let P=Z.rectArea[A];P.position.setFromMatrixPosition(I.matrixWorld),P.position.applyMatrix4(E),Y.identity(),W.copy(I.matrixWorld),W.premultiply(E),Y.extractRotation(W),P.halfWidth.set(I.width*0.5,0,0),P.halfHeight.set(0,I.height*0.5,0),P.halfWidth.applyMatrix4(Y),P.halfHeight.applyMatrix4(Y),A++}else if(I.isPointLight){let P=Z.point[O];P.position.setFromMatrixPosition(I.matrixWorld),P.position.applyMatrix4(E),O++}else if(I.isHemisphereLight){let P=Z.hemi[F];P.direction.setFromMatrixPosition(I.matrixWorld),P.direction.transformDirection(E),F++}}}return{setup:H,setupView:U,state:Z}}function _X(J){let Q=new jN(J),$=[],Z=[],K=[];function W(G){q.camera=G,$.length=0,Z.length=0,K.length=0}function Y(G){if(G.isLightProbeGrid)K.push(G);else $.push(G)}function H(G){Z.push(G)}function U(){Q.setup($),K.sort((G,N)=>G.priority-N.priority||G.id-N.id)}function X(G){Q.setupView($,G)}let q={lightsArray:$,shadowsArray:Z,lightProbeGridArray:K,camera:null,lights:Q,transmissionRenderTarget:{},textureUnits:0};return{init:W,state:q,setupLights:U,setupLightsView:X,pushLight:Y,pushShadow:H}}function wN(J){let Q=new WeakMap;function $(K,W=0){let Y=Q.get(K),H;if(Y===void 0)H=new _X(J),Q.set(K,[H]);else if(W>=Y.length)H=new _X(J),Y.push(H);else H=Y[W];return H}function Z(){Q=new WeakMap}return{get:$,dispose:Z}}var fN=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vN=`uniform sampler2D shadow_pass;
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
}`,yN=[new x(1,0,0),new x(-1,0,0),new x(0,1,0),new x(0,-1,0),new x(0,0,1),new x(0,0,-1)],hN=[new x(0,-1,0),new x(0,-1,0),new x(0,0,1),new x(0,0,-1),new x(0,-1,0),new x(0,-1,0)],kX=new j0,L7=new x,LK=new x;function xN(J,Q,$){let Z=new s8,K=new bJ,W=new bJ,Y=new x0,H=new QK,U=new $K,X={},q=$.maxTextureSize,G={[f6]:P9,[P9]:f6,[G9]:G9},N=new _8({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bJ},radius:{value:4}},vertexShader:fN,fragmentShader:vN}),O=N.clone();O.defines.HORIZONTAL_PASS=1;let V=new s0;V.setAttribute("position",new h9(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let A=new qJ(V,N),F=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Z7;let E=this.type;this.render=function(w,R,D){if(F.enabled===!1)return;if(F.autoUpdate===!1&&F.needsUpdate===!1)return;if(w.length===0)return;if(this.type===rW)sJ("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Z7;let j=J.getRenderTarget(),l=J.getActiveCubeFace(),v=J.getActiveMipmapLevel(),u=J.state;if(u.setBlending(i8),u.buffers.depth.getReversed()===!0)u.buffers.color.setClear(0,0,0,0);else u.buffers.color.setClear(1,1,1,1);u.buffers.depth.setTest(!0),u.setScissorTest(!1);let t=E!==this.type;if(t)R.traverse(function(T){if(T.material)if(Array.isArray(T.material))T.material.forEach((a)=>a.needsUpdate=!0);else T.material.needsUpdate=!0});for(let T=0,a=w.length;T<a;T++){let $J=w[T],m=$J.shadow;if(m===void 0){sJ("WebGLShadowMap:",$J,"has no shadow.");continue}if(m.autoUpdate===!1&&m.needsUpdate===!1)continue;K.copy(m.mapSize);let VJ=m.getFrameExtents();if(K.multiply(VJ),W.copy(m.mapSize),K.x>q||K.y>q){if(K.x>q)W.x=Math.floor(q/VJ.x),K.x=W.x*VJ.x,m.mapSize.x=W.x;if(K.y>q)W.y=Math.floor(q/VJ.y),K.y=W.y*VJ.y,m.mapSize.y=W.y}let o=J.state.buffers.depth.getReversed();if(m.camera._reversedDepth=o,m.map===null||t===!0){if(m.map!==null){if(m.map.depthTexture!==null)m.map.depthTexture.dispose(),m.map.depthTexture=null;m.map.dispose()}if(this.type===w6){if($J.isPointLight){sJ("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}m.map=new u9(K.x,K.y,{format:a8,type:Z8,minFilter:m9,magFilter:m9,generateMipmaps:!1}),m.map.texture.name=$J.name+".shadowMap",m.map.depthTexture=new y8(K.x,K.y,V8),m.map.depthTexture.name=$J.name+".shadowMapDepth",m.map.depthTexture.format=h6,m.map.depthTexture.compareFunction=null,m.map.depthTexture.minFilter=j8,m.map.depthTexture.magFilter=j8}else{if($J.isPointLight)m.map=new aQ(K.x),m.map.depthTexture=new bQ(K.x,f8);else m.map=new u9(K.x,K.y),m.map.depthTexture=new y8(K.x,K.y,f8);if(m.map.depthTexture.name=$J.name+".shadowMap",m.map.depthTexture.format=h6,this.type===Z7)m.map.depthTexture.compareFunction=o?dZ:lZ,m.map.depthTexture.minFilter=m9,m.map.depthTexture.magFilter=m9;else m.map.depthTexture.compareFunction=null,m.map.depthTexture.minFilter=j8,m.map.depthTexture.magFilter=j8}m.camera.updateProjectionMatrix()}if(m.map.isWebGLCubeRenderTarget!==!0&&(m.map.width!==K.x||m.map.height!==K.y))m.map.setSize(K.x,K.y);let ZJ=m.map.isWebGLCubeRenderTarget?6:m.getViewportCount();if($J.isPointLight!==!0)m.updateMatrices($J,D);let FJ=(m.camera.layers.mask&4294967294)!==0?m.camera.layers:D.layers;for(let SJ=0;SJ<ZJ;SJ++){let QJ=m.getCamera(SJ);if($J.isPointLight){let{camera:GJ,matrix:vJ}=m,uJ=$J.distance||GJ.far;if(uJ!==GJ.far)GJ.far=uJ,GJ.updateProjectionMatrix();L7.setFromMatrixPosition($J.matrixWorld),GJ.position.copy(L7),LK.copy(GJ.position),LK.add(yN[SJ]),GJ.up.copy(hN[SJ]),GJ.lookAt(LK),GJ.updateMatrixWorld(),vJ.makeTranslation(-L7.x,-L7.y,-L7.z),kX.multiplyMatrices(GJ.projectionMatrix,GJ.matrixWorldInverse),m._frustum.setFromProjectionMatrix(kX,GJ.coordinateSystem,GJ.reversedDepth)}if(m.map.isWebGLCubeRenderTarget)J.setRenderTarget(m.map,SJ),J.clear();else{if(SJ===0)J.setRenderTarget(m.map),J.clear();let GJ=m.getViewport(SJ);Y.set(W.x*GJ.x,W.y*GJ.y,W.x*GJ.z,W.y*GJ.w),u.viewport(Y)}Z=m.getFrustum(SJ),I(R,D,QJ,$J,FJ,this.type)}if(m.isPointLightShadow!==!0&&this.type===w6)_(m,D);m.needsUpdate=!1}E=this.type,F.needsUpdate=!1,J.setRenderTarget(j,l,v)};function _(w,R){let D=Q.update(A);if(N.defines.VSM_SAMPLES!==w.blurSamples)N.defines.VSM_SAMPLES=w.blurSamples,O.defines.VSM_SAMPLES=w.blurSamples,N.needsUpdate=!0,O.needsUpdate=!0;if(w.mapPass===null)w.mapPass=new u9(K.x,K.y,{format:a8,type:Z8});else if(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)w.mapPass.setSize(w.map.width,w.map.height);N.uniforms.shadow_pass.value=w.map.depthTexture,N.uniforms.resolution.value.set(w.map.width,w.map.height),N.uniforms.radius.value=w.radius,J.setRenderTarget(w.mapPass),J.clear(),J.renderBufferDirect(R,null,D,N,A,null),O.uniforms.shadow_pass.value=w.mapPass.texture,O.uniforms.resolution.value.set(w.map.width,w.map.height),O.uniforms.radius.value=w.radius,J.setRenderTarget(w.map),J.clear(),J.renderBufferDirect(R,null,D,O,A,null)}function k(w,R,D,j){let l=null,v=D.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(v!==void 0)l=v;else if(l=D.isPointLight===!0?U:H,J.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let u=l.uuid,t=R.uuid,T=X[u];if(T===void 0)T={},X[u]=T;let a=T[t];if(a===void 0)a=l.clone(),T[t]=a,R.addEventListener("dispose",P);l=a}if(l.visible=R.visible,l.wireframe=R.wireframe,j===w6)l.side=R.shadowSide!==null?R.shadowSide:R.side;else l.side=R.shadowSide!==null?R.shadowSide:G[R.side];if(l.alphaMap=R.alphaMap,l.alphaTest=R.alphaToCoverage===!0?0.5:R.alphaTest,l.map=R.map,l.clipShadows=R.clipShadows,l.clippingPlanes=R.clippingPlanes,l.clipIntersection=R.clipIntersection,l.displacementMap=R.displacementMap,l.displacementScale=R.displacementScale,l.displacementBias=R.displacementBias,l.wireframeLinewidth=R.wireframeLinewidth,l.linewidth=R.linewidth,D.isPointLight===!0&&l.isMeshDistanceMaterial===!0){let u=J.properties.get(l);u.light=D}return l}function I(w,R,D,j,l,v){if(w.visible===!1)return;if(w.layers.test(l)&&(w.isMesh||w.isLine||w.isPoints)){if((w.castShadow||w.receiveShadow&&v===w6)&&(!w.frustumCulled||w.intersectsFrustum(Z))){w.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,w.matrixWorld);let T=Q.update(w),a=w.material;if(Array.isArray(a)){let $J=T.groups;for(let m=0,VJ=$J.length;m<VJ;m++){let o=$J[m],ZJ=a[o.materialIndex];if(ZJ&&ZJ.visible){let FJ=k(w,ZJ,j,v);w.onBeforeShadow(J,w,R,D,T,FJ,o),J.renderBufferDirect(D,null,T,FJ,w,o),w.onAfterShadow(J,w,R,D,T,FJ,o)}}}else if(a.visible){let $J=k(w,a,j,v);w.onBeforeShadow(J,w,R,D,T,$J,null),J.renderBufferDirect(D,null,T,$J,w,null),w.onAfterShadow(J,w,R,D,T,$J,null)}}}let t=w.children;for(let T=0,a=t.length;T<a;T++)I(t[T],R,D,j,l,v)}function P(w){w.target.removeEventListener("dispose",P);for(let D in X){let j=X[D],l=w.target.uuid;if(l in j)j[l].dispose(),delete j[l]}}}function bN(J,Q){function $(){let f=!1,e=new x0,i=null,S=new x0(0,0,0,0);return{setMask:function(WJ){if(i!==WJ&&!f)J.colorMask(WJ,WJ,WJ,WJ),i=WJ},setLocked:function(WJ){f=WJ},setClear:function(WJ,EJ,CJ,PJ,BJ){if(BJ===!0)WJ*=PJ,EJ*=PJ,CJ*=PJ;if(e.set(WJ,EJ,CJ,PJ),S.equals(e)===!1)J.clearColor(WJ,EJ,CJ,PJ),S.copy(e)},reset:function(){f=!1,i=null,S.set(-1,0,0,0)}}}function Z(){let f=!1,e=!1,i=null,S=null,WJ=null;return{setReversed:function(EJ){if(e!==EJ){let CJ=Q.get("EXT_clip_control");if(EJ)CJ.clipControlEXT(CJ.LOWER_LEFT_EXT,CJ.ZERO_TO_ONE_EXT);else CJ.clipControlEXT(CJ.LOWER_LEFT_EXT,CJ.NEGATIVE_ONE_TO_ONE_EXT);e=EJ;let PJ=WJ;WJ=null,this.setClear(PJ)}},getReversed:function(){return e},setTest:function(EJ){if(EJ)jJ(J.DEPTH_TEST);else V0(J.DEPTH_TEST)},setMask:function(EJ){if(i!==EJ&&!f)J.depthMask(EJ),i=EJ},setFunc:function(EJ){if(e)EJ=nY[EJ];if(S!==EJ){switch(EJ){case LY:J.depthFunc(J.NEVER);break;case MY:J.depthFunc(J.ALWAYS);break;case DY:J.depthFunc(J.LESS);break;case r$:J.depthFunc(J.LEQUAL);break;case BY:J.depthFunc(J.EQUAL);break;case AY:J.depthFunc(J.GEQUAL);break;case IY:J.depthFunc(J.GREATER);break;case _Y:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}S=EJ}},setLocked:function(EJ){f=EJ},setClear:function(EJ){if(WJ!==EJ){if(WJ=EJ,e)EJ=1-EJ;J.clearDepth(EJ)}},reset:function(){f=!1,i=null,S=null,WJ=null,e=!1}}}function K(){let f=!1,e=null,i=null,S=null,WJ=null,EJ=null,CJ=null,PJ=null,BJ=null;return{setTest:function(yJ){if(!f)if(yJ)jJ(J.STENCIL_TEST);else V0(J.STENCIL_TEST)},setMask:function(yJ){if(e!==yJ&&!f)J.stencilMask(yJ),e=yJ},setFunc:function(yJ,UJ,AJ){if(i!==yJ||S!==UJ||WJ!==AJ)J.stencilFunc(yJ,UJ,AJ),i=yJ,S=UJ,WJ=AJ},setOp:function(yJ,UJ,AJ){if(EJ!==yJ||CJ!==UJ||PJ!==AJ)J.stencilOp(yJ,UJ,AJ),EJ=yJ,CJ=UJ,PJ=AJ},setLocked:function(yJ){f=yJ},setClear:function(yJ){if(BJ!==yJ)J.clearStencil(yJ),BJ=yJ},reset:function(){f=!1,e=null,i=null,S=null,WJ=null,EJ=null,CJ=null,PJ=null,BJ=null}}}let W=new $,Y=new Z,H=new K,U={},X=new WeakMap,q={},G={},N={},O=new WeakMap,V=[],A=null,F=!1,E=null,_=null,k=null,I=null,P=null,w=null,R=null,D=new rJ(0,0,0),j=0,l=!1,v=null,u=null,t=null,T=null,a=null,$J=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),m=!1,VJ=0,o=J.getParameter(J.VERSION);if(o.indexOf("WebGL")!==-1)VJ=parseFloat(/^WebGL (\d)/.exec(o)[1]),m=VJ>=1;else if(o.indexOf("OpenGL ES")!==-1)VJ=parseFloat(/^OpenGL ES (\d)/.exec(o)[1]),m=VJ>=2;let ZJ=null,FJ={},SJ=J.getParameter(J.SCISSOR_BOX),QJ=J.getParameter(J.VIEWPORT),GJ=new x0().fromArray(SJ),vJ=new x0().fromArray(QJ);function uJ(f,e,i,S){let WJ=new Uint8Array(4),EJ=J.createTexture();J.bindTexture(f,EJ),J.texParameteri(f,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(f,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let CJ=0;CJ<i;CJ++)if(f===J.TEXTURE_3D||f===J.TEXTURE_2D_ARRAY)J.texImage3D(e,0,J.RGBA,1,1,S,0,J.RGBA,J.UNSIGNED_BYTE,WJ);else J.texImage2D(e+CJ,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,WJ);return EJ}let gJ={};gJ[J.TEXTURE_2D]=uJ(J.TEXTURE_2D,J.TEXTURE_2D,1),gJ[J.TEXTURE_CUBE_MAP]=uJ(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),gJ[J.TEXTURE_2D_ARRAY]=uJ(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),gJ[J.TEXTURE_3D]=uJ(J.TEXTURE_3D,J.TEXTURE_3D,1,1),W.setClear(0,0,0,1),Y.setClear(1),H.setClear(0),jJ(J.DEPTH_TEST),Y.setFunc(r$),k9(!1),v0(s$),jJ(J.CULL_FACE),u0(i8);function jJ(f){if(q[f]!==!0)J.enable(f),q[f]=!0}function V0(f){if(q[f]!==!1)J.disable(f),q[f]=!1}function tJ(f,e){if(N[f]!==e){if(J.bindFramebuffer(f,e),N[f]=e,f===J.DRAW_FRAMEBUFFER)N[J.FRAMEBUFFER]=e;if(f===J.FRAMEBUFFER)N[J.DRAW_FRAMEBUFFER]=e;return!0}return!1}function eJ(f,e){let i=V,S=!1;if(f){if(i=O.get(e),i===void 0)i=[],O.set(e,i);let WJ=f.textures;if(i.length!==WJ.length||i[0]!==J.COLOR_ATTACHMENT0){for(let EJ=0,CJ=WJ.length;EJ<CJ;EJ++)i[EJ]=J.COLOR_ATTACHMENT0+EJ;i.length=WJ.length,S=!0}}else if(i[0]!==J.BACK)i[0]=J.BACK,S=!0;if(S)J.drawBuffers(i)}function k0(f){if(A!==f)return J.useProgram(f),A=f,!0;return!1}let q0={[v6]:J.FUNC_ADD,[eW]:J.FUNC_SUBTRACT,[JY]:J.FUNC_REVERSE_SUBTRACT};q0[QY]=J.MIN,q0[$Y]=J.MAX;let S0={[ZY]:J.ZERO,[KY]:J.ONE,[WY]:J.SRC_COLOR,[XY]:J.SRC_ALPHA,[EY]:J.SRC_ALPHA_SATURATE,[GY]:J.DST_COLOR,[UY]:J.DST_ALPHA,[YY]:J.ONE_MINUS_SRC_COLOR,[HY]:J.ONE_MINUS_SRC_ALPHA,[NY]:J.ONE_MINUS_DST_COLOR,[qY]:J.ONE_MINUS_DST_ALPHA,[FY]:J.CONSTANT_COLOR,[OY]:J.ONE_MINUS_CONSTANT_COLOR,[RY]:J.CONSTANT_ALPHA,[VY]:J.ONE_MINUS_CONSTANT_ALPHA};function u0(f,e,i,S,WJ,EJ,CJ,PJ,BJ,yJ){if(f===i8){if(F===!0)V0(J.BLEND),F=!1;return}if(F===!1)jJ(J.BLEND),F=!0;if(f!==tW){if(f!==E||yJ!==l){if(_!==v6||P!==v6)J.blendEquation(J.FUNC_ADD),_=v6,P=v6;if(yJ)switch(f){case K7:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case i$:J.blendFunc(J.ONE,J.ONE);break;case o$:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case a$:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:iJ("WebGLState: Invalid blending: ",f);break}else switch(f){case K7:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case i$:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case o$:iJ("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case a$:iJ("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:iJ("WebGLState: Invalid blending: ",f);break}k=null,I=null,w=null,R=null,D.set(0,0,0),j=0,E=f,l=yJ}return}if(WJ=WJ||e,EJ=EJ||i,CJ=CJ||S,e!==_||WJ!==P)J.blendEquationSeparate(q0[e],q0[WJ]),_=e,P=WJ;if(i!==k||S!==I||EJ!==w||CJ!==R)J.blendFuncSeparate(S0[i],S0[S],S0[EJ],S0[CJ]),k=i,I=S,w=EJ,R=CJ;if(PJ.equals(D)===!1||BJ!==j)J.blendColor(PJ.r,PJ.g,PJ.b,BJ),D.copy(PJ),j=BJ;E=f,l=!1}function Z9(f,e){f.side===G9?V0(J.CULL_FACE):jJ(J.CULL_FACE);let i=f.side===P9;if(e)i=!i;k9(i),f.blending===K7&&f.transparent===!1?u0(i8):u0(f.blending,f.blendEquation,f.blendSrc,f.blendDst,f.blendEquationAlpha,f.blendSrcAlpha,f.blendDstAlpha,f.blendColor,f.blendAlpha,f.premultipliedAlpha),Y.setFunc(f.depthFunc),Y.setTest(f.depthTest),Y.setMask(f.depthWrite),W.setMask(f.colorWrite);let S=f.stencilWrite;if(H.setTest(S),S)H.setMask(f.stencilWriteMask),H.setFunc(f.stencilFunc,f.stencilRef,f.stencilFuncMask),H.setOp(f.stencilFail,f.stencilZFail,f.stencilZPass);R9(f.polygonOffset,f.polygonOffsetFactor,f.polygonOffsetUnits),f.alphaToCoverage===!0?jJ(J.SAMPLE_ALPHA_TO_COVERAGE):V0(J.SAMPLE_ALPHA_TO_COVERAGE)}function k9(f){if(v!==f){if(f)J.frontFace(J.CW);else J.frontFace(J.CCW);v=f}}function v0(f){if(f!==oW){if(jJ(J.CULL_FACE),f!==u)if(f===s$)J.cullFace(J.BACK);else if(f===aW)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else V0(J.CULL_FACE);u=f}function g0(f){if(f!==t){if(m)J.lineWidth(f);t=f}}function R9(f,e,i){if(f){if(jJ(J.POLYGON_OFFSET_FILL),T!==e||a!==i){if(T=e,a=i,Y.getReversed())e=-e,i=-i;J.polygonOffset(e,i)}}else V0(J.POLYGON_OFFSET_FILL)}function X9(f){if(f)jJ(J.SCISSOR_TEST);else V0(J.SCISSOR_TEST)}function V9(f){if(f===void 0)f=J.TEXTURE0+$J-1;if(ZJ!==f)J.activeTexture(f),ZJ=f}function b(f,e,i){if(i===void 0)if(ZJ===null)i=J.TEXTURE0+$J-1;else i=ZJ;let S=FJ[i];if(S===void 0)S={type:void 0,texture:void 0},FJ[i]=S;if(S.type!==f||S.texture!==e){if(ZJ!==i)J.activeTexture(i),ZJ=i;J.bindTexture(f,e||gJ[f]),S.type=f,S.texture=e}}function z9(){let f=FJ[ZJ];if(f!==void 0&&f.type!==void 0)J.bindTexture(f.type,null),f.type=void 0,f.texture=void 0}function E0(){try{J.compressedTexImage2D(...arguments)}catch(f){iJ("WebGLState:",f)}}function o0(){try{J.compressedTexImage3D(...arguments)}catch(f){iJ("WebGLState:",f)}}function _J(){try{J.texSubImage2D(...arguments)}catch(f){iJ("WebGLState:",f)}}function A0(){try{J.texSubImage3D(...arguments)}catch(f){iJ("WebGLState:",f)}}function lJ(){try{J.compressedTexSubImage2D(...arguments)}catch(f){iJ("WebGLState:",f)}}function cJ(){try{J.compressedTexSubImage3D(...arguments)}catch(f){iJ("WebGLState:",f)}}function y0(){try{J.texStorage2D(...arguments)}catch(f){iJ("WebGLState:",f)}}function C(){try{J.texStorage3D(...arguments)}catch(f){iJ("WebGLState:",f)}}function L(){try{J.texImage2D(...arguments)}catch(f){iJ("WebGLState:",f)}}function g(){try{J.texImage3D(...arguments)}catch(f){iJ("WebGLState:",f)}}function HJ(f){if(G[f]!==void 0)return G[f];else return J.getParameter(f)}function KJ(f,e){if(G[f]!==e)J.pixelStorei(f,e),G[f]=e}function OJ(f){if(GJ.equals(f)===!1)J.scissor(f.x,f.y,f.z,f.w),GJ.copy(f)}function LJ(f){if(vJ.equals(f)===!1)J.viewport(f.x,f.y,f.z,f.w),vJ.copy(f)}function s(f,e){let i=X.get(e);if(i===void 0)i=new WeakMap,X.set(e,i);let S=i.get(f);if(S===void 0)S=J.getUniformBlockIndex(e,f.name),J.uniformBlockBinding(e,S,S),i.set(f,S)}function r(f,e,i){let WJ=X.get(e).get(f);if(U[WJ]!==i)J.bindBufferBase(J.UNIFORM_BUFFER,WJ,i),U[WJ]=i}function YJ(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),Y.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),q={},G={},ZJ=null,FJ={},N={},U={},O=new WeakMap,V=[],A=null,F=!1,E=null,_=null,k=null,I=null,P=null,w=null,R=null,D=new rJ(0,0,0),j=0,l=!1,v=null,u=null,t=null,T=null,a=null,GJ.set(0,0,J.canvas.width,J.canvas.height),vJ.set(0,0,J.canvas.width,J.canvas.height),W.reset(),Y.reset(),H.reset()}return{buffers:{color:W,depth:Y,stencil:H},enable:jJ,disable:V0,bindFramebuffer:tJ,drawBuffers:eJ,useProgram:k0,setBlending:u0,setMaterial:Z9,setFlipSided:k9,setCullFace:v0,setLineWidth:g0,setPolygonOffset:R9,setScissorTest:X9,activeTexture:V9,bindTexture:b,unbindTexture:z9,compressedTexImage2D:E0,compressedTexImage3D:o0,texImage2D:L,texImage3D:g,pixelStorei:KJ,getParameter:HJ,updateUBOMapping:s,uniformBlockBinding:r,texStorage2D:y0,texStorage3D:C,texSubImage2D:_J,texSubImage3D:A0,compressedTexSubImage2D:lJ,compressedTexSubImage3D:cJ,scissor:OJ,viewport:LJ,reset:YJ}}function gN(J,Q,$,Z,K,W,Y){let H=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,U=typeof navigator==="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),X=new bJ,q=new WeakMap,G=new Set,N,O=new WeakMap,V=new Set,A=new FinalizationRegistry((C)=>V.delete(C)),F=!1;try{F=typeof OffscreenCanvas!=="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(C){}function E(C,L){return F?new OffscreenCanvas(C,L):J7("canvas")}function _(C,L,g){let HJ=1,KJ=y0(C);if(KJ.width>g||KJ.height>g)HJ=g/Math.max(KJ.width,KJ.height);if(HJ<1)if(typeof HTMLImageElement!=="undefined"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&C instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&C instanceof ImageBitmap||typeof VideoFrame!=="undefined"&&C instanceof VideoFrame){let OJ=Math.floor(HJ*KJ.width),LJ=Math.floor(HJ*KJ.height);if(N===void 0)N=E(OJ,LJ);let s=L?E(OJ,LJ):N;return s.width=OJ,s.height=LJ,s.getContext("2d").drawImage(C,0,0,OJ,LJ),sJ("WebGLRenderer: Texture has been resized from ("+KJ.width+"x"+KJ.height+") to ("+OJ+"x"+LJ+")."),s}else{if("data"in C)sJ("WebGLRenderer: Image in DataTexture is too big ("+KJ.width+"x"+KJ.height+").");return C}return C}function k(C){return C.generateMipmaps}function I(C){J.generateMipmap(C)}function P(C){if(C.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(C.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function w(C,L,g,HJ,KJ,OJ=!1){if(C!==null){if(J[C]!==void 0)return J[C];sJ("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let LJ;if(HJ){if(LJ=Q.get("EXT_texture_norm16"),!LJ)sJ("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let s=L;if(L===J.RED){if(g===J.FLOAT)s=J.R32F;if(g===J.HALF_FLOAT)s=J.R16F;if(g===J.UNSIGNED_BYTE)s=J.R8;if(g===J.UNSIGNED_SHORT&&LJ)s=LJ.R16_EXT;if(g===J.SHORT&&LJ)s=LJ.R16_SNORM_EXT}if(L===J.RED_INTEGER){if(g===J.UNSIGNED_BYTE)s=J.R8UI;if(g===J.UNSIGNED_SHORT)s=J.R16UI;if(g===J.UNSIGNED_INT)s=J.R32UI;if(g===J.BYTE)s=J.R8I;if(g===J.SHORT)s=J.R16I;if(g===J.INT)s=J.R32I}if(L===J.RG){if(g===J.FLOAT)s=J.RG32F;if(g===J.HALF_FLOAT)s=J.RG16F;if(g===J.UNSIGNED_BYTE)s=J.RG8;if(g===J.UNSIGNED_SHORT&&LJ)s=LJ.RG16_EXT;if(g===J.SHORT&&LJ)s=LJ.RG16_SNORM_EXT}if(L===J.RG_INTEGER){if(g===J.UNSIGNED_BYTE)s=J.RG8UI;if(g===J.UNSIGNED_SHORT)s=J.RG16UI;if(g===J.UNSIGNED_INT)s=J.RG32UI;if(g===J.BYTE)s=J.RG8I;if(g===J.SHORT)s=J.RG16I;if(g===J.INT)s=J.RG32I}if(L===J.RGB_INTEGER){if(g===J.UNSIGNED_BYTE)s=J.RGB8UI;if(g===J.UNSIGNED_SHORT)s=J.RGB16UI;if(g===J.UNSIGNED_INT)s=J.RGB32UI;if(g===J.BYTE)s=J.RGB8I;if(g===J.SHORT)s=J.RGB16I;if(g===J.INT)s=J.RGB32I}if(L===J.RGBA_INTEGER){if(g===J.UNSIGNED_BYTE)s=J.RGBA8UI;if(g===J.UNSIGNED_SHORT)s=J.RGBA16UI;if(g===J.UNSIGNED_INT)s=J.RGBA32UI;if(g===J.BYTE)s=J.RGBA8I;if(g===J.SHORT)s=J.RGBA16I;if(g===J.INT)s=J.RGBA32I}if(L===J.RGB){if(g===J.UNSIGNED_SHORT&&LJ)s=LJ.RGB16_EXT;if(g===J.SHORT&&LJ)s=LJ.RGB16_SNORM_EXT;if(g===J.UNSIGNED_INT_5_9_9_9_REV)s=J.RGB9_E5;if(g===J.UNSIGNED_INT_10F_11F_11F_REV)s=J.R11F_G11F_B10F}if(L===J.RGBA){let r=OJ?uZ:H0.getTransfer(KJ);if(g===J.FLOAT)s=J.RGBA32F;if(g===J.HALF_FLOAT)s=J.RGBA16F;if(g===J.UNSIGNED_BYTE)s=r===P0?J.SRGB8_ALPHA8:J.RGBA8;if(g===J.UNSIGNED_SHORT&&LJ)s=LJ.RGBA16_EXT;if(g===J.SHORT&&LJ)s=LJ.RGBA16_SNORM_EXT;if(g===J.UNSIGNED_SHORT_4_4_4_4)s=J.RGBA4;if(g===J.UNSIGNED_SHORT_5_5_5_1)s=J.RGB5_A1}if(s===J.R16F||s===J.R32F||s===J.RG16F||s===J.RG32F||s===J.RGBA16F||s===J.RGBA32F)Q.get("EXT_color_buffer_float");return s}function R(C,L){let g;if(C){if(L===null||L===f8||L===o8)g=J.DEPTH24_STENCIL8;else if(L===V8)g=J.DEPTH32F_STENCIL8;else if(L===U7)g=J.DEPTH24_STENCIL8,sJ("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(L===null||L===f8||L===o8)g=J.DEPTH_COMPONENT24;else if(L===V8)g=J.DEPTH_COMPONENT32F;else if(L===U7)g=J.DEPTH_COMPONENT16;return g}function D(C,L){if(k(C)===!0||C.isFramebufferTexture&&C.minFilter!==j8&&C.minFilter!==m9)return Math.log2(Math.max(L.width,L.height))+1;else if(C.mipmaps.length>0)return C.mipmaps.length;else if(C.isCompressedTexture&&Array.isArray(C.image))return L.mipmaps.length;else return 1}function j(C){let L=new WeakRef(C);Z.get(C).__ref=L,V.add(L),A.register(C,L,L)}function l(C){let L=Z.get(C).__ref;if(L===void 0)return;V.delete(L),A.unregister(L)}function v(C){t(C.target)}function u(C){T(C.target)}function t(C){if(C.removeEventListener("dispose",v),l(C),$J(C),C.isVideoTexture)q.delete(C);if(C.isHTMLTexture)G.delete(C)}function T(C){C.removeEventListener("dispose",u),l(C),VJ(C)}function a(){for(let C of V){let L=C.deref();if(L===void 0)continue;if(L.isRenderTarget===!0)T(L);else t(L)}V.clear(),G.clear()}function $J(C){let L=Z.get(C);if(L.__webglInit===void 0)return;let g=C.source,HJ=O.get(g);if(HJ){let KJ=HJ[L.__cacheKey];if(KJ.usedTimes--,KJ.usedTimes===0)m(C);if(Object.keys(HJ).length===0)O.delete(g)}Z.remove(C)}function m(C){let L=Z.get(C);J.deleteTexture(L.__webglTexture);let g=C.source,HJ=O.get(g);delete HJ[L.__cacheKey],Y.memory.textures--}function VJ(C){let L=Z.get(C);if(L.__depthDisposeCallback)L.__depthDisposeCallback();let g=C.depthTexture;if(g&&g.renderTarget===C)t(g);if(C.isWebGLCubeRenderTarget)for(let KJ=0;KJ<6;KJ++){if(Array.isArray(L.__webglFramebuffer[KJ]))for(let OJ=0;OJ<L.__webglFramebuffer[KJ].length;OJ++)J.deleteFramebuffer(L.__webglFramebuffer[KJ][OJ]);else J.deleteFramebuffer(L.__webglFramebuffer[KJ]);if(L.__webglDepthbuffer)J.deleteRenderbuffer(L.__webglDepthbuffer[KJ])}else{if(Array.isArray(L.__webglFramebuffer))for(let KJ=0;KJ<L.__webglFramebuffer.length;KJ++)J.deleteFramebuffer(L.__webglFramebuffer[KJ]);else J.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer)J.deleteRenderbuffer(L.__webglDepthbuffer);if(L.__webglMultisampledFramebuffer)J.deleteFramebuffer(L.__webglMultisampledFramebuffer);if(L.__webglColorRenderbuffer){for(let KJ=0;KJ<L.__webglColorRenderbuffer.length;KJ++)if(L.__webglColorRenderbuffer[KJ])J.deleteRenderbuffer(L.__webglColorRenderbuffer[KJ])}if(L.__webglDepthRenderbuffer)J.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let HJ=C.textures;for(let KJ=0,OJ=HJ.length;KJ<OJ;KJ++){let LJ=Z.get(HJ[KJ]);if(LJ.__webglTexture)J.deleteTexture(LJ.__webglTexture),Y.memory.textures--;Z.remove(HJ[KJ])}Z.remove(C)}let o=0;function ZJ(){o=0}function FJ(){return o}function SJ(C){o=C}function QJ(){let C=o;if(C>=K.maxTextures)sJ("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+K.maxTextures);return o+=1,C}function GJ(C){let L=[];return L.push(C.wrapS),L.push(C.wrapT),L.push(C.wrapR||0),L.push(C.magFilter),L.push(C.minFilter),L.push(C.anisotropy),L.push(C.internalFormat),L.push(C.format),L.push(C.type),L.push(C.generateMipmaps),L.push(C.mipmapsAutoUpdate),L.push(C.premultiplyAlpha),L.push(C.flipY),L.push(C.unpackAlignment),L.push(C.colorSpace),L.join()}function vJ(C,L){let g=Z.get(C);if(C.isVideoTexture)lJ(C);if(C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&g.__version!==C.version){let HJ=C.image;if(HJ===null)sJ("WebGLRenderer: Texture marked for update but no image data found.");else if(HJ.complete===!1)sJ("WebGLRenderer: Texture marked for update but image is incomplete");else{Z9(g,C,L);return}}else if(C.isExternalTexture)g.__webglTexture=C.sourceTexture?C.sourceTexture:null;$.bindTexture(J.TEXTURE_2D,g.__webglTexture,J.TEXTURE0+L)}function uJ(C,L){let g=Z.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&g.__version!==C.version){Z9(g,C,L);return}else if(C.isExternalTexture)g.__webglTexture=C.sourceTexture?C.sourceTexture:null;$.bindTexture(J.TEXTURE_2D_ARRAY,g.__webglTexture,J.TEXTURE0+L)}function gJ(C,L){let g=Z.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&g.__version!==C.version){Z9(g,C,L);return}$.bindTexture(J.TEXTURE_3D,g.__webglTexture,J.TEXTURE0+L)}function jJ(C,L){let g=Z.get(C);if(C.version>0&&g.__version!==C.version){k9(g,C,L);return}$.bindTexture(J.TEXTURE_CUBE_MAP,g.__webglTexture,J.TEXTURE0+L)}let V0={[X7]:J.REPEAT,[MQ]:J.CLAMP_TO_EDGE,[PY]:J.MIRRORED_REPEAT},tJ={[j8]:J.NEAREST,[TY]:J.NEAREST_MIPMAP_NEAREST,[H7]:J.NEAREST_MIPMAP_LINEAR,[m9]:J.LINEAR,[DQ]:J.LINEAR_MIPMAP_NEAREST,[w8]:J.LINEAR_MIPMAP_LINEAR},eJ={[bY]:J.NEVER,[cZ]:J.ALWAYS,[gY]:J.LESS,[lZ]:J.LEQUAL,[pY]:J.EQUAL,[dZ]:J.GEQUAL,[mY]:J.GREATER,[uY]:J.NOTEQUAL};function k0(C,L){if(L.type===V8&&Q.has("OES_texture_float_linear")===!1&&(L.magFilter===m9||L.magFilter===DQ||L.magFilter===H7||L.magFilter===w8||L.minFilter===m9||L.minFilter===DQ||L.minFilter===H7||L.minFilter===w8))sJ("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(C,J.TEXTURE_WRAP_S,V0[L.wrapS]),J.texParameteri(C,J.TEXTURE_WRAP_T,V0[L.wrapT]),C===J.TEXTURE_3D||C===J.TEXTURE_2D_ARRAY)J.texParameteri(C,J.TEXTURE_WRAP_R,V0[L.wrapR]);if(J.texParameteri(C,J.TEXTURE_MAG_FILTER,tJ[L.magFilter]),J.texParameteri(C,J.TEXTURE_MIN_FILTER,tJ[L.minFilter]),L.compareFunction)J.texParameteri(C,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(C,J.TEXTURE_COMPARE_FUNC,eJ[L.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===j8)return;if(L.minFilter!==H7&&L.minFilter!==w8)return;if(L.type===V8&&Q.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||Z.get(L).__currentAnisotropy){let g=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(C,g.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,K.getMaxAnisotropy())),Z.get(L).__currentAnisotropy=L.anisotropy}}}function q0(C,L){let g=!1;if(C.__webglInit===void 0)C.__webglInit=!0,L.addEventListener("dispose",v),j(L);let HJ=L.source,KJ=O.get(HJ);if(KJ===void 0)KJ={},O.set(HJ,KJ);let OJ=GJ(L);if(OJ!==C.__cacheKey){if(KJ[OJ]===void 0)KJ[OJ]={texture:J.createTexture(),usedTimes:0},Y.memory.textures++,g=!0;KJ[OJ].usedTimes++;let LJ=KJ[C.__cacheKey];if(LJ!==void 0){if(KJ[C.__cacheKey].usedTimes--,LJ.usedTimes===0)m(L)}C.__cacheKey=OJ,C.__webglTexture=KJ[OJ].texture}return g}function S0(C,L,g){return Math.floor(Math.floor(C/g)/L)}function u0(C,L,g,HJ){let OJ=C.updateRanges;if(OJ.length===0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,L.width,L.height,g,HJ,L.data);else{OJ.sort((f,e)=>f.start-e.start);let LJ=0;for(let f=1;f<OJ.length;f++){let e=OJ[LJ],i=OJ[f],S=e.start+e.count,WJ=S0(i.start,L.width,4),EJ=S0(e.start,L.width,4);if(i.start<=S+1&&WJ===EJ&&S0(i.start+i.count-1,L.width,4)===WJ)e.count=Math.max(e.count,i.start+i.count-e.start);else++LJ,OJ[LJ]=i}OJ.length=LJ+1;let s=$.getParameter(J.UNPACK_ROW_LENGTH),r=$.getParameter(J.UNPACK_SKIP_PIXELS),YJ=$.getParameter(J.UNPACK_SKIP_ROWS);$.pixelStorei(J.UNPACK_ROW_LENGTH,L.width);for(let f=0,e=OJ.length;f<e;f++){let i=OJ[f],S=Math.floor(i.start/4),WJ=Math.ceil(i.count/4),EJ=S%L.width,CJ=Math.floor(S/L.width),PJ=WJ,BJ=1;$.pixelStorei(J.UNPACK_SKIP_PIXELS,EJ),$.pixelStorei(J.UNPACK_SKIP_ROWS,CJ),$.texSubImage2D(J.TEXTURE_2D,0,EJ,CJ,PJ,1,g,HJ,L.data)}C.clearUpdateRanges(),$.pixelStorei(J.UNPACK_ROW_LENGTH,s),$.pixelStorei(J.UNPACK_SKIP_PIXELS,r),$.pixelStorei(J.UNPACK_SKIP_ROWS,YJ)}}function Z9(C,L,g){let HJ=J.TEXTURE_2D;if(L.isDataArrayTexture||L.isCompressedArrayTexture)HJ=J.TEXTURE_2D_ARRAY;if(L.isData3DTexture)HJ=J.TEXTURE_3D;let KJ=q0(C,L),OJ=L.source;$.bindTexture(HJ,C.__webglTexture,J.TEXTURE0+g);let LJ=Z.get(OJ);if(OJ.version!==LJ.__version||KJ===!0){if($.activeTexture(J.TEXTURE0+g),(typeof ImageBitmap!=="undefined"&&L.image instanceof ImageBitmap)===!1){let BJ=H0.getPrimaries(H0.workingColorSpace),yJ=L.colorSpace===r8?null:H0.getPrimaries(L.colorSpace),UJ=L.colorSpace===r8||BJ===yJ?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,L.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,UJ)}$.pixelStorei(J.UNPACK_ALIGNMENT,L.unpackAlignment);let r=_(L.image,!1,K.maxTextureSize);r=cJ(L,r);let YJ=W.convert(L.format,L.colorSpace),f=W.convert(L.type),e=w(L.internalFormat,YJ,f,L.normalized,L.colorSpace,L.isVideoTexture);k0(HJ,L);let i,S=L.mipmaps,WJ=L.isVideoTexture!==!0,EJ=LJ.__version===void 0||KJ===!0,CJ=OJ.dataReady,PJ=D(L,r);if(L.isDepthTexture){if(e=R(L.format===v8,L.type),EJ)if(WJ)$.texStorage2D(J.TEXTURE_2D,1,e,r.width,r.height);else $.texImage2D(J.TEXTURE_2D,0,e,r.width,r.height,0,YJ,f,null)}else if(L.isDataTexture)if(S.length>0){if(WJ&&EJ)$.texStorage2D(J.TEXTURE_2D,PJ,e,S[0].width,S[0].height);for(let BJ=0,yJ=S.length;BJ<yJ;BJ++)if(i=S[BJ],WJ){if(CJ)$.texSubImage2D(J.TEXTURE_2D,BJ,0,0,i.width,i.height,YJ,f,i.data)}else $.texImage2D(J.TEXTURE_2D,BJ,e,i.width,i.height,0,YJ,f,i.data);L.generateMipmaps=!1}else if(WJ){if(EJ)$.texStorage2D(J.TEXTURE_2D,PJ,e,r.width,r.height);if(CJ)u0(L,r,YJ,f)}else $.texImage2D(J.TEXTURE_2D,0,e,r.width,r.height,0,YJ,f,r.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){if(WJ&&EJ)$.texStorage3D(J.TEXTURE_2D_ARRAY,PJ,e,S[0].width,S[0].height,r.depth);for(let BJ=0,yJ=S.length;BJ<yJ;BJ++)if(i=S[BJ],L.format!==L8)if(YJ!==null)if(WJ){if(CJ)if(L.layerUpdates.size>0){let UJ=RK(i.width,i.height,L.format,L.type);for(let AJ of L.layerUpdates){let L0=i.data.subarray(AJ*UJ/i.data.BYTES_PER_ELEMENT,(AJ+1)*UJ/i.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,BJ,0,0,AJ,i.width,i.height,1,YJ,L0)}}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,BJ,0,0,0,i.width,i.height,r.depth,YJ,i.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,BJ,e,i.width,i.height,r.depth,0,i.data,0,0);else sJ("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(WJ){if(CJ)$.texSubImage3D(J.TEXTURE_2D_ARRAY,BJ,0,0,0,i.width,i.height,r.depth,YJ,f,i.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,BJ,e,i.width,i.height,r.depth,0,YJ,f,i.data);if(L.layerUpdates.size>0)L.clearLayerUpdates()}else{if(WJ&&EJ)$.texStorage2D(J.TEXTURE_2D,PJ,e,S[0].width,S[0].height);for(let BJ=0,yJ=S.length;BJ<yJ;BJ++)if(i=S[BJ],L.format!==L8)if(YJ!==null)if(WJ){if(CJ)$.compressedTexSubImage2D(J.TEXTURE_2D,BJ,0,0,i.width,i.height,YJ,i.data)}else $.compressedTexImage2D(J.TEXTURE_2D,BJ,e,i.width,i.height,0,i.data);else sJ("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(WJ){if(CJ)$.texSubImage2D(J.TEXTURE_2D,BJ,0,0,i.width,i.height,YJ,f,i.data)}else $.texImage2D(J.TEXTURE_2D,BJ,e,i.width,i.height,0,YJ,f,i.data)}else if(L.isDataArrayTexture)if(WJ){if(EJ)$.texStorage3D(J.TEXTURE_2D_ARRAY,PJ,e,r.width,r.height,r.depth);if(CJ)if(L.layerUpdates.size>0){let BJ=RK(r.width,r.height,L.format,L.type);for(let yJ of L.layerUpdates){let UJ=r.data.subarray(yJ*BJ/r.data.BYTES_PER_ELEMENT,(yJ+1)*BJ/r.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,yJ,r.width,r.height,1,YJ,f,UJ)}L.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,YJ,f,r.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,e,r.width,r.height,r.depth,0,YJ,f,r.data);else if(L.isData3DTexture)if(WJ){if(EJ)$.texStorage3D(J.TEXTURE_3D,PJ,e,r.width,r.height,r.depth);if(CJ)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,YJ,f,r.data)}else $.texImage3D(J.TEXTURE_3D,0,e,r.width,r.height,r.depth,0,YJ,f,r.data);else if(L.isFramebufferTexture){if(EJ)if(WJ)$.texStorage2D(J.TEXTURE_2D,PJ,e,r.width,r.height);else{let{width:BJ,height:yJ}=r;for(let UJ=0;UJ<PJ;UJ++)$.texImage2D(J.TEXTURE_2D,UJ,e,BJ,yJ,0,YJ,f,null),BJ>>=1,yJ>>=1}}else if(L.isHTMLTexture){if("texElementImage2D"in J){let BJ=J.canvas;if(!BJ.hasAttribute("layoutsubtree"))BJ.setAttribute("layoutsubtree","true");if(r.parentNode!==BJ){BJ.appendChild(r),G.add(L),BJ.onpaint=(yJ)=>{let UJ=yJ.changedElements;for(let AJ of G)if(UJ.includes(AJ.image))AJ.needsUpdate=!0},BJ.requestPaint();return}if(J.texElementImage2D.length===3)J.texElementImage2D(J.TEXTURE_2D,J.RGBA8,r);else{let{RGBA:UJ,RGBA:AJ,UNSIGNED_BYTE:L0}=J;J.texElementImage2D(J.TEXTURE_2D,0,UJ,AJ,L0,r)}J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if(S.length>0){if(WJ&&EJ){let BJ=y0(S[0]);$.texStorage2D(J.TEXTURE_2D,PJ,e,BJ.width,BJ.height)}for(let BJ=0,yJ=S.length;BJ<yJ;BJ++)if(i=S[BJ],WJ){if(CJ)$.texSubImage2D(J.TEXTURE_2D,BJ,0,0,YJ,f,i)}else $.texImage2D(J.TEXTURE_2D,BJ,e,YJ,f,i);L.generateMipmaps=!1}else if(WJ){if(EJ){let BJ=y0(r);$.texStorage2D(J.TEXTURE_2D,PJ,e,BJ.width,BJ.height)}if(CJ)$.texSubImage2D(J.TEXTURE_2D,0,0,0,YJ,f,r)}else $.texImage2D(J.TEXTURE_2D,0,e,YJ,f,r);if(k(L)&&L.mipmapsAutoUpdate===!0)I(HJ);if(LJ.__version=OJ.version,L.onUpdate)L.onUpdate(L)}C.__version=L.version}function k9(C,L,g){if(L.image.length!==6)return;let HJ=q0(C,L),KJ=L.source;$.bindTexture(J.TEXTURE_CUBE_MAP,C.__webglTexture,J.TEXTURE0+g);let OJ=Z.get(KJ);if(KJ.version!==OJ.__version||HJ===!0){$.activeTexture(J.TEXTURE0+g);let LJ=H0.getPrimaries(H0.workingColorSpace),s=L.colorSpace===r8?null:H0.getPrimaries(L.colorSpace),r=L.colorSpace===r8||LJ===s?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,L.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),$.pixelStorei(J.UNPACK_ALIGNMENT,L.unpackAlignment),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,r);let YJ=L.isCompressedTexture||L.image[0].isCompressedTexture,f=L.image[0]&&L.image[0].isDataTexture,e=[];for(let AJ=0;AJ<6;AJ++){if(!YJ&&!f)e[AJ]=_(L.image[AJ],!0,K.maxCubemapSize);else e[AJ]=f?L.image[AJ].image:L.image[AJ];e[AJ]=cJ(L,e[AJ])}let i=e[0],S=W.convert(L.format,L.colorSpace),WJ=W.convert(L.type),EJ=w(L.internalFormat,S,WJ,L.normalized,L.colorSpace),CJ=L.isVideoTexture!==!0,PJ=OJ.__version===void 0||HJ===!0,BJ=KJ.dataReady,yJ=D(L,i);k0(J.TEXTURE_CUBE_MAP,L);let UJ;if(L.isDepthTexture){if(EJ=R(L.format===v8,L.type),PJ)if(CJ)$.texStorage2D(J.TEXTURE_CUBE_MAP,1,EJ,i.width,i.height);else for(let AJ=0;AJ<6;AJ++)$.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+AJ,0,EJ,i.width,i.height,0,S,WJ,null)}else if(YJ){if(CJ&&PJ)$.texStorage2D(J.TEXTURE_CUBE_MAP,yJ,EJ,i.width,i.height);for(let AJ=0;AJ<6;AJ++){UJ=e[AJ].mipmaps;for(let L0=0;L0<UJ.length;L0++){let F0=UJ[L0];if(L.format!==L8)if(S!==null)if(CJ){if(BJ)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+AJ,L0,0,0,F0.width,F0.height,S,F0.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+AJ,L0,EJ,F0.width,F0.height,0,F0.data);else sJ("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(CJ){if(BJ)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+AJ,L0,0,0,F0.width,F0.height,S,WJ,F0.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+AJ,L0,EJ,F0.width,F0.height,0,S,WJ,F0.data)}}}else{if(UJ=L.mipmaps,CJ&&PJ){if(UJ.length>0)yJ++;let AJ=y0(e[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,yJ,EJ,AJ.width,AJ.height)}for(let AJ=0;AJ<6;AJ++)if(f){if(CJ){if(BJ)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+AJ,0,0,0,e[AJ].width,e[AJ].height,S,WJ,e[AJ].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+AJ,0,EJ,e[AJ].width,e[AJ].height,0,S,WJ,e[AJ].data);for(let L0=0;L0<UJ.length;L0++){let K9=UJ[L0].image[AJ].image;if(CJ){if(BJ)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+AJ,L0+1,0,0,K9.width,K9.height,S,WJ,K9.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+AJ,L0+1,EJ,K9.width,K9.height,0,S,WJ,K9.data)}}else{if(CJ){if(BJ)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+AJ,0,0,0,S,WJ,e[AJ])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+AJ,0,EJ,S,WJ,e[AJ]);for(let L0=0;L0<UJ.length;L0++){let F0=UJ[L0];if(CJ){if(BJ)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+AJ,L0+1,0,0,S,WJ,F0.image[AJ])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+AJ,L0+1,EJ,S,WJ,F0.image[AJ])}}}if(k(L)&&L.mipmapsAutoUpdate===!0)I(J.TEXTURE_CUBE_MAP);if(OJ.__version=KJ.version,L.onUpdate)L.onUpdate(L)}C.__version=L.version}function v0(C,L,g,HJ,KJ,OJ){let LJ=W.convert(g.format,g.colorSpace),s=W.convert(g.type),r=w(g.internalFormat,LJ,s,g.normalized,g.colorSpace),YJ=Z.get(L),f=Z.get(g);if(f.__renderTarget=L,!YJ.__hasExternalTextures){let e=Math.max(1,L.width>>OJ),i=Math.max(1,L.height>>OJ);if(KJ===J.TEXTURE_3D||KJ===J.TEXTURE_2D_ARRAY)$.texImage3D(KJ,OJ,r,e,i,L.depth,0,LJ,s,null);else $.texImage2D(KJ,OJ,r,e,i,0,LJ,s,null)}if($.bindFramebuffer(J.FRAMEBUFFER,C),A0(L))H.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,HJ,KJ,f.__webglTexture,0,_J(L));else if(KJ===J.TEXTURE_2D||KJ>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&KJ<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,HJ,KJ,f.__webglTexture,OJ);$.bindFramebuffer(J.FRAMEBUFFER,null)}function g0(C,L,g){if(J.bindRenderbuffer(J.RENDERBUFFER,C),L.depthBuffer){let HJ=L.depthTexture,KJ=HJ&&HJ.isDepthTexture?HJ.type:null,OJ=R(L.stencilBuffer,KJ),LJ=L.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(A0(L))H.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,_J(L),OJ,L.width,L.height);else if(g)J.renderbufferStorageMultisample(J.RENDERBUFFER,_J(L),OJ,L.width,L.height);else J.renderbufferStorage(J.RENDERBUFFER,OJ,L.width,L.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,LJ,J.RENDERBUFFER,C)}else{let HJ=L.textures;for(let KJ=0;KJ<HJ.length;KJ++){let OJ=HJ[KJ],LJ=W.convert(OJ.format,OJ.colorSpace),s=W.convert(OJ.type),r=w(OJ.internalFormat,LJ,s,OJ.normalized,OJ.colorSpace);if(A0(L))H.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,_J(L),r,L.width,L.height);else if(g)J.renderbufferStorageMultisample(J.RENDERBUFFER,_J(L),r,L.width,L.height);else J.renderbufferStorage(J.RENDERBUFFER,r,L.width,L.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function R9(C,L,g){let HJ=L.isWebGLCubeRenderTarget===!0;if($.bindFramebuffer(J.FRAMEBUFFER,C),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let KJ=Z.get(L.depthTexture);KJ.__renderTarget=L;let OJ=HJ?L.depthTexture.image[0]:L.depthTexture.image;if(!KJ.__webglTexture||OJ.width!==L.width||OJ.height!==L.height)OJ.width=L.width,OJ.height=L.height,L.depthTexture.needsUpdate=!0;if(HJ)jJ(L.depthTexture,0);else vJ(L.depthTexture,0);let LJ=KJ.__webglTexture,s=_J(L),r=HJ?J.TEXTURE_CUBE_MAP_POSITIVE_X+g:J.TEXTURE_2D,YJ=L.depthTexture.format===v8?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(L.depthTexture.format===h6)if(A0(L))H.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,YJ,r,LJ,0,s);else J.framebufferTexture2D(J.FRAMEBUFFER,YJ,r,LJ,0);else if(L.depthTexture.format===v8)if(A0(L))H.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,YJ,r,LJ,0,s);else J.framebufferTexture2D(J.FRAMEBUFFER,YJ,r,LJ,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function X9(C){let L=Z.get(C),g=C.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==C.depthTexture){let HJ=C.depthTexture;if(L.__depthDisposeCallback)L.__depthDisposeCallback();if(HJ){let KJ=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,HJ.removeEventListener("dispose",KJ)};HJ.addEventListener("dispose",KJ),L.__depthDisposeCallback=KJ}L.__boundDepthTexture=HJ}if(C.depthTexture&&!L.__autoAllocateDepthBuffer)if(g)for(let HJ=0;HJ<6;HJ++)R9(L.__webglFramebuffer[HJ],C,HJ);else if(C.texture.mipmaps.length>0)R9(L.__webglFramebuffer[0],C,0);else R9(L.__webglFramebuffer,C,0);else if(g){L.__webglDepthbuffer=[];for(let HJ=0;HJ<6;HJ++)if($.bindFramebuffer(J.FRAMEBUFFER,L.__webglFramebuffer[HJ]),L.__webglDepthbuffer[HJ]===void 0)L.__webglDepthbuffer[HJ]=J.createRenderbuffer(),g0(L.__webglDepthbuffer[HJ],C,!1);else{let KJ=C.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,OJ=L.__webglDepthbuffer[HJ];J.bindRenderbuffer(J.RENDERBUFFER,OJ),J.framebufferRenderbuffer(J.FRAMEBUFFER,KJ,J.RENDERBUFFER,OJ)}}else{if(C.texture.mipmaps.length>0)$.bindFramebuffer(J.FRAMEBUFFER,L.__webglFramebuffer[0]);else $.bindFramebuffer(J.FRAMEBUFFER,L.__webglFramebuffer);if(L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=J.createRenderbuffer(),g0(L.__webglDepthbuffer,C,!1);else{let KJ=C.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,OJ=L.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,OJ),J.framebufferRenderbuffer(J.FRAMEBUFFER,KJ,J.RENDERBUFFER,OJ)}}$.bindFramebuffer(J.FRAMEBUFFER,null)}function V9(C,L,g){let HJ=Z.get(C);if(L!==void 0)v0(HJ.__webglFramebuffer,C,C.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(g!==void 0)X9(C)}function b(C){let L=C.texture,g=Z.get(C),HJ=Z.get(L);C.addEventListener("dispose",u),j(C);let KJ=C.textures,OJ=C.isWebGLCubeRenderTarget===!0,LJ=KJ.length>1;if(!LJ){if(HJ.__webglTexture===void 0)HJ.__webglTexture=J.createTexture();HJ.__version=L.version,Y.memory.textures++}if(OJ){g.__webglFramebuffer=[];for(let s=0;s<6;s++)if(L.mipmaps.length>0){g.__webglFramebuffer[s]=[];for(let r=0;r<L.mipmaps.length;r++)g.__webglFramebuffer[s][r]=J.createFramebuffer()}else g.__webglFramebuffer[s]=J.createFramebuffer()}else{if(L.mipmaps.length>0){g.__webglFramebuffer=[];for(let s=0;s<L.mipmaps.length;s++)g.__webglFramebuffer[s]=J.createFramebuffer()}else g.__webglFramebuffer=J.createFramebuffer();if(LJ)for(let s=0,r=KJ.length;s<r;s++){let YJ=Z.get(KJ[s]);if(YJ.__webglTexture===void 0)YJ.__webglTexture=J.createTexture(),Y.memory.textures++}if(C.samples>0&&A0(C)===!1){g.__webglMultisampledFramebuffer=J.createFramebuffer(),g.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,g.__webglMultisampledFramebuffer);for(let s=0;s<KJ.length;s++){let r=KJ[s];g.__webglColorRenderbuffer[s]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,g.__webglColorRenderbuffer[s]);let YJ=W.convert(r.format,r.colorSpace),f=W.convert(r.type),e=w(r.internalFormat,YJ,f,r.normalized,r.colorSpace,C.isXRRenderTarget===!0),i=_J(C);J.renderbufferStorageMultisample(J.RENDERBUFFER,i,e,C.width,C.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+s,J.RENDERBUFFER,g.__webglColorRenderbuffer[s])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),C.depthBuffer)g.__webglDepthRenderbuffer=J.createRenderbuffer(),g0(g.__webglDepthRenderbuffer,C,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(OJ){$.bindTexture(J.TEXTURE_CUBE_MAP,HJ.__webglTexture),k0(J.TEXTURE_CUBE_MAP,L);for(let s=0;s<6;s++)if(L.mipmaps.length>0)for(let r=0;r<L.mipmaps.length;r++)v0(g.__webglFramebuffer[s][r],C,L,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+s,r);else v0(g.__webglFramebuffer[s],C,L,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+s,0);if(k(L))I(J.TEXTURE_CUBE_MAP);else if(L.mipmaps.length>0)J.texParameteri(J.TEXTURE_CUBE_MAP,J.TEXTURE_MAX_LEVEL,L.mipmaps.length-1);$.unbindTexture()}else if(LJ){for(let s=0,r=KJ.length;s<r;s++){let YJ=KJ[s],f=Z.get(YJ),e=J.TEXTURE_2D;if(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)e=C.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(e,f.__webglTexture),k0(e,YJ),v0(g.__webglFramebuffer,C,YJ,J.COLOR_ATTACHMENT0+s,e,0),k(YJ))I(e)}$.unbindTexture()}else{let s=J.TEXTURE_2D;if(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)s=C.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(s,HJ.__webglTexture),k0(s,L),L.mipmaps.length>0)for(let r=0;r<L.mipmaps.length;r++)v0(g.__webglFramebuffer[r],C,L,J.COLOR_ATTACHMENT0,s,r);else v0(g.__webglFramebuffer,C,L,J.COLOR_ATTACHMENT0,s,0);if(k(L))I(s);else if(L.mipmaps.length>0)J.texParameteri(s,J.TEXTURE_MAX_LEVEL,L.mipmaps.length-1);$.unbindTexture()}if(C.depthBuffer)X9(C)}function z9(C){let L=C.textures;for(let g=0,HJ=L.length;g<HJ;g++){let KJ=L[g];if(k(KJ)&&KJ.mipmapsAutoUpdate===!0){let OJ=P(C),LJ=Z.get(KJ).__webglTexture;$.bindTexture(OJ,LJ),I(OJ),$.unbindTexture()}}}let E0=[];function o0(C){if(C.samples>0){if(A0(C)===!1){let{textures:L,width:g,height:HJ}=C,KJ=J.COLOR_BUFFER_BIT,OJ=C.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,LJ=Z.get(C),s=L.length>1;if(s)for(let YJ=0;YJ<L.length;YJ++)$.bindFramebuffer(J.FRAMEBUFFER,LJ.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+YJ,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,LJ.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+YJ,J.TEXTURE_2D,null,0);if($.bindFramebuffer(J.READ_FRAMEBUFFER,LJ.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0)$.bindFramebuffer(J.DRAW_FRAMEBUFFER,LJ.__webglFramebuffer[0]);else $.bindFramebuffer(J.DRAW_FRAMEBUFFER,LJ.__webglFramebuffer);for(let YJ=0;YJ<L.length;YJ++){if(C.resolveDepthBuffer){if(C.depthBuffer)KJ|=J.DEPTH_BUFFER_BIT;if(C.stencilBuffer&&C.resolveStencilBuffer)KJ|=J.STENCIL_BUFFER_BIT}if(s){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,LJ.__webglColorRenderbuffer[YJ]);let f=Z.get(L[YJ]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,f,0)}if(J.blitFramebuffer(0,0,g,HJ,0,0,g,HJ,KJ,J.NEAREST),U===!0){if(E0.length=0,E0.push(J.COLOR_ATTACHMENT0+YJ),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1)E0.push(OJ);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,E0)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),s)for(let YJ=0;YJ<L.length;YJ++){$.bindFramebuffer(J.FRAMEBUFFER,LJ.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+YJ,J.RENDERBUFFER,LJ.__webglColorRenderbuffer[YJ]);let f=Z.get(L[YJ]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,LJ.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+YJ,J.TEXTURE_2D,f,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,LJ.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&U){let L=C.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[L])}}}function _J(C){return Math.min(K.maxSamples,C.samples)}function A0(C){let L=Z.get(C);return C.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function lJ(C){let L=Y.render.frame;if(q.get(C)!==L)q.set(C,L),C.update()}function cJ(C,L){let{colorSpace:g,format:HJ,type:KJ}=C;if(C.isCompressedTexture===!0||C.isVideoTexture===!0)return L;if(g!==mZ&&g!==r8)if(H0.getTransfer(g)===P0){if(HJ!==L8||KJ!==o9)sJ("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else iJ("WebGLTextures: Unsupported texture color space:",g);return L}function y0(C){if(typeof HTMLImageElement!=="undefined"&&C instanceof HTMLImageElement)X.width=C.naturalWidth||C.width,X.height=C.naturalHeight||C.height;else if(typeof VideoFrame!=="undefined"&&C instanceof VideoFrame)X.width=C.displayWidth,X.height=C.displayHeight;else X.width=C.width,X.height=C.height;return X}this.allocateTextureUnit=QJ,this.resetTextureUnits=ZJ,this.getTextureUnits=FJ,this.setTextureUnits=SJ,this.setTexture2D=vJ,this.setTexture2DArray=uJ,this.setTexture3D=gJ,this.setTextureCube=jJ,this.rebindTextures=V9,this.setupRenderTarget=b,this.updateRenderTargetMipmap=z9,this.updateMultisampleRenderTarget=o0,this.setupDepthRenderbuffer=X9,this.setupFrameBufferTexture=v0,this.useMultisampledRTT=A0,this.dispose=a}function pN(J,Q){function $(Z,K=r8){let W,Y=H0.getTransfer(K);if(Z===o9)return J.UNSIGNED_BYTE;if(Z===WZ)return J.UNSIGNED_SHORT_4_4_4_4;if(Z===YZ)return J.UNSIGNED_SHORT_5_5_5_1;if(Z===wY)return J.UNSIGNED_INT_5_9_9_9_REV;if(Z===fY)return J.UNSIGNED_INT_10F_11F_11F_REV;if(Z===SY)return J.BYTE;if(Z===jY)return J.SHORT;if(Z===U7)return J.UNSIGNED_SHORT;if(Z===KZ)return J.INT;if(Z===f8)return J.UNSIGNED_INT;if(Z===V8)return J.FLOAT;if(Z===Z8)return J.HALF_FLOAT;if(Z===vY)return J.ALPHA;if(Z===yY)return J.RGB;if(Z===L8)return J.RGBA;if(Z===h6)return J.DEPTH_COMPONENT;if(Z===v8)return J.DEPTH_STENCIL;if(Z===hY)return J.RED;if(Z===XZ)return J.RED_INTEGER;if(Z===a8)return J.RG;if(Z===HZ)return J.RG_INTEGER;if(Z===UZ)return J.RGBA_INTEGER;if(Z===BQ||Z===AQ||Z===IQ||Z===_Q)if(Y===P0)if(W=Q.get("WEBGL_compressed_texture_s3tc_srgb"),W!==null){if(Z===BQ)return W.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(Z===AQ)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(Z===IQ)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(Z===_Q)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(W=Q.get("WEBGL_compressed_texture_s3tc"),W!==null){if(Z===BQ)return W.COMPRESSED_RGB_S3TC_DXT1_EXT;if(Z===AQ)return W.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(Z===IQ)return W.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(Z===_Q)return W.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(Z===qZ||Z===GZ||Z===NZ||Z===EZ)if(W=Q.get("WEBGL_compressed_texture_pvrtc"),W!==null){if(Z===qZ)return W.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(Z===GZ)return W.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(Z===NZ)return W.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(Z===EZ)return W.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(Z===FZ||Z===OZ||Z===RZ||Z===VZ||Z===LZ||Z===kQ||Z===MZ)if(W=Q.get("WEBGL_compressed_texture_etc"),W!==null){if(Z===FZ||Z===OZ)return Y===P0?W.COMPRESSED_SRGB8_ETC2:W.COMPRESSED_RGB8_ETC2;if(Z===RZ)return Y===P0?W.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:W.COMPRESSED_RGBA8_ETC2_EAC;if(Z===VZ)return W.COMPRESSED_R11_EAC;if(Z===LZ)return W.COMPRESSED_SIGNED_R11_EAC;if(Z===kQ)return W.COMPRESSED_RG11_EAC;if(Z===MZ)return W.COMPRESSED_SIGNED_RG11_EAC}else return null;if(Z===DZ||Z===BZ||Z===AZ||Z===IZ||Z===_Z||Z===kZ||Z===zZ||Z===CZ||Z===PZ||Z===TZ||Z===SZ||Z===jZ||Z===wZ||Z===fZ)if(W=Q.get("WEBGL_compressed_texture_astc"),W!==null){if(Z===DZ)return Y===P0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:W.COMPRESSED_RGBA_ASTC_4x4_KHR;if(Z===BZ)return Y===P0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:W.COMPRESSED_RGBA_ASTC_5x4_KHR;if(Z===AZ)return Y===P0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:W.COMPRESSED_RGBA_ASTC_5x5_KHR;if(Z===IZ)return Y===P0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:W.COMPRESSED_RGBA_ASTC_6x5_KHR;if(Z===_Z)return Y===P0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:W.COMPRESSED_RGBA_ASTC_6x6_KHR;if(Z===kZ)return Y===P0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:W.COMPRESSED_RGBA_ASTC_8x5_KHR;if(Z===zZ)return Y===P0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:W.COMPRESSED_RGBA_ASTC_8x6_KHR;if(Z===CZ)return Y===P0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:W.COMPRESSED_RGBA_ASTC_8x8_KHR;if(Z===PZ)return Y===P0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:W.COMPRESSED_RGBA_ASTC_10x5_KHR;if(Z===TZ)return Y===P0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:W.COMPRESSED_RGBA_ASTC_10x6_KHR;if(Z===SZ)return Y===P0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:W.COMPRESSED_RGBA_ASTC_10x8_KHR;if(Z===jZ)return Y===P0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:W.COMPRESSED_RGBA_ASTC_10x10_KHR;if(Z===wZ)return Y===P0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:W.COMPRESSED_RGBA_ASTC_12x10_KHR;if(Z===fZ)return Y===P0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:W.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(Z===vZ||Z===yZ||Z===hZ)if(W=Q.get("EXT_texture_compression_bptc"),W!==null){if(Z===vZ)return Y===P0?W.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:W.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(Z===yZ)return W.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(Z===hZ)return W.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(Z===xZ||Z===bZ||Z===zQ||Z===gZ)if(W=Q.get("EXT_texture_compression_rgtc"),W!==null){if(Z===xZ)return W.COMPRESSED_RED_RGTC1_EXT;if(Z===bZ)return W.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(Z===zQ)return W.COMPRESSED_RED_GREEN_RGTC2_EXT;if(Z===gZ)return W.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(Z===o8)return J.UNSIGNED_INT_24_8;return J[Z]!==void 0?J[Z]:null}return{convert:$}}var mN=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uN=`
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

}`;class mX{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let $=new gQ(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new _8({vertexShader:mN,fragmentShader:uN,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new qJ(new I8(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class uX extends M8{constructor(J,Q){super();let $=this,Z=null,K=1,W=null,Y="local-floor",H=1,U=null,X=null,q=null,G=null,N=null,O=null,V=typeof XRWebGLBinding!=="undefined",A=new mX,F={},E=Q.getContextAttributes(),_=null,k=null,I=[],P=[],w=new bJ,R=null,D=null,j=new I9;j.viewport=new x0;let l=new I9;l.viewport=new x0;let v=[j,l],u=new EK,t=null,T=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(QJ){let GJ=I[QJ];if(GJ===void 0)GJ=new G7,I[QJ]=GJ;return GJ.getTargetRaySpace()},this.getControllerGrip=function(QJ){let GJ=I[QJ];if(GJ===void 0)GJ=new G7,I[QJ]=GJ;return GJ.getGripSpace()},this.getHand=function(QJ){let GJ=I[QJ];if(GJ===void 0)GJ=new G7,I[QJ]=GJ;return GJ.getHandSpace()};function a(QJ){let GJ=P.indexOf(QJ.inputSource);if(GJ===-1)return;let vJ=I[GJ];if(vJ!==void 0)vJ.update(QJ.inputSource,QJ.frame,U||W),vJ.dispatchEvent({type:QJ.type,data:QJ.inputSource})}function $J(){Z.removeEventListener("select",a),Z.removeEventListener("selectstart",a),Z.removeEventListener("selectend",a),Z.removeEventListener("squeeze",a),Z.removeEventListener("squeezestart",a),Z.removeEventListener("squeezeend",a),Z.removeEventListener("end",$J),Z.removeEventListener("inputsourceschange",m);for(let QJ=0;QJ<I.length;QJ++){let GJ=P[QJ];if(GJ===null)continue;P[QJ]=null,I[QJ].disconnect(GJ)}t=null,T=null,A.reset();for(let QJ in F)delete F[QJ];if(J.setRenderTarget(_),N=null,G=null,q=null,Z=null,k=null,SJ.stop(),$.isPresenting=!1,J.setPixelRatio(R),J.setSize(w.width,w.height,!1),D!==null){let QJ=D.camera;QJ.fov=D.fov,QJ.zoom=D.zoom,QJ.updateProjectionMatrix(),D=null}$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(QJ){if(K=QJ,$.isPresenting===!0)sJ("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(QJ){if(Y=QJ,$.isPresenting===!0)sJ("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return U||W},this.setReferenceSpace=function(QJ){U=QJ},this.getBaseLayer=function(){return G!==null?G:N},this.getBinding=function(){if(q===null&&V)q=new XRWebGLBinding(Z,Q);return q},this.getFrame=function(){return O},this.getSession=function(){return Z},this.setSession=async function(QJ){if(Z=QJ,Z!==null){if(_=J.getRenderTarget(),Z.addEventListener("select",a),Z.addEventListener("selectstart",a),Z.addEventListener("selectend",a),Z.addEventListener("squeeze",a),Z.addEventListener("squeezestart",a),Z.addEventListener("squeezeend",a),Z.addEventListener("end",$J),Z.addEventListener("inputsourceschange",m),E.xrCompatible!==!0)await Q.makeXRCompatible();if(R=J.getPixelRatio(),J.getSize(w),!(V&&("createProjectionLayer"in XRWebGLBinding.prototype))){let vJ={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:K};N=new XRWebGLLayer(Z,Q,vJ),Z.updateRenderState({baseLayer:N}),J.setPixelRatio(1),J.setSize(N.framebufferWidth,N.framebufferHeight,!1),k=new u9(N.framebufferWidth,N.framebufferHeight,{format:L8,type:o9,colorSpace:J.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:N.ignoreDepthValues===!1,resolveStencilBuffer:N.ignoreDepthValues===!1,storeMultisampledDepthBuffer:N.ignoreDepthValues===!1,storeMultisampledStencilBuffer:N.ignoreDepthValues===!1})}else{let vJ=null,uJ=null,gJ=null;if(E.depth)gJ=E.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,vJ=E.stencil?v8:h6,uJ=E.stencil?o8:f8;let jJ={colorFormat:Q.RGBA8,depthFormat:gJ,scaleFactor:K};q=this.getBinding(),G=q.createProjectionLayer(jJ),Z.updateRenderState({layers:[G]}),J.setPixelRatio(1),J.setSize(G.textureWidth,G.textureHeight,!1),k=new u9(G.textureWidth,G.textureHeight,{format:L8,type:o9,depthTexture:new y8(G.textureWidth,G.textureHeight,uJ,void 0,void 0,void 0,void 0,void 0,void 0,vJ),stencilBuffer:E.stencil,colorSpace:J.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:G.ignoreDepthValues===!1,resolveStencilBuffer:G.ignoreDepthValues===!1,storeMultisampledDepthBuffer:G.ignoreDepthValues===!1,storeMultisampledStencilBuffer:G.ignoreDepthValues===!1})}k.isXRRenderTarget=!0,this.setFoveation(H),U=null,W=await Z.requestReferenceSpace(Y),SJ.setContext(Z),SJ.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(Z!==null)return Z.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function m(QJ){for(let GJ=0;GJ<QJ.removed.length;GJ++){let vJ=QJ.removed[GJ],uJ=P.indexOf(vJ);if(uJ>=0)P[uJ]=null,I[uJ].disconnect(vJ)}for(let GJ=0;GJ<QJ.added.length;GJ++){let vJ=QJ.added[GJ],uJ=P.indexOf(vJ);if(uJ===-1){for(let jJ=0;jJ<I.length;jJ++)if(jJ>=P.length){P.push(vJ),uJ=jJ;break}else if(P[jJ]===null){P[jJ]=vJ,uJ=jJ;break}if(uJ===-1)break}let gJ=I[uJ];if(gJ)gJ.connect(vJ)}}function VJ(QJ,GJ){if(GJ===null)QJ.matrixWorld.copy(QJ.matrix);else QJ.matrixWorld.multiplyMatrices(GJ.matrixWorld,QJ.matrix);QJ.matrixWorldInverse.copy(QJ.matrixWorld).invert()}this.updateCamera=function(QJ){if(Z===null)return;let{near:GJ,far:vJ}=QJ;if(A.texture!==null){if(A.depthNear>0)GJ=A.depthNear;if(A.depthFar>0)vJ=A.depthFar}if(u.near=l.near=j.near=GJ,u.far=l.far=j.far=vJ,t!==u.near||T!==u.far)Z.updateRenderState({depthNear:u.near,depthFar:u.far}),t=u.near,T=u.far;u.layers.mask=QJ.layers.mask|6,j.layers.mask=u.layers.mask&-5,l.layers.mask=u.layers.mask&-3;let uJ=QJ.parent,gJ=u.cameras;VJ(u,uJ);for(let jJ=0;jJ<gJ.length;jJ++)VJ(gJ[jJ],uJ);if(u.projectionMatrix.copy(j.projectionMatrix),u.projectionMatrixInverse.copy(j.projectionMatrixInverse),D===null&&QJ.isPerspectiveCamera)D={camera:QJ,fov:QJ.fov,zoom:QJ.zoom};o(QJ,u,uJ)};function o(QJ,GJ,vJ){if(vJ===null)QJ.matrix.copy(GJ.matrixWorld);else QJ.matrix.copy(vJ.matrixWorld),QJ.matrix.invert(),QJ.matrix.multiply(GJ.matrixWorld);if(QJ.matrix.decompose(QJ.position,QJ.quaternion,QJ.scale),QJ.updateMatrixWorld(!0),QJ.projectionMatrix.copy(GJ.projectionMatrix),QJ.projectionMatrixInverse.copy(GJ.projectionMatrixInverse),QJ.isPerspectiveCamera)QJ.fov=RQ*2*Math.atan(1/QJ.projectionMatrix.elements[5]),QJ.zoom=1}this.getCamera=function(){return u},this.getFoveation=function(){if(G===null&&N===null)return;return H},this.setFoveation=function(QJ){if(H=QJ,G!==null)G.fixedFoveation=QJ;if(N!==null&&N.fixedFoveation!==void 0)N.fixedFoveation=QJ},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(u)},this.getCameraTexture=function(QJ){return F[QJ]};let ZJ=null;function FJ(QJ,GJ){if(X=GJ.getViewerPose(U||W),O=GJ,X!==null){let vJ=X.views;if(N!==null)J.setRenderTargetFramebuffer(k,N.framebuffer),J.setRenderTarget(k);let uJ=!1;if(vJ.length!==u.cameras.length)u.cameras.length=0,uJ=!0;for(let tJ=0;tJ<vJ.length;tJ++){let eJ=vJ[tJ],k0=null;if(N!==null)k0=N.getViewport(eJ);else{let S0=q.getViewSubImage(G,eJ);if(k0=S0.viewport,tJ===0)J.setRenderTargetTextures(k,S0.colorTexture,S0.depthStencilTexture),J.setRenderTarget(k)}let q0=v[tJ];if(q0===void 0)q0=new I9,q0.layers.enable(tJ),q0.viewport=new x0,v[tJ]=q0;if(q0.matrix.fromArray(eJ.transform.matrix),q0.matrix.decompose(q0.position,q0.quaternion,q0.scale),q0.projectionMatrix.fromArray(eJ.projectionMatrix),q0.projectionMatrixInverse.copy(q0.projectionMatrix).invert(),q0.viewport.set(k0.x,k0.y,k0.width,k0.height),tJ===0)u.matrix.copy(q0.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale);if(uJ===!0)u.cameras.push(q0)}let gJ=Z.enabledFeatures;if(gJ&&gJ.includes("depth-sensing")&&Z.depthUsage=="gpu-optimized"&&V){q=$.getBinding();let tJ=q.getDepthInformation(vJ[0]);if(tJ&&tJ.isValid&&tJ.texture)A.init(tJ,Z.renderState)}if(gJ&&gJ.includes("camera-access")&&V){J.state.unbindTexture(),q=$.getBinding();for(let tJ=0;tJ<vJ.length;tJ++){let eJ=vJ[tJ].camera;if(eJ){let k0=F[eJ];if(!k0)k0=new gQ,F[eJ]=k0;let q0=q.getCameraImage(eJ);k0.sourceTexture=q0}}}}for(let vJ=0;vJ<I.length;vJ++){let uJ=P[vJ],gJ=I[vJ];if(uJ!==null&&gJ!==void 0)gJ.update(uJ,GJ,U||W)}if(ZJ)ZJ(QJ,GJ);if(GJ.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:GJ});O=null}let SJ=new zX;SJ.setAnimationLoop(FJ),this.setAnimationLoop=function(QJ){ZJ=QJ},this.dispose=function(){}}}var lN=new j0,lX=new aJ;lX.set(-1,0,0,0,1,0,0,0,1);function dN(J,Q){function $(F,E){if(F.matrixAutoUpdate===!0)F.updateMatrix();E.value.copy(F.matrix)}function Z(F,E){if(E.color.getRGB(F.fogColor.value,eZ(J)),E.isFog)F.fogNear.value=E.near,F.fogFar.value=E.far;else if(E.isFogExp2)F.fogDensity.value=E.density}function K(F,E,_,k,I){if(E.isNodeMaterial)E.uniformsNeedUpdate=!1;else if(E.isMeshBasicMaterial)W(F,E);else if(E.isMeshLambertMaterial){if(W(F,E),E.envMap)F.envMapIntensity.value=E.envMapIntensity}else if(E.isMeshToonMaterial)W(F,E),G(F,E);else if(E.isMeshPhongMaterial){if(W(F,E),q(F,E),E.envMap)F.envMapIntensity.value=E.envMapIntensity}else if(E.isMeshStandardMaterial){if(W(F,E),N(F,E),E.isMeshPhysicalMaterial)O(F,E,I)}else if(E.isMeshMatcapMaterial)W(F,E),V(F,E);else if(E.isMeshDepthMaterial)W(F,E);else if(E.isMeshDistanceMaterial)W(F,E),A(F,E);else if(E.isMeshNormalMaterial)W(F,E);else if(E.isLineBasicMaterial){if(Y(F,E),E.isLineDashedMaterial)H(F,E)}else if(E.isPointsMaterial)U(F,E,_,k);else if(E.isSpriteMaterial)X(F,E);else if(E.isShadowMaterial)F.color.value.copy(E.color),F.opacity.value=E.opacity;else if(E.isShaderMaterial)E.uniformsNeedUpdate=!1}function W(F,E){if(F.opacity.value=E.opacity,E.color)F.diffuse.value.copy(E.color);if(E.emissive)F.emissive.value.copy(E.emissive).multiplyScalar(E.emissiveIntensity);if(E.map)F.map.value=E.map,$(E.map,F.mapTransform);if(E.alphaMap)F.alphaMap.value=E.alphaMap,$(E.alphaMap,F.alphaMapTransform);if(E.bumpMap){if(F.bumpMap.value=E.bumpMap,$(E.bumpMap,F.bumpMapTransform),F.bumpScale.value=E.bumpScale,E.side===P9)F.bumpScale.value*=-1}if(E.normalMap){if(F.normalMap.value=E.normalMap,$(E.normalMap,F.normalMapTransform),F.normalScale.value.copy(E.normalScale),E.side===P9)F.normalScale.value.negate()}if(E.displacementMap)F.displacementMap.value=E.displacementMap,$(E.displacementMap,F.displacementMapTransform),F.displacementScale.value=E.displacementScale,F.displacementBias.value=E.displacementBias;if(E.emissiveMap)F.emissiveMap.value=E.emissiveMap,$(E.emissiveMap,F.emissiveMapTransform);if(E.specularMap)F.specularMap.value=E.specularMap,$(E.specularMap,F.specularMapTransform);if(E.alphaTest>0)F.alphaTest.value=E.alphaTest;let _=Q.get(E),k=_.envMap,I=_.envMapRotation;if(k){if(F.envMap.value=k,F.envMapRotation.value.setFromMatrix4(lN.makeRotationFromEuler(I)).transpose(),k.isCubeTexture&&k.isRenderTargetTexture===!1)F.envMapRotation.value.premultiply(lX);F.reflectivity.value=E.reflectivity,F.ior.value=E.ior,F.refractionRatio.value=E.refractionRatio}if(E.lightMap)F.lightMap.value=E.lightMap,F.lightMapIntensity.value=E.lightMapIntensity,$(E.lightMap,F.lightMapTransform);if(E.aoMap)F.aoMap.value=E.aoMap,F.aoMapIntensity.value=E.aoMapIntensity,$(E.aoMap,F.aoMapTransform)}function Y(F,E){if(F.diffuse.value.copy(E.color),F.opacity.value=E.opacity,E.map)F.map.value=E.map,$(E.map,F.mapTransform)}function H(F,E){F.dashSize.value=E.dashSize,F.totalSize.value=E.dashSize+E.gapSize,F.scale.value=E.scale}function U(F,E,_,k){if(F.diffuse.value.copy(E.color),F.opacity.value=E.opacity,F.size.value=E.size*_,F.scale.value=k*0.5,E.map)F.map.value=E.map,$(E.map,F.uvTransform);if(E.alphaMap)F.alphaMap.value=E.alphaMap,$(E.alphaMap,F.alphaMapTransform);if(E.alphaTest>0)F.alphaTest.value=E.alphaTest}function X(F,E){if(F.diffuse.value.copy(E.color),F.opacity.value=E.opacity,F.rotation.value=E.rotation,E.map)F.map.value=E.map,$(E.map,F.mapTransform);if(E.alphaMap)F.alphaMap.value=E.alphaMap,$(E.alphaMap,F.alphaMapTransform);if(E.alphaTest>0)F.alphaTest.value=E.alphaTest}function q(F,E){F.specular.value.copy(E.specular),F.shininess.value=Math.max(E.shininess,0.0001)}function G(F,E){if(E.gradientMap)F.gradientMap.value=E.gradientMap}function N(F,E){if(F.metalness.value=E.metalness,E.metalnessMap)F.metalnessMap.value=E.metalnessMap,$(E.metalnessMap,F.metalnessMapTransform);if(F.roughness.value=E.roughness,E.roughnessMap)F.roughnessMap.value=E.roughnessMap,$(E.roughnessMap,F.roughnessMapTransform);if(E.envMap)F.envMapIntensity.value=E.envMapIntensity}function O(F,E,_){if(F.ior.value=E.ior,E.diffuseRoughness>0){if(F.diffuseRoughness.value=E.diffuseRoughness,E.diffuseRoughnessMap)F.diffuseRoughnessMap.value=E.diffuseRoughnessMap,$(E.diffuseRoughnessMap,F.diffuseRoughnessMapTransform)}if(E.sheen>0){if(F.sheenColor.value.copy(E.sheenColor).multiplyScalar(E.sheen),F.sheenRoughness.value=E.sheenRoughness,E.sheenColorMap)F.sheenColorMap.value=E.sheenColorMap,$(E.sheenColorMap,F.sheenColorMapTransform);if(E.sheenRoughnessMap)F.sheenRoughnessMap.value=E.sheenRoughnessMap,$(E.sheenRoughnessMap,F.sheenRoughnessMapTransform)}if(E.clearcoat>0){if(F.clearcoat.value=E.clearcoat,F.clearcoatRoughness.value=E.clearcoatRoughness,E.clearcoatMap)F.clearcoatMap.value=E.clearcoatMap,$(E.clearcoatMap,F.clearcoatMapTransform);if(E.clearcoatRoughnessMap)F.clearcoatRoughnessMap.value=E.clearcoatRoughnessMap,$(E.clearcoatRoughnessMap,F.clearcoatRoughnessMapTransform);if(E.clearcoatNormalMap){if(F.clearcoatNormalMap.value=E.clearcoatNormalMap,$(E.clearcoatNormalMap,F.clearcoatNormalMapTransform),F.clearcoatNormalScale.value.copy(E.clearcoatNormalScale),E.side===P9)F.clearcoatNormalScale.value.negate()}}if(E.dispersion>0)F.dispersion.value=E.dispersion;if(E.retroreflectivity>0)F.retroreflectivity.value=E.retroreflectivity;if(E.iridescence>0){if(F.iridescence.value=E.iridescence,F.iridescenceIOR.value=E.iridescenceIOR,F.iridescenceThicknessMinimum.value=E.iridescenceThicknessMinimum,F.iridescenceThicknessMaximum.value=E.iridescenceThicknessMaximum,E.iridescenceMap)F.iridescenceMap.value=E.iridescenceMap,$(E.iridescenceMap,F.iridescenceMapTransform);if(E.iridescenceThicknessMap)F.iridescenceThicknessMap.value=E.iridescenceThicknessMap,$(E.iridescenceThicknessMap,F.iridescenceThicknessMapTransform)}if(E.transmission>0){if(F.transmission.value=E.transmission,F.transmissionSamplerMap.value=_.texture,F.transmissionSamplerSize.value.set(_.width,_.height),E.transmissionMap)F.transmissionMap.value=E.transmissionMap,$(E.transmissionMap,F.transmissionMapTransform);if(F.thickness.value=E.thickness,E.thicknessMap)F.thicknessMap.value=E.thicknessMap,$(E.thicknessMap,F.thicknessMapTransform);F.attenuationDistance.value=E.attenuationDistance,F.attenuationColor.value.copy(E.attenuationColor)}if(E.anisotropy>0){if(F.anisotropyVector.value.set(E.anisotropy*Math.cos(E.anisotropyRotation),E.anisotropy*Math.sin(E.anisotropyRotation)),E.anisotropyMap)F.anisotropyMap.value=E.anisotropyMap,$(E.anisotropyMap,F.anisotropyMapTransform)}if(F.specularIntensity.value=E.specularIntensity,F.specularColor.value.copy(E.specularColor),E.specularColorMap)F.specularColorMap.value=E.specularColorMap,$(E.specularColorMap,F.specularColorMapTransform);if(E.specularIntensityMap)F.specularIntensityMap.value=E.specularIntensityMap,$(E.specularIntensityMap,F.specularIntensityMapTransform)}function V(F,E){if(E.matcap)F.matcap.value=E.matcap}function A(F,E){let _=Q.get(E).light;F.referencePosition.value.setFromMatrixPosition(_.matrixWorld),F.nearDistance.value=_.shadow.camera.near,F.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:Z,refreshMaterialUniforms:K}}function cN(J,Q,$,Z){let K={},W={};function Y(_,k){let I=k.program;Z.uniformBlockBinding(_,I,K[_.id])}function H(_,k){let I=K[_.id];if(I===void 0)V(_),I=U(_),K[_.id]=I,_.addEventListener("dispose",F);let P=k.program;Z.updateUBOMapping(_,P);let w=Q.render.frame;if(W[_.id]!==w)X(_),W[_.id]=w}function U(_){let k=J.createBuffer(),I=_.__size,P=_.usage;return J.bindBuffer(J.UNIFORM_BUFFER,k),J.bufferData(J.UNIFORM_BUFFER,I,P),J.bindBuffer(J.UNIFORM_BUFFER,null),k}function X(_){let k=K[_.id],I=_.uniforms,P=_.__cache;J.bindBuffer(J.UNIFORM_BUFFER,k);for(let w=0,R=I.length;w<R;w++){let D=I[w];if(Array.isArray(D))for(let j=0,l=D.length;j<l;j++)q(D[j],w,j,P);else q(D,w,0,P)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function q(_,k,I,P){if(N(_,k,I,P)===!0){let{__offset:w,value:R}=_;if(Array.isArray(R)){let D=0;for(let j=0;j<R.length;j++){let l=R[j],v=A(l,!0);G(l,_.__data,D),D+=v.storage/Float32Array.BYTES_PER_ELEMENT}}else G(R,_.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,w,_.__data)}}function G(_,k,I){if(typeof _==="number"||typeof _==="boolean")k[I]=_;else if(_.isMatrix3)k[I]=_.elements[0],k[I+1]=_.elements[1],k[I+2]=_.elements[2],k[I+3]=0,k[I+4]=_.elements[3],k[I+5]=_.elements[4],k[I+6]=_.elements[5],k[I+7]=0,k[I+8]=_.elements[6],k[I+9]=_.elements[7],k[I+10]=_.elements[8],k[I+11]=0;else if(ArrayBuffer.isView(_))k.set(_.subarray(0,k.length-I),I);else _.toArray(k,I)}function N(_,k,I,P){let w=_.value,R=k+"_"+I;if(Array.isArray(w)){if(P[R]===void 0)P[R]=[];let D=P[R],j=!1;for(let l=0;l<w.length;l++)if(O(w[l],D,l)===!0)j=!0;return j}return O(w,P,R)}function O(_,k,I){if(k[I]===void 0){if(typeof _==="number"||typeof _==="boolean")k[I]=_;else if(ArrayBuffer.isView(_))k[I]=_.slice();else k[I]=_.clone();return!0}else{let P=k[I];if(typeof _==="number"||typeof _==="boolean"){if(P!==_)return k[I]=_,!0}else if(ArrayBuffer.isView(_))return!0;else if(P.equals(_)===!1)return P.copy(_),!0}return!1}function V(_){let k=_.uniforms,I=0,P=16;for(let R=0,D=k.length;R<D;R++){let j=Array.isArray(k[R])?k[R]:[k[R]];for(let l=0,v=j.length;l<v;l++){let u=j[l],t=Array.isArray(u.value)?u.value:[u.value],T=Array.isArray(k[R])||Array.isArray(u.value),a=I;for(let m=0,VJ=t.length;m<VJ;m++){let o=t[m],ZJ=A(o,T),FJ=I%P,SJ=FJ%ZJ.boundary,QJ=FJ+SJ;if(I+=SJ,QJ!==0&&P-QJ<ZJ.storage)I+=P-QJ;if(m===0)a=I;I+=ZJ.storage}let $J=u.type==="int"?Int32Array:u.type==="uint"?Uint32Array:Float32Array;u.__data=new $J((I-a)/Float32Array.BYTES_PER_ELEMENT),u.__offset=a}}let w=I%P;if(w>0)I+=P-w;return _.__size=I,_.__cache={},this}function A(_,k){let I={boundary:0,storage:0};if(typeof _==="number"||typeof _==="boolean")I.boundary=4,I.storage=4;else if(_.isVector2)I.boundary=8,I.storage=8;else if(_.isVector3||_.isColor)I.boundary=16,I.storage=12;else if(_.isVector4)I.boundary=16,I.storage=16;else if(_.isMatrix3)I.boundary=16,I.storage=48;else if(_.isMatrix4)I.boundary=16,I.storage=64;else if(_.isTexture)sJ("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(_))I.boundary=16,I.storage=_.byteLength;else sJ("WebGLRenderer: Unsupported uniform value type.",_);if(k===!0)I.boundary=16,I.storage=Math.ceil(I.storage/16)*16;return I}function F(_){let k=_.target;k.removeEventListener("dispose",F),J.deleteBuffer(K[k.id]),delete K[k.id],delete W[k.id]}function E(){for(let _ in K)J.deleteBuffer(K[_]);K={},W={}}return{bind:Y,update:H,dispose:E}}var nN=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),K8=null;function sN(){if(K8===null)K8=new tZ(nN,16,16,a8,Z8),K8.name="DFG_LUT",K8.minFilter=m9,K8.magFilter=m9,K8.wrapS=MQ,K8.wrapT=MQ,K8.generateMipmaps=!1,K8.needsUpdate=!0;return K8}class DK{constructor(J={}){let{canvas:Q=lY(),context:$=null,depth:Z=!0,stencil:K=!1,alpha:W=!1,antialias:Y=!1,premultipliedAlpha:H=!0,preserveDrawingBuffer:U=!1,powerPreference:X="default",failIfMajorPerformanceCaveat:q=!1,reversedDepthBuffer:G=!1,outputBufferType:N=o9}=J;this.isWebGLRenderer=!0;let O;if($!==null){if(typeof WebGLRenderingContext!=="undefined"&&$ instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");O=$.getContextAttributes().alpha}else O=W;let V=N,A=new Set([UZ,HZ,XZ]),F=new Set([o9,f8,U7,o8,WZ,YZ]),E=new Uint32Array(4),_=new Int32Array(4),k={textures:[],min:[],max:[],resolution:[]},I=null,P=null,w=[],R=[],D=null;this.domElement=Q,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$8,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,l=!1,v=null,u=null,t=null,T=null;this._outputColorSpace=t8;let a=0,$J=0,m=null,VJ=-1,o=null,ZJ=new x0,FJ=new x0,SJ=null,QJ=new rJ(0),GJ=0,vJ=Q.width,uJ=Q.height,gJ=1,jJ=null,V0=null,tJ=new x0(0,0,vJ,uJ),eJ=new x0(0,0,vJ,uJ),k0=!1,q0=new s8,S0=new yQ,u0=!1,Z9=!1,k9=new j0,v0=new x,g0=new x0,R9={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},X9=!1;function V9(){return m===null?gJ:1}let b=$;function z9(M,h){return Q.getContext(M,h)}let E0,o0,_J,A0,lJ,cJ,y0,C,L,g,HJ,KJ,OJ,LJ,s,r,YJ,f,e,i,S,WJ,EJ;try{let M={alpha:!0,depth:Z,stencil:K,antialias:Y,premultipliedAlpha:H,preserveDrawingBuffer:U,powerPreference:X,failIfMajorPerformanceCaveat:q};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${iW}`);if(Q.addEventListener("webglcontextlost",BJ,!1),Q.addEventListener("webglcontextrestored",yJ,!1),Q.addEventListener("webglcontextcreationerror",UJ,!1),b===null){if(b=z9("webgl2",M),b===null)if(z9("webgl2"))throw new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw new Error("THREE.WebGLRenderer: Error creating WebGL context.")}CJ()}catch(M){throw Q.removeEventListener("webglcontextlost",BJ,!1),Q.removeEventListener("webglcontextrestored",yJ,!1),Q.removeEventListener("webglcontextcreationerror",UJ,!1),iJ("WebGLRenderer: "+M.message),M}function CJ(){if(E0=new KG(b),E0.init(),S=new pN(b,E0),o0=new sq(b,E0,J,S),_J=new bN(b,E0),o0.reversedDepthBuffer&&G)_J.buffers.depth.setReversed(!0);u=b.createFramebuffer(),t=b.createFramebuffer(),T=b.createFramebuffer(),A0=new XG(b),lJ=new _N,cJ=new gN(b,E0,_J,lJ,o0,S,A0),y0=new ZG(j),C=new U5(b),WJ=new cq(b,C),L=new WG(b,C,A0,WJ),g=new UG(b,L,C,WJ,A0),f=new HG(b,o0,cJ),s=new iq(lJ),HJ=new IN(j,y0,E0,o0,WJ,s),KJ=new dN(j,lJ),OJ=new zN,LJ=new wN(E0),YJ=new dq(j,y0,_J,g,O,H),r=new xN(j,g,o0),EJ=new cN(b,A0,o0,_J),e=new nq(b,E0,A0),i=new YG(b,E0,A0),A0.programs=HJ.programs,j.capabilities=o0,j.extensions=E0,j.properties=lJ,j.renderLists=OJ,j.shadowMap=r,j.state=_J,j.info=A0}if(V!==o9)D=new GG(V,Q.width,Q.height,Y,Z,K);let PJ=new uX(j,b);this.xr=PJ,this.getContext=function(){return b},this.getContextAttributes=function(){return b.getContextAttributes()},this.forceContextLoss=function(){let M=E0.get("WEBGL_lose_context");if(M)M.loseContext()},this.forceContextRestore=function(){let M=E0.get("WEBGL_lose_context");if(M)M.restoreContext()},this.getPixelRatio=function(){return gJ},this.setPixelRatio=function(M){if(M===void 0)return;gJ=M,this.setSize(vJ,uJ,!1)},this.getSize=function(M){return M.set(vJ,uJ)},this.setSize=function(M,h,c=!0){if(PJ.isPresenting){sJ("WebGLRenderer: Can't change size while VR device is presenting.");return}if(vJ=M,uJ=h,Q.width=Math.floor(M*gJ),Q.height=Math.floor(h*gJ),c===!0)Q.style.width=M+"px",Q.style.height=h+"px";if(D!==null)D.setSize(Q.width,Q.height);this.setViewport(0,0,M,h)},this.getDrawingBufferSize=function(M){return M.set(vJ*gJ,uJ*gJ).floor()},this.setDrawingBufferSize=function(M,h,c){vJ=M,uJ=h,gJ=c,Q.width=Math.floor(M*c),Q.height=Math.floor(h*c),this.setViewport(0,0,M,h)},this.setEffects=function(M){if(V===o9){iJ("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let h=0;h<M.length;h++)if(M[h].isOutputPass===!0){sJ("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(ZJ)},this.getViewport=function(M){return M.copy(tJ)},this.setViewport=function(M,h,c,y){if(M.isVector4)tJ.set(M.x,M.y,M.z,M.w);else tJ.set(M,h,c,y);_J.viewport(ZJ.copy(tJ).multiplyScalar(V9()).round())},this.getScissor=function(M){return M.copy(eJ)},this.setScissor=function(M,h,c,y){if(M.isVector4)eJ.set(M.x,M.y,M.z,M.w);else eJ.set(M,h,c,y);_J.scissor(FJ.copy(eJ).multiplyScalar(V9()).round())},this.getScissorTest=function(){return k0},this.setScissorTest=function(M){_J.setScissorTest(k0=M)},this.setOpaqueSort=function(M){jJ=M},this.setTransparentSort=function(M){V0=M},this.getClearColor=function(M){return M.copy(YJ.getClearColor())},this.setClearColor=function(){YJ.setClearColor(...arguments)},this.getClearAlpha=function(){return YJ.getClearAlpha()},this.setClearAlpha=function(){YJ.setClearAlpha(...arguments)},this.clear=function(M=!0,h=!0,c=!0){let y=0;if(M){let p=!1;if(m!==null){let DJ=m.texture.format;p=A.has(DJ)}if(p){let DJ=m.texture.type,TJ=F.has(DJ),MJ=YJ.getClearColor(),kJ=YJ.getClearAlpha(),xJ=MJ.r,oJ=MJ.g,K0=MJ.b;if(TJ)E[0]=xJ,E[1]=oJ,E[2]=K0,E[3]=kJ,b.clearBufferuiv(b.COLOR,0,E);else _[0]=xJ,_[1]=oJ,_[2]=K0,_[3]=kJ,b.clearBufferiv(b.COLOR,0,_)}else y|=b.COLOR_BUFFER_BIT}if(h)y|=b.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(c)y|=b.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(y!==0)b.clear(y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),v=M},this.dispose=function(){Q.removeEventListener("webglcontextlost",BJ,!1),Q.removeEventListener("webglcontextrestored",yJ,!1),Q.removeEventListener("webglcontextcreationerror",UJ,!1),YJ.dispose(),OJ.dispose(),LJ.dispose(),cJ.dispose(),lJ.dispose(),y0.dispose(),g.dispose(),L.dispose(),WJ.dispose(),EJ.dispose(),HJ.dispose(),PJ.dispose(),PJ.removeEventListener("sessionstart",j7),PJ.removeEventListener("sessionend",w7),X8.stop()};function BJ(M){M.preventDefault(),Q7("WebGLRenderer: Context Lost."),l=!0}function yJ(){Q7("WebGLRenderer: Context Restored."),l=!1;let M=A0.autoReset,h=r.enabled,c=r.autoUpdate,y=r.needsUpdate,p=r.type;CJ(),A0.autoReset=M,r.enabled=h,r.autoUpdate=c,r.needsUpdate=y,r.type=p}function UJ(M){iJ("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function AJ(M){let h=M.target;h.removeEventListener("dispose",AJ),L0(h)}function L0(M){F0(M),lJ.remove(M)}function F0(M){let h=lJ.get(M).programs;if(h!==void 0){if(h.forEach(function(c){HJ.releaseProgram(c)}),M.isShaderMaterial)HJ.releaseShaderCache(M)}}this.renderBufferDirect=function(M,h,c,y,p,DJ){if(h===null)h=R9;let TJ=p.isMesh&&p.matrixWorld.determinantAffine()<0,MJ=V$(M,h,c,y,p);_J.setMaterial(y,TJ);let kJ=c.index,xJ=1;if(y.wireframe===!0){if(kJ=L.getWireframeAttribute(c),kJ===void 0)return;xJ=2}let oJ=c.drawRange,K0=c.attributes.position,wJ=oJ.start*xJ,W0=(oJ.start+oJ.count)*xJ;if(DJ!==null)wJ=Math.max(wJ,DJ.start*xJ),W0=Math.min(W0,(DJ.start+DJ.count)*xJ);if(kJ!==null)wJ=Math.max(wJ,0),W0=Math.min(W0,kJ.count);else if(K0!==void 0&&K0!==null)wJ=Math.max(wJ,0),W0=Math.min(W0,K0.count);let h0=W0-wJ;if(h0<0||h0===1/0)return;WJ.setup(p,y,MJ,c,kJ);let O0,M0=e;if(kJ!==null)O0=C.get(kJ),M0=i,M0.setIndex(O0);if(p.isMesh)if(y.wireframe===!0)_J.setLineWidth(y.wireframeLinewidth*V9()),M0.setMode(b.LINES);else M0.setMode(b.TRIANGLES);else if(p.isLine){let I0=y.linewidth;if(I0===void 0)I0=1;if(_J.setLineWidth(I0*V9()),p.isLineSegments)M0.setMode(b.LINES);else if(p.isLineLoop)M0.setMode(b.LINE_LOOP);else M0.setMode(b.LINE_STRIP)}else if(p.isPoints)M0.setMode(b.POINTS);else if(p.isSprite)M0.setMode(b.TRIANGLES);if(p.isBatchedMesh)if(!E0.get("WEBGL_multi_draw")){let{_multiDrawStarts:I0,_multiDrawCounts:fJ,_multiDrawCount:W9}=p,nJ=kJ?C.get(kJ).bytesPerElement:1,Q9=lJ.get(y).currentProgram.getUniforms();for(let l0=0;l0<W9;l0++)Q9.setValue(b,"_gl_DrawID",l0),M0.render(I0[l0]/nJ,fJ[l0])}else M0.renderMultiDraw(p._multiDrawStarts,p._multiDrawCounts,p._multiDrawCount);else if(p.isInstancedMesh)M0.renderInstances(wJ,h0,p.count);else if(c.isInstancedBufferGeometry){let I0=c._maxInstanceCount!==void 0?c._maxInstanceCount:1/0,fJ=Math.min(c.instanceCount,I0);M0.renderInstances(wJ,h0,fJ)}else M0.render(wJ,h0)};function K9(M,h,c,y){if(v!==null&&M.isNodeMaterial)v.setObject(y,M);if(u0===!0)s.setState(M,c,!1);if(M.transparent===!0&&M.side===G9&&M.forceSinglePass===!1)M.side=P9,M.needsUpdate=!0,g8(M,h,y),M.side=f6,M.needsUpdate=!0,g8(M,h,y),M.side=G9;else g8(M,h,y)}this.compile=function(M,h,c=null){if(c===null)c=M;if(v!==null)v.renderStart(M,h,c);if(P=LJ.get(c),P.init(h),R.push(P),c.traverseVisible(function(p){if(p.isLight&&p.layers.test(h.layers)){if(P.pushLight(p),p.castShadow)P.pushShadow(p)}}),M!==c)M.traverseVisible(function(p){if(p.isLight&&p.layers.test(h.layers)){if(P.pushLight(p),p.castShadow)P.pushShadow(p)}});if(P.setupLights(),v!==null)v.updateLights(P.state.lightsArray);if(Z9=this.localClippingEnabled,u0=s.init(this.clippingPlanes,Z9),u0===!0)s.setGlobalState(this.clippingPlanes,h);if(v!==null)r.render(P.state.shadowsArray,c,h);let y=new Set;if(M.traverse(function(p){if(!(p.isMesh||p.isPoints||p.isLine||p.isSprite))return;let DJ=p.material;if(DJ)if(Array.isArray(DJ))for(let TJ=0;TJ<DJ.length;TJ++){let MJ=DJ[TJ];K9(MJ,c,h,p),y.add(MJ)}else K9(DJ,c,h,p),y.add(DJ)}),P=R.pop(),v!==null)v.renderEnd();return y},this.compileAsync=function(M,h,c=null){let y=this.compile(M,h,c);return new Promise((p)=>{function DJ(){if(y.forEach(function(TJ){let kJ=lJ.get(TJ).currentProgram;if(kJ===void 0||kJ.isReady())y.delete(TJ)}),y.size===0){p(M);return}setTimeout(DJ,10)}if(E0.get("KHR_parallel_shader_compile")!==null)DJ();else setTimeout(DJ,10)})};let q6=null;function O$(M){if(q6)q6(M)}function j7(){X8.stop()}function w7(){X8.start()}let X8=new zX;if(X8.setAnimationLoop(O$),typeof self!=="undefined")X8.setContext(self);this.setAnimationLoop=function(M){q6=M,PJ.setAnimationLoop(M),M===null?X8.stop():X8.start()},PJ.addEventListener("sessionstart",j7),PJ.addEventListener("sessionend",w7),this.render=function(M,h){if(h!==void 0&&h.isCamera!==!0){iJ("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(l===!0)return;if(v!==null)v.renderStart(M,h);let c=PJ.enabled===!0&&PJ.isPresenting===!0,y=D!==null&&(m===null||c)&&D.begin(j,m);if(M.matrixWorldAutoUpdate===!0)M.updateMatrixWorld();if(h.parent===null&&h.matrixWorldAutoUpdate===!0)h.updateMatrixWorld();if(PJ.enabled===!0&&PJ.isPresenting===!0&&(D===null||D.isCompositing()===!1)){if(PJ.cameraAutoUpdate===!0)PJ.updateCamera(h);h=PJ.getCamera()}if(M.isScene===!0)M.onBeforeRender(j,M,h,m);if(P=LJ.get(M,R.length),P.init(h),P.state.textureUnits=cJ.getTextureUnits(),R.push(P),k9.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse),h.isArrayCamera)S0.setFromArrayCamera(h);else q0.setFromProjectionMatrix(k9,sZ,h.reversedDepth);if(Z9=this.localClippingEnabled,u0=s.init(this.clippingPlanes,Z9),I=OJ.get(M,w.length),I.init(),w.push(I),this.info.render.frame++,PJ.enabled===!0&&PJ.isPresenting===!0){let TJ=j.xr.getDepthSensingMesh();if(TJ!==null)d6(TJ,h,-1/0,j.sortObjects)}if(d6(M,h,0,j.sortObjects),I.finish(),v!==null)v.updateLights(P.state.lightsArray);if(j.sortObjects===!0)I.sort(jJ,V0);if(X9=PJ.enabled===!1||PJ.isPresenting===!1||PJ.hasDepthSensing()===!1,X9)YJ.addToRenderList(I,M);if(this.info.autoReset===!0)this.info.reset();if(u0===!0)s.beginShadows();let p=P.state.shadowsArray;if(r.render(p,M,h),u0===!0)s.endShadows();if((y&&D.hasRenderPass())===!1){let{opaque:TJ,transmissive:MJ}=I;if(P.setupLights(),h.isArrayCamera){let kJ=h.cameras;if(MJ.length>0)for(let xJ=0,oJ=kJ.length;xJ<oJ;xJ++){let K0=kJ[xJ];v7(TJ,MJ,M,K0)}if(X9)YJ.render(M);for(let xJ=0,oJ=kJ.length;xJ<oJ;xJ++){let K0=kJ[xJ];f7(I,M,K0,K0.viewport)}}else{if(MJ.length>0)v7(TJ,MJ,M,h);if(X9)YJ.render(M);f7(I,M,h)}}if(m!==null&&$J===0)cJ.updateMultisampleRenderTarget(m),cJ.updateRenderTargetMipmap(m);if(y)D.end(j);if(M.isScene===!0)M.onAfterRender(j,M,h);if(WJ.resetDefaultState(),VJ=-1,o=null,R.pop(),R.length>0){if(P=R[R.length-1],cJ.setTextureUnits(P.state.textureUnits),u0===!0)s.setGlobalState(j.clippingPlanes,P.state.camera)}else P=null;if(w.pop(),w.length>0)I=w[w.length-1];else I=null;if(v!==null)v.renderEnd()};function d6(M,h,c,y){if(M.visible===!1)return;if(M.layers.test(h.layers)){if(M.isGroup)c=M.renderOrder;else if(M.isLOD){if(M.autoUpdate===!0)M.update(h)}else if(M.isLight){if(P.pushLight(M),M.castShadow)P.pushShadow(M)}else if(M.isSprite){let TJ=h.isArrayCamera?S0:q0;if(!M.frustumCulled||M.intersectsFrustum(TJ)){if(y)g0.setFromMatrixPosition(M.matrixWorld).applyMatrix4(k9);let MJ=g.update(M),kJ=M.material;if(kJ.visible)I.push(M,MJ,kJ,c,g0.z,null,h)}}else if(M.isMesh||M.isLine||M.isPoints){let TJ=h.isArrayCamera?S0:q0;if(!M.frustumCulled||M.intersectsFrustum(TJ)){let MJ=g.update(M),kJ=M.material;if(y){if(M.boundingSphere!==void 0){if(M.boundingSphere===null)M.computeBoundingSphere();g0.copy(M.boundingSphere.center)}else{if(MJ.boundingSphere===null)MJ.computeBoundingSphere();g0.copy(MJ.boundingSphere.center)}g0.applyMatrix4(M.matrixWorld).applyMatrix4(k9)}if(Array.isArray(kJ)){let xJ=MJ.groups;for(let oJ=0,K0=xJ.length;oJ<K0;oJ++){let wJ=xJ[oJ],W0=kJ[wJ.materialIndex];if(W0&&W0.visible)I.push(M,MJ,W0,c,g0.z,wJ,h)}}else if(kJ.visible)I.push(M,MJ,kJ,c,g0.z,null,h)}}}let DJ=M.children;for(let TJ=0,MJ=DJ.length;TJ<MJ;TJ++)d6(DJ[TJ],h,c,y)}function f7(M,h,c,y){let{opaque:p,transmissive:DJ,transparent:TJ}=M;if(P.setupLightsView(c),u0===!0)s.setGlobalState(j.clippingPlanes,c);if(y)_J.viewport(ZJ.copy(y));if(p.length>0)b8(p,h,c);if(DJ.length>0)b8(DJ,h,c);if(TJ.length>0)b8(TJ,h,c);_J.buffers.depth.setTest(!0),_J.buffers.depth.setMask(!0),_J.buffers.color.setMask(!0),_J.setPolygonOffset(!1)}function v7(M,h,c,y){if((c.isScene===!0?c.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[y.id]===void 0){let wJ=E0.has("EXT_color_buffer_half_float")||E0.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[y.id]=new u9(1,1,{generateMipmaps:!0,type:wJ?Z8:o9,minFilter:w8,samples:Math.max(4,o0.samples),stencilBuffer:K,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:H0.workingColorSpace})}let DJ=P.state.transmissionRenderTarget[y.id],TJ=y.viewport||ZJ;DJ.setSize(TJ.z*j.transmissionResolutionScale,TJ.w*j.transmissionResolutionScale);let MJ=j.getRenderTarget(),kJ=j.getActiveCubeFace(),xJ=j.getActiveMipmapLevel();if(j.setRenderTarget(DJ),j.getClearColor(QJ),GJ=j.getClearAlpha(),GJ<1)j.setClearColor(16777215,0.5);if(j.clear(),X9)YJ.render(c);let oJ=j.toneMapping;j.toneMapping=$8;let K0=y.viewport;if(y.viewport!==void 0)y.viewport=void 0;if(P.setupLightsView(y),u0===!0)s.setGlobalState(j.clippingPlanes,y);if(b8(M,c,y),cJ.updateMultisampleRenderTarget(DJ),cJ.updateRenderTargetMipmap(DJ),E0.has("WEBGL_multisampled_render_to_texture")===!1){let wJ=!1;for(let W0=0,h0=h.length;W0<h0;W0++){let O0=h[W0],{object:M0,geometry:I0,material:fJ,group:W9}=O0;if(fJ.side===G9&&M0.layers.test(y.layers)){let nJ=fJ.side;fJ.side=P9,fJ.needsUpdate=!0,d9(M0,c,y,I0,fJ,W9),fJ.side=nJ,fJ.needsUpdate=!0,wJ=!0}}if(wJ===!0)cJ.updateMultisampleRenderTarget(DJ),cJ.updateRenderTargetMipmap(DJ)}if(j.setRenderTarget(MJ,kJ,xJ),j.setClearColor(QJ,GJ),K0!==void 0)y.viewport=K0;j.toneMapping=oJ}function b8(M,h,c){let y=h.isScene===!0?h.overrideMaterial:null;for(let p=0,DJ=M.length;p<DJ;p++){let TJ=M[p],{object:MJ,geometry:kJ,group:xJ}=TJ,oJ=TJ.material;if(oJ.allowOverride===!0&&y!==null)oJ=y;if(MJ.layers.test(c.layers))d9(MJ,h,c,kJ,oJ,xJ)}}function d9(M,h,c,y,p,DJ){if(v!==null&&p.isNodeMaterial)v.setObject(M,p);if(M.onBeforeRender(j,h,c,y,p,DJ),M.modelViewMatrix.multiplyMatrices(c.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),p.onBeforeRender(j,h,c,y,M,DJ),p.transparent===!0&&p.side===G9&&p.forceSinglePass===!1)p.side=P9,p.needsUpdate=!0,j.renderBufferDirect(c,h,y,p,M,DJ),p.side=f6,p.needsUpdate=!0,j.renderBufferDirect(c,h,y,p,M,DJ),p.side=G9;else j.renderBufferDirect(c,h,y,p,M,DJ);M.onAfterRender(j,h,c,y,p,DJ)}function y7(M){let h=0;for(let c of M)if(c.texture!==null)h++;return h}function g8(M,h,c){if(h.isScene!==!0)h=R9;let y=lJ.get(M),p=P.state.lights,DJ=P.state.shadowsArray,TJ=p.state.version,MJ=HJ.getParameters(M,p.state,DJ,h,c,P.state.lightProbeGridArray),kJ=HJ.getProgramCacheKey(MJ),xJ=y.programs;y.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?h.environment:null,y.fog=h.fog;let oJ=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;if(y.envMap=y0.get(M.envMap||y.environment,oJ),y.envMapRotation=y.environment!==null&&M.envMap===null?h.environmentRotation:M.envMapRotation,xJ===void 0)M.addEventListener("dispose",AJ),xJ=new Map,y.programs=xJ,y.programVariants=new Map;let K0=xJ.get(kJ);if(K0!==void 0){if(y.currentProgram===K0&&y.lightsStateVersion===TJ)return h7(M,MJ),K0}else{if(MJ.uniforms=HJ.getUniforms(M),v!==null&&M.isNodeMaterial)v.build(M,c,MJ);M.onBeforeCompile(MJ,j),K0=HJ.acquireProgram(MJ,kJ),xJ.set(kJ,K0),y.uniforms=MJ.uniforms}let wJ=y.uniforms;if(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)wJ.clippingPlanes=s.uniform;if(h7(M,MJ),y.needsLights=x7(M),y.lightsStateVersion=TJ,y.needsLights)wJ.ambientLightColor.value=p.state.ambient,wJ.lightProbe.value=p.state.probe,wJ.sunLights.value=p.state.sun,wJ.sunLightShadows.value=p.state.sunShadow,wJ.directionalLights.value=p.state.directional,wJ.directionalLightShadows.value=p.state.directionalShadow,wJ.spotLights.value=p.state.spot,wJ.spotLightShadows.value=p.state.spotShadow,wJ.rectAreaLights.value=p.state.rectArea,wJ.ltc_1.value=p.state.rectAreaLTC1,wJ.ltc_2.value=p.state.rectAreaLTC2,wJ.pointLights.value=p.state.point,wJ.pointLightShadows.value=p.state.pointShadow,wJ.hemisphereLights.value=p.state.hemi,wJ.sunShadowMatrix.value=p.state.sunShadowMatrix,wJ.sunShadowCascade.value=p.state.sunShadowCascade,wJ.directionalShadowMatrix.value=p.state.directionalShadowMatrix,wJ.spotLightMatrix.value=p.state.spotLightMatrix,wJ.spotLightMap.value=p.state.spotLightMap,wJ.pointShadowMatrix.value=p.state.pointShadowMatrix;return y.numLightProbeGrids=y7(P.state.lightProbeGridArray),y.currentProgram=K0,y.uniformsList=null,K0}function R$(M,h,c,y,p){let DJ=lJ.get(M),TJ=DJ.currentProgram.id+","+y+","+p,MJ=DJ.programVariants.get(TJ);if(MJ===void 0)MJ=g8(M,h,c),DJ.programVariants.set(TJ,MJ);else DJ.currentProgram=MJ,DJ.uniformsList=null,DJ.outputColorSpace=y,DJ.toneMapping=p;return MJ}function c9(M){if(M.uniformsList===null){let h=M.currentProgram.getUniforms();M.uniformsList=D7.seqWithValue(h.seq,M.uniforms)}return M.uniformsList}function h7(M,h){let c=lJ.get(M);c.outputColorSpace=h.outputColorSpace,c.batching=h.batching,c.batchingColor=h.batchingColor,c.instancing=h.instancing,c.instancingColor=h.instancingColor,c.instancingMorph=h.instancingMorph,c.skinning=h.skinning,c.morphTargets=h.morphTargets,c.morphNormals=h.morphNormals,c.morphColors=h.morphColors,c.morphTargetsCount=h.morphTargetsCount,c.numClippingPlanes=h.numClippingPlanes,c.numIntersection=h.numClipIntersection,c.vertexAlphas=h.vertexAlphas,c.vertexTangents=h.vertexTangents,c.toneMapping=h.toneMapping}function V$(M,h,c,y,p){if(h.isScene!==!0)h=R9;cJ.resetTextureUnits();let DJ=h.fog,TJ=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?h.environment:null,MJ=m===null?j.outputColorSpace:m.isXRRenderTarget===!0?m.texture.colorSpace:H0.workingColorSpace,kJ=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,xJ=y0.get(y.envMap||TJ,kJ),oJ=y.vertexColors===!0&&!!c.attributes.color&&c.attributes.color.itemSize===4,K0=!!c.attributes.tangent&&(!!y.normalMap||y.anisotropy>0),wJ=!!c.morphAttributes.position,W0=!!c.morphAttributes.normal,h0=!!c.morphAttributes.color,O0=$8;if(y.toneMapped){if(m===null||m.isXRRenderTarget===!0)O0=j.toneMapping}let M0=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,I0=M0!==void 0?M0.length:0,fJ=lJ.get(y),W9=P.state.lights;if(u0===!0){if(Z9===!0||M!==o){let mJ=M===o&&y.id===VJ;s.setState(y,M,mJ)}}let nJ=!1,Q9=!1;if(y.version===fJ.__version){if(fJ.needsLights&&fJ.lightsStateVersion!==W9.state.version)nJ=!0;else if(p.isBatchedMesh&&fJ.batching===!1)nJ=!0;else if(!p.isBatchedMesh&&fJ.batching===!0)nJ=!0;else if(p.isBatchedMesh&&fJ.batchingColor===!0&&p._colorsTexture===null)nJ=!0;else if(p.isBatchedMesh&&fJ.batchingColor===!1&&p._colorsTexture!==null)nJ=!0;else if(p.isInstancedMesh&&fJ.instancing===!1)nJ=!0;else if(!p.isInstancedMesh&&fJ.instancing===!0)nJ=!0;else if(p.isSkinnedMesh&&fJ.skinning===!1)nJ=!0;else if(!p.isSkinnedMesh&&fJ.skinning===!0)nJ=!0;else if(p.isInstancedMesh&&fJ.instancingColor===!0&&p.instanceColor===null)nJ=!0;else if(p.isInstancedMesh&&fJ.instancingColor===!1&&p.instanceColor!==null)nJ=!0;else if(p.isInstancedMesh&&fJ.instancingMorph===!0&&p.morphTexture===null)nJ=!0;else if(p.isInstancedMesh&&fJ.instancingMorph===!1&&p.morphTexture!==null)nJ=!0;else if(fJ.envMap!==xJ)nJ=!0;else if(y.fog===!0&&fJ.fog!==DJ)nJ=!0;else if(fJ.numClippingPlanes!==void 0&&(fJ.numClippingPlanes!==s.numPlanes||fJ.numIntersection!==s.numIntersection))nJ=!0;else if(fJ.vertexAlphas!==oJ)nJ=!0;else if(fJ.vertexTangents!==K0)nJ=!0;else if(fJ.morphTargets!==wJ)nJ=!0;else if(fJ.morphNormals!==W0)nJ=!0;else if(fJ.morphColors!==h0)nJ=!0;else if(fJ.morphTargetsCount!==I0)nJ=!0;else if(fJ.numLightProbeGrids!==y7(P.state.lightProbeGridArray))nJ=!0;else if(fJ.outputColorSpace!==MJ||fJ.toneMapping!==O0)Q9=!0}else nJ=!0,fJ.__version=y.version;let l0=fJ.currentProgram;if(nJ===!0||Q9===!0){if(l0=Q9===!0?R$(y,h,p,MJ,O0):g8(y,h,p),v&&y.isNodeMaterial)v.onUpdateProgram(y,l0,fJ)}let a9=!1,b9=!1,H8=!1,X0=l0.getUniforms(),a0=fJ.uniforms;if(_J.useProgram(l0.program))a9=!0,b9=!0,H8=!0;if(y.id!==VJ)VJ=y.id,b9=!0;if(a9||o!==M){if(_J.buffers.depth.getReversed()&&M.reversedDepth!==!0)M._reversedDepth=!0,M.updateProjectionMatrix();X0.setValue(b,"projectionMatrix",M.projectionMatrix),X0.setValue(b,"viewMatrix",M.matrixWorldInverse);let D0=X0.map.cameraPosition;if(D0!==void 0)D0.setValue(b,v0.setFromMatrixPosition(M.matrixWorld));if(o0.logarithmicDepthBuffer)X0.setValue(b,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2));if(y.isMeshPhongMaterial||y.isMeshToonMaterial||y.isMeshLambertMaterial||y.isMeshBasicMaterial||y.isMeshStandardMaterial||y.isShaderMaterial)X0.setValue(b,"isOrthographic",M.isOrthographicCamera===!0);if(o!==M)o=M,b9=!0,H8=!0}if(fJ.needsLights){if(W9.state.sunShadowMap.length>0)X0.setValue(b,"sunShadowMap",W9.state.sunShadowMap,cJ);if(W9.state.directionalShadowMap.length>0)X0.setValue(b,"directionalShadowMap",W9.state.directionalShadowMap,cJ);if(W9.state.spotShadowMap.length>0)X0.setValue(b,"spotShadowMap",W9.state.spotShadowMap,cJ);if(W9.state.pointShadowMap.length>0)X0.setValue(b,"pointShadowMap",W9.state.pointShadowMap,cJ)}if(p.isSkinnedMesh){X0.setOptional(b,p,"bindMatrix"),X0.setOptional(b,p,"bindMatrixInverse");let mJ=p.skeleton;if(mJ){if(mJ.boneTexture===null)mJ.computeBoneTexture();X0.setValue(b,"boneTexture",mJ.boneTexture,cJ)}}if(p.isBatchedMesh){if(X0.setOptional(b,p,"batchingTexture"),X0.setValue(b,"batchingTexture",p._matricesTexture,cJ),X0.setOptional(b,p,"batchingIdTexture"),X0.setValue(b,"batchingIdTexture",p._indirectTexture,cJ),X0.setOptional(b,p,"batchingColorTexture"),p._colorsTexture!==null)X0.setValue(b,"batchingColorTexture",p._colorsTexture,cJ)}let L9=c.morphAttributes;if(L9.position!==void 0||L9.normal!==void 0||L9.color!==void 0)f.update(p,c,l0);if(b9||fJ.receiveShadow!==p.receiveShadow)fJ.receiveShadow=p.receiveShadow,X0.setValue(b,"receiveShadow",p.receiveShadow);if((y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial)&&y.envMap===null&&h.environment!==null)a0.envMapIntensity.value=h.environmentIntensity;if(a0.dfgLUT!==void 0)a0.dfgLUT.value=sN();if(b9){if(X0.setValue(b,"toneMappingExposure",j.toneMappingExposure),fJ.needsLights)p8(a0,H8);if(DJ&&y.fog===!0)KJ.refreshFogUniforms(a0,DJ);if(KJ.refreshMaterialUniforms(a0,y,gJ,uJ,P.state.transmissionRenderTarget[M.id]),fJ.needsLights&&fJ.numLightProbeGrids>0){let mJ=k,D0=0;for(let C9 of P.state.lightProbeGridArray){if(C9.texture===null)continue;mJ.textures[D0]=C9.texture,mJ.min[D0]=C9.boundingBox.min,mJ.max[D0]=C9.boundingBox.max,mJ.resolution[D0]=C9.resolution,D0++}for(let C9 in mJ)mJ[C9].length=D0;a0.probesSH.value=mJ.textures,a0.probesMin.value=mJ.min,a0.probesMax.value=mJ.max,a0.probesResolution.value=mJ.resolution}D7.upload(b,c9(fJ),a0,cJ)}if(y.isShaderMaterial&&y.uniformsNeedUpdate===!0)D7.upload(b,c9(fJ),a0,cJ),y.uniformsNeedUpdate=!1;if(y.isSpriteMaterial)X0.setValue(b,"center",p.center);if(X0.setValue(b,"modelViewMatrix",p.modelViewMatrix),X0.setValue(b,"normalMatrix",p.normalMatrix),X0.setValue(b,"modelMatrix",p.matrixWorld),y.uniformsGroups!==void 0){let mJ=y.uniformsGroups;for(let D0=0,C9=mJ.length;D0<C9;D0++){let b7=mJ[D0];EJ.update(b7,l0),EJ.bind(b7,l0)}}return l0}function p8(M,h){M.ambientLightColor.needsUpdate=h,M.lightProbe.needsUpdate=h,M.sunLights.needsUpdate=h,M.sunLightShadows.needsUpdate=h,M.directionalLights.needsUpdate=h,M.directionalLightShadows.needsUpdate=h,M.pointLights.needsUpdate=h,M.pointLightShadows.needsUpdate=h,M.spotLights.needsUpdate=h,M.spotLightShadows.needsUpdate=h,M.rectAreaLights.needsUpdate=h,M.hemisphereLights.needsUpdate=h}function x7(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return a},this.getActiveMipmapLevel=function(){return $J},this.getRenderTarget=function(){return m},this.setRenderTargetTextures=function(M,h,c){let y=lJ.get(M);if(y.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,y.__autoAllocateDepthBuffer===!1)y.__useRenderToTexture=!1;lJ.get(M.texture).__webglTexture=h,lJ.get(M.depthTexture).__webglTexture=y.__autoAllocateDepthBuffer?void 0:c,y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,h){let c=lJ.get(M);c.__webglFramebuffer=h,c.__useDefaultFramebuffer=h===void 0},this.setRenderTarget=function(M,h=0,c=0){m=M,a=h,$J=c;let y=null,p=!1,DJ=!1;if(M){let MJ=lJ.get(M);if(MJ.__useDefaultFramebuffer!==void 0){_J.bindFramebuffer(b.FRAMEBUFFER,MJ.__webglFramebuffer),ZJ.copy(M.viewport),FJ.copy(M.scissor),SJ=M.scissorTest,_J.viewport(ZJ),_J.scissor(FJ),_J.setScissorTest(SJ),VJ=-1;return}else if(MJ.__webglFramebuffer===void 0)cJ.setupRenderTarget(M);else if(MJ.__hasExternalTextures)cJ.rebindTextures(M,lJ.get(M.texture).__webglTexture,lJ.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let oJ=M.depthTexture;if(MJ.__boundDepthTexture!==oJ){if(oJ!==null&&lJ.has(oJ)&&(M.width!==oJ.image.width||M.height!==oJ.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");cJ.setupDepthRenderbuffer(M)}}let kJ=M.texture;if(kJ.isData3DTexture||kJ.isDataArrayTexture||kJ.isCompressedArrayTexture)DJ=!0;let xJ=lJ.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget){if(Array.isArray(xJ[h]))y=xJ[h][c];else y=xJ[h];p=!0}else if(M.samples>0&&cJ.useMultisampledRTT(M)===!1)y=lJ.get(M).__webglMultisampledFramebuffer;else if(Array.isArray(xJ))y=xJ[c];else y=xJ;ZJ.copy(M.viewport),FJ.copy(M.scissor),SJ=M.scissorTest}else ZJ.copy(tJ).multiplyScalar(gJ).floor(),FJ.copy(eJ).multiplyScalar(gJ).floor(),SJ=k0;if(c!==0)y=u;if(_J.bindFramebuffer(b.FRAMEBUFFER,y))_J.drawBuffers(M,y);if(_J.viewport(ZJ),_J.scissor(FJ),_J.setScissorTest(SJ),p){let MJ=lJ.get(M.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_CUBE_MAP_POSITIVE_X+h,MJ.__webglTexture,c)}else if(DJ){let MJ=h;for(let kJ=0;kJ<M.textures.length;kJ++){let xJ=lJ.get(M.textures[kJ]);b.framebufferTextureLayer(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0+kJ,xJ.__webglTexture,c,MJ)}}else if(M!==null&&c!==0){let MJ=lJ.get(M.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,MJ.__webglTexture,c)}VJ=-1};function G6(M){let h=lJ.get(M);if(h.__readFormat!==M.format||h.__readType!==M.type)h.__readFormat=M.format,h.__readType=M.type,h.__formatReadable=o0.textureFormatReadable(M.format),h.__typeReadable=o0.textureTypeReadable(M.type);return h}if(this.readRenderTargetPixels=function(M,h,c,y,p,DJ,TJ,MJ=0){if(!(M&&M.isWebGLRenderTarget)){iJ("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kJ=lJ.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&TJ!==void 0){if(kJ=kJ[TJ],Array.isArray(kJ))kJ=kJ[0]}if(kJ){_J.bindFramebuffer(b.FRAMEBUFFER,kJ);try{let xJ=M.textures[MJ],oJ=xJ.format,K0=xJ.type;if(M.textures.length>1)b.readBuffer(b.COLOR_ATTACHMENT0+MJ);let wJ=G6(xJ);if(wJ.__formatReadable===!1){iJ("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(wJ.__typeReadable===!1){iJ("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(h>=0&&h<=M.width-y&&(c>=0&&c<=M.height-p))b.readPixels(h,c,y,p,S.convert(oJ),S.convert(K0),DJ)}finally{let xJ=m!==null?lJ.get(m).__webglFramebuffer:null;_J.bindFramebuffer(b.FRAMEBUFFER,xJ)}}},this.readRenderTargetPixelsAsync=async function(M,h,c,y,p,DJ,TJ,MJ=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kJ=lJ.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&TJ!==void 0){if(kJ=kJ[TJ],Array.isArray(kJ))kJ=kJ[0]}if(kJ)if(h>=0&&h<=M.width-y&&(c>=0&&c<=M.height-p)){_J.bindFramebuffer(b.FRAMEBUFFER,kJ);let xJ=M.textures[MJ],oJ=xJ.format,K0=xJ.type;if(M.textures.length>1)b.readBuffer(b.COLOR_ATTACHMENT0+MJ);let wJ=G6(xJ);if(wJ.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(wJ.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let W0=b.createBuffer();b.bindBuffer(b.PIXEL_PACK_BUFFER,W0),b.bufferData(b.PIXEL_PACK_BUFFER,DJ.byteLength,b.STREAM_READ),b.readPixels(h,c,y,p,S.convert(oJ),S.convert(K0),0),b.bindBuffer(b.PIXEL_PACK_BUFFER,null);let h0=m!==null?lJ.get(m).__webglFramebuffer:null;_J.bindFramebuffer(b.FRAMEBUFFER,h0);let O0=b.fenceSync(b.SYNC_GPU_COMMANDS_COMPLETE,0);return b.flush(),await cY(b,O0,4),b.bindBuffer(b.PIXEL_PACK_BUFFER,W0),b.getBufferSubData(b.PIXEL_PACK_BUFFER,0,DJ),b.bindBuffer(b.PIXEL_PACK_BUFFER,null),b.deleteBuffer(W0),b.deleteSync(O0),DJ}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,h=null,c=0){let y=Math.pow(2,-c),p=Math.floor(M.image.width*y),DJ=Math.floor(M.image.height*y),TJ=h!==null?h.x:0,MJ=h!==null?h.y:0;cJ.setTexture2D(M,0),b.copyTexSubImage2D(b.TEXTURE_2D,c,0,0,TJ,MJ,p,DJ),_J.unbindTexture()},this.copyTextureToTexture=function(M,h,c=null,y=null,p=0,DJ=0){let TJ,MJ,kJ,xJ,oJ,K0,wJ,W0,h0,O0=M.isCompressedTexture?M.mipmaps[DJ]:M.image;if(c!==null)TJ=c.max.x-c.min.x,MJ=c.max.y-c.min.y,kJ=c.isBox3?c.max.z-c.min.z:1,xJ=c.min.x,oJ=c.min.y,K0=c.isBox3?c.min.z:0;else{let X0=Math.pow(2,-p);if(TJ=Math.floor(O0.width*X0),MJ=Math.floor(O0.height*X0),M.isDataArrayTexture)kJ=O0.depth;else if(M.isData3DTexture)kJ=Math.floor(O0.depth*X0);else kJ=1;xJ=0,oJ=0,K0=0}if(y!==null)wJ=y.x,W0=y.y,h0=y.z;else wJ=0,W0=0,h0=0;let M0=S.convert(h.format),I0=S.convert(h.type),fJ;if(h.isData3DTexture)cJ.setTexture3D(h,0),fJ=b.TEXTURE_3D;else if(h.isDataArrayTexture||h.isCompressedArrayTexture)cJ.setTexture2DArray(h,0),fJ=b.TEXTURE_2D_ARRAY;else cJ.setTexture2D(h,0),fJ=b.TEXTURE_2D;_J.activeTexture(b.TEXTURE0),_J.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,h.flipY),_J.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),_J.pixelStorei(b.UNPACK_ALIGNMENT,h.unpackAlignment);let W9=_J.getParameter(b.UNPACK_ROW_LENGTH),nJ=_J.getParameter(b.UNPACK_IMAGE_HEIGHT),Q9=_J.getParameter(b.UNPACK_SKIP_PIXELS),l0=_J.getParameter(b.UNPACK_SKIP_ROWS),a9=_J.getParameter(b.UNPACK_SKIP_IMAGES);_J.pixelStorei(b.UNPACK_ROW_LENGTH,O0.width),_J.pixelStorei(b.UNPACK_IMAGE_HEIGHT,O0.height),_J.pixelStorei(b.UNPACK_SKIP_PIXELS,xJ),_J.pixelStorei(b.UNPACK_SKIP_ROWS,oJ),_J.pixelStorei(b.UNPACK_SKIP_IMAGES,K0);let b9=M.isDataArrayTexture||M.isData3DTexture,H8=h.isDataArrayTexture||h.isData3DTexture;if(M.isDepthTexture){let X0=lJ.get(M),a0=lJ.get(h),L9=lJ.get(X0.__renderTarget),mJ=lJ.get(a0.__renderTarget);_J.bindFramebuffer(b.READ_FRAMEBUFFER,L9.__webglFramebuffer),_J.bindFramebuffer(b.DRAW_FRAMEBUFFER,mJ.__webglFramebuffer);for(let D0=0;D0<kJ;D0++){if(b9)b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,lJ.get(M).__webglTexture,p,K0+D0),b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,lJ.get(h).__webglTexture,DJ,h0+D0);b.blitFramebuffer(xJ,oJ,xJ+TJ,oJ+MJ,wJ,W0,wJ+TJ,W0+MJ,b.DEPTH_BUFFER_BIT,b.NEAREST)}_J.bindFramebuffer(b.READ_FRAMEBUFFER,null),_J.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else if(p!==0||M.isRenderTargetTexture||lJ.has(M)){let X0=lJ.get(M),a0=lJ.get(h);_J.bindFramebuffer(b.READ_FRAMEBUFFER,t),_J.bindFramebuffer(b.DRAW_FRAMEBUFFER,T);for(let L9=0;L9<kJ;L9++){if(b9)b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,X0.__webglTexture,p,K0+L9);else b.framebufferTexture2D(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,X0.__webglTexture,p);if(H8)b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,a0.__webglTexture,DJ,h0+L9);else b.framebufferTexture2D(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,a0.__webglTexture,DJ);if(p!==0)b.blitFramebuffer(xJ,oJ,xJ+TJ,oJ+MJ,wJ,W0,wJ+TJ,W0+MJ,b.COLOR_BUFFER_BIT,b.NEAREST);else if(H8)b.copyTexSubImage3D(fJ,DJ,wJ,W0,h0+L9,xJ,oJ,TJ,MJ);else b.copyTexSubImage2D(fJ,DJ,wJ,W0,xJ,oJ,TJ,MJ)}_J.bindFramebuffer(b.READ_FRAMEBUFFER,null),_J.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else if(H8)if(M.isDataTexture||M.isData3DTexture)b.texSubImage3D(fJ,DJ,wJ,W0,h0,TJ,MJ,kJ,M0,I0,O0.data);else if(h.isCompressedArrayTexture)b.compressedTexSubImage3D(fJ,DJ,wJ,W0,h0,TJ,MJ,kJ,M0,O0.data);else b.texSubImage3D(fJ,DJ,wJ,W0,h0,TJ,MJ,kJ,M0,I0,O0);else if(M.isDataTexture)b.texSubImage2D(b.TEXTURE_2D,DJ,wJ,W0,TJ,MJ,M0,I0,O0.data);else if(M.isCompressedTexture)b.compressedTexSubImage2D(b.TEXTURE_2D,DJ,wJ,W0,O0.width,O0.height,M0,O0.data);else b.texSubImage2D(b.TEXTURE_2D,DJ,wJ,W0,TJ,MJ,M0,I0,O0);if(_J.pixelStorei(b.UNPACK_ROW_LENGTH,W9),_J.pixelStorei(b.UNPACK_IMAGE_HEIGHT,nJ),_J.pixelStorei(b.UNPACK_SKIP_PIXELS,Q9),_J.pixelStorei(b.UNPACK_SKIP_ROWS,l0),_J.pixelStorei(b.UNPACK_SKIP_IMAGES,a9),DJ===0&&h.generateMipmaps===!0&&h.mipmapsAutoUpdate===!0)b.generateMipmap(fJ);_J.unbindTexture()},this.initRenderTarget=function(M){if(lJ.get(M).__webglFramebuffer===void 0)cJ.setupRenderTarget(M)},this.initTexture=function(M){if(M.isCubeTexture)cJ.setTextureCube(M,0);else if(M.isData3DTexture)cJ.setTexture3D(M,0);else if(M.isDataArrayTexture||M.isCompressedArrayTexture)cJ.setTexture2DArray(M,0);else cJ.setTexture2D(M,0);_J.unbindTexture()},this.resetState=function(){a=0,$J=0,m=null,_J.reset(),WJ.reset()},typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return sZ}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=H0._getDrawingBufferColorSpace(J),Q.unpackColorSpace=H0._getUnpackColorSpace()}}class dX{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(J){this.flush(),this._parts.push(J)}append(J){this._pieces.push(J)}flush(){if(this._pieces.length>0){let J=new Uint8Array(this._pieces);this._parts.push(J),this._pieces=[]}}toArrayBuffer(){let J=[];for(let Q of this._parts)J.push(Q);return oN(J).buffer}}function oN(J){let Q=0;for(let K of J)Q+=K.byteLength;let $=new Uint8Array(Q),Z=0;for(let K of J){let W=new Uint8Array(K.buffer,K.byteOffset,K.byteLength);$.set(W,Z),Z+=K.byteLength}return $}function BK(J){return new cX(J).unpack()}function AK(J){let Q=new nX,$=Q.pack(J);if($ instanceof Promise)return $.then(()=>Q.getBuffer());return Q.getBuffer()}class cX{constructor(J){this.index=0,this.dataBuffer=J,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let J=this.unpack_uint8();if(J<128)return J;else if((J^224)<32)return(J^224)-32;let Q;if((Q=J^160)<=15)return this.unpack_raw(Q);else if((Q=J^176)<=15)return this.unpack_string(Q);else if((Q=J^144)<=15)return this.unpack_array(Q);else if((Q=J^128)<=15)return this.unpack_map(Q);switch(J){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return Q=this.unpack_uint16(),this.unpack_string(Q);case 217:return Q=this.unpack_uint32(),this.unpack_string(Q);case 218:return Q=this.unpack_uint16(),this.unpack_raw(Q);case 219:return Q=this.unpack_uint32(),this.unpack_raw(Q);case 220:return Q=this.unpack_uint16(),this.unpack_array(Q);case 221:return Q=this.unpack_uint32(),this.unpack_array(Q);case 222:return Q=this.unpack_uint16(),this.unpack_map(Q);case 223:return Q=this.unpack_uint32(),this.unpack_map(Q)}}unpack_uint8(){let J=this.dataView[this.index]&255;return this.index++,J}unpack_uint16(){let J=this.read(2),Q=(J[0]&255)*256+(J[1]&255);return this.index+=2,Q}unpack_uint32(){let J=this.read(4),Q=((J[0]*256+J[1])*256+J[2])*256+J[3];return this.index+=4,Q}unpack_uint64(){let J=this.read(8),Q=((((((J[0]*256+J[1])*256+J[2])*256+J[3])*256+J[4])*256+J[5])*256+J[6])*256+J[7];return this.index+=8,Q}unpack_int8(){let J=this.unpack_uint8();return J<128?J:J-256}unpack_int16(){let J=this.unpack_uint16();return J<32768?J:J-65536}unpack_int32(){let J=this.unpack_uint32();return J<2147483648?J:J-4294967296}unpack_int64(){let J=this.unpack_uint64();return J<9223372036854776000?J:J-18446744073709552000}unpack_raw(J){if(this.length<this.index+J)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${J} ${this.length}`);let Q=this.dataBuffer.slice(this.index,this.index+J);return this.index+=J,Q}unpack_string(J){let Q=this.read(J),$=0,Z="",K,W;while($<J){if(K=Q[$],K<160)W=K,$++;else if((K^192)<32)W=(K&31)<<6|Q[$+1]&63,$+=2;else if((K^224)<16)W=(K&15)<<12|(Q[$+1]&63)<<6|Q[$+2]&63,$+=3;else W=(K&7)<<18|(Q[$+1]&63)<<12|(Q[$+2]&63)<<6|Q[$+3]&63,$+=4;Z+=String.fromCodePoint(W)}return this.index+=J,Z}unpack_array(J){let Q=new Array(J);for(let $=0;$<J;$++)Q[$]=this.unpack();return Q}unpack_map(J){let Q={};for(let $=0;$<J;$++){let Z=this.unpack();Q[Z]=this.unpack()}return Q}unpack_float(){let J=this.unpack_uint32(),Q=J>>31,$=(J>>23&255)-127,Z=J&8388607|8388608;return(Q===0?1:-1)*Z*2**($-23)}unpack_double(){let J=this.unpack_uint32(),Q=this.unpack_uint32(),$=J>>31,Z=(J>>20&2047)-1023,W=(J&1048575|1048576)*2**(Z-20)+Q*2**(Z-52);return($===0?1:-1)*W}read(J){let Q=this.index;if(Q+J<=this.length)return this.dataView.subarray(Q,Q+J);else throw new Error("BinaryPackFailure: read index out of range")}}class nX{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(J){if(typeof J==="string")this.pack_string(J);else if(typeof J==="number")if(Math.floor(J)===J)this.pack_integer(J);else this.pack_double(J);else if(typeof J==="boolean"){if(J===!0)this._bufferBuilder.append(195);else if(J===!1)this._bufferBuilder.append(194)}else if(J===void 0)this._bufferBuilder.append(192);else if(typeof J==="object")if(J===null)this._bufferBuilder.append(192);else{let Q=J.constructor;if(J instanceof Array){let $=this.pack_array(J);if($ instanceof Promise)return $.then(()=>this._bufferBuilder.flush())}else if(J instanceof ArrayBuffer)this.pack_bin(new Uint8Array(J));else if("BYTES_PER_ELEMENT"in J){let $=J;this.pack_bin(new Uint8Array($.buffer,$.byteOffset,$.byteLength))}else if(J instanceof Date)this.pack_string(J.toString());else if(J instanceof Blob)return J.arrayBuffer().then(($)=>{this.pack_bin(new Uint8Array($)),this._bufferBuilder.flush()});else if(Q==Object||Q.toString().startsWith("class")){let $=this.pack_object(J);if($ instanceof Promise)return $.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${Q.toString()}" not yet supported`)}else throw new Error(`Type "${typeof J}" not yet supported`);this._bufferBuilder.flush()}pack_bin(J){let Q=J.length;if(Q<=15)this.pack_uint8(160+Q);else if(Q<=65535)this._bufferBuilder.append(218),this.pack_uint16(Q);else if(Q<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(Q);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(J)}pack_string(J){let Q=this._textEncoder.encode(J),$=Q.length;if($<=15)this.pack_uint8(176+$);else if($<=65535)this._bufferBuilder.append(216),this.pack_uint16($);else if($<=4294967295)this._bufferBuilder.append(217),this.pack_uint32($);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(Q)}pack_array(J){let Q=J.length;if(Q<=15)this.pack_uint8(144+Q);else if(Q<=65535)this._bufferBuilder.append(220),this.pack_uint16(Q);else if(Q<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(Q);else throw new Error("Invalid length");let $=(Z)=>{if(Z<Q){let K=this.pack(J[Z]);if(K instanceof Promise)return K.then(()=>$(Z+1));return $(Z+1)}};return $(0)}pack_integer(J){if(J>=-32&&J<=127)this._bufferBuilder.append(J&255);else if(J>=0&&J<=255)this._bufferBuilder.append(204),this.pack_uint8(J);else if(J>=-128&&J<=127)this._bufferBuilder.append(208),this.pack_int8(J);else if(J>=0&&J<=65535)this._bufferBuilder.append(205),this.pack_uint16(J);else if(J>=-32768&&J<=32767)this._bufferBuilder.append(209),this.pack_int16(J);else if(J>=0&&J<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(J);else if(J>=-2147483648&&J<=2147483647)this._bufferBuilder.append(210),this.pack_int32(J);else if(J>=-9223372036854776000&&J<=9223372036854776000)this._bufferBuilder.append(211),this.pack_int64(J);else if(J>=0&&J<=18446744073709552000)this._bufferBuilder.append(207),this.pack_uint64(J);else throw new Error("Invalid integer")}pack_double(J){let Q=0;if(J<0)Q=1,J=-J;let $=Math.floor(Math.log(J)/Math.LN2),Z=J/2**$-1,K=Math.floor(Z*4503599627370496),W=4294967296,Y=Q<<31|$+1023<<20|K/W&1048575,H=K%W;this._bufferBuilder.append(203),this.pack_int32(Y),this.pack_int32(H)}pack_object(J){let Q=Object.keys(J),$=Q.length;if($<=15)this.pack_uint8(128+$);else if($<=65535)this._bufferBuilder.append(222),this.pack_uint16($);else if($<=4294967295)this._bufferBuilder.append(223),this.pack_uint32($);else throw new Error("Invalid length");let Z=(K)=>{if(K<Q.length){let W=Q[K];if(J.hasOwnProperty(W)){this.pack(W);let Y=this.pack(J[W]);if(Y instanceof Promise)return Y.then(()=>Z(K+1))}return Z(K+1)}};return Z(0)}pack_uint8(J){this._bufferBuilder.append(J)}pack_uint16(J){this._bufferBuilder.append(J>>8),this._bufferBuilder.append(J&255)}pack_uint32(J){let Q=J&4294967295;this._bufferBuilder.append((Q&4278190080)>>>24),this._bufferBuilder.append((Q&16711680)>>>16),this._bufferBuilder.append((Q&65280)>>>8),this._bufferBuilder.append(Q&255)}pack_uint64(J){let Q=J/4294967296,$=J%4294967296;this._bufferBuilder.append((Q&4278190080)>>>24),this._bufferBuilder.append((Q&16711680)>>>16),this._bufferBuilder.append((Q&65280)>>>8),this._bufferBuilder.append(Q&255),this._bufferBuilder.append(($&4278190080)>>>24),this._bufferBuilder.append(($&16711680)>>>16),this._bufferBuilder.append(($&65280)>>>8),this._bufferBuilder.append($&255)}pack_int8(J){this._bufferBuilder.append(J&255)}pack_int16(J){this._bufferBuilder.append((J&65280)>>8),this._bufferBuilder.append(J&255)}pack_int32(J){this._bufferBuilder.append(J>>>24&255),this._bufferBuilder.append((J&16711680)>>>16),this._bufferBuilder.append((J&65280)>>>8),this._bufferBuilder.append(J&255)}pack_int64(J){let Q=Math.floor(J/4294967296),$=J%4294967296;this._bufferBuilder.append((Q&4278190080)>>>24),this._bufferBuilder.append((Q&16711680)>>>16),this._bufferBuilder.append((Q&65280)>>>8),this._bufferBuilder.append(Q&255),this._bufferBuilder.append(($&4278190080)>>>24),this._bufferBuilder.append(($&16711680)>>>16),this._bufferBuilder.append(($&65280)>>>8),this._bufferBuilder.append($&255)}constructor(){this._bufferBuilder=new dX,this._textEncoder=new TextEncoder}}var iX=!0,oX=!0;function m6(J,Q,$){let Z=J.match(Q);return Z&&Z.length>=$&&parseFloat(Z[$],10)}function Y8(J,Q,$){if(!J.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){A7("Unable to polyfill events");return}let K=J.RTCPeerConnection.prototype,W=K.addEventListener;K.addEventListener=function(H,U){if(H!==Q)return W.apply(this,arguments);let X=(q)=>{let G=$(q);if(G)if(U.handleEvent)U.handleEvent(G);else U(G)};if(this._eventMap=this._eventMap||{},!this._eventMap[Q])this._eventMap[Q]=new Map;return this._eventMap[Q].set(U,X),W.apply(this,[H,X])};let Y=K.removeEventListener;K.removeEventListener=function(H,U){if(H!==Q||!this._eventMap||!this._eventMap[Q])return Y.apply(this,arguments);if(!this._eventMap[Q].has(U))return Y.apply(this,arguments);let X=this._eventMap[Q].get(U);if(this._eventMap[Q].delete(U),this._eventMap[Q].size===0)delete this._eventMap[Q];if(Object.keys(this._eventMap).length===0)delete this._eventMap;return Y.apply(this,[H,X])},Object.defineProperty(K,"on"+Q,{get(){return this["_on"+Q]},set(H){if(this["_on"+Q])this.removeEventListener(Q,this["_on"+Q]),delete this["_on"+Q];if(H)this.addEventListener(Q,this["_on"+Q]=H)},enumerable:!0,configurable:!0})}function aX(J){if(typeof J!=="boolean")return new Error("Argument type: "+typeof J+". Please use a boolean.");return iX=J,J?"adapter.js logging disabled":"adapter.js logging enabled"}function rX(J){if(typeof J!=="boolean")return new Error("Argument type: "+typeof J+". Please use a boolean.");return oX=!J,"adapter.js deprecation warnings "+(J?"disabled":"enabled")}function A7(){if(typeof window==="object"){if(iX)return;if(typeof console!=="undefined"&&typeof console.log==="function")console.log.apply(console,arguments)}}function u6(J,Q){if(!oX)return;console.warn(J+" is deprecated, please use "+Q+" instead.")}function tX(J){let Q={browser:null,version:null};if(typeof J==="undefined"||!J.navigator||!J.navigator.userAgent)return Q.browser="Not a browser.",Q;let{navigator:$}=J;if($.userAgentData&&$.userAgentData.brands){let Z=$.userAgentData.brands.find((K)=>{return K.brand==="Chromium"});if(Z){let K=parseInt(Z.version,10);if(K>=90)return{browser:"chrome",version:K}}}if($.mozGetUserMedia)Q.browser="firefox",Q.version=parseInt(m6($.userAgent,/Firefox\/(\d+)\./,1));else if($.webkitGetUserMedia||J.isSecureContext===!1&&J.webkitRTCPeerConnection)Q.browser="chrome",Q.version=parseInt(m6($.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(J.RTCPeerConnection&&$.userAgent.match(/AppleWebKit\/(\d+)\./))Q.browser="safari",Q.version=parseInt(m6($.userAgent,/AppleWebKit\/(\d+)\./,1)),Q.supportsUnifiedPlan=J.RTCRtpTransceiver&&"currentDirection"in J.RTCRtpTransceiver.prototype,Q._safariVersion=m6($.userAgent,/Version\/(\d+(\.?\d+))/,1);else return Q.browser="Not a supported browser.",Q;return Q}function sX(J){return Object.prototype.toString.call(J)==="[object Object]"}function _K(J){if(!sX(J))return J;return Object.keys(J).reduce(function(Q,$){let Z=sX(J[$]),K=Z?_K(J[$]):J[$],W=Z&&!Object.keys(K).length;if(K===void 0||W)return Q;return Object.assign(Q,{[$]:K})},{})}function IK(J,Q,$){if(!Q||$.has(Q.id))return;$.set(Q.id,Q),Object.keys(Q).forEach((Z)=>{if(Z.endsWith("Id"))IK(J,J.get(Q[Z]),$);else if(Z.endsWith("Ids"))Q[Z].forEach((K)=>{IK(J,J.get(K),$)})})}function kK(J,Q,$){let Z=$?"outbound-rtp":"inbound-rtp",K=new Map;if(Q===null)return K;let W=[];return J.forEach((Y)=>{if(Y.type==="track"&&Y.trackIdentifier===Q.id)W.push(Y)}),W.forEach((Y)=>{J.forEach((H)=>{if(H.type===Z&&H.trackId===Y.id)IK(J,H,K)})}),K}var Q$={};d7(Q$,{shimSenderReceiverGetStats:()=>TK,shimPeerConnection:()=>J$,shimOnTrack:()=>CK,shimMediaStream:()=>zK,shimGetUserMedia:()=>eQ,shimGetSendersWithDtmf:()=>PK,shimAddTrackRemoveTrackWithNative:()=>JH,shimAddTrackRemoveTrack:()=>SK,fixNegotiationNeeded:()=>jK});var eX=A7;function eQ(J,Q){if(Q.version>=64)return;let $=J&&J.navigator;if(!$.mediaDevices)return;let Z=function(H){if(typeof H!=="object"||H.mandatory||H.optional)return H;let U={};if(Object.keys(H).forEach((X)=>{if(X==="require"||X==="advanced"||X==="mediaSource")return;let q=typeof H[X]==="object"?H[X]:{ideal:H[X]};if(q.exact!==void 0&&typeof q.exact==="number")q.min=q.max=q.exact;let G=function(N,O){if(N)return N+O.charAt(0).toUpperCase()+O.slice(1);return O==="deviceId"?"sourceId":O};if(q.ideal!==void 0){U.optional=U.optional||[];let N={};if(typeof q.ideal==="number")N[G("min",X)]=q.ideal,U.optional.push(N),N={},N[G("max",X)]=q.ideal,U.optional.push(N);else N[G("",X)]=q.ideal,U.optional.push(N)}if(q.exact!==void 0&&typeof q.exact!=="number")U.mandatory=U.mandatory||{},U.mandatory[G("",X)]=q.exact;else["min","max"].forEach((N)=>{if(q[N]!==void 0)U.mandatory=U.mandatory||{},U.mandatory[G(N,X)]=q[N]})}),H.advanced)U.optional=(U.optional||[]).concat(H.advanced);return U},K=function(H,U){if(Q.version>=61)return U(H);if(H=JSON.parse(JSON.stringify(H)),H&&typeof H.audio==="object"){let X=function(q,G,N){if(G in q&&!(N in q))q[N]=q[G],delete q[G]};H=JSON.parse(JSON.stringify(H)),X(H.audio,"autoGainControl","googAutoGainControl"),X(H.audio,"noiseSuppression","googNoiseSuppression"),H.audio=Z(H.audio)}if(H&&typeof H.video==="object"){let X=H.video.facingMode;X=X&&(typeof X==="object"?X:{ideal:X});let q=Q.version<66;if(X&&(X.exact==="user"||X.exact==="environment"||X.ideal==="user"||X.ideal==="environment")&&!($.mediaDevices.getSupportedConstraints&&$.mediaDevices.getSupportedConstraints().facingMode&&!q)){delete H.video.facingMode;let G;if(X.exact==="environment"||X.ideal==="environment")G=["back","rear"];else if(X.exact==="user"||X.ideal==="user")G=["front"];if(G)return $.mediaDevices.enumerateDevices().then((N)=>{N=N.filter((V)=>V.kind==="videoinput");let O=N.find((V)=>G.some((A)=>V.label.toLowerCase().includes(A)));if(!O&&N.length&&G.includes("back"))O=N[N.length-1];if(O)H.video.deviceId=X.exact?{exact:O.deviceId}:{ideal:O.deviceId};return H.video=Z(H.video),eX("chrome: "+JSON.stringify(H)),U(H)})}H.video=Z(H.video)}return eX("chrome: "+JSON.stringify(H)),U(H)},W=function(H){if(Q.version>=64)return H;return{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[H.name]||H.name,message:H.message,constraint:H.constraint||H.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},Y=function(H,U,X){K(H,(q)=>{$.webkitGetUserMedia(q,U,(G)=>{if(X)X(W(G))})})};if($.getUserMedia=Y.bind($),$.mediaDevices.getUserMedia){let H=$.mediaDevices.getUserMedia.bind($.mediaDevices);$.mediaDevices.getUserMedia=function(U){return K(U,(X)=>H(X).then((q)=>{if(X.audio&&!q.getAudioTracks().length||X.video&&!q.getVideoTracks().length)throw q.getTracks().forEach((G)=>{G.stop()}),new DOMException("","NotFoundError");return q},(q)=>Promise.reject(W(q))))}}}function zK(J){J.MediaStream=J.MediaStream||J.webkitMediaStream}function CK(J,Q){if(Q.version>102)return;if(typeof J==="object"&&J.RTCPeerConnection&&!("ontrack"in J.RTCPeerConnection.prototype)){Object.defineProperty(J.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(Z){if(this._ontrack)this.removeEventListener("track",this._ontrack);this.addEventListener("track",this._ontrack=Z)},enumerable:!0,configurable:!0});let $=J.RTCPeerConnection.prototype.setRemoteDescription;J.RTCPeerConnection.prototype.setRemoteDescription=function Z(){if(!this._ontrackpoly)this._ontrackpoly=(K)=>{K.stream.addEventListener("addtrack",(W)=>{let Y;if(J.RTCPeerConnection.prototype.getReceivers)Y=this.getReceivers().find((U)=>U.track&&U.track.id===W.track.id);else Y={track:W.track};let H=new Event("track");H.track=W.track,H.receiver=Y,H.transceiver={receiver:Y},H.streams=[K.stream],this.dispatchEvent(H)}),K.stream.getTracks().forEach((W)=>{let Y;if(J.RTCPeerConnection.prototype.getReceivers)Y=this.getReceivers().find((U)=>U.track&&U.track.id===W.id);else Y={track:W};let H=new Event("track");H.track=W,H.receiver=Y,H.transceiver={receiver:Y},H.streams=[K.stream],this.dispatchEvent(H)})},this.addEventListener("addstream",this._ontrackpoly);return $.apply(this,arguments)}}else Y8(J,"track",($)=>{if(!$.transceiver)Object.defineProperty($,"transceiver",{value:{receiver:$.receiver}});return $})}function PK(J){if(typeof J==="object"&&J.RTCPeerConnection&&!("getSenders"in J.RTCPeerConnection.prototype)&&"createDTMFSender"in J.RTCPeerConnection.prototype){let Q=function(K,W){return{track:W,get dtmf(){if(this._dtmf===void 0)if(W.kind==="audio")this._dtmf=K.createDTMFSender(W);else this._dtmf=null;return this._dtmf},_pc:K}};if(!J.RTCPeerConnection.prototype.getSenders){J.RTCPeerConnection.prototype.getSenders=function Y(){return this._senders=this._senders||[],this._senders.slice()};let K=J.RTCPeerConnection.prototype.addTrack;J.RTCPeerConnection.prototype.addTrack=function Y(H,U){let X=K.apply(this,arguments);if(!X)X=Q(this,H),this._senders.push(X);return X};let W=J.RTCPeerConnection.prototype.removeTrack;J.RTCPeerConnection.prototype.removeTrack=function Y(H){W.apply(this,arguments);let U=this._senders.indexOf(H);if(U!==-1)this._senders.splice(U,1)}}let $=J.RTCPeerConnection.prototype.addStream;J.RTCPeerConnection.prototype.addStream=function K(W){this._senders=this._senders||[],$.apply(this,[W]),W.getTracks().forEach((Y)=>{this._senders.push(Q(this,Y))})};let Z=J.RTCPeerConnection.prototype.removeStream;J.RTCPeerConnection.prototype.removeStream=function K(W){this._senders=this._senders||[],Z.apply(this,[W]),W.getTracks().forEach((Y)=>{let H=this._senders.find((U)=>U.track===Y);if(H)this._senders.splice(this._senders.indexOf(H),1)})}}else if(typeof J==="object"&&J.RTCPeerConnection&&"getSenders"in J.RTCPeerConnection.prototype&&"createDTMFSender"in J.RTCPeerConnection.prototype&&J.RTCRtpSender&&!("dtmf"in J.RTCRtpSender.prototype)){let Q=J.RTCPeerConnection.prototype.getSenders;J.RTCPeerConnection.prototype.getSenders=function $(){let Z=Q.apply(this,[]);return Z.forEach((K)=>K._pc=this),Z},Object.defineProperty(J.RTCRtpSender.prototype,"dtmf",{get(){if(this._dtmf===void 0)if(this.track.kind==="audio")this._dtmf=this._pc.createDTMFSender(this.track);else this._dtmf=null;return this._dtmf}})}}function TK(J,Q){if(Q.version>=67)return;if(!(typeof J==="object"&&J.RTCPeerConnection&&J.RTCRtpSender&&J.RTCRtpReceiver))return;if(!("getStats"in J.RTCRtpSender.prototype)){let Z=J.RTCPeerConnection.prototype.getSenders;if(Z)J.RTCPeerConnection.prototype.getSenders=function W(){let Y=Z.apply(this,[]);return Y.forEach((H)=>H._pc=this),Y};let K=J.RTCPeerConnection.prototype.addTrack;if(K)J.RTCPeerConnection.prototype.addTrack=function W(){let Y=K.apply(this,arguments);return Y._pc=this,Y};J.RTCRtpSender.prototype.getStats=function W(){let Y=this;return this._pc.getStats().then((H)=>kK(H,Y.track,!0))}}if(!("getStats"in J.RTCRtpReceiver.prototype)){let Z=J.RTCPeerConnection.prototype.getReceivers;if(Z)J.RTCPeerConnection.prototype.getReceivers=function K(){let W=Z.apply(this,[]);return W.forEach((Y)=>Y._pc=this),W};Y8(J,"track",(K)=>{return K.receiver._pc=K.srcElement,K}),J.RTCRtpReceiver.prototype.getStats=function K(){let W=this;return this._pc.getStats().then((Y)=>kK(Y,W.track,!1))}}if(!(("getStats"in J.RTCRtpSender.prototype)&&("getStats"in J.RTCRtpReceiver.prototype)))return;let $=J.RTCPeerConnection.prototype.getStats;J.RTCPeerConnection.prototype.getStats=function Z(){if(arguments.length>0&&arguments[0]instanceof J.MediaStreamTrack){let K=arguments[0],W,Y,H;if(this.getSenders().forEach((U)=>{if(U.track===K)if(W)H=!0;else W=U}),this.getReceivers().forEach((U)=>{if(U.track===K)if(Y)H=!0;else Y=U;return U.track===K}),H||W&&Y)return Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError"));else if(W)return W.getStats();else if(Y)return Y.getStats();return Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return $.apply(this,arguments)}}function JH(J){J.RTCPeerConnection.prototype.getLocalStreams=function W(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map((Y)=>this._shimmedLocalStreams[Y][0])};let Q=J.RTCPeerConnection.prototype.addTrack;J.RTCPeerConnection.prototype.addTrack=function W(Y,H){if(!H)return Q.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let U=Q.apply(this,arguments);if(!this._shimmedLocalStreams[H.id])this._shimmedLocalStreams[H.id]=[H,U];else if(this._shimmedLocalStreams[H.id].indexOf(U)===-1)this._shimmedLocalStreams[H.id].push(U);return U};let $=J.RTCPeerConnection.prototype.addStream;J.RTCPeerConnection.prototype.addStream=function W(Y){this._shimmedLocalStreams=this._shimmedLocalStreams||{},Y.getTracks().forEach((X)=>{if(this.getSenders().find((G)=>G.track===X))throw new DOMException("Track already exists.","InvalidAccessError")});let H=this.getSenders();$.apply(this,arguments);let U=this.getSenders().filter((X)=>H.indexOf(X)===-1);this._shimmedLocalStreams[Y.id]=[Y].concat(U)};let Z=J.RTCPeerConnection.prototype.removeStream;J.RTCPeerConnection.prototype.removeStream=function W(Y){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[Y.id],Z.apply(this,arguments)};let K=J.RTCPeerConnection.prototype.removeTrack;J.RTCPeerConnection.prototype.removeTrack=function W(Y){if(this._shimmedLocalStreams=this._shimmedLocalStreams||{},Y)Object.keys(this._shimmedLocalStreams).forEach((H)=>{let U=this._shimmedLocalStreams[H].indexOf(Y);if(U!==-1)this._shimmedLocalStreams[H].splice(U,1);if(this._shimmedLocalStreams[H].length===1)delete this._shimmedLocalStreams[H]});return K.apply(this,arguments)}}function SK(J,Q){if(!J.RTCPeerConnection)return;if(J.RTCPeerConnection.prototype.addTrack&&Q.version>=65)return JH(J);let $=J.RTCPeerConnection.prototype.getLocalStreams;J.RTCPeerConnection.prototype.getLocalStreams=function X(){let q=$.apply(this);return this._reverseStreams=this._reverseStreams||{},q.map((G)=>this._reverseStreams[G.id])};let Z=J.RTCPeerConnection.prototype.addStream;J.RTCPeerConnection.prototype.addStream=function X(q){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},q.getTracks().forEach((G)=>{if(this.getSenders().find((O)=>O.track===G))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[q.id]){let G=new J.MediaStream(q.getTracks());this._streams[q.id]=G,this._reverseStreams[G.id]=q,q=G}Z.apply(this,[q])};let K=J.RTCPeerConnection.prototype.removeStream;J.RTCPeerConnection.prototype.removeStream=function X(q){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},K.apply(this,[this._streams[q.id]||q]),delete this._reverseStreams[this._streams[q.id]?this._streams[q.id].id:q.id],delete this._streams[q.id]},J.RTCPeerConnection.prototype.addTrack=function X(q,G){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let N=[].slice.call(arguments,1);if(N.length!==1||!N[0].getTracks().find((A)=>A===q))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find((A)=>A.track===q))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let V=this._streams[G.id];if(V)V.addTrack(q),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let A=new J.MediaStream([q]);this._streams[G.id]=A,this._reverseStreams[A.id]=G,this.addStream(A)}return this.getSenders().find((A)=>A.track===q)};function W(X,q){let G=q.sdp;return Object.keys(X._reverseStreams||[]).forEach((N)=>{let O=X._reverseStreams[N],V=X._streams[O.id];G=G.replace(new RegExp(V.id,"g"),O.id)}),new RTCSessionDescription({type:q.type,sdp:G})}function Y(X,q){let G=q.sdp;return Object.keys(X._reverseStreams||[]).forEach((N)=>{let O=X._reverseStreams[N],V=X._streams[O.id];G=G.replace(new RegExp(O.id,"g"),V.id)}),new RTCSessionDescription({type:q.type,sdp:G})}["createOffer","createAnswer"].forEach(function(X){let q=J.RTCPeerConnection.prototype[X],G={[X](){let N=arguments;if(arguments.length&&typeof arguments[0]==="function")return q.apply(this,[(V)=>{let A=W(this,V);N[0].apply(null,[A])},(V)=>{if(N[1])N[1].apply(null,V)},arguments[2]]);return q.apply(this,arguments).then((V)=>W(this,V))}};J.RTCPeerConnection.prototype[X]=G[X]});let H=J.RTCPeerConnection.prototype.setLocalDescription;J.RTCPeerConnection.prototype.setLocalDescription=function X(){if(!arguments.length||!arguments[0].type)return H.apply(this,arguments);return arguments[0]=Y(this,arguments[0]),H.apply(this,arguments)};let U=Object.getOwnPropertyDescriptor(J.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(J.RTCPeerConnection.prototype,"localDescription",{get(){let X=U.get.apply(this);if(X.type==="")return X;return W(this,X)}}),J.RTCPeerConnection.prototype.removeTrack=function X(q){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!q._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(q._pc!==this)throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let N;if(Object.keys(this._streams).forEach((O)=>{if(this._streams[O].getTracks().find((A)=>q.track===A))N=this._streams[O]}),N){if(N.getTracks().length===1)this.removeStream(this._reverseStreams[N.id]);else N.removeTrack(q.track);this.dispatchEvent(new Event("negotiationneeded"))}}}function J$(J,Q){if(!J.RTCPeerConnection&&J.webkitRTCPeerConnection)J.RTCPeerConnection=J.webkitRTCPeerConnection;if(!J.RTCPeerConnection)return;if(Q.version<53)["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function($){let Z=J.RTCPeerConnection.prototype[$],K={[$](){return arguments[0]=new($==="addIceCandidate"?J.RTCIceCandidate:J.RTCSessionDescription)(arguments[0]),Z.apply(this,arguments)}};J.RTCPeerConnection.prototype[$]=K[$]})}function jK(J,Q){if(Q.version>102)return;Y8(J,"negotiationneeded",($)=>{let Z=$.target;if(Q.version<72||Z.getConfiguration&&Z.getConfiguration().sdpSemantics==="plan-b"){if(Z.signalingState!=="stable")return}return $})}var K$={};d7(K$,{shimSenderGetStats:()=>vK,shimRemoveStream:()=>hK,shimReceiverGetStats:()=>yK,shimRTCDataChannel:()=>xK,shimPeerConnection:()=>Z$,shimOnTrack:()=>wK,shimGetUserMedia:()=>$$,shimGetStats:()=>fK,shimGetParameters:()=>gK,shimGetDisplayMedia:()=>QH,shimCreateOffer:()=>pK,shimCreateAnswer:()=>mK,shimAddTransceiver:()=>bK});function $$(J,Q){let $=J&&J.navigator;if(!$.mediaDevices)return;let Z=J&&J.MediaStreamTrack;if($.getUserMedia=function(K,W,Y){u6("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),$.mediaDevices.getUserMedia(K).then(W,Y)},!(Q.version>55&&("autoGainControl"in $.mediaDevices.getSupportedConstraints()))){let K=function(Y,H,U){if(H in Y&&!(U in Y))Y[U]=Y[H],delete Y[H]},W=$.mediaDevices.getUserMedia.bind($.mediaDevices);if($.mediaDevices.getUserMedia=function(Y){if(typeof Y==="object"&&typeof Y.audio==="object")Y=JSON.parse(JSON.stringify(Y)),K(Y.audio,"autoGainControl","mozAutoGainControl"),K(Y.audio,"noiseSuppression","mozNoiseSuppression");return W(Y)},Z&&Z.prototype.getSettings){let Y=Z.prototype.getSettings;Z.prototype.getSettings=function(){let H=Y.apply(this,arguments);return K(H,"mozAutoGainControl","autoGainControl"),K(H,"mozNoiseSuppression","noiseSuppression"),H}}if(Z&&Z.prototype.applyConstraints){let Y=Z.prototype.applyConstraints;Z.prototype.applyConstraints=function(H){if(this.kind==="audio"&&typeof H==="object")H=JSON.parse(JSON.stringify(H)),K(H,"autoGainControl","mozAutoGainControl"),K(H,"noiseSuppression","mozNoiseSuppression");return Y.apply(this,[H])}}}}function QH(J,Q){if(!J.navigator.mediaDevices)return;if(J.navigator.mediaDevices&&"getDisplayMedia"in J.navigator.mediaDevices)return;J.navigator.mediaDevices.getDisplayMedia=function $(Z){if(!(Z&&Z.video)){let K=new DOMException("getDisplayMedia without video constraints is undefined");return K.name="NotFoundError",K.code=8,Promise.reject(K)}if(Z.video===!0)Z.video={mediaSource:Q};else Z.video.mediaSource=Q;return J.navigator.mediaDevices.getUserMedia(Z)}}function wK(J){if(typeof J==="object"&&J.RTCTrackEvent&&"receiver"in J.RTCTrackEvent.prototype&&!("transceiver"in J.RTCTrackEvent.prototype))Object.defineProperty(J.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Z$(J,Q){if(typeof J!=="object"||!(J.RTCPeerConnection||J.mozRTCPeerConnection))return;if(!J.RTCPeerConnection&&J.mozRTCPeerConnection)J.RTCPeerConnection=J.mozRTCPeerConnection;if(Q.version<53)["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function($){let Z=J.RTCPeerConnection.prototype[$],K={[$](){return arguments[0]=new($==="addIceCandidate"?J.RTCIceCandidate:J.RTCSessionDescription)(arguments[0]),Z.apply(this,arguments)}};J.RTCPeerConnection.prototype[$]=K[$]})}function fK(J,Q){if(typeof J!=="object"||!(J.RTCPeerConnection||J.mozRTCPeerConnection))return;if(Q.version>=151)return;let $={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},Z=J.RTCPeerConnection.prototype.getStats;J.RTCPeerConnection.prototype.getStats=function K(){let[W,Y,H]=arguments;if(this.signalingState==="closed")return Promise.resolve(new Map);return Z.apply(this,[W||null]).then((U)=>{if(Q.version<53&&!Y)try{U.forEach((X)=>{X.type=$[X.type]||X.type})}catch(X){if(X.name!=="TypeError")throw X;U.forEach((q,G)=>{U.set(G,Object.assign({},q,{type:$[q.type]||q.type}))})}return U}).then(Y,H)}}function vK(J){if(!(typeof J==="object"&&J.RTCPeerConnection&&J.RTCRtpSender))return;if(J.RTCRtpSender&&"getStats"in J.RTCRtpSender.prototype)return;let Q=J.RTCPeerConnection.prototype.getSenders;if(Q)J.RTCPeerConnection.prototype.getSenders=function Z(){let K=Q.apply(this,[]);return K.forEach((W)=>W._pc=this),K};let $=J.RTCPeerConnection.prototype.addTrack;if($)J.RTCPeerConnection.prototype.addTrack=function Z(){let K=$.apply(this,arguments);return K._pc=this,K};J.RTCRtpSender.prototype.getStats=function Z(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function yK(J){if(!(typeof J==="object"&&J.RTCPeerConnection&&J.RTCRtpSender))return;if(J.RTCRtpSender&&"getStats"in J.RTCRtpReceiver.prototype)return;let Q=J.RTCPeerConnection.prototype.getReceivers;if(Q)J.RTCPeerConnection.prototype.getReceivers=function $(){let Z=Q.apply(this,[]);return Z.forEach((K)=>K._pc=this),Z};Y8(J,"track",($)=>{return $.receiver._pc=$.srcElement,$}),J.RTCRtpReceiver.prototype.getStats=function $(){return this._pc.getStats(this.track)}}function hK(J){if(!J.RTCPeerConnection||"removeStream"in J.RTCPeerConnection.prototype)return;J.RTCPeerConnection.prototype.removeStream=function Q($){u6("removeStream","removeTrack"),this.getSenders().forEach((Z)=>{if(Z.track&&$.getTracks().includes(Z.track))this.removeTrack(Z)})}}function xK(J){if(J.DataChannel&&!J.RTCDataChannel)J.RTCDataChannel=J.DataChannel}function bK(J,Q){if(!(typeof J==="object"&&J.RTCPeerConnection))return;if(Q.version>=110)return;let $=J.RTCPeerConnection.prototype.addTransceiver;if($)J.RTCPeerConnection.prototype.addTransceiver=function Z(){this.setParametersPromises=[];let K=arguments[1]&&arguments[1].sendEncodings;if(K===void 0)K=[];K=[...K];let W=K.length>0;if(W)K.forEach((H)=>{if("rid"in H){if(!/^[a-z0-9]{0,16}$/i.test(H.rid))throw new TypeError("Invalid RID value provided.")}if("scaleResolutionDownBy"in H){if(!(parseFloat(H.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0")}if("maxFramerate"in H){if(!(parseFloat(H.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")}});let Y=$.apply(this,arguments);if(W){let{sender:H}=Y,U=H.getParameters();if(!("encodings"in U)||U.encodings.length===1&&Object.keys(U.encodings[0]).length===0)U.encodings=K,H.sendEncodings=K,this.setParametersPromises.push(H.setParameters(U).then(()=>{delete H.sendEncodings}).catch(()=>{delete H.sendEncodings}))}return Y}}function gK(J,Q){if(!(typeof J==="object"&&J.RTCRtpSender))return;if(Q.version>=110)return;let $=J.RTCRtpSender.prototype.getParameters;if($)J.RTCRtpSender.prototype.getParameters=function Z(){let K=$.apply(this,arguments);if(!("encodings"in K))K.encodings=[].concat(this.sendEncodings||[{}]);return K}}function pK(J,Q){if(!(typeof J==="object"&&J.RTCPeerConnection))return;if(Q.version>=110)return;let $=J.RTCPeerConnection.prototype.createOffer;J.RTCPeerConnection.prototype.createOffer=function Z(){if(this.setParametersPromises&&this.setParametersPromises.length)return Promise.all(this.setParametersPromises).then(()=>{return $.apply(this,arguments)}).finally(()=>{this.setParametersPromises=[]});return $.apply(this,arguments)}}function mK(J,Q){if(!(typeof J==="object"&&J.RTCPeerConnection))return;if(Q.version>=110)return;let $=J.RTCPeerConnection.prototype.createAnswer;J.RTCPeerConnection.prototype.createAnswer=function Z(){if(this.setParametersPromises&&this.setParametersPromises.length)return Promise.all(this.setParametersPromises).then(()=>{return $.apply(this,arguments)}).finally(()=>{this.setParametersPromises=[]});return $.apply(this,arguments)}}var W$={};d7(W$,{shimTrackEventTransceiver:()=>sK,shimRemoteStreamsAPI:()=>lK,shimRTCIceServerUrls:()=>nK,shimLocalStreamsAPI:()=>uK,shimGetUserMedia:()=>cK,shimCreateOfferLegacy:()=>iK,shimConstraints:()=>$H,shimCallbacksAPI:()=>dK,shimAudioContext:()=>oK});function uK(J){if(typeof J!=="object"||!J.RTCPeerConnection)return;if(!("getLocalStreams"in J.RTCPeerConnection.prototype))J.RTCPeerConnection.prototype.getLocalStreams=function Q(){if(!this._localStreams)this._localStreams=[];return this._localStreams};if(!("addStream"in J.RTCPeerConnection.prototype)){let Q=J.RTCPeerConnection.prototype.addTrack;J.RTCPeerConnection.prototype.addStream=function $(Z){if(!this._localStreams)this._localStreams=[];if(!this._localStreams.includes(Z))this._localStreams.push(Z);Z.getAudioTracks().forEach((K)=>Q.call(this,K,Z)),Z.getVideoTracks().forEach((K)=>Q.call(this,K,Z))},J.RTCPeerConnection.prototype.addTrack=function $(Z,...K){if(K)K.forEach((W)=>{if(!this._localStreams)this._localStreams=[W];else if(!this._localStreams.includes(W))this._localStreams.push(W)});return Q.apply(this,arguments)}}if(!("removeStream"in J.RTCPeerConnection.prototype))J.RTCPeerConnection.prototype.removeStream=function Q($){if(!this._localStreams)this._localStreams=[];let Z=this._localStreams.indexOf($);if(Z===-1)return;this._localStreams.splice(Z,1);let K=$.getTracks();this.getSenders().forEach((W)=>{if(K.includes(W.track))this.removeTrack(W)})}}function lK(J){if(typeof J!=="object"||!J.RTCPeerConnection)return;if(!("getRemoteStreams"in J.RTCPeerConnection.prototype))J.RTCPeerConnection.prototype.getRemoteStreams=function Q(){return this._remoteStreams?this._remoteStreams:[]};if(!("onaddstream"in J.RTCPeerConnection.prototype)){Object.defineProperty(J.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set($){if(this._onaddstream)this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly);this.addEventListener("addstream",this._onaddstream=$),this.addEventListener("track",this._onaddstreampoly=(Z)=>{Z.streams.forEach((K)=>{if(!this._remoteStreams)this._remoteStreams=[];if(this._remoteStreams.includes(K))return;this._remoteStreams.push(K);let W=new Event("addstream");W.stream=K,this.dispatchEvent(W)})})}});let Q=J.RTCPeerConnection.prototype.setRemoteDescription;J.RTCPeerConnection.prototype.setRemoteDescription=function $(){let Z=this;if(!this._onaddstreampoly)this.addEventListener("track",this._onaddstreampoly=function(K){K.streams.forEach((W)=>{if(!Z._remoteStreams)Z._remoteStreams=[];if(Z._remoteStreams.indexOf(W)>=0)return;Z._remoteStreams.push(W);let Y=new Event("addstream");Y.stream=W,Z.dispatchEvent(Y)})});return Q.apply(Z,arguments)}}}function dK(J){if(typeof J!=="object"||!J.RTCPeerConnection)return;let Q=J.RTCPeerConnection.prototype,$=Q.createOffer,Z=Q.createAnswer,K=Q.setLocalDescription,W=Q.setRemoteDescription,Y=Q.addIceCandidate;Q.createOffer=function U(X,q){let G=arguments.length>=2?arguments[2]:arguments[0],N=$.apply(this,[G]);if(!q)return N;return N.then(X,q),Promise.resolve()},Q.createAnswer=function U(X,q){let G=arguments.length>=2?arguments[2]:arguments[0],N=Z.apply(this,[G]);if(!q)return N;return N.then(X,q),Promise.resolve()};let H=function(U,X,q){let G=K.apply(this,[U]);if(!q)return G;return G.then(X,q),Promise.resolve()};Q.setLocalDescription=H,H=function(U,X,q){let G=W.apply(this,[U]);if(!q)return G;return G.then(X,q),Promise.resolve()},Q.setRemoteDescription=H,H=function(U,X,q){let G=Y.apply(this,[U]);if(!q)return G;return G.then(X,q),Promise.resolve()},Q.addIceCandidate=H}function cK(J){let Q=J&&J.navigator;if(Q.mediaDevices&&Q.mediaDevices.getUserMedia){let $=Q.mediaDevices,Z=$.getUserMedia.bind($);Q.mediaDevices.getUserMedia=(K)=>{return Z($H(K))}}if(!Q.getUserMedia&&Q.mediaDevices&&Q.mediaDevices.getUserMedia)Q.getUserMedia=function $(Z,K,W){Q.mediaDevices.getUserMedia(Z).then(K,W)}.bind(Q)}function $H(J){if(J&&J.video!==void 0)return Object.assign({},J,{video:_K(J.video)});return J}function nK(J){if(!J.RTCPeerConnection)return;let Q=J.RTCPeerConnection;if(J.RTCPeerConnection=function $(Z,K){if(Z&&Z.iceServers){let W=[];for(let Y=0;Y<Z.iceServers.length;Y++){let H=Z.iceServers[Y];if(H.urls===void 0&&H.url)u6("RTCIceServer.url","RTCIceServer.urls"),H=JSON.parse(JSON.stringify(H)),H.urls=H.url,delete H.url,W.push(H);else W.push(Z.iceServers[Y])}Z.iceServers=W}return new Q(Z,K)},J.RTCPeerConnection.prototype=Q.prototype,"generateCertificate"in Q)Object.defineProperty(J.RTCPeerConnection,"generateCertificate",{get(){return Q.generateCertificate}})}function sK(J){if(typeof J==="object"&&J.RTCTrackEvent&&"receiver"in J.RTCTrackEvent.prototype&&!("transceiver"in J.RTCTrackEvent.prototype))Object.defineProperty(J.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function iK(J){let Q=J.RTCPeerConnection.prototype.createOffer;J.RTCPeerConnection.prototype.createOffer=function $(Z){if(Z){if(typeof Z.offerToReceiveAudio!=="undefined")Z.offerToReceiveAudio=!!Z.offerToReceiveAudio;let K=this.getTransceivers().find((Y)=>Y.receiver.track.kind==="audio");if(Z.offerToReceiveAudio===!1&&K){if(K.direction==="sendrecv")if(K.setDirection)K.setDirection("sendonly");else K.direction="sendonly";else if(K.direction==="recvonly")if(K.setDirection)K.setDirection("inactive");else K.direction="inactive"}else if(Z.offerToReceiveAudio===!0&&!K)this.addTransceiver("audio",{direction:"recvonly"});if(typeof Z.offerToReceiveVideo!=="undefined")Z.offerToReceiveVideo=!!Z.offerToReceiveVideo;let W=this.getTransceivers().find((Y)=>Y.receiver.track.kind==="video");if(Z.offerToReceiveVideo===!1&&W){if(W.direction==="sendrecv")if(W.setDirection)W.setDirection("sendonly");else W.direction="sendonly";else if(W.direction==="recvonly")if(W.setDirection)W.setDirection("inactive");else W.direction="inactive"}else if(Z.offerToReceiveVideo===!0&&!W)this.addTransceiver("video",{direction:"recvonly"})}return Q.apply(this,arguments)}}function oK(J){if(typeof J!=="object"||J.AudioContext)return;J.AudioContext=J.webkitAudioContext}var tK={};d7(tK,{shimSendThrowTypeError:()=>k7,shimRTCIceCandidateRelayProtocol:()=>Y$,shimRTCIceCandidate:()=>I7,shimParameterlessSetLocalDescription:()=>C7,shimMaxMessageSize:()=>_7,shimConnectionState:()=>X$,shimAddIceCandidateNullOrEmpty:()=>z7,removeExtmapAllowMixed:()=>H$});var l6=MW(rK());function I7(J){if(!J.RTCIceCandidate||J.RTCIceCandidate&&"foundation"in J.RTCIceCandidate.prototype)return;let Q=J.RTCIceCandidate;J.RTCIceCandidate=function $(Z){if(typeof Z==="object"&&Z.candidate&&Z.candidate.indexOf("a=")===0)Z=JSON.parse(JSON.stringify(Z)),Z.candidate=Z.candidate.substring(2);if(Z.candidate&&Z.candidate.length){let K=new Q(Z),W=l6.default.parseCandidate(Z.candidate);for(let Y in W)if(!(Y in K))Object.defineProperty(K,Y,{value:W[Y]});return K.toJSON=function Y(){return{candidate:K.candidate,sdpMid:K.sdpMid,sdpMLineIndex:K.sdpMLineIndex,usernameFragment:K.usernameFragment}},K}return new Q(Z)},J.RTCIceCandidate.prototype=Q.prototype,Y8(J,"icecandidate",($)=>{if($.candidate)Object.defineProperty($,"candidate",{value:new J.RTCIceCandidate($.candidate),writable:"false"});return $})}function Y$(J){if(!J.RTCIceCandidate||J.RTCIceCandidate&&"relayProtocol"in J.RTCIceCandidate.prototype)return;Y8(J,"icecandidate",(Q)=>{if(Q.candidate){let $=l6.default.parseCandidate(Q.candidate.candidate);if($.type==="relay")Q.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[$.priority>>24]}return Q})}function _7(J,Q){if(!J.RTCPeerConnection)return;if(Q.browser==="chrome"&&Q.version>102)return;if(Q.browser==="firefox"&&Q.version>=113)return;if(!("sctp"in J.RTCPeerConnection.prototype))Object.defineProperty(J.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp==="undefined"?null:this._sctp}});let $=function(H){if(!H||!H.sdp)return!1;let U=l6.default.splitSections(H.sdp);return U.shift(),U.some((X)=>{let q=l6.default.parseMLine(X);return q&&q.kind==="application"&&q.protocol.indexOf("SCTP")!==-1})},Z=function(H){let U=H.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(U===null||U.length<2)return-1;let X=parseInt(U[1],10);return X!==X?-1:X},K=function(H){let U=65536;if(Q.browser==="firefox")if(Q.version<57)if(H===-1)U=16384;else U=2147483637;else if(Q.version<60)U=Q.version===57?65535:65536;else U=2147483637;return U},W=function(H,U){let X=65536;if(Q.browser==="firefox"&&Q.version===57)X=65535;let q=l6.default.matchPrefix(H.sdp,"a=max-message-size:");if(q.length>0)X=parseInt(q[0].substring(19),10);else if(Q.browser==="firefox"&&U!==-1)X=2147483637;return X},Y=J.RTCPeerConnection.prototype.setRemoteDescription;J.RTCPeerConnection.prototype.setRemoteDescription=function H(){if(this._sctp=null,Q.browser==="chrome"&&Q.version>=76){let{sdpSemantics:U}=this.getConfiguration();if(U==="plan-b")Object.defineProperty(this,"sctp",{get(){return typeof this._sctp==="undefined"?null:this._sctp},enumerable:!0,configurable:!0})}if($(arguments[0])){let U=Z(arguments[0]),X=K(U),q=W(arguments[0],U),G;if(X===0&&q===0)G=Number.POSITIVE_INFINITY;else if(X===0||q===0)G=Math.max(X,q);else G=Math.min(X,q);let N={};Object.defineProperty(N,"maxMessageSize",{get(){return G}}),this._sctp=N}return Y.apply(this,arguments)}}function k7(J,Q){if(!(J.RTCPeerConnection&&("createDataChannel"in J.RTCPeerConnection.prototype)))return;if(Q.browser==="chrome"&&Q.version>=149)return;if(Q.browser==="firefox"&&Q.version>60)return;function $(K,W){let Y=K.send;K.send=function H(){let U=arguments[0],X=U.length||U.size||U.byteLength;if(K.readyState==="open"&&W.sctp&&X>W.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+W.sctp.maxMessageSize+" bytes)");return Y.apply(K,arguments)}}let Z=J.RTCPeerConnection.prototype.createDataChannel;J.RTCPeerConnection.prototype.createDataChannel=function K(){let W=Z.apply(this,arguments);return $(W,this),W},Y8(J,"datachannel",(K)=>{return $(K.channel,K.target),K})}function X$(J){if(!J.RTCPeerConnection||"connectionState"in J.RTCPeerConnection.prototype)return;let Q=J.RTCPeerConnection.prototype;Object.defineProperty(Q,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(Q,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set($){if(this._onconnectionstatechange)this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange;if($)this.addEventListener("connectionstatechange",this._onconnectionstatechange=$)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(($)=>{let Z=Q[$];Q[$]=function(){if(!this._connectionstatechangepoly)this._connectionstatechangepoly=(K)=>{let W=K.target;if(W._lastConnectionState!==W.connectionState){W._lastConnectionState=W.connectionState;let Y=new Event("connectionstatechange",K);W.dispatchEvent(Y)}return K},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly);return Z.apply(this,arguments)}})}function H$(J,Q){if(!J.RTCPeerConnection)return;if(Q.browser==="chrome"&&Q.version>=71)return;if(Q.browser==="safari"&&Q._safariVersion>=13.1)return;let $=J.RTCPeerConnection.prototype.setRemoteDescription;J.RTCPeerConnection.prototype.setRemoteDescription=function Z(K){if(K&&K.sdp&&K.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let W=K.sdp.split(`
`).filter((Y)=>{return Y.trim()!=="a=extmap-allow-mixed"}).join(`
`);if(J.RTCSessionDescription&&K instanceof J.RTCSessionDescription)arguments[0]=new J.RTCSessionDescription({type:K.type,sdp:W});else K.sdp=W}return $.apply(this,arguments)}}function z7(J,Q){if(!(J.RTCPeerConnection&&J.RTCPeerConnection.prototype))return;let $=J.RTCPeerConnection.prototype.addIceCandidate;if(!$||$.length===0)return;J.RTCPeerConnection.prototype.addIceCandidate=function Z(){if(!arguments[0]){if(arguments[1])arguments[1].apply(null);return Promise.resolve()}if((Q.browser==="chrome"&&Q.version<78||Q.browser==="firefox"&&Q.version<68||Q.browser==="safari")&&arguments[0]&&arguments[0].candidate==="")return Promise.resolve();return $.apply(this,arguments)}}function C7(J,Q){if(!(J.RTCPeerConnection&&J.RTCPeerConnection.prototype))return;let $=J.RTCPeerConnection.prototype.setLocalDescription;if(!$||$.length===0)return;J.RTCPeerConnection.prototype.setLocalDescription=function Z(){let K=arguments[0]||{};if(typeof K!=="object"||K.type&&K.sdp)return $.apply(this,arguments);if(K={type:K.type,sdp:K.sdp},!K.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":K.type="offer";break;default:K.type="answer";break}if(K.sdp||K.type!=="offer"&&K.type!=="answer")return $.apply(this,[K]);return(K.type==="offer"?this.createOffer:this.createAnswer).apply(this).then((Y)=>$.apply(this,[Y]))}}var aN=MW(rK());function ZH({window:J}={},Q={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let $=A7,Z=tX(J),K={browserDetails:Z,commonShim:tK,extractVersion:m6,disableLog:aX,disableWarnings:rX,sdp:aN};switch(Z.browser){case"chrome":if(!Q$||!J$||!Q.shimChrome)return $("Chrome shim is not included in this adapter release."),K;if(Z.version===null)return $("Chrome shim can not determine version, not shimming."),K;$("adapter.js shimming chrome."),K.browserShim=Q$,z7(J,Z),C7(J,Z),eQ(J,Z),zK(J,Z),J$(J,Z),CK(J,Z),SK(J,Z),PK(J,Z),TK(J,Z),jK(J,Z),I7(J,Z),Y$(J,Z),X$(J,Z),_7(J,Z),k7(J,Z),H$(J,Z);break;case"firefox":if(!K$||!Z$||!Q.shimFirefox)return $("Firefox shim is not included in this adapter release."),K;$("adapter.js shimming firefox."),K.browserShim=K$,z7(J,Z),C7(J,Z),$$(J,Z),Z$(J,Z),fK(J,Z),wK(J,Z),hK(J,Z),vK(J,Z),yK(J,Z),xK(J,Z),bK(J,Z),gK(J,Z),pK(J,Z),mK(J,Z),I7(J,Z),X$(J,Z),_7(J,Z),k7(J,Z);break;case"safari":if(!W$||!Q.shimSafari)return $("Safari shim is not included in this adapter release."),K;$("adapter.js shimming safari."),K.browserShim=W$,z7(J,Z),C7(J,Z),nK(J,Z),iK(J,Z),dK(J,Z),uK(J,Z),lK(J,Z),sK(J,Z),cK(J,Z),oK(J,Z),I7(J,Z),Y$(J,Z),_7(J,Z),k7(J,Z),H$(J,Z);break;default:$("Unsupported browser!");break}return K}var rN=ZH({window:typeof window==="undefined"?void 0:window}),eK=rN;function H6(J,Q,$,Z){Object.defineProperty(J,Q,{get:$,set:Z,enumerable:!0,configurable:!0})}class $W{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=(J)=>{let Q=[],$=J.byteLength,Z=Math.ceil($/this.chunkedMTU),K=0,W=0;while(W<$){let Y=Math.min($,W+this.chunkedMTU),H=J.slice(W,Y),U={__peerData:this._dataCount,n:K,data:H,total:Z};Q.push(U),W=Y,K++}return this._dataCount++,Q}}}function tN(J){let Q=0;for(let K of J)Q+=K.byteLength;let $=new Uint8Array(Q),Z=0;for(let K of J)$.set(K,Z),Z+=K.byteLength;return $}var JW=eK.default||eK,P7=new class{isWebRTCSupported(){return typeof RTCPeerConnection!=="undefined"}isBrowserSupported(){let J=this.getBrowser(),Q=this.getVersion();if(!this.supportedBrowsers.includes(J))return!1;if(J==="chrome")return Q>=this.minChromeVersion;if(J==="firefox")return Q>=this.minFirefoxVersion;if(J==="safari")return!this.isIOS&&Q>=this.minSafariVersion;return!1}getBrowser(){return JW.browserDetails.browser}getVersion(){return JW.browserDetails.version||0}isUnifiedPlanSupported(){let J=this.getBrowser(),Q=JW.browserDetails.version||0;if(J==="chrome"&&Q<this.minChromeVersion)return!1;if(J==="firefox"&&Q>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let $,Z=!1;try{$=new RTCPeerConnection,$.addTransceiver("audio"),Z=!0}catch(K){}finally{if($)$.close()}return Z}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator!=="undefined"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},eN=(J)=>{return!J||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(J)},WH=()=>Math.random().toString(36).slice(2),KH={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"};class YH extends $W{noop(){}blobToArrayBuffer(J,Q){let $=new FileReader;return $.onload=function(Z){if(Z.target)Q(Z.target.result)},$.readAsArrayBuffer(J),$}binaryStringToArrayBuffer(J){let Q=new Uint8Array(J.length);for(let $=0;$<J.length;$++)Q[$]=J.charCodeAt($)&255;return Q.buffer}isSecure(){return location.protocol==="https:"}constructor(...J){super(...J),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=KH,this.browser=P7.getBrowser(),this.browserVersion=P7.getVersion(),this.pack=AK,this.unpack=BK,this.supports=function(){let Q={browser:P7.isBrowserSupported(),webRTC:P7.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!Q.webRTC)return Q;let $;try{$=new RTCPeerConnection(KH),Q.audioVideo=!0;let Z;try{Z=$.createDataChannel("_PEERJSTEST",{ordered:!0}),Q.data=!0,Q.reliable=!!Z.ordered;try{Z.binaryType="blob",Q.binaryBlob=!P7.isIOS}catch(K){}}catch(K){}finally{if(Z)Z.close()}}catch(Z){}finally{if($)$.close()}return Q}(),this.validateId=eN,this.randomToken=WH}}var T9=new YH,JE="PeerJS: ";class XH{get logLevel(){return this._logLevel}set logLevel(J){this._logLevel=J}log(...J){if(this._logLevel>=3)this._print(3,...J)}warn(...J){if(this._logLevel>=2)this._print(2,...J)}error(...J){if(this._logLevel>=1)this._print(1,...J)}setLogFunction(J){this._print=J}_print(J,...Q){let $=[JE,...Q];for(let Z in $)if($[Z]instanceof Error)$[Z]="("+$[Z].name+") "+$[Z].message;if(J>=3)console.log(...$);else if(J>=2)console.warn("WARNING",...$);else if(J>=1)console.error("ERROR",...$)}constructor(){this._logLevel=0}}var hJ=new XH,ZW={},QE=Object.prototype.hasOwnProperty,_9="~";function T7(){}if(Object.create){if(T7.prototype=Object.create(null),!new T7().__proto__)_9=!1}function $E(J,Q,$){this.fn=J,this.context=Q,this.once=$||!1}function HH(J,Q,$,Z,K){if(typeof $!=="function")throw new TypeError("The listener must be a function");var W=new $E($,Z||J,K),Y=_9?_9+Q:Q;if(!J._events[Y])J._events[Y]=W,J._eventsCount++;else if(!J._events[Y].fn)J._events[Y].push(W);else J._events[Y]=[J._events[Y],W];return J}function U$(J,Q){if(--J._eventsCount===0)J._events=new T7;else delete J._events[Q]}function O9(){this._events=new T7,this._eventsCount=0}O9.prototype.eventNames=function J(){var Q=[],$,Z;if(this._eventsCount===0)return Q;for(Z in $=this._events)if(QE.call($,Z))Q.push(_9?Z.slice(1):Z);if(Object.getOwnPropertySymbols)return Q.concat(Object.getOwnPropertySymbols($));return Q};O9.prototype.listeners=function J(Q){var $=_9?_9+Q:Q,Z=this._events[$];if(!Z)return[];if(Z.fn)return[Z.fn];for(var K=0,W=Z.length,Y=new Array(W);K<W;K++)Y[K]=Z[K].fn;return Y};O9.prototype.listenerCount=function J(Q){var $=_9?_9+Q:Q,Z=this._events[$];if(!Z)return 0;if(Z.fn)return 1;return Z.length};O9.prototype.emit=function J(Q,$,Z,K,W,Y){var H=_9?_9+Q:Q;if(!this._events[H])return!1;var U=this._events[H],X=arguments.length,q,G;if(U.fn){if(U.once)this.removeListener(Q,U.fn,void 0,!0);switch(X){case 1:return U.fn.call(U.context),!0;case 2:return U.fn.call(U.context,$),!0;case 3:return U.fn.call(U.context,$,Z),!0;case 4:return U.fn.call(U.context,$,Z,K),!0;case 5:return U.fn.call(U.context,$,Z,K,W),!0;case 6:return U.fn.call(U.context,$,Z,K,W,Y),!0}for(G=1,q=new Array(X-1);G<X;G++)q[G-1]=arguments[G];U.fn.apply(U.context,q)}else{var N=U.length,O;for(G=0;G<N;G++){if(U[G].once)this.removeListener(Q,U[G].fn,void 0,!0);switch(X){case 1:U[G].fn.call(U[G].context);break;case 2:U[G].fn.call(U[G].context,$);break;case 3:U[G].fn.call(U[G].context,$,Z);break;case 4:U[G].fn.call(U[G].context,$,Z,K);break;default:if(!q)for(O=1,q=new Array(X-1);O<X;O++)q[O-1]=arguments[O];U[G].fn.apply(U[G].context,q)}}}return!0};O9.prototype.on=function J(Q,$,Z){return HH(this,Q,$,Z,!1)};O9.prototype.once=function J(Q,$,Z){return HH(this,Q,$,Z,!0)};O9.prototype.removeListener=function J(Q,$,Z,K){var W=_9?_9+Q:Q;if(!this._events[W])return this;if(!$)return U$(this,W),this;var Y=this._events[W];if(Y.fn){if(Y.fn===$&&(!K||Y.once)&&(!Z||Y.context===Z))U$(this,W)}else{for(var H=0,U=[],X=Y.length;H<X;H++)if(Y[H].fn!==$||K&&!Y[H].once||Z&&Y[H].context!==Z)U.push(Y[H]);if(U.length)this._events[W]=U.length===1?U[0]:U;else U$(this,W)}return this};O9.prototype.removeAllListeners=function J(Q){var $;if(Q){if($=_9?_9+Q:Q,this._events[$])U$(this,$)}else this._events=new T7,this._eventsCount=0;return this};O9.prototype.off=O9.prototype.removeListener;O9.prototype.addListener=O9.prototype.on;O9.prefixed=_9;O9.EventEmitter=O9;ZW=O9;var U6={};H6(U6,"ConnectionType",()=>x8);H6(U6,"PeerErrorType",()=>i0);H6(U6,"BaseConnectionErrorType",()=>QW);H6(U6,"DataConnectionErrorType",()=>KW);H6(U6,"SerializationType",()=>E$);H6(U6,"SocketEventType",()=>h8);H6(U6,"ServerMessageType",()=>F9);var x8=function(J){return J.Data="data",J.Media="media",J}({}),i0=function(J){return J.BrowserIncompatible="browser-incompatible",J.Disconnected="disconnected",J.InvalidID="invalid-id",J.InvalidKey="invalid-key",J.Network="network",J.PeerUnavailable="peer-unavailable",J.SslUnavailable="ssl-unavailable",J.ServerError="server-error",J.SocketError="socket-error",J.SocketClosed="socket-closed",J.UnavailableID="unavailable-id",J.WebRTC="webrtc",J}({}),QW=function(J){return J.NegotiationFailed="negotiation-failed",J.ConnectionClosed="connection-closed",J}({}),KW=function(J){return J.NotOpenYet="not-open-yet",J.MessageToBig="message-too-big",J}({}),E$=function(J){return J.Binary="binary",J.BinaryUTF8="binary-utf8",J.JSON="json",J.None="raw",J}({}),h8=function(J){return J.Message="message",J.Disconnected="disconnected",J.Error="error",J.Close="close",J}({}),F9=function(J){return J.Heartbeat="HEARTBEAT",J.Candidate="CANDIDATE",J.Offer="OFFER",J.Answer="ANSWER",J.Open="OPEN",J.Error="ERROR",J.IdTaken="ID-TAKEN",J.InvalidKey="INVALID-KEY",J.Leave="LEAVE",J.Expire="EXPIRE",J}({}),UH="1.5.5";class qH extends ZW.EventEmitter{constructor(J,Q,$,Z,K,W=5000){super(),this.pingInterval=W,this._disconnected=!0,this._messagesQueue=[];let Y=J?"wss://":"ws://";this._baseUrl=Y+Q+":"+$+Z+"peerjs?key="+K}start(J,Q){this._id=J;let $=`${this._baseUrl}&id=${J}&token=${Q}`;if(!!this._socket||!this._disconnected)return;this._socket=new WebSocket($+"&version="+UH),this._disconnected=!1,this._socket.onmessage=(Z)=>{let K;try{K=JSON.parse(Z.data),hJ.log("Server message received:",K)}catch(W){hJ.log("Invalid server message",Z.data);return}this.emit(h8.Message,K)},this._socket.onclose=(Z)=>{if(this._disconnected)return;hJ.log("Socket closed.",Z),this._cleanup(),this._disconnected=!0,this.emit(h8.Disconnected)},this._socket.onopen=()=>{if(this._disconnected)return;this._sendQueuedMessages(),hJ.log("Socket open"),this._scheduleHeartbeat()}}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){hJ.log("Cannot send heartbeat, because socket closed");return}let J=JSON.stringify({type:F9.Heartbeat});this._socket.send(J),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let J=[...this._messagesQueue];this._messagesQueue=[];for(let Q of J)this.send(Q)}send(J){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(J);return}if(!J.type){this.emit(h8.Error,"Invalid message");return}if(!this._wsOpen())return;let Q=JSON.stringify(J);this._socket.send(Q)}close(){if(this._disconnected)return;this._cleanup(),this._disconnected=!0}_cleanup(){if(this._socket)this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0;clearTimeout(this._wsPingTimer)}}class WW{constructor(J){this.connection=J}startConnection(J){let Q=this._startPeerConnection();if(this.connection.peerConnection=Q,this.connection.type===x8.Media&&J._stream)this._addTracksToConnection(J._stream,Q);if(J.originator){let $=this.connection,Z={ordered:!!J.reliable},K=Q.createDataChannel($.label,Z);$._initializeDataChannel(K),this._makeOffer()}else this.handleSDP("OFFER",J.sdp)}_startPeerConnection(){hJ.log("Creating RTCPeerConnection.");let J=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(J),J}_setupListeners(J){let Q=this.connection.peer,$=this.connection.connectionId,Z=this.connection.type,K=this.connection.provider;hJ.log("Listening for ICE candidates."),J.onicecandidate=(W)=>{if(!W.candidate||!W.candidate.candidate)return;hJ.log(`Received ICE candidates for ${Q}:`,W.candidate),K.socket.send({type:F9.Candidate,payload:{candidate:W.candidate,type:Z,connectionId:$},dst:Q})},J.oniceconnectionstatechange=()=>{switch(J.iceConnectionState){case"failed":hJ.log("iceConnectionState is failed, closing connections to "+Q),this.connection.emitError(QW.NegotiationFailed,"Negotiation of connection to "+Q+" failed."),this.connection.close();break;case"closed":hJ.log("iceConnectionState is closed, closing connections to "+Q),this.connection.emitError(QW.ConnectionClosed,"Connection to "+Q+" closed."),this.connection.close();break;case"disconnected":hJ.log("iceConnectionState changed to disconnected on the connection with "+Q);break;case"completed":J.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",J.iceConnectionState)},hJ.log("Listening for data channel"),J.ondatachannel=(W)=>{hJ.log("Received data channel");let Y=W.channel;K.getConnection(Q,$)._initializeDataChannel(Y)},hJ.log("Listening for remote stream"),J.ontrack=(W)=>{hJ.log("Received remote stream");let Y=W.streams[0],H=K.getConnection(Q,$);if(H.type===x8.Media){let U=H;this._addStreamToMediaConnection(Y,U)}}}cleanup(){hJ.log("Cleaning up PeerConnection to "+this.connection.peer);let J=this.connection.peerConnection;if(!J)return;this.connection.peerConnection=null,J.onicecandidate=J.oniceconnectionstatechange=J.ondatachannel=J.ontrack=()=>{};let Q=J.signalingState!=="closed",$=!1,Z=this.connection.dataChannel;if(Z)$=!!Z.readyState&&Z.readyState!=="closed";if(Q||$)J.close()}async _makeOffer(){let J=this.connection.peerConnection,Q=this.connection.provider;try{let $=await J.createOffer(this.connection.options.constraints);if(hJ.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform==="function")$.sdp=this.connection.options.sdpTransform($.sdp)||$.sdp;try{await J.setLocalDescription($),hJ.log("Set localDescription:",$,`for:${this.connection.peer}`);let Z={sdp:$,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===x8.Data){let K=this.connection;Z={...Z,label:K.label,reliable:K.reliable,serialization:K.serialization}}Q.socket.send({type:F9.Offer,payload:Z,dst:this.connection.peer})}catch(Z){if(Z!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer")Q.emitError(i0.WebRTC,Z),hJ.log("Failed to setLocalDescription, ",Z)}}catch($){Q.emitError(i0.WebRTC,$),hJ.log("Failed to createOffer, ",$)}}async _makeAnswer(){let J=this.connection.peerConnection,Q=this.connection.provider;try{let $=await J.createAnswer();if(hJ.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform==="function")$.sdp=this.connection.options.sdpTransform($.sdp)||$.sdp;try{await J.setLocalDescription($),hJ.log("Set localDescription:",$,`for:${this.connection.peer}`),Q.socket.send({type:F9.Answer,payload:{sdp:$,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(Z){Q.emitError(i0.WebRTC,Z),hJ.log("Failed to setLocalDescription, ",Z)}}catch($){Q.emitError(i0.WebRTC,$),hJ.log("Failed to create answer, ",$)}}async handleSDP(J,Q){Q=new RTCSessionDescription(Q);let $=this.connection.peerConnection,Z=this.connection.provider;hJ.log("Setting remote description",Q);let K=this;try{if(await $.setRemoteDescription(Q),hJ.log(`Set remoteDescription:${J} for:${this.connection.peer}`),J==="OFFER")await K._makeAnswer()}catch(W){Z.emitError(i0.WebRTC,W),hJ.log("Failed to setRemoteDescription, ",W)}}async handleCandidate(J){hJ.log("handleCandidate:",J);try{await this.connection.peerConnection.addIceCandidate(J),hJ.log(`Added ICE candidate for:${this.connection.peer}`)}catch(Q){this.connection.provider.emitError(i0.WebRTC,Q),hJ.log("Failed to handleCandidate, ",Q)}}_addTracksToConnection(J,Q){if(hJ.log(`add tracks from stream ${J.id} to peer connection`),!Q.addTrack)return hJ.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");J.getTracks().forEach(($)=>{Q.addTrack($,J)})}_addStreamToMediaConnection(J,Q){hJ.log(`add stream ${J.id} to media connection ${Q.connectionId}`),Q.addStream(J)}}class YW extends ZW.EventEmitter{emitError(J,Q){hJ.error("Error:",Q),this.emit("error",new GH(`${J}`,Q))}}class GH extends Error{constructor(J,Q){if(typeof Q==="string")super(Q);else{super();Object.assign(this,Q)}this.type=J}}class XW extends YW{get open(){return this._open}constructor(J,Q,$){super(),this.peer=J,this.provider=Q,this.options=$,this._open=!1,this.metadata=$.metadata}}class G$ extends XW{static#J=this.ID_PREFIX="mc_";get type(){return x8.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(J,Q,$){super(J,Q,$);if(this._localStream=this.options._stream,this.connectionId=this.options.connectionId||G$.ID_PREFIX+T9.randomToken(),this._negotiator=new WW(this),this._localStream)this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(J){this.dataChannel=J,this.dataChannel.onopen=()=>{hJ.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{hJ.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(J){hJ.log("Receiving stream",J),this._remoteStream=J,super.emit("stream",J)}handleMessage(J){let{type:Q,payload:$}=J;switch(J.type){case F9.Answer:this._negotiator.handleSDP(Q,$.sdp),this._open=!0;break;case F9.Candidate:this._negotiator.handleCandidate($.candidate);break;default:hJ.warn(`Unrecognized message type:${Q} from peer:${this.peer}`);break}}answer(J,Q={}){if(this._localStream){hJ.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}if(this._localStream=J,Q&&Q.sdpTransform)this.options.sdpTransform=Q.sdpTransform;this._negotiator.startConnection({...this.options._payload,_stream:J});let $=this.provider._getMessages(this.connectionId);for(let Z of $)this.handleMessage(Z);this._open=!0}close(){if(this._negotiator)this._negotiator.cleanup(),this._negotiator=null;if(this._localStream=null,this._remoteStream=null,this.provider)this.provider._removeConnection(this),this.provider=null;if(this.options&&this.options._stream)this.options._stream=null;if(!this.open)return;this._open=!1,super.emit("close")}}class NH{constructor(J){this._options=J}_buildRequest(J){let Q=this._options.secure?"https":"http",{host:$,port:Z,path:K,key:W}=this._options,Y=new URL(`${Q}://${$}:${Z}${K}${W}/${J}`);return Y.searchParams.set("ts",`${Date.now()}${Math.random()}`),Y.searchParams.set("version",UH),fetch(Y.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let J=await this._buildRequest("id");if(J.status!==200)throw new Error(`Error. Status:${J.status}`);return J.text()}catch(J){hJ.error("Error retrieving ID",J);let Q="";if(this._options.path==="/"&&this._options.host!==T9.CLOUD_HOST)Q=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer.";throw new Error("Could not get an ID from the server."+Q)}}async listAllPeers(){try{let J=await this._buildRequest("peers");if(J.status!==200){if(J.status===401){let Q="";if(this._options.host===T9.CLOUD_HOST)Q="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.";else Q="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.";throw new Error("It doesn't look like you have permission to list peers IDs. "+Q)}throw new Error(`Error. Status:${J.status}`)}return J.json()}catch(J){throw hJ.error("Error retrieving list peers",J),new Error("Could not get list peers from the server."+J)}}}class N$ extends XW{static#J=this.ID_PREFIX="dc_";static#Q=this.MAX_BUFFERED_AMOUNT=8388608;get type(){return x8.Data}constructor(J,Q,$){super(J,Q,$);this.connectionId=this.options.connectionId||N$.ID_PREFIX+WH(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new WW(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(J){this.dataChannel=J,this.dataChannel.onopen=()=>{hJ.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=(Q)=>{hJ.log(`DC#${this.connectionId} dc onmessage:`,Q.data)},this.dataChannel.onclose=()=>{hJ.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(J){if(J?.flush){this.send({__peerData:{type:"close"}});return}if(this._negotiator)this._negotiator.cleanup(),this._negotiator=null;if(this.provider)this.provider._removeConnection(this),this.provider=null;if(this.dataChannel)this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null;if(!this.open)return;this._open=!1,super.emit("close")}send(J,Q=!1){if(!this.open){this.emitError(KW.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(J,Q)}async handleMessage(J){let Q=J.payload;switch(J.type){case F9.Answer:await this._negotiator.handleSDP(J.type,Q.sdp);break;case F9.Candidate:await this._negotiator.handleCandidate(Q.candidate);break;default:hJ.warn("Unrecognized message type:",J.type,"from peer:",this.peer);break}}}class F$ extends N${get bufferSize(){return this._bufferSize}_initializeDataChannel(J){super._initializeDataChannel(J),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",(Q)=>this._handleDataMessage(Q))}_bufferedSend(J){if(this._buffering||!this._trySend(J))this._buffer.push(J),this._bufferSize=this._buffer.length}_trySend(J){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>N$.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(J)}catch(Q){return hJ.error(`DC#:${this.connectionId} Error when sending:`,Q),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open)return;if(this._buffer.length===0)return;let J=this._buffer[0];if(this._trySend(J))this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer()}close(J){if(J?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...J){super(...J),this._buffer=[],this._bufferSize=0,this._buffering=!1}}class q$ extends F${close(J){super.close(J),this._chunkedData={}}constructor(J,Q,$){super(J,Q,$),this.chunker=new $W,this.serialization=E$.Binary,this._chunkedData={}}_handleDataMessage({data:J}){let Q=BK(J),$=Q.__peerData;if($){if($.type==="close"){this.close();return}this._handleChunk(Q);return}this.emit("data",Q)}_handleChunk(J){let Q=J.__peerData,$=this._chunkedData[Q]||{data:[],count:0,total:J.total};if($.data[J.n]=new Uint8Array(J.data),$.count++,this._chunkedData[Q]=$,$.total===$.count){delete this._chunkedData[Q];let Z=tN($.data);this._handleDataMessage({data:Z})}}_send(J,Q){let $=AK(J);if($ instanceof Promise)return this._send_blob($);if(!Q&&$.byteLength>this.chunker.chunkedMTU){this._sendChunks($);return}this._bufferedSend($)}async _send_blob(J){let Q=await J;if(Q.byteLength>this.chunker.chunkedMTU){this._sendChunks(Q);return}this._bufferedSend(Q)}_sendChunks(J){let Q=this.chunker.chunk(J);hJ.log(`DC#${this.connectionId} Try to send ${Q.length} chunks...`);for(let $ of Q)this.send($,!0)}}class EH extends F${_handleDataMessage({data:J}){super.emit("data",J)}_send(J,Q){this._bufferedSend(J)}constructor(...J){super(...J),this.serialization=E$.None}}class FH extends F${_handleDataMessage({data:J}){let Q=this.parse(this.decoder.decode(J)),$=Q.__peerData;if($&&$.type==="close"){this.close();return}this.emit("data",Q)}_send(J,Q){let $=this.encoder.encode(this.stringify(J));if($.byteLength>=T9.chunkedMTU){this.emitError(KW.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend($)}constructor(...J){super(...J),this.serialization=E$.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}}class S7 extends YW{static#J=this.DEFAULT_KEY="peerjs";get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let J=Object.create(null);for(let[Q,$]of this._connections)J[Q]=$;return J}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(J,Q){super(),this._serializers={raw:EH,json:FH,binary:q$,"binary-utf8":q$,default:q$},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let $;if(J&&J.constructor==Object)Q=J;else if(J)$=J.toString();if(Q={debug:0,host:T9.CLOUD_HOST,port:T9.CLOUD_PORT,path:"/",key:S7.DEFAULT_KEY,token:T9.randomToken(),config:T9.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...Q},this._options=Q,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/")this._options.host=window.location.hostname;if(this._options.path){if(this._options.path[0]!=="/")this._options.path="/"+this._options.path;if(this._options.path[this._options.path.length-1]!=="/")this._options.path+="/"}if(this._options.secure===void 0&&this._options.host!==T9.CLOUD_HOST)this._options.secure=T9.isSecure();else if(this._options.host==T9.CLOUD_HOST)this._options.secure=!0;if(this._options.logFunction)hJ.setLogFunction(this._options.logFunction);if(hJ.logLevel=this._options.debug||0,this._api=new NH(Q),this._socket=this._createServerConnection(),!T9.supports.audioVideo&&!T9.supports.data){this._delayedAbort(i0.BrowserIncompatible,"The current browser does not support WebRTC");return}if(!!$&&!T9.validateId($)){this._delayedAbort(i0.InvalidID,`ID "${$}" is invalid`);return}if($)this._initialize($);else this._api.retrieveId().then((Z)=>this._initialize(Z)).catch((Z)=>this._abort(i0.ServerError,Z))}_createServerConnection(){let J=new qH(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return J.on(h8.Message,(Q)=>{this._handleMessage(Q)}),J.on(h8.Error,(Q)=>{this._abort(i0.SocketError,Q)}),J.on(h8.Disconnected,()=>{if(this.disconnected)return;this.emitError(i0.Network,"Lost connection to server."),this.disconnect()}),J.on(h8.Close,()=>{if(this.disconnected)return;this._abort(i0.SocketClosed,"Underlying socket is already closed.")}),J}_initialize(J){this._id=J,this.socket.start(J,this._options.token)}_handleMessage(J){let{type:Q,payload:$,src:Z}=J;switch(Q){case F9.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case F9.Error:this._abort(i0.ServerError,$.msg);break;case F9.IdTaken:this._abort(i0.UnavailableID,`ID "${this.id}" is taken`);break;case F9.InvalidKey:this._abort(i0.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case F9.Leave:hJ.log(`Received leave message from ${Z}`),this._cleanupPeer(Z),this._connections.delete(Z);break;case F9.Expire:this.emitError(i0.PeerUnavailable,`Could not connect to peer ${Z}`);break;case F9.Offer:{let K=$.connectionId,W=this.getConnection(Z,K);if(W)W.close(),hJ.warn(`Offer received for existing Connection ID:${K}`);if($.type===x8.Media){let H=new G$(Z,this,{connectionId:K,_payload:$,metadata:$.metadata});W=H,this._addConnection(Z,W),this.emit("call",H)}else if($.type===x8.Data){let H=new this._serializers[$.serialization](Z,this,{connectionId:K,_payload:$,metadata:$.metadata,label:$.label,serialization:$.serialization,reliable:$.reliable});W=H,this._addConnection(Z,W),this.emit("connection",H)}else{hJ.warn(`Received malformed connection type:${$.type}`);return}let Y=this._getMessages(K);for(let H of Y)W.handleMessage(H);break}default:{if(!$){hJ.warn(`You received a malformed message from ${Z} of type ${Q}`);return}let K=$.connectionId,W=this.getConnection(Z,K);if(W&&W.peerConnection)W.handleMessage(J);else if(K)this._storeMessage(K,J);else hJ.warn("You received an unrecognized message:",J);break}}}_storeMessage(J,Q){if(!this._lostMessages.has(J))this._lostMessages.set(J,[]);this._lostMessages.get(J).push(Q)}_getMessages(J){let Q=this._lostMessages.get(J);if(Q)return this._lostMessages.delete(J),Q;return[]}connect(J,Q={}){if(Q={serialization:"default",...Q},this.disconnected){hJ.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(i0.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let $=new this._serializers[Q.serialization](J,this,Q);return this._addConnection(J,$),$}call(J,Q,$={}){if(this.disconnected){hJ.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(i0.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!Q){hJ.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let Z=new G$(J,this,{...$,_stream:Q});return this._addConnection(J,Z),Z}_addConnection(J,Q){if(hJ.log(`add connection ${Q.type}:${Q.connectionId} to peerId:${J}`),!this._connections.has(J))this._connections.set(J,[]);this._connections.get(J).push(Q)}_removeConnection(J){let Q=this._connections.get(J.peer);if(Q){let $=Q.indexOf(J);if($!==-1)Q.splice($,1)}this._lostMessages.delete(J.connectionId)}getConnection(J,Q){let $=this._connections.get(J);if(!$)return null;for(let Z of $)if(Z.connectionId===Q)return Z;return null}_delayedAbort(J,Q){setTimeout(()=>{this._abort(J,Q)},0)}_abort(J,Q){if(hJ.error("Aborting!"),this.emitError(J,Q),!this._lastServerId)this.destroy();else this.disconnect()}destroy(){if(this.destroyed)return;hJ.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close")}_cleanup(){for(let J of this._connections.keys())this._cleanupPeer(J),this._connections.delete(J);this.socket.removeAllListeners()}_cleanupPeer(J){let Q=this._connections.get(J);if(!Q)return;for(let $ of Q)$.close()}disconnect(){if(this.disconnected)return;let J=this.id;hJ.log(`Disconnect peer with ID:${J}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=J,this._id=null,this.emit("disconnected",J)}reconnect(){if(this.disconnected&&!this.destroyed)hJ.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");else if(!this.disconnected&&!this.open)hJ.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}listAllPeers(J=(Q)=>{}){this._api.listAllPeers().then((Q)=>J(Q)).catch((Q)=>this._abort(i0.ServerError,Q))}}(function(){let $=[{id:"plaza",name:"Площадь Капучино",x:0,z:0,color:"#e2a447",fog:1708070,radius:75},{id:"neon",name:"Ночной Неон-Сити",x:0,z:-135,color:"#22d3ee",fog:725036,radius:75},{id:"ice",name:"Ледяной Хребет",x:-135,z:0,color:"#7dd3fc",fog:859960,radius:75},{id:"volcano",name:"Долина Обжарки",x:135,z:0,color:"#fb923c",fog:2494216,radius:75},{id:"citadel",name:"Лапшичная Цитадель",x:0,z:145,color:"#ef4444",fog:2164242,radius:78}],Z={plaza_intro:[{who:"Бариста Капуч",role:"Хранитель Площади Капучино",text:"Жреба! Наконец-то ты прилетел на своём Samsung Galaxy Toilet! У нас беда мирового масштаба."},{who:"Бариста Капуч",role:"Хранитель Площади Капучино",text:"Злодей Зворочив захватил Южную Цитадель и выкрал три Кофейных Ядра, чтобы залить весь мир гигантской лапшой!"},{who:"Бариста Капуч",role:"Хранитель Площади Капучино",text:"Лети на Север в Ночной Неон-Сити и найди нашего хакера Кибер-Бина. Он поможет вернуть Ядро Скорости! (Открой карту клавишей M для быстрого перелёта.)"}],neon_intro:[{who:"Кибер-Бин",role:"Неоновый хакер-дрон",text:"Бип-боп! Привет, Жреба! Мои сканеры засекли Ядро Скорости прямо над небоскрёбами Неон-Сити."},{who:"Кибер-Бин",role:"Неоновый хакер-дрон",text:"Пролети сквозь 3 светящихся энергокольца в небе (Space — взлёт, Shift — турбо), чтобы зарядить стабилизатор!"}],neon_done:[{who:"Кибер-Бин",role:"Неоновый хакер-дрон",text:"Идеально! Ядро Скорости твоё — теперь твой Турбо-ускоритель работает на полную мощность!"},{who:"Кибер-Бин",role:"Неоновый хакер-дрон",text:"Держи курс на Запад, к Ледяному Хребту. Леди Фрост ждёт тебя у хрустального озера!"}],ice_intro:[{who:"Леди Фрост",role:"Хранительница Ледяного Хребта",text:"Добро пожаловать в морозные пики, Жреба. Приспешники Зворочива расставили здесь 3 ледяных Лапше-Тотема."},{who:"Леди Фрост",role:"Хранительница Ледяного Хребта",text:"Разбей все 3 тотема выстрелами горячего кофе (клавиша F или клик мышью) и получишь Ядро Льда с Кофейным Щитом!"}],ice_done:[{who:"Леди Фрост",role:"Хранительница Ледяного Хребта",text:"Тотемы разрушены! Ядро Льда активировало твой 3D Кофейный Щит (клавиша 3 или Q)."},{who:"Леди Фрост",role:"Хранительница Ледяного Хребта",text:"Теперь лети на Восток, в Долину Обжарки. Мастер Эспрессо выкует для тебя последнее оружие!"}],volcano_intro:[{who:"Мастер Эспрессо",role:"Кузнец Долины Обжарки",text:"Ха! Славный реактивный агрегат, Жреба! Но против Зворочива одних стаканчиков мало."},{who:"Мастер Эспрессо",role:"Кузнец Долины Обжарки",text:"Подлети и зажги 3 вулканические жаровни в долине (клавиша E рядом с жаровней или пролети сквозь них), чтобы пробудить Ядро Пламени!"}],volcano_done:[{who:"Мастер Эспрессо",role:"Кузнец Долины Обжарки",text:"Мощь вулкана в твоих очках! Ты открыл Двойной Красный Лазер из глаз (клавиша 2 или R)!"},{who:"Мастер Эспрессо",role:"Кузнец Долины Обжарки",text:"Все 3 Ядра собраны! Лети на Юг в Лапшичную Цитадель и останови Босса Зворочива раз и навсегда!"}],boss_intro:[{who:"Босс Зворочив",role:"Повелитель Спагетти",text:"ААААА! ТЫ ВСЁ-ТАКИ ДОБРАЛСЯ ДО МОЕЙ ЦИТАДЕЛИ, ЖРЕБА?!"},{who:"Босс Зворочив",role:"Повелитель Спагетти",text:"НЕ БЫВАТЬ КОФЕ В ЭТОМ МИРЕ! ПОПРОБУЙ МОИ ГИГАНТСКИЕ СПАГЕТТИ И БОЛОНЬЕЗЕ-МЕТЕОРЫ!"}],boss_victory:[{who:"Бариста Капуч",role:"Хранитель Площади Капучино",text:"НЕВЕРОЯТНО! Босс Зворочив повержен, а Кофейные Ядра вернули гармонию во все пять земель!"},{who:"Бариста Капуч",role:"Хранитель Площади Капучино",text:"Ты получил +1 500 монет в основной профиль! Теперь открыт свободный режим: исследуй 3D-мир, собирай золотые чашки или сразись со Зворочивым снова!"}]},K={chapter:1,talkedPlaza:!1,talkedNeon:!1,talkedIce:!1,talkedVolcano:!1,ringsCleared:[!1,!1,!1],totemsCleared:[!1,!1,!1],braziersCleared:[!1,!1,!1],cores:{speed:!1,ice:!1,flame:!1},goldenCups:[],bossDefeated:!1,bossWins:0};for(let B=0;B<15;B++)K.goldenCups.push(!1);function W(){try{let B=localStorage.getItem("schreba_openworld_v1");if(!B)return;let z=JSON.parse(B);if(!z||typeof z!=="object")return;if(typeof z.chapter==="number")K.chapter=Math.max(1,Math.min(6,z.chapter));if(K.talkedPlaza=!!z.talkedPlaza,K.talkedNeon=!!z.talkedNeon,K.talkedIce=!!z.talkedIce,K.talkedVolcano=!!z.talkedVolcano,Array.isArray(z.ringsCleared)&&z.ringsCleared.length===3)K.ringsCleared=z.ringsCleared.map(Boolean);if(Array.isArray(z.totemsCleared)&&z.totemsCleared.length===3)K.totemsCleared=z.totemsCleared.map(Boolean);if(Array.isArray(z.braziersCleared)&&z.braziersCleared.length===3)K.braziersCleared=z.braziersCleared.map(Boolean);if(z.cores)K.cores.speed=!!z.cores.speed,K.cores.ice=!!z.cores.ice,K.cores.flame=!!z.cores.flame;if(Array.isArray(z.goldenCups)&&z.goldenCups.length===15)K.goldenCups=z.goldenCups.map(Boolean);if(K.bossDefeated=!!z.bossDefeated,typeof z.bossWins==="number")K.bossWins=z.bossWins}catch(B){}}function Y(){try{localStorage.setItem("schreba_openworld_v1",JSON.stringify(K))}catch(B){}}function H(B){try{let z=localStorage.getItem("schreba_progress_v1"),d=z?JSON.parse(z):{coins:1000};d.coins=Math.floor((Number(d.coins)||1000)+B),localStorage.setItem("schreba_progress_v1",JSON.stringify(d))}catch(z){}}W();let U=new URLSearchParams(window.location.search),X={enabled:U.get("mp")==="host"||U.get("mp")==="join",isHost:U.get("mp")==="host",code:(U.get("code")||"").replace(/\D/g,"").slice(0,4),mode:U.get("mode")==="coop"?"coop":"pvp",nick:(U.get("nick")||"Игрок").trim().slice(0,16)||"Игрок",peer:null,moveConn:null,evConn:null,connected:!1,matchStarted:!1,helloAck:!1,pingMs:0,pingAcc:0,helloAcc:0,myKills:0,remoteKills:0,respawnT:0,sendAcc:0,remote:{nick:"Друг",hp:100,maxHp:100,hasPos:!1,targetPos:new x(2.5,2.5,10),targetYaw:Math.PI/2,yaw:Math.PI/2,fwd:0,right:0,turbo:!1,laser:!1,shield:!1,alive:!0}};if(X.enabled)K.cores.speed=!0,K.cores.ice=!0,K.cores.flame=!0;function q(B,z,d){let n=document.createElement("canvas");n.width=256,n.height=72;let XJ=new Q6(n);XJ.colorSpace=t8;let JJ=new E7({map:XJ,transparent:!0,depthTest:!1}),RJ=new fQ(JJ);return RJ.scale.set(4.6,1.3,1),RJ.userData={canvas:n,tex:XJ,lastNick:"",lastHp:-1},G(RJ,B,z,d),RJ}function G(B,z,d,n){let XJ=B.userData,JJ=Math.max(0,Math.ceil(d));if(XJ.lastNick===z&&XJ.lastHp===JJ)return;XJ.lastNick=z,XJ.lastHp=JJ;let RJ=XJ.canvas.getContext("2d");RJ.clearRect(0,0,256,72),RJ.fillStyle="rgba(14, 6, 28, 0.82)",RJ.fillRect(16,6,224,58),RJ.strokeStyle="#38bdf8",RJ.lineWidth=3,RJ.strokeRect(16,6,224,58),RJ.fillStyle="#ffffff",RJ.font="800 22px Inter, Arial, sans-serif",RJ.textAlign="center",RJ.textBaseline="middle",RJ.fillText(z,128,26),RJ.fillStyle="rgba(255,255,255,0.18)",RJ.fillRect(34,44,188,12);let dJ=Math.max(0,Math.min(1,d/Math.max(1,n)));RJ.fillStyle=dJ>0.35?"#4ade80":"#fb7185",RJ.fillRect(34,44,188*dJ,12),XJ.tex.needsUpdate=!0}let N=null;function O(){try{let B=localStorage.getItem("schreba_progress_v1");if(B){let z=JSON.parse(B);if(z&&z.profile&&z.profile.music&&z.profile.music.sfx===!1)return!1}}catch(B){}return!0}function V(B){if(!O())return;try{let z=window.AudioContext||window.webkitAudioContext;if(!z)return;if(!N)N=new z;if(N.state==="suspended")N.resume();let d=N.currentTime,n=(XJ,JJ,RJ,dJ,R0,J0)=>{let Y0=N.createOscillator(),$0=N.createGain(),z0=d+(J0||0);if(Y0.type=dJ||"triangle",Y0.frequency.setValueAtTime(XJ,z0),JJ)Y0.frequency.exponentialRampToValueAtTime(JJ,z0+RJ);$0.gain.setValueAtTime(0.0001,z0),$0.gain.linearRampToValueAtTime(R0||0.08,z0+0.01),$0.gain.exponentialRampToValueAtTime(0.0001,z0+RJ),Y0.connect($0),$0.connect(N.destination),Y0.start(z0),Y0.stop(z0+RJ+0.02)};if(B==="shoot")n(420,720,0.1,"triangle",0.06);else if(B==="laser")n(820,240,0.25,"sawtooth",0.07);else if(B==="shield")n(440,960,0.2,"sine",0.08);else if(B==="ring")n(587,880,0.12,"triangle",0.08,0),n(880,1174,0.18,"triangle",0.08,0.07);else if(B==="cup")n(660,990,0.1,"sine",0.08,0),n(990,1320,0.14,"triangle",0.07,0.06);else if(B==="hit")n(260,150,0.08,"square",0.06);else if(B==="hurt")n(180,62,0.22,"sawtooth",0.1);else if(B==="talk")n(480,560,0.05,"sine",0.045);else if(B==="win")n(523,523,0.12,"triangle",0.09,0),n(659,659,0.12,"triangle",0.09,0.11),n(784,1046,0.3,"triangle",0.1,0.22)}catch(z){}}function A(B,z){let d=Math.hypot(B,z),n=Math.hypot(B,z+135),XJ=Math.hypot(B+135,z),JJ=Math.hypot(B-135,z),RJ=Math.hypot(B,z-145),dJ=Math.abs(B)<11&&z>-145&&z<155,R0=Math.abs(z)<11&&B>-145&&B<145,J0=Math.sin(B*0.032)*Math.cos(z*0.032)*3.8+Math.sin((B+z)*0.018)*2.2;if(B<-70)J0+=Math.max(0,(-B-70)*0.045);if(B>70)J0+=Math.max(0,(B-70)*0.035);let Y0=(z0,r0)=>Math.max(0,Math.min(1,(z0-r0)/26)),$0=1;if($0=Math.min($0,Y0(d,32)),$0=Math.min($0,Y0(n,36)),$0=Math.min($0,Y0(XJ,34)),$0=Math.min($0,Y0(JJ,34)),$0=Math.min($0,Y0(RJ,38)),dJ)$0=Math.min($0,Math.max(0,(Math.abs(B)-6)/5));if(R0)$0=Math.min($0,Math.max(0,(Math.abs(z)-6)/5));return J0*$0}function F(){let B=document.createElement("canvas");B.width=256,B.height=96;let z=B.getContext("2d");z.clearRect(0,0,256,96),z.fillStyle="#ffffff",z.font='900 34px "Montserrat", Arial, sans-serif',z.textAlign="center",z.textBaseline="middle",z.fillText("SAMSUNG",128,34),z.fillStyle="#e9d5ff",z.font='600 22px "Inter", Arial, sans-serif',z.fillText("Galaxy Toilet",128,68);let d=new Q6(B);return d.colorSpace=t8,d}function E(B){let z=document.createElement("canvas");z.width=128,z.height=256;let d=z.getContext("2d");d.fillStyle="#0e0a1f",d.fillRect(0,0,128,256);for(let XJ=10;XJ<246;XJ+=16)for(let JJ=10;JJ<118;JJ+=18){let RJ=(JJ*13+XJ*7)%11>3;d.fillStyle=RJ?B||"#38bdf8":"#1c1538",d.globalAlpha=RJ?0.45+(JJ+XJ)%5*0.11:0.7,d.fillRect(JJ,XJ,10,9)}d.globalAlpha=1;let n=new Q6(z);return n.wrapS=X7,n.wrapT=X7,n.colorSpace=t8,n}function _(){let B=document.createElement("canvas");B.width=128,B.height=128;let z=B.getContext("2d");z.fillStyle="#8f1d14",z.fillRect(0,0,128,128);for(let n=0;n<90;n++){let XJ=n*37%128,JJ=n*53%128,RJ=3+n%6;z.fillStyle=n%3===0?"#c8321e":n%3===1?"#5c120c":"#e0a952",z.beginPath(),z.arc(XJ,JJ,RJ,0,Math.PI*2),z.fill()}let d=new Q6(B);return d.colorSpace=t8,d}function k(){let B=new C0,z=new Q0({color:1117720,roughness:0.16,metalness:0.72}),d=new Q0({color:2366771,roughness:0.3,metalness:0.8}),n=new Q0({color:12616956,emissive:11032055,emissiveIntensity:2.2,roughness:0.2}),XJ=new Q0({color:9062182,roughness:0.78}),JJ=new Q0({color:16047816,roughness:0.75}),RJ=new Q0({color:15185560,roughness:0.82}),dJ=new Q0({color:14238495,roughness:0.65}),R0=new Q0({color:2497820,roughness:0.6}),J0=new Q0({color:460553,roughness:0.08,metalness:0.9,emissive:0,emissiveIntensity:0}),Y0=[new bJ(0,-0.75),new bJ(0.55,-0.68),new bJ(0.92,-0.35),new bJ(1.06,0.18),new bJ(1.02,0.56),new bJ(0.84,0.58),new bJ(0.75,0.15)],$0=new qJ(new O7(Y0,28),z);$0.scale.set(1,1,1.18),$0.position.y=0.25,B.add($0);let z0=new qJ(new N9(0.95,0.036,12,32),n);z0.rotation.x=Math.PI/2,z0.scale.set(1,1.16,1),z0.position.y=0.05,B.add(z0);let r0=new qJ(new N9(0.76,0.03,12,32),n);r0.rotation.x=Math.PI/2,r0.scale.set(1,1.15,1),r0.position.y=-0.22,B.add(r0);let G0=new C0;G0.position.set(0,1.45,0.88),G0.rotation.x=-0.14;let f0=new qJ(new w0(0.88,0.92,1.65,24,1,!1,-Math.PI*0.35,Math.PI*0.7),z);f0.scale.set(1,1,0.42),f0.rotation.y=Math.PI,G0.add(f0);let p0=new qJ(new N9(0.86,0.032,10,28,Math.PI),n);p0.position.set(0,0.18,-0.05),p0.scale.set(1,1.25,1),G0.add(p0),B.add(G0);let S9=new qJ(new d0(0.78,0.14,0.42),d);S9.position.set(0,0.82,-0.82),S9.rotation.x=0.32,B.add(S9);let r9=new qJ(new d0(0.68,0.04,0.3),n);r9.position.set(0,0.88,-0.82),r9.rotation.x=0.32,B.add(r9);let j9=new b0({map:F(),transparent:!0}),t9=new qJ(new I8(1.12,0.42),j9);t9.position.set(0,0.36,-1.25),t9.rotation.y=Math.PI,B.add(t9);let e9=[];for(let H9 of[-1,1]){let _0=new C0;_0.position.set(H9*1.12,0.12,0.25),_0.rotation.z=H9*-0.25,_0.rotation.x=0.25;let B9=new qJ(new w0(0.24,0.32,0.88,16),d);B9.rotation.x=Math.PI/2,_0.add(B9);let U8=new qJ(new N9(0.28,0.035,10,20),n);U8.position.z=0.42,_0.add(U8);let BH=new b0({color:15235577,transparent:!0,opacity:0.88}),l7=new qJ(new x9(0.25,1.15,12),BH);l7.rotation.x=Math.PI/2,l7.position.z=0.96,_0.add(l7);let AH=new b0({color:16777215,transparent:!0,opacity:0.95}),B$=new qJ(new x9(0.13,0.72,10),AH);B$.rotation.x=Math.PI/2,B$.position.z=0.78,_0.add(B$),e9.push(l7),B.add(_0)}let g9=new C0;g9.position.set(0,1.05,-0.58),g9.rotation.x=0.55;let D$=new qJ(new N9(0.28,0.045,10,22),z);g9.add(D$);let u8=new qJ(new w0(0.08,0.08,0.06,12),d);u8.rotation.x=Math.PI/2,g9.add(u8),B.add(g9);let w9=new C0;w9.position.set(0,0.92,0.06);let m7=new qJ(new A8(0.34,0.34,8,16),dJ);w9.add(m7);for(let H9 of[-1,1]){let _0=new qJ(new d0(0.08,0.44,0.36),R0);_0.position.set(H9*0.16,0.06,-0.02),w9.add(_0);let B9=new qJ(new A8(0.09,0.36,6,10),dJ);B9.position.set(H9*0.28,0.06,-0.28),B9.rotation.x=1.15,B9.rotation.z=H9*0.25,w9.add(B9);let U8=new qJ(new T0(0.1,10,10),XJ);U8.position.set(H9*0.24,0.13,-0.52),w9.add(U8)}let IJ=new C0;IJ.position.set(0,0.62,-0.02);let pJ=new qJ(new T0(0.46,20,18),XJ);pJ.scale.set(1.06,0.95,1),IJ.add(pJ);let m0=new qJ(new T0(0.34,16,14),JJ);m0.position.set(0,-0.1,-0.22),m0.scale.set(1.18,0.72,0.88),IJ.add(m0);let t0=new qJ(new T0(0.068,12,10),J0);t0.position.set(0,-0.06,-0.5),IJ.add(t0);let D9=[];for(let H9 of[-1,1]){let _0=new C0;_0.position.set(H9*0.34,0.28,0.02),_0.rotation.z=H9*-0.42,_0.rotation.y=H9*-0.18;let B9=new qJ(new x9(0.28,0.78,14),XJ);B9.scale.set(1,1,0.38),B9.position.y=0.34,_0.add(B9);let U8=new qJ(new x9(0.18,0.58,12),RJ);U8.scale.set(1,1,0.28),U8.position.set(0,0.32,-0.06),_0.add(U8),D9.push(_0),IJ.add(_0)}let VH=[];for(let H9 of[-1,1]){let _0=new qJ(new T0(0.175,14,12),J0);_0.scale.set(1.12,0.9,0.34),_0.position.set(H9*0.2,0.06,-0.42),VH.push(_0),IJ.add(_0)}let VW=new qJ(new d0(0.16,0.035,0.04),d);VW.position.set(0,0.1,-0.46),IJ.add(VW),w9.add(IJ),B.add(w9);let LH=new b0({color:3718648,transparent:!0,opacity:0.22,wireframe:!1}),u7=new qJ(new T0(2.15,22,18),LH);u7.position.y=0.9,u7.visible=!1,B.add(u7);let N6=new C0;N6.position.set(0,1.58,-0.45);let MH=new b0({color:16720452,transparent:!0,opacity:0.9}),DH=new b0({color:16777215});for(let H9 of[-1,1]){let _0=new qJ(new w0(0.11,0.16,48,10),MH);_0.rotation.x=Math.PI/2,_0.position.set(H9*0.19,0,-24),N6.add(_0);let B9=new qJ(new w0(0.045,0.06,48,8),DH);B9.rotation.x=Math.PI/2,B9.position.set(H9*0.19,0,-24),N6.add(B9)}N6.visible=!1,B.add(N6);let LW=new k8(11032055,2.8,14);return LW.position.set(0,-0.6,0),B.add(LW),B.userData={flames:e9,wheelGroup:g9,headGroup:IJ,ears:D9,glassesMat:J0,shieldDome:u7,laserGroup:N6},B}function I(){let B=new C0,z=new Q0({color:15114076,roughness:0.62}),d=new Q0({color:16041835,roughness:0.48}),n=new Q0({map:_(),roughness:0.25,metalness:0.1}),XJ=new Q0({color:16777215,roughness:0.2}),JJ=new Q0({color:1707272,roughness:0.15}),RJ=new Q0({color:3868428,roughness:0.7}),dJ=new C0;B.add(dJ);let R0=new qJ(new T0(1.55,22,18),n);R0.scale.set(1.05,1.22,0.92),dJ.add(R0);for(let G0=0;G0<6;G0++){let f0=new qJ(new N9(1.48-Math.abs(G0-2.5)*0.1,0.11,8,24),d);f0.rotation.x=Math.PI/2+(G0%2===0?0.18:-0.18),f0.position.y=-0.9+G0*0.36,dJ.add(f0)}let J0=new C0;J0.position.set(0,2.35,0.18);let Y0=new qJ(new T0(1.38,24,20),z);Y0.scale.set(1.04,0.98,1),J0.add(Y0);for(let G0=0;G0<12;G0++){let f0=G0/12*Math.PI*2,p0=new qJ(new N9(0.45,0.11,8,16),d);p0.position.set(Math.cos(f0)*0.65,1.05+G0%2*0.14,Math.sin(f0)*0.55),p0.rotation.set(f0*0.5,f0,0.4),J0.add(p0)}for(let G0 of[-1,1]){let f0=new qJ(new T0(0.32,16,14),XJ);f0.position.set(G0*0.48,0.12,1.15),J0.add(f0);let p0=new qJ(new T0(0.16,12,10),JJ);p0.position.set(G0*0.45,0.1,1.38),J0.add(p0);let S9=new qJ(new A8(0.08,0.46,6,8),d);S9.position.set(G0*0.48,0.52,1.24),S9.rotation.z=G0*-0.35+Math.PI/2,J0.add(S9)}let $0=new qJ(new T0(0.17,12,10),z);$0.position.set(0,-0.1,1.38),J0.add($0);let z0=new qJ(new T0(0.42,16,12),RJ);z0.scale.set(1.05,1.15,0.55),z0.position.set(0,-0.58,1.18),J0.add(z0),dJ.add(J0);for(let G0 of[-1,1]){let f0=new qJ(new A8(0.42,1.15,8,12),z);f0.position.set(G0*1.95,1.25,0.2),f0.rotation.z=G0*-0.75,dJ.add(f0);let p0=new qJ(new T0(0.46,12,10),z);p0.position.set(G0*2.55,1.85,0.25),dJ.add(p0);let S9=new qJ(new w0(0.18,0.2,18,10),d);S9.position.set(G0*4.4,10.2,0.25),S9.rotation.z=G0*-0.22,dJ.add(S9);for(let j9=0;j9<3;j9++){let t9=new qJ(new w0(0.05,0.04,1.5+j9*0.35,6),d);t9.position.set(G0*(2.35+j9*0.18),0.95-j9*0.15,0.25),t9.rotation.z=G0*0.15,dJ.add(t9)}let r9=new qJ(new A8(0.48,1.1,8,12),z);r9.position.set(G0*0.85,-2.05,0.35),r9.rotation.x=-0.35,r9.rotation.z=G0*0.22,dJ.add(r9)}let r0=new k8(16729122,3.5,32);return r0.position.set(0,1,2),dJ.add(r0),B.userData={bodyPivot:dJ,sauceMat:n,pastaSkin:z},B}function P(){let B=new C0,z=new Q0({color:16446959,roughness:0.22}),d=new Q0({color:16043936,roughness:0.7}),n=new Q0({color:3875606,roughness:0.75}),XJ=new Q0({color:14853191,metalness:0.82,roughness:0.25}),JJ=new b0({color:16758531}),RJ=new qJ(new w0(0.52,0.72,1.35,18),n);RJ.position.y=0.85,B.add(RJ);let dJ=new qJ(new d0(0.36,0.14,0.14),XJ);dJ.position.set(0,1.4,0.52),B.add(dJ);let R0=new qJ(new w0(0.76,0.56,1.05,22),z);R0.position.y=2.05,B.add(R0);let J0=new qJ(new N9(0.32,0.08,10,18),z);J0.position.set(0.76,2.05,0),B.add(J0);let Y0=new qJ(new T0(0.68,18,12),d);Y0.scale.set(1,0.45,1),Y0.position.y=2.6,B.add(Y0);for(let G0 of[-1,1]){let f0=new qJ(new T0(0.11,10,10),JJ);f0.position.set(G0*0.25,2.08,0.65),B.add(f0)}let $0=new qJ(new w0(0.055,0.055,2.6,10),XJ);$0.position.set(-0.88,1.45,0.2),B.add($0);let z0=new qJ(new T0(0.22,14,12),JJ);z0.position.set(-0.88,2.82,0.2),B.add(z0);let r0=new k8(14853191,2.5,14);return r0.position.set(0,2.6,1),B.add(r0),B}function w(){let B=new C0,z=new Q0({color:1446436,metalness:0.85,roughness:0.18}),d=new b0({color:2282478}),n=new b0({color:6809849,transparent:!0,opacity:0.55,side:G9}),XJ=new qJ(new T0(0.85,20,18),z);XJ.scale.set(0.88,1.18,0.78),XJ.position.y=2,B.add(XJ);let JJ=new qJ(new d0(0.95,0.42,0.24),new Q0({color:400169,emissive:959977,emissiveIntensity:0.6}));JJ.position.set(0,2.1,0.58),B.add(JJ);for(let R0 of[-1,1]){let J0=new qJ(new d0(0.2,0.16,0.06),d);J0.position.set(R0*0.22,2.12,0.71),B.add(J0);let Y0=new qJ(new I8(1.1,0.55),n);Y0.position.set(R0*1.15,2.25,-0.15),Y0.rotation.y=R0*-0.4,Y0.rotation.z=R0*0.35,B.add(Y0)}let RJ=new qJ(new N9(1.35,0.04,10,32),d);RJ.rotation.x=Math.PI/2.4,RJ.position.y=1.95,B.add(RJ),B.userData.ring=RJ;let dJ=new k8(2282478,2.8,16);return dJ.position.set(0,2.2,1),B.add(dJ),B}function R(){let B=new C0,z=new Q0({color:14412542,roughness:0.55}),d=new Q0({color:3718648,emissive:165063,emissiveIntensity:0.45,roughness:0.18,transparent:!0,opacity:0.88}),n=new Q0({color:12248829,emissive:8246268,emissiveIntensity:1.2,roughness:0.1}),XJ=new qJ(new x9(0.88,1.95,8),d);XJ.position.y=1.05,B.add(XJ);let JJ=new qJ(new T0(0.52,18,16),z);JJ.position.y=2.28,B.add(JJ);for(let J0 of[-1,1]){let Y0=new qJ(new x9(0.22,0.65,8),z);Y0.position.set(J0*0.36,2.75,0),Y0.rotation.z=J0*-0.35,B.add(Y0);let $0=new qJ(new T0(0.08,10,10),n);$0.position.set(J0*0.19,2.32,0.46),B.add($0)}let RJ=new qJ(new g6(0.28,0),n);RJ.position.y=3.05,B.add(RJ),B.userData.crown=RJ;let dJ=new qJ(new w0(0.05,0.05,2.7,8),n);dJ.position.set(0.85,1.45,0.25),B.add(dJ);let R0=new k8(8246268,2.8,16);return R0.position.set(0,2.4,1),B.add(R0),B}function D(){let B=new C0,z=new Q0({color:2694168,roughness:0.82,metalness:0.35}),d=new Q0({color:13202498,roughness:0.32,metalness:0.85}),n=new b0({color:16739072}),XJ=new qJ(new d0(1.55,1.65,1.15),z);XJ.position.y=1.65,B.add(XJ);let JJ=new qJ(new T0(0.48,14,12),n);JJ.position.set(0,1.72,0.45),B.add(JJ),B.userData.core=JJ;for(let J0 of[-1,1]){let Y0=new qJ(new T0(0.5,12,10),d);Y0.position.set(J0*1.02,2.2,0),B.add(Y0);let $0=new qJ(new d0(0.48,1.25,0.48),z);$0.position.set(J0*1.12,1.42,0.15),B.add($0);let z0=new qJ(new d0(0.52,0.95,0.56),z);z0.position.set(J0*0.45,0.48,0),B.add(z0);let r0=new qJ(new w0(0.14,0.18,0.95,10),d);r0.position.set(J0*0.55,2.85,-0.32),B.add(r0)}let RJ=new qJ(new d0(0.86,0.72,0.8),d);RJ.position.y=2.82,B.add(RJ);let dJ=new qJ(new d0(0.64,0.18,0.1),n);dJ.position.set(0,2.84,0.39),B.add(dJ);let R0=new k8(16347926,3,18);return R0.position.set(0,2,1.2),B.add(R0),B}function j(B){let z=new C0,d=new Q0({color:B?16436245:9647082,emissive:B?14251782:8266446,emissiveIntensity:B?0.65:0.45,roughness:0.25,metalness:B?0.6:0.2}),n=new Q0({color:16777215,roughness:0.3}),XJ=new qJ(new w0(0.45,0.32,0.92,14),d);z.add(XJ);let JJ=new qJ(new w0(0.5,0.48,0.18,14),n);return JJ.position.y=0.52,z.add(JJ),z}function l(B){let z=new C0,d=new Q0({color:16638023,emissive:14251782,emissiveIntensity:0.4,roughness:0.4}),n=new Q0({color:14427686,emissive:10033947,emissiveIntensity:0.5,roughness:0.25});if(B){let XJ=new qJ(new T0(1.15,14,12),n);z.add(XJ);for(let JJ=0;JJ<3;JJ++){let RJ=new qJ(new N9(1.05,0.16,8,18),d);RJ.rotation.set(JJ*1.1,JJ*0.7,0),z.add(RJ)}}else{for(let JJ=-1;JJ<=1;JJ++){let RJ=new qJ(new w0(0.14,0.14,1.85,8),d);RJ.position.set(JJ*0.26,0,0),RJ.rotation.z=JJ*0.18,z.add(RJ)}let XJ=new qJ(new T0(0.28,10,8),n);z.add(XJ)}return z}let v=document.getElementById("worldCanvasWrap"),u=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)||navigator.maxTouchPoints>0&&window.innerWidth<1100,t=new DK({antialias:!u,powerPreference:"high-performance"});t.setPixelRatio(Math.min(window.devicePixelRatio||1,u?1.15:1.75)),t.setSize(window.innerWidth,window.innerHeight),t.toneMapping=W7,t.toneMappingExposure=1.15,v.appendChild(t.domElement);let T=new SQ;T.background=new rJ(1248036),T.fog=new N7(1248036,0.0042);let a=new I9(58,window.innerWidth/window.innerHeight,0.4,520),$J=new uQ(14202110,2496533,1.15);T.add($J);let m=new nQ(16773590,1.45);m.position.set(80,140,60),T.add(m);let VJ=new s0,o=new Float32Array(2700);for(let B=0;B<900;B++){let z=B*73.1%360*Math.PI/180,d=Math.acos(0.15+B*29.7%85/100),n=290+B%50;o[B*3]=n*Math.sin(d)*Math.cos(z),o[B*3+1]=n*Math.cos(d),o[B*3+2]=n*Math.sin(d)*Math.sin(z)}VJ.setAttribute("position",new h9(o,3));let ZJ=new hQ(VJ,new F7({color:16116735,size:1.8,transparent:!0,opacity:0.85}));T.add(ZJ);let FJ=new I8(440,440,96,96);FJ.rotateX(-Math.PI/2);let SJ=FJ.attributes.position,QJ=new Float32Array(SJ.count*3),GJ=new rJ;for(let B=0;B<SJ.count;B++){let z=SJ.getX(B),d=SJ.getZ(B),n=A(z,d);if(SJ.setY(B,n),Math.abs(z)<7&&d>-145&&d<155||Math.abs(d)<7&&z>-145&&z<145)GJ.setHex(3811876);else if(Math.hypot(z,d)<34)GJ.setHex(3811390);else if(d<-68)GJ.setHex(1446960);else if(z<-68)GJ.setHex(8176872);else if(z>68)GJ.setHex(3545105);else if(d>75)GJ.setHex(3018520);else GJ.setHex(2169134);QJ[B*3]=GJ.r,QJ[B*3+1]=GJ.g,QJ[B*3+2]=GJ.b}FJ.setAttribute("color",new h9(QJ,3)),FJ.computeVertexNormals();let vJ=new qJ(FJ,new Q0({vertexColors:!0,roughness:0.88,metalness:0.08}));T.add(vJ);let uJ=new b0({color:14853191,transparent:!0,opacity:0.65});for(let[B,z,d,n]of[[0,-68,0.5,130],[0,72,0.5,135],[-68,0,130,0.5],[68,0,130,0.5]]){let XJ=new qJ(new d0(d,0.14,n),uJ);XJ.position.set(B,0.12,z),T.add(XJ)}let gJ=new C0,jJ=new qJ(new $6(24,27,48),new b0({color:14853191,side:G9}));jJ.rotation.x=-Math.PI/2,jJ.position.y=0.12,gJ.add(jJ);let V0=new qJ(new w0(5.5,7.2,12,16),new Q0({color:2758715,roughness:0.4}));V0.position.set(0,6,-24),gJ.add(V0);let tJ=j(!0);tJ.scale.setScalar(8.5),tJ.position.set(0,16.5,-24),gJ.add(tJ),T.add(gJ);let eJ=E("#38bdf8"),k0=E("#e879f9");[[-28,-118,12,34,12],[28,-118,13,40,12],[-36,-145,14,48,14],[36,-145,14,44,14],[-22,-172,15,54,14],[22,-172,15,50,14],[0,-182,16,62,16]].forEach(([B,z,d,n,XJ],JJ)=>{let RJ=new Q0({map:JJ%2===0?eJ:k0,roughness:0.35}),dJ=new qJ(new d0(d,n,XJ),RJ);dJ.position.set(B,A(B,z)+n*0.5-1,z),T.add(dJ)});let S0=[];[[0,11,-112],[-18,16,-136],[18,14,-156]].forEach(([B,z,d],n)=>{let XJ=new b0({color:2282478}),JJ=new qJ(new N9(5.2,0.35,12,32),XJ);JJ.position.set(B,z,d),JJ.rotation.y=n===0?0:n===1?0.5:-0.5,T.add(JJ),S0.push({mesh:JJ,idx:n,pos:new x(B,z,d)})});let Z9=new Q0({color:8246268,emissive:165063,emissiveIntensity:0.35,roughness:0.12,transparent:!0,opacity:0.85});[[-115,-24,16],[-155,-28,22],[-162,12,26],[-125,32,18],[-150,34,20]].forEach(([B,z,d])=>{let n=new qJ(new x9(4.8,d,6),Z9);n.position.set(B,A(B,z)+d*0.5-1,z),T.add(n)});let v0=new qJ(new b6(24,32),new Q0({color:12248829,roughness:0.08,metalness:0.55}));v0.rotation.x=-Math.PI/2,v0.position.set(-135,0.14,0),T.add(v0);let g0=[];[[-122,-16],[-150,-8],[-132,20]].forEach(([B,z],d)=>{let n=new C0,XJ=A(B,z),JJ=new qJ(new w0(1.4,1.8,5.2,8),new Q0({color:16096779,emissive:11817737,emissiveIntensity:0.4}));JJ.position.y=2.6,n.add(JJ);let RJ=new qJ(new g6(2.6,0),Z9);RJ.position.y=3.2,n.add(RJ),n.position.set(B,XJ,z),T.add(n),g0.push({group:n,idx:d,hp:3,pos:new x(B,XJ+3,z)})});let X9=new b0({color:16733440}),V9=new qJ(new b6(22,28),X9);V9.rotation.x=-Math.PI/2,V9.position.set(135,0.15,0),T.add(V9);let b=[[118,-28,18],[156,-24,24],[164,18,22],[122,30,16]],z9=new Q0({color:2495762,roughness:0.9});b.forEach(([B,z,d])=>{let n=new qJ(new x9(7.5,d,7),z9);n.position.set(B,A(B,z)+d*0.5-1,z),T.add(n)});let E0=[];[[120,-14],[148,-12],[144,18]].forEach(([B,z],d)=>{let n=new C0,XJ=A(B,z),JJ=new qJ(new w0(2.2,1.3,2.4,12),z9);JJ.position.y=1.2,n.add(JJ);let RJ=new qJ(new x9(1.5,3.8,10),new b0({color:16739072}));RJ.position.y=3.6,RJ.visible=!1,n.add(RJ);let dJ=new qJ(new N9(2.6,0.16,8,20),new b0({color:16486972}));dJ.rotation.x=Math.PI/2,dJ.position.y=2.4,n.add(dJ),n.position.set(B,XJ,z),T.add(n),E0.push({group:n,flame:RJ,ring:dJ,idx:d,pos:new x(B,XJ+2.5,z)})});let _J=new Q0({color:2297113,roughness:0.7}),A0=new Q0({color:16041835,roughness:0.45});for(let B=0;B<8;B++){let z=B/8*Math.PI*2,d=Math.cos(z)*34,n=145+Math.sin(z)*34,XJ=new qJ(new w0(2.1,2.6,26,10),_J);XJ.position.set(d,12.5,n),T.add(XJ);let JJ=new qJ(new w0(0.28,0.28,34,8),A0);JJ.position.set(d*0.5,22,145+Math.sin(z)*17),JJ.rotation.z=Math.cos(z)*1.1,JJ.rotation.x=Math.sin(z)*1.1,T.add(JJ)}let lJ=new qJ(new $6(28,31,48),new b0({color:15680580,side:G9}));lJ.rotation.x=-Math.PI/2,lJ.position.set(0,0.16,145),T.add(lJ);let cJ=P();cJ.position.set(8,A(8,-10),-10),cJ.rotation.y=-0.6,T.add(cJ);let y0=w();y0.position.set(0,A(0,-135),-135),T.add(y0);let C=R();C.position.set(-135,A(-135,4),4),C.rotation.y=Math.PI*0.5,T.add(C);let L=D();L.position.set(135,A(135,4),4),L.rotation.y=-Math.PI*0.5,T.add(L);let g=I();g.position.set(0,11.5,160),g.rotation.y=Math.PI,T.add(g);let HJ=[{id:"barista",name:"Бариста Капуч",mesh:cJ,pos:new x(8,2,-10)},{id:"cyber",name:"Кибер-Бин",mesh:y0,pos:new x(0,2,-135)},{id:"frost",name:"Леди Фрост",mesh:C,pos:new x(-135,2,4)},{id:"master",name:"Мастер Эспрессо",mesh:L,pos:new x(135,2,4)}],OJ=[[-16,2.5,-14],[18,2.5,12],[0,5.5,24],[-14,3.5,-100],[16,4.5,-128],[0,8.5,-162],[-95,3.5,-8],[-145,3.5,-20],[-125,3.5,16],[95,3.5,8],[148,4.5,14],[130,5.5,-24],[-18,3.5,128],[18,3.5,128],[0,6.5,168]].map(([B,z,d],n)=>{let XJ=j(!0);XJ.scale.setScalar(1.35);let JJ=A(B,d)+z;return XJ.position.set(B,JJ,d),XJ.visible=!K.goldenCups[n],T.add(XJ),{mesh:XJ,idx:n,baseY:JJ,pos:new x(B,JJ,d)}}),LJ=new b0({color:16436245,transparent:!0,opacity:0.32,side:G9}),s=new qJ(new w0(1.1,2.2,65,12,1,!0),LJ);s.position.y=32,T.add(s);let r=k();r.position.set(0,2.5,12),T.add(r);let YJ=k(),f=q("Друг",100,100);f.position.set(0,3.45,0),YJ.add(f);let e=new qJ(new $6(1.5,2,28),new b0({color:3718648,side:G9,transparent:!0,opacity:0.85}));e.rotation.x=-Math.PI/2,e.position.y=-0.65,YJ.add(e),YJ.visible=!1,T.add(YJ);let i=[],S={pos:new x(0,2.5,12),vel:new x,yaw:0,hp:100,maxHp:100,shield:0,shieldT:0,laserT:0,laserTick:0,fireCd:0,laserCd:0,shieldCd:0,turboEnergy:100},WJ={yaw:0,pitch:0.28,dist:13.5,dragging:!1,lastX:0,lastY:0},EJ={},CJ={active:!1,dx:0,dy:0,id:null,cx:0,cy:0},PJ={up:!1,turbo:!1},BJ=[],yJ=[],UJ={active:!1,hp:800,maxHp:800,atkCd:1,bombCd:3.8,phase:1,hitFlash:0,swingT:0},AJ=[],L0=null,F0=!1,K9=!1,q6=document.getElementById("hudZone"),O$=document.getElementById("hudQuestTitle"),j7=document.getElementById("hudQuestDesc"),w7=document.getElementById("hudHpFill"),X8=document.getElementById("hudHpText"),d6=document.getElementById("hudTurboFill"),f7=document.getElementById("hudCups"),v7=document.getElementById("hudCores"),b8=document.getElementById("interactPrompt"),d9=document.getElementById("dialogueBox"),y7=document.getElementById("dlgWho"),g8=document.getElementById("dlgRole"),R$=document.getElementById("dlgText"),c9=document.getElementById("bossHud"),h7=document.getElementById("bossHpFill"),V$=document.getElementById("bossHpText"),p8=document.getElementById("mapModal"),x7=document.getElementById("pauseModal"),G6=document.getElementById("owToast"),M=document.getElementById("btnSkillLaser"),h=document.getElementById("btnSkillShield"),c=document.getElementById("radarCanvas"),y=c.getContext("2d"),p=document.getElementById("mpBanner"),DJ=document.getElementById("mpDot"),TJ=document.getElementById("mpModeTag"),MJ=document.getElementById("mpCodeTag"),kJ=document.getElementById("mpStatusText"),xJ=document.getElementById("questCard"),oJ=document.getElementById("btnMpCopy"),K0=document.getElementById("mpLobbyOverlay"),wJ=document.getElementById("mpLobbyModeLabel"),W0=document.getElementById("mpLobbyCode"),h0=document.getElementById("mpLobbyDot"),O0=document.getElementById("mpLobbyStatus"),M0=document.getElementById("btnLobbyCopy"),I0=document.getElementById("btnLobbyStart"),fJ=document.getElementById("btnLobbyLeave");function W9(B){if(X.moveConn&&X.moveConn.open)try{X.moveConn.send(B);return}catch(z){}if(X.evConn&&X.evConn.open)try{X.evConn.send(B)}catch(z){}}function nJ(B){if(X.evConn&&X.evConn.open)try{X.evConn.send(B);return}catch(z){}if(X.moveConn&&X.moveConn.open)try{X.moveConn.send(B)}catch(z){}}function Q9(){if(!X.enabled)return;if(p.classList.add("open"),xJ.style.display="none",MJ.textContent="#"+X.code,DJ.classList.toggle("ok",X.connected),h0)h0.classList.toggle("ok",X.connected);let B=X.mode==="coop"?"Против Босса (Кооператив)":"1 на 1 (Открытый мир)";if(wJ)wJ.textContent=B.toUpperCase();if(W0)W0.textContent=X.code;if(X.mode==="pvp")TJ.textContent="1 на 1 • Счёт "+X.myKills+" : "+X.remoteKills;else TJ.textContent="Кооператив vs Босс";let z=X.pingMs>0?" (пинг "+X.pingMs+" мс)":"",d;if(!X.connected)d=X.isHost?"Ожидание игрока (#"+X.code+")…":"Подключение к #"+X.code+"…";else d="Подключено: "+X.remote.nick+z;if(kJ.textContent=d,O0)O0.textContent=d;if(I0)if(X.isHost)I0.style.display="",I0.disabled=!X.connected,I0.classList.toggle("locked",!X.connected),I0.textContent=X.connected?"Начать матч ▶":"Ожидание второго игрока…";else I0.style.display="",I0.disabled=!0,I0.classList.add("locked"),I0.textContent=X.connected?"Ждём старт от хоста…":"Подключение к хосту…";if(K0)K0.classList.toggle("open",!X.matchStarted)}function l0(){if(!X.enabled)return;let B,z,d,n,XJ,JJ;if(X.mode==="coop")B=X.isHost?-2.2:2.2,z=122,d=Math.PI,n=X.isHost?2.2:-2.2,XJ=122,JJ=Math.PI,UJ.maxHp=1400,UJ.hp=1400,UJ.active=X.matchStarted,c9.classList.toggle("open",X.matchStarted);else B=X.isHost?-2.5:2.5,z=10,d=X.isHost?-Math.PI*0.5:Math.PI*0.5,n=X.isHost?2.5:-2.5,XJ=10,JJ=X.isHost?Math.PI*0.5:-Math.PI*0.5,UJ.active=!1,c9.classList.remove("open");let RJ=A(B,z)+2.2,dJ=A(n,XJ)+2.2;if(S.pos.set(B,RJ,z),S.yaw=d,WJ.yaw=d,S.vel.set(0,0,0),S.hp=S.maxHp,S.shield=0,X.remote.targetPos.set(n,dJ,XJ),X.remote.targetYaw=JJ,X.remote.yaw=JJ,!X.remote.hasPos)YJ.position.set(n,dJ,XJ),YJ.rotation.y=JJ}function a9(){nJ({t:"mv",x:+S.pos.x.toFixed(2),y:+S.pos.y.toFixed(2),z:+S.pos.z.toFixed(2),yaw:+S.yaw.toFixed(3),f:0,r:0,tb:!1,ls:!1,sh:!1,hp:Math.ceil(S.hp),maxHp:S.maxHp})}function b9(B){if(X.matchStarted=!0,l0(),X.mode==="coop")UJ.active=!0,c9.classList.add("open");if(YJ.visible=X.connected,Q9(),a9(),!B&&X.isHost)nJ({t:"startMatch",mode:X.mode});V("ring"),mJ(X.mode==="coop"?"Кооперативный бой против 3D Босса Зворочива начался!":"Матч 1 на 1 начался!")}function H8(B){if(!B||typeof B!=="object")return;if(B.t==="ping"){nJ({t:"pong",ts:B.ts});return}if(B.t==="pong"){if(typeof B.ts==="number")X.pingMs=Math.max(1,Math.min(999,Math.round(performance.now()-B.ts))),Q9();return}if(B.t==="mv"){let z=Math.max(A(B.x||0,B.z||0)+1.65,Number(B.y)||2.2);if(X.remote.targetPos.set(Number(B.x)||0,z,Number(B.z)||0),X.remote.targetYaw=Number(B.yaw)||0,!X.remote.hasPos)X.remote.hasPos=!0,YJ.position.copy(X.remote.targetPos),X.remote.yaw=X.remote.targetYaw,YJ.rotation.y=X.remote.yaw;if(X.remote.fwd=B.f||0,X.remote.right=B.r||0,X.remote.turbo=!!B.tb,X.remote.laser=!!B.ls,X.remote.shield=!!B.sh,typeof B.hp==="number")X.remote.hp=B.hp;if(typeof B.maxHp==="number")X.remote.maxHp=B.maxHp;if(YJ.visible=X.remote.alive,!X.isHost&&X.mode==="coop"&&typeof B.bhp==="number")g.position.set(B.bx,B.by,B.bz),UJ.hp=B.bhp,UJ.maxHp=B.bmax||1400,UJ.phase=B.bph||1,UJ.active=X.matchStarted&&UJ.hp>0,c9.classList.toggle("open",UJ.active);return}if(B.t==="hello"){if(X.remote.nick=String(B.nick||"Друг").slice(0,16),!X.isHost&&(B.mode==="coop"||B.mode==="pvp"))X.mode=B.mode,l0();if(X.connected=!0,YJ.visible=!0,G(f,X.remote.nick,X.remote.hp,X.remote.maxHp),Q9(),nJ({t:"helloAck",nick:X.nick,mode:X.mode,started:X.matchStarted}),a9(),!X.helloAck)X.helloAck=!0,mJ("Игрок "+X.remote.nick+" подключился!"),V("ring");return}if(B.t==="helloAck"){if(X.remote.nick=String(B.nick||"Друг").slice(0,16),!X.isHost&&(B.mode==="coop"||B.mode==="pvp"))X.mode=B.mode,l0();if(X.connected=!0,X.helloAck=!0,YJ.visible=!0,G(f,X.remote.nick,X.remote.hp,X.remote.maxHp),Q9(),a9(),!X.isHost&&B.started&&!X.matchStarted)b9(!0);return}if(B.t==="startMatch"){if(B.mode==="coop"||B.mode==="pvp")X.mode=B.mode;b9(!0);return}if(B.t==="shot"){let z=j(!1);z.position.set(B.x,B.y,B.z),T.add(z),i.push({mesh:z,vel:new x(B.vx,B.vy,B.vz),life:1.9});return}if(B.t==="hitPlayer"&&X.mode==="pvp"&&X.matchStarted&&X.respawnT<=0){let z=Math.max(1,Number(B.dmg)||15);if(S.shield>0){let d=Math.min(S.shield,z);S.shield-=d,z-=d}if(z>0)S.hp=Math.max(0,S.hp-z),V("hurt");if(S.hp<=0)X.remoteKills+=1,X.respawnT=3,Q9(),nJ({t:"killed"}),mJ("Вас победил "+X.remote.nick+"! Возрождение через 3 сек…");return}if(B.t==="killed"){X.myKills+=1,X.remote.alive=!1,YJ.visible=!1,Q9(),V("win"),mJ("Победа в стычке! Счёт "+X.myKills+" : "+X.remoteKills);return}if(B.t==="respawn"){X.remote.alive=!0,X.remote.hp=100,X.remote.targetPos.set(B.x,B.y,B.z),YJ.position.set(B.x,B.y,B.z),YJ.visible=!0;return}if(B.t==="bossDmg"&&X.isHost&&X.mode==="coop"&&UJ.active){M$(Number(B.dmg)||24);return}if(B.t==="bossNoodle"&&!X.isHost&&X.mode==="coop"){let z=l(!!B.bomb);z.position.set(B.x,B.y,B.z),T.add(z),yJ.push({mesh:z,vel:new x(B.vx,B.vy,B.vz),bomb:!!B.bomb,life:3.4});return}if(B.t==="bossWin"&&!X.isHost)UJ.active=!1,UJ.hp=0,c9.classList.remove("open"),yJ.forEach((z)=>T.remove(z.mesh)),yJ.length=0,H(1500),V("win"),mJ("Кооперативная победа! +1 500 монет!")}function X0(){if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(X.code).then(()=>mJ("Код "+X.code+" скопирован!"),()=>mJ("Код комнаты: "+X.code));else mJ("Код комнаты: "+X.code)}function a0(){if(!X.enabled||X.code.length!==4)return;if(l0(),Q9(),oJ)oJ.addEventListener("click",X0);if(M0)M0.addEventListener("click",X0);if(I0)I0.addEventListener("click",()=>{if(X.isHost&&X.connected)b9(!1)});if(fJ)fJ.addEventListener("click",()=>{if(X.peer)try{X.peer.destroy()}catch(JJ){}window.location.href="./schreba-game.html#rooms"});let B={debug:1,config:{iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:"stun:stun1.l.google.com:19302"},{urls:"stun:stun2.l.google.com:19302"}]}},z="schreba-openworld-3d-v2-"+X.code,d=X.isHost?new S7(z,B):new S7(void 0,B);X.peer=d;function n(JJ,RJ){if(X.connected=!0,Q9(),!RJ){if(nJ({t:"hello",nick:X.nick,mode:X.mode}),a9(),nJ({t:"ping",ts:performance.now()}),!X.isHost&&!X.moveConn&&X.peer&&!X.peer.destroyed)try{let dJ=X.peer.connect(z,{label:"move",reliable:!1,serialization:"json"});XJ(dJ)}catch(dJ){}}}function XJ(JJ){let RJ=JJ.label==="move";if(RJ)X.moveConn=JJ;else X.evConn=JJ;if(JJ.open)n(JJ,RJ);else JJ.on("open",()=>n(JJ,RJ));JJ.on("data",H8),JJ.on("close",()=>{if(RJ)X.moveConn=null;else X.evConn=null;if(!X.moveConn&&!X.evConn)X.connected=!1,X.helloAck=!1,X.pingMs=0,YJ.visible=!1,Q9(),mJ("Второй игрок отключился")})}d.on("open",()=>{if(X.isHost)Q9();else{if(kJ.textContent="Соединение с #"+X.code+"…",O0)O0.textContent="Соединение с #"+X.code+"…";let JJ=d.connect(z,{label:"events",reliable:!0,serialization:"json"});XJ(JJ)}}),d.on("connection",(JJ)=>{XJ(JJ)}),d.on("disconnected",()=>{if(!d.destroyed)try{d.reconnect()}catch(JJ){}}),d.on("error",(JJ)=>{let RJ=JJ&&JJ.type==="peer-unavailable"?"Комната #"+X.code+" не найдена":JJ&&JJ.type==="unavailable-id"?"Код #"+X.code+" занят, создайте новый":"Ошибка сети: "+(JJ&&JJ.type?JJ.type:"сбой");if(kJ.textContent=RJ,O0)O0.textContent=RJ;mJ(RJ)})}let L9=null;function mJ(B){if(G6.textContent=B,G6.classList.add("show"),L9)clearTimeout(L9);L9=setTimeout(()=>G6.classList.remove("show"),2600)}function D0(B,z){AJ=B.slice(),L0=z||null,C9()}function C9(){if(AJ.length===0){d9.classList.remove("open");let z=L0;if(L0=null,z)z();return}let B=AJ.shift();y7.textContent=B.who,g8.textContent=B.role,R$.textContent=B.text,d9.classList.add("open"),V("talk")}function b7(){if(K.chapter===1)return{title:"Глава 1: Площадь Капучино",desc:"Поговори с Баристой Капучем на площади [E]",target:HJ[0].pos,color:14853191};if(K.chapter===2){if(!K.talkedNeon)return{title:"Глава 2: Неоновый след",desc:"Лети на Север в Неон-Сити и найди Кибер-Бина [E]",target:HJ[1].pos,color:2282478};let B=K.ringsCleared.filter((d)=>!d).length,z=S0.find((d)=>!K.ringsCleared[d.idx]);return{title:"Глава 2: Энергокольца ("+(3-B)+"/3)",desc:"Пролети сквозь 3 светящихся кольца в небе Неон-Сити",target:z?z.pos:HJ[1].pos,color:2282478}}if(K.chapter===3){if(!K.talkedIce)return{title:"Глава 3: Холодная обжарка",desc:"Лети на Запад на Ледяной Хребет к Леди Фрост [E]",target:HJ[2].pos,color:8246268};let B=K.totemsCleared.filter((d)=>!d).length,z=g0.find((d)=>!K.totemsCleared[d.idx]);return{title:"Глава 3: Лапше-Тотемы ("+(3-B)+"/3)",desc:"Разбей 3 тотема выстрелами кофе [F / Клик]",target:z?z.pos:HJ[2].pos,color:8246268}}if(K.chapter===4){if(!K.talkedVolcano)return{title:"Глава 4: Кузница Эспрессо",desc:"Лети на Восток в Долину Обжарки к Мастеру Эспрессо [E]",target:HJ[3].pos,color:16486972};let B=K.braziersCleared.filter((d)=>!d).length,z=E0.find((d)=>!K.braziersCleared[d.idx]);return{title:"Глава 4: Жаровни ("+(3-B)+"/3)",desc:"Зажги 3 вулканические жаровни (подлети ближе)",target:z?z.pos:HJ[3].pos,color:16486972}}if(K.chapter===5)return{title:"Глава 5: Цитадель Спагетти",desc:UJ.active?"Победи 3D Босса Зворочива! Кофе [F], Лазер [2], Щит [3]":"Лети на Юг в Цитадель и сразись со Зворочивым!",target:new x(0,8,152),color:15680580};return{title:"Свободный режим 3D",desc:"Исследуй мир, собери 15 золотых чашек или сразись со Зворочивым на Юге!",target:null,color:16436245}}function c6(){S0.forEach((B)=>{B.mesh.visible=K.chapter>=2&&!K.ringsCleared[B.idx]}),g0.forEach((B)=>{B.group.visible=!K.totemsCleared[B.idx]}),E0.forEach((B)=>{B.flame.visible=!!K.braziersCleared[B.idx]}),OJ.forEach((B)=>{B.mesh.visible=!K.goldenCups[B.idx]})}c6();function L$(){if(S.fireCd>0||d9.classList.contains("open")||F0||K9)return;S.fireCd=0.28;let B=new x(-Math.sin(S.yaw),0,-Math.cos(S.yaw)).normalize();if(UJ.active){let n=g.position.clone().sub(S.pos);if(n.length()<75)B.copy(n.normalize())}let z=j(!1);z.position.copy(S.pos).add(new x(0,1,0)).addScaledVector(B,1.5),T.add(z);let d=B.multiplyScalar(58);if(BJ.push({mesh:z,vel:d,life:1.9}),X.enabled&&X.connected)nJ({t:"shot",x:z.position.x,y:z.position.y,z:z.position.z,vx:d.x,vy:d.y,vz:d.z});V("shoot")}function HW(){if(!K.cores.flame){mJ("Лазер откроется в Главе 4 (Долина Обжарки)");return}if(S.laserCd>0){mJ("Лазер перезаряжается ("+S.laserCd.toFixed(1)+"с)");return}S.laserT=2.6,S.laserCd=7.5,S.laserTick=0,V("laser"),mJ("Двойной Лазер из глаз!")}function UW(){if(!K.cores.ice){mJ("Щит откроется в Главе 3 (Ледяной Хребет)");return}if(S.shieldCd>0){mJ("Щит перезаряжается ("+S.shieldCd.toFixed(1)+"с)");return}S.shield=60,S.shieldT=5.5,S.shieldCd=9,S.hp=Math.min(S.maxHp,S.hp+20),V("shield"),mJ("Кофейный Щит +60 / +20 HP!")}function qW(){UJ.active=!0,UJ.hp=UJ.maxHp,UJ.atkCd=1.1,UJ.bombCd=3.5,UJ.phase=1,S.hp=S.maxHp,c9.classList.add("open")}function GW(){if(d9.classList.contains("open")){C9();return}if(F0||K9)return;for(let B of HJ)if(S.pos.distanceTo(B.pos)<13){if(B.id==="barista"){if(K.chapter===1)D0(Z.plaza_intro,()=>{K.talkedPlaza=!0,K.chapter=2,c6(),Y(),mJ("Глава 2 открыта: лети в Ночной Неон-Сити!")});else if(K.chapter>=6)mJ("Бариста Капуч: «Славная победа, Жреба! Исследуй мир!»");else mJ("Бариста Капуч: «Следуй за золотым лучом-маяком!»");return}if(B.id==="cyber"){if(K.chapter===2&&!K.talkedNeon)D0(Z.neon_intro,()=>{K.talkedNeon=!0,c6(),Y()});else mJ("Кибер-Бин: «Пролетай сквозь голубые кольца в небе!»");return}if(B.id==="frost"){if(K.chapter===3&&!K.talkedIce)D0(Z.ice_intro,()=>{K.talkedIce=!0,c6(),Y()});else mJ("Леди Фрост: «Разбей 3 Лапше-Тотема горячим кофе (F)!»");return}if(B.id==="master"){if(K.chapter===4&&!K.talkedVolcano)D0(Z.volcano_intro,()=>{K.talkedVolcano=!0,c6(),Y()});else mJ("Мастер Эспрессо: «Зажги все 3 вулканические жаровни!»");return}}if(K.chapter===6&&!UJ.active&&S.pos.distanceTo(new x(0,4,145))<28)D0(Z.boss_intro,qW)}function OH(B){let z=$.find((JJ)=>JJ.id===B);if(!z)return;let d=z.x,n=z.id==="citadel"?z.z-22:z.z+12;S.pos.set(d,A(d,n)+2.8,n),S.vel.set(0,0,0);let XJ=z.id==="citadel"?Math.PI:z.id==="ice"?Math.PI*0.5:z.id==="volcano"?-Math.PI*0.5:0;S.yaw=XJ,WJ.yaw=XJ,F0=!1,p8.classList.remove("open"),mJ("Перелёт: "+z.name),V("ring")}window.addEventListener("keydown",(B)=>{let z=B.code;if(EJ[z]=!0,z==="KeyE")B.preventDefault(),GW();else if(z==="KeyF")B.preventDefault(),L$();else if(z==="Digit2"||z==="KeyR")B.preventDefault(),HW();else if(z==="Digit3"||z==="KeyQ")B.preventDefault(),UW();else if(z==="KeyM")B.preventDefault(),F0=!F0,p8.classList.toggle("open",F0);else if(z==="Escape")if(F0)F0=!1,p8.classList.remove("open");else if(d9.classList.contains("open"))C9();else K9=!K9,x7.classList.toggle("open",K9)}),window.addEventListener("keyup",(B)=>{EJ[B.code]=!1}),t.domElement.addEventListener("pointerdown",(B)=>{if(B.button===0)WJ.dragging=!0,WJ.lastX=B.clientX,WJ.lastY=B.clientY}),window.addEventListener("pointermove",(B)=>{if(!WJ.dragging)return;let z=B.clientX-WJ.lastX,d=B.clientY-WJ.lastY;WJ.lastX=B.clientX,WJ.lastY=B.clientY,WJ.yaw-=z*0.0055,WJ.pitch=Math.max(0.08,Math.min(0.82,WJ.pitch+d*0.0045))}),window.addEventListener("pointerup",()=>{WJ.dragging=!1}),t.domElement.addEventListener("dblclick",()=>L$()),document.getElementById("btnBackModes").addEventListener("click",()=>{if(Y(),X.peer)try{X.peer.destroy()}catch(B){}window.location.href=X.enabled?"./schreba-game.html#rooms":"./schreba-game.html#modes"}),document.getElementById("btnOpenMap").addEventListener("click",()=>{F0=!F0,p8.classList.toggle("open",F0)}),document.getElementById("btnCloseMap").addEventListener("click",()=>{F0=!1,p8.classList.remove("open")}),document.querySelectorAll("[data-travel]").forEach((B)=>{B.addEventListener("click",()=>OH(B.getAttribute("data-travel")))}),document.getElementById("btnDlgNext").addEventListener("click",C9),document.getElementById("btnSkillCoffee").addEventListener("click",L$),M.addEventListener("click",HW),h.addEventListener("click",UW),document.getElementById("btnInteract").addEventListener("click",GW),document.getElementById("btnPauseResume").addEventListener("click",()=>{K9=!1,x7.classList.remove("open")}),document.getElementById("btnPauseReset").addEventListener("click",()=>{localStorage.removeItem("schreba_openworld_v1"),window.location.reload()}),document.getElementById("btnPauseExit").addEventListener("click",()=>{Y(),window.location.href="./schreba-game.html#modes"});let m8=document.getElementById("touchStick"),NW=document.getElementById("touchKnob");if(m8){m8.addEventListener("pointerdown",(z)=>{z.stopPropagation();let d=m8.getBoundingClientRect();CJ.active=!0,CJ.id=z.pointerId,CJ.cx=d.left+d.width*0.5,CJ.cy=d.top+d.height*0.5,m8.setPointerCapture(z.pointerId)}),m8.addEventListener("pointermove",(z)=>{if(!CJ.active||z.pointerId!==CJ.id)return;let d=38,n=z.clientX-CJ.cx,XJ=z.clientY-CJ.cy,JJ=Math.hypot(n,XJ);if(JJ>d)n=n/JJ*d,XJ=XJ/JJ*d;CJ.dx=n/d,CJ.dy=XJ/d,NW.style.transform="translate("+n+"px, "+XJ+"px)"});let B=()=>{CJ.active=!1,CJ.dx=0,CJ.dy=0,NW.style.transform="translate(0px, 0px)"};m8.addEventListener("pointerup",B),m8.addEventListener("pointercancel",B)}let g7=document.getElementById("btnTouchUp");if(g7)g7.addEventListener("pointerdown",(B)=>{B.stopPropagation(),PJ.up=!0}),g7.addEventListener("pointerup",()=>{PJ.up=!1}),g7.addEventListener("pointercancel",()=>{PJ.up=!1});let p7=document.getElementById("btnTouchTurbo");if(p7)p7.addEventListener("pointerdown",(B)=>{B.stopPropagation(),PJ.turbo=!0}),p7.addEventListener("pointerup",()=>{PJ.turbo=!1}),p7.addEventListener("pointercancel",()=>{PJ.turbo=!1});window.addEventListener("resize",()=>{a.aspect=window.innerWidth/window.innerHeight,a.updateProjectionMatrix(),t.setSize(window.innerWidth,window.innerHeight)});function RH(B){let{width:z,height:d}=c,n=z*0.5,XJ=d*0.5;y.clearRect(0,0,z,d),y.save(),y.beginPath(),y.arc(n,XJ,n-2,0,Math.PI*2),y.fillStyle="rgba(12, 6, 24, 0.84)",y.fill(),y.strokeStyle="rgba(226, 164, 71, 0.55)",y.lineWidth=2,y.stroke(),y.clip();let JJ=0.29;y.strokeStyle="rgba(255, 255, 255, 0.16)",y.lineWidth=2,y.beginPath(),y.moveTo(n,XJ-150*JJ),y.lineTo(n,XJ+150*JJ),y.moveTo(n-150*JJ,XJ),y.lineTo(n+150*JJ,XJ),y.stroke();for(let R0 of $){let J0=n+R0.x*JJ,Y0=XJ+R0.z*JJ;y.fillStyle=R0.color,y.beginPath(),y.arc(J0,Y0,5,0,Math.PI*2),y.fill()}if(B&&B.target){let R0=n+B.target.x*JJ,J0=XJ+B.target.z*JJ;y.strokeStyle="#fde047",y.lineWidth=2,y.beginPath(),y.arc(R0,J0,7+Math.sin(performance.now()*0.008)*2.5,0,Math.PI*2),y.stroke()}if(X.enabled&&X.connected&&X.remote.alive){let R0=n+YJ.position.x*JJ,J0=XJ+YJ.position.z*JJ;y.fillStyle="#38bdf8",y.beginPath(),y.arc(R0,J0,5.5,0,Math.PI*2),y.fill(),y.strokeStyle="#ffffff",y.lineWidth=1.5,y.stroke()}let RJ=n+S.pos.x*JJ,dJ=XJ+S.pos.z*JJ;y.save(),y.translate(RJ,dJ),y.rotate(-S.yaw),y.fillStyle="#ffffff",y.beginPath(),y.moveTo(0,-6),y.lineTo(4.5,5),y.lineTo(-4.5,5),y.closePath(),y.fill(),y.restore(),y.restore()}let EW=performance.now(),M9=0;function FW(B){requestAnimationFrame(FW);let z=Math.min(0.05,Math.max(0.001,(B-EW)/1000));if(EW=B,K9){t.render(T,a);return}if(M9+=z,S.fireCd>0)S.fireCd=Math.max(0,S.fireCd-z);if(S.laserCd>0)S.laserCd=Math.max(0,S.laserCd-z);if(S.shieldCd>0)S.shieldCd=Math.max(0,S.shieldCd-z);if(S.shieldT>0){if(S.shieldT=Math.max(0,S.shieldT-z),S.shieldT<=0)S.shield=0}let d=!d9.classList.contains("open")&&!F0&&(!X.enabled||X.matchStarted),n=0,XJ=0,JJ=0,RJ=!1;if(d){if(EJ.KeyW||EJ.ArrowUp)n+=1;if(EJ.KeyS||EJ.ArrowDown)n-=1;if(EJ.KeyD||EJ.ArrowRight)XJ+=1;if(EJ.KeyA||EJ.ArrowLeft)XJ-=1;if(CJ.active)XJ+=CJ.dx,n-=CJ.dy;if(EJ.Space||PJ.up)JJ+=1;if(EJ.KeyC)JJ-=1;RJ=(EJ.ShiftLeft||EJ.ShiftRight||PJ.turbo)&&S.turboEnergy>4}let dJ=RJ?K.cores.speed?1.95:1.55:1;if(RJ&&(Math.abs(n)>0.1||Math.abs(XJ)>0.1))S.turboEnergy=Math.max(0,S.turboEnergy-28*z);else S.turboEnergy=Math.min(100,S.turboEnergy+22*z);let R0=24*dJ,J0=Math.sin(WJ.yaw),Y0=Math.cos(WJ.yaw),$0=-J0*n+Y0*XJ,z0=-Y0*n-J0*XJ,r0=Math.hypot($0,z0);if(r0>0.05){let IJ=$0/Math.max(1,r0),pJ=z0/Math.max(1,r0);S.vel.x+=(IJ*R0-S.vel.x)*Math.min(1,z*7),S.vel.z+=(pJ*R0-S.vel.z)*Math.min(1,z*7);let t0=Math.atan2(-IJ,-pJ)-S.yaw;while(t0>Math.PI)t0-=Math.PI*2;while(t0<-Math.PI)t0+=Math.PI*2;S.yaw+=t0*Math.min(1,z*9)}else S.vel.x*=Math.pow(0.06,z),S.vel.z*=Math.pow(0.06,z);let G0=A(S.pos.x,S.pos.z)+1.85;if(JJ>0)S.vel.y+=(18-S.vel.y)*Math.min(1,z*6);else if(JJ<0)S.vel.y+=(-18-S.vel.y)*Math.min(1,z*6);else{let IJ=Math.max(G0,S.pos.y-3.2*z);S.vel.y+=((IJ-S.pos.y)*5-S.vel.y)*Math.min(1,z*5)}S.pos.addScaledVector(S.vel,z),S.pos.x=Math.max(-205,Math.min(205,S.pos.x)),S.pos.z=Math.max(-205,Math.min(205,S.pos.z));let f0=A(S.pos.x,S.pos.z)+1.65;if(S.pos.y<f0){if(S.pos.y=f0,S.vel.y<0)S.vel.y=0}if(S.pos.y>42)S.pos.y=42;r.position.copy(S.pos),r.position.y+=Math.sin(M9*3.8)*0.18,r.rotation.y=S.yaw,r.rotation.z=-XJ*0.16,r.rotation.x=n*0.1;let p0=r.userData,S9=(RJ?1.7:0.95)+Math.sin(M9*36)*0.18;if(p0.flames.forEach((IJ)=>IJ.scale.set(1,S9,1)),p0.wheelGroup.rotation.z=-XJ*0.5,p0.ears[0].rotation.z=0.42+Math.sin(M9*6)*0.05,p0.ears[1].rotation.z=-0.42-Math.sin(M9*6)*0.05,p0.shieldDome.visible=S.shield>0||S.shieldT>0,p0.laserGroup.visible=S.laserT>0,p0.glassesMat.emissive.setHex(S.laserT>0?16716083:0),p0.glassesMat.emissiveIntensity=S.laserT>0?2.5:0,S.laserT>0){if(S.laserT=Math.max(0,S.laserT-z),S.laserTick-=z,S.laserTick<=0){if(S.laserTick=0.14,UJ.active){let IJ=g.position.clone().sub(S.pos),pJ=new x(-Math.sin(S.yaw),0,-Math.cos(S.yaw));if(IJ.length()<62&&IJ.clone().setY(0).normalize().dot(pJ)>0.65)if(X.enabled&&!X.isHost)nJ({t:"bossDmg",dmg:24});else M$(24)}if(X.enabled&&X.connected&&X.mode==="pvp"&&X.remote.alive){let IJ=YJ.position.clone().sub(S.pos),pJ=new x(-Math.sin(S.yaw),0,-Math.cos(S.yaw));if(IJ.length()<52&&IJ.clone().setY(0).normalize().dot(pJ)>0.72)nJ({t:"hitPlayer",dmg:14}),V("hit")}g0.forEach((IJ)=>{if(K.totemsCleared[IJ.idx])return;if(S.pos.distanceTo(IJ.pos)<38)OW(IJ,2)})}}if(tJ.rotation.y=M9*0.45,y0.userData.ring)y0.userData.ring.rotation.z=M9*1.4;if(y0.position.y=A(0,-135)+Math.sin(M9*2.8)*0.35,C.userData.crown)C.userData.crown.rotation.y=M9*1.6;if(L.userData.core){let IJ=1+Math.sin(M9*5)*0.08;L.userData.core.scale.setScalar(IJ)}if(OJ.forEach((IJ)=>{if(K.goldenCups[IJ.idx])return;if(IJ.mesh.rotation.y=M9*2.2+IJ.idx,IJ.mesh.position.y=IJ.baseY+Math.sin(M9*3+IJ.idx)*0.45,S.pos.distanceTo(IJ.mesh.position)<4.2)K.goldenCups[IJ.idx]=!0,IJ.mesh.visible=!1,H(100),Y(),V("cup"),mJ("Золотой капучино! +100 монет ("+K.goldenCups.filter(Boolean).length+"/15)")}),K.chapter===2&&K.talkedNeon)S0.forEach((IJ)=>{if(K.ringsCleared[IJ.idx])return;if(IJ.mesh.rotation.z=M9*1.5,S.pos.distanceTo(IJ.pos)<6.4){K.ringsCleared[IJ.idx]=!0,IJ.mesh.visible=!1,V("ring");let pJ=K.ringsCleared.filter(Boolean).length;if(mJ("Энергокольцо пройдено ("+pJ+"/3)!"),pJ===3)K.cores.speed=!0,K.chapter=3,Y(),D0(Z.neon_done);else Y()}});if(K.chapter===4&&K.talkedVolcano)E0.forEach((IJ)=>{if(K.braziersCleared[IJ.idx])return;if(IJ.ring.rotation.z=M9*2,S.pos.distanceTo(IJ.pos)<6.5){K.braziersCleared[IJ.idx]=!0,IJ.flame.visible=!0,V("ring");let pJ=K.braziersCleared.filter(Boolean).length;if(mJ("Жаровня зажжена ("+pJ+"/3)!"),pJ===3)K.cores.flame=!0,K.chapter=5,Y(),D0(Z.volcano_done);else Y()}});if(K.chapter===5&&!UJ.active&&!d9.classList.contains("open")){if(S.pos.distanceTo(new x(0,4,145))<36)D0(Z.boss_intro,qW)}for(let IJ=BJ.length-1;IJ>=0;IJ--){let pJ=BJ[IJ];pJ.mesh.position.addScaledVector(pJ.vel,z),pJ.mesh.rotation.x+=6*z,pJ.life-=z;let m0=pJ.life<=0;if(!m0&&K.chapter===3&&K.talkedIce)for(let t0 of g0){if(K.totemsCleared[t0.idx])continue;if(pJ.mesh.position.distanceTo(t0.pos)<4.2){OW(t0,1),m0=!0;break}}if(!m0&&UJ.active){if(pJ.mesh.position.distanceTo(g.position)<4.8){if(X.enabled&&!X.isHost)nJ({t:"bossDmg",dmg:26});else M$(26);m0=!0}}if(!m0&&X.enabled&&X.connected&&X.mode==="pvp"&&X.remote.alive){if(pJ.mesh.position.distanceTo(YJ.position)<3)nJ({t:"hitPlayer",dmg:18}),V("hit"),m0=!0}if(m0)T.remove(pJ.mesh),BJ.splice(IJ,1)}UJ.swingT+=z;let r9=UJ.active?18:8;if(g.position.x=Math.sin(UJ.swingT*(UJ.phase>=2?1.45:0.95))*r9,g.position.y=11.5+Math.cos(UJ.swingT*2.1)*1.4,g.userData.bodyPivot.rotation.z=Math.cos(UJ.swingT*0.95)*0.14,UJ.hitFlash>0)UJ.hitFlash=Math.max(0,UJ.hitFlash-z),g.userData.pastaSkin.emissive.setHex(UJ.hitFlash>0?6693376:0);if(UJ.active&&(!X.enabled||X.isHost)){if(UJ.phase=UJ.hp<UJ.maxHp*0.45?2:1,UJ.atkCd-=z,UJ.atkCd<=0)UJ.atkCd=UJ.phase===2?0.85:1.25,RW(!1);if(UJ.bombCd-=z,UJ.bombCd<=0)UJ.bombCd=UJ.phase===2?2.8:4,RW(!0)}for(let IJ=yJ.length-1;IJ>=0;IJ--){let pJ=yJ[IJ];pJ.mesh.position.addScaledVector(pJ.vel,z),pJ.mesh.rotation.x+=4.5*z,pJ.mesh.rotation.y+=3.2*z,pJ.life-=z;let m0=pJ.life<=0||pJ.mesh.position.y<0;if(!m0&&pJ.mesh.position.distanceTo(S.pos)<(pJ.bomb?3.2:2.3)){let t0=pJ.bomb?22:12;if(S.shield>0){let D9=Math.min(S.shield,t0);S.shield-=D9,t0-=D9}if(t0>0)S.hp=Math.max(0,S.hp-t0),V("hurt");if(S.hp<=0)UJ.active=!1,c9.classList.remove("open"),S.hp=S.maxHp,S.pos.set(0,3,108),mJ("Жреба отступил! Подлечись и попробуй снова!");m0=!0}if(m0)T.remove(pJ.mesh),yJ.splice(IJ,1)}let j9=$[0],t9=1/0;for(let IJ of $){let pJ=Math.hypot(S.pos.x-IJ.x,S.pos.z-IJ.z);if(pJ<t9)t9=pJ,j9=IJ}T.fog.color.lerp(new rJ(j9.fog),z*2.5),T.background.lerp(new rJ(j9.fog),z*2.5);let e9=b7();if(e9.target)s.visible=!0,s.position.set(e9.target.x,32,e9.target.z),LJ.color.setHex(e9.color);else s.visible=!1;let g9="";for(let IJ of HJ)if(S.pos.distanceTo(IJ.pos)<13){g9="Нажми [E] — поговорить с "+IJ.name;break}if(!g9&&K.chapter===6&&!UJ.active&&S.pos.distanceTo(new x(0,4,145))<28)g9="Нажми [E] — реванш с 3D Боссом Зворочивым";b8.textContent=g9,b8.classList.toggle("show",!!g9&&!d9.classList.contains("open")&&!F0),q6.textContent=j9.name,q6.style.borderColor=j9.color,O$.textContent=e9.title,j7.textContent=e9.desc,w7.style.width=Math.round(S.hp/S.maxHp*100)+"%",X8.textContent=Math.ceil(S.hp)+" HP"+(S.shield>0?" (+"+Math.ceil(S.shield)+" щит)":""),d6.style.width=Math.round(S.turboEnergy)+"%",f7.textContent=K.goldenCups.filter(Boolean).length+" / 15";let D$=(K.cores.speed?1:0)+(K.cores.ice?1:0)+(K.cores.flame?1:0);if(v7.textContent=D$+" / 3",M.classList.toggle("locked",!K.cores.flame),h.classList.toggle("locked",!K.cores.ice),M.textContent=!K.cores.flame?"Лазер \uD83D\uDD12":S.laserCd>0?"Лазер "+S.laserCd.toFixed(1)+"с":"Лазер [2]",h.textContent=!K.cores.ice?"Щит \uD83D\uDD12":S.shieldCd>0?"Щит "+S.shieldCd.toFixed(1)+"с":"Щит [3]",UJ.active)h7.style.width=Math.round(UJ.hp/UJ.maxHp*100)+"%",V$.textContent=Math.ceil(UJ.hp)+" / "+UJ.maxHp+" HP";if(X.enabled){if(X.respawnT>0){if(X.respawnT=Math.max(0,X.respawnT-z),r.visible=!1,X.respawnT<=0){r.visible=!0,S.hp=S.maxHp,S.shield=0;let IJ=(Math.random()-0.5)*26,pJ=X.mode==="coop"?120:(Math.random()-0.5)*26;S.pos.set(IJ,A(IJ,pJ)+2.8,pJ),nJ({t:"respawn",x:S.pos.x,y:S.pos.y,z:S.pos.z}),mJ("Вы возродились!")}}if(X.connected){if(X.pingAcc+=z,X.pingAcc>=1.5)X.pingAcc=0,nJ({t:"ping",ts:performance.now()});if(!X.helloAck){if(X.helloAcc+=z,X.helloAcc>=1.2)X.helloAcc=0,nJ({t:"hello",nick:X.nick,mode:X.mode}),a9()}if(X.sendAcc+=z,X.sendAcc>=0.04){X.sendAcc=0;let D9={t:"mv",x:+S.pos.x.toFixed(2),y:+S.pos.y.toFixed(2),z:+S.pos.z.toFixed(2),yaw:+S.yaw.toFixed(3),f:+n.toFixed(2),r:+XJ.toFixed(2),tb:RJ,ls:S.laserT>0,sh:S.shield>0||S.shieldT>0,hp:Math.ceil(S.hp),maxHp:S.maxHp};if(X.isHost&&X.mode==="coop")D9.bx=+g.position.x.toFixed(2),D9.by=+g.position.y.toFixed(2),D9.bz=+g.position.z.toFixed(2),D9.bhp=Math.ceil(UJ.hp),D9.bmax=UJ.maxHp,D9.bph=UJ.phase;W9(D9)}let IJ=1-Math.exp(-16*z);YJ.position.lerp(X.remote.targetPos,IJ);let pJ=X.remote.targetYaw-X.remote.yaw;while(pJ>Math.PI)pJ-=Math.PI*2;while(pJ<-Math.PI)pJ+=Math.PI*2;X.remote.yaw+=pJ*IJ,YJ.rotation.y=X.remote.yaw,YJ.rotation.z=-X.remote.right*0.16,YJ.rotation.x=X.remote.fwd*0.1;let m0=YJ.userData;m0.shieldDome.visible=X.remote.shield,m0.laserGroup.visible=X.remote.laser,m0.glassesMat.emissive.setHex(X.remote.laser?16716083:0),m0.glassesMat.emissiveIntensity=X.remote.laser?2.5:0;let t0=(X.remote.turbo?1.7:0.95)+Math.sin(M9*36)*0.15;m0.flames.forEach((D9)=>D9.scale.set(1,t0,1)),G(f,X.remote.nick,X.remote.hp,X.remote.maxHp)}for(let IJ=i.length-1;IJ>=0;IJ--){let pJ=i[IJ];if(pJ.mesh.position.addScaledVector(pJ.vel,z),pJ.mesh.rotation.x+=6*z,pJ.life-=z,pJ.life<=0)T.remove(pJ.mesh),i.splice(IJ,1)}}let u8=new x(S.pos.x,S.pos.y+2.2,S.pos.z),w9=new x(u8.x+Math.sin(WJ.yaw)*Math.cos(WJ.pitch)*WJ.dist,u8.y+Math.sin(WJ.pitch)*WJ.dist,u8.z+Math.cos(WJ.yaw)*Math.cos(WJ.pitch)*WJ.dist),m7=A(w9.x,w9.z)+1.5;if(w9.y<m7)w9.y=m7;a.position.lerp(w9,Math.min(1,z*8)),a.lookAt(u8),RH(e9),t.render(T,a)}function OW(B,z){if(B.hp-=z,V("hit"),B.hp<=0&&!K.totemsCleared[B.idx]){K.totemsCleared[B.idx]=!0,B.group.visible=!1,V("ring");let d=K.totemsCleared.filter(Boolean).length;if(mJ("Лапше-Тотем разрушен ("+d+"/3)!"),d===3)K.cores.ice=!0,K.chapter=4,Y(),D0(Z.ice_done);else Y()}}function RW(B){let z=S.pos.clone().add(new x(0,1.2,0)).sub(g.position).normalize(),d=l(B);d.position.copy(g.position),T.add(d);let n=z.multiplyScalar(B?28:36);if(yJ.push({mesh:d,vel:n,bomb:B,life:3.4}),X.enabled&&X.isHost&&X.connected&&X.mode==="coop")nJ({t:"bossNoodle",x:d.position.x,y:d.position.y,z:d.position.z,vx:n.x,vy:n.y,vz:n.z,bomb:B})}function M$(B){if(!UJ.active)return;if(UJ.hp=Math.max(0,UJ.hp-B),UJ.hitFlash=0.14,V("hit"),UJ.hp<=0)if(UJ.active=!1,c9.classList.remove("open"),yJ.forEach((z)=>T.remove(z.mesh)),yJ.length=0,K.bossDefeated=!0,K.bossWins+=1,K.chapter=6,H(1500),Y(),V("win"),X.enabled&&X.isHost&&X.mode==="coop")nJ({t:"bossWin"}),mJ("Кооперативная победа! +1 500 монет!");else D0(Z.boss_victory)}if(K.chapter===1&&!K.talkedPlaza)setTimeout(()=>mJ("Добро пожаловать в Schreba: open world! Подойди к Баристе Капучу [E]"),500);a0(),requestAnimationFrame(FW)})();})();
