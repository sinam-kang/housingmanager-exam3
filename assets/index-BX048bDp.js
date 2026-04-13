(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const y of s)if(y.type==="childList")for(const p of y.addedNodes)p.tagName==="LINK"&&p.rel==="modulepreload"&&o(p)}).observe(document,{childList:!0,subtree:!0});function f(s){const y={};return s.integrity&&(y.integrity=s.integrity),s.referrerPolicy&&(y.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?y.credentials="include":s.crossOrigin==="anonymous"?y.credentials="omit":y.credentials="same-origin",y}function o(s){if(s.ep)return;s.ep=!0;const y=f(s);fetch(s.href,y)}})();var Du={exports:{}},Bl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var lx;function Zp(){if(lx)return Bl;lx=1;var a=Symbol.for("react.transitional.element"),r=Symbol.for("react.fragment");function f(o,s,y){var p=null;if(y!==void 0&&(p=""+y),s.key!==void 0&&(p=""+s.key),"key"in s){y={};for(var d in s)d!=="key"&&(y[d]=s[d])}else y=s;return s=y.ref,{$$typeof:a,type:o,key:p,ref:s!==void 0?s:null,props:y}}return Bl.Fragment=r,Bl.jsx=f,Bl.jsxs=f,Bl}var ax;function Vp(){return ax||(ax=1,Du.exports=Zp()),Du.exports}var b=Vp(),Ru={exports:{}},k={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ix;function Jp(){if(ix)return k;ix=1;var a=Symbol.for("react.transitional.element"),r=Symbol.for("react.portal"),f=Symbol.for("react.fragment"),o=Symbol.for("react.strict_mode"),s=Symbol.for("react.profiler"),y=Symbol.for("react.consumer"),p=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),S=Symbol.for("react.suspense"),v=Symbol.for("react.memo"),j=Symbol.for("react.lazy"),O=Symbol.for("react.activity"),T=Symbol.iterator;function U(g){return g===null||typeof g!="object"?null:(g=T&&g[T]||g["@@iterator"],typeof g=="function"?g:null)}var X={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Q=Object.assign,$={};function sn(g,R,w){this.props=g,this.context=R,this.refs=$,this.updater=w||X}sn.prototype.isReactComponent={},sn.prototype.setState=function(g,R){if(typeof g!="object"&&typeof g!="function"&&g!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,g,R,"setState")},sn.prototype.forceUpdate=function(g){this.updater.enqueueForceUpdate(this,g,"forceUpdate")};function Y(){}Y.prototype=sn.prototype;function pn(g,R,w){this.props=g,this.context=R,this.refs=$,this.updater=w||X}var tn=pn.prototype=new Y;tn.constructor=pn,Q(tn,sn.prototype),tn.isPureReactComponent=!0;var Dn=Array.isArray;function Cn(){}var en={H:null,A:null,T:null,S:null},H=Object.prototype.hasOwnProperty;function W(g,R,w){var G=w.ref;return{$$typeof:a,type:g,key:R,ref:G!==void 0?G:null,props:w}}function bn(g,R){return W(g.type,R,g.props)}function Pn(g){return typeof g=="object"&&g!==null&&g.$$typeof===a}function Hn(g){var R={"=":"=0",":":"=2"};return"$"+g.replace(/[=:]/g,function(w){return R[w]})}var Vn=/\/+/g;function Re(g,R){return typeof g=="object"&&g!==null&&g.key!=null?Hn(""+g.key):R.toString(36)}function je(g){switch(g.status){case"fulfilled":return g.value;case"rejected":throw g.reason;default:switch(typeof g.status=="string"?g.then(Cn,Cn):(g.status="pending",g.then(function(R){g.status==="pending"&&(g.status="fulfilled",g.value=R)},function(R){g.status==="pending"&&(g.status="rejected",g.reason=R)})),g.status){case"fulfilled":return g.value;case"rejected":throw g.reason}}throw g}function N(g,R,w,G,I){var ln=typeof g;(ln==="undefined"||ln==="boolean")&&(g=null);var hn=!1;if(g===null)hn=!0;else switch(ln){case"bigint":case"string":case"number":hn=!0;break;case"object":switch(g.$$typeof){case a:case r:hn=!0;break;case j:return hn=g._init,N(hn(g._payload),R,w,G,I)}}if(hn)return I=I(g),hn=G===""?"."+Re(g,0):G,Dn(I)?(w="",hn!=null&&(w=hn.replace(Vn,"$&/")+"/"),N(I,R,w,"",function(Q0){return Q0})):I!=null&&(Pn(I)&&(I=bn(I,w+(I.key==null||g&&g.key===I.key?"":(""+I.key).replace(Vn,"$&/")+"/")+hn)),R.push(I)),1;hn=0;var te=G===""?".":G+":";if(Dn(g))for(var Rn=0;Rn<g.length;Rn++)G=g[Rn],ln=te+Re(G,Rn),hn+=N(G,R,w,ln,I);else if(Rn=U(g),typeof Rn=="function")for(g=Rn.call(g),Rn=0;!(G=g.next()).done;)G=G.value,ln=te+Re(G,Rn++),hn+=N(G,R,w,ln,I);else if(ln==="object"){if(typeof g.then=="function")return N(je(g),R,w,G,I);throw R=String(g),Error("Objects are not valid as a React child (found: "+(R==="[object Object]"?"object with keys {"+Object.keys(g).join(", ")+"}":R)+"). If you meant to render a collection of children, use an array instead.")}return hn}function B(g,R,w){if(g==null)return g;var G=[],I=0;return N(g,G,"","",function(ln){return R.call(w,ln,I++)}),G}function F(g){if(g._status===-1){var R=g._result;R=R(),R.then(function(w){(g._status===0||g._status===-1)&&(g._status=1,g._result=w)},function(w){(g._status===0||g._status===-1)&&(g._status=2,g._result=w)}),g._status===-1&&(g._status=0,g._result=R)}if(g._status===1)return g._result.default;throw g._result}var vn=typeof reportError=="function"?reportError:function(g){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var R=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof g=="object"&&g!==null&&typeof g.message=="string"?String(g.message):String(g),error:g});if(!window.dispatchEvent(R))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",g);return}console.error(g)},An={map:B,forEach:function(g,R,w){B(g,function(){R.apply(this,arguments)},w)},count:function(g){var R=0;return B(g,function(){R++}),R},toArray:function(g){return B(g,function(R){return R})||[]},only:function(g){if(!Pn(g))throw Error("React.Children.only expected to receive a single React element child.");return g}};return k.Activity=O,k.Children=An,k.Component=sn,k.Fragment=f,k.Profiler=s,k.PureComponent=pn,k.StrictMode=o,k.Suspense=S,k.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=en,k.__COMPILER_RUNTIME={__proto__:null,c:function(g){return en.H.useMemoCache(g)}},k.cache=function(g){return function(){return g.apply(null,arguments)}},k.cacheSignal=function(){return null},k.cloneElement=function(g,R,w){if(g==null)throw Error("The argument must be a React element, but you passed "+g+".");var G=Q({},g.props),I=g.key;if(R!=null)for(ln in R.key!==void 0&&(I=""+R.key),R)!H.call(R,ln)||ln==="key"||ln==="__self"||ln==="__source"||ln==="ref"&&R.ref===void 0||(G[ln]=R[ln]);var ln=arguments.length-2;if(ln===1)G.children=w;else if(1<ln){for(var hn=Array(ln),te=0;te<ln;te++)hn[te]=arguments[te+2];G.children=hn}return W(g.type,I,G)},k.createContext=function(g){return g={$$typeof:p,_currentValue:g,_currentValue2:g,_threadCount:0,Provider:null,Consumer:null},g.Provider=g,g.Consumer={$$typeof:y,_context:g},g},k.createElement=function(g,R,w){var G,I={},ln=null;if(R!=null)for(G in R.key!==void 0&&(ln=""+R.key),R)H.call(R,G)&&G!=="key"&&G!=="__self"&&G!=="__source"&&(I[G]=R[G]);var hn=arguments.length-2;if(hn===1)I.children=w;else if(1<hn){for(var te=Array(hn),Rn=0;Rn<hn;Rn++)te[Rn]=arguments[Rn+2];I.children=te}if(g&&g.defaultProps)for(G in hn=g.defaultProps,hn)I[G]===void 0&&(I[G]=hn[G]);return W(g,ln,I)},k.createRef=function(){return{current:null}},k.forwardRef=function(g){return{$$typeof:d,render:g}},k.isValidElement=Pn,k.lazy=function(g){return{$$typeof:j,_payload:{_status:-1,_result:g},_init:F}},k.memo=function(g,R){return{$$typeof:v,type:g,compare:R===void 0?null:R}},k.startTransition=function(g){var R=en.T,w={};en.T=w;try{var G=g(),I=en.S;I!==null&&I(w,G),typeof G=="object"&&G!==null&&typeof G.then=="function"&&G.then(Cn,vn)}catch(ln){vn(ln)}finally{R!==null&&w.types!==null&&(R.types=w.types),en.T=R}},k.unstable_useCacheRefresh=function(){return en.H.useCacheRefresh()},k.use=function(g){return en.H.use(g)},k.useActionState=function(g,R,w){return en.H.useActionState(g,R,w)},k.useCallback=function(g,R){return en.H.useCallback(g,R)},k.useContext=function(g){return en.H.useContext(g)},k.useDebugValue=function(){},k.useDeferredValue=function(g,R){return en.H.useDeferredValue(g,R)},k.useEffect=function(g,R){return en.H.useEffect(g,R)},k.useEffectEvent=function(g){return en.H.useEffectEvent(g)},k.useId=function(){return en.H.useId()},k.useImperativeHandle=function(g,R,w){return en.H.useImperativeHandle(g,R,w)},k.useInsertionEffect=function(g,R){return en.H.useInsertionEffect(g,R)},k.useLayoutEffect=function(g,R){return en.H.useLayoutEffect(g,R)},k.useMemo=function(g,R){return en.H.useMemo(g,R)},k.useOptimistic=function(g,R){return en.H.useOptimistic(g,R)},k.useReducer=function(g,R,w){return en.H.useReducer(g,R,w)},k.useRef=function(g){return en.H.useRef(g)},k.useState=function(g){return en.H.useState(g)},k.useSyncExternalStore=function(g,R,w){return en.H.useSyncExternalStore(g,R,w)},k.useTransition=function(){return en.H.useTransition()},k.version="19.2.4",k}var cx;function Ju(){return cx||(cx=1,Ru.exports=Jp()),Ru.exports}var En=Ju(),ju={exports:{}},wl={},Uu={exports:{}},Hu={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ux;function Fp(){return ux||(ux=1,(function(a){function r(N,B){var F=N.length;N.push(B);n:for(;0<F;){var vn=F-1>>>1,An=N[vn];if(0<s(An,B))N[vn]=B,N[F]=An,F=vn;else break n}}function f(N){return N.length===0?null:N[0]}function o(N){if(N.length===0)return null;var B=N[0],F=N.pop();if(F!==B){N[0]=F;n:for(var vn=0,An=N.length,g=An>>>1;vn<g;){var R=2*(vn+1)-1,w=N[R],G=R+1,I=N[G];if(0>s(w,F))G<An&&0>s(I,w)?(N[vn]=I,N[G]=F,vn=G):(N[vn]=w,N[R]=F,vn=R);else if(G<An&&0>s(I,F))N[vn]=I,N[G]=F,vn=G;else break n}}return B}function s(N,B){var F=N.sortIndex-B.sortIndex;return F!==0?F:N.id-B.id}if(a.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var y=performance;a.unstable_now=function(){return y.now()}}else{var p=Date,d=p.now();a.unstable_now=function(){return p.now()-d}}var S=[],v=[],j=1,O=null,T=3,U=!1,X=!1,Q=!1,$=!1,sn=typeof setTimeout=="function"?setTimeout:null,Y=typeof clearTimeout=="function"?clearTimeout:null,pn=typeof setImmediate<"u"?setImmediate:null;function tn(N){for(var B=f(v);B!==null;){if(B.callback===null)o(v);else if(B.startTime<=N)o(v),B.sortIndex=B.expirationTime,r(S,B);else break;B=f(v)}}function Dn(N){if(Q=!1,tn(N),!X)if(f(S)!==null)X=!0,Cn||(Cn=!0,Hn());else{var B=f(v);B!==null&&je(Dn,B.startTime-N)}}var Cn=!1,en=-1,H=5,W=-1;function bn(){return $?!0:!(a.unstable_now()-W<H)}function Pn(){if($=!1,Cn){var N=a.unstable_now();W=N;var B=!0;try{n:{X=!1,Q&&(Q=!1,Y(en),en=-1),U=!0;var F=T;try{e:{for(tn(N),O=f(S);O!==null&&!(O.expirationTime>N&&bn());){var vn=O.callback;if(typeof vn=="function"){O.callback=null,T=O.priorityLevel;var An=vn(O.expirationTime<=N);if(N=a.unstable_now(),typeof An=="function"){O.callback=An,tn(N),B=!0;break e}O===f(S)&&o(S),tn(N)}else o(S);O=f(S)}if(O!==null)B=!0;else{var g=f(v);g!==null&&je(Dn,g.startTime-N),B=!1}}break n}finally{O=null,T=F,U=!1}B=void 0}}finally{B?Hn():Cn=!1}}}var Hn;if(typeof pn=="function")Hn=function(){pn(Pn)};else if(typeof MessageChannel<"u"){var Vn=new MessageChannel,Re=Vn.port2;Vn.port1.onmessage=Pn,Hn=function(){Re.postMessage(null)}}else Hn=function(){sn(Pn,0)};function je(N,B){en=sn(function(){N(a.unstable_now())},B)}a.unstable_IdlePriority=5,a.unstable_ImmediatePriority=1,a.unstable_LowPriority=4,a.unstable_NormalPriority=3,a.unstable_Profiling=null,a.unstable_UserBlockingPriority=2,a.unstable_cancelCallback=function(N){N.callback=null},a.unstable_forceFrameRate=function(N){0>N||125<N?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):H=0<N?Math.floor(1e3/N):5},a.unstable_getCurrentPriorityLevel=function(){return T},a.unstable_next=function(N){switch(T){case 1:case 2:case 3:var B=3;break;default:B=T}var F=T;T=B;try{return N()}finally{T=F}},a.unstable_requestPaint=function(){$=!0},a.unstable_runWithPriority=function(N,B){switch(N){case 1:case 2:case 3:case 4:case 5:break;default:N=3}var F=T;T=N;try{return B()}finally{T=F}},a.unstable_scheduleCallback=function(N,B,F){var vn=a.unstable_now();switch(typeof F=="object"&&F!==null?(F=F.delay,F=typeof F=="number"&&0<F?vn+F:vn):F=vn,N){case 1:var An=-1;break;case 2:An=250;break;case 5:An=1073741823;break;case 4:An=1e4;break;default:An=5e3}return An=F+An,N={id:j++,callback:B,priorityLevel:N,startTime:F,expirationTime:An,sortIndex:-1},F>vn?(N.sortIndex=F,r(v,N),f(S)===null&&N===f(v)&&(Q?(Y(en),en=-1):Q=!0,je(Dn,F-vn))):(N.sortIndex=An,r(S,N),X||U||(X=!0,Cn||(Cn=!0,Hn()))),N},a.unstable_shouldYield=bn,a.unstable_wrapCallback=function(N){var B=T;return function(){var F=T;T=B;try{return N.apply(this,arguments)}finally{T=F}}}})(Hu)),Hu}var rx;function kp(){return rx||(rx=1,Uu.exports=Fp()),Uu.exports}var Bu={exports:{}},ne={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ox;function Wp(){if(ox)return ne;ox=1;var a=Ju();function r(S){var v="https://react.dev/errors/"+S;if(1<arguments.length){v+="?args[]="+encodeURIComponent(arguments[1]);for(var j=2;j<arguments.length;j++)v+="&args[]="+encodeURIComponent(arguments[j])}return"Minified React error #"+S+"; visit "+v+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function f(){}var o={d:{f,r:function(){throw Error(r(522))},D:f,C:f,L:f,m:f,X:f,S:f,M:f},p:0,findDOMNode:null},s=Symbol.for("react.portal");function y(S,v,j){var O=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:s,key:O==null?null:""+O,children:S,containerInfo:v,implementation:j}}var p=a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(S,v){if(S==="font")return"";if(typeof v=="string")return v==="use-credentials"?v:""}return ne.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=o,ne.createPortal=function(S,v){var j=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!v||v.nodeType!==1&&v.nodeType!==9&&v.nodeType!==11)throw Error(r(299));return y(S,v,null,j)},ne.flushSync=function(S){var v=p.T,j=o.p;try{if(p.T=null,o.p=2,S)return S()}finally{p.T=v,o.p=j,o.d.f()}},ne.preconnect=function(S,v){typeof S=="string"&&(v?(v=v.crossOrigin,v=typeof v=="string"?v==="use-credentials"?v:"":void 0):v=null,o.d.C(S,v))},ne.prefetchDNS=function(S){typeof S=="string"&&o.d.D(S)},ne.preinit=function(S,v){if(typeof S=="string"&&v&&typeof v.as=="string"){var j=v.as,O=d(j,v.crossOrigin),T=typeof v.integrity=="string"?v.integrity:void 0,U=typeof v.fetchPriority=="string"?v.fetchPriority:void 0;j==="style"?o.d.S(S,typeof v.precedence=="string"?v.precedence:void 0,{crossOrigin:O,integrity:T,fetchPriority:U}):j==="script"&&o.d.X(S,{crossOrigin:O,integrity:T,fetchPriority:U,nonce:typeof v.nonce=="string"?v.nonce:void 0})}},ne.preinitModule=function(S,v){if(typeof S=="string")if(typeof v=="object"&&v!==null){if(v.as==null||v.as==="script"){var j=d(v.as,v.crossOrigin);o.d.M(S,{crossOrigin:j,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0})}}else v==null&&o.d.M(S)},ne.preload=function(S,v){if(typeof S=="string"&&typeof v=="object"&&v!==null&&typeof v.as=="string"){var j=v.as,O=d(j,v.crossOrigin);o.d.L(S,j,{crossOrigin:O,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,type:typeof v.type=="string"?v.type:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0,referrerPolicy:typeof v.referrerPolicy=="string"?v.referrerPolicy:void 0,imageSrcSet:typeof v.imageSrcSet=="string"?v.imageSrcSet:void 0,imageSizes:typeof v.imageSizes=="string"?v.imageSizes:void 0,media:typeof v.media=="string"?v.media:void 0})}},ne.preloadModule=function(S,v){if(typeof S=="string")if(v){var j=d(v.as,v.crossOrigin);o.d.m(S,{as:typeof v.as=="string"&&v.as!=="script"?v.as:void 0,crossOrigin:j,integrity:typeof v.integrity=="string"?v.integrity:void 0})}else o.d.m(S)},ne.requestFormReset=function(S){o.d.r(S)},ne.unstable_batchedUpdates=function(S,v){return S(v)},ne.useFormState=function(S,v,j){return p.H.useFormState(S,v,j)},ne.useFormStatus=function(){return p.H.useHostTransitionStatus()},ne.version="19.2.4",ne}var fx;function $p(){if(fx)return Bu.exports;fx=1;function a(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a)}catch(r){console.error(r)}}return a(),Bu.exports=Wp(),Bu.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var xx;function Ip(){if(xx)return wl;xx=1;var a=kp(),r=Ju(),f=$p();function o(n){var e="https://react.dev/errors/"+n;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function s(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function y(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,(e.flags&4098)!==0&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function p(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function d(n){if(n.tag===31){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function S(n){if(y(n)!==n)throw Error(o(188))}function v(n){var e=n.alternate;if(!e){if(e=y(n),e===null)throw Error(o(188));return e!==n?null:n}for(var t=n,l=e;;){var i=t.return;if(i===null)break;var c=i.alternate;if(c===null){if(l=i.return,l!==null){t=l;continue}break}if(i.child===c.child){for(c=i.child;c;){if(c===t)return S(i),n;if(c===l)return S(i),e;c=c.sibling}throw Error(o(188))}if(t.return!==l.return)t=i,l=c;else{for(var u=!1,x=i.child;x;){if(x===t){u=!0,t=i,l=c;break}if(x===l){u=!0,l=i,t=c;break}x=x.sibling}if(!u){for(x=c.child;x;){if(x===t){u=!0,t=c,l=i;break}if(x===l){u=!0,l=c,t=i;break}x=x.sibling}if(!u)throw Error(o(189))}}if(t.alternate!==l)throw Error(o(190))}if(t.tag!==3)throw Error(o(188));return t.stateNode.current===t?n:e}function j(n){var e=n.tag;if(e===5||e===26||e===27||e===6)return n;for(n=n.child;n!==null;){if(e=j(n),e!==null)return e;n=n.sibling}return null}var O=Object.assign,T=Symbol.for("react.element"),U=Symbol.for("react.transitional.element"),X=Symbol.for("react.portal"),Q=Symbol.for("react.fragment"),$=Symbol.for("react.strict_mode"),sn=Symbol.for("react.profiler"),Y=Symbol.for("react.consumer"),pn=Symbol.for("react.context"),tn=Symbol.for("react.forward_ref"),Dn=Symbol.for("react.suspense"),Cn=Symbol.for("react.suspense_list"),en=Symbol.for("react.memo"),H=Symbol.for("react.lazy"),W=Symbol.for("react.activity"),bn=Symbol.for("react.memo_cache_sentinel"),Pn=Symbol.iterator;function Hn(n){return n===null||typeof n!="object"?null:(n=Pn&&n[Pn]||n["@@iterator"],typeof n=="function"?n:null)}var Vn=Symbol.for("react.client.reference");function Re(n){if(n==null)return null;if(typeof n=="function")return n.$$typeof===Vn?null:n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case Q:return"Fragment";case sn:return"Profiler";case $:return"StrictMode";case Dn:return"Suspense";case Cn:return"SuspenseList";case W:return"Activity"}if(typeof n=="object")switch(n.$$typeof){case X:return"Portal";case pn:return n.displayName||"Context";case Y:return(n._context.displayName||"Context")+".Consumer";case tn:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case en:return e=n.displayName||null,e!==null?e:Re(n.type)||"Memo";case H:e=n._payload,n=n._init;try{return Re(n(e))}catch{}}return null}var je=Array.isArray,N=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,B=f.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,F={pending:!1,data:null,method:null,action:null},vn=[],An=-1;function g(n){return{current:n}}function R(n){0>An||(n.current=vn[An],vn[An]=null,An--)}function w(n,e){An++,vn[An]=n.current,n.current=e}var G=g(null),I=g(null),ln=g(null),hn=g(null);function te(n,e){switch(w(ln,e),w(I,n),w(G,null),e.nodeType){case 9:case 11:n=(n=e.documentElement)&&(n=n.namespaceURI)?T2(n):0;break;default:if(n=e.tagName,e=e.namespaceURI)e=T2(e),n=O2(e,n);else switch(n){case"svg":n=1;break;case"math":n=2;break;default:n=0}}R(G),w(G,n)}function Rn(){R(G),R(I),R(ln)}function Q0(n){n.memoizedState!==null&&w(hn,n);var e=G.current,t=O2(e,n.type);e!==t&&(w(I,n),w(G,t))}function Ql(n){I.current===n&&(R(G),R(I)),hn.current===n&&(R(hn),Rl._currentValue=F)}var yi,nr;function Ut(n){if(yi===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);yi=e&&e[1]||"",nr=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+yi+n+nr}var hi=!1;function mi(n,e){if(!n||hi)return"";hi=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(e){var D=function(){throw Error()};if(Object.defineProperty(D.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(D,[])}catch(C){var E=C}Reflect.construct(n,[],D)}else{try{D.call()}catch(C){E=C}n.call(D.prototype)}}else{try{throw Error()}catch(C){E=C}(D=n())&&typeof D.catch=="function"&&D.catch(function(){})}}catch(C){if(C&&E&&typeof C.stack=="string")return[C.stack,E.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=l.DetermineComponentFrameRoot(),u=c[0],x=c[1];if(u&&x){var h=u.split(`
`),_=x.split(`
`);for(i=l=0;l<h.length&&!h[l].includes("DetermineComponentFrameRoot");)l++;for(;i<_.length&&!_[i].includes("DetermineComponentFrameRoot");)i++;if(l===h.length||i===_.length)for(l=h.length-1,i=_.length-1;1<=l&&0<=i&&h[l]!==_[i];)i--;for(;1<=l&&0<=i;l--,i--)if(h[l]!==_[i]){if(l!==1||i!==1)do if(l--,i--,0>i||h[l]!==_[i]){var z=`
`+h[l].replace(" at new "," at ");return n.displayName&&z.includes("<anonymous>")&&(z=z.replace("<anonymous>",n.displayName)),z}while(1<=l&&0<=i);break}}}finally{hi=!1,Error.prepareStackTrace=t}return(t=n?n.displayName||n.name:"")?Ut(t):""}function bs(n,e){switch(n.tag){case 26:case 27:case 5:return Ut(n.type);case 16:return Ut("Lazy");case 13:return n.child!==e&&e!==null?Ut("Suspense Fallback"):Ut("Suspense");case 19:return Ut("SuspenseList");case 0:case 15:return mi(n.type,!1);case 11:return mi(n.type.render,!1);case 1:return mi(n.type,!0);case 31:return Ut("Activity");default:return""}}function er(n){try{var e="",t=null;do e+=bs(n,t),t=n,n=n.return;while(n);return e}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var di=Object.prototype.hasOwnProperty,vi=a.unstable_scheduleCallback,gi=a.unstable_cancelCallback,As=a.unstable_shouldYield,_s=a.unstable_requestPaint,pe=a.unstable_now,Es=a.unstable_getCurrentPriorityLevel,tr=a.unstable_ImmediatePriority,lr=a.unstable_UserBlockingPriority,Zl=a.unstable_NormalPriority,Ts=a.unstable_LowPriority,ar=a.unstable_IdlePriority,Os=a.log,Cs=a.unstable_setDisableYieldValue,Z0=null,ye=null;function rt(n){if(typeof Os=="function"&&Cs(n),ye&&typeof ye.setStrictMode=="function")try{ye.setStrictMode(Z0,n)}catch{}}var he=Math.clz32?Math.clz32:Ms,zs=Math.log,Ns=Math.LN2;function Ms(n){return n>>>=0,n===0?32:31-(zs(n)/Ns|0)|0}var Vl=256,Jl=262144,Fl=4194304;function Ht(n){var e=n&42;if(e!==0)return e;switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return n&261888;case 262144:case 524288:case 1048576:case 2097152:return n&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return n&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return n}}function kl(n,e,t){var l=n.pendingLanes;if(l===0)return 0;var i=0,c=n.suspendedLanes,u=n.pingedLanes;n=n.warmLanes;var x=l&134217727;return x!==0?(l=x&~c,l!==0?i=Ht(l):(u&=x,u!==0?i=Ht(u):t||(t=x&~n,t!==0&&(i=Ht(t))))):(x=l&~c,x!==0?i=Ht(x):u!==0?i=Ht(u):t||(t=l&~n,t!==0&&(i=Ht(t)))),i===0?0:e!==0&&e!==i&&(e&c)===0&&(c=i&-i,t=e&-e,c>=t||c===32&&(t&4194048)!==0)?e:i}function V0(n,e){return(n.pendingLanes&~(n.suspendedLanes&~n.pingedLanes)&e)===0}function Ds(n,e){switch(n){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ir(){var n=Fl;return Fl<<=1,(Fl&62914560)===0&&(Fl=4194304),n}function Si(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function J0(n,e){n.pendingLanes|=e,e!==268435456&&(n.suspendedLanes=0,n.pingedLanes=0,n.warmLanes=0)}function Rs(n,e,t,l,i,c){var u=n.pendingLanes;n.pendingLanes=t,n.suspendedLanes=0,n.pingedLanes=0,n.warmLanes=0,n.expiredLanes&=t,n.entangledLanes&=t,n.errorRecoveryDisabledLanes&=t,n.shellSuspendCounter=0;var x=n.entanglements,h=n.expirationTimes,_=n.hiddenUpdates;for(t=u&~t;0<t;){var z=31-he(t),D=1<<z;x[z]=0,h[z]=-1;var E=_[z];if(E!==null)for(_[z]=null,z=0;z<E.length;z++){var C=E[z];C!==null&&(C.lane&=-536870913)}t&=~D}l!==0&&cr(n,l,0),c!==0&&i===0&&n.tag!==0&&(n.suspendedLanes|=c&~(u&~e))}function cr(n,e,t){n.pendingLanes|=e,n.suspendedLanes&=~e;var l=31-he(e);n.entangledLanes|=e,n.entanglements[l]=n.entanglements[l]|1073741824|t&261930}function ur(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var l=31-he(t),i=1<<l;i&e|n[l]&e&&(n[l]|=e),t&=~i}}function rr(n,e){var t=e&-e;return t=(t&42)!==0?1:qi(t),(t&(n.suspendedLanes|e))!==0?0:t}function qi(n){switch(n){case 2:n=1;break;case 8:n=4;break;case 32:n=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:n=128;break;case 268435456:n=134217728;break;default:n=0}return n}function bi(n){return n&=-n,2<n?8<n?(n&134217727)!==0?32:268435456:8:2}function or(){var n=B.p;return n!==0?n:(n=window.event,n===void 0?32:W2(n.type))}function fr(n,e){var t=B.p;try{return B.p=n,e()}finally{B.p=t}}var ot=Math.random().toString(36).slice(2),Jn="__reactFiber$"+ot,ie="__reactProps$"+ot,e0="__reactContainer$"+ot,Ai="__reactEvents$"+ot,js="__reactListeners$"+ot,Us="__reactHandles$"+ot,xr="__reactResources$"+ot,F0="__reactMarker$"+ot;function _i(n){delete n[Jn],delete n[ie],delete n[Ai],delete n[js],delete n[Us]}function t0(n){var e=n[Jn];if(e)return e;for(var t=n.parentNode;t;){if(e=t[e0]||t[Jn]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=j2(n);n!==null;){if(t=n[Jn])return t;n=j2(n)}return e}n=t,t=n.parentNode}return null}function l0(n){if(n=n[Jn]||n[e0]){var e=n.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return n}return null}function k0(n){var e=n.tag;if(e===5||e===26||e===27||e===6)return n.stateNode;throw Error(o(33))}function a0(n){var e=n[xr];return e||(e=n[xr]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function Qn(n){n[F0]=!0}var sr=new Set,pr={};function Bt(n,e){i0(n,e),i0(n+"Capture",e)}function i0(n,e){for(pr[n]=e,n=0;n<e.length;n++)sr.add(e[n])}var Hs=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),yr={},hr={};function Bs(n){return di.call(hr,n)?!0:di.call(yr,n)?!1:Hs.test(n)?hr[n]=!0:(yr[n]=!0,!1)}function Wl(n,e,t){if(Bs(e))if(t===null)n.removeAttribute(e);else{switch(typeof t){case"undefined":case"function":case"symbol":n.removeAttribute(e);return;case"boolean":var l=e.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){n.removeAttribute(e);return}}n.setAttribute(e,""+t)}}function $l(n,e,t){if(t===null)n.removeAttribute(e);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":n.removeAttribute(e);return}n.setAttribute(e,""+t)}}function Ke(n,e,t,l){if(l===null)n.removeAttribute(t);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":n.removeAttribute(t);return}n.setAttributeNS(e,t,""+l)}}function Ae(n){switch(typeof n){case"bigint":case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function mr(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function ws(n,e,t){var l=Object.getOwnPropertyDescriptor(n.constructor.prototype,e);if(!n.hasOwnProperty(e)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var i=l.get,c=l.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return i.call(this)},set:function(u){t=""+u,c.call(this,u)}}),Object.defineProperty(n,e,{enumerable:l.enumerable}),{getValue:function(){return t},setValue:function(u){t=""+u},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function Ei(n){if(!n._valueTracker){var e=mr(n)?"checked":"value";n._valueTracker=ws(n,e,""+n[e])}}function dr(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),l="";return n&&(l=mr(n)?n.checked?"true":"false":n.value),n=l,n!==t?(e.setValue(n),!0):!1}function Il(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}var Ys=/[\n"\\]/g;function _e(n){return n.replace(Ys,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function Ti(n,e,t,l,i,c,u,x){n.name="",u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?n.type=u:n.removeAttribute("type"),e!=null?u==="number"?(e===0&&n.value===""||n.value!=e)&&(n.value=""+Ae(e)):n.value!==""+Ae(e)&&(n.value=""+Ae(e)):u!=="submit"&&u!=="reset"||n.removeAttribute("value"),e!=null?Oi(n,u,Ae(e)):t!=null?Oi(n,u,Ae(t)):l!=null&&n.removeAttribute("value"),i==null&&c!=null&&(n.defaultChecked=!!c),i!=null&&(n.checked=i&&typeof i!="function"&&typeof i!="symbol"),x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"?n.name=""+Ae(x):n.removeAttribute("name")}function vr(n,e,t,l,i,c,u,x){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(n.type=c),e!=null||t!=null){if(!(c!=="submit"&&c!=="reset"||e!=null)){Ei(n);return}t=t!=null?""+Ae(t):"",e=e!=null?""+Ae(e):t,x||e===n.value||(n.value=e),n.defaultValue=e}l=l??i,l=typeof l!="function"&&typeof l!="symbol"&&!!l,n.checked=x?n.checked:!!l,n.defaultChecked=!!l,u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(n.name=u),Ei(n)}function Oi(n,e,t){e==="number"&&Il(n.ownerDocument)===n||n.defaultValue===""+t||(n.defaultValue=""+t)}function c0(n,e,t,l){if(n=n.options,e){e={};for(var i=0;i<t.length;i++)e["$"+t[i]]=!0;for(t=0;t<n.length;t++)i=e.hasOwnProperty("$"+n[t].value),n[t].selected!==i&&(n[t].selected=i),i&&l&&(n[t].defaultSelected=!0)}else{for(t=""+Ae(t),e=null,i=0;i<n.length;i++){if(n[i].value===t){n[i].selected=!0,l&&(n[i].defaultSelected=!0);return}e!==null||n[i].disabled||(e=n[i])}e!==null&&(e.selected=!0)}}function gr(n,e,t){if(e!=null&&(e=""+Ae(e),e!==n.value&&(n.value=e),t==null)){n.defaultValue!==e&&(n.defaultValue=e);return}n.defaultValue=t!=null?""+Ae(t):""}function Sr(n,e,t,l){if(e==null){if(l!=null){if(t!=null)throw Error(o(92));if(je(l)){if(1<l.length)throw Error(o(93));l=l[0]}t=l}t==null&&(t=""),e=t}t=Ae(e),n.defaultValue=t,l=n.textContent,l===t&&l!==""&&l!==null&&(n.value=l),Ei(n)}function u0(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var Ls=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function qr(n,e,t){var l=e.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?l?n.setProperty(e,""):e==="float"?n.cssFloat="":n[e]="":l?n.setProperty(e,t):typeof t!="number"||t===0||Ls.has(e)?e==="float"?n.cssFloat=t:n[e]=(""+t).trim():n[e]=t+"px"}function br(n,e,t){if(e!=null&&typeof e!="object")throw Error(o(62));if(n=n.style,t!=null){for(var l in t)!t.hasOwnProperty(l)||e!=null&&e.hasOwnProperty(l)||(l.indexOf("--")===0?n.setProperty(l,""):l==="float"?n.cssFloat="":n[l]="");for(var i in e)l=e[i],e.hasOwnProperty(i)&&t[i]!==l&&qr(n,i,l)}else for(var c in e)e.hasOwnProperty(c)&&qr(n,c,e[c])}function Ci(n){if(n.indexOf("-")===-1)return!1;switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Xs=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Gs=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Pl(n){return Gs.test(""+n)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":n}function Qe(){}var zi=null;function Ni(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var r0=null,o0=null;function Ar(n){var e=l0(n);if(e&&(n=e.stateNode)){var t=n[ie]||null;n:switch(n=e.stateNode,e.type){case"input":if(Ti(n,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+_e(""+e)+'"][type="radio"]'),e=0;e<t.length;e++){var l=t[e];if(l!==n&&l.form===n.form){var i=l[ie]||null;if(!i)throw Error(o(90));Ti(l,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(e=0;e<t.length;e++)l=t[e],l.form===n.form&&dr(l)}break n;case"textarea":gr(n,t.value,t.defaultValue);break n;case"select":e=t.value,e!=null&&c0(n,!!t.multiple,e,!1)}}}var Mi=!1;function _r(n,e,t){if(Mi)return n(e,t);Mi=!0;try{var l=n(e);return l}finally{if(Mi=!1,(r0!==null||o0!==null)&&(La(),r0&&(e=r0,n=o0,o0=r0=null,Ar(e),n)))for(e=0;e<n.length;e++)Ar(n[e])}}function W0(n,e){var t=n.stateNode;if(t===null)return null;var l=t[ie]||null;if(l===null)return null;t=l[e];n:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(n=n.type,l=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!l;break n;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(o(231,e,typeof t));return t}var Ze=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Di=!1;if(Ze)try{var $0={};Object.defineProperty($0,"passive",{get:function(){Di=!0}}),window.addEventListener("test",$0,$0),window.removeEventListener("test",$0,$0)}catch{Di=!1}var ft=null,Ri=null,na=null;function Er(){if(na)return na;var n,e=Ri,t=e.length,l,i="value"in ft?ft.value:ft.textContent,c=i.length;for(n=0;n<t&&e[n]===i[n];n++);var u=t-n;for(l=1;l<=u&&e[t-l]===i[c-l];l++);return na=i.slice(n,1<l?1-l:void 0)}function ea(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function ta(){return!0}function Tr(){return!1}function ce(n){function e(t,l,i,c,u){this._reactName=t,this._targetInst=i,this.type=l,this.nativeEvent=c,this.target=u,this.currentTarget=null;for(var x in n)n.hasOwnProperty(x)&&(t=n[x],this[x]=t?t(c):c[x]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?ta:Tr,this.isPropagationStopped=Tr,this}return O(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=ta)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=ta)},persist:function(){},isPersistent:ta}),e}var wt={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},la=ce(wt),I0=O({},wt,{view:0,detail:0}),Ks=ce(I0),ji,Ui,P0,aa=O({},I0,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Bi,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==P0&&(P0&&n.type==="mousemove"?(ji=n.screenX-P0.screenX,Ui=n.screenY-P0.screenY):Ui=ji=0,P0=n),ji)},movementY:function(n){return"movementY"in n?n.movementY:Ui}}),Or=ce(aa),Qs=O({},aa,{dataTransfer:0}),Zs=ce(Qs),Vs=O({},I0,{relatedTarget:0}),Hi=ce(Vs),Js=O({},wt,{animationName:0,elapsedTime:0,pseudoElement:0}),Fs=ce(Js),ks=O({},wt,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),Ws=ce(ks),$s=O({},wt,{data:0}),Cr=ce($s),Is={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Ps={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},n1={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function e1(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=n1[n])?!!e[n]:!1}function Bi(){return e1}var t1=O({},I0,{key:function(n){if(n.key){var e=Is[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=ea(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?Ps[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Bi,charCode:function(n){return n.type==="keypress"?ea(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?ea(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),l1=ce(t1),a1=O({},aa,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),zr=ce(a1),i1=O({},I0,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Bi}),c1=ce(i1),u1=O({},wt,{propertyName:0,elapsedTime:0,pseudoElement:0}),r1=ce(u1),o1=O({},aa,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),f1=ce(o1),x1=O({},wt,{newState:0,oldState:0}),s1=ce(x1),p1=[9,13,27,32],wi=Ze&&"CompositionEvent"in window,nl=null;Ze&&"documentMode"in document&&(nl=document.documentMode);var y1=Ze&&"TextEvent"in window&&!nl,Nr=Ze&&(!wi||nl&&8<nl&&11>=nl),Mr=" ",Dr=!1;function Rr(n,e){switch(n){case"keyup":return p1.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function jr(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var f0=!1;function h1(n,e){switch(n){case"compositionend":return jr(e);case"keypress":return e.which!==32?null:(Dr=!0,Mr);case"textInput":return n=e.data,n===Mr&&Dr?null:n;default:return null}}function m1(n,e){if(f0)return n==="compositionend"||!wi&&Rr(n,e)?(n=Er(),na=Ri=ft=null,f0=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Nr&&e.locale!=="ko"?null:e.data;default:return null}}var d1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ur(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!d1[n.type]:e==="textarea"}function Hr(n,e,t,l){r0?o0?o0.push(l):o0=[l]:r0=l,e=Ja(e,"onChange"),0<e.length&&(t=new la("onChange","change",null,t,l),n.push({event:t,listeners:e}))}var el=null,tl=null;function v1(n){S2(n,0)}function ia(n){var e=k0(n);if(dr(e))return n}function Br(n,e){if(n==="change")return e}var wr=!1;if(Ze){var Yi;if(Ze){var Li="oninput"in document;if(!Li){var Yr=document.createElement("div");Yr.setAttribute("oninput","return;"),Li=typeof Yr.oninput=="function"}Yi=Li}else Yi=!1;wr=Yi&&(!document.documentMode||9<document.documentMode)}function Lr(){el&&(el.detachEvent("onpropertychange",Xr),tl=el=null)}function Xr(n){if(n.propertyName==="value"&&ia(tl)){var e=[];Hr(e,tl,n,Ni(n)),_r(v1,e)}}function g1(n,e,t){n==="focusin"?(Lr(),el=e,tl=t,el.attachEvent("onpropertychange",Xr)):n==="focusout"&&Lr()}function S1(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return ia(tl)}function q1(n,e){if(n==="click")return ia(e)}function b1(n,e){if(n==="input"||n==="change")return ia(e)}function A1(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var me=typeof Object.is=="function"?Object.is:A1;function ll(n,e){if(me(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),l=Object.keys(e);if(t.length!==l.length)return!1;for(l=0;l<t.length;l++){var i=t[l];if(!di.call(e,i)||!me(n[i],e[i]))return!1}return!0}function Gr(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Kr(n,e){var t=Gr(n);n=0;for(var l;t;){if(t.nodeType===3){if(l=n+t.textContent.length,n<=e&&l>=e)return{node:t,offset:e-n};n=l}n:{for(;t;){if(t.nextSibling){t=t.nextSibling;break n}t=t.parentNode}t=void 0}t=Gr(t)}}function Qr(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?Qr(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function Zr(n){n=n!=null&&n.ownerDocument!=null&&n.ownerDocument.defaultView!=null?n.ownerDocument.defaultView:window;for(var e=Il(n.document);e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=Il(n.document)}return e}function Xi(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}var _1=Ze&&"documentMode"in document&&11>=document.documentMode,x0=null,Gi=null,al=null,Ki=!1;function Vr(n,e,t){var l=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Ki||x0==null||x0!==Il(l)||(l=x0,"selectionStart"in l&&Xi(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),al&&ll(al,l)||(al=l,l=Ja(Gi,"onSelect"),0<l.length&&(e=new la("onSelect","select",null,e,t),n.push({event:e,listeners:l}),e.target=x0)))}function Yt(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var s0={animationend:Yt("Animation","AnimationEnd"),animationiteration:Yt("Animation","AnimationIteration"),animationstart:Yt("Animation","AnimationStart"),transitionrun:Yt("Transition","TransitionRun"),transitionstart:Yt("Transition","TransitionStart"),transitioncancel:Yt("Transition","TransitionCancel"),transitionend:Yt("Transition","TransitionEnd")},Qi={},Jr={};Ze&&(Jr=document.createElement("div").style,"AnimationEvent"in window||(delete s0.animationend.animation,delete s0.animationiteration.animation,delete s0.animationstart.animation),"TransitionEvent"in window||delete s0.transitionend.transition);function Lt(n){if(Qi[n])return Qi[n];if(!s0[n])return n;var e=s0[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in Jr)return Qi[n]=e[t];return n}var Fr=Lt("animationend"),kr=Lt("animationiteration"),Wr=Lt("animationstart"),E1=Lt("transitionrun"),T1=Lt("transitionstart"),O1=Lt("transitioncancel"),$r=Lt("transitionend"),Ir=new Map,Zi="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Zi.push("scrollEnd");function Ue(n,e){Ir.set(n,e),Bt(e,[n])}var ca=typeof reportError=="function"?reportError:function(n){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof n=="object"&&n!==null&&typeof n.message=="string"?String(n.message):String(n),error:n});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",n);return}console.error(n)},Ee=[],p0=0,Vi=0;function ua(){for(var n=p0,e=Vi=p0=0;e<n;){var t=Ee[e];Ee[e++]=null;var l=Ee[e];Ee[e++]=null;var i=Ee[e];Ee[e++]=null;var c=Ee[e];if(Ee[e++]=null,l!==null&&i!==null){var u=l.pending;u===null?i.next=i:(i.next=u.next,u.next=i),l.pending=i}c!==0&&Pr(t,i,c)}}function ra(n,e,t,l){Ee[p0++]=n,Ee[p0++]=e,Ee[p0++]=t,Ee[p0++]=l,Vi|=l,n.lanes|=l,n=n.alternate,n!==null&&(n.lanes|=l)}function Ji(n,e,t,l){return ra(n,e,t,l),oa(n)}function Xt(n,e){return ra(n,null,null,e),oa(n)}function Pr(n,e,t){n.lanes|=t;var l=n.alternate;l!==null&&(l.lanes|=t);for(var i=!1,c=n.return;c!==null;)c.childLanes|=t,l=c.alternate,l!==null&&(l.childLanes|=t),c.tag===22&&(n=c.stateNode,n===null||n._visibility&1||(i=!0)),n=c,c=c.return;return n.tag===3?(c=n.stateNode,i&&e!==null&&(i=31-he(t),n=c.hiddenUpdates,l=n[i],l===null?n[i]=[e]:l.push(e),e.lane=t|536870912),c):null}function oa(n){if(50<Tl)throw Tl=0,tu=null,Error(o(185));for(var e=n.return;e!==null;)n=e,e=n.return;return n.tag===3?n.stateNode:null}var y0={};function C1(n,e,t,l){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function de(n,e,t,l){return new C1(n,e,t,l)}function Fi(n){return n=n.prototype,!(!n||!n.isReactComponent)}function Ve(n,e){var t=n.alternate;return t===null?(t=de(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&65011712,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t.refCleanup=n.refCleanup,t}function no(n,e){n.flags&=65011714;var t=n.alternate;return t===null?(n.childLanes=0,n.lanes=e,n.child=null,n.subtreeFlags=0,n.memoizedProps=null,n.memoizedState=null,n.updateQueue=null,n.dependencies=null,n.stateNode=null):(n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.subtreeFlags=0,n.deletions=null,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,n.type=t.type,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n}function fa(n,e,t,l,i,c){var u=0;if(l=n,typeof n=="function")Fi(n)&&(u=1);else if(typeof n=="string")u=Rp(n,t,G.current)?26:n==="html"||n==="head"||n==="body"?27:5;else n:switch(n){case W:return n=de(31,t,e,i),n.elementType=W,n.lanes=c,n;case Q:return Gt(t.children,i,c,e);case $:u=8,i|=24;break;case sn:return n=de(12,t,e,i|2),n.elementType=sn,n.lanes=c,n;case Dn:return n=de(13,t,e,i),n.elementType=Dn,n.lanes=c,n;case Cn:return n=de(19,t,e,i),n.elementType=Cn,n.lanes=c,n;default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case pn:u=10;break n;case Y:u=9;break n;case tn:u=11;break n;case en:u=14;break n;case H:u=16,l=null;break n}u=29,t=Error(o(130,n===null?"null":typeof n,"")),l=null}return e=de(u,t,e,i),e.elementType=n,e.type=l,e.lanes=c,e}function Gt(n,e,t,l){return n=de(7,n,l,e),n.lanes=t,n}function ki(n,e,t){return n=de(6,n,null,e),n.lanes=t,n}function eo(n){var e=de(18,null,null,0);return e.stateNode=n,e}function Wi(n,e,t){return e=de(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}var to=new WeakMap;function Te(n,e){if(typeof n=="object"&&n!==null){var t=to.get(n);return t!==void 0?t:(e={value:n,source:e,stack:er(e)},to.set(n,e),e)}return{value:n,source:e,stack:er(e)}}var h0=[],m0=0,xa=null,il=0,Oe=[],Ce=0,xt=null,we=1,Ye="";function Je(n,e){h0[m0++]=il,h0[m0++]=xa,xa=n,il=e}function lo(n,e,t){Oe[Ce++]=we,Oe[Ce++]=Ye,Oe[Ce++]=xt,xt=n;var l=we;n=Ye;var i=32-he(l)-1;l&=~(1<<i),t+=1;var c=32-he(e)+i;if(30<c){var u=i-i%5;c=(l&(1<<u)-1).toString(32),l>>=u,i-=u,we=1<<32-he(e)+i|t<<i|l,Ye=c+n}else we=1<<c|t<<i|l,Ye=n}function $i(n){n.return!==null&&(Je(n,1),lo(n,1,0))}function Ii(n){for(;n===xa;)xa=h0[--m0],h0[m0]=null,il=h0[--m0],h0[m0]=null;for(;n===xt;)xt=Oe[--Ce],Oe[Ce]=null,Ye=Oe[--Ce],Oe[Ce]=null,we=Oe[--Ce],Oe[Ce]=null}function ao(n,e){Oe[Ce++]=we,Oe[Ce++]=Ye,Oe[Ce++]=xt,we=e.id,Ye=e.overflow,xt=n}var Fn=null,Tn=null,on=!1,st=null,ze=!1,Pi=Error(o(519));function pt(n){var e=Error(o(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw cl(Te(e,n)),Pi}function io(n){var e=n.stateNode,t=n.type,l=n.memoizedProps;switch(e[Jn]=n,e[ie]=l,t){case"dialog":cn("cancel",e),cn("close",e);break;case"iframe":case"object":case"embed":cn("load",e);break;case"video":case"audio":for(t=0;t<Cl.length;t++)cn(Cl[t],e);break;case"source":cn("error",e);break;case"img":case"image":case"link":cn("error",e),cn("load",e);break;case"details":cn("toggle",e);break;case"input":cn("invalid",e),vr(e,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":cn("invalid",e);break;case"textarea":cn("invalid",e),Sr(e,l.value,l.defaultValue,l.children)}t=l.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||e.textContent===""+t||l.suppressHydrationWarning===!0||_2(e.textContent,t)?(l.popover!=null&&(cn("beforetoggle",e),cn("toggle",e)),l.onScroll!=null&&cn("scroll",e),l.onScrollEnd!=null&&cn("scrollend",e),l.onClick!=null&&(e.onclick=Qe),e=!0):e=!1,e||pt(n,!0)}function co(n){for(Fn=n.return;Fn;)switch(Fn.tag){case 5:case 31:case 13:ze=!1;return;case 27:case 3:ze=!0;return;default:Fn=Fn.return}}function d0(n){if(n!==Fn)return!1;if(!on)return co(n),on=!0,!1;var e=n.tag,t;if((t=e!==3&&e!==27)&&((t=e===5)&&(t=n.type,t=!(t!=="form"&&t!=="button")||du(n.type,n.memoizedProps)),t=!t),t&&Tn&&pt(n),co(n),e===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(o(317));Tn=R2(n)}else if(e===31){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(o(317));Tn=R2(n)}else e===27?(e=Tn,Ot(n.type)?(n=bu,bu=null,Tn=n):Tn=e):Tn=Fn?Me(n.stateNode.nextSibling):null;return!0}function Kt(){Tn=Fn=null,on=!1}function nc(){var n=st;return n!==null&&(fe===null?fe=n:fe.push.apply(fe,n),st=null),n}function cl(n){st===null?st=[n]:st.push(n)}var ec=g(null),Qt=null,Fe=null;function yt(n,e,t){w(ec,e._currentValue),e._currentValue=t}function ke(n){n._currentValue=ec.current,R(ec)}function tc(n,e,t){for(;n!==null;){var l=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,l!==null&&(l.childLanes|=e)):l!==null&&(l.childLanes&e)!==e&&(l.childLanes|=e),n===t)break;n=n.return}}function lc(n,e,t,l){var i=n.child;for(i!==null&&(i.return=n);i!==null;){var c=i.dependencies;if(c!==null){var u=i.child;c=c.firstContext;n:for(;c!==null;){var x=c;c=i;for(var h=0;h<e.length;h++)if(x.context===e[h]){c.lanes|=t,x=c.alternate,x!==null&&(x.lanes|=t),tc(c.return,t,n),l||(u=null);break n}c=x.next}}else if(i.tag===18){if(u=i.return,u===null)throw Error(o(341));u.lanes|=t,c=u.alternate,c!==null&&(c.lanes|=t),tc(u,t,n),u=null}else u=i.child;if(u!==null)u.return=i;else for(u=i;u!==null;){if(u===n){u=null;break}if(i=u.sibling,i!==null){i.return=u.return,u=i;break}u=u.return}i=u}}function v0(n,e,t,l){n=null;for(var i=e,c=!1;i!==null;){if(!c){if((i.flags&524288)!==0)c=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var u=i.alternate;if(u===null)throw Error(o(387));if(u=u.memoizedProps,u!==null){var x=i.type;me(i.pendingProps.value,u.value)||(n!==null?n.push(x):n=[x])}}else if(i===hn.current){if(u=i.alternate,u===null)throw Error(o(387));u.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(n!==null?n.push(Rl):n=[Rl])}i=i.return}n!==null&&lc(e,n,t,l),e.flags|=262144}function sa(n){for(n=n.firstContext;n!==null;){if(!me(n.context._currentValue,n.memoizedValue))return!0;n=n.next}return!1}function Zt(n){Qt=n,Fe=null,n=n.dependencies,n!==null&&(n.firstContext=null)}function kn(n){return uo(Qt,n)}function pa(n,e){return Qt===null&&Zt(n),uo(n,e)}function uo(n,e){var t=e._currentValue;if(e={context:e,memoizedValue:t,next:null},Fe===null){if(n===null)throw Error(o(308));Fe=e,n.dependencies={lanes:0,firstContext:e},n.flags|=524288}else Fe=Fe.next=e;return t}var z1=typeof AbortController<"u"?AbortController:function(){var n=[],e=this.signal={aborted:!1,addEventListener:function(t,l){n.push(l)}};this.abort=function(){e.aborted=!0,n.forEach(function(t){return t()})}},N1=a.unstable_scheduleCallback,M1=a.unstable_NormalPriority,Bn={$$typeof:pn,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function ac(){return{controller:new z1,data:new Map,refCount:0}}function ul(n){n.refCount--,n.refCount===0&&N1(M1,function(){n.controller.abort()})}var rl=null,ic=0,g0=0,S0=null;function D1(n,e){if(rl===null){var t=rl=[];ic=0,g0=ru(),S0={status:"pending",value:void 0,then:function(l){t.push(l)}}}return ic++,e.then(ro,ro),e}function ro(){if(--ic===0&&rl!==null){S0!==null&&(S0.status="fulfilled");var n=rl;rl=null,g0=0,S0=null;for(var e=0;e<n.length;e++)(0,n[e])()}}function R1(n,e){var t=[],l={status:"pending",value:null,reason:null,then:function(i){t.push(i)}};return n.then(function(){l.status="fulfilled",l.value=e;for(var i=0;i<t.length;i++)(0,t[i])(e)},function(i){for(l.status="rejected",l.reason=i,i=0;i<t.length;i++)(0,t[i])(void 0)}),l}var oo=N.S;N.S=function(n,e){Ff=pe(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&D1(n,e),oo!==null&&oo(n,e)};var Vt=g(null);function cc(){var n=Vt.current;return n!==null?n:_n.pooledCache}function ya(n,e){e===null?w(Vt,Vt.current):w(Vt,e.pool)}function fo(){var n=cc();return n===null?null:{parent:Bn._currentValue,pool:n}}var q0=Error(o(460)),uc=Error(o(474)),ha=Error(o(542)),ma={then:function(){}};function xo(n){return n=n.status,n==="fulfilled"||n==="rejected"}function so(n,e,t){switch(t=n[t],t===void 0?n.push(e):t!==e&&(e.then(Qe,Qe),e=t),e.status){case"fulfilled":return e.value;case"rejected":throw n=e.reason,yo(n),n;default:if(typeof e.status=="string")e.then(Qe,Qe);else{if(n=_n,n!==null&&100<n.shellSuspendCounter)throw Error(o(482));n=e,n.status="pending",n.then(function(l){if(e.status==="pending"){var i=e;i.status="fulfilled",i.value=l}},function(l){if(e.status==="pending"){var i=e;i.status="rejected",i.reason=l}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw n=e.reason,yo(n),n}throw Ft=e,q0}}function Jt(n){try{var e=n._init;return e(n._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(Ft=t,q0):t}}var Ft=null;function po(){if(Ft===null)throw Error(o(459));var n=Ft;return Ft=null,n}function yo(n){if(n===q0||n===ha)throw Error(o(483))}var b0=null,ol=0;function da(n){var e=ol;return ol+=1,b0===null&&(b0=[]),so(b0,n,e)}function fl(n,e){e=e.props.ref,n.ref=e!==void 0?e:null}function va(n,e){throw e.$$typeof===T?Error(o(525)):(n=Object.prototype.toString.call(e),Error(o(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n)))}function ho(n){function e(q,m){if(n){var A=q.deletions;A===null?(q.deletions=[m],q.flags|=16):A.push(m)}}function t(q,m){if(!n)return null;for(;m!==null;)e(q,m),m=m.sibling;return null}function l(q){for(var m=new Map;q!==null;)q.key!==null?m.set(q.key,q):m.set(q.index,q),q=q.sibling;return m}function i(q,m){return q=Ve(q,m),q.index=0,q.sibling=null,q}function c(q,m,A){return q.index=A,n?(A=q.alternate,A!==null?(A=A.index,A<m?(q.flags|=67108866,m):A):(q.flags|=67108866,m)):(q.flags|=1048576,m)}function u(q){return n&&q.alternate===null&&(q.flags|=67108866),q}function x(q,m,A,M){return m===null||m.tag!==6?(m=ki(A,q.mode,M),m.return=q,m):(m=i(m,A),m.return=q,m)}function h(q,m,A,M){var V=A.type;return V===Q?z(q,m,A.props.children,M,A.key):m!==null&&(m.elementType===V||typeof V=="object"&&V!==null&&V.$$typeof===H&&Jt(V)===m.type)?(m=i(m,A.props),fl(m,A),m.return=q,m):(m=fa(A.type,A.key,A.props,null,q.mode,M),fl(m,A),m.return=q,m)}function _(q,m,A,M){return m===null||m.tag!==4||m.stateNode.containerInfo!==A.containerInfo||m.stateNode.implementation!==A.implementation?(m=Wi(A,q.mode,M),m.return=q,m):(m=i(m,A.children||[]),m.return=q,m)}function z(q,m,A,M,V){return m===null||m.tag!==7?(m=Gt(A,q.mode,M,V),m.return=q,m):(m=i(m,A),m.return=q,m)}function D(q,m,A){if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return m=ki(""+m,q.mode,A),m.return=q,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case U:return A=fa(m.type,m.key,m.props,null,q.mode,A),fl(A,m),A.return=q,A;case X:return m=Wi(m,q.mode,A),m.return=q,m;case H:return m=Jt(m),D(q,m,A)}if(je(m)||Hn(m))return m=Gt(m,q.mode,A,null),m.return=q,m;if(typeof m.then=="function")return D(q,da(m),A);if(m.$$typeof===pn)return D(q,pa(q,m),A);va(q,m)}return null}function E(q,m,A,M){var V=m!==null?m.key:null;if(typeof A=="string"&&A!==""||typeof A=="number"||typeof A=="bigint")return V!==null?null:x(q,m,""+A,M);if(typeof A=="object"&&A!==null){switch(A.$$typeof){case U:return A.key===V?h(q,m,A,M):null;case X:return A.key===V?_(q,m,A,M):null;case H:return A=Jt(A),E(q,m,A,M)}if(je(A)||Hn(A))return V!==null?null:z(q,m,A,M,null);if(typeof A.then=="function")return E(q,m,da(A),M);if(A.$$typeof===pn)return E(q,m,pa(q,A),M);va(q,A)}return null}function C(q,m,A,M,V){if(typeof M=="string"&&M!==""||typeof M=="number"||typeof M=="bigint")return q=q.get(A)||null,x(m,q,""+M,V);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case U:return q=q.get(M.key===null?A:M.key)||null,h(m,q,M,V);case X:return q=q.get(M.key===null?A:M.key)||null,_(m,q,M,V);case H:return M=Jt(M),C(q,m,A,M,V)}if(je(M)||Hn(M))return q=q.get(A)||null,z(m,q,M,V,null);if(typeof M.then=="function")return C(q,m,A,da(M),V);if(M.$$typeof===pn)return C(q,m,A,pa(m,M),V);va(m,M)}return null}function L(q,m,A,M){for(var V=null,fn=null,K=m,nn=m=0,rn=null;K!==null&&nn<A.length;nn++){K.index>nn?(rn=K,K=null):rn=K.sibling;var xn=E(q,K,A[nn],M);if(xn===null){K===null&&(K=rn);break}n&&K&&xn.alternate===null&&e(q,K),m=c(xn,m,nn),fn===null?V=xn:fn.sibling=xn,fn=xn,K=rn}if(nn===A.length)return t(q,K),on&&Je(q,nn),V;if(K===null){for(;nn<A.length;nn++)K=D(q,A[nn],M),K!==null&&(m=c(K,m,nn),fn===null?V=K:fn.sibling=K,fn=K);return on&&Je(q,nn),V}for(K=l(K);nn<A.length;nn++)rn=C(K,q,nn,A[nn],M),rn!==null&&(n&&rn.alternate!==null&&K.delete(rn.key===null?nn:rn.key),m=c(rn,m,nn),fn===null?V=rn:fn.sibling=rn,fn=rn);return n&&K.forEach(function(Dt){return e(q,Dt)}),on&&Je(q,nn),V}function J(q,m,A,M){if(A==null)throw Error(o(151));for(var V=null,fn=null,K=m,nn=m=0,rn=null,xn=A.next();K!==null&&!xn.done;nn++,xn=A.next()){K.index>nn?(rn=K,K=null):rn=K.sibling;var Dt=E(q,K,xn.value,M);if(Dt===null){K===null&&(K=rn);break}n&&K&&Dt.alternate===null&&e(q,K),m=c(Dt,m,nn),fn===null?V=Dt:fn.sibling=Dt,fn=Dt,K=rn}if(xn.done)return t(q,K),on&&Je(q,nn),V;if(K===null){for(;!xn.done;nn++,xn=A.next())xn=D(q,xn.value,M),xn!==null&&(m=c(xn,m,nn),fn===null?V=xn:fn.sibling=xn,fn=xn);return on&&Je(q,nn),V}for(K=l(K);!xn.done;nn++,xn=A.next())xn=C(K,q,nn,xn.value,M),xn!==null&&(n&&xn.alternate!==null&&K.delete(xn.key===null?nn:xn.key),m=c(xn,m,nn),fn===null?V=xn:fn.sibling=xn,fn=xn);return n&&K.forEach(function(Qp){return e(q,Qp)}),on&&Je(q,nn),V}function qn(q,m,A,M){if(typeof A=="object"&&A!==null&&A.type===Q&&A.key===null&&(A=A.props.children),typeof A=="object"&&A!==null){switch(A.$$typeof){case U:n:{for(var V=A.key;m!==null;){if(m.key===V){if(V=A.type,V===Q){if(m.tag===7){t(q,m.sibling),M=i(m,A.props.children),M.return=q,q=M;break n}}else if(m.elementType===V||typeof V=="object"&&V!==null&&V.$$typeof===H&&Jt(V)===m.type){t(q,m.sibling),M=i(m,A.props),fl(M,A),M.return=q,q=M;break n}t(q,m);break}else e(q,m);m=m.sibling}A.type===Q?(M=Gt(A.props.children,q.mode,M,A.key),M.return=q,q=M):(M=fa(A.type,A.key,A.props,null,q.mode,M),fl(M,A),M.return=q,q=M)}return u(q);case X:n:{for(V=A.key;m!==null;){if(m.key===V)if(m.tag===4&&m.stateNode.containerInfo===A.containerInfo&&m.stateNode.implementation===A.implementation){t(q,m.sibling),M=i(m,A.children||[]),M.return=q,q=M;break n}else{t(q,m);break}else e(q,m);m=m.sibling}M=Wi(A,q.mode,M),M.return=q,q=M}return u(q);case H:return A=Jt(A),qn(q,m,A,M)}if(je(A))return L(q,m,A,M);if(Hn(A)){if(V=Hn(A),typeof V!="function")throw Error(o(150));return A=V.call(A),J(q,m,A,M)}if(typeof A.then=="function")return qn(q,m,da(A),M);if(A.$$typeof===pn)return qn(q,m,pa(q,A),M);va(q,A)}return typeof A=="string"&&A!==""||typeof A=="number"||typeof A=="bigint"?(A=""+A,m!==null&&m.tag===6?(t(q,m.sibling),M=i(m,A),M.return=q,q=M):(t(q,m),M=ki(A,q.mode,M),M.return=q,q=M),u(q)):t(q,m)}return function(q,m,A,M){try{ol=0;var V=qn(q,m,A,M);return b0=null,V}catch(K){if(K===q0||K===ha)throw K;var fn=de(29,K,null,q.mode);return fn.lanes=M,fn.return=q,fn}finally{}}}var kt=ho(!0),mo=ho(!1),ht=!1;function rc(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function oc(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,callbacks:null})}function mt(n){return{lane:n,tag:0,payload:null,callback:null,next:null}}function dt(n,e,t){var l=n.updateQueue;if(l===null)return null;if(l=l.shared,(yn&2)!==0){var i=l.pending;return i===null?e.next=e:(e.next=i.next,i.next=e),l.pending=e,e=oa(n),Pr(n,null,t),e}return ra(n,l,e,t),oa(n)}function xl(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194048)!==0)){var l=e.lanes;l&=n.pendingLanes,t|=l,e.lanes=t,ur(n,t)}}function fc(n,e){var t=n.updateQueue,l=n.alternate;if(l!==null&&(l=l.updateQueue,t===l)){var i=null,c=null;if(t=t.firstBaseUpdate,t!==null){do{var u={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};c===null?i=c=u:c=c.next=u,t=t.next}while(t!==null);c===null?i=c=e:c=c.next=e}else i=c=e;t={baseState:l.baseState,firstBaseUpdate:i,lastBaseUpdate:c,shared:l.shared,callbacks:l.callbacks},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}var xc=!1;function sl(){if(xc){var n=S0;if(n!==null)throw n}}function pl(n,e,t,l){xc=!1;var i=n.updateQueue;ht=!1;var c=i.firstBaseUpdate,u=i.lastBaseUpdate,x=i.shared.pending;if(x!==null){i.shared.pending=null;var h=x,_=h.next;h.next=null,u===null?c=_:u.next=_,u=h;var z=n.alternate;z!==null&&(z=z.updateQueue,x=z.lastBaseUpdate,x!==u&&(x===null?z.firstBaseUpdate=_:x.next=_,z.lastBaseUpdate=h))}if(c!==null){var D=i.baseState;u=0,z=_=h=null,x=c;do{var E=x.lane&-536870913,C=E!==x.lane;if(C?(un&E)===E:(l&E)===E){E!==0&&E===g0&&(xc=!0),z!==null&&(z=z.next={lane:0,tag:x.tag,payload:x.payload,callback:null,next:null});n:{var L=n,J=x;E=e;var qn=t;switch(J.tag){case 1:if(L=J.payload,typeof L=="function"){D=L.call(qn,D,E);break n}D=L;break n;case 3:L.flags=L.flags&-65537|128;case 0:if(L=J.payload,E=typeof L=="function"?L.call(qn,D,E):L,E==null)break n;D=O({},D,E);break n;case 2:ht=!0}}E=x.callback,E!==null&&(n.flags|=64,C&&(n.flags|=8192),C=i.callbacks,C===null?i.callbacks=[E]:C.push(E))}else C={lane:E,tag:x.tag,payload:x.payload,callback:x.callback,next:null},z===null?(_=z=C,h=D):z=z.next=C,u|=E;if(x=x.next,x===null){if(x=i.shared.pending,x===null)break;C=x,x=C.next,C.next=null,i.lastBaseUpdate=C,i.shared.pending=null}}while(!0);z===null&&(h=D),i.baseState=h,i.firstBaseUpdate=_,i.lastBaseUpdate=z,c===null&&(i.shared.lanes=0),bt|=u,n.lanes=u,n.memoizedState=D}}function vo(n,e){if(typeof n!="function")throw Error(o(191,n));n.call(e)}function go(n,e){var t=n.callbacks;if(t!==null)for(n.callbacks=null,n=0;n<t.length;n++)vo(t[n],e)}var A0=g(null),ga=g(0);function So(n,e){n=at,w(ga,n),w(A0,e),at=n|e.baseLanes}function sc(){w(ga,at),w(A0,A0.current)}function pc(){at=ga.current,R(A0),R(ga)}var ve=g(null),Ne=null;function vt(n){var e=n.alternate;w(jn,jn.current&1),w(ve,n),Ne===null&&(e===null||A0.current!==null||e.memoizedState!==null)&&(Ne=n)}function yc(n){w(jn,jn.current),w(ve,n),Ne===null&&(Ne=n)}function qo(n){n.tag===22?(w(jn,jn.current),w(ve,n),Ne===null&&(Ne=n)):gt()}function gt(){w(jn,jn.current),w(ve,ve.current)}function ge(n){R(ve),Ne===n&&(Ne=null),R(jn)}var jn=g(0);function Sa(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||Su(t)||qu(t)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var We=0,P=null,gn=null,wn=null,qa=!1,_0=!1,Wt=!1,ba=0,yl=0,E0=null,j1=0;function Nn(){throw Error(o(321))}function hc(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!me(n[t],e[t]))return!1;return!0}function mc(n,e,t,l,i,c){return We=c,P=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,N.H=n===null||n.memoizedState===null?af:Mc,Wt=!1,c=t(l,i),Wt=!1,_0&&(c=Ao(e,t,l,i)),bo(n),c}function bo(n){N.H=dl;var e=gn!==null&&gn.next!==null;if(We=0,wn=gn=P=null,qa=!1,yl=0,E0=null,e)throw Error(o(300));n===null||Yn||(n=n.dependencies,n!==null&&sa(n)&&(Yn=!0))}function Ao(n,e,t,l){P=n;var i=0;do{if(_0&&(E0=null),yl=0,_0=!1,25<=i)throw Error(o(301));if(i+=1,wn=gn=null,n.updateQueue!=null){var c=n.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}N.H=cf,c=e(t,l)}while(_0);return c}function U1(){var n=N.H,e=n.useState()[0];return e=typeof e.then=="function"?hl(e):e,n=n.useState()[0],(gn!==null?gn.memoizedState:null)!==n&&(P.flags|=1024),e}function dc(){var n=ba!==0;return ba=0,n}function vc(n,e,t){e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~t}function gc(n){if(qa){for(n=n.memoizedState;n!==null;){var e=n.queue;e!==null&&(e.pending=null),n=n.next}qa=!1}We=0,wn=gn=P=null,_0=!1,yl=ba=0,E0=null}function le(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return wn===null?P.memoizedState=wn=n:wn=wn.next=n,wn}function Un(){if(gn===null){var n=P.alternate;n=n!==null?n.memoizedState:null}else n=gn.next;var e=wn===null?P.memoizedState:wn.next;if(e!==null)wn=e,gn=n;else{if(n===null)throw P.alternate===null?Error(o(467)):Error(o(310));gn=n,n={memoizedState:gn.memoizedState,baseState:gn.baseState,baseQueue:gn.baseQueue,queue:gn.queue,next:null},wn===null?P.memoizedState=wn=n:wn=wn.next=n}return wn}function Aa(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function hl(n){var e=yl;return yl+=1,E0===null&&(E0=[]),n=so(E0,n,e),e=P,(wn===null?e.memoizedState:wn.next)===null&&(e=e.alternate,N.H=e===null||e.memoizedState===null?af:Mc),n}function _a(n){if(n!==null&&typeof n=="object"){if(typeof n.then=="function")return hl(n);if(n.$$typeof===pn)return kn(n)}throw Error(o(438,String(n)))}function Sc(n){var e=null,t=P.updateQueue;if(t!==null&&(e=t.memoCache),e==null){var l=P.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(e={data:l.data.map(function(i){return i.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),t===null&&(t=Aa(),P.updateQueue=t),t.memoCache=e,t=e.data[e.index],t===void 0)for(t=e.data[e.index]=Array(n),l=0;l<n;l++)t[l]=bn;return e.index++,t}function $e(n,e){return typeof e=="function"?e(n):e}function Ea(n){var e=Un();return qc(e,gn,n)}function qc(n,e,t){var l=n.queue;if(l===null)throw Error(o(311));l.lastRenderedReducer=t;var i=n.baseQueue,c=l.pending;if(c!==null){if(i!==null){var u=i.next;i.next=c.next,c.next=u}e.baseQueue=i=c,l.pending=null}if(c=n.baseState,i===null)n.memoizedState=c;else{e=i.next;var x=u=null,h=null,_=e,z=!1;do{var D=_.lane&-536870913;if(D!==_.lane?(un&D)===D:(We&D)===D){var E=_.revertLane;if(E===0)h!==null&&(h=h.next={lane:0,revertLane:0,gesture:null,action:_.action,hasEagerState:_.hasEagerState,eagerState:_.eagerState,next:null}),D===g0&&(z=!0);else if((We&E)===E){_=_.next,E===g0&&(z=!0);continue}else D={lane:0,revertLane:_.revertLane,gesture:null,action:_.action,hasEagerState:_.hasEagerState,eagerState:_.eagerState,next:null},h===null?(x=h=D,u=c):h=h.next=D,P.lanes|=E,bt|=E;D=_.action,Wt&&t(c,D),c=_.hasEagerState?_.eagerState:t(c,D)}else E={lane:D,revertLane:_.revertLane,gesture:_.gesture,action:_.action,hasEagerState:_.hasEagerState,eagerState:_.eagerState,next:null},h===null?(x=h=E,u=c):h=h.next=E,P.lanes|=D,bt|=D;_=_.next}while(_!==null&&_!==e);if(h===null?u=c:h.next=x,!me(c,n.memoizedState)&&(Yn=!0,z&&(t=S0,t!==null)))throw t;n.memoizedState=c,n.baseState=u,n.baseQueue=h,l.lastRenderedState=c}return i===null&&(l.lanes=0),[n.memoizedState,l.dispatch]}function bc(n){var e=Un(),t=e.queue;if(t===null)throw Error(o(311));t.lastRenderedReducer=n;var l=t.dispatch,i=t.pending,c=e.memoizedState;if(i!==null){t.pending=null;var u=i=i.next;do c=n(c,u.action),u=u.next;while(u!==i);me(c,e.memoizedState)||(Yn=!0),e.memoizedState=c,e.baseQueue===null&&(e.baseState=c),t.lastRenderedState=c}return[c,l]}function _o(n,e,t){var l=P,i=Un(),c=on;if(c){if(t===void 0)throw Error(o(407));t=t()}else t=e();var u=!me((gn||i).memoizedState,t);if(u&&(i.memoizedState=t,Yn=!0),i=i.queue,Ec(Oo.bind(null,l,i,n),[n]),i.getSnapshot!==e||u||wn!==null&&wn.memoizedState.tag&1){if(l.flags|=2048,T0(9,{destroy:void 0},To.bind(null,l,i,t,e),null),_n===null)throw Error(o(349));c||(We&127)!==0||Eo(l,e,t)}return t}function Eo(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=P.updateQueue,e===null?(e=Aa(),P.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function To(n,e,t,l){e.value=t,e.getSnapshot=l,Co(e)&&zo(n)}function Oo(n,e,t){return t(function(){Co(e)&&zo(n)})}function Co(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!me(n,t)}catch{return!0}}function zo(n){var e=Xt(n,2);e!==null&&xe(e,n,2)}function Ac(n){var e=le();if(typeof n=="function"){var t=n;if(n=t(),Wt){rt(!0);try{t()}finally{rt(!1)}}}return e.memoizedState=e.baseState=n,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:$e,lastRenderedState:n},e}function No(n,e,t,l){return n.baseState=t,qc(n,gn,typeof l=="function"?l:$e)}function H1(n,e,t,l,i){if(Ca(n))throw Error(o(485));if(n=e.action,n!==null){var c={payload:i,action:n,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(u){c.listeners.push(u)}};N.T!==null?t(!0):c.isTransition=!1,l(c),t=e.pending,t===null?(c.next=e.pending=c,Mo(e,c)):(c.next=t.next,e.pending=t.next=c)}}function Mo(n,e){var t=e.action,l=e.payload,i=n.state;if(e.isTransition){var c=N.T,u={};N.T=u;try{var x=t(i,l),h=N.S;h!==null&&h(u,x),Do(n,e,x)}catch(_){_c(n,e,_)}finally{c!==null&&u.types!==null&&(c.types=u.types),N.T=c}}else try{c=t(i,l),Do(n,e,c)}catch(_){_c(n,e,_)}}function Do(n,e,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(l){Ro(n,e,l)},function(l){return _c(n,e,l)}):Ro(n,e,t)}function Ro(n,e,t){e.status="fulfilled",e.value=t,jo(e),n.state=t,e=n.pending,e!==null&&(t=e.next,t===e?n.pending=null:(t=t.next,e.next=t,Mo(n,t)))}function _c(n,e,t){var l=n.pending;if(n.pending=null,l!==null){l=l.next;do e.status="rejected",e.reason=t,jo(e),e=e.next;while(e!==l)}n.action=null}function jo(n){n=n.listeners;for(var e=0;e<n.length;e++)(0,n[e])()}function Uo(n,e){return e}function Ho(n,e){if(on){var t=_n.formState;if(t!==null){n:{var l=P;if(on){if(Tn){e:{for(var i=Tn,c=ze;i.nodeType!==8;){if(!c){i=null;break e}if(i=Me(i.nextSibling),i===null){i=null;break e}}c=i.data,i=c==="F!"||c==="F"?i:null}if(i){Tn=Me(i.nextSibling),l=i.data==="F!";break n}}pt(l)}l=!1}l&&(e=t[0])}}return t=le(),t.memoizedState=t.baseState=e,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Uo,lastRenderedState:e},t.queue=l,t=ef.bind(null,P,l),l.dispatch=t,l=Ac(!1),c=Nc.bind(null,P,!1,l.queue),l=le(),i={state:e,dispatch:null,action:n,pending:null},l.queue=i,t=H1.bind(null,P,i,c,t),i.dispatch=t,l.memoizedState=n,[e,t,!1]}function Bo(n){var e=Un();return wo(e,gn,n)}function wo(n,e,t){if(e=qc(n,e,Uo)[0],n=Ea($e)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var l=hl(e)}catch(u){throw u===q0?ha:u}else l=e;e=Un();var i=e.queue,c=i.dispatch;return t!==e.memoizedState&&(P.flags|=2048,T0(9,{destroy:void 0},B1.bind(null,i,t),null)),[l,c,n]}function B1(n,e){n.action=e}function Yo(n){var e=Un(),t=gn;if(t!==null)return wo(e,t,n);Un(),e=e.memoizedState,t=Un();var l=t.queue.dispatch;return t.memoizedState=n,[e,l,!1]}function T0(n,e,t,l){return n={tag:n,create:t,deps:l,inst:e,next:null},e=P.updateQueue,e===null&&(e=Aa(),P.updateQueue=e),t=e.lastEffect,t===null?e.lastEffect=n.next=n:(l=t.next,t.next=n,n.next=l,e.lastEffect=n),n}function Lo(){return Un().memoizedState}function Ta(n,e,t,l){var i=le();P.flags|=n,i.memoizedState=T0(1|e,{destroy:void 0},t,l===void 0?null:l)}function Oa(n,e,t,l){var i=Un();l=l===void 0?null:l;var c=i.memoizedState.inst;gn!==null&&l!==null&&hc(l,gn.memoizedState.deps)?i.memoizedState=T0(e,c,t,l):(P.flags|=n,i.memoizedState=T0(1|e,c,t,l))}function Xo(n,e){Ta(8390656,8,n,e)}function Ec(n,e){Oa(2048,8,n,e)}function w1(n){P.flags|=4;var e=P.updateQueue;if(e===null)e=Aa(),P.updateQueue=e,e.events=[n];else{var t=e.events;t===null?e.events=[n]:t.push(n)}}function Go(n){var e=Un().memoizedState;return w1({ref:e,nextImpl:n}),function(){if((yn&2)!==0)throw Error(o(440));return e.impl.apply(void 0,arguments)}}function Ko(n,e){return Oa(4,2,n,e)}function Qo(n,e){return Oa(4,4,n,e)}function Zo(n,e){if(typeof e=="function"){n=n();var t=e(n);return function(){typeof t=="function"?t():e(null)}}if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function Vo(n,e,t){t=t!=null?t.concat([n]):null,Oa(4,4,Zo.bind(null,e,n),t)}function Tc(){}function Jo(n,e){var t=Un();e=e===void 0?null:e;var l=t.memoizedState;return e!==null&&hc(e,l[1])?l[0]:(t.memoizedState=[n,e],n)}function Fo(n,e){var t=Un();e=e===void 0?null:e;var l=t.memoizedState;if(e!==null&&hc(e,l[1]))return l[0];if(l=n(),Wt){rt(!0);try{n()}finally{rt(!1)}}return t.memoizedState=[l,e],l}function Oc(n,e,t){return t===void 0||(We&1073741824)!==0&&(un&261930)===0?n.memoizedState=e:(n.memoizedState=t,n=Wf(),P.lanes|=n,bt|=n,t)}function ko(n,e,t,l){return me(t,e)?t:A0.current!==null?(n=Oc(n,t,l),me(n,e)||(Yn=!0),n):(We&42)===0||(We&1073741824)!==0&&(un&261930)===0?(Yn=!0,n.memoizedState=t):(n=Wf(),P.lanes|=n,bt|=n,e)}function Wo(n,e,t,l,i){var c=B.p;B.p=c!==0&&8>c?c:8;var u=N.T,x={};N.T=x,Nc(n,!1,e,t);try{var h=i(),_=N.S;if(_!==null&&_(x,h),h!==null&&typeof h=="object"&&typeof h.then=="function"){var z=R1(h,l);ml(n,e,z,be(n))}else ml(n,e,l,be(n))}catch(D){ml(n,e,{then:function(){},status:"rejected",reason:D},be())}finally{B.p=c,u!==null&&x.types!==null&&(u.types=x.types),N.T=u}}function Y1(){}function Cc(n,e,t,l){if(n.tag!==5)throw Error(o(476));var i=$o(n).queue;Wo(n,i,e,F,t===null?Y1:function(){return Io(n),t(l)})}function $o(n){var e=n.memoizedState;if(e!==null)return e;e={memoizedState:F,baseState:F,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:$e,lastRenderedState:F},next:null};var t={};return e.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:$e,lastRenderedState:t},next:null},n.memoizedState=e,n=n.alternate,n!==null&&(n.memoizedState=e),e}function Io(n){var e=$o(n);e.next===null&&(e=n.alternate.memoizedState),ml(n,e.next.queue,{},be())}function zc(){return kn(Rl)}function Po(){return Un().memoizedState}function nf(){return Un().memoizedState}function L1(n){for(var e=n.return;e!==null;){switch(e.tag){case 24:case 3:var t=be();n=mt(t);var l=dt(e,n,t);l!==null&&(xe(l,e,t),xl(l,e,t)),e={cache:ac()},n.payload=e;return}e=e.return}}function X1(n,e,t){var l=be();t={lane:l,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},Ca(n)?tf(e,t):(t=Ji(n,e,t,l),t!==null&&(xe(t,n,l),lf(t,e,l)))}function ef(n,e,t){var l=be();ml(n,e,t,l)}function ml(n,e,t,l){var i={lane:l,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(Ca(n))tf(e,i);else{var c=n.alternate;if(n.lanes===0&&(c===null||c.lanes===0)&&(c=e.lastRenderedReducer,c!==null))try{var u=e.lastRenderedState,x=c(u,t);if(i.hasEagerState=!0,i.eagerState=x,me(x,u))return ra(n,e,i,0),_n===null&&ua(),!1}catch{}finally{}if(t=Ji(n,e,i,l),t!==null)return xe(t,n,l),lf(t,e,l),!0}return!1}function Nc(n,e,t,l){if(l={lane:2,revertLane:ru(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},Ca(n)){if(e)throw Error(o(479))}else e=Ji(n,t,l,2),e!==null&&xe(e,n,2)}function Ca(n){var e=n.alternate;return n===P||e!==null&&e===P}function tf(n,e){_0=qa=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function lf(n,e,t){if((t&4194048)!==0){var l=e.lanes;l&=n.pendingLanes,t|=l,e.lanes=t,ur(n,t)}}var dl={readContext:kn,use:_a,useCallback:Nn,useContext:Nn,useEffect:Nn,useImperativeHandle:Nn,useLayoutEffect:Nn,useInsertionEffect:Nn,useMemo:Nn,useReducer:Nn,useRef:Nn,useState:Nn,useDebugValue:Nn,useDeferredValue:Nn,useTransition:Nn,useSyncExternalStore:Nn,useId:Nn,useHostTransitionStatus:Nn,useFormState:Nn,useActionState:Nn,useOptimistic:Nn,useMemoCache:Nn,useCacheRefresh:Nn};dl.useEffectEvent=Nn;var af={readContext:kn,use:_a,useCallback:function(n,e){return le().memoizedState=[n,e===void 0?null:e],n},useContext:kn,useEffect:Xo,useImperativeHandle:function(n,e,t){t=t!=null?t.concat([n]):null,Ta(4194308,4,Zo.bind(null,e,n),t)},useLayoutEffect:function(n,e){return Ta(4194308,4,n,e)},useInsertionEffect:function(n,e){Ta(4,2,n,e)},useMemo:function(n,e){var t=le();e=e===void 0?null:e;var l=n();if(Wt){rt(!0);try{n()}finally{rt(!1)}}return t.memoizedState=[l,e],l},useReducer:function(n,e,t){var l=le();if(t!==void 0){var i=t(e);if(Wt){rt(!0);try{t(e)}finally{rt(!1)}}}else i=e;return l.memoizedState=l.baseState=i,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},l.queue=n,n=n.dispatch=X1.bind(null,P,n),[l.memoizedState,n]},useRef:function(n){var e=le();return n={current:n},e.memoizedState=n},useState:function(n){n=Ac(n);var e=n.queue,t=ef.bind(null,P,e);return e.dispatch=t,[n.memoizedState,t]},useDebugValue:Tc,useDeferredValue:function(n,e){var t=le();return Oc(t,n,e)},useTransition:function(){var n=Ac(!1);return n=Wo.bind(null,P,n.queue,!0,!1),le().memoizedState=n,[!1,n]},useSyncExternalStore:function(n,e,t){var l=P,i=le();if(on){if(t===void 0)throw Error(o(407));t=t()}else{if(t=e(),_n===null)throw Error(o(349));(un&127)!==0||Eo(l,e,t)}i.memoizedState=t;var c={value:t,getSnapshot:e};return i.queue=c,Xo(Oo.bind(null,l,c,n),[n]),l.flags|=2048,T0(9,{destroy:void 0},To.bind(null,l,c,t,e),null),t},useId:function(){var n=le(),e=_n.identifierPrefix;if(on){var t=Ye,l=we;t=(l&~(1<<32-he(l)-1)).toString(32)+t,e="_"+e+"R_"+t,t=ba++,0<t&&(e+="H"+t.toString(32)),e+="_"}else t=j1++,e="_"+e+"r_"+t.toString(32)+"_";return n.memoizedState=e},useHostTransitionStatus:zc,useFormState:Ho,useActionState:Ho,useOptimistic:function(n){var e=le();e.memoizedState=e.baseState=n;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=t,e=Nc.bind(null,P,!0,t),t.dispatch=e,[n,e]},useMemoCache:Sc,useCacheRefresh:function(){return le().memoizedState=L1.bind(null,P)},useEffectEvent:function(n){var e=le(),t={impl:n};return e.memoizedState=t,function(){if((yn&2)!==0)throw Error(o(440));return t.impl.apply(void 0,arguments)}}},Mc={readContext:kn,use:_a,useCallback:Jo,useContext:kn,useEffect:Ec,useImperativeHandle:Vo,useInsertionEffect:Ko,useLayoutEffect:Qo,useMemo:Fo,useReducer:Ea,useRef:Lo,useState:function(){return Ea($e)},useDebugValue:Tc,useDeferredValue:function(n,e){var t=Un();return ko(t,gn.memoizedState,n,e)},useTransition:function(){var n=Ea($e)[0],e=Un().memoizedState;return[typeof n=="boolean"?n:hl(n),e]},useSyncExternalStore:_o,useId:Po,useHostTransitionStatus:zc,useFormState:Bo,useActionState:Bo,useOptimistic:function(n,e){var t=Un();return No(t,gn,n,e)},useMemoCache:Sc,useCacheRefresh:nf};Mc.useEffectEvent=Go;var cf={readContext:kn,use:_a,useCallback:Jo,useContext:kn,useEffect:Ec,useImperativeHandle:Vo,useInsertionEffect:Ko,useLayoutEffect:Qo,useMemo:Fo,useReducer:bc,useRef:Lo,useState:function(){return bc($e)},useDebugValue:Tc,useDeferredValue:function(n,e){var t=Un();return gn===null?Oc(t,n,e):ko(t,gn.memoizedState,n,e)},useTransition:function(){var n=bc($e)[0],e=Un().memoizedState;return[typeof n=="boolean"?n:hl(n),e]},useSyncExternalStore:_o,useId:Po,useHostTransitionStatus:zc,useFormState:Yo,useActionState:Yo,useOptimistic:function(n,e){var t=Un();return gn!==null?No(t,gn,n,e):(t.baseState=n,[n,t.queue.dispatch])},useMemoCache:Sc,useCacheRefresh:nf};cf.useEffectEvent=Go;function Dc(n,e,t,l){e=n.memoizedState,t=t(l,e),t=t==null?e:O({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var Rc={enqueueSetState:function(n,e,t){n=n._reactInternals;var l=be(),i=mt(l);i.payload=e,t!=null&&(i.callback=t),e=dt(n,i,l),e!==null&&(xe(e,n,l),xl(e,n,l))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var l=be(),i=mt(l);i.tag=1,i.payload=e,t!=null&&(i.callback=t),e=dt(n,i,l),e!==null&&(xe(e,n,l),xl(e,n,l))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=be(),l=mt(t);l.tag=2,e!=null&&(l.callback=e),e=dt(n,l,t),e!==null&&(xe(e,n,t),xl(e,n,t))}};function uf(n,e,t,l,i,c,u){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(l,c,u):e.prototype&&e.prototype.isPureReactComponent?!ll(t,l)||!ll(i,c):!0}function rf(n,e,t,l){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,l),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,l),e.state!==n&&Rc.enqueueReplaceState(e,e.state,null)}function $t(n,e){var t=e;if("ref"in e){t={};for(var l in e)l!=="ref"&&(t[l]=e[l])}if(n=n.defaultProps){t===e&&(t=O({},t));for(var i in n)t[i]===void 0&&(t[i]=n[i])}return t}function of(n){ca(n)}function ff(n){console.error(n)}function xf(n){ca(n)}function za(n,e){try{var t=n.onUncaughtError;t(e.value,{componentStack:e.stack})}catch(l){setTimeout(function(){throw l})}}function sf(n,e,t){try{var l=n.onCaughtError;l(t.value,{componentStack:t.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function jc(n,e,t){return t=mt(t),t.tag=3,t.payload={element:null},t.callback=function(){za(n,e)},t}function pf(n){return n=mt(n),n.tag=3,n}function yf(n,e,t,l){var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var c=l.value;n.payload=function(){return i(c)},n.callback=function(){sf(e,t,l)}}var u=t.stateNode;u!==null&&typeof u.componentDidCatch=="function"&&(n.callback=function(){sf(e,t,l),typeof i!="function"&&(At===null?At=new Set([this]):At.add(this));var x=l.stack;this.componentDidCatch(l.value,{componentStack:x!==null?x:""})})}function G1(n,e,t,l,i){if(t.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(e=t.alternate,e!==null&&v0(e,t,i,!0),t=ve.current,t!==null){switch(t.tag){case 31:case 13:return Ne===null?Xa():t.alternate===null&&Mn===0&&(Mn=3),t.flags&=-257,t.flags|=65536,t.lanes=i,l===ma?t.flags|=16384:(e=t.updateQueue,e===null?t.updateQueue=new Set([l]):e.add(l),iu(n,l,i)),!1;case 22:return t.flags|=65536,l===ma?t.flags|=16384:(e=t.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([l])},t.updateQueue=e):(t=e.retryQueue,t===null?e.retryQueue=new Set([l]):t.add(l)),iu(n,l,i)),!1}throw Error(o(435,t.tag))}return iu(n,l,i),Xa(),!1}if(on)return e=ve.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=i,l!==Pi&&(n=Error(o(422),{cause:l}),cl(Te(n,t)))):(l!==Pi&&(e=Error(o(423),{cause:l}),cl(Te(e,t))),n=n.current.alternate,n.flags|=65536,i&=-i,n.lanes|=i,l=Te(l,t),i=jc(n.stateNode,l,i),fc(n,i),Mn!==4&&(Mn=2)),!1;var c=Error(o(520),{cause:l});if(c=Te(c,t),El===null?El=[c]:El.push(c),Mn!==4&&(Mn=2),e===null)return!0;l=Te(l,t),t=e;do{switch(t.tag){case 3:return t.flags|=65536,n=i&-i,t.lanes|=n,n=jc(t.stateNode,l,n),fc(t,n),!1;case 1:if(e=t.type,c=t.stateNode,(t.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(At===null||!At.has(c))))return t.flags|=65536,i&=-i,t.lanes|=i,i=pf(i),yf(i,n,t,l),fc(t,i),!1}t=t.return}while(t!==null);return!1}var Uc=Error(o(461)),Yn=!1;function Wn(n,e,t,l){e.child=n===null?mo(e,null,t,l):kt(e,n.child,t,l)}function hf(n,e,t,l,i){t=t.render;var c=e.ref;if("ref"in l){var u={};for(var x in l)x!=="ref"&&(u[x]=l[x])}else u=l;return Zt(e),l=mc(n,e,t,u,c,i),x=dc(),n!==null&&!Yn?(vc(n,e,i),Ie(n,e,i)):(on&&x&&$i(e),e.flags|=1,Wn(n,e,l,i),e.child)}function mf(n,e,t,l,i){if(n===null){var c=t.type;return typeof c=="function"&&!Fi(c)&&c.defaultProps===void 0&&t.compare===null?(e.tag=15,e.type=c,df(n,e,c,l,i)):(n=fa(t.type,null,l,e,e.mode,i),n.ref=e.ref,n.return=e,e.child=n)}if(c=n.child,!Kc(n,i)){var u=c.memoizedProps;if(t=t.compare,t=t!==null?t:ll,t(u,l)&&n.ref===e.ref)return Ie(n,e,i)}return e.flags|=1,n=Ve(c,l),n.ref=e.ref,n.return=e,e.child=n}function df(n,e,t,l,i){if(n!==null){var c=n.memoizedProps;if(ll(c,l)&&n.ref===e.ref)if(Yn=!1,e.pendingProps=l=c,Kc(n,i))(n.flags&131072)!==0&&(Yn=!0);else return e.lanes=n.lanes,Ie(n,e,i)}return Hc(n,e,t,l,i)}function vf(n,e,t,l){var i=l.children,c=n!==null?n.memoizedState:null;if(n===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((e.flags&128)!==0){if(c=c!==null?c.baseLanes|t:t,n!==null){for(l=e.child=n.child,i=0;l!==null;)i=i|l.lanes|l.childLanes,l=l.sibling;l=i&~c}else l=0,e.child=null;return gf(n,e,c,t,l)}if((t&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},n!==null&&ya(e,c!==null?c.cachePool:null),c!==null?So(e,c):sc(),qo(e);else return l=e.lanes=536870912,gf(n,e,c!==null?c.baseLanes|t:t,t,l)}else c!==null?(ya(e,c.cachePool),So(e,c),gt(),e.memoizedState=null):(n!==null&&ya(e,null),sc(),gt());return Wn(n,e,i,t),e.child}function vl(n,e){return n!==null&&n.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function gf(n,e,t,l,i){var c=cc();return c=c===null?null:{parent:Bn._currentValue,pool:c},e.memoizedState={baseLanes:t,cachePool:c},n!==null&&ya(e,null),sc(),qo(e),n!==null&&v0(n,e,l,!0),e.childLanes=i,null}function Na(n,e){return e=Da({mode:e.mode,children:e.children},n.mode),e.ref=n.ref,n.child=e,e.return=n,e}function Sf(n,e,t){return kt(e,n.child,null,t),n=Na(e,e.pendingProps),n.flags|=2,ge(e),e.memoizedState=null,n}function K1(n,e,t){var l=e.pendingProps,i=(e.flags&128)!==0;if(e.flags&=-129,n===null){if(on){if(l.mode==="hidden")return n=Na(e,l),e.lanes=536870912,vl(null,n);if(yc(e),(n=Tn)?(n=D2(n,ze),n=n!==null&&n.data==="&"?n:null,n!==null&&(e.memoizedState={dehydrated:n,treeContext:xt!==null?{id:we,overflow:Ye}:null,retryLane:536870912,hydrationErrors:null},t=eo(n),t.return=e,e.child=t,Fn=e,Tn=null)):n=null,n===null)throw pt(e);return e.lanes=536870912,null}return Na(e,l)}var c=n.memoizedState;if(c!==null){var u=c.dehydrated;if(yc(e),i)if(e.flags&256)e.flags&=-257,e=Sf(n,e,t);else if(e.memoizedState!==null)e.child=n.child,e.flags|=128,e=null;else throw Error(o(558));else if(Yn||v0(n,e,t,!1),i=(t&n.childLanes)!==0,Yn||i){if(l=_n,l!==null&&(u=rr(l,t),u!==0&&u!==c.retryLane))throw c.retryLane=u,Xt(n,u),xe(l,n,u),Uc;Xa(),e=Sf(n,e,t)}else n=c.treeContext,Tn=Me(u.nextSibling),Fn=e,on=!0,st=null,ze=!1,n!==null&&ao(e,n),e=Na(e,l),e.flags|=4096;return e}return n=Ve(n.child,{mode:l.mode,children:l.children}),n.ref=e.ref,e.child=n,n.return=e,n}function Ma(n,e){var t=e.ref;if(t===null)n!==null&&n.ref!==null&&(e.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(o(284));(n===null||n.ref!==t)&&(e.flags|=4194816)}}function Hc(n,e,t,l,i){return Zt(e),t=mc(n,e,t,l,void 0,i),l=dc(),n!==null&&!Yn?(vc(n,e,i),Ie(n,e,i)):(on&&l&&$i(e),e.flags|=1,Wn(n,e,t,i),e.child)}function qf(n,e,t,l,i,c){return Zt(e),e.updateQueue=null,t=Ao(e,l,t,i),bo(n),l=dc(),n!==null&&!Yn?(vc(n,e,c),Ie(n,e,c)):(on&&l&&$i(e),e.flags|=1,Wn(n,e,t,c),e.child)}function bf(n,e,t,l,i){if(Zt(e),e.stateNode===null){var c=y0,u=t.contextType;typeof u=="object"&&u!==null&&(c=kn(u)),c=new t(l,c),e.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=Rc,e.stateNode=c,c._reactInternals=e,c=e.stateNode,c.props=l,c.state=e.memoizedState,c.refs={},rc(e),u=t.contextType,c.context=typeof u=="object"&&u!==null?kn(u):y0,c.state=e.memoizedState,u=t.getDerivedStateFromProps,typeof u=="function"&&(Dc(e,t,u,l),c.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(u=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),u!==c.state&&Rc.enqueueReplaceState(c,c.state,null),pl(e,l,c,i),sl(),c.state=e.memoizedState),typeof c.componentDidMount=="function"&&(e.flags|=4194308),l=!0}else if(n===null){c=e.stateNode;var x=e.memoizedProps,h=$t(t,x);c.props=h;var _=c.context,z=t.contextType;u=y0,typeof z=="object"&&z!==null&&(u=kn(z));var D=t.getDerivedStateFromProps;z=typeof D=="function"||typeof c.getSnapshotBeforeUpdate=="function",x=e.pendingProps!==x,z||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(x||_!==u)&&rf(e,c,l,u),ht=!1;var E=e.memoizedState;c.state=E,pl(e,l,c,i),sl(),_=e.memoizedState,x||E!==_||ht?(typeof D=="function"&&(Dc(e,t,D,l),_=e.memoizedState),(h=ht||uf(e,t,h,l,E,_,u))?(z||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(e.flags|=4194308)):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=l,e.memoizedState=_),c.props=l,c.state=_,c.context=u,l=h):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),l=!1)}else{c=e.stateNode,oc(n,e),u=e.memoizedProps,z=$t(t,u),c.props=z,D=e.pendingProps,E=c.context,_=t.contextType,h=y0,typeof _=="object"&&_!==null&&(h=kn(_)),x=t.getDerivedStateFromProps,(_=typeof x=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(u!==D||E!==h)&&rf(e,c,l,h),ht=!1,E=e.memoizedState,c.state=E,pl(e,l,c,i),sl();var C=e.memoizedState;u!==D||E!==C||ht||n!==null&&n.dependencies!==null&&sa(n.dependencies)?(typeof x=="function"&&(Dc(e,t,x,l),C=e.memoizedState),(z=ht||uf(e,t,z,l,E,C,h)||n!==null&&n.dependencies!==null&&sa(n.dependencies))?(_||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(l,C,h),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(l,C,h)),typeof c.componentDidUpdate=="function"&&(e.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof c.componentDidUpdate!="function"||u===n.memoizedProps&&E===n.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||u===n.memoizedProps&&E===n.memoizedState||(e.flags|=1024),e.memoizedProps=l,e.memoizedState=C),c.props=l,c.state=C,c.context=h,l=z):(typeof c.componentDidUpdate!="function"||u===n.memoizedProps&&E===n.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||u===n.memoizedProps&&E===n.memoizedState||(e.flags|=1024),l=!1)}return c=l,Ma(n,e),l=(e.flags&128)!==0,c||l?(c=e.stateNode,t=l&&typeof t.getDerivedStateFromError!="function"?null:c.render(),e.flags|=1,n!==null&&l?(e.child=kt(e,n.child,null,i),e.child=kt(e,null,t,i)):Wn(n,e,t,i),e.memoizedState=c.state,n=e.child):n=Ie(n,e,i),n}function Af(n,e,t,l){return Kt(),e.flags|=256,Wn(n,e,t,l),e.child}var Bc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function wc(n){return{baseLanes:n,cachePool:fo()}}function Yc(n,e,t){return n=n!==null?n.childLanes&~t:0,e&&(n|=qe),n}function _f(n,e,t){var l=e.pendingProps,i=!1,c=(e.flags&128)!==0,u;if((u=c)||(u=n!==null&&n.memoizedState===null?!1:(jn.current&2)!==0),u&&(i=!0,e.flags&=-129),u=(e.flags&32)!==0,e.flags&=-33,n===null){if(on){if(i?vt(e):gt(),(n=Tn)?(n=D2(n,ze),n=n!==null&&n.data!=="&"?n:null,n!==null&&(e.memoizedState={dehydrated:n,treeContext:xt!==null?{id:we,overflow:Ye}:null,retryLane:536870912,hydrationErrors:null},t=eo(n),t.return=e,e.child=t,Fn=e,Tn=null)):n=null,n===null)throw pt(e);return qu(n)?e.lanes=32:e.lanes=536870912,null}var x=l.children;return l=l.fallback,i?(gt(),i=e.mode,x=Da({mode:"hidden",children:x},i),l=Gt(l,i,t,null),x.return=e,l.return=e,x.sibling=l,e.child=x,l=e.child,l.memoizedState=wc(t),l.childLanes=Yc(n,u,t),e.memoizedState=Bc,vl(null,l)):(vt(e),Lc(e,x))}var h=n.memoizedState;if(h!==null&&(x=h.dehydrated,x!==null)){if(c)e.flags&256?(vt(e),e.flags&=-257,e=Xc(n,e,t)):e.memoizedState!==null?(gt(),e.child=n.child,e.flags|=128,e=null):(gt(),x=l.fallback,i=e.mode,l=Da({mode:"visible",children:l.children},i),x=Gt(x,i,t,null),x.flags|=2,l.return=e,x.return=e,l.sibling=x,e.child=l,kt(e,n.child,null,t),l=e.child,l.memoizedState=wc(t),l.childLanes=Yc(n,u,t),e.memoizedState=Bc,e=vl(null,l));else if(vt(e),qu(x)){if(u=x.nextSibling&&x.nextSibling.dataset,u)var _=u.dgst;u=_,l=Error(o(419)),l.stack="",l.digest=u,cl({value:l,source:null,stack:null}),e=Xc(n,e,t)}else if(Yn||v0(n,e,t,!1),u=(t&n.childLanes)!==0,Yn||u){if(u=_n,u!==null&&(l=rr(u,t),l!==0&&l!==h.retryLane))throw h.retryLane=l,Xt(n,l),xe(u,n,l),Uc;Su(x)||Xa(),e=Xc(n,e,t)}else Su(x)?(e.flags|=192,e.child=n.child,e=null):(n=h.treeContext,Tn=Me(x.nextSibling),Fn=e,on=!0,st=null,ze=!1,n!==null&&ao(e,n),e=Lc(e,l.children),e.flags|=4096);return e}return i?(gt(),x=l.fallback,i=e.mode,h=n.child,_=h.sibling,l=Ve(h,{mode:"hidden",children:l.children}),l.subtreeFlags=h.subtreeFlags&65011712,_!==null?x=Ve(_,x):(x=Gt(x,i,t,null),x.flags|=2),x.return=e,l.return=e,l.sibling=x,e.child=l,vl(null,l),l=e.child,x=n.child.memoizedState,x===null?x=wc(t):(i=x.cachePool,i!==null?(h=Bn._currentValue,i=i.parent!==h?{parent:h,pool:h}:i):i=fo(),x={baseLanes:x.baseLanes|t,cachePool:i}),l.memoizedState=x,l.childLanes=Yc(n,u,t),e.memoizedState=Bc,vl(n.child,l)):(vt(e),t=n.child,n=t.sibling,t=Ve(t,{mode:"visible",children:l.children}),t.return=e,t.sibling=null,n!==null&&(u=e.deletions,u===null?(e.deletions=[n],e.flags|=16):u.push(n)),e.child=t,e.memoizedState=null,t)}function Lc(n,e){return e=Da({mode:"visible",children:e},n.mode),e.return=n,n.child=e}function Da(n,e){return n=de(22,n,null,e),n.lanes=0,n}function Xc(n,e,t){return kt(e,n.child,null,t),n=Lc(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function Ef(n,e,t){n.lanes|=e;var l=n.alternate;l!==null&&(l.lanes|=e),tc(n.return,e,t)}function Gc(n,e,t,l,i,c){var u=n.memoizedState;u===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:l,tail:t,tailMode:i,treeForkCount:c}:(u.isBackwards=e,u.rendering=null,u.renderingStartTime=0,u.last=l,u.tail=t,u.tailMode=i,u.treeForkCount=c)}function Tf(n,e,t){var l=e.pendingProps,i=l.revealOrder,c=l.tail;l=l.children;var u=jn.current,x=(u&2)!==0;if(x?(u=u&1|2,e.flags|=128):u&=1,w(jn,u),Wn(n,e,l,t),l=on?il:0,!x&&n!==null&&(n.flags&128)!==0)n:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Ef(n,t,e);else if(n.tag===19)Ef(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break n;for(;n.sibling===null;){if(n.return===null||n.return===e)break n;n=n.return}n.sibling.return=n.return,n=n.sibling}switch(i){case"forwards":for(t=e.child,i=null;t!==null;)n=t.alternate,n!==null&&Sa(n)===null&&(i=t),t=t.sibling;t=i,t===null?(i=e.child,e.child=null):(i=t.sibling,t.sibling=null),Gc(e,!1,i,t,c,l);break;case"backwards":case"unstable_legacy-backwards":for(t=null,i=e.child,e.child=null;i!==null;){if(n=i.alternate,n!==null&&Sa(n)===null){e.child=i;break}n=i.sibling,i.sibling=t,t=i,i=n}Gc(e,!0,t,null,c,l);break;case"together":Gc(e,!1,null,null,void 0,l);break;default:e.memoizedState=null}return e.child}function Ie(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),bt|=e.lanes,(t&e.childLanes)===0)if(n!==null){if(v0(n,e,t,!1),(t&e.childLanes)===0)return null}else return null;if(n!==null&&e.child!==n.child)throw Error(o(153));if(e.child!==null){for(n=e.child,t=Ve(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=Ve(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function Kc(n,e){return(n.lanes&e)!==0?!0:(n=n.dependencies,!!(n!==null&&sa(n)))}function Q1(n,e,t){switch(e.tag){case 3:te(e,e.stateNode.containerInfo),yt(e,Bn,n.memoizedState.cache),Kt();break;case 27:case 5:Q0(e);break;case 4:te(e,e.stateNode.containerInfo);break;case 10:yt(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,yc(e),null;break;case 13:var l=e.memoizedState;if(l!==null)return l.dehydrated!==null?(vt(e),e.flags|=128,null):(t&e.child.childLanes)!==0?_f(n,e,t):(vt(e),n=Ie(n,e,t),n!==null?n.sibling:null);vt(e);break;case 19:var i=(n.flags&128)!==0;if(l=(t&e.childLanes)!==0,l||(v0(n,e,t,!1),l=(t&e.childLanes)!==0),i){if(l)return Tf(n,e,t);e.flags|=128}if(i=e.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),w(jn,jn.current),l)break;return null;case 22:return e.lanes=0,vf(n,e,t,e.pendingProps);case 24:yt(e,Bn,n.memoizedState.cache)}return Ie(n,e,t)}function Of(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps)Yn=!0;else{if(!Kc(n,t)&&(e.flags&128)===0)return Yn=!1,Q1(n,e,t);Yn=(n.flags&131072)!==0}else Yn=!1,on&&(e.flags&1048576)!==0&&lo(e,il,e.index);switch(e.lanes=0,e.tag){case 16:n:{var l=e.pendingProps;if(n=Jt(e.elementType),e.type=n,typeof n=="function")Fi(n)?(l=$t(n,l),e.tag=1,e=bf(null,e,n,l,t)):(e.tag=0,e=Hc(null,e,n,l,t));else{if(n!=null){var i=n.$$typeof;if(i===tn){e.tag=11,e=hf(null,e,n,l,t);break n}else if(i===en){e.tag=14,e=mf(null,e,n,l,t);break n}}throw e=Re(n)||n,Error(o(306,e,""))}}return e;case 0:return Hc(n,e,e.type,e.pendingProps,t);case 1:return l=e.type,i=$t(l,e.pendingProps),bf(n,e,l,i,t);case 3:n:{if(te(e,e.stateNode.containerInfo),n===null)throw Error(o(387));l=e.pendingProps;var c=e.memoizedState;i=c.element,oc(n,e),pl(e,l,null,t);var u=e.memoizedState;if(l=u.cache,yt(e,Bn,l),l!==c.cache&&lc(e,[Bn],t,!0),sl(),l=u.element,c.isDehydrated)if(c={element:l,isDehydrated:!1,cache:u.cache},e.updateQueue.baseState=c,e.memoizedState=c,e.flags&256){e=Af(n,e,l,t);break n}else if(l!==i){i=Te(Error(o(424)),e),cl(i),e=Af(n,e,l,t);break n}else{switch(n=e.stateNode.containerInfo,n.nodeType){case 9:n=n.body;break;default:n=n.nodeName==="HTML"?n.ownerDocument.body:n}for(Tn=Me(n.firstChild),Fn=e,on=!0,st=null,ze=!0,t=mo(e,null,l,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling}else{if(Kt(),l===i){e=Ie(n,e,t);break n}Wn(n,e,l,t)}e=e.child}return e;case 26:return Ma(n,e),n===null?(t=w2(e.type,null,e.pendingProps,null))?e.memoizedState=t:on||(t=e.type,n=e.pendingProps,l=Fa(ln.current).createElement(t),l[Jn]=e,l[ie]=n,$n(l,t,n),Qn(l),e.stateNode=l):e.memoizedState=w2(e.type,n.memoizedProps,e.pendingProps,n.memoizedState),null;case 27:return Q0(e),n===null&&on&&(l=e.stateNode=U2(e.type,e.pendingProps,ln.current),Fn=e,ze=!0,i=Tn,Ot(e.type)?(bu=i,Tn=Me(l.firstChild)):Tn=i),Wn(n,e,e.pendingProps.children,t),Ma(n,e),n===null&&(e.flags|=4194304),e.child;case 5:return n===null&&on&&((i=l=Tn)&&(l=Sp(l,e.type,e.pendingProps,ze),l!==null?(e.stateNode=l,Fn=e,Tn=Me(l.firstChild),ze=!1,i=!0):i=!1),i||pt(e)),Q0(e),i=e.type,c=e.pendingProps,u=n!==null?n.memoizedProps:null,l=c.children,du(i,c)?l=null:u!==null&&du(i,u)&&(e.flags|=32),e.memoizedState!==null&&(i=mc(n,e,U1,null,null,t),Rl._currentValue=i),Ma(n,e),Wn(n,e,l,t),e.child;case 6:return n===null&&on&&((n=t=Tn)&&(t=qp(t,e.pendingProps,ze),t!==null?(e.stateNode=t,Fn=e,Tn=null,n=!0):n=!1),n||pt(e)),null;case 13:return _f(n,e,t);case 4:return te(e,e.stateNode.containerInfo),l=e.pendingProps,n===null?e.child=kt(e,null,l,t):Wn(n,e,l,t),e.child;case 11:return hf(n,e,e.type,e.pendingProps,t);case 7:return Wn(n,e,e.pendingProps,t),e.child;case 8:return Wn(n,e,e.pendingProps.children,t),e.child;case 12:return Wn(n,e,e.pendingProps.children,t),e.child;case 10:return l=e.pendingProps,yt(e,e.type,l.value),Wn(n,e,l.children,t),e.child;case 9:return i=e.type._context,l=e.pendingProps.children,Zt(e),i=kn(i),l=l(i),e.flags|=1,Wn(n,e,l,t),e.child;case 14:return mf(n,e,e.type,e.pendingProps,t);case 15:return df(n,e,e.type,e.pendingProps,t);case 19:return Tf(n,e,t);case 31:return K1(n,e,t);case 22:return vf(n,e,t,e.pendingProps);case 24:return Zt(e),l=kn(Bn),n===null?(i=cc(),i===null&&(i=_n,c=ac(),i.pooledCache=c,c.refCount++,c!==null&&(i.pooledCacheLanes|=t),i=c),e.memoizedState={parent:l,cache:i},rc(e),yt(e,Bn,i)):((n.lanes&t)!==0&&(oc(n,e),pl(e,null,null,t),sl()),i=n.memoizedState,c=e.memoizedState,i.parent!==l?(i={parent:l,cache:l},e.memoizedState=i,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=i),yt(e,Bn,l)):(l=c.cache,yt(e,Bn,l),l!==i.cache&&lc(e,[Bn],t,!0))),Wn(n,e,e.pendingProps.children,t),e.child;case 29:throw e.pendingProps}throw Error(o(156,e.tag))}function Pe(n){n.flags|=4}function Qc(n,e,t,l,i){if((e=(n.mode&32)!==0)&&(e=!1),e){if(n.flags|=16777216,(i&335544128)===i)if(n.stateNode.complete)n.flags|=8192;else if(n2())n.flags|=8192;else throw Ft=ma,uc}else n.flags&=-16777217}function Cf(n,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)n.flags&=-16777217;else if(n.flags|=16777216,!K2(e))if(n2())n.flags|=8192;else throw Ft=ma,uc}function Ra(n,e){e!==null&&(n.flags|=4),n.flags&16384&&(e=n.tag!==22?ir():536870912,n.lanes|=e,N0|=e)}function gl(n,e){if(!on)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var l=null;t!==null;)t.alternate!==null&&(l=t),t=t.sibling;l===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:l.sibling=null}}function On(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,l=0;if(e)for(var i=n.child;i!==null;)t|=i.lanes|i.childLanes,l|=i.subtreeFlags&65011712,l|=i.flags&65011712,i.return=n,i=i.sibling;else for(i=n.child;i!==null;)t|=i.lanes|i.childLanes,l|=i.subtreeFlags,l|=i.flags,i.return=n,i=i.sibling;return n.subtreeFlags|=l,n.childLanes=t,e}function Z1(n,e,t){var l=e.pendingProps;switch(Ii(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return On(e),null;case 1:return On(e),null;case 3:return t=e.stateNode,l=null,n!==null&&(l=n.memoizedState.cache),e.memoizedState.cache!==l&&(e.flags|=2048),ke(Bn),Rn(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(n===null||n.child===null)&&(d0(e)?Pe(e):n===null||n.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,nc())),On(e),null;case 26:var i=e.type,c=e.memoizedState;return n===null?(Pe(e),c!==null?(On(e),Cf(e,c)):(On(e),Qc(e,i,null,l,t))):c?c!==n.memoizedState?(Pe(e),On(e),Cf(e,c)):(On(e),e.flags&=-16777217):(n=n.memoizedProps,n!==l&&Pe(e),On(e),Qc(e,i,n,l,t)),null;case 27:if(Ql(e),t=ln.current,i=e.type,n!==null&&e.stateNode!=null)n.memoizedProps!==l&&Pe(e);else{if(!l){if(e.stateNode===null)throw Error(o(166));return On(e),null}n=G.current,d0(e)?io(e):(n=U2(i,l,t),e.stateNode=n,Pe(e))}return On(e),null;case 5:if(Ql(e),i=e.type,n!==null&&e.stateNode!=null)n.memoizedProps!==l&&Pe(e);else{if(!l){if(e.stateNode===null)throw Error(o(166));return On(e),null}if(c=G.current,d0(e))io(e);else{var u=Fa(ln.current);switch(c){case 1:c=u.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:c=u.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":c=u.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":c=u.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":c=u.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof l.is=="string"?u.createElement("select",{is:l.is}):u.createElement("select"),l.multiple?c.multiple=!0:l.size&&(c.size=l.size);break;default:c=typeof l.is=="string"?u.createElement(i,{is:l.is}):u.createElement(i)}}c[Jn]=e,c[ie]=l;n:for(u=e.child;u!==null;){if(u.tag===5||u.tag===6)c.appendChild(u.stateNode);else if(u.tag!==4&&u.tag!==27&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===e)break n;for(;u.sibling===null;){if(u.return===null||u.return===e)break n;u=u.return}u.sibling.return=u.return,u=u.sibling}e.stateNode=c;n:switch($n(c,i,l),i){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break n;case"img":l=!0;break n;default:l=!1}l&&Pe(e)}}return On(e),Qc(e,e.type,n===null?null:n.memoizedProps,e.pendingProps,t),null;case 6:if(n&&e.stateNode!=null)n.memoizedProps!==l&&Pe(e);else{if(typeof l!="string"&&e.stateNode===null)throw Error(o(166));if(n=ln.current,d0(e)){if(n=e.stateNode,t=e.memoizedProps,l=null,i=Fn,i!==null)switch(i.tag){case 27:case 5:l=i.memoizedProps}n[Jn]=e,n=!!(n.nodeValue===t||l!==null&&l.suppressHydrationWarning===!0||_2(n.nodeValue,t)),n||pt(e,!0)}else n=Fa(n).createTextNode(l),n[Jn]=e,e.stateNode=n}return On(e),null;case 31:if(t=e.memoizedState,n===null||n.memoizedState!==null){if(l=d0(e),t!==null){if(n===null){if(!l)throw Error(o(318));if(n=e.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(o(557));n[Jn]=e}else Kt(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;On(e),n=!1}else t=nc(),n!==null&&n.memoizedState!==null&&(n.memoizedState.hydrationErrors=t),n=!0;if(!n)return e.flags&256?(ge(e),e):(ge(e),null);if((e.flags&128)!==0)throw Error(o(558))}return On(e),null;case 13:if(l=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(i=d0(e),l!==null&&l.dehydrated!==null){if(n===null){if(!i)throw Error(o(318));if(i=e.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(o(317));i[Jn]=e}else Kt(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;On(e),i=!1}else i=nc(),n!==null&&n.memoizedState!==null&&(n.memoizedState.hydrationErrors=i),i=!0;if(!i)return e.flags&256?(ge(e),e):(ge(e),null)}return ge(e),(e.flags&128)!==0?(e.lanes=t,e):(t=l!==null,n=n!==null&&n.memoizedState!==null,t&&(l=e.child,i=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(i=l.alternate.memoizedState.cachePool.pool),c=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(c=l.memoizedState.cachePool.pool),c!==i&&(l.flags|=2048)),t!==n&&t&&(e.child.flags|=8192),Ra(e,e.updateQueue),On(e),null);case 4:return Rn(),n===null&&su(e.stateNode.containerInfo),On(e),null;case 10:return ke(e.type),On(e),null;case 19:if(R(jn),l=e.memoizedState,l===null)return On(e),null;if(i=(e.flags&128)!==0,c=l.rendering,c===null)if(i)gl(l,!1);else{if(Mn!==0||n!==null&&(n.flags&128)!==0)for(n=e.child;n!==null;){if(c=Sa(n),c!==null){for(e.flags|=128,gl(l,!1),n=c.updateQueue,e.updateQueue=n,Ra(e,n),e.subtreeFlags=0,n=t,t=e.child;t!==null;)no(t,n),t=t.sibling;return w(jn,jn.current&1|2),on&&Je(e,l.treeForkCount),e.child}n=n.sibling}l.tail!==null&&pe()>wa&&(e.flags|=128,i=!0,gl(l,!1),e.lanes=4194304)}else{if(!i)if(n=Sa(c),n!==null){if(e.flags|=128,i=!0,n=n.updateQueue,e.updateQueue=n,Ra(e,n),gl(l,!0),l.tail===null&&l.tailMode==="hidden"&&!c.alternate&&!on)return On(e),null}else 2*pe()-l.renderingStartTime>wa&&t!==536870912&&(e.flags|=128,i=!0,gl(l,!1),e.lanes=4194304);l.isBackwards?(c.sibling=e.child,e.child=c):(n=l.last,n!==null?n.sibling=c:e.child=c,l.last=c)}return l.tail!==null?(n=l.tail,l.rendering=n,l.tail=n.sibling,l.renderingStartTime=pe(),n.sibling=null,t=jn.current,w(jn,i?t&1|2:t&1),on&&Je(e,l.treeForkCount),n):(On(e),null);case 22:case 23:return ge(e),pc(),l=e.memoizedState!==null,n!==null?n.memoizedState!==null!==l&&(e.flags|=8192):l&&(e.flags|=8192),l?(t&536870912)!==0&&(e.flags&128)===0&&(On(e),e.subtreeFlags&6&&(e.flags|=8192)):On(e),t=e.updateQueue,t!==null&&Ra(e,t.retryQueue),t=null,n!==null&&n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),l=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(l=e.memoizedState.cachePool.pool),l!==t&&(e.flags|=2048),n!==null&&R(Vt),null;case 24:return t=null,n!==null&&(t=n.memoizedState.cache),e.memoizedState.cache!==t&&(e.flags|=2048),ke(Bn),On(e),null;case 25:return null;case 30:return null}throw Error(o(156,e.tag))}function V1(n,e){switch(Ii(e),e.tag){case 1:return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return ke(Bn),Rn(),n=e.flags,(n&65536)!==0&&(n&128)===0?(e.flags=n&-65537|128,e):null;case 26:case 27:case 5:return Ql(e),null;case 31:if(e.memoizedState!==null){if(ge(e),e.alternate===null)throw Error(o(340));Kt()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 13:if(ge(e),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(o(340));Kt()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return R(jn),null;case 4:return Rn(),null;case 10:return ke(e.type),null;case 22:case 23:return ge(e),pc(),n!==null&&R(Vt),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 24:return ke(Bn),null;case 25:return null;default:return null}}function zf(n,e){switch(Ii(e),e.tag){case 3:ke(Bn),Rn();break;case 26:case 27:case 5:Ql(e);break;case 4:Rn();break;case 31:e.memoizedState!==null&&ge(e);break;case 13:ge(e);break;case 19:R(jn);break;case 10:ke(e.type);break;case 22:case 23:ge(e),pc(),n!==null&&R(Vt);break;case 24:ke(Bn)}}function Sl(n,e){try{var t=e.updateQueue,l=t!==null?t.lastEffect:null;if(l!==null){var i=l.next;t=i;do{if((t.tag&n)===n){l=void 0;var c=t.create,u=t.inst;l=c(),u.destroy=l}t=t.next}while(t!==i)}}catch(x){dn(e,e.return,x)}}function St(n,e,t){try{var l=e.updateQueue,i=l!==null?l.lastEffect:null;if(i!==null){var c=i.next;l=c;do{if((l.tag&n)===n){var u=l.inst,x=u.destroy;if(x!==void 0){u.destroy=void 0,i=e;var h=t,_=x;try{_()}catch(z){dn(i,h,z)}}}l=l.next}while(l!==c)}}catch(z){dn(e,e.return,z)}}function Nf(n){var e=n.updateQueue;if(e!==null){var t=n.stateNode;try{go(e,t)}catch(l){dn(n,n.return,l)}}}function Mf(n,e,t){t.props=$t(n.type,n.memoizedProps),t.state=n.memoizedState;try{t.componentWillUnmount()}catch(l){dn(n,e,l)}}function ql(n,e){try{var t=n.ref;if(t!==null){switch(n.tag){case 26:case 27:case 5:var l=n.stateNode;break;case 30:l=n.stateNode;break;default:l=n.stateNode}typeof t=="function"?n.refCleanup=t(l):t.current=l}}catch(i){dn(n,e,i)}}function Le(n,e){var t=n.ref,l=n.refCleanup;if(t!==null)if(typeof l=="function")try{l()}catch(i){dn(n,e,i)}finally{n.refCleanup=null,n=n.alternate,n!=null&&(n.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(i){dn(n,e,i)}else t.current=null}function Df(n){var e=n.type,t=n.memoizedProps,l=n.stateNode;try{n:switch(e){case"button":case"input":case"select":case"textarea":t.autoFocus&&l.focus();break n;case"img":t.src?l.src=t.src:t.srcSet&&(l.srcset=t.srcSet)}}catch(i){dn(n,n.return,i)}}function Zc(n,e,t){try{var l=n.stateNode;yp(l,n.type,t,e),l[ie]=e}catch(i){dn(n,n.return,i)}}function Rf(n){return n.tag===5||n.tag===3||n.tag===26||n.tag===27&&Ot(n.type)||n.tag===4}function Vc(n){n:for(;;){for(;n.sibling===null;){if(n.return===null||Rf(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.tag===27&&Ot(n.type)||n.flags&2||n.child===null||n.tag===4)continue n;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Jc(n,e,t){var l=n.tag;if(l===5||l===6)n=n.stateNode,e?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(n,e):(e=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,e.appendChild(n),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=Qe));else if(l!==4&&(l===27&&Ot(n.type)&&(t=n.stateNode,e=null),n=n.child,n!==null))for(Jc(n,e,t),n=n.sibling;n!==null;)Jc(n,e,t),n=n.sibling}function ja(n,e,t){var l=n.tag;if(l===5||l===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(l!==4&&(l===27&&Ot(n.type)&&(t=n.stateNode),n=n.child,n!==null))for(ja(n,e,t),n=n.sibling;n!==null;)ja(n,e,t),n=n.sibling}function jf(n){var e=n.stateNode,t=n.memoizedProps;try{for(var l=n.type,i=e.attributes;i.length;)e.removeAttributeNode(i[0]);$n(e,l,t),e[Jn]=n,e[ie]=t}catch(c){dn(n,n.return,c)}}var nt=!1,Ln=!1,Fc=!1,Uf=typeof WeakSet=="function"?WeakSet:Set,Zn=null;function J1(n,e){if(n=n.containerInfo,hu=ei,n=Zr(n),Xi(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else n:{t=(t=n.ownerDocument)&&t.defaultView||window;var l=t.getSelection&&t.getSelection();if(l&&l.rangeCount!==0){t=l.anchorNode;var i=l.anchorOffset,c=l.focusNode;l=l.focusOffset;try{t.nodeType,c.nodeType}catch{t=null;break n}var u=0,x=-1,h=-1,_=0,z=0,D=n,E=null;e:for(;;){for(var C;D!==t||i!==0&&D.nodeType!==3||(x=u+i),D!==c||l!==0&&D.nodeType!==3||(h=u+l),D.nodeType===3&&(u+=D.nodeValue.length),(C=D.firstChild)!==null;)E=D,D=C;for(;;){if(D===n)break e;if(E===t&&++_===i&&(x=u),E===c&&++z===l&&(h=u),(C=D.nextSibling)!==null)break;D=E,E=D.parentNode}D=C}t=x===-1||h===-1?null:{start:x,end:h}}else t=null}t=t||{start:0,end:0}}else t=null;for(mu={focusedElem:n,selectionRange:t},ei=!1,Zn=e;Zn!==null;)if(e=Zn,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,Zn=n;else for(;Zn!==null;){switch(e=Zn,c=e.alternate,n=e.flags,e.tag){case 0:if((n&4)!==0&&(n=e.updateQueue,n=n!==null?n.events:null,n!==null))for(t=0;t<n.length;t++)i=n[t],i.ref.impl=i.nextImpl;break;case 11:case 15:break;case 1:if((n&1024)!==0&&c!==null){n=void 0,t=e,i=c.memoizedProps,c=c.memoizedState,l=t.stateNode;try{var L=$t(t.type,i);n=l.getSnapshotBeforeUpdate(L,c),l.__reactInternalSnapshotBeforeUpdate=n}catch(J){dn(t,t.return,J)}}break;case 3:if((n&1024)!==0){if(n=e.stateNode.containerInfo,t=n.nodeType,t===9)gu(n);else if(t===1)switch(n.nodeName){case"HEAD":case"HTML":case"BODY":gu(n);break;default:n.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((n&1024)!==0)throw Error(o(163))}if(n=e.sibling,n!==null){n.return=e.return,Zn=n;break}Zn=e.return}}function Hf(n,e,t){var l=t.flags;switch(t.tag){case 0:case 11:case 15:tt(n,t),l&4&&Sl(5,t);break;case 1:if(tt(n,t),l&4)if(n=t.stateNode,e===null)try{n.componentDidMount()}catch(u){dn(t,t.return,u)}else{var i=$t(t.type,e.memoizedProps);e=e.memoizedState;try{n.componentDidUpdate(i,e,n.__reactInternalSnapshotBeforeUpdate)}catch(u){dn(t,t.return,u)}}l&64&&Nf(t),l&512&&ql(t,t.return);break;case 3:if(tt(n,t),l&64&&(n=t.updateQueue,n!==null)){if(e=null,t.child!==null)switch(t.child.tag){case 27:case 5:e=t.child.stateNode;break;case 1:e=t.child.stateNode}try{go(n,e)}catch(u){dn(t,t.return,u)}}break;case 27:e===null&&l&4&&jf(t);case 26:case 5:tt(n,t),e===null&&l&4&&Df(t),l&512&&ql(t,t.return);break;case 12:tt(n,t);break;case 31:tt(n,t),l&4&&Yf(n,t);break;case 13:tt(n,t),l&4&&Lf(n,t),l&64&&(n=t.memoizedState,n!==null&&(n=n.dehydrated,n!==null&&(t=tp.bind(null,t),bp(n,t))));break;case 22:if(l=t.memoizedState!==null||nt,!l){e=e!==null&&e.memoizedState!==null||Ln,i=nt;var c=Ln;nt=l,(Ln=e)&&!c?lt(n,t,(t.subtreeFlags&8772)!==0):tt(n,t),nt=i,Ln=c}break;case 30:break;default:tt(n,t)}}function Bf(n){var e=n.alternate;e!==null&&(n.alternate=null,Bf(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&_i(e)),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}var zn=null,ue=!1;function et(n,e,t){for(t=t.child;t!==null;)wf(n,e,t),t=t.sibling}function wf(n,e,t){if(ye&&typeof ye.onCommitFiberUnmount=="function")try{ye.onCommitFiberUnmount(Z0,t)}catch{}switch(t.tag){case 26:Ln||Le(t,e),et(n,e,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:Ln||Le(t,e);var l=zn,i=ue;Ot(t.type)&&(zn=t.stateNode,ue=!1),et(n,e,t),Nl(t.stateNode),zn=l,ue=i;break;case 5:Ln||Le(t,e);case 6:if(l=zn,i=ue,zn=null,et(n,e,t),zn=l,ue=i,zn!==null)if(ue)try{(zn.nodeType===9?zn.body:zn.nodeName==="HTML"?zn.ownerDocument.body:zn).removeChild(t.stateNode)}catch(c){dn(t,e,c)}else try{zn.removeChild(t.stateNode)}catch(c){dn(t,e,c)}break;case 18:zn!==null&&(ue?(n=zn,N2(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.stateNode),w0(n)):N2(zn,t.stateNode));break;case 4:l=zn,i=ue,zn=t.stateNode.containerInfo,ue=!0,et(n,e,t),zn=l,ue=i;break;case 0:case 11:case 14:case 15:St(2,t,e),Ln||St(4,t,e),et(n,e,t);break;case 1:Ln||(Le(t,e),l=t.stateNode,typeof l.componentWillUnmount=="function"&&Mf(t,e,l)),et(n,e,t);break;case 21:et(n,e,t);break;case 22:Ln=(l=Ln)||t.memoizedState!==null,et(n,e,t),Ln=l;break;default:et(n,e,t)}}function Yf(n,e){if(e.memoizedState===null&&(n=e.alternate,n!==null&&(n=n.memoizedState,n!==null))){n=n.dehydrated;try{w0(n)}catch(t){dn(e,e.return,t)}}}function Lf(n,e){if(e.memoizedState===null&&(n=e.alternate,n!==null&&(n=n.memoizedState,n!==null&&(n=n.dehydrated,n!==null))))try{w0(n)}catch(t){dn(e,e.return,t)}}function F1(n){switch(n.tag){case 31:case 13:case 19:var e=n.stateNode;return e===null&&(e=n.stateNode=new Uf),e;case 22:return n=n.stateNode,e=n._retryCache,e===null&&(e=n._retryCache=new Uf),e;default:throw Error(o(435,n.tag))}}function Ua(n,e){var t=F1(n);e.forEach(function(l){if(!t.has(l)){t.add(l);var i=lp.bind(null,n,l);l.then(i,i)}})}function re(n,e){var t=e.deletions;if(t!==null)for(var l=0;l<t.length;l++){var i=t[l],c=n,u=e,x=u;n:for(;x!==null;){switch(x.tag){case 27:if(Ot(x.type)){zn=x.stateNode,ue=!1;break n}break;case 5:zn=x.stateNode,ue=!1;break n;case 3:case 4:zn=x.stateNode.containerInfo,ue=!0;break n}x=x.return}if(zn===null)throw Error(o(160));wf(c,u,i),zn=null,ue=!1,c=i.alternate,c!==null&&(c.return=null),i.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)Xf(e,n),e=e.sibling}var He=null;function Xf(n,e){var t=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:re(e,n),oe(n),l&4&&(St(3,n,n.return),Sl(3,n),St(5,n,n.return));break;case 1:re(e,n),oe(n),l&512&&(Ln||t===null||Le(t,t.return)),l&64&&nt&&(n=n.updateQueue,n!==null&&(l=n.callbacks,l!==null&&(t=n.shared.hiddenCallbacks,n.shared.hiddenCallbacks=t===null?l:t.concat(l))));break;case 26:var i=He;if(re(e,n),oe(n),l&512&&(Ln||t===null||Le(t,t.return)),l&4){var c=t!==null?t.memoizedState:null;if(l=n.memoizedState,t===null)if(l===null)if(n.stateNode===null){n:{l=n.type,t=n.memoizedProps,i=i.ownerDocument||i;e:switch(l){case"title":c=i.getElementsByTagName("title")[0],(!c||c[F0]||c[Jn]||c.namespaceURI==="http://www.w3.org/2000/svg"||c.hasAttribute("itemprop"))&&(c=i.createElement(l),i.head.insertBefore(c,i.querySelector("head > title"))),$n(c,l,t),c[Jn]=n,Qn(c),l=c;break n;case"link":var u=X2("link","href",i).get(l+(t.href||""));if(u){for(var x=0;x<u.length;x++)if(c=u[x],c.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&c.getAttribute("rel")===(t.rel==null?null:t.rel)&&c.getAttribute("title")===(t.title==null?null:t.title)&&c.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){u.splice(x,1);break e}}c=i.createElement(l),$n(c,l,t),i.head.appendChild(c);break;case"meta":if(u=X2("meta","content",i).get(l+(t.content||""))){for(x=0;x<u.length;x++)if(c=u[x],c.getAttribute("content")===(t.content==null?null:""+t.content)&&c.getAttribute("name")===(t.name==null?null:t.name)&&c.getAttribute("property")===(t.property==null?null:t.property)&&c.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&c.getAttribute("charset")===(t.charSet==null?null:t.charSet)){u.splice(x,1);break e}}c=i.createElement(l),$n(c,l,t),i.head.appendChild(c);break;default:throw Error(o(468,l))}c[Jn]=n,Qn(c),l=c}n.stateNode=l}else G2(i,n.type,n.stateNode);else n.stateNode=L2(i,l,n.memoizedProps);else c!==l?(c===null?t.stateNode!==null&&(t=t.stateNode,t.parentNode.removeChild(t)):c.count--,l===null?G2(i,n.type,n.stateNode):L2(i,l,n.memoizedProps)):l===null&&n.stateNode!==null&&Zc(n,n.memoizedProps,t.memoizedProps)}break;case 27:re(e,n),oe(n),l&512&&(Ln||t===null||Le(t,t.return)),t!==null&&l&4&&Zc(n,n.memoizedProps,t.memoizedProps);break;case 5:if(re(e,n),oe(n),l&512&&(Ln||t===null||Le(t,t.return)),n.flags&32){i=n.stateNode;try{u0(i,"")}catch(L){dn(n,n.return,L)}}l&4&&n.stateNode!=null&&(i=n.memoizedProps,Zc(n,i,t!==null?t.memoizedProps:i)),l&1024&&(Fc=!0);break;case 6:if(re(e,n),oe(n),l&4){if(n.stateNode===null)throw Error(o(162));l=n.memoizedProps,t=n.stateNode;try{t.nodeValue=l}catch(L){dn(n,n.return,L)}}break;case 3:if($a=null,i=He,He=ka(e.containerInfo),re(e,n),He=i,oe(n),l&4&&t!==null&&t.memoizedState.isDehydrated)try{w0(e.containerInfo)}catch(L){dn(n,n.return,L)}Fc&&(Fc=!1,Gf(n));break;case 4:l=He,He=ka(n.stateNode.containerInfo),re(e,n),oe(n),He=l;break;case 12:re(e,n),oe(n);break;case 31:re(e,n),oe(n),l&4&&(l=n.updateQueue,l!==null&&(n.updateQueue=null,Ua(n,l)));break;case 13:re(e,n),oe(n),n.child.flags&8192&&n.memoizedState!==null!=(t!==null&&t.memoizedState!==null)&&(Ba=pe()),l&4&&(l=n.updateQueue,l!==null&&(n.updateQueue=null,Ua(n,l)));break;case 22:i=n.memoizedState!==null;var h=t!==null&&t.memoizedState!==null,_=nt,z=Ln;if(nt=_||i,Ln=z||h,re(e,n),Ln=z,nt=_,oe(n),l&8192)n:for(e=n.stateNode,e._visibility=i?e._visibility&-2:e._visibility|1,i&&(t===null||h||nt||Ln||It(n)),t=null,e=n;;){if(e.tag===5||e.tag===26){if(t===null){h=t=e;try{if(c=h.stateNode,i)u=c.style,typeof u.setProperty=="function"?u.setProperty("display","none","important"):u.display="none";else{x=h.stateNode;var D=h.memoizedProps.style,E=D!=null&&D.hasOwnProperty("display")?D.display:null;x.style.display=E==null||typeof E=="boolean"?"":(""+E).trim()}}catch(L){dn(h,h.return,L)}}}else if(e.tag===6){if(t===null){h=e;try{h.stateNode.nodeValue=i?"":h.memoizedProps}catch(L){dn(h,h.return,L)}}}else if(e.tag===18){if(t===null){h=e;try{var C=h.stateNode;i?M2(C,!0):M2(h.stateNode,!1)}catch(L){dn(h,h.return,L)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===n)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break n;for(;e.sibling===null;){if(e.return===null||e.return===n)break n;t===e&&(t=null),e=e.return}t===e&&(t=null),e.sibling.return=e.return,e=e.sibling}l&4&&(l=n.updateQueue,l!==null&&(t=l.retryQueue,t!==null&&(l.retryQueue=null,Ua(n,t))));break;case 19:re(e,n),oe(n),l&4&&(l=n.updateQueue,l!==null&&(n.updateQueue=null,Ua(n,l)));break;case 30:break;case 21:break;default:re(e,n),oe(n)}}function oe(n){var e=n.flags;if(e&2){try{for(var t,l=n.return;l!==null;){if(Rf(l)){t=l;break}l=l.return}if(t==null)throw Error(o(160));switch(t.tag){case 27:var i=t.stateNode,c=Vc(n);ja(n,c,i);break;case 5:var u=t.stateNode;t.flags&32&&(u0(u,""),t.flags&=-33);var x=Vc(n);ja(n,x,u);break;case 3:case 4:var h=t.stateNode.containerInfo,_=Vc(n);Jc(n,_,h);break;default:throw Error(o(161))}}catch(z){dn(n,n.return,z)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function Gf(n){if(n.subtreeFlags&1024)for(n=n.child;n!==null;){var e=n;Gf(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),n=n.sibling}}function tt(n,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)Hf(n,e.alternate,e),e=e.sibling}function It(n){for(n=n.child;n!==null;){var e=n;switch(e.tag){case 0:case 11:case 14:case 15:St(4,e,e.return),It(e);break;case 1:Le(e,e.return);var t=e.stateNode;typeof t.componentWillUnmount=="function"&&Mf(e,e.return,t),It(e);break;case 27:Nl(e.stateNode);case 26:case 5:Le(e,e.return),It(e);break;case 22:e.memoizedState===null&&It(e);break;case 30:It(e);break;default:It(e)}n=n.sibling}}function lt(n,e,t){for(t=t&&(e.subtreeFlags&8772)!==0,e=e.child;e!==null;){var l=e.alternate,i=n,c=e,u=c.flags;switch(c.tag){case 0:case 11:case 15:lt(i,c,t),Sl(4,c);break;case 1:if(lt(i,c,t),l=c,i=l.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(_){dn(l,l.return,_)}if(l=c,i=l.updateQueue,i!==null){var x=l.stateNode;try{var h=i.shared.hiddenCallbacks;if(h!==null)for(i.shared.hiddenCallbacks=null,i=0;i<h.length;i++)vo(h[i],x)}catch(_){dn(l,l.return,_)}}t&&u&64&&Nf(c),ql(c,c.return);break;case 27:jf(c);case 26:case 5:lt(i,c,t),t&&l===null&&u&4&&Df(c),ql(c,c.return);break;case 12:lt(i,c,t);break;case 31:lt(i,c,t),t&&u&4&&Yf(i,c);break;case 13:lt(i,c,t),t&&u&4&&Lf(i,c);break;case 22:c.memoizedState===null&&lt(i,c,t),ql(c,c.return);break;case 30:break;default:lt(i,c,t)}e=e.sibling}}function kc(n,e){var t=null;n!==null&&n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),n=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),n!==t&&(n!=null&&n.refCount++,t!=null&&ul(t))}function Wc(n,e){n=null,e.alternate!==null&&(n=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==n&&(e.refCount++,n!=null&&ul(n))}function Be(n,e,t,l){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Kf(n,e,t,l),e=e.sibling}function Kf(n,e,t,l){var i=e.flags;switch(e.tag){case 0:case 11:case 15:Be(n,e,t,l),i&2048&&Sl(9,e);break;case 1:Be(n,e,t,l);break;case 3:Be(n,e,t,l),i&2048&&(n=null,e.alternate!==null&&(n=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==n&&(e.refCount++,n!=null&&ul(n)));break;case 12:if(i&2048){Be(n,e,t,l),n=e.stateNode;try{var c=e.memoizedProps,u=c.id,x=c.onPostCommit;typeof x=="function"&&x(u,e.alternate===null?"mount":"update",n.passiveEffectDuration,-0)}catch(h){dn(e,e.return,h)}}else Be(n,e,t,l);break;case 31:Be(n,e,t,l);break;case 13:Be(n,e,t,l);break;case 23:break;case 22:c=e.stateNode,u=e.alternate,e.memoizedState!==null?c._visibility&2?Be(n,e,t,l):bl(n,e):c._visibility&2?Be(n,e,t,l):(c._visibility|=2,O0(n,e,t,l,(e.subtreeFlags&10256)!==0||!1)),i&2048&&kc(u,e);break;case 24:Be(n,e,t,l),i&2048&&Wc(e.alternate,e);break;default:Be(n,e,t,l)}}function O0(n,e,t,l,i){for(i=i&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var c=n,u=e,x=t,h=l,_=u.flags;switch(u.tag){case 0:case 11:case 15:O0(c,u,x,h,i),Sl(8,u);break;case 23:break;case 22:var z=u.stateNode;u.memoizedState!==null?z._visibility&2?O0(c,u,x,h,i):bl(c,u):(z._visibility|=2,O0(c,u,x,h,i)),i&&_&2048&&kc(u.alternate,u);break;case 24:O0(c,u,x,h,i),i&&_&2048&&Wc(u.alternate,u);break;default:O0(c,u,x,h,i)}e=e.sibling}}function bl(n,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var t=n,l=e,i=l.flags;switch(l.tag){case 22:bl(t,l),i&2048&&kc(l.alternate,l);break;case 24:bl(t,l),i&2048&&Wc(l.alternate,l);break;default:bl(t,l)}e=e.sibling}}var Al=8192;function C0(n,e,t){if(n.subtreeFlags&Al)for(n=n.child;n!==null;)Qf(n,e,t),n=n.sibling}function Qf(n,e,t){switch(n.tag){case 26:C0(n,e,t),n.flags&Al&&n.memoizedState!==null&&jp(t,He,n.memoizedState,n.memoizedProps);break;case 5:C0(n,e,t);break;case 3:case 4:var l=He;He=ka(n.stateNode.containerInfo),C0(n,e,t),He=l;break;case 22:n.memoizedState===null&&(l=n.alternate,l!==null&&l.memoizedState!==null?(l=Al,Al=16777216,C0(n,e,t),Al=l):C0(n,e,t));break;default:C0(n,e,t)}}function Zf(n){var e=n.alternate;if(e!==null&&(n=e.child,n!==null)){e.child=null;do e=n.sibling,n.sibling=null,n=e;while(n!==null)}}function _l(n){var e=n.deletions;if((n.flags&16)!==0){if(e!==null)for(var t=0;t<e.length;t++){var l=e[t];Zn=l,Jf(l,n)}Zf(n)}if(n.subtreeFlags&10256)for(n=n.child;n!==null;)Vf(n),n=n.sibling}function Vf(n){switch(n.tag){case 0:case 11:case 15:_l(n),n.flags&2048&&St(9,n,n.return);break;case 3:_l(n);break;case 12:_l(n);break;case 22:var e=n.stateNode;n.memoizedState!==null&&e._visibility&2&&(n.return===null||n.return.tag!==13)?(e._visibility&=-3,Ha(n)):_l(n);break;default:_l(n)}}function Ha(n){var e=n.deletions;if((n.flags&16)!==0){if(e!==null)for(var t=0;t<e.length;t++){var l=e[t];Zn=l,Jf(l,n)}Zf(n)}for(n=n.child;n!==null;){switch(e=n,e.tag){case 0:case 11:case 15:St(8,e,e.return),Ha(e);break;case 22:t=e.stateNode,t._visibility&2&&(t._visibility&=-3,Ha(e));break;default:Ha(e)}n=n.sibling}}function Jf(n,e){for(;Zn!==null;){var t=Zn;switch(t.tag){case 0:case 11:case 15:St(8,t,e);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var l=t.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:ul(t.memoizedState.cache)}if(l=t.child,l!==null)l.return=t,Zn=l;else n:for(t=n;Zn!==null;){l=Zn;var i=l.sibling,c=l.return;if(Bf(l),l===t){Zn=null;break n}if(i!==null){i.return=c,Zn=i;break n}Zn=c}}}var k1={getCacheForType:function(n){var e=kn(Bn),t=e.data.get(n);return t===void 0&&(t=n(),e.data.set(n,t)),t},cacheSignal:function(){return kn(Bn).controller.signal}},W1=typeof WeakMap=="function"?WeakMap:Map,yn=0,_n=null,an=null,un=0,mn=0,Se=null,qt=!1,z0=!1,$c=!1,at=0,Mn=0,bt=0,Pt=0,Ic=0,qe=0,N0=0,El=null,fe=null,Pc=!1,Ba=0,Ff=0,wa=1/0,Ya=null,At=null,Gn=0,_t=null,M0=null,it=0,nu=0,eu=null,kf=null,Tl=0,tu=null;function be(){return(yn&2)!==0&&un!==0?un&-un:N.T!==null?ru():or()}function Wf(){if(qe===0)if((un&536870912)===0||on){var n=Jl;Jl<<=1,(Jl&3932160)===0&&(Jl=262144),qe=n}else qe=536870912;return n=ve.current,n!==null&&(n.flags|=32),qe}function xe(n,e,t){(n===_n&&(mn===2||mn===9)||n.cancelPendingCommit!==null)&&(D0(n,0),Et(n,un,qe,!1)),J0(n,t),((yn&2)===0||n!==_n)&&(n===_n&&((yn&2)===0&&(Pt|=t),Mn===4&&Et(n,un,qe,!1)),Xe(n))}function $f(n,e,t){if((yn&6)!==0)throw Error(o(327));var l=!t&&(e&127)===0&&(e&n.expiredLanes)===0||V0(n,e),i=l?P1(n,e):au(n,e,!0),c=l;do{if(i===0){z0&&!l&&Et(n,e,0,!1);break}else{if(t=n.current.alternate,c&&!$1(t)){i=au(n,e,!1),c=!1;continue}if(i===2){if(c=e,n.errorRecoveryDisabledLanes&c)var u=0;else u=n.pendingLanes&-536870913,u=u!==0?u:u&536870912?536870912:0;if(u!==0){e=u;n:{var x=n;i=El;var h=x.current.memoizedState.isDehydrated;if(h&&(D0(x,u).flags|=256),u=au(x,u,!1),u!==2){if($c&&!h){x.errorRecoveryDisabledLanes|=c,Pt|=c,i=4;break n}c=fe,fe=i,c!==null&&(fe===null?fe=c:fe.push.apply(fe,c))}i=u}if(c=!1,i!==2)continue}}if(i===1){D0(n,0),Et(n,e,0,!0);break}n:{switch(l=n,c=i,c){case 0:case 1:throw Error(o(345));case 4:if((e&4194048)!==e)break;case 6:Et(l,e,qe,!qt);break n;case 2:fe=null;break;case 3:case 5:break;default:throw Error(o(329))}if((e&62914560)===e&&(i=Ba+300-pe(),10<i)){if(Et(l,e,qe,!qt),kl(l,0,!0)!==0)break n;it=e,l.timeoutHandle=C2(If.bind(null,l,t,fe,Ya,Pc,e,qe,Pt,N0,qt,c,"Throttled",-0,0),i);break n}If(l,t,fe,Ya,Pc,e,qe,Pt,N0,qt,c,null,-0,0)}}break}while(!0);Xe(n)}function If(n,e,t,l,i,c,u,x,h,_,z,D,E,C){if(n.timeoutHandle=-1,D=e.subtreeFlags,D&8192||(D&16785408)===16785408){D={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Qe},Qf(e,c,D);var L=(c&62914560)===c?Ba-pe():(c&4194048)===c?Ff-pe():0;if(L=Up(D,L),L!==null){it=c,n.cancelPendingCommit=L(c2.bind(null,n,e,c,t,l,i,u,x,h,z,D,null,E,C)),Et(n,c,u,!_);return}}c2(n,e,c,t,l,i,u,x,h)}function $1(n){for(var e=n;;){var t=e.tag;if((t===0||t===11||t===15)&&e.flags&16384&&(t=e.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var l=0;l<t.length;l++){var i=t[l],c=i.getSnapshot;i=i.value;try{if(!me(c(),i))return!1}catch{return!1}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Et(n,e,t,l){e&=~Ic,e&=~Pt,n.suspendedLanes|=e,n.pingedLanes&=~e,l&&(n.warmLanes|=e),l=n.expirationTimes;for(var i=e;0<i;){var c=31-he(i),u=1<<c;l[c]=-1,i&=~u}t!==0&&cr(n,t,e)}function La(){return(yn&6)===0?(Ol(0),!1):!0}function lu(){if(an!==null){if(mn===0)var n=an.return;else n=an,Fe=Qt=null,gc(n),b0=null,ol=0,n=an;for(;n!==null;)zf(n.alternate,n),n=n.return;an=null}}function D0(n,e){var t=n.timeoutHandle;t!==-1&&(n.timeoutHandle=-1,dp(t)),t=n.cancelPendingCommit,t!==null&&(n.cancelPendingCommit=null,t()),it=0,lu(),_n=n,an=t=Ve(n.current,null),un=e,mn=0,Se=null,qt=!1,z0=V0(n,e),$c=!1,N0=qe=Ic=Pt=bt=Mn=0,fe=El=null,Pc=!1,(e&8)!==0&&(e|=e&32);var l=n.entangledLanes;if(l!==0)for(n=n.entanglements,l&=e;0<l;){var i=31-he(l),c=1<<i;e|=n[i],l&=~c}return at=e,ua(),t}function Pf(n,e){P=null,N.H=dl,e===q0||e===ha?(e=po(),mn=3):e===uc?(e=po(),mn=4):mn=e===Uc?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,Se=e,an===null&&(Mn=1,za(n,Te(e,n.current)))}function n2(){var n=ve.current;return n===null?!0:(un&4194048)===un?Ne===null:(un&62914560)===un||(un&536870912)!==0?n===Ne:!1}function e2(){var n=N.H;return N.H=dl,n===null?dl:n}function t2(){var n=N.A;return N.A=k1,n}function Xa(){Mn=4,qt||(un&4194048)!==un&&ve.current!==null||(z0=!0),(bt&134217727)===0&&(Pt&134217727)===0||_n===null||Et(_n,un,qe,!1)}function au(n,e,t){var l=yn;yn|=2;var i=e2(),c=t2();(_n!==n||un!==e)&&(Ya=null,D0(n,e)),e=!1;var u=Mn;n:do try{if(mn!==0&&an!==null){var x=an,h=Se;switch(mn){case 8:lu(),u=6;break n;case 3:case 2:case 9:case 6:ve.current===null&&(e=!0);var _=mn;if(mn=0,Se=null,R0(n,x,h,_),t&&z0){u=0;break n}break;default:_=mn,mn=0,Se=null,R0(n,x,h,_)}}I1(),u=Mn;break}catch(z){Pf(n,z)}while(!0);return e&&n.shellSuspendCounter++,Fe=Qt=null,yn=l,N.H=i,N.A=c,an===null&&(_n=null,un=0,ua()),u}function I1(){for(;an!==null;)l2(an)}function P1(n,e){var t=yn;yn|=2;var l=e2(),i=t2();_n!==n||un!==e?(Ya=null,wa=pe()+500,D0(n,e)):z0=V0(n,e);n:do try{if(mn!==0&&an!==null){e=an;var c=Se;e:switch(mn){case 1:mn=0,Se=null,R0(n,e,c,1);break;case 2:case 9:if(xo(c)){mn=0,Se=null,a2(e);break}e=function(){mn!==2&&mn!==9||_n!==n||(mn=7),Xe(n)},c.then(e,e);break n;case 3:mn=7;break n;case 4:mn=5;break n;case 7:xo(c)?(mn=0,Se=null,a2(e)):(mn=0,Se=null,R0(n,e,c,7));break;case 5:var u=null;switch(an.tag){case 26:u=an.memoizedState;case 5:case 27:var x=an;if(u?K2(u):x.stateNode.complete){mn=0,Se=null;var h=x.sibling;if(h!==null)an=h;else{var _=x.return;_!==null?(an=_,Ga(_)):an=null}break e}}mn=0,Se=null,R0(n,e,c,5);break;case 6:mn=0,Se=null,R0(n,e,c,6);break;case 8:lu(),Mn=6;break n;default:throw Error(o(462))}}np();break}catch(z){Pf(n,z)}while(!0);return Fe=Qt=null,N.H=l,N.A=i,yn=t,an!==null?0:(_n=null,un=0,ua(),Mn)}function np(){for(;an!==null&&!As();)l2(an)}function l2(n){var e=Of(n.alternate,n,at);n.memoizedProps=n.pendingProps,e===null?Ga(n):an=e}function a2(n){var e=n,t=e.alternate;switch(e.tag){case 15:case 0:e=qf(t,e,e.pendingProps,e.type,void 0,un);break;case 11:e=qf(t,e,e.pendingProps,e.type.render,e.ref,un);break;case 5:gc(e);default:zf(t,e),e=an=no(e,at),e=Of(t,e,at)}n.memoizedProps=n.pendingProps,e===null?Ga(n):an=e}function R0(n,e,t,l){Fe=Qt=null,gc(e),b0=null,ol=0;var i=e.return;try{if(G1(n,i,e,t,un)){Mn=1,za(n,Te(t,n.current)),an=null;return}}catch(c){if(i!==null)throw an=i,c;Mn=1,za(n,Te(t,n.current)),an=null;return}e.flags&32768?(on||l===1?n=!0:z0||(un&536870912)!==0?n=!1:(qt=n=!0,(l===2||l===9||l===3||l===6)&&(l=ve.current,l!==null&&l.tag===13&&(l.flags|=16384))),i2(e,n)):Ga(e)}function Ga(n){var e=n;do{if((e.flags&32768)!==0){i2(e,qt);return}n=e.return;var t=Z1(e.alternate,e,at);if(t!==null){an=t;return}if(e=e.sibling,e!==null){an=e;return}an=e=n}while(e!==null);Mn===0&&(Mn=5)}function i2(n,e){do{var t=V1(n.alternate,n);if(t!==null){t.flags&=32767,an=t;return}if(t=n.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!e&&(n=n.sibling,n!==null)){an=n;return}an=n=t}while(n!==null);Mn=6,an=null}function c2(n,e,t,l,i,c,u,x,h){n.cancelPendingCommit=null;do Ka();while(Gn!==0);if((yn&6)!==0)throw Error(o(327));if(e!==null){if(e===n.current)throw Error(o(177));if(c=e.lanes|e.childLanes,c|=Vi,Rs(n,t,c,u,x,h),n===_n&&(an=_n=null,un=0),M0=e,_t=n,it=t,nu=c,eu=i,kf=l,(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?(n.callbackNode=null,n.callbackPriority=0,ap(Zl,function(){return x2(),null})):(n.callbackNode=null,n.callbackPriority=0),l=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||l){l=N.T,N.T=null,i=B.p,B.p=2,u=yn,yn|=4;try{J1(n,e,t)}finally{yn=u,B.p=i,N.T=l}}Gn=1,u2(),r2(),o2()}}function u2(){if(Gn===1){Gn=0;var n=_t,e=M0,t=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||t){t=N.T,N.T=null;var l=B.p;B.p=2;var i=yn;yn|=4;try{Xf(e,n);var c=mu,u=Zr(n.containerInfo),x=c.focusedElem,h=c.selectionRange;if(u!==x&&x&&x.ownerDocument&&Qr(x.ownerDocument.documentElement,x)){if(h!==null&&Xi(x)){var _=h.start,z=h.end;if(z===void 0&&(z=_),"selectionStart"in x)x.selectionStart=_,x.selectionEnd=Math.min(z,x.value.length);else{var D=x.ownerDocument||document,E=D&&D.defaultView||window;if(E.getSelection){var C=E.getSelection(),L=x.textContent.length,J=Math.min(h.start,L),qn=h.end===void 0?J:Math.min(h.end,L);!C.extend&&J>qn&&(u=qn,qn=J,J=u);var q=Kr(x,J),m=Kr(x,qn);if(q&&m&&(C.rangeCount!==1||C.anchorNode!==q.node||C.anchorOffset!==q.offset||C.focusNode!==m.node||C.focusOffset!==m.offset)){var A=D.createRange();A.setStart(q.node,q.offset),C.removeAllRanges(),J>qn?(C.addRange(A),C.extend(m.node,m.offset)):(A.setEnd(m.node,m.offset),C.addRange(A))}}}}for(D=[],C=x;C=C.parentNode;)C.nodeType===1&&D.push({element:C,left:C.scrollLeft,top:C.scrollTop});for(typeof x.focus=="function"&&x.focus(),x=0;x<D.length;x++){var M=D[x];M.element.scrollLeft=M.left,M.element.scrollTop=M.top}}ei=!!hu,mu=hu=null}finally{yn=i,B.p=l,N.T=t}}n.current=e,Gn=2}}function r2(){if(Gn===2){Gn=0;var n=_t,e=M0,t=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||t){t=N.T,N.T=null;var l=B.p;B.p=2;var i=yn;yn|=4;try{Hf(n,e.alternate,e)}finally{yn=i,B.p=l,N.T=t}}Gn=3}}function o2(){if(Gn===4||Gn===3){Gn=0,_s();var n=_t,e=M0,t=it,l=kf;(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?Gn=5:(Gn=0,M0=_t=null,f2(n,n.pendingLanes));var i=n.pendingLanes;if(i===0&&(At=null),bi(t),e=e.stateNode,ye&&typeof ye.onCommitFiberRoot=="function")try{ye.onCommitFiberRoot(Z0,e,void 0,(e.current.flags&128)===128)}catch{}if(l!==null){e=N.T,i=B.p,B.p=2,N.T=null;try{for(var c=n.onRecoverableError,u=0;u<l.length;u++){var x=l[u];c(x.value,{componentStack:x.stack})}}finally{N.T=e,B.p=i}}(it&3)!==0&&Ka(),Xe(n),i=n.pendingLanes,(t&261930)!==0&&(i&42)!==0?n===tu?Tl++:(Tl=0,tu=n):Tl=0,Ol(0)}}function f2(n,e){(n.pooledCacheLanes&=e)===0&&(e=n.pooledCache,e!=null&&(n.pooledCache=null,ul(e)))}function Ka(){return u2(),r2(),o2(),x2()}function x2(){if(Gn!==5)return!1;var n=_t,e=nu;nu=0;var t=bi(it),l=N.T,i=B.p;try{B.p=32>t?32:t,N.T=null,t=eu,eu=null;var c=_t,u=it;if(Gn=0,M0=_t=null,it=0,(yn&6)!==0)throw Error(o(331));var x=yn;if(yn|=4,Vf(c.current),Kf(c,c.current,u,t),yn=x,Ol(0,!1),ye&&typeof ye.onPostCommitFiberRoot=="function")try{ye.onPostCommitFiberRoot(Z0,c)}catch{}return!0}finally{B.p=i,N.T=l,f2(n,e)}}function s2(n,e,t){e=Te(t,e),e=jc(n.stateNode,e,2),n=dt(n,e,2),n!==null&&(J0(n,2),Xe(n))}function dn(n,e,t){if(n.tag===3)s2(n,n,t);else for(;e!==null;){if(e.tag===3){s2(e,n,t);break}else if(e.tag===1){var l=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(At===null||!At.has(l))){n=Te(t,n),t=pf(2),l=dt(e,t,2),l!==null&&(yf(t,l,e,n),J0(l,2),Xe(l));break}}e=e.return}}function iu(n,e,t){var l=n.pingCache;if(l===null){l=n.pingCache=new W1;var i=new Set;l.set(e,i)}else i=l.get(e),i===void 0&&(i=new Set,l.set(e,i));i.has(t)||($c=!0,i.add(t),n=ep.bind(null,n,e,t),e.then(n,n))}function ep(n,e,t){var l=n.pingCache;l!==null&&l.delete(e),n.pingedLanes|=n.suspendedLanes&t,n.warmLanes&=~t,_n===n&&(un&t)===t&&(Mn===4||Mn===3&&(un&62914560)===un&&300>pe()-Ba?(yn&2)===0&&D0(n,0):Ic|=t,N0===un&&(N0=0)),Xe(n)}function p2(n,e){e===0&&(e=ir()),n=Xt(n,e),n!==null&&(J0(n,e),Xe(n))}function tp(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),p2(n,t)}function lp(n,e){var t=0;switch(n.tag){case 31:case 13:var l=n.stateNode,i=n.memoizedState;i!==null&&(t=i.retryLane);break;case 19:l=n.stateNode;break;case 22:l=n.stateNode._retryCache;break;default:throw Error(o(314))}l!==null&&l.delete(e),p2(n,t)}function ap(n,e){return vi(n,e)}var Qa=null,j0=null,cu=!1,Za=!1,uu=!1,Tt=0;function Xe(n){n!==j0&&n.next===null&&(j0===null?Qa=j0=n:j0=j0.next=n),Za=!0,cu||(cu=!0,cp())}function Ol(n,e){if(!uu&&Za){uu=!0;do for(var t=!1,l=Qa;l!==null;){if(n!==0){var i=l.pendingLanes;if(i===0)var c=0;else{var u=l.suspendedLanes,x=l.pingedLanes;c=(1<<31-he(42|n)+1)-1,c&=i&~(u&~x),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(t=!0,d2(l,c))}else c=un,c=kl(l,l===_n?c:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(c&3)===0||V0(l,c)||(t=!0,d2(l,c));l=l.next}while(t);uu=!1}}function ip(){y2()}function y2(){Za=cu=!1;var n=0;Tt!==0&&mp()&&(n=Tt);for(var e=pe(),t=null,l=Qa;l!==null;){var i=l.next,c=h2(l,e);c===0?(l.next=null,t===null?Qa=i:t.next=i,i===null&&(j0=t)):(t=l,(n!==0||(c&3)!==0)&&(Za=!0)),l=i}Gn!==0&&Gn!==5||Ol(n),Tt!==0&&(Tt=0)}function h2(n,e){for(var t=n.suspendedLanes,l=n.pingedLanes,i=n.expirationTimes,c=n.pendingLanes&-62914561;0<c;){var u=31-he(c),x=1<<u,h=i[u];h===-1?((x&t)===0||(x&l)!==0)&&(i[u]=Ds(x,e)):h<=e&&(n.expiredLanes|=x),c&=~x}if(e=_n,t=un,t=kl(n,n===e?t:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),l=n.callbackNode,t===0||n===e&&(mn===2||mn===9)||n.cancelPendingCommit!==null)return l!==null&&l!==null&&gi(l),n.callbackNode=null,n.callbackPriority=0;if((t&3)===0||V0(n,t)){if(e=t&-t,e===n.callbackPriority)return e;switch(l!==null&&gi(l),bi(t)){case 2:case 8:t=lr;break;case 32:t=Zl;break;case 268435456:t=ar;break;default:t=Zl}return l=m2.bind(null,n),t=vi(t,l),n.callbackPriority=e,n.callbackNode=t,e}return l!==null&&l!==null&&gi(l),n.callbackPriority=2,n.callbackNode=null,2}function m2(n,e){if(Gn!==0&&Gn!==5)return n.callbackNode=null,n.callbackPriority=0,null;var t=n.callbackNode;if(Ka()&&n.callbackNode!==t)return null;var l=un;return l=kl(n,n===_n?l:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),l===0?null:($f(n,l,e),h2(n,pe()),n.callbackNode!=null&&n.callbackNode===t?m2.bind(null,n):null)}function d2(n,e){if(Ka())return null;$f(n,e,!0)}function cp(){vp(function(){(yn&6)!==0?vi(tr,ip):y2()})}function ru(){if(Tt===0){var n=g0;n===0&&(n=Vl,Vl<<=1,(Vl&261888)===0&&(Vl=256)),Tt=n}return Tt}function v2(n){return n==null||typeof n=="symbol"||typeof n=="boolean"?null:typeof n=="function"?n:Pl(""+n)}function g2(n,e){var t=e.ownerDocument.createElement("input");return t.name=e.name,t.value=e.value,n.id&&t.setAttribute("form",n.id),e.parentNode.insertBefore(t,e),n=new FormData(n),t.parentNode.removeChild(t),n}function up(n,e,t,l,i){if(e==="submit"&&t&&t.stateNode===i){var c=v2((i[ie]||null).action),u=l.submitter;u&&(e=(e=u[ie]||null)?v2(e.formAction):u.getAttribute("formAction"),e!==null&&(c=e,u=null));var x=new la("action","action",null,l,i);n.push({event:x,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(Tt!==0){var h=u?g2(i,u):new FormData(i);Cc(t,{pending:!0,data:h,method:i.method,action:c},null,h)}}else typeof c=="function"&&(x.preventDefault(),h=u?g2(i,u):new FormData(i),Cc(t,{pending:!0,data:h,method:i.method,action:c},c,h))},currentTarget:i}]})}}for(var ou=0;ou<Zi.length;ou++){var fu=Zi[ou],rp=fu.toLowerCase(),op=fu[0].toUpperCase()+fu.slice(1);Ue(rp,"on"+op)}Ue(Fr,"onAnimationEnd"),Ue(kr,"onAnimationIteration"),Ue(Wr,"onAnimationStart"),Ue("dblclick","onDoubleClick"),Ue("focusin","onFocus"),Ue("focusout","onBlur"),Ue(E1,"onTransitionRun"),Ue(T1,"onTransitionStart"),Ue(O1,"onTransitionCancel"),Ue($r,"onTransitionEnd"),i0("onMouseEnter",["mouseout","mouseover"]),i0("onMouseLeave",["mouseout","mouseover"]),i0("onPointerEnter",["pointerout","pointerover"]),i0("onPointerLeave",["pointerout","pointerover"]),Bt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Bt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Bt("onBeforeInput",["compositionend","keypress","textInput","paste"]),Bt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Bt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Bt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Cl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),fp=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Cl));function S2(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var l=n[t],i=l.event;l=l.listeners;n:{var c=void 0;if(e)for(var u=l.length-1;0<=u;u--){var x=l[u],h=x.instance,_=x.currentTarget;if(x=x.listener,h!==c&&i.isPropagationStopped())break n;c=x,i.currentTarget=_;try{c(i)}catch(z){ca(z)}i.currentTarget=null,c=h}else for(u=0;u<l.length;u++){if(x=l[u],h=x.instance,_=x.currentTarget,x=x.listener,h!==c&&i.isPropagationStopped())break n;c=x,i.currentTarget=_;try{c(i)}catch(z){ca(z)}i.currentTarget=null,c=h}}}}function cn(n,e){var t=e[Ai];t===void 0&&(t=e[Ai]=new Set);var l=n+"__bubble";t.has(l)||(q2(e,n,2,!1),t.add(l))}function xu(n,e,t){var l=0;e&&(l|=4),q2(t,n,l,e)}var Va="_reactListening"+Math.random().toString(36).slice(2);function su(n){if(!n[Va]){n[Va]=!0,sr.forEach(function(t){t!=="selectionchange"&&(fp.has(t)||xu(t,!1,n),xu(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Va]||(e[Va]=!0,xu("selectionchange",!1,e))}}function q2(n,e,t,l){switch(W2(e)){case 2:var i=wp;break;case 8:i=Yp;break;default:i=Ou}t=i.bind(null,e,t,n),i=void 0,!Di||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(i=!0),l?i!==void 0?n.addEventListener(e,t,{capture:!0,passive:i}):n.addEventListener(e,t,!0):i!==void 0?n.addEventListener(e,t,{passive:i}):n.addEventListener(e,t,!1)}function pu(n,e,t,l,i){var c=l;if((e&1)===0&&(e&2)===0&&l!==null)n:for(;;){if(l===null)return;var u=l.tag;if(u===3||u===4){var x=l.stateNode.containerInfo;if(x===i)break;if(u===4)for(u=l.return;u!==null;){var h=u.tag;if((h===3||h===4)&&u.stateNode.containerInfo===i)return;u=u.return}for(;x!==null;){if(u=t0(x),u===null)return;if(h=u.tag,h===5||h===6||h===26||h===27){l=c=u;continue n}x=x.parentNode}}l=l.return}_r(function(){var _=c,z=Ni(t),D=[];n:{var E=Ir.get(n);if(E!==void 0){var C=la,L=n;switch(n){case"keypress":if(ea(t)===0)break n;case"keydown":case"keyup":C=l1;break;case"focusin":L="focus",C=Hi;break;case"focusout":L="blur",C=Hi;break;case"beforeblur":case"afterblur":C=Hi;break;case"click":if(t.button===2)break n;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":C=Or;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":C=Zs;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":C=c1;break;case Fr:case kr:case Wr:C=Fs;break;case $r:C=r1;break;case"scroll":case"scrollend":C=Ks;break;case"wheel":C=f1;break;case"copy":case"cut":case"paste":C=Ws;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":C=zr;break;case"toggle":case"beforetoggle":C=s1}var J=(e&4)!==0,qn=!J&&(n==="scroll"||n==="scrollend"),q=J?E!==null?E+"Capture":null:E;J=[];for(var m=_,A;m!==null;){var M=m;if(A=M.stateNode,M=M.tag,M!==5&&M!==26&&M!==27||A===null||q===null||(M=W0(m,q),M!=null&&J.push(zl(m,M,A))),qn)break;m=m.return}0<J.length&&(E=new C(E,L,null,t,z),D.push({event:E,listeners:J}))}}if((e&7)===0){n:{if(E=n==="mouseover"||n==="pointerover",C=n==="mouseout"||n==="pointerout",E&&t!==zi&&(L=t.relatedTarget||t.fromElement)&&(t0(L)||L[e0]))break n;if((C||E)&&(E=z.window===z?z:(E=z.ownerDocument)?E.defaultView||E.parentWindow:window,C?(L=t.relatedTarget||t.toElement,C=_,L=L?t0(L):null,L!==null&&(qn=y(L),J=L.tag,L!==qn||J!==5&&J!==27&&J!==6)&&(L=null)):(C=null,L=_),C!==L)){if(J=Or,M="onMouseLeave",q="onMouseEnter",m="mouse",(n==="pointerout"||n==="pointerover")&&(J=zr,M="onPointerLeave",q="onPointerEnter",m="pointer"),qn=C==null?E:k0(C),A=L==null?E:k0(L),E=new J(M,m+"leave",C,t,z),E.target=qn,E.relatedTarget=A,M=null,t0(z)===_&&(J=new J(q,m+"enter",L,t,z),J.target=A,J.relatedTarget=qn,M=J),qn=M,C&&L)e:{for(J=xp,q=C,m=L,A=0,M=q;M;M=J(M))A++;M=0;for(var V=m;V;V=J(V))M++;for(;0<A-M;)q=J(q),A--;for(;0<M-A;)m=J(m),M--;for(;A--;){if(q===m||m!==null&&q===m.alternate){J=q;break e}q=J(q),m=J(m)}J=null}else J=null;C!==null&&b2(D,E,C,J,!1),L!==null&&qn!==null&&b2(D,qn,L,J,!0)}}n:{if(E=_?k0(_):window,C=E.nodeName&&E.nodeName.toLowerCase(),C==="select"||C==="input"&&E.type==="file")var fn=Br;else if(Ur(E))if(wr)fn=b1;else{fn=S1;var K=g1}else C=E.nodeName,!C||C.toLowerCase()!=="input"||E.type!=="checkbox"&&E.type!=="radio"?_&&Ci(_.elementType)&&(fn=Br):fn=q1;if(fn&&(fn=fn(n,_))){Hr(D,fn,t,z);break n}K&&K(n,E,_),n==="focusout"&&_&&E.type==="number"&&_.memoizedProps.value!=null&&Oi(E,"number",E.value)}switch(K=_?k0(_):window,n){case"focusin":(Ur(K)||K.contentEditable==="true")&&(x0=K,Gi=_,al=null);break;case"focusout":al=Gi=x0=null;break;case"mousedown":Ki=!0;break;case"contextmenu":case"mouseup":case"dragend":Ki=!1,Vr(D,t,z);break;case"selectionchange":if(_1)break;case"keydown":case"keyup":Vr(D,t,z)}var nn;if(wi)n:{switch(n){case"compositionstart":var rn="onCompositionStart";break n;case"compositionend":rn="onCompositionEnd";break n;case"compositionupdate":rn="onCompositionUpdate";break n}rn=void 0}else f0?Rr(n,t)&&(rn="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(rn="onCompositionStart");rn&&(Nr&&t.locale!=="ko"&&(f0||rn!=="onCompositionStart"?rn==="onCompositionEnd"&&f0&&(nn=Er()):(ft=z,Ri="value"in ft?ft.value:ft.textContent,f0=!0)),K=Ja(_,rn),0<K.length&&(rn=new Cr(rn,n,null,t,z),D.push({event:rn,listeners:K}),nn?rn.data=nn:(nn=jr(t),nn!==null&&(rn.data=nn)))),(nn=y1?h1(n,t):m1(n,t))&&(rn=Ja(_,"onBeforeInput"),0<rn.length&&(K=new Cr("onBeforeInput","beforeinput",null,t,z),D.push({event:K,listeners:rn}),K.data=nn)),up(D,n,_,t,z)}S2(D,e)})}function zl(n,e,t){return{instance:n,listener:e,currentTarget:t}}function Ja(n,e){for(var t=e+"Capture",l=[];n!==null;){var i=n,c=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||c===null||(i=W0(n,t),i!=null&&l.unshift(zl(n,i,c)),i=W0(n,e),i!=null&&l.push(zl(n,i,c))),n.tag===3)return l;n=n.return}return[]}function xp(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5&&n.tag!==27);return n||null}function b2(n,e,t,l,i){for(var c=e._reactName,u=[];t!==null&&t!==l;){var x=t,h=x.alternate,_=x.stateNode;if(x=x.tag,h!==null&&h===l)break;x!==5&&x!==26&&x!==27||_===null||(h=_,i?(_=W0(t,c),_!=null&&u.unshift(zl(t,_,h))):i||(_=W0(t,c),_!=null&&u.push(zl(t,_,h)))),t=t.return}u.length!==0&&n.push({event:e,listeners:u})}var sp=/\r\n?/g,pp=/\u0000|\uFFFD/g;function A2(n){return(typeof n=="string"?n:""+n).replace(sp,`
`).replace(pp,"")}function _2(n,e){return e=A2(e),A2(n)===e}function Sn(n,e,t,l,i,c){switch(t){case"children":typeof l=="string"?e==="body"||e==="textarea"&&l===""||u0(n,l):(typeof l=="number"||typeof l=="bigint")&&e!=="body"&&u0(n,""+l);break;case"className":$l(n,"class",l);break;case"tabIndex":$l(n,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":$l(n,t,l);break;case"style":br(n,l,c);break;case"data":if(e!=="object"){$l(n,"data",l);break}case"src":case"href":if(l===""&&(e!=="a"||t!=="href")){n.removeAttribute(t);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){n.removeAttribute(t);break}l=Pl(""+l),n.setAttribute(t,l);break;case"action":case"formAction":if(typeof l=="function"){n.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(t==="formAction"?(e!=="input"&&Sn(n,e,"name",i.name,i,null),Sn(n,e,"formEncType",i.formEncType,i,null),Sn(n,e,"formMethod",i.formMethod,i,null),Sn(n,e,"formTarget",i.formTarget,i,null)):(Sn(n,e,"encType",i.encType,i,null),Sn(n,e,"method",i.method,i,null),Sn(n,e,"target",i.target,i,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){n.removeAttribute(t);break}l=Pl(""+l),n.setAttribute(t,l);break;case"onClick":l!=null&&(n.onclick=Qe);break;case"onScroll":l!=null&&cn("scroll",n);break;case"onScrollEnd":l!=null&&cn("scrollend",n);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(o(61));if(t=l.__html,t!=null){if(i.children!=null)throw Error(o(60));n.innerHTML=t}}break;case"multiple":n.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":n.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){n.removeAttribute("xlink:href");break}t=Pl(""+l),n.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?n.setAttribute(t,""+l):n.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?n.setAttribute(t,""):n.removeAttribute(t);break;case"capture":case"download":l===!0?n.setAttribute(t,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?n.setAttribute(t,l):n.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?n.setAttribute(t,l):n.removeAttribute(t);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?n.removeAttribute(t):n.setAttribute(t,l);break;case"popover":cn("beforetoggle",n),cn("toggle",n),Wl(n,"popover",l);break;case"xlinkActuate":Ke(n,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":Ke(n,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":Ke(n,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":Ke(n,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":Ke(n,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":Ke(n,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":Ke(n,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":Ke(n,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":Ke(n,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":Wl(n,"is",l);break;case"innerText":case"textContent":break;default:(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(t=Xs.get(t)||t,Wl(n,t,l))}}function yu(n,e,t,l,i,c){switch(t){case"style":br(n,l,c);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(o(61));if(t=l.__html,t!=null){if(i.children!=null)throw Error(o(60));n.innerHTML=t}}break;case"children":typeof l=="string"?u0(n,l):(typeof l=="number"||typeof l=="bigint")&&u0(n,""+l);break;case"onScroll":l!=null&&cn("scroll",n);break;case"onScrollEnd":l!=null&&cn("scrollend",n);break;case"onClick":l!=null&&(n.onclick=Qe);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!pr.hasOwnProperty(t))n:{if(t[0]==="o"&&t[1]==="n"&&(i=t.endsWith("Capture"),e=t.slice(2,i?t.length-7:void 0),c=n[ie]||null,c=c!=null?c[t]:null,typeof c=="function"&&n.removeEventListener(e,c,i),typeof l=="function")){typeof c!="function"&&c!==null&&(t in n?n[t]=null:n.hasAttribute(t)&&n.removeAttribute(t)),n.addEventListener(e,l,i);break n}t in n?n[t]=l:l===!0?n.setAttribute(t,""):Wl(n,t,l)}}}function $n(n,e,t){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":cn("error",n),cn("load",n);var l=!1,i=!1,c;for(c in t)if(t.hasOwnProperty(c)){var u=t[c];if(u!=null)switch(c){case"src":l=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(o(137,e));default:Sn(n,e,c,u,t,null)}}i&&Sn(n,e,"srcSet",t.srcSet,t,null),l&&Sn(n,e,"src",t.src,t,null);return;case"input":cn("invalid",n);var x=c=u=i=null,h=null,_=null;for(l in t)if(t.hasOwnProperty(l)){var z=t[l];if(z!=null)switch(l){case"name":i=z;break;case"type":u=z;break;case"checked":h=z;break;case"defaultChecked":_=z;break;case"value":c=z;break;case"defaultValue":x=z;break;case"children":case"dangerouslySetInnerHTML":if(z!=null)throw Error(o(137,e));break;default:Sn(n,e,l,z,t,null)}}vr(n,c,x,h,_,u,i,!1);return;case"select":cn("invalid",n),l=u=c=null;for(i in t)if(t.hasOwnProperty(i)&&(x=t[i],x!=null))switch(i){case"value":c=x;break;case"defaultValue":u=x;break;case"multiple":l=x;default:Sn(n,e,i,x,t,null)}e=c,t=u,n.multiple=!!l,e!=null?c0(n,!!l,e,!1):t!=null&&c0(n,!!l,t,!0);return;case"textarea":cn("invalid",n),c=i=l=null;for(u in t)if(t.hasOwnProperty(u)&&(x=t[u],x!=null))switch(u){case"value":l=x;break;case"defaultValue":i=x;break;case"children":c=x;break;case"dangerouslySetInnerHTML":if(x!=null)throw Error(o(91));break;default:Sn(n,e,u,x,t,null)}Sr(n,l,i,c);return;case"option":for(h in t)if(t.hasOwnProperty(h)&&(l=t[h],l!=null))switch(h){case"selected":n.selected=l&&typeof l!="function"&&typeof l!="symbol";break;default:Sn(n,e,h,l,t,null)}return;case"dialog":cn("beforetoggle",n),cn("toggle",n),cn("cancel",n),cn("close",n);break;case"iframe":case"object":cn("load",n);break;case"video":case"audio":for(l=0;l<Cl.length;l++)cn(Cl[l],n);break;case"image":cn("error",n),cn("load",n);break;case"details":cn("toggle",n);break;case"embed":case"source":case"link":cn("error",n),cn("load",n);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(_ in t)if(t.hasOwnProperty(_)&&(l=t[_],l!=null))switch(_){case"children":case"dangerouslySetInnerHTML":throw Error(o(137,e));default:Sn(n,e,_,l,t,null)}return;default:if(Ci(e)){for(z in t)t.hasOwnProperty(z)&&(l=t[z],l!==void 0&&yu(n,e,z,l,t,void 0));return}}for(x in t)t.hasOwnProperty(x)&&(l=t[x],l!=null&&Sn(n,e,x,l,t,null))}function yp(n,e,t,l){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,c=null,u=null,x=null,h=null,_=null,z=null;for(C in t){var D=t[C];if(t.hasOwnProperty(C)&&D!=null)switch(C){case"checked":break;case"value":break;case"defaultValue":h=D;default:l.hasOwnProperty(C)||Sn(n,e,C,null,l,D)}}for(var E in l){var C=l[E];if(D=t[E],l.hasOwnProperty(E)&&(C!=null||D!=null))switch(E){case"type":c=C;break;case"name":i=C;break;case"checked":_=C;break;case"defaultChecked":z=C;break;case"value":u=C;break;case"defaultValue":x=C;break;case"children":case"dangerouslySetInnerHTML":if(C!=null)throw Error(o(137,e));break;default:C!==D&&Sn(n,e,E,C,l,D)}}Ti(n,u,x,h,_,z,c,i);return;case"select":C=u=x=E=null;for(c in t)if(h=t[c],t.hasOwnProperty(c)&&h!=null)switch(c){case"value":break;case"multiple":C=h;default:l.hasOwnProperty(c)||Sn(n,e,c,null,l,h)}for(i in l)if(c=l[i],h=t[i],l.hasOwnProperty(i)&&(c!=null||h!=null))switch(i){case"value":E=c;break;case"defaultValue":x=c;break;case"multiple":u=c;default:c!==h&&Sn(n,e,i,c,l,h)}e=x,t=u,l=C,E!=null?c0(n,!!t,E,!1):!!l!=!!t&&(e!=null?c0(n,!!t,e,!0):c0(n,!!t,t?[]:"",!1));return;case"textarea":C=E=null;for(x in t)if(i=t[x],t.hasOwnProperty(x)&&i!=null&&!l.hasOwnProperty(x))switch(x){case"value":break;case"children":break;default:Sn(n,e,x,null,l,i)}for(u in l)if(i=l[u],c=t[u],l.hasOwnProperty(u)&&(i!=null||c!=null))switch(u){case"value":E=i;break;case"defaultValue":C=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(o(91));break;default:i!==c&&Sn(n,e,u,i,l,c)}gr(n,E,C);return;case"option":for(var L in t)if(E=t[L],t.hasOwnProperty(L)&&E!=null&&!l.hasOwnProperty(L))switch(L){case"selected":n.selected=!1;break;default:Sn(n,e,L,null,l,E)}for(h in l)if(E=l[h],C=t[h],l.hasOwnProperty(h)&&E!==C&&(E!=null||C!=null))switch(h){case"selected":n.selected=E&&typeof E!="function"&&typeof E!="symbol";break;default:Sn(n,e,h,E,l,C)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var J in t)E=t[J],t.hasOwnProperty(J)&&E!=null&&!l.hasOwnProperty(J)&&Sn(n,e,J,null,l,E);for(_ in l)if(E=l[_],C=t[_],l.hasOwnProperty(_)&&E!==C&&(E!=null||C!=null))switch(_){case"children":case"dangerouslySetInnerHTML":if(E!=null)throw Error(o(137,e));break;default:Sn(n,e,_,E,l,C)}return;default:if(Ci(e)){for(var qn in t)E=t[qn],t.hasOwnProperty(qn)&&E!==void 0&&!l.hasOwnProperty(qn)&&yu(n,e,qn,void 0,l,E);for(z in l)E=l[z],C=t[z],!l.hasOwnProperty(z)||E===C||E===void 0&&C===void 0||yu(n,e,z,E,l,C);return}}for(var q in t)E=t[q],t.hasOwnProperty(q)&&E!=null&&!l.hasOwnProperty(q)&&Sn(n,e,q,null,l,E);for(D in l)E=l[D],C=t[D],!l.hasOwnProperty(D)||E===C||E==null&&C==null||Sn(n,e,D,E,l,C)}function E2(n){switch(n){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function hp(){if(typeof performance.getEntriesByType=="function"){for(var n=0,e=0,t=performance.getEntriesByType("resource"),l=0;l<t.length;l++){var i=t[l],c=i.transferSize,u=i.initiatorType,x=i.duration;if(c&&x&&E2(u)){for(u=0,x=i.responseEnd,l+=1;l<t.length;l++){var h=t[l],_=h.startTime;if(_>x)break;var z=h.transferSize,D=h.initiatorType;z&&E2(D)&&(h=h.responseEnd,u+=z*(h<x?1:(x-_)/(h-_)))}if(--l,e+=8*(c+u)/(i.duration/1e3),n++,10<n)break}}if(0<n)return e/n/1e6}return navigator.connection&&(n=navigator.connection.downlink,typeof n=="number")?n:5}var hu=null,mu=null;function Fa(n){return n.nodeType===9?n:n.ownerDocument}function T2(n){switch(n){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function O2(n,e){if(n===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return n===1&&e==="foreignObject"?0:n}function du(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var vu=null;function mp(){var n=window.event;return n&&n.type==="popstate"?n===vu?!1:(vu=n,!0):(vu=null,!1)}var C2=typeof setTimeout=="function"?setTimeout:void 0,dp=typeof clearTimeout=="function"?clearTimeout:void 0,z2=typeof Promise=="function"?Promise:void 0,vp=typeof queueMicrotask=="function"?queueMicrotask:typeof z2<"u"?function(n){return z2.resolve(null).then(n).catch(gp)}:C2;function gp(n){setTimeout(function(){throw n})}function Ot(n){return n==="head"}function N2(n,e){var t=e,l=0;do{var i=t.nextSibling;if(n.removeChild(t),i&&i.nodeType===8)if(t=i.data,t==="/$"||t==="/&"){if(l===0){n.removeChild(i),w0(e);return}l--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")l++;else if(t==="html")Nl(n.ownerDocument.documentElement);else if(t==="head"){t=n.ownerDocument.head,Nl(t);for(var c=t.firstChild;c;){var u=c.nextSibling,x=c.nodeName;c[F0]||x==="SCRIPT"||x==="STYLE"||x==="LINK"&&c.rel.toLowerCase()==="stylesheet"||t.removeChild(c),c=u}}else t==="body"&&Nl(n.ownerDocument.body);t=i}while(t);w0(e)}function M2(n,e){var t=n;n=0;do{var l=t.nextSibling;if(t.nodeType===1?e?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(e?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),l&&l.nodeType===8)if(t=l.data,t==="/$"){if(n===0)break;n--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||n++;t=l}while(t)}function gu(n){var e=n.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var t=e;switch(e=e.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":gu(t),_i(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}n.removeChild(t)}}function Sp(n,e,t,l){for(;n.nodeType===1;){var i=t;if(n.nodeName.toLowerCase()!==e.toLowerCase()){if(!l&&(n.nodeName!=="INPUT"||n.type!=="hidden"))break}else if(l){if(!n[F0])switch(e){case"meta":if(!n.hasAttribute("itemprop"))break;return n;case"link":if(c=n.getAttribute("rel"),c==="stylesheet"&&n.hasAttribute("data-precedence"))break;if(c!==i.rel||n.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||n.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||n.getAttribute("title")!==(i.title==null?null:i.title))break;return n;case"style":if(n.hasAttribute("data-precedence"))break;return n;case"script":if(c=n.getAttribute("src"),(c!==(i.src==null?null:i.src)||n.getAttribute("type")!==(i.type==null?null:i.type)||n.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&c&&n.hasAttribute("async")&&!n.hasAttribute("itemprop"))break;return n;default:return n}}else if(e==="input"&&n.type==="hidden"){var c=i.name==null?null:""+i.name;if(i.type==="hidden"&&n.getAttribute("name")===c)return n}else return n;if(n=Me(n.nextSibling),n===null)break}return null}function qp(n,e,t){if(e==="")return null;for(;n.nodeType!==3;)if((n.nodeType!==1||n.nodeName!=="INPUT"||n.type!=="hidden")&&!t||(n=Me(n.nextSibling),n===null))return null;return n}function D2(n,e){for(;n.nodeType!==8;)if((n.nodeType!==1||n.nodeName!=="INPUT"||n.type!=="hidden")&&!e||(n=Me(n.nextSibling),n===null))return null;return n}function Su(n){return n.data==="$?"||n.data==="$~"}function qu(n){return n.data==="$!"||n.data==="$?"&&n.ownerDocument.readyState!=="loading"}function bp(n,e){var t=n.ownerDocument;if(n.data==="$~")n._reactRetry=e;else if(n.data!=="$?"||t.readyState!=="loading")e();else{var l=function(){e(),t.removeEventListener("DOMContentLoaded",l)};t.addEventListener("DOMContentLoaded",l),n._reactRetry=l}}function Me(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return n}var bu=null;function R2(n){n=n.nextSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"||t==="/&"){if(e===0)return Me(n.nextSibling);e--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||e++}n=n.nextSibling}return null}function j2(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(e===0)return n;e--}else t!=="/$"&&t!=="/&"||e++}n=n.previousSibling}return null}function U2(n,e,t){switch(e=Fa(t),n){case"html":if(n=e.documentElement,!n)throw Error(o(452));return n;case"head":if(n=e.head,!n)throw Error(o(453));return n;case"body":if(n=e.body,!n)throw Error(o(454));return n;default:throw Error(o(451))}}function Nl(n){for(var e=n.attributes;e.length;)n.removeAttributeNode(e[0]);_i(n)}var De=new Map,H2=new Set;function ka(n){return typeof n.getRootNode=="function"?n.getRootNode():n.nodeType===9?n:n.ownerDocument}var ct=B.d;B.d={f:Ap,r:_p,D:Ep,C:Tp,L:Op,m:Cp,X:Np,S:zp,M:Mp};function Ap(){var n=ct.f(),e=La();return n||e}function _p(n){var e=l0(n);e!==null&&e.tag===5&&e.type==="form"?Io(e):ct.r(n)}var U0=typeof document>"u"?null:document;function B2(n,e,t){var l=U0;if(l&&typeof e=="string"&&e){var i=_e(e);i='link[rel="'+n+'"][href="'+i+'"]',typeof t=="string"&&(i+='[crossorigin="'+t+'"]'),H2.has(i)||(H2.add(i),n={rel:n,crossOrigin:t,href:e},l.querySelector(i)===null&&(e=l.createElement("link"),$n(e,"link",n),Qn(e),l.head.appendChild(e)))}}function Ep(n){ct.D(n),B2("dns-prefetch",n,null)}function Tp(n,e){ct.C(n,e),B2("preconnect",n,e)}function Op(n,e,t){ct.L(n,e,t);var l=U0;if(l&&n&&e){var i='link[rel="preload"][as="'+_e(e)+'"]';e==="image"&&t&&t.imageSrcSet?(i+='[imagesrcset="'+_e(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(i+='[imagesizes="'+_e(t.imageSizes)+'"]')):i+='[href="'+_e(n)+'"]';var c=i;switch(e){case"style":c=H0(n);break;case"script":c=B0(n)}De.has(c)||(n=O({rel:"preload",href:e==="image"&&t&&t.imageSrcSet?void 0:n,as:e},t),De.set(c,n),l.querySelector(i)!==null||e==="style"&&l.querySelector(Ml(c))||e==="script"&&l.querySelector(Dl(c))||(e=l.createElement("link"),$n(e,"link",n),Qn(e),l.head.appendChild(e)))}}function Cp(n,e){ct.m(n,e);var t=U0;if(t&&n){var l=e&&typeof e.as=="string"?e.as:"script",i='link[rel="modulepreload"][as="'+_e(l)+'"][href="'+_e(n)+'"]',c=i;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=B0(n)}if(!De.has(c)&&(n=O({rel:"modulepreload",href:n},e),De.set(c,n),t.querySelector(i)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(Dl(c)))return}l=t.createElement("link"),$n(l,"link",n),Qn(l),t.head.appendChild(l)}}}function zp(n,e,t){ct.S(n,e,t);var l=U0;if(l&&n){var i=a0(l).hoistableStyles,c=H0(n);e=e||"default";var u=i.get(c);if(!u){var x={loading:0,preload:null};if(u=l.querySelector(Ml(c)))x.loading=5;else{n=O({rel:"stylesheet",href:n,"data-precedence":e},t),(t=De.get(c))&&Au(n,t);var h=u=l.createElement("link");Qn(h),$n(h,"link",n),h._p=new Promise(function(_,z){h.onload=_,h.onerror=z}),h.addEventListener("load",function(){x.loading|=1}),h.addEventListener("error",function(){x.loading|=2}),x.loading|=4,Wa(u,e,l)}u={type:"stylesheet",instance:u,count:1,state:x},i.set(c,u)}}}function Np(n,e){ct.X(n,e);var t=U0;if(t&&n){var l=a0(t).hoistableScripts,i=B0(n),c=l.get(i);c||(c=t.querySelector(Dl(i)),c||(n=O({src:n,async:!0},e),(e=De.get(i))&&_u(n,e),c=t.createElement("script"),Qn(c),$n(c,"link",n),t.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},l.set(i,c))}}function Mp(n,e){ct.M(n,e);var t=U0;if(t&&n){var l=a0(t).hoistableScripts,i=B0(n),c=l.get(i);c||(c=t.querySelector(Dl(i)),c||(n=O({src:n,async:!0,type:"module"},e),(e=De.get(i))&&_u(n,e),c=t.createElement("script"),Qn(c),$n(c,"link",n),t.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},l.set(i,c))}}function w2(n,e,t,l){var i=(i=ln.current)?ka(i):null;if(!i)throw Error(o(446));switch(n){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(e=H0(t.href),t=a0(i).hoistableStyles,l=t.get(e),l||(l={type:"style",instance:null,count:0,state:null},t.set(e,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){n=H0(t.href);var c=a0(i).hoistableStyles,u=c.get(n);if(u||(i=i.ownerDocument||i,u={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(n,u),(c=i.querySelector(Ml(n)))&&!c._p&&(u.instance=c,u.state.loading=5),De.has(n)||(t={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},De.set(n,t),c||Dp(i,n,t,u.state))),e&&l===null)throw Error(o(528,""));return u}if(e&&l!==null)throw Error(o(529,""));return null;case"script":return e=t.async,t=t.src,typeof t=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(e=B0(t),t=a0(i).hoistableScripts,l=t.get(e),l||(l={type:"script",instance:null,count:0,state:null},t.set(e,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(o(444,n))}}function H0(n){return'href="'+_e(n)+'"'}function Ml(n){return'link[rel="stylesheet"]['+n+"]"}function Y2(n){return O({},n,{"data-precedence":n.precedence,precedence:null})}function Dp(n,e,t,l){n.querySelector('link[rel="preload"][as="style"]['+e+"]")?l.loading=1:(e=n.createElement("link"),l.preload=e,e.addEventListener("load",function(){return l.loading|=1}),e.addEventListener("error",function(){return l.loading|=2}),$n(e,"link",t),Qn(e),n.head.appendChild(e))}function B0(n){return'[src="'+_e(n)+'"]'}function Dl(n){return"script[async]"+n}function L2(n,e,t){if(e.count++,e.instance===null)switch(e.type){case"style":var l=n.querySelector('style[data-href~="'+_e(t.href)+'"]');if(l)return e.instance=l,Qn(l),l;var i=O({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return l=(n.ownerDocument||n).createElement("style"),Qn(l),$n(l,"style",i),Wa(l,t.precedence,n),e.instance=l;case"stylesheet":i=H0(t.href);var c=n.querySelector(Ml(i));if(c)return e.state.loading|=4,e.instance=c,Qn(c),c;l=Y2(t),(i=De.get(i))&&Au(l,i),c=(n.ownerDocument||n).createElement("link"),Qn(c);var u=c;return u._p=new Promise(function(x,h){u.onload=x,u.onerror=h}),$n(c,"link",l),e.state.loading|=4,Wa(c,t.precedence,n),e.instance=c;case"script":return c=B0(t.src),(i=n.querySelector(Dl(c)))?(e.instance=i,Qn(i),i):(l=t,(i=De.get(c))&&(l=O({},t),_u(l,i)),n=n.ownerDocument||n,i=n.createElement("script"),Qn(i),$n(i,"link",l),n.head.appendChild(i),e.instance=i);case"void":return null;default:throw Error(o(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(l=e.instance,e.state.loading|=4,Wa(l,t.precedence,n));return e.instance}function Wa(n,e,t){for(var l=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=l.length?l[l.length-1]:null,c=i,u=0;u<l.length;u++){var x=l[u];if(x.dataset.precedence===e)c=x;else if(c!==i)break}c?c.parentNode.insertBefore(n,c.nextSibling):(e=t.nodeType===9?t.head:t,e.insertBefore(n,e.firstChild))}function Au(n,e){n.crossOrigin==null&&(n.crossOrigin=e.crossOrigin),n.referrerPolicy==null&&(n.referrerPolicy=e.referrerPolicy),n.title==null&&(n.title=e.title)}function _u(n,e){n.crossOrigin==null&&(n.crossOrigin=e.crossOrigin),n.referrerPolicy==null&&(n.referrerPolicy=e.referrerPolicy),n.integrity==null&&(n.integrity=e.integrity)}var $a=null;function X2(n,e,t){if($a===null){var l=new Map,i=$a=new Map;i.set(t,l)}else i=$a,l=i.get(t),l||(l=new Map,i.set(t,l));if(l.has(n))return l;for(l.set(n,null),t=t.getElementsByTagName(n),i=0;i<t.length;i++){var c=t[i];if(!(c[F0]||c[Jn]||n==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var u=c.getAttribute(e)||"";u=n+u;var x=l.get(u);x?x.push(c):l.set(u,[c])}}return l}function G2(n,e,t){n=n.ownerDocument||n,n.head.insertBefore(t,e==="title"?n.querySelector("head > title"):null)}function Rp(n,e,t){if(t===1||e.itemProp!=null)return!1;switch(n){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return n=e.disabled,typeof e.precedence=="string"&&n==null;default:return!0}case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function K2(n){return!(n.type==="stylesheet"&&(n.state.loading&3)===0)}function jp(n,e,t,l){if(t.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var i=H0(l.href),c=e.querySelector(Ml(i));if(c){e=c._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(n.count++,n=Ia.bind(n),e.then(n,n)),t.state.loading|=4,t.instance=c,Qn(c);return}c=e.ownerDocument||e,l=Y2(l),(i=De.get(i))&&Au(l,i),c=c.createElement("link"),Qn(c);var u=c;u._p=new Promise(function(x,h){u.onload=x,u.onerror=h}),$n(c,"link",l),t.instance=c}n.stylesheets===null&&(n.stylesheets=new Map),n.stylesheets.set(t,e),(e=t.state.preload)&&(t.state.loading&3)===0&&(n.count++,t=Ia.bind(n),e.addEventListener("load",t),e.addEventListener("error",t))}}var Eu=0;function Up(n,e){return n.stylesheets&&n.count===0&&ni(n,n.stylesheets),0<n.count||0<n.imgCount?function(t){var l=setTimeout(function(){if(n.stylesheets&&ni(n,n.stylesheets),n.unsuspend){var c=n.unsuspend;n.unsuspend=null,c()}},6e4+e);0<n.imgBytes&&Eu===0&&(Eu=62500*hp());var i=setTimeout(function(){if(n.waitingForImages=!1,n.count===0&&(n.stylesheets&&ni(n,n.stylesheets),n.unsuspend)){var c=n.unsuspend;n.unsuspend=null,c()}},(n.imgBytes>Eu?50:800)+e);return n.unsuspend=t,function(){n.unsuspend=null,clearTimeout(l),clearTimeout(i)}}:null}function Ia(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)ni(this,this.stylesheets);else if(this.unsuspend){var n=this.unsuspend;this.unsuspend=null,n()}}}var Pa=null;function ni(n,e){n.stylesheets=null,n.unsuspend!==null&&(n.count++,Pa=new Map,e.forEach(Hp,n),Pa=null,Ia.call(n))}function Hp(n,e){if(!(e.state.loading&4)){var t=Pa.get(n);if(t)var l=t.get(null);else{t=new Map,Pa.set(n,t);for(var i=n.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<i.length;c++){var u=i[c];(u.nodeName==="LINK"||u.getAttribute("media")!=="not all")&&(t.set(u.dataset.precedence,u),l=u)}l&&t.set(null,l)}i=e.instance,u=i.getAttribute("data-precedence"),c=t.get(u)||l,c===l&&t.set(null,i),t.set(u,i),this.count++,l=Ia.bind(this),i.addEventListener("load",l),i.addEventListener("error",l),c?c.parentNode.insertBefore(i,c.nextSibling):(n=n.nodeType===9?n.head:n,n.insertBefore(i,n.firstChild)),e.state.loading|=4}}var Rl={$$typeof:pn,Provider:null,Consumer:null,_currentValue:F,_currentValue2:F,_threadCount:0};function Bp(n,e,t,l,i,c,u,x,h){this.tag=1,this.containerInfo=n,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Si(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Si(0),this.hiddenUpdates=Si(null),this.identifierPrefix=l,this.onUncaughtError=i,this.onCaughtError=c,this.onRecoverableError=u,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=h,this.incompleteTransitions=new Map}function Q2(n,e,t,l,i,c,u,x,h,_,z,D){return n=new Bp(n,e,t,u,h,_,z,D,x),e=1,c===!0&&(e|=24),c=de(3,null,null,e),n.current=c,c.stateNode=n,e=ac(),e.refCount++,n.pooledCache=e,e.refCount++,c.memoizedState={element:l,isDehydrated:t,cache:e},rc(c),n}function Z2(n){return n?(n=y0,n):y0}function V2(n,e,t,l,i,c){i=Z2(i),l.context===null?l.context=i:l.pendingContext=i,l=mt(e),l.payload={element:t},c=c===void 0?null:c,c!==null&&(l.callback=c),t=dt(n,l,e),t!==null&&(xe(t,n,e),xl(t,n,e))}function J2(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function Tu(n,e){J2(n,e),(n=n.alternate)&&J2(n,e)}function F2(n){if(n.tag===13||n.tag===31){var e=Xt(n,67108864);e!==null&&xe(e,n,67108864),Tu(n,67108864)}}function k2(n){if(n.tag===13||n.tag===31){var e=be();e=qi(e);var t=Xt(n,e);t!==null&&xe(t,n,e),Tu(n,e)}}var ei=!0;function wp(n,e,t,l){var i=N.T;N.T=null;var c=B.p;try{B.p=2,Ou(n,e,t,l)}finally{B.p=c,N.T=i}}function Yp(n,e,t,l){var i=N.T;N.T=null;var c=B.p;try{B.p=8,Ou(n,e,t,l)}finally{B.p=c,N.T=i}}function Ou(n,e,t,l){if(ei){var i=Cu(l);if(i===null)pu(n,e,l,ti,t),$2(n,l);else if(Xp(i,n,e,t,l))l.stopPropagation();else if($2(n,l),e&4&&-1<Lp.indexOf(n)){for(;i!==null;){var c=l0(i);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var u=Ht(c.pendingLanes);if(u!==0){var x=c;for(x.pendingLanes|=2,x.entangledLanes|=2;u;){var h=1<<31-he(u);x.entanglements[1]|=h,u&=~h}Xe(c),(yn&6)===0&&(wa=pe()+500,Ol(0))}}break;case 31:case 13:x=Xt(c,2),x!==null&&xe(x,c,2),La(),Tu(c,2)}if(c=Cu(l),c===null&&pu(n,e,l,ti,t),c===i)break;i=c}i!==null&&l.stopPropagation()}else pu(n,e,l,null,t)}}function Cu(n){return n=Ni(n),zu(n)}var ti=null;function zu(n){if(ti=null,n=t0(n),n!==null){var e=y(n);if(e===null)n=null;else{var t=e.tag;if(t===13){if(n=p(e),n!==null)return n;n=null}else if(t===31){if(n=d(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null)}}return ti=n,null}function W2(n){switch(n){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Es()){case tr:return 2;case lr:return 8;case Zl:case Ts:return 32;case ar:return 268435456;default:return 32}default:return 32}}var Nu=!1,Ct=null,zt=null,Nt=null,jl=new Map,Ul=new Map,Mt=[],Lp="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function $2(n,e){switch(n){case"focusin":case"focusout":Ct=null;break;case"dragenter":case"dragleave":zt=null;break;case"mouseover":case"mouseout":Nt=null;break;case"pointerover":case"pointerout":jl.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ul.delete(e.pointerId)}}function Hl(n,e,t,l,i,c){return n===null||n.nativeEvent!==c?(n={blockedOn:e,domEventName:t,eventSystemFlags:l,nativeEvent:c,targetContainers:[i]},e!==null&&(e=l0(e),e!==null&&F2(e)),n):(n.eventSystemFlags|=l,e=n.targetContainers,i!==null&&e.indexOf(i)===-1&&e.push(i),n)}function Xp(n,e,t,l,i){switch(e){case"focusin":return Ct=Hl(Ct,n,e,t,l,i),!0;case"dragenter":return zt=Hl(zt,n,e,t,l,i),!0;case"mouseover":return Nt=Hl(Nt,n,e,t,l,i),!0;case"pointerover":var c=i.pointerId;return jl.set(c,Hl(jl.get(c)||null,n,e,t,l,i)),!0;case"gotpointercapture":return c=i.pointerId,Ul.set(c,Hl(Ul.get(c)||null,n,e,t,l,i)),!0}return!1}function I2(n){var e=t0(n.target);if(e!==null){var t=y(e);if(t!==null){if(e=t.tag,e===13){if(e=p(t),e!==null){n.blockedOn=e,fr(n.priority,function(){k2(t)});return}}else if(e===31){if(e=d(t),e!==null){n.blockedOn=e,fr(n.priority,function(){k2(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function li(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=Cu(n.nativeEvent);if(t===null){t=n.nativeEvent;var l=new t.constructor(t.type,t);zi=l,t.target.dispatchEvent(l),zi=null}else return e=l0(t),e!==null&&F2(e),n.blockedOn=t,!1;e.shift()}return!0}function P2(n,e,t){li(n)&&t.delete(e)}function Gp(){Nu=!1,Ct!==null&&li(Ct)&&(Ct=null),zt!==null&&li(zt)&&(zt=null),Nt!==null&&li(Nt)&&(Nt=null),jl.forEach(P2),Ul.forEach(P2)}function ai(n,e){n.blockedOn===e&&(n.blockedOn=null,Nu||(Nu=!0,a.unstable_scheduleCallback(a.unstable_NormalPriority,Gp)))}var ii=null;function nx(n){ii!==n&&(ii=n,a.unstable_scheduleCallback(a.unstable_NormalPriority,function(){ii===n&&(ii=null);for(var e=0;e<n.length;e+=3){var t=n[e],l=n[e+1],i=n[e+2];if(typeof l!="function"){if(zu(l||t)===null)continue;break}var c=l0(t);c!==null&&(n.splice(e,3),e-=3,Cc(c,{pending:!0,data:i,method:t.method,action:l},l,i))}}))}function w0(n){function e(h){return ai(h,n)}Ct!==null&&ai(Ct,n),zt!==null&&ai(zt,n),Nt!==null&&ai(Nt,n),jl.forEach(e),Ul.forEach(e);for(var t=0;t<Mt.length;t++){var l=Mt[t];l.blockedOn===n&&(l.blockedOn=null)}for(;0<Mt.length&&(t=Mt[0],t.blockedOn===null);)I2(t),t.blockedOn===null&&Mt.shift();if(t=(n.ownerDocument||n).$$reactFormReplay,t!=null)for(l=0;l<t.length;l+=3){var i=t[l],c=t[l+1],u=i[ie]||null;if(typeof c=="function")u||nx(t);else if(u){var x=null;if(c&&c.hasAttribute("formAction")){if(i=c,u=c[ie]||null)x=u.formAction;else if(zu(i)!==null)continue}else x=u.action;typeof x=="function"?t[l+1]=x:(t.splice(l,3),l-=3),nx(t)}}}function ex(){function n(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(u){return i=u})},focusReset:"manual",scroll:"manual"})}function e(){i!==null&&(i(),i=null),l||setTimeout(t,20)}function t(){if(!l&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,i=null;return navigation.addEventListener("navigate",n),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(t,100),function(){l=!0,navigation.removeEventListener("navigate",n),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),i!==null&&(i(),i=null)}}}function Mu(n){this._internalRoot=n}ci.prototype.render=Mu.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(o(409));var t=e.current,l=be();V2(t,l,n,e,null,null)},ci.prototype.unmount=Mu.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;V2(n.current,2,null,n,null,null),La(),e[e0]=null}};function ci(n){this._internalRoot=n}ci.prototype.unstable_scheduleHydration=function(n){if(n){var e=or();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Mt.length&&e!==0&&e<Mt[t].priority;t++);Mt.splice(t,0,n),t===0&&I2(n)}};var tx=r.version;if(tx!=="19.2.4")throw Error(o(527,tx,"19.2.4"));B.findDOMNode=function(n){var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(o(188)):(n=Object.keys(n).join(","),Error(o(268,n)));return n=v(e),n=n!==null?j(n):null,n=n===null?null:n.stateNode,n};var Kp={bundleType:0,version:"19.2.4",rendererPackageName:"react-dom",currentDispatcherRef:N,reconcilerVersion:"19.2.4"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ui=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ui.isDisabled&&ui.supportsFiber)try{Z0=ui.inject(Kp),ye=ui}catch{}}return wl.createRoot=function(n,e){if(!s(n))throw Error(o(299));var t=!1,l="",i=of,c=ff,u=xf;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(l=e.identifierPrefix),e.onUncaughtError!==void 0&&(i=e.onUncaughtError),e.onCaughtError!==void 0&&(c=e.onCaughtError),e.onRecoverableError!==void 0&&(u=e.onRecoverableError)),e=Q2(n,1,!1,null,null,t,l,null,i,c,u,ex),n[e0]=e.current,su(n),new Mu(e)},wl.hydrateRoot=function(n,e,t){if(!s(n))throw Error(o(299));var l=!1,i="",c=of,u=ff,x=xf,h=null;return t!=null&&(t.unstable_strictMode===!0&&(l=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(c=t.onUncaughtError),t.onCaughtError!==void 0&&(u=t.onCaughtError),t.onRecoverableError!==void 0&&(x=t.onRecoverableError),t.formState!==void 0&&(h=t.formState)),e=Q2(n,1,!0,e,t??null,l,i,h,c,u,x,ex),e.context=Z2(null),t=e.current,l=be(),l=qi(l),i=mt(l),i.callback=null,dt(t,i,l),t=l,e.current.lanes=t,J0(e,t),Xe(e),n[e0]=e.current,su(n),new ci(e)},wl.version="19.2.4",wl}var sx;function Pp(){if(sx)return ju.exports;sx=1;function a(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a)}catch(r){console.error(r)}}return a(),ju.exports=Ip(),ju.exports}var ny=Pp();const ey=`# 2023년 제26회 주택관리사보 1차 1교시 A형
# 회계원리 (1-40) + 공동주택시설개론 (41-80)

- year: "2023"
  no: "1"
  type: choice
  question: 재무제표 표시에 관한 설명으로 옳지 않은 것은?
  reference: 회계원리 | K-IFRS 1001
  explanation: 부적절한 회계정책은 공시나 주석 등으로 설명하더라도 정당화될 수 없다.
  options:
    - text: 재무제표가 한국채택국제회계기준의 요구사항을 모두 충족한 경우가 아니라면 한국채택국제회계기준을 준수하여 작성되었다고 기재해서는 아니 된다.
    - text: 한국채택국제회계기준에서 요구하거나 허용하지 않는 한 자산과 부채 그리고 수익과 비용은 상계하지 아니한다.
    - text: 기업은 현금흐름 정보를 제외하고는 발생기준 회계를 사용하여 재무제표를 작성한다.
    - text: 부적절한 회계정책은 이에 대해 공시나 주석 또는 보충 자료를 통해 설명한다면 정당화될 수 있다.
      correct: true
    - text: 유사한 항목은 중요성 분류에 따라 재무제표에 구분하여 표시한다.

- year: "2023"
  no: "2"
  type: choice
  question: 재무보고를 위한 개념체계의 관련 문단에서 발췌되거나 파생된 용어의 정의로 옳지 않은 것은?
  reference: 회계원리 | 개념체계
  explanation: 부채는 '현재사건'이 아닌 '과거사건'의 결과로 경제적자원을 이전해야 하는 현재의무이다.
  options:
    - text: "근본적 질적특성: 일반목적재무보고서의 주요 이용자들에게 유용하기 위하여 재무정보가 지녀야 하는 질적특성"
    - text: "미이행계약: 계약당사자 모두가 자신의 의무를 전혀 수행하지 않았거나 계약당사자 모두가 동일한 정도로 자신의 의무를 부분적으로 수행한 계약이나 계약의 일부"
    - text: "부채: 현재사건의 결과로 실체의 경제적자원을 이전해야하는 미래의무"
      correct: true
    - text: "인식: 자산, 부채, 자본, 수익 또는 비용과 같은 재무제표의 구성요소 중 하나의 정의를 충족하는 항목을 재무상태표나 재무성과표에 포함하기 위하여 포착하는 과정"
    - text: "중요한 정보: 정보가 누락되거나 잘못 기재된 경우 특정 보고실체의 재무정보를 제공하는 일반목적재무보고서에 근거하여 이루어지는 주요 이용자들의 의사결정에 영향을 줄 수 있는 정보"

- year: "2023"
  no: "3"
  type: choice
  question: |
    (주)한국의 재무제표 자료가 다음과 같을 때, 기말부채는?

    기초자산: ₩12,000  /  총수익: ₩30,000
    기초부채: ₩7,000   /  총비용: ₩26,500
    기말자산: ₩22,000  /  유상증자: ₩1,000
    기말부채: ?        /  현금배당: ₩500
  reference: 회계원리 | 재무상태표
  explanation: |
    기초자본 = 12,000 - 7,000 = 5,000
    기말자본 = 5,000 + (30,000 - 26,500) + 1,000 - 500 = 9,000
    기말부채 = 22,000 - 9,000 = 13,000
  options:
    - text: ₩12,500
    - text: ₩13,000
      correct: true
    - text: ₩13,500
    - text: ₩14,500
    - text: ₩15,000

- year: "2023"
  no: "4"
  type: choice
  question: (주)한국의 회계상 거래 중 비용이 발생하고 부채가 증가하는 거래는?
  reference: 회계원리 | 거래의 8요소
  explanation: 당해 연도 발생한 임차료를 지급하지 않으면 임차료(비용) 발생과 미지급임차료(부채) 증가가 동시에 일어난다. 화재로 인한 컴퓨터 소실은 비용 발생 + 자산 감소이므로 부채 증가가 아니다.
  options:
    - text: 전기에 토지를 처분하고 받지 못한 대금을 현금수취하였다.
    - text: 화재로 인하여 자사 컴퓨터가 소실되었다.
    - text: 당해 연도 발생한 임차료를 지급하지 않았다.
      correct: true
    - text: 대여금에서 발생한 이자수익을 기말에 인식하였다.
    - text: 전기에 지급하지 못한 종업원 급여에 대하여 당좌수표를 발행하여 지급하였다.

- year: "2023"
  no: "5"
  type: choice
  question: 포괄손익계산서에 표시되는 당기손익으로 옳지 않은 것은?
  reference: 회계원리 | K-IFRS 1101 포괄손익계산서
  explanation: 기타포괄손익-공정가치측정 금융자산으로 분류된 지분상품의 평가손익은 기타포괄손익으로 인식하며 당기손익에 해당하지 않는다.
  options:
    - text: 최초 인식된 토지재평가손실
    - text: 기타포괄손익-공정가치측정 금융자산으로 분류된 지분상품의 평가손익
      correct: true
    - text: 원가모형을 적용하는 유형자산의 손상차손환입
    - text: 투자부동산평가손익
    - text: 사업결합시 발생한 염가매수차익

- year: "2023"
  no: "6"
  type: choice
  question: 외부감사인이 감사보고서에 표명하는 감사의견으로 옳지 않은 것은?
  reference: 회계원리 | 외부감사법
  explanation: 감사의견의 종류는 적정의견, 한정의견, 부적정의견, 의견거절 4가지이다. 조정의견은 존재하지 않는다.
  options:
    - text: 적정의견
    - text: 부적정의견
    - text: 조정의견
      correct: true
    - text: 한정의견
    - text: 의견거절

- year: "2023"
  no: "7"
  type: choice
  question: |
    다음에 설명하는 재무제표의 측정기준으로 옳은 것은?

    측정일에 시장참여자 사이의 정상거래에서 자산을 매도할 때 받거나 부채를 이전할 때 지급하게 될 가격이다.
  reference: 회계원리 | K-IFRS 1113 공정가치측정
  explanation: 공정가치는 측정일의 시장참여자 간 정상거래에서 자산 매도 시 수취하거나 부채 이전 시 지급하게 될 가격(출구가격)이다.
  options:
    - text: 역사적원가
    - text: 현행원가
    - text: 이행가치
    - text: 사용가치
    - text: 공정가치
      correct: true

- year: "2023"
  no: "8"
  type: choice
  question: |
    (주)한국은 20×1년 초 현금 ₩1,000,000을 출자하여 설립하였으며, 이는 재고자산 200개를 구입할 수 있는 금액이다. 기중에 물가가 3% 상승하였으며, 기말 순자산은 ₩1,500,000이다. 20×1년 말 동 재고자산을 구입할 수 있는 가격이 개당 ₩6,000이라면, 실물자본유지개념에 의한 당기이익은? (단, 기중 자본거래는 없다.)
  reference: 회계원리 | 자본유지개념
  explanation: |
    실물자본유지개념: 기초와 동일한 실물생산능력을 유지한 후 이익 계산
    기초 실물자본(200개 × 6,000) = 1,200,000
    당기이익 = 기말순자산(1,500,000) - 기초실물자본(1,200,000) = 300,000
  options:
    - text: ₩270,000
    - text: ₩300,000
      correct: true
    - text: ₩320,000
    - text: ₩420,000
    - text: ₩470,000

- year: "2023"
  no: "9"
  type: choice
  question: |
    (주)한국은 20×1년 4월 1일에 사무실을 임대하고, 1년분 임대료로 ₩1,200(1개월 ₩100)을 현금 수취하여 이를 전액 수익으로 처리하였다. 20×1년 기말 수정분개가 정상적으로 처리되었을 때, 동 사무실 임대와 관련하여 수익에 대한 마감분개로 옳은 것은?
  reference: 회계원리 | 결산수정분개
  explanation: |
    4/1~12/31: 9개월분 수익 = ₩900 (인식)
    1/1~3/31: 3개월분 선수임대료 = ₩300 (부채)
    수익에 대한 마감분개: (차변) 임대료 900 / (대변) 집합손익 900
  options:
    - text: "(차변) 임대료 900 / (대변) 집합손익 900"
      correct: true
    - text: "(차변) 임대료 300 / (대변) 선수임대료 300"
    - text: "(차변) 차기이월 300 / (대변) 선수임대료 300"
    - text: "(차변) 집합손익 900 / (대변) 임대료 900"
    - text: "(차변) 선수임대료 900 / (대변) 임대료 900"

- year: "2023"
  no: "10"
  type: choice
  question: |
    다음은 (주)한국의 20×1년도 재고자산의 매입과 매출 관련 거래내역이다. 실지재고조사법에 의한 가중평균법을 적용할 경우 매출원가는? (단, 재고자산감모손실과 평가손실은 없다.)

    1월 1일 기초재고: 60단위, 단위당 ₩10
    3월 1일 매입: 40단위, 단위당 ₩15
    6월 1일 매출: 80단위
    9월 1일 매입: 60단위, 단위당 ₩20
    12월 1일 매출: 50단위
  reference: 회계원리 | 재고자산 원가배분
  explanation: |
    총평균 단가 = (60×10 + 40×15 + 60×20) / (60+40+60) = 2,400/160 = ₩15
    매출수량 = 80 + 50 = 130단위
    매출원가 = 130 × 15 = ₩1,950
  options:
    - text: ₩1,800
    - text: ₩1,860
    - text: ₩1,900
    - text: ₩1,950
      correct: true
    - text: ₩2,100

- year: "2023"
  no: "11"
  type: choice
  question: |
    (주)한국은 실지재고조사법을 적용하고 있다. 20×1년 8월 2일 폭우로 창고가 침수되어 보관 중인 상품이 모두 소실되었다. 다음은 (주)한국의 총계정원장과 전년도 포괄손익계산서에서 얻은 자료이다. 전년도의 매출총이익률이 20×1년에도 유지된다고 가정할 때, 20×1년도 재해로 인해 소실된 추정 상품재고액은?

    [20×1년 8월 2일 현재 총계정원장]
    상품계정 차변잔액: ₩30,000
    매입계정 차변잔액: ₩400,000
    매입환출계정 대변잔액: ₩20,000
    매출계정 대변잔액: ₩500,000
    매출환입계정 차변잔액: ₩30,000

    [전년도 포괄손익계산서]
    매출액: ₩900,000 / 매출원가: ₩630,000
  reference: 회계원리 | 재고자산 추정
  explanation: |
    전년도 매출총이익률 = (900,000-630,000)/900,000 = 30%
    당기 순매출액 = 500,000 - 30,000 = 470,000
    추정 매출원가 = 470,000 × 70% = 329,000
    순매입액 = 400,000 - 20,000 = 380,000
    기초재고 = 30,000
    추정 기말재고 = 30,000 + 380,000 - 329,000 = 81,000
  options:
    - text: ₩51,000
    - text: ₩60,000
    - text: ₩80,000
    - text: ₩81,000
      correct: true
    - text: ₩101,000

- year: "2023"
  no: "12"
  type: choice
  question: |
    다음은 화장품 제조판매업을 영위하고 있는 (주)한국의 20×1년 말 자료이다. (주)한국의 20×1년 기말재고자산은? (단, 제시된 금액은 모두 원가 금액이다.)

    판매를 위하여 창고에 보관중인 화장품: ₩700,000
    전시관 내 홍보목적으로 제공하고 있는 (주)한국의 화장품: ₩10,000
    화장품 생산에 사용하는 (주)한국의 원재료: ₩120,000
    선적지인도조건으로 판매한 화장품 중 현재 선적후 운송 중인 화장품: ₩90,000
    위탁판매계약을 하고 수탁자에게 보낸 화장품 중 기말 현재 판매되지 않은 화장품: ₩50,000
    시용판매를 위해 고객에게 보낸 화장품 중 매입의사표시를 받지 못한 시송품: ₩30,000
  reference: 회계원리 | 재고자산 범위
  explanation: |
    창고보관: ₩700,000 ✓
    홍보전시품: 판매목적 아님 → 제외
    원재료: ₩120,000 ✓
    선적지인도조건 운송 중: 소유권 이미 이전 → 제외
    위탁판매 미판매분: ₩50,000 ✓
    시송품(구매의사 미표시): ₩30,000 ✓
    합계 = 700,000+120,000+50,000+30,000 = ₩900,000
  options:
    - text: ₩900,000
      correct: true
    - text: ₩910,000
    - text: ₩990,000
    - text: ₩1,010,000
    - text: ₩1,070,000

- year: "2023"
  no: "13"
  type: choice
  question: |
    다음 자료를 이용하여 계산한 총매출액은?

    기초상품재고: ₩6,000 / 매출에누리: ₩1,500
    총매입액: ₩14,000   / 매출할인: ₩2,500
    매입환출: ₩1,000    / 매출운임: ₩3,000
    매입할인: ₩2,000    / 매출총이익률: 20%
    기말상품재고: ₩9,000
  reference: 회계원리 | 손익계산서
  explanation: |
    순매입액 = 14,000 - 1,000 - 2,000 = 11,000
    매출원가 = 6,000 + 11,000 - 9,000 = 8,000
    순매출액 × (1-0.2) = 8,000 → 순매출액 = 10,000
    총매출액 = 10,000 + 1,500 + 2,500 = 14,000
  options:
    - text: ₩12,500
    - text: ₩12,750
    - text: ₩14,000
      correct: true
    - text: ₩15,250
    - text: ₩17,000

- year: "2023"
  no: "14"
  type: choice
  question: |
    (주)한국은 20×1년 초 사무용 건물(내용연수 10년, 잔존가치 ₩0, 정액법 상각)을 ₩800,000에 취득하였다. 건물에 대해 재평가모형을 적용하고 매년 말 재평가한다. 20×1년 말 공정가치가 ₩750,000일 때, 건물과 관련하여 20×1년 말 인식할 재평가잉여금은?
  reference: 회계원리 | K-IFRS 1016 유형자산
  explanation: |
    20×1년 감가상각: 800,000 / 10 = 80,000
    20×1년 말 장부금액: 800,000 - 80,000 = 720,000
    재평가잉여금: 750,000 - 720,000 = 30,000
  options:
    - text: ₩30,000
      correct: true
    - text: ₩40,000
    - text: ₩50,000
    - text: ₩75,000
    - text: ₩80,000

- year: "2023"
  no: "15"
  type: choice
  question: 유형자산에 관한 설명으로 옳지 않은 것은?
  reference: 회계원리 | K-IFRS 1016 유형자산
  explanation: 사용중인 유형자산의 정기적인 종합검사에서 발생하는 원가는 인식기준을 충족하면 자산으로 인식할 수 있다.
  options:
    - text: 새로운 시설을 개설하는 데 소요되는 원가는 유형자산의 취득원가에 포함되지 않는다.
    - text: 기업의 영업 전부를 재배치하는 과정에서 발생하는 원가는 유형자산의 장부금액에 포함하지 않는다.
    - text: 유형자산의 감가상각액은 다른 자산의 장부금액에 포함될 수 있다.
    - text: 사용중인 유형자산의 정기적인 종합검사에서 발생하는 원가는 모두 당기비용으로 처리한다.
      correct: true
    - text: 유형자산에 내재된 미래경제적효익의 예상 소비형태가 유의적으로 달라졌다면 감가상각방법을 변경한다.

- year: "2023"
  no: "16"
  type: choice
  question: |
    해운업을 영위하는 (주)한국은 20×1년 초 내용연수 4년, 잔존가치 ₩200,000의 해양구조물을 ₩1,400,000에 취득하였다. (주)한국은 해양구조물의 사용이 종료된 후 해체 및 원상복구를 해야 하는 의무를 부담하는데, 4년 후 복구비용으로 지출할 금액은 ₩200,000으로 추정된다. 미래 지출액의 현재가치 계산시 사용할 할인율은 연 5%이다. 감가상각방법으로 정액법을 사용할 경우 20×2년도의 감가상각비 금액은? (단, 할인율 연 5%, 4기간 단일금액 ₩1의 현재가치는 0.8227이다.)
  reference: 회계원리 | K-IFRS 1016 복구충당부채
  explanation: |
    복구충당부채 PV = 200,000 × 0.8227 = 164,540
    취득원가 = 1,400,000 + 164,540 = 1,564,540
    연간 감가상각 = (1,564,540 - 200,000) / 4 = 341,135
  options:
    - text: ₩300,000
    - text: ₩341,135
      correct: true
    - text: ₩349,362
    - text: ₩349,773
    - text: ₩391,135

- year: "2023"
  no: "17"
  type: choice
  question: |
    (주)한국은 20×1년 7월 1일 공장 내 기계장치를 ₩2,000,000에 취득하였다. 동 기계장치의 감가상각 및 처분과 관련한 내용은 다음과 같다. 유형자산 처분손익은? (단, 기계장치는 원가모형을 적용하고, 감가상각비는 월할 계산한다.)

    감가상각: 내용연수 4년, 잔존가치 ₩200,000, 연수합계법 적용
    처분일: 20×2년 12월 31일
    처분금액: ₩1,000,000
  reference: 회계원리 | K-IFRS 1016 유형자산 처분
  explanation: |
    연수합계 = 10, 상각대상액 = 1,800,000
    20×1년 상각(6개월): 1,800,000 × 4/10 × 6/12 = 360,000
    20×2년 상각: 1,800,000×4/10×6/12 + 1,800,000×3/10×6/12 = 360,000 + 270,000 = 630,000
    20×2말 장부가 = 2,000,000 - 360,000 - 630,000 = 1,010,000
    처분손실 = 1,010,000 - 1,000,000 = 10,000 손실
  options:
    - text: ₩10,000 손실
      correct: true
    - text: ₩80,000 손실
    - text: ₩100,000 이익
    - text: ₩190,000 이익
    - text: ₩260,000 이익

- year: "2023"
  no: "18"
  type: choice
  question: |
    투자부동산에 해당하는 것을 모두 고른 것은?

    가. 통상적인 영업과정에서 판매목적이 아닌, 장기 시세차익을 얻기 위하여 보유하고 있는 토지
    나. 미래에 자가사용하기 위한 토지
    다. 장래 용도를 결정하지 못한 채로 보유하고 있는 토지
    라. 금융리스로 제공한 토지
  reference: 회계원리 | K-IFRS 1040 투자부동산
  explanation: |
    가: 시세차익 목적 토지 → 투자부동산 ✓
    나: 미래 자가사용 예정 → 자가사용부동산 (투자부동산 아님)
    다: 용도 미결정 토지 → 투자부동산 ✓
    라: 금융리스 제공 시 자산 이전으로 처리 → 투자부동산 아님
  options:
    - text: 가, 나
    - text: 가, 다
      correct: true
    - text: 나, 라
    - text: 가, 다, 라
    - text: 나, 다, 라

- year: "2023"
  no: "19"
  type: choice
  question: |
    (주)한국의 기말 장부상 당좌예금계정 잔액은 ₩130,000이며, 은행으로부터 통지받은 잔액은 ₩10,000으로 불일치하였다. 불일치 원인이 다음과 같을 때, (주)한국이 장부에 잘못 기록한 매출채권 회수액(A)은?

    - 매출처로부터 수취하여 은행에 예입한 수표 ₩60,000이 부도 처리되었으나, 기말 현재 은행으로부터 통보받지 못하였다.
    - 은행 업무시간 이후에 ₩70,000을 입금하였으나, 기말 현재 은행 측이 미기입하였다.
    - 매입채무를 지급하기 위하여 ₩30,000의 수표를 발행하였으나, 기말 현재 아직 은행에서 결제되지 않았다.
    - 은행수수료가 ₩500 발생하였으나, 기말 현재 회사측 장부에 반영되지 않았다.
    - 매출처로부터 매출채권 회수액으로 받은 ₩50,000의 수표를 예입하면서, 회사 직원이 A금액으로 잘못 기록하였다.
  reference: 회계원리 | 은행계정조정
  explanation: |
    수정 후 은행잔액 = 10,000 + 70,000 - 30,000 = 50,000
    수정 후 장부잔액 = 130,000 - 60,000 - 500 + (50,000 - A) = 50,000
    → A = 69,500
  options:
    - text: ₩30,500
    - text: ₩69,500
      correct: true
    - text: ₩70,500
    - text: ₩88,500
    - text: ₩100,500

- year: "2023"
  no: "20"
  type: choice
  question: |
    (주)한국의 20×1년 초 매출채권은 ₩800,000이며, 매출채권에 대한 손실충당금은 ₩15,000이다. 20×1년도 매출채권 관련 자료가 다음과 같을 때, (주)한국이 매출채권과 관련하여 20×1년도 포괄손익계산서에 인식할 손상손실은? (단, 매출채권에는 유의적 금융요소를 포함하고 있지 않다고 가정한다.)

    - 20×1년도 매출액은 ₩1,000,000이며, 이 중 외상매출액은 ₩700,000이다.
    - 20×1년도에 감소된 매출채권은 총 ₩1,020,000으로, 이는 현금으로 회수된 ₩1,000,000과 회수불능이 확정되어 제거된 ₩20,000이다.
    - 20×1년 말 매출채권에 대한 기대신용손실은 매출채권 잔액의 2%이다.
  reference: 회계원리 | K-IFRS 1109 금융자산 손상
  explanation: |
    기말 매출채권 = 800,000 + 700,000 - 1,020,000 = 480,000
    필요 손실충당금 = 480,000 × 2% = 9,600
    기초 손실충당금 - 대손확정 = 15,000 - 20,000 = -5,000
    손상손실 = 9,600 - (-5,000) = 14,600
  options:
    - text: ₩9,600
    - text: ₩10,600
    - text: ₩14,600
      correct: true
    - text: ₩15,600
    - text: ₩20,600

- year: "2023"
  no: "21"
  type: choice
  question: 취득한 사채(채무상품)를 기타포괄손익-공정가치측정 금융자산으로 분류한 경우의 회계처리로 옳지 않은 것은? (단, 손상은 고려하지 않는다.)
  reference: 회계원리 | K-IFRS 1109 금융자산 분류
  explanation: 이자수익은 당초 취득 시 결정된 유효이자율을 이용하여 인식하며, 매 보고기간 말의 현행 시장이자율로 인식하지 않는다.
  options:
    - text: 취득과 관련되는 거래원가는 최초 인식시점의 공정가치에 가산한다.
    - text: 처분할 경우 기타포괄손익누계액에 누적된 평가손익을 당기손익으로 재분류한다.
    - text: 당기손익으로 인식하는 금액은 상각후원가측정 금융자산으로 분류하였을 경우 당기손익으로 인식하는 금액과 차이가 없다.
    - text: 액면금액 미만으로 취득(할인취득)한 경우 이자수익 인식금액이 현금으로 수취하는 이자금액 보다 크다.
    - text: 이자수익은 매 보고기간 말의 현행 시장이자율을 이용하여 인식한다.
      correct: true

- year: "2023"
  no: "22"
  type: choice
  question: |
    (주)한국은 20×1년 7월 1일 (주)대한의 주식 200주를 취득일의 공정가치인 주당 ₩1,000에 취득하였다. 취득시 추가로 ₩5,000의 거래원가가 발생하였으며, (주)한국은 해당 주식을 당기손익-공정가치측정 금융자산으로 분류하였다. 20×1년 9월 1일 (주)한국은 취득한 주식의 50%를 처분일의 공정가치인 주당 ₩800에 처분하였다. 20×1년 말 (주)대한 주식의 주당 공정가치가 ₩1,300일 때, 동 주식과 관련하여 (주)한국의 20×1년 포괄손익계산서의 당기순이익 증가액은?
  reference: 회계원리 | K-IFRS 1109 당기손익-공정가치측정 금융자산
  explanation: |
    거래원가: -5,000 (당기비용)
    9/1 처분손실: 100주 × (800-1,000) = -20,000
    12/31 평가이익: 100주 × (1,300-1,000) = +30,000
    당기순이익 증가액 = -5,000 - 20,000 + 30,000 = 5,000
  options:
    - text: ₩1,000
    - text: ₩2,000
    - text: ₩3,000
    - text: ₩4,000
    - text: ₩5,000
      correct: true

- year: "2023"
  no: "23"
  type: choice
  question: |
    (주)한국의 20×1년 말 부채와 관련된 자료가 다음과 같을 때, 20×1년 말 금융부채는?

    충당부채: ₩50,000 / 장기차입금: ₩10,000
    선수금: ₩30,000   / 사채: ₩40,000
    매입채무: ₩60,000 / 미지급법인세: ₩15,000
    미지급금: ₩35,000
  reference: 회계원리 | K-IFRS 1032 금융부채
  explanation: |
    금융부채 = 매입채무(60,000) + 미지급금(35,000) + 장기차입금(10,000) + 사채(40,000) = 145,000
    충당부채, 선수금, 미지급법인세는 금융부채 아님
  options:
    - text: ₩95,000
    - text: ₩110,000
    - text: ₩120,000
    - text: ₩145,000
      correct: true
    - text: ₩160,000

- year: "2023"
  no: "24"
  type: choice
  question: |
    (주)한국은 20×1년 1월 1일 상각후원가로 측정하는 액면금액 ₩1,000,000의 사채(만기 3년, 표시이자율 연 8%, 이자는 매년말 후급)를 ₩950,250에 발행하였다. 동 사채와 관련하여 (주)한국이 20×1년도 포괄손익계산서에 인식한 이자비용은 ₩95,025이다. (주)한국이 20×3년 1월 1일에 동 사채 전부를 ₩980,000에 조기상환하였을 때, 인식할 사채상환손익은? (단, 단수차이가 발생할 경우 가장 근사치를 선택한다.)
  reference: 회계원리 | K-IFRS 1109 사채
  explanation: |
    유효이자율 = 95,025/950,250 = 10%
    20×1말 장부가 = 950,250 + (95,025-80,000) = 965,275
    20×2년 이자비용 = 965,275 × 10% = 96,528
    20×3/1/1 장부가 = 965,275 + (96,528-80,000) = 981,803
    사채상환이익 = 981,803 - 980,000 = 1,803
  options:
    - text: 손실 ₩14,725
    - text: 손실 ₩5,296
    - text: 이익 ₩1,803
      correct: true
    - text: 이익 ₩9,729
    - text: 이익 ₩20,000

- year: "2023"
  no: "25"
  type: choice
  question: 부채에 해당하는 것은?
  reference: 회계원리 | 재무상태표
  explanation: 소득세예수금은 종업원 급여에서 원천징수한 세금으로 국가에 납부할 의무가 있는 부채이다. 나머지는 자산이거나 자본항목이다.
  options:
    - text: 소득세예수금
      correct: true
    - text: 미수금
    - text: 감자차손
    - text: 받을어음
    - text: 대여금

- year: "2023"
  no: "26"
  type: choice
  question: |
    (주)한국의 20×1년 초 자본의 내역은 다음과 같다.

    보통주자본금(주당 액면금액 ₩500, 총발행주식수 4,000주): ₩2,000,000
    주식발행초과금(보통주): ₩500,000
    이익잉여금: ₩800,000
    자본조정(20×0년 중 주당 ₩1,100에 취득한 자기주식 30주): ₩(33,000)
    자본총계: ₩3,267,000

    (주)한국은 20×1년 3월 1일 자기주식 30주를 주당 ₩1,200에 취득하였고, 20×1년 6월 30일 자기주식 40주를 주당 ₩1,300에 처분하였으며, 20×1년 10월 1일 자기주식 20주를 소각하였다. (주)한국은 20×1년도 당기순손실 ₩200,000과 기타포괄이익 ₩150,000을 보고하였다. 20×1년 말 (주)한국의 자본총계는?
  reference: 회계원리 | 자본
  explanation: |
    기초자본: 3,267,000
    자기주식 취득: -36,000 (30주×1,200)
    자기주식 처분: +52,000 (40주×1,300)
    자기주식 소각: 자본 총계 변화 없음
    당기순손실: -200,000
    기타포괄이익: +150,000
    기말자본 = 3,267,000 - 36,000 + 52,000 - 200,000 + 150,000 = 3,233,000
  options:
    - text: ₩3,181,000
    - text: ₩3,217,000
    - text: ₩3,233,000
      correct: true
    - text: ₩3,305,000
    - text: ₩3,405,000

- year: "2023"
  no: "27"
  type: choice
  question: |
    (주)한국은 제품 200단위(단위당 취득원가 ₩6,000)를 단위당 ₩10,000에 현금판매하였다. (주)한국은 동 제품판매와 관련하여 제품 판매 후 2주 이내에 고객이 반품을 요청하는 경우 전액 환불해 주고 있다. 동 제품판매에 대한 합리적인 반품률 추정치가 3%인 경우, (주)한국이 상기 제품의 판매시점에 인식할 매출액은?
  reference: 회계원리 | K-IFRS 1115 수익인식
  explanation: 매출액 = 200단위 × ₩10,000 × (1-3%) = ₩1,940,000
  options:
    - text: ₩1,200,000
    - text: ₩1,500,000
    - text: ₩1,680,000
    - text: ₩1,940,000
      correct: true
    - text: ₩2,000,000

- year: "2023"
  no: "28"
  type: choice
  question: |
    (주)한국은 20×1년 초에 제품을 ₩300,000에 판매(제품을 실질적으로 인도함)하면서, 판매대금 중 ₩100,000은 판매 즉시 수취하고 나머지 ₩200,000은 향후 2년에 걸쳐 매년 말에 각각 ₩100,000씩 받기로 하였다. 동 거래에는 유의적인 금융요소가 포함되어 있고, 판매계약의 할인율은 연 10%로 동 할인율은 별도 금융거래에 적용될 할인율에 해당한다. 판매대금의 회수가능성이 확실하다고 가정할 때, 상기 제품의 판매거래로 (주)한국이 20×1년에 인식하게 될 수익의 총액은? (단, 현재가치 계산시 다음의 현가표를 이용하며, 단수차이가 발생하는 경우 가장 근사치를 선택한다.)

    기간 2 / 연 이자율 10%: 단일금액 ₩1의 현재가치 0.8264, 정상연금 ₩1의 현재가치 1.7355
  reference: 회계원리 | K-IFRS 1115 금융요소
  explanation: |
    판매 시점 수익(현재가치) = 100,000 + 100,000×1.7355 = 273,550
    20×1년 이자수익 = (100,000×1.7355) × 10% = 17,355
    20×1년 수익 합계 = 273,550 + 17,355 = 290,905
  options:
    - text: ₩273,559
    - text: ₩290,905
      correct: true
    - text: ₩300,000
    - text: ₩300,905
    - text: ₩330,000

- year: "2023"
  no: "29"
  type: choice
  question: |
    (주)한국의 당기순이익은 ₩100,000이고, 장기차입금에서 발생한 이자비용은 ₩5,000이며, 보유하고 있는 유형자산의 감가상각비는 ₩11,000이다. 당기 영업활동과 관련된 자산과 부채의 변동내역은 다음과 같다.

    재고자산의 증가: ₩8,000
    매출채권(손실충당금 차감후 순액)의 감소: ₩3,000
    매입채무의 감소: ₩4,200
    선수금의 증가: ₩2,000

    (주)한국의 당기 영업활동 순현금유입액은? (단, 이자의 지급과 수취는 각각 재무활동과 투자활동으로 분류한다.)
  reference: 회계원리 | K-IFRS 1007 현금흐름표
  explanation: |
    영업활동 현금흐름(간접법):
    당기순이익: 100,000
    + 감가상각비: 11,000
    + 이자비용(재무활동): 5,000
    - 재고자산 증가: -8,000
    + 매출채권 감소: +3,000
    - 매입채무 감소: -4,200
    + 선수금 증가: +2,000
    합계 = 108,800
  options:
    - text: ₩76,800
    - text: ₩81,800
    - text: ₩92,800
    - text: ₩106,000
    - text: ₩108,800
      correct: true

- year: "2023"
  no: "30"
  type: choice
  question: |
    (주)한국의 20×1년도 포괄손익계산서상 당기순이익은 ₩510,000이고, 우선주(비참가적, 비누적적)배당금은 ₩30,000이다. (주)한국의 20×1년도 기본주당순이익이 ₩30일 때, 가중평균유통보통주식수는?
  reference: 회계원리 | K-IFRS 1033 주당이익
  explanation: 가중평균유통보통주식수 = (510,000 - 30,000) / 30 = 16,000주
  options:
    - text: 12,000주
    - text: 13,000주
    - text: 15,000주
    - text: 16,000주
      correct: true
    - text: 17,000주

- year: "2023"
  no: "31"
  type: choice
  question: |
    (주)한국의 당기 자기자본이익률(ROE)은 10%이고, 부채비율(=부채/자본)은 200%이며, 총자산은 ₩3,000,000이다. 당기 매출액순이익률이 5%일 때, 당기 매출액은? (단, 자산과 부채의 규모는 보고기간 중 변동이 없다.)
  reference: 회계원리 | 재무비율분석
  explanation: |
    부채=2자본, 총자산=3자본=3,000,000 → 자본=1,000,000
    당기순이익 = 1,000,000 × 10% = 100,000
    매출액 = 100,000 / 5% = 2,000,000
  options:
    - text: ₩1,000,000
    - text: ₩1,500,000
    - text: ₩2,000,000
      correct: true
    - text: ₩2,500,000
    - text: ₩3,000,000

- year: "2023"
  no: "32"
  type: choice
  question: |
    (주)한국의 20×1년도 포괄손익계산서는 다음과 같다.

    매출액: ₩1,000,000 / 매출원가: ₩(600,000)
    매출총이익: ₩400,000 / 기타영업비용: ₩(150,000)
    영업이익: ₩250,000 / 이자비용: ₩(62,500)
    당기순이익: ₩187,500

    (주)한국의 20×2년도 손익을 추정한 결과, 매출액과 기타영업비용이 20×1년도보다 각각 10%씩 증가하고, 20×2년도의 이자보상비율(=영업이익/이자비용)은 20×1년 대비 1.25배가 될 것으로 예측된다. 매출원가율이 20×1년도와 동일할 것으로 예측될 때, (주)한국의 20×2년도 추정 당기순이익은?
  reference: 회계원리 | 손익계산서 분석
  explanation: |
    20×2 매출액 = 1,100,000, 매출원가율 60% → 매출원가 = 660,000
    매출총이익 = 440,000, 기타영업비용 = 165,000
    영업이익 = 275,000
    20×2 이자보상비율 = (250,000/62,500) × 1.25 = 5
    이자비용 = 275,000/5 = 55,000
    당기순이익 = 275,000 - 55,000 = 220,000
  options:
    - text: ₩187,500
    - text: ₩200,000
    - text: ₩217,500
    - text: ₩220,000
      correct: true
    - text: ₩232,000

- year: "2023"
  no: "33"
  type: choice
  question: |
    (주)한국의 20×1년 발생 원가는 다음과 같다.

    직접재료원가: ₩10,000 / 직접노무원가: ₩20,000 / 제조간접원가: ₩24,000

    20×1년 기초재공품이 ₩5,000이고, 기말재공품이 ₩4,000일 때, 20×1년 당기제품제조원가는?
  reference: 회계원리 | 원가계산
  explanation: 당기제품제조원가 = 5,000 + (10,000+20,000+24,000) - 4,000 = 55,000
  options:
    - text: ₩52,000
    - text: ₩53,000
    - text: ₩54,000
    - text: ₩55,000
      correct: true
    - text: ₩56,000

- year: "2023"
  no: "34"
  type: choice
  question: |
    (주)한국은 두 개의 보조부문(S1, S2)과 두 개의 제조부문(P1, P2)을 운영하며, 단계배부법을 사용하여 보조부문원가를 제조부문에 배분한다. 보조부문원가 배분 전 S1에 집계된 원가는 ₩120,000이고, S2에 집계된 원가는 ₩110,000이다. 부문간의 용역수수관계가 다음과 같을 때, P1에 배분될 총 보조부문원가는? (단, S1 부문원가를 먼저 배분한다.)

    S1이 제공: S1→S2 20%, S1→P1 20%, S1→P2 40% (자가소비 20%)
    S2가 제공: S2→S1 30%, S2→P1 42%, S2→P2 28%
  reference: 회계원리 | 부문별 원가계산
  explanation: |
    S1 배분(S2에 우선배분): S2에 20%/(20+20+40)=25%...
    단계배부법으로 S1 먼저: 자가소비 제외 배분
    S1 배분 기준: S2:20, P1:20, P2:40 → S2에 20/80×120,000=30,000, P1에 20/80×120,000=30,000
    S2 총원가 = 110,000 + 30,000 = 140,000
    S2→P1: 42/(42+28) × 140,000 = 42/70 × 140,000 = 84,000
    P1 총 배분 = 30,000 + 84,000 = 114,000
  options:
    - text: ₩88,800
    - text: ₩96,000
    - text: ₩104,400
    - text: ₩106,000
    - text: ₩114,000
      correct: true

- year: "2023"
  no: "35"
  type: choice
  question: |
    (주)한국은 표준원가계산을 사용한다. 관련 자료가 다음과 같을 때, 고정제조간접원가 조업도차이는? (단, 재공품 재고는 없다.)

    고정제조간접원가 실제발생액: ₩119,700
    제품 단위당 표준기계시간: 8시간
    고정제조간접원가 예산차이: ₩6,300(유리)
    기준조업도: 4,200 기계시간
    목표 제품 생산량: 525단위
    실제 제품 생산량: 510단위
  reference: 회계원리 | 표준원가계산 차이분석
  explanation: |
    예산 고정제조간접원가 = 119,700 + 6,300 = 126,000
    단위당 배부율 = 126,000 / 4,200시간 = 30/시간
    표준배부액 = 510단위 × 8시간 × 30 = 122,400
    조업도차이 = 122,400 - 126,000 = -3,600 (불리)
    즉 ₩3,600(불리)
  options:
    - text: ₩0
    - text: ₩3,240(유리)
    - text: ₩3,240(불리)
    - text: ₩3,600(유리)
    - text: ₩3,600(불리)
      correct: true

- year: "2023"
  no: "36"
  type: choice
  question: |
    단일 제품을 생산하는 (주)한국은 선입선출법을 적용하여 종합원가계산을 한다. 전환원가(가공원가)는 전체 공정에 걸쳐 균등하게 발생한다. 생산 관련 자료는 다음과 같으며, 괄호 안의 숫자는 전환원가 완성도를 의미한다.

    기초재공품: 100단위(40%), 당기착수량: 1,000단위, 기말재공품: 200단위(50%)

    기초재공품 원가에 포함된 전환원가는 ₩96,000이고, 당기에 발생한 전환원가는 ₩4,800,000이다. 완성품환산량 단위당 전환원가는? (단, 공손과 감손은 발생하지 않는다.)
  reference: 회계원리 | 종합원가계산
  explanation: |
    선입선출법 완성품환산량:
    기초재공품 완성분: 100 × (1-0.4) = 60단위
    당기착수 완성분: 1,000 - 200 = 800단위 (전량 착수 완성)
    기말재공품: 200 × 0.5 = 100단위
    총 완성품환산량 = 60 + 800 + 100 = 960단위
    단위당 전환원가 = 4,800,000 / 960 = 5,000
  options:
    - text: ₩4,800
    - text: ₩4,896
    - text: ₩5,000
      correct: true
    - text: ₩5,100
    - text: ₩5,690

- year: "2023"
  no: "37"
  type: choice
  question: |
    (주)한국의 20×1년 기초 제품재고수량은 없고, 기말 제품재고수량은 1,000단위이다. 단위당 변동제조원가는 ₩400이고, 단위당 고정제조간접원가는 ₩100이다. 20×1년 전부원가계산에 의한 영업이익은 변동원가계산에 의한 영업이익보다 얼마 더 많은가? (단, 재공품은 없다.)
  reference: 회계원리 | 전부원가 vs 변동원가
  explanation: 기말재고에 포함된 고정제조간접원가 = 1,000단위 × ₩100 = ₩100,000 만큼 전부원가 영업이익이 더 크다.
  options:
    - text: ₩100,000
      correct: true
    - text: ₩200,000
    - text: ₩300,000
    - text: ₩400,000
    - text: ₩500,000

- year: "2023"
  no: "38"
  type: choice
  question: |
    (주)한국은 20×1년 단위당 판매가격이 ₩500이고, 단위당 변동원가가 ₩300인 단일제품을 생산·판매하고 있다. 총고정원가는 ₩600,000이고, (주)한국에 적용되는 법인세율은 20%이다. 20×1년 법인세차감후순이익 ₩40,000을 달성하기 위한 20×1년 제품 판매수량은?
  reference: 회계원리 | CVP 분석
  explanation: |
    세전이익 = 40,000 / (1-0.2) = 50,000
    (500-300) × Q - 600,000 = 50,000
    200Q = 650,000 → Q = 3,250단위
  options:
    - text: 2,500단위
    - text: 2,750단위
    - text: 3,000단위
    - text: 3,250단위
      correct: true
    - text: 3,500단위

- year: "2023"
  no: "39"
  type: choice
  question: |
    (주)한국은 단일제품을 생산·판매한다. 제품의 단위당 판매가격은 ₩1,000, 단위당 변동원가는 ₩500, 총고정원가는 ₩1,800,000이다. 10월 중에 700단위를 단위당 ₩600에 구입하겠다는 특별주문을 받았다. 유휴생산능력은 충분하지만 700단위를 추가생산하기 위해 초과근무수당이 단위당 ₩80씩 추가 발생할 것으로 예상된다. 이 특별주문을 수락하는 것이 영업이익에 미치는 영향은? (단, 특별주문은 정규 판매에 영향을 미치지 않는다.)
  reference: 회계원리 | 특별주문 의사결정
  explanation: |
    특별주문 단위당 기여이익 = 600 - 500 - 80 = 20
    총 영향 = 700 × 20 = 14,000 증가
  options:
    - text: ₩14,000 증가
      correct: true
    - text: ₩14,000 감소
    - text: ₩16,000 증가
    - text: ₩16,000 감소
    - text: ₩24,000 감소

- year: "2023"
  no: "40"
  type: choice
  question: |
    (주)한국은 제품 단위당 2kg의 재료를 사용하며, 재료의 kg당 가격은 ₩50이다. (주)한국은 다음 분기 재료 목표사용량의 30%를 분기말 재료 재고로 유지한다. 2분기 목표생산량은 1,000단위이고, 3분기 목표생산량은 1,200단위이다. 2분기의 재료구입 예산은? (단, 재공품 재고는 없다.)
  reference: 회계원리 | 예산편성
  explanation: |
    2분기 생산 필요량 = 1,000×2 = 2,000kg
    2분기말 목표재고 = 1,200×2×30% = 720kg
    2분기초 재고 = 1,000×2×30% = 600kg
    구입량 = 2,000 + 720 - 600 = 2,120kg
    구입예산 = 2,120 × ₩50 = ₩106,000
  options:
    - text: ₩94,000
    - text: ₩100,000
    - text: ₩106,000
      correct: true
    - text: ₩112,000
    - text: ₩120,000

# ─── 공동주택시설개론 (41-80) ────────────────────────────

- year: "2023"
  no: "41"
  type: choice
  question: 하중과 변형에 관한 용어 설명으로 옳은 것은?
  reference: 공동주택시설개론 | 구조역학
  explanation: 외력이 작용하는 구조부재 단면에 발생하는 단위면적당 힘의 크기를 응력도라 한다.
  options:
    - text: 고정하중은 기계설비 하중을 포함하지 않는다.
    - text: 외력이 작용하는 구조부재 단면에 발생하는 단위면적당 힘의 크기를 응력도라 한다.
      correct: true
    - text: 외력을 받아 변형한 물체가 그 외력을 제거하면 본래의 모양으로 되돌아가는 성질을 소성이라고 한다.
    - text: 등분포 활하중은 지감해서 사용하면 안된다.
    - text: 지진하중 계산을 위해 사용하는 밑면전단력은 구조물유효무게에 반비례한다.

- year: "2023"
  no: "42"
  type: choice
  question: 흙의 휴식각을 고려하여 별도의 흙막이를 설치하지 않는 터파기 공법은?
  reference: 공동주택시설개론 | 토공사
  explanation: 오픈 컷(open cut) 공법은 흙의 자연경사면(휴식각)을 이용하여 굴착하므로 별도의 흙막이가 필요 없다.
  options:
    - text: 역타(top down) 공법
    - text: 어스앵커(earth anchor) 공법
    - text: 오픈 컷(open cut) 공법
      correct: true
    - text: 아일랜드(island) 공법
    - text: 트랜치 컷(trench cut) 공법

- year: "2023"
  no: "43"
  type: choice
  question: 철근콘크리트 보의 균열 및 배근에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 철근콘크리트구조
  explanation: 늑근(전단철근)은 전단력이 큰 단부에 많이 배근하며, 중앙부에는 상대적으로 적게 배근한다.
  options:
    - text: 늑근은 단부보다 중앙부에 많이 배근한다.
      correct: true
    - text: 전단 균열은 사인장 균열 형태로 나타난다.
    - text: 양단 고정단 보의 단부 주근은 상부에 배근한다.
    - text: 주근은 휨균열 발생을 억제하기 위해 배근한다.
    - text: 휨균열은 보 중앙부에서 수직에 가까운 형태로 발생한다.

- year: "2023"
  no: "44"
  type: choice
  question: 철근 및 철근 배근에 관한 설명으로 옳은 것은?
  reference: 공동주택시설개론 | 철근콘크리트구조
  explanation: 슬래브에서 주근(단변방향)은 배력철근(장변방향)보다 바깥쪽(하부)에 배근한다.
  options:
    - text: 전단철근이 배근된 보의 피복두께는 보 표면에서 주근 표면까지의 거리이다.
    - text: SD400 철근은 항복강도 400 N/mm²인 원형철근이다.
    - text: 나선기둥의 주근은 최소 4개로 한다.
    - text: 1방향 슬래브의 배력철근은 단변방향으로 배근한다.
    - text: 슬래브 주근은 배력철근보다 바깥쪽에 배근한다.
      correct: true

- year: "2023"
  no: "45"
  type: choice
  question: 철골공사 용어에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 철골구조
  explanation: 스터드 볼트(stud bolt)는 철골과 콘크리트의 합성구조에서 전단력을 전달하는 전단연결재이다. '힘 연결 철물'이라는 표현은 부적절하다.
  options:
    - text: "커버플레이트(cover plate): 휨모멘트 저항"
    - text: "스티프너(stiffener): 웨브(web) 좌굴방지"
    - text: "스터드 볼트(stud bolt): 힘 연결 철물"
      correct: true
    - text: "플랜지(flange): 휨모멘트 저항"
    - text: "크레이터(crater): 용접결함"

- year: "2023"
  no: "46"
  type: choice
  question: |
    철근과 콘크리트의 부착력에 영향을 주는 요인을 모두 고른 것은?

    가. 콘크리트의 압축강도
    나. 철근의 피복두께
    다. 철근의 항복강도
    라. 철근 표면의 상태
  reference: 공동주택시설개론 | 철근콘크리트구조
  explanation: 부착력에 영향을 주는 요인은 콘크리트 강도(가), 피복두께(나), 철근 표면 상태(라), 철근 직경 등이다. 철근의 항복강도(다)는 부착력에 직접적인 영향을 주지 않는다.
  options:
    - text: 가, 나
    - text: 나, 다
    - text: 다, 라
    - text: 가, 나, 라
      correct: true
    - text: 가, 나, 다, 라

- year: "2023"
  no: "47"
  type: choice
  question: 구조 형식에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 건축구조
  explanation: 트러스 부재에는 축력(인장력·압축력)만 작용하며, 전단력은 작용하지 않는다.
  options:
    - text: 조적조는 벽돌 등의 재료를 쌓는 구조로 벽식에 적합한 습식구조이다.
    - text: 철근콘크리트 라멘구조는 일체식 구조로 습식구조이다.
    - text: 트러스는 부재에 전단력이 작용하는 건식구조이다.
      correct: true
    - text: 플랫슬래브는 보가 없는 바닥판 구조이며 습식구조이다.
    - text: 현수구조는 케이블에 인장력이 작용하는 건식구조이다.

- year: "2023"
  no: "48"
  type: choice
  question: 적산 및 견적에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 건축적산
  explanation: 본사 및 현장의 여비·교통비·통신비 중 현장비용은 현장관리비에 해당하며, 본사비용만 일반관리비에 포함된다.
  options:
    - text: 할증률은 관재, 각재, 붉은벽돌, 유리의 순으로 작아진다.
    - text: 본사 및 현장의 여비, 교통비, 통신비는 일반관리비에 포함된다.
      correct: true
    - text: 이윤은 공사원가 중 노무비, 경비, 일반관리비 합계액의 15%를 초과 계상할 수 없다.
    - text: 10m² 이하의 소단위 건축공사에서는 최대 50%까지 품을 할증할 수 있다.
    - text: 품셈이란 공사의 기본단위에 소요되는 재료, 노무 등의 수량으로 단가와는 무관하다.

- year: "2023"
  no: "49"
  type: choice
  question: 벽돌공사에 관한 설명으로 옳은 것은?
  reference: 공동주택시설개론 | 조적공사
  explanation: 미식쌓기는 5켜 길이쌓기 후 그 위 1켜 마구리쌓기를 하는 방식이다.
  options:
    - text: 벽량이란 내력벽 길이의 합을 그 층의 바닥면적으로 나눈 값으로 150mm/m² 미만이어야 한다.
    - text: 공간쌓기에서 주 벽체는 정한 바가 없을 경우 안벽으로 한다.
    - text: 점토 및 콘크리트 벽돌은 압축강도, 흡수율, 소성도의 품질기준을 모두 만족하여야 한다.
    - text: 거친 아치쌓기란 벽돌을 쐐기 모양으로 다듬어 만든 아치로 줄눈은 아치의 중심에 모이게 하여야 한다.
    - text: 미식쌓기는 다섯 켜 길이쌓기 후 그 위 한 켜 마구리쌓기를 하는 방식이다.
      correct: true

- year: "2023"
  no: "50"
  type: choice
  question: 미장공사에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 미장공사
  explanation: 덧먹임이란 기존 미장층이 손상된 부위를 모르타르로 채워 보수하는 작업이다. 설명이 부정확하다.
  options:
    - text: 미장재료에는 진흙질이나 석회질의 기경성 재료와 석고질과 시멘트질의 수경성 재료가 있다.
    - text: 석고플라스터는 시멘트, 소석회, 돌로마이트플라스터 등과 혼합하여 사용하면 안된다.
    - text: 스터코(stucco) 바름이란 소석회에 대리석가루 등을 섞어 홈손 바름 성형이 가능한 외벽용 미장마감이다.
    - text: 덧먹임이란 작업면의 종석이 빠져나간 자리를 메우기 위해 반죽한 것을 작업면에 발라 채우는 작업이다.
      correct: true
    - text: 단열 모르타르는 외단열이 내단열보다 효과적이다.

- year: "2023"
  no: "51"
  type: choice
  question: 타일공사에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 타일공사
  explanation: 모르타르로 부착하는 타일공법의 부착시간(open time)은 타일 종류, 기후, 시공환경에 따라 달리 관리해야 한다.
  options:
    - text: 치장줄눈은 타일 부착 3시간 정도 경과 후 줄눈파기를 실시한다.
    - text: 타일붙임용 모르타르의 배합비는 용적비로 계산한다.
    - text: 타일 제품의 흡수성이 높은 순서는 토기질, 도기질, 석기질, 자기질의 순이다.
    - text: 타일붙이기는 벽타일, 바닥타일의 순서로 실시한다.
    - text: 모르타르로 부착하는 타일공법의 부착시간(open time)은 모두 동일하게 관리한다.
      correct: true

- year: "2023"
  no: "52"
  type: choice
  question: 도료의 사용목적이 아닌 것은?
  reference: 공동주택시설개론 | 도장공사
  explanation: 도료의 사용목적은 내화, 방수, 방청, 광택 등이며 단면증가는 도료의 목적이 아니다.
  options:
    - text: 단면증가
      correct: true
    - text: 내화
    - text: 방수
    - text: 방청
    - text: 광택

- year: "2023"
  no: "53"
  type: choice
  question: 치장을 목적으로 벽면에 구멍을 규칙적으로 만들어 쌓는 벽돌 쌓기 방법은?
  reference: 공동주택시설개론 | 조적공사
  explanation: 영롱쌓기는 벽돌을 일정한 간격으로 구멍을 만들어 치장하는 쌓기 방식이다.
  options:
    - text: 공간쌓기
    - text: 영롱쌓기
      correct: true
    - text: 내화쌓기
    - text: 불식쌓기
    - text: 영식쌓기

- year: "2023"
  no: "54"
  type: choice
  question: |
    다음 조건으로 산출한 타일의 정미수량은?

    바닥크기: 11.2m × 6.4m / 타일크기: 150mm × 150mm
    개소: 2개소           / 줄눈간격: 10mm
  reference: 공동주택시설개론 | 타일 적산
  explanation: |
    바닥 면적 = 11.2 × 6.4 = 71.68m²
    타일 1매 실배치 크기 = (150+10) × (150+10)mm = 0.16 × 0.16m = 0.0256m²
    1개소당 수량 = 71.68 / 0.0256 = 2,800매
    총수량 = 2,800 × 2개소 = 5,600매
  options:
    - text: 2,600매
    - text: 2,800매
    - text: 5,200매
    - text: 5,600매
      correct: true
    - text: 6,800매

- year: "2023"
  no: "55"
  type: choice
  question: 철골조 내화피복 공법에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 내화피복
  explanation: 뿜칠공법은 복잡한 형상에 시공이 가능하나, 균일한 피복두께 확보가 어렵다는 단점이 있다.
  options:
    - text: 화재발생 시 지정된 시간 동안 철골 부재의 내력을 유지하기 위하여 내화피복을 실시한다.
    - text: 성형판 붙임공법은 작업능률이 우수하나, 재료 파손의 우려가 있다.
    - text: 뿜칠공법은 복잡한 형상에도 시공이 가능하며 균일한 피복두께의 확보가 용이하다.
      correct: true
    - text: 타설공법은 거푸집을 설치하여 철골부재에 콘크리트 등을 타설하는 공법이다.
    - text: 미장공법은 시공면적 5m² 당 1개소 단위로 핀 등을 이용하여 두께를 확인한다.

- year: "2023"
  no: "56"
  type: choice
  question: 창호공사에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 창호공사
  explanation: 피봇 힌지(pivot hinge)는 문의 상하부에 설치하여 회전축으로 문을 지지하는 경첩으로, 자동으로 닫히는 기능이 없다. 자동 닫힘은 도어클로저(door check)의 기능이다.
  options:
    - text: 피봇 힌지(pivot hinge)는 문을 자동으로 닫히게 하는 경첩으로 중량의 자재문에 사용한다.
      correct: true
    - text: 알루미늄 창호는 콘크리트나 모르타르에 직접적인 접촉을 피하는 것이 좋다.
    - text: 도어스톱(door stop)은 벽 또는 문을 파손으로부터 보호하기 위하여 사용한다.
    - text: 크레센트(crescent)는 미서기창과 오르내리창의 잠금장치이다.
    - text: 도어체크(door check)는 문짝과 문 위틀에 설치하여 자동으로 문을 닫히게 하는 장치이다.

- year: "2023"
  no: "57"
  type: choice
  question: 유리에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 유리공사
  explanation: 열선반사유리는 금속산화물을 코팅하여 일사에너지를 반사시킨 것이고, 열선흡수유리가 금속산화물을 첨가(착색)하여 만든다.
  options:
    - text: 강화유리는 판유리를 연화점 이상으로 열처리 한 후 급랭한 것이다.
    - text: 복층유리는 단열, 보온, 방음, 결로 방지 효과가 우수하다.
    - text: 로이(Low-E)유리는 열적외선을 반사하는 은소재 도막을 코팅하여 단열효과를 극대화 한 것이다.
    - text: 접합유리는 유리사이에 접합필름을 삽입하여 파손 시 유리 파편의 비산을 방지한다.
    - text: 열선반사유리는 소량의 금속산화물을 첨가하여 적외선이 잘 투과되지 않는 성질을 갖는다.
      correct: true

- year: "2023"
  no: "58"
  type: choice
  question: 방수공사에 관한 설명으로 옳은 것은?
  reference: 공동주택시설개론 | 방수공사
  explanation: 아스팔트 프라이머는 아스팔트 방수층과 바탕면 사이의 접착력(부착력)을 높이는 역할을 한다.
  options:
    - text: 기상조건은 방수층의 품질 및 성능에 큰 영향을 미치지 않는다.
    - text: 안방수 공법은 수압이 크고 긴 지하실 방수공사에 적합하다.
    - text: 도막 방수공법은 이음매가 있어 일체성이 좋지 않다.
    - text: 아스팔트 프라이머는 방수층과 바탕면의 부착력을 증대시키는 역할을 한다.
      correct: true
    - text: 아스팔트 방수는 보호누름이 필요하지 않다.

- year: "2023"
  no: "59"
  type: choice
  question: 아스팔트 방수와 비교한 시멘트 액체방수의 특성에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 방수공사
  explanation: 시멘트 액체방수는 이음매가 없어 결함부(결합부) 발견이 비교적 쉽다. '결합부의 발견이 어렵다'는 아스팔트 방수의 특징에 해당한다.
  options:
    - text: 방수층의 신축성이 작다.
    - text: 결합부의 발견이 어렵다.
      correct: true
    - text: 공사비가 비교적 저렴하다.
    - text: 시공에 소요되는 시간이 짧다.
    - text: 균열의 발생빈도가 높다.

- year: "2023"
  no: "60"
  type: choice
  question: 콘크리트(시멘트) 벽돌을 사용하는 조적공사에 관한 설명으로 옳은 것은?
  reference: 공동주택시설개론 | 조적공사
  explanation: 콘크리트(시멘트) 벽돌 쌓기의 하루 쌓기 높이 표준은 1.2m(18켜), 최대 1.5m(22켜) 이하이다.
  options:
    - text: 하루의 쌓기 높이는 1.2m(18커 정도)를 표준으로 하고, 최대 1.5m(22커 정도) 이하로 한다.
      correct: true
    - text: 표준형 벽돌 크기는 210mm × 100mm × 60mm이다.
    - text: 내력 조적벽은 통줄눈으로 시공한다.
    - text: 치장줄눈 파기는 줄눈 모르타르가 경화한 후 실시한다.
    - text: 줄눈의 표준 너비는 15mm로 한다.

- year: "2023"
  no: "61"
  type: choice
  question: 급수방식에 관한 내용으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 급수설비
  explanation: 고가수조방식은 수조와 각 위생기구의 높이 차이에 의해 급수되므로 층별로 압력이 다르다.
  options:
    - text: 고가수조방식은 건물 내 모든 층의 위생기구에서 압력이 동일하다.
      correct: true
    - text: 펌프직송방식은 단수 시에도 지수조에 남은 양만큼 급수가 가능하다.
    - text: 펌프직송방식은 급수설비로 인한 옥상층의 하중을 고려할 필요가 없다.
    - text: 고가수조방식은 타 급수방식에 비해 수질오염 가능성이 높다.
    - text: 수도직결방식은 수도 본관의 압력에 따라 급수압이 변한다.

- year: "2023"
  no: "62"
  type: choice
  question: 급수설비의 펌프에 관한 내용으로 옳은 것은?
  reference: 공동주택시설개론 | 급수설비
  explanation: 서징현상(surging)은 관로에 공기가 남아있을 때 발생할 수 있으며, 불필요한 잔류 공기를 제거하면 방지할 수 있다.
  options:
    - text: 흡입양정을 크게 할수록 공동현상(cavitation) 방지에 유리하다.
    - text: 펌프의 실양정은 흡입양정, 토출양정, 배관 손실수두의 합이다.
    - text: 서징현상(surging)을 방지하기 위해 관로에 있는 불필요한 잔류 공기를 제거한다.
      correct: true
    - text: 펌프의 전양정은 펌프의 회전수에 반비례한다.
    - text: 펌프의 회전수를 2배로 하면 펌프의 축동력은 4배가 된다.

- year: "2023"
  no: "63"
  type: choice
  question: |
    건축설비의 기초사항에 관한 내용으로 옳은 것을 모두 고른 것은?

    가. 순수한 물은 1기압 하에서 4℃일 때 밀도가 가장 작다.
    나. 정지해 있는 물에서 임의의 점의 압력은 모든 방향으로 같고 수면으로부터 깊이에 비례한다.
    다. 배관에 흐르는 물의 마찰손실수두는 관의 길이와 마찰계수에 비례하고 유속의 제곱에 비례한다.
    라. 관경이 달라지는 수평관 속에서 물이 정상 흐름을 할 때, 관경이 클수록 유속이 느려진다.
  reference: 공동주택시설개론 | 건축설비 기초
  explanation: |
    가: 4℃에서 밀도가 최대(가장 큼) → 틀림
    나: 파스칼 원리 → 맞음
    다: 하겐-포아죄유 법칙 → 맞음
    라: 연속방정식(유량=면적×유속) → 관경 크면 유속 느림 → 맞음
  options:
    - text: 가, 나
    - text: 다, 라
    - text: 가, 나, 다
    - text: 나, 다, 라
      correct: true
    - text: 가, 나, 다, 라

- year: "2023"
  no: "64"
  type: choice
  question: 급수설비의 수질오염방지 대책으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 급수설비
  explanation: 수조의 급수 유입구와 유출구 사이의 거리는 가능한 한 멀게 하여 수조 내 물이 골고루 순환되도록 해야 정체를 방지할 수 있다.
  options:
    - text: 수조의 급수 유입구와 유출구 사이의 거리는 가능한 한 짧게 하여 정체에 의한 오염이 발생하지 않도록 한다.
      correct: true
    - text: 크로스 커넥션이 발생하지 않도록 급수배관을 한다.
    - text: 수조 및 배관류와 같은 자재는 내식성 재료를 사용한다.
    - text: 건축물의 땅밑에 지수조를 설치하는 경우에는 분뇨·쓰레기 등의 유해물질로부터 5m 이상 띄워서 설치한다.
    - text: 일시적인 부압으로 역류가 발생하지 않도록 세면기에는 토수구 공간을 둔다.

- year: "2023"
  no: "65"
  type: choice
  question: |
    기존 벽체의 열관류율을 0.25 W/m²·K에서 0.16 W/m²·K로 낮추고자 할 때, 추가해야 할 단열재의 최소 두께(mm)는 얼마인가? (단, 단열재의 열전도율은 0.04 W/m·K이다.)
  reference: 공동주택시설개론 | 단열설비
  explanation: |
    추가 열저항 = 1/0.16 - 1/0.25 = 6.25 - 4.0 = 2.25 m²·K/W
    단열재 두께 = 2.25 × 0.04 = 0.09m = 90mm
  options:
    - text: 25
    - text: 30
    - text: 60
    - text: 90
      correct: true
    - text: 120

- year: "2023"
  no: "66"
  type: choice
  question: 배관의 신축에 대응하기 위해 설치하는 이음쇠가 아닌 것은?
  reference: 공동주택시설개론 | 배관설비
  explanation: 컨트롤 조인트는 콘크리트 구조물의 균열 제어를 위한 줄눈이며, 배관 신축 이음쇠가 아니다.
  options:
    - text: 스위블 조인트
    - text: 컨트롤 조인트
      correct: true
    - text: 신축곡관
    - text: 슬리브형 조인트
    - text: 벨로즈형 조인트

- year: "2023"
  no: "67"
  type: choice
  question: 난방설비에 관한 내용으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 난방설비
  explanation: 바닥복사난방은 실의 하부에서 복사열을 공급하므로 대류난방보다 낮은 평균온도에서도 같은 쾌적성을 달성할 수 있어 손실열량이 더 적다.
  options:
    - text: 증기난방에서 기계환수식은 응축수 탱크에 모인 물을 응축수 펌프로 보일러에 공급하는 방법이다.
    - text: 증기트랩의 기계식트랩은 플로트트랩을 포함한다.
    - text: 증기배관에서 건식환수배관방식은 환수관이 보일러 수면보다 위에 위치한다.
    - text: 관경결정법에서 마찰저항에 의한 압력손실은 유체밀도에 비례한다.
    - text: 동일 방열량에 대하여 바닥복사난방은 대류난방보다 실의 평균온도가 높기 때문에 손실열량이 많다.
      correct: true

- year: "2023"
  no: "68"
  type: choice
  question: 난방설비에 사용되는 부속기기에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 난방설비 부속기기
  explanation: 버킷트랩은 응축수의 부력(부레)을 이용하여 응축수를 배출하는 방식이다. 온도 및 엔탈피 차이를 이용하는 것은 열동트랩(바이메탈 트랩, 벨로즈 트랩) 방식이다.
  options:
    - text: 방열기 밸브는 증기 또는 온수에 사용된다.
    - text: 공기빼기 밸브는 증기 또는 온수에 사용된다.
    - text: 리턴콕(return cock)은 온수의 유량을 조절하는 밸브이다.
    - text: 2중 서비스 밸브는 방열기 밸브와 얼동트랩을 조합한 구조이다.
    - text: 버킷트랩은 증기와 응축수의 온도 및 엔탈피 차이를 이용하여 응축수를 배출하는 방식이다.
      correct: true

- year: "2023"
  no: "69"
  type: choice
  question: |
    보일러에 관한 용어의 설명으로 옳은 것을 모두 고른 것은?

    가. 정격출력은 난방부하, 급탕부하, 예열부하의 합이다.
    나. 보일러 1마력은 1시간에 100℃의 물 15.65kg을 증기로 증발시킬 수 있는 능력을 말한다.
    다. 저위발열량은 연소직전 상변화에 포함되는 증발잠열을 포함한 열량을 말한다.
    라. 이코노마이저(economizer)는 에너지 절약을 위하여 배열에서 회수된 열을 급수 예열에 이용하는 방법을 말한다.
  reference: 공동주택시설개론 | 보일러설비
  explanation: |
    가: 정격출력 = 난방부하 + 급탕부하 + 배관부하 (예열부하 아님) → 틀림
    나: 보일러 1마력 = 15.65 kg/h × 100℃ 증기 발생 능력 → 맞음
    다: 저위발열량은 증발잠열을 포함하지 않은 값. 포함한 것이 고위발열량 → 틀림
    라: 이코노마이저 = 배기가스 열회수 급수예열장치 → 맞음
  options:
    - text: 가, 나
    - text: 가, 다
    - text: 나, 라
      correct: true
    - text: 나, 다, 라
    - text: 가, 나, 다, 라

- year: "2023"
  no: "70"
  type: choice
  question: 소방시설 설치 및 관리에 관한 법령상 화재를 진압하거나 인명구조활동을 위하여 사용하는 소화활동설비에 해당하는 것은?
  reference: 공동주택시설개론 | 소방시설법
  explanation: 소화활동설비에는 제연설비, 연결송수관설비, 연결살수설비, 비상콘센트설비, 무선통신보조설비, 연소방지설비 등이 포함된다. 무선통신보조설비가 소화활동설비에 해당한다.
  options:
    - text: 이산화탄소소화설비
    - text: 비상방송설비
    - text: 상수도소화용수설비
    - text: 자동식사이렌설비
    - text: 무선통신보조설비
      correct: true

- year: "2023"
  no: "71"
  type: choice
  question: 스프링클러설비에 관한 내용으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 소방설비
  explanation: 체절운전이란 펌프 성능시험을 위해 토출측 개폐밸브를 완전히 폐쇄(차단)한 상태에서 펌프를 운전하는 것이다. '개방'이 아닌 '폐쇄' 상태이다.
  options:
    - text: 충압펌프란 배관 내 압력손실에 따른 주펌프의 빈번한 기동을 방지하기 위하여 충압 역할을 하는 펌프를 말한다.
    - text: 건식스프링클러헤드란 물과 오리피스가 분리되어 동파를 방지할 수 있는 스프링클러헤드를 말한다.
    - text: 유수검지장치란 유수현상을 자동적으로 검지하여 신호 또는 경보를 발하는 장치를 말한다.
    - text: 가지배관이란 헤드가 설치되어 있는 배관을 말한다.
    - text: 체절운전이란 펌프의 성능시험을 목적으로 펌프 토출측의 개폐밸브를 개방한 상태에서 펌프를 운전하는 것을 말한다.
      correct: true

- year: "2023"
  no: "72"
  type: choice
  question: |
    수도법령상 절수설비와 절수기기의 종류 및 기준에 관한 일부 내용이다. ( )에 들어갈 내용으로 옳은 것은?

    가. 수도꼭지
    1) 공급수압 98 kPa에서 최대토수유량이 1분당 (ㄱ) 리터 이하인 것. 다만, 공중용 화장실에 설치하는 수도꼭지는 1분당 (ㄴ) 리터 이하인 것이어야 한다.
    2) 샤워용은 공급수압 98 kPa에서 해당 수도꼭지에 샤워호스(hose)를 부착한 상태로 측정한 최대토수유량이 1분당 (ㄷ) 리터 이하인 것
  reference: 공동주택시설개론 | 수도법 절수설비
  explanation: "수도꼭지 절수기준: 일반 6L/분, 공중용 화장실 5L/분, 샤워용 7.5L/분 이하"
  options:
    - text: "ㄱ: 5, ㄴ: 5, ㄷ: 8.5"
    - text: "ㄱ: 6, ㄴ: 5, ㄷ: 7.5"
      correct: true
    - text: "ㄱ: 6, ㄴ: 6, ㄷ: 7.5"
    - text: "ㄱ: 6, ㄴ: 6, ㄷ: 8.5"
    - text: "ㄱ: 7, ㄴ: 7, ㄷ: 9.5"

- year: "2023"
  no: "73"
  type: choice
  question: 통기방식에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 배수·통기설비
  explanation: 각개통기관의 수직올림 위치는 동수구배선(수면선)보다 위에 위치시켜야 통기가 원활하게 된다.
  options:
    - text: 외부에 개방되는 통기관의 말단은 인접건물의 문, 개폐 창문과 인접하지 않아야 한다.
    - text: 결합통기관은 배수수직관과 통기수직관을 연결하는 통기관이다.
    - text: 각개통기관의 수직올림위치는 동수구배선보다 아래에 위치시켜 흐름이 원활하도록 하여야 한다.
      correct: true
    - text: 통기수직관은 빗물수직관과 연결해서는 안된다.
    - text: 각개통기방식은 기구의 넘침면보다 15cm 정도 위에서 통기수평지관과 접속시킨다.

- year: "2023"
  no: "74"
  type: choice
  question: 지능형 홈네트워크 설비 설치 및 기술기준으로 옳은 것은?
  reference: 공동주택시설개론 | 지능형 홈네트워크
  explanation: 단지네트워크장비는 집중구내통신실 또는 통신배관실에 설치하여야 한다.
  options:
    - text: 무인택배함의 설치수량은 소형주택의 경우 세대수의 약 15~20% 정도 설치할 것을 권장한다.
    - text: 단지네트워크장비는 집중구내통신실 또는 통신배관실에 설치하여야 한다.
      correct: true
    - text: 홈네트워크 사용기기의 예비부품은 내구연한을 고려하고, 3% 이상 5년간 확보할 것을 권장한다.
    - text: 전자출입시스템의 접지단자는 프레임 외부에 설치하여야 한다.
    - text: 차수관 또는 차수막을 설치하지 아니한 경우, 통신배관실은 외부의 청소 등에 의한 먼지, 물 등이 들어오지 않도록 30mm 이상의 문턱을 설치하여야 한다.

- year: "2023"
  no: "75"
  type: choice
  question: |
    지능형 홈네트워크 설비 설치 및 기술기준에서 정하고 있는 홈네트워크 사용기기에 해당하는 것을 모두 고른 것은?

    가. 무인택배시스템
    나. 홈게이트웨이
    다. 차량출입시스템
    라. 감지기
    마. 세대단말기
    바. 원격검침시스템
  reference: 공동주택시설개론 | 지능형 홈네트워크
  explanation: 홈네트워크 사용기기에는 무인택배시스템(가), 차량출입시스템(다), 감지기(라), 원격검침시스템(바) 등이 포함된다. 홈게이트웨이(나)와 세대단말기(마)는 홈네트워크 장비에 해당한다.
  options:
    - text: 가, 나, 라
    - text: 가, 나, 마
    - text: 가, 다, 라, 바
      correct: true
    - text: 나, 다, 마, 바
    - text: 다, 라, 마, 바

- year: "2023"
  no: "76"
  type: choice
  question: 배관 내 유체의 역류를 방지하기 위하여 설치하는 배관부속은?
  reference: 공동주택시설개론 | 배관설비
  explanation: 체크 밸브(역지 밸브)는 유체의 역류를 방지하는 배관부속이다.
  options:
    - text: 체크 밸브
      correct: true
    - text: 게이트 밸브
    - text: 스트레이너
    - text: 글로브 밸브
    - text: 감압 밸브

- year: "2023"
  no: "77"
  type: choice
  question: 수변전 설비에 관한 내용으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 전기설비
  explanation: 부하율이 클수록 전기설비가 효율적으로 사용되고 있음을 나타낸다. 부하율이 작으면 설비의 여유가 많아 비효율적이다.
  options:
    - text: 공동주택 단위세대 전용면적이 60m²이하인 경우, 단위세대 전기 부하용량은 3.0kW로 한다.
    - text: 부하율이 작을수록 전기설비가 효율적으로 사용되고 있음을 나타낸다.
      correct: true
    - text: 역률개선용 콘덴서라 함은 역률을 개선하기 위하여 변압기 또는 전동기 등에 병렬로 설치하는 커패시터를 말한다.
    - text: 수용률이라 함은 부하설비 용량 합계에 대한 최대 수용전력의 백분율을 말한다.
    - text: 부등률은 합성 최대수요전력을 구하는 계수로서 부하종별 최대수요전력이 생기는 시간차에 의한 값이다.

- year: "2023"
  no: "78"
  type: choice
  question: 엘리베이터의 안전장치 중 카 부문에 설치되는 것은?
  reference: 공동주택시설개론 | 승강기설비
  explanation: 비상정지 장치(안전장치)는 카가 과속될 때 작동하여 카를 정지시키는 장치로 카 부분에 설치된다.
  options:
    - text: 전자제동 장치
    - text: 리밋 스위치
    - text: 조속기
    - text: 비상정지 장치
      correct: true
    - text: 종점정지 스위치

- year: "2023"
  no: "79"
  type: choice
  question: |
    바닥면적 100m², 천장고 2.7m인 공동주택 관리사무소의 평균조도를 480 룩스(lx)로 설계하고자 한다. 이 때 조명률을 0.5에서 0.6으로 개선할 경우 줄일 수 있는 조명기구의 개수는? (단, 조명기구의 개당 광속은 4,000 루멘(lm), 보수율은 0.8로 한다.)
  reference: 공동주택시설개론 | 조명설비
  explanation: |
    N = (E × A) / (F × η × M)
    η=0.5: N1 = (480×100) / (4,000×0.5×0.8) = 30개
    η=0.6: N2 = (480×100) / (4,000×0.6×0.8) = 25개
    줄일 수 있는 수 = 30 - 25 = 5개
  options:
    - text: 3개
    - text: 5개
      correct: true
    - text: 7개
    - text: 8개
    - text: 10개

- year: "2023"
  no: "80"
  type: choice
  question: 전기 배선 기호 중 지중매설 배선을 나타낸 것은?
  reference: 공동주택시설개론 | 전기설비 배선기호
  explanation: 지중매설 배선은 1점쇄선(-·-·-)으로 표시한다.
  options:
    - text: 실선 (———————)
    - text: 점선 (···············)
    - text: 파선 (- - - - -)
    - text: 1점쇄선 (-·-·-·-)
      correct: true
    - text: 2점쇄선 (-··-··-)
`,ty=`- year: "2023"
  no: "1"
  type: choice
  question: 관습법과 사실인 관습에 관한 설명으로 옳은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙
  options:
    - text: 불권은 관습법에 의하여 창설될 수 없다.
    - text: 사실인 관습은 법령에 저촉되지 않는 한 법칙으로서의 효력을 갖는다.
    - text: 사실인 관습은 당사자의 주장·증명이 없더라도 법원이 직권으로 확정하여야 한다.
    - text: 관습법이 사회질서의 변화로 인하여 적용 시점의 전체 법질서에 반하게 되면 법적 규범으로서의 효력이 부정된다.
      correct: true
    - text: 사실인 관습은 사회생활규범이 사회의 법적 확신에 의하여 법적 규범으로 승인된 것을 말한다.

- year: "2023"
  no: "2"
  type: choice
  question: 권리와 의무에 관한 설명으로 옳은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙
  options:
    - text: 매매예약 완결권의 법적 성질은 청구권이다.
    - text: 주된 권리가 시효로 소멸하면 종된 권리도 소멸한다.
      correct: true
    - text: 채권자취소소권은 권리자의 의사표시만으로 그 효과가 발생한다.
    - text: 연기적 항변권의 행사는 상대방의 청구권을 소멸시킨다.
    - text: 임대인의 임대차계약 해지권은 행사상 일신전속권이다.

- year: "2023"
  no: "3"
  type: choice
  question: 권리능력에 관한 설명으로 옳은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙
  options:
    - text: 태아는 법정대리인에 의한 수증행위를 할 수 있다.
    - text: 실종선고가 있더라도 당사자가 생존하는 한 권리능력이 상실되는 것은 아니다.
      correct: true
    - text: 인정사망 후 그에 대한 반증만으로 사망의 추정력이 상실되는 것은 아니다.
    - text: 출생 후 그 사실이 가족관계등록부에 기재되어야 권리능력이 인정된다.
    - text: 2인 이상이 동일한 위난으로 사망한 경우에는 동시에 사망한 것으로 간주된다.

- year: "2023"
  no: "4"
  type: choice
  question: |
    17세인 甲은 법정대리인 乙의 동의 없이 丙으로부터 고가의 자전거를 구입하는
    계약을 체결하였다. 이에 관한 설명으로 옳은 것은?
  reference: 민법 | 총칙
  options:
    - text: 甲이 성년자가 되더라도 丙은 甲에게 계약의 추인 여부에 대한 확답을 촉구할 수 없다.
    - text: 甲은 乙의 동의 없이는 자신이 미성년자임을 이유로 계약을 취소할 수 없다.
    - text: 乙은 甲이 미성년자인 동안에는 계약을 추인할 수 없다.
    - text: 丙이 계약체결 당시 甲이 미성년자임을 알았다면, 丙은 乙에게 추인 여부의 확답을 촉구할 수 없다.
    - text: 丙이 계약체결 당시 甲이 미성년자임을 몰랐다면, 丙은 추인이 있기 전에 甲에게 철회의 의사표시를 할 수 있다.
      correct: true

- year: "2023"
  no: "5"
  type: choice
  question: 재한능력자에 관한 설명으로 옳은 것은?
  reference: 민법 | 총칙
  options:
    - text: 특정후견의 심판이 있으면 피특정후견인의 행위능력이 제한된다.
    - text: 피성년후견인이 법정대리인의 동의서를 위조하여 주택 매매계약을 체결한 경우, 성년후견인은 이를 취소할 수 있다.
      correct: true
    - text: 가정법원은 피한정후견인에 대하여 한정후견의 종료 심판 없이 성년후견개시의 심판을 할 수 있다.
    - text: 의사능력이 없는 자는 성년후견개시의 심판 없이도 피성년후견인이 된다.
    - text: 피한정후견인이 동의를 요하는 법률행위를 동의 없이 하였더라도 그 후 한정후견심판이 종료되었다면 그 법률행위는 취소할 수 없다.

- year: "2023"
  no: "6"
  type: choice
  question: 부재자의 재산관리에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙
  options:
    - text: 법원은 그가 선임한 재산관리인에 대하여 부재자의 재산으로 보수를 지급할 수 있다.
    - text: 법원이 선임한 재산관리인은 언제든지 사임할 수 있다.
    - text: 법원이 선임한 재산관리인이 부재자의 사망을 확인하였다면, 그 선임결정이 취소되지 않아도 재산관리인은 권한을 행사할 수 없다.
      correct: true
    - text: 재산관리인을 둔 부재자의 생사가 분명하지 않은 경우, 법원은 재산관리인의 청구에 의하여 재산관리인을 개임할 수 있다.
    - text: 법원이 선임한 재산관리인이 법원의 허가 없이 부재자 소유의 부동산을 매각한 후 법원의 허가를 얻어 소유권이전등기를 마쳤다면 그 매각행위는 추인된 것으로 본다.

- year: "2023"
  no: "7"
  type: choice
  question: 주물과 종물에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙
  options:
    - text: 부동산은 종물이 될 수 있다.
    - text: 주물을 처분하면서 특약으로 종물을 제외할 수 있다.
    - text: 주물에 저당권이 설정된 경우, 특별한 사정이 없는 한 저당권의 효력은 그 설정 후의 종물에도 미친다.
    - text: 점유에 의하여 주물을 시효취득하면 종물을 점유하지 않아도 그 효력이 종물에 미친다.
      correct: true
    - text: 주유소건물의 소유자가 설치한 주유기는 주유소건물의 종물이다.

- year: "2023"
  no: "8"
  type: choice
  question: 물건에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙
  options:
    - text: 물건의 용법에 의하여 수취하는 산출물은 천연과실이다.
    - text: 다른 물건과 구별되고 특정되어 있는 집합동산에 대하여 양도담보권을 설정할 수 있다.
    - text: 1필의 토지의 일부에 대하여 분필절차 없이도 독립하여 시효로 그 소유권을 취득할 수 있다.
      correct: true
    - text: 미분리 천연과실은 명인방법에 의해 소유권의 객체가 될 수 있다.
    - text: 최소한 기둥과 지붕 그리고 주벽이 이루어지면 사회통념상 독립된 부동산으로서 건물로 인정될 수 있다.

- year: "2023"
  no: "9"
  type: choice
  question: 민법상 법인의 설립에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙
  options:
    - text: 법인은 법률의 규정에 의하지 않으면 성립하지 못한다.
    - text: 사단법인 설립행위는 2인 이상의 설립자가 정관을 작성하여 기명날인하여야 하는 요식행위이다.
    - text: 사단법인의 정관변경은 총사원 3분의 2 이상의 동의가 있으면 주무관청의 허가가 없더라도 그 효력이 생긴다.
      correct: true
    - text: 법인의 설립등기는 특별한 사정이 없는 한 주된 사무소 소재지에서 하여야 한다.
    - text: 사단법인의 사원들이 정관의 규범적인 의미 내용과 다른 해석을 사원총회의 결의라는 방법으로 표명하였다 하더라도 그 결의에 의한 해석은 그 사단법인의 사원을 구속하는 효력이 없다.

- year: "2023"
  no: "10"
  type: choice
  question: |
    甲의 임의대리인 乙은 甲의 승낙을 얻어 복대리인 丙을 선임하였다.
    이에 관한 설명으로 옳은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙
  options:
    - text: 丙은 乙의 대리인이 아니라 甲의 대리인이다.
      correct: true
    - text: 乙의 대리권은 丙의 선임으로 소멸한다.
    - text: 丙의 대리권은 특별한 사정이 없는 한 乙이 사망하더라도 소멸하지 않는다.
    - text: 丙은 甲의 지명이나 승낙 기타 부득이한 사유가 없더라도 복대리인을 선임할 수 있다.
    - text: 만약 甲의 지명에 따라 丙을 선임한 경우, 乙은 甲에게 그 부적임을 알고 통지나 해임을 하지 않더라도 책임이 없다.

- year: "2023"
  no: "11"
  type: choice
  question: 법인 아닌 사단에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙
  options:
    - text: 법인 아닌 사단이 타인 간의 금전채무를 보증하는 행위는 총유물의 관리·처분행위에 해당한다.
      correct: true
    - text: 고유한 의미의 종중의 경우에는 종중원이 종중을 임의로 탈퇴할 수 없다.
    - text: 법인 아닌 사단의 사원이 집합체로서 물건을 소유할 때에는 총유로 한다.
    - text: 구성원 개인은 특별한 사정이 없는 한 총유재산의 보존을 위한 소를 단독으로 제기할 수 없다.
    - text: 이사의 대표권 제한에 관한 민법 제60조는 법인 아닌 사단에 유추적용될 수 없다.

- year: "2023"
  no: "12"
  type: choice
  question: 민법상 법인의 해산 및 청산에 관한 설명으로 옳은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙
  options:
    - text: 재단법인의 목적 달성은 해산사유가 될 수 없다.
    - text: 청산절차에 관한 규정에 반하는 잔여재산의 처분행위는 특별한 사정이 없는 한 무효이다.
      correct: true
    - text: 청산 중인 법인은 변제기에 이르지 않은 채권에 대하여 변제할 수 없다.
    - text: 재단법인의 해산사유는 정관의 필요적 기재사항이다.
    - text: 법인의 청산사무가 종결되지 않았더라도 법인에 대한 청산종결등기가 마쳐지면 법인은 소멸한다.

- year: "2023"
  no: "13"
  type: choice
  question: |
    권리의 원시취득에 해당하는 것을 모두 고른 것은? (다툼이 있으면 판례에 따름)

    ㄱ. 유실물을 습득하여 적법하게 소유권을 취득한 경우
    ㄴ. 금원을 대여하면서 채무자 소유의 건물에 저당권을 설정 받은 경우
    ㄷ. 점유취득시효가 완성되어 점유자 명의로 소유권이전등기가 마쳐진 경우
  reference: 민법 | 물권법
  options:
    - text: ㄱ
    - text: ㄴ
    - text: ㄱ, ㄴ
    - text: ㄱ, ㄷ
      correct: true
    - text: ㄴ, ㄷ

- year: "2023"
  no: "14"
  type: choice
  question: 사회질서에 반하는 법률행위에 해당하지 않는 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙
  options:
    - text: 형사사건에서 변호사가 성공보수금을 약정한 경우
    - text: 변호사 아닌 자가 승소를 조건으로 소송의뢰인으로부터 소송물 일부를 양도받기로 약정한 경우
    - text: 당초부터 오로지 보험사고를 가장하여 보험금을 취득할 목적으로 생명보험계약을 체결한 경우
    - text: 증인이 사실을 증인하는 조건으로 그 소송의 일방 당사자로부터 통상적으로 용인될 수 있는 수준을 넘어서는 대가를 지급받기로 약정한 경우
    - text: 양도소득세의 일부를 회피할 목적으로 계약서에 실제로 거래한 가액보다 낮은 금액을 대금으로 기재하여 매매계약을 체결한 경우
      correct: true

- year: "2023"
  no: "15"
  type: choice
  question: 불공정한 법률행위(민법 제104조)에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙
  options:
    - text: 무상계약에는 제104조가 적용되지 않는다.
    - text: 대가관계를 상정할 수 있는 한 단독행위의 경우에도 제104조가 적용될 수 있다.
    - text: 경매절차에서 경매부동산의 매각대금이 시가에 비해 현저히 저렴한 경우에는 제104조가 적용될 수 있다.
      correct: true
    - text: 불공정한 법률행위에서 궁박, 경솔, 무경험은 법률행위 당시를 기준으로 판단하여야 한다.
    - text: 불공정한 법률행위는 추인에 의해서도 유효로 될 수 없다.

- year: "2023"
  no: "16"
  type: choice
  question: 통정허위표시에 기초하여 새로운 법률상 이해관계를 맺은 '제3자'에 해당하지 않는 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙
  options:
    - text: 채권의 가장양수인으로부터 추심을 위하여 채권을 양수한 자
      correct: true
    - text: 가장의 근저당설정계약이 유효하다고 믿고 그 피담보채권을 가압류한 자
    - text: 허위표시인 전세권설정계약에 기하여 등기까지 마친 전세권에 관하여 저당권을 취득한 자
    - text: 가장매매의 매수인으로부터 매매예약에 기하여 소유권이전청구권 보전을 위한 가등기권을 취득한 자
    - text: 임대차보증금 반환채권을 가장 양수한 자의 채권자가 그 채권에 대하여 압류 및 추심명령을 받은 경우, 그 채권자

- year: "2023"
  no: "17"
  type: choice
  question: 착오에 의한 의사표시에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙
  options:
    - text: 매도인이 매매계약을 적법하게 해제한 경우, 매수인은 착오를 이유로 그 계약을 취소할 수 없다.
      correct: true
    - text: 착오로 인하여 표의자가 경제적인 불이익을 입은 것이 아니라면 이를 법률행위 내용의 중요부분의 착오라고 할 수 없다.
    - text: 상대방이 표의자의 착오를 알면서 이를 이용한 경우, 표의자는 자신에게 중대한 과실이 있더라도 그 의사표시를 취소할 수 있다.
    - text: 출연재산이 재단법인의 기본재산인지 여부는 착오에 의한 출연행위의 취소에 영향을 주지 않는다.
    - text: 표의자에게 중대한 과실이 있는지 여부에 관한 증명책임은 그 의사표시를 취소하지 않으려는 상대방에게 있다.

- year: "2023"
  no: "18"
  type: choice
  question: 사기·강박에 의한 의사표시에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙
  options:
    - text: 매매계약의 일방 당사자가 목적물의 시가를 묵비하여 상대방에게 고지하지 않은 것은 특별한 사정이 없는 한 기망행위에 해당하지 않는다.
    - text: 상대방의 피용자는 제3자에 의한 사기에 관한 민법 제110조제2항에서 정한 제3자에 해당하지 않는다.
      correct: true
    - text: 제3자의 사기행위로 체결한 계약에서 그 사기행위 자체가 불법행위를 구성하는 경우, 피해자가 제3자에게 불법행위로 인한 손해배상을 청구하기 위하여 그 계약을 취소할 필요는 없다.
    - text: 타인의 기망행위에 의해 동기의 착오가 발생한 경우에는 사기와 착오의 경합이 인정될 수 있다.
    - text: 강박에 의한 의사표시가 취소된 동시에 불법행위의 성립요건을 갖춘 경우, 그 취소로 인한 부당이득반환청구권과 불법행위로 인한 손해배상청구권은 경합하여 병존한다.

- year: "2023"
  no: "19"
  type: choice
  question: 의사표시의 효력발생에 관한 설명으로 옳은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙
  options:
    - text: 격지자 간의 계약은 승낙의 통지가 도달한 때 성립한다.
    - text: 사원총회의 소집은 특별한 사정이 없는 한 1주간 전에 그 통지가 도달하여야 한다.
    - text: 표의자가 의사표시를 발신한 후 사망하더라도 그 의사표시의 효력에는 영향을 미치지 아니한다.
      correct: true
    - text: 의사표시를 보통우편으로 발송한 경우, 그 우편이 반송되지 않는 한 의사표시는 도달된 것으로 추정된다.
    - text: 의사표시가 상대방에게 도달한 후에도 상대방이 이를 알기 전이라면 특별한 사정이 없는 한 그 의사표시를 철회할 수 있다.

- year: "2023"
  no: "20"
  type: choice
  question: 표현대리에 관한 설명으로 옳은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙
  options:
    - text: 사회통념상 대리권을 추단할 수 있는 직함이나 명칭 등의 사용을 승낙한 경우라도 특별한 사정이 없는 한 대리권 수여의 표시가 있는 것으로 볼 수는 없다.
    - text: 복대리인의 권한은 권한을 넘은 표현대리의 기본대리권이 될 수 없다.
    - text: 대리행위가 강행법규에 반하여 무효인 경우에도 표현대리가 성립할 수 있다.
    - text: 유권대리에 관한 주장에는 표현대리의 주장이 포함되어 있다고 볼 수 있다.
    - text: 표현대리가 성립하는 경우에는 상대방에게 과실이 있더라도 과실상계의 법리를 유추적용하여 본인의 책임을 경감할 수 없다.
      correct: true

- year: "2023"
  no: "21"
  type: choice
  question: |
    甲의 무권대리인 乙이 甲을 대리하여 丙과 매매계약을 체결하였고, 그 당시 丙은
    제한능력자가 아닌 乙이 무권대리인임을 과실 없이 알지 못하였다. 이에 관한 설명
    으로 옳지 않은 것은? (표현대리는 성립하지 않으며, 다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙
  options:
    - text: 乙과 丙 사이에 체결된 매매계약은 甲이 추인하지 않는 한 甲에 대하여 효력이 없다.
    - text: 甲이 乙에게 추인의 의사표시를 하였으나 丙이 그 사실을 알지 못한 경우, 丙은 매매계약을 철회할 수 있다.
    - text: 甲을 단독 상속한 乙이 丙에게 추인거절권을 행사하는 것은 신의칙에 반하여 허용될 수 없다.
    - text: 乙의 무권대리행위가 제3자의 위법행위로 야기된 경우, 乙은 과실이 없으므로 丙에게 무권대리행위로 인한 책임을 지지 않는다.
      correct: true
    - text: 丙이 乙에게 가지는 계약의 이행 또는 손해배상청구권의 소멸시효는 丙이 이를 선택할 수 있는 때부터 진행한다.

- year: "2023"
  no: "22"
  type: choice
  question: 법률행위의 무효와 취소에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙
  options:
    - text: 취소할 수 있는 법률행위를 취소한 경우, 무효행위 추인의 요건을 갖추면 이를 다시 추인할 수 있다.
    - text: 토지거래허가구역 내의 토지에 대한 매매계약이 처음부터 허가를 배제하는 내용의 계약일 경우, 그 계약은 확정적 무효이다.
    - text: 집합채권의 양도가 양도금지특약을 위반하여 무효인 경우, 채무자는 일부 개별 채권을 특정하여 추인할 수 없다.
      correct: true
    - text: 무권리자의 처분행위에 대한 권리자의 추인의 의사표시는 무권리자나 그 상대방 어느 쪽에 하여도 무방하다.
    - text: 취소할 수 있는 법률행위의 추인은 추인권자가 그 행위가 취소할 수 있는 것임을 알고 하여야 한다.

- year: "2023"
  no: "23"
  type: choice
  question: 법률행위의 부관에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙
  options:
    - text: 조건은 의사표시의 일반원칙에 따라 조건의사와 그 표시가 필요하다.
    - text: 법률행위가 정지조건부 법률행위에 해당한다는 사실은 그 법률효과의 발생을 다루려는 자에게 증명책임이 있다.
    - text: 당사자 사이에 기한이익 상실의 특약이 있는 경우, 특별한 사정이 없는 한 이는 형성권적 기한이익의 상실의 특약으로 추정된다.
    - text: 보증채무에서 주채무자의 기한이익의 포기는 보증인에게 효력이 미치지 아니한다.
    - text: 조건의 성취로 인하여 불이익을 받을 당사자가 신의칙에 반하여 조건의 성취를 방해한 경우, 그러한 행위가 있었던 시점에 조건은 성취된 것으로 의제된다.
      correct: true

- year: "2023"
  no: "24"
  type: choice
  question: |
    소멸시효에 관한 설명으로 옳은 것을 모두 고른 것은? (다툼이 있으면 판례에 따름)

    ㄱ. 소유권에 기한 물권적 청구권은 소멸시효에 걸리지 않는다.
    ㄴ. 하자담보책임에 기한 토지 매수인의 손해배상청구권은 제척기간에 걸리므로
       소멸시효의 적용이 배제된다.
    ㄷ. 사실상 권리의 존재나 권리행사 가능성을 알지 못하였다는 사유는 특별한 사정이
       없는 한 소멸시효의 진행을 방해하지 않는다.
  reference: 민법 | 총칙
  options:
    - text: ㄴ
    - text: ㄱ, ㄴ
    - text: ㄱ, ㄷ
      correct: true
    - text: ㄴ, ㄷ
    - text: ㄱ, ㄴ, ㄷ

- year: "2023"
  no: "25"
  type: choice
  question: 물권변동에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 물권법
  options:
    - text: 별도의 공시방법을 갖추면 토지 위에 식재된 입목을 그 토지와 독립하여 거래의 객체로 할 수 있다.
    - text: 지역권은 20년간 행사하지 않으면 시효로 소멸한다.
    - text: 취득시효에 의한 소유권취득의 효력은 점유를 개시한 때로 소급한다.
    - text: 부동산 공유자가 자기 지분을 포기한 경우, 그 지분은 이전등기 없이도 다른 공유자에게 각 지분의 비율로 귀속된다.
      correct: true
    - text: 공유물분할의 조정절차에서 협의에 의하여 조정조서가 작성되더라도 그 즉시 공유관계가 소멸하지는 않는다.

- year: "2023"
  no: "26"
  type: choice
  question: 등기에 관한 설명으로 옳은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 물권법
  options:
    - text: 등기는 물권의 효력발생요건이자 효력존속요건에 해당한다.
    - text: 동일인 명의로 소유권보존등기가 중복으로 된 경우에는 특별한 사정이 없는 한 후행 등기가 무효이다.
      correct: true
    - text: 매도인이 매수인에게 소유권이전등기를 마친 후 매매계약의 합의해제에 따른 매도인의 등기말소청구권의 법적 성질은 채권적 청구권이다.
    - text: 소유자의 대리인으로부터 토지를 적법하게 매수하였더라도 소유권이전등기가 위조된 서류에 의하여 마쳐졌다면 그 등기는 무효이다.
    - text: 무효등기의 유용에 관한 합의는 반드시 명시적으로 이루어져야 한다.

- year: "2023"
  no: "27"
  type: choice
  question: 점유에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 물권법
  options:
    - text: 건물에 대하여 유치권을 행사하는 자는 건물의 부지를 점유하는 자에 해당하지 않는다.
    - text: 미등기건물을 양수하여 사실상의 처분권을 가진 자는 토지소유자에 대하여 건물부지의 점유·사용에 따른 부당이득반환의무를 진다.
    - text: 간접점유가 인정되기 위해서는 직접점유자와 간접점유자 사이에 점유매개관계가 존재하여야 한다.
    - text: 계약명의신탁약정에 따라 명의수탁자 명의로 등기된 부동산을 명의신탁자가 점유하는 경우, 특별한 사정이 없는 한 명의신탁자의 점유는 타주점유에 해당한다.
    - text: 선의의 타주점유자는 자신에게 책임있는 사유로 점유물이 멸실되더라도 현존이익의 범위에서만 손해배상책임을 진다.
      correct: true

- year: "2023"
  no: "28"
  type: choice
  question: 부동산점유취득시효에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 물권법
  options:
    - text: 부동산에 대한 압류 또는 가압류는 취득시효의 중단사유에 해당하지 않는다.
    - text: 취득시효기간 중 계속해서 등기명의자가 동일한 경우, 점유개시 후 임의의 시점을 시효기간의 기산점으로 삼을 수 있다.
    - text: 시효완성자는 시효완성 당시의 진정한 소유자에 대하여 채권적 등기청구권을 가진다.
    - text: 시효완성 후 그에 따른 소유권이전등기 전에 소유자가 부동산을 처분하면 시효완성자에 대하여 채무불이행책임을 진다.
      correct: true
    - text: 시효완성자가 소유자에게 등기이전을 청구하더라도 특별한 사정이 없는 한, 부동산의 점유로 인한 부당이득반환의무를 지지 않는다.

- year: "2023"
  no: "29"
  type: choice
  question: 공유에 관한 설명으로 옳은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 물권법
  options:
    - text: 공유자 1인이 무단으로 공유물을 임대하고 보증금을 수령한 경우, 다른 공유자에게 지분비율에 상응하는 보증금액을 부당이득으로 반환하여야 한다.
    - text: 공유자들이 공유물의 무단점유자에게 가지는 차임 상당의 부당이득반환채권은 특별한 사정이 없는 한 불가분채권에 해당한다.
    - text: 공유물의 소수지분권자가 다른 공유자와 협의 없이 공유물의 일부를 독점적으로 사용하는 경우, 다른 소수지분권자는 공유물에 대한 보존행위로서 공유물의 인도를 청구할 수 있다.
    - text: 구분소유적 공유관계의 성립을 주장하는 자는 구분소유 약정의 대상이 되는 해당 토지의 위치를 증명하면 족하고, 그 면적까지 증명할 필요는 없다.
    - text: 공유물분할청구의 소가 제기된 경우, 법원은 청구권자가 요구한 분할방법에 구애받지 않고 공유자의 지분 비율에 따라 합리적으로 분할하면 된다.
      correct: true

- year: "2023"
  no: "30"
  type: choice
  question: 지상권에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 물권법
  options:
    - text: 지상권의 설정은 처분행위이므로 토지소유자가 아니어서 처분권한이 없는 자는 지상권 설정계약을 체결할 수 없다.
      correct: true
    - text: 분묘기지권을 시효로 취득한 자는 토지소유자가 지료를 청구한 날로부터 지료지급의무가 있다.
    - text: 토지와 건물을 함께 매도하였으나 토지에 대해서만 소유권이전등기가 이루어진 경우, 매도인인 건물소유자를 위한 관습법상의 법정지상권은 인정되지 않는다.
    - text: 동일한 소유에 속하는 토지와 건물이 매매를 이유로 그 소유자를 달리하게 된 경우, 건물의 소유를 위하여 토지에 임대차계약을 체결하였다면 관습법상의 법정지상권은 인정되지 않는다.
    - text: 나대지(裸垈地)에 저당권을 설정하면서 그 대지의 담보가치를 유지하기 위해 무상의 지상권이 설정된 경우, 피담보채권이 시효로 소멸하면 지상권도 소멸한다.

- year: "2023"
  no: "31"
  type: choice
  question: 민사유치권에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 물권법
  options:
    - text: 유치권은 약정담보물권이므로 당사자의 약정으로 그 성립을 배제할 수 있다.
      correct: true
    - text: 유치권의 불가분성은 그 목적물이 분할가능하거나 수개의 물건인 경우에도 적용된다.
    - text: 유치물의 소유자는 채무자가 아니더라도 상당한 담보를 제공하고 유치권의 소멸을 청구할 수 있다.
    - text: 신축건물의 소유권이 수급인에게 인정되는 경우, 그 공사대금의 지급을 담보하기 위한 유치권은 성립하지 않는다.
    - text: 부동산 매도인은 매수인의 매매대금 지급을 담보하기 위하여 매매목적물에 대해 유치권을 행사할 수 없다.

- year: "2023"
  no: "32"
  type: choice
  question: 저당권의 객체가 될 수 없는 것은?
  reference: 민법 | 물권법
  options:
    - text: 광업권
    - text: 지상권
    - text: 지역권
      correct: true
    - text: 전세권
    - text: 등기된 입목

- year: "2023"
  no: "33"
  type: choice
  question: 저당권에 관한 설명으로 옳은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 물권법
  options:
    - text: 근저당권을 설정한 이후 피담보채권이 확정되기 전에 근저당설정자와 근저당권자의 합의로 채무자를 추가할 경우에는 특별한 사정이 없는 한, 이해관계인의 승낙을 받아야 한다.
    - text: 저당권으로 담보된 채권에 질권을 설정하였다면 특별한 사정이 없는 한, 저당권은 질권의 목적이 될 수 없다.
    - text: 무담보채권에 질권이 설정된 이후 그 채권을 담보하기 위하여 저당권이 설정되었다면 특별한 사정이 없는 한, 저당권은 질권의 목적이 될 수 없다.
    - text: 저당부동산의 제3취득자는 저당권설정자의 의사에 반하여 피담보채무를 변제하고 저당권의 소멸을 청구할 수는 없다.
    - text: 저당권설정자로부터 저당토지에 대해 용익권을 설정받은 자가 그 지상에 건물을 신축한 후 저당권설정자가 그 건물의 소유권을 취득한 경우, 저당권자는 토지와 건물에 대해 일괄경매를 청구할 수 있다.
      correct: true

- year: "2023"
  no: "34"
  type: choice
  question: |
    甲이 乙에 대한 매매대금채권을 丙에게 양도하였다. 이에 관한 설명으로 옳지 않은
    것을 모두 고른 것은? (다툼이 있으면 판례에 따름)

    ㄱ. 채권양도의 통지는 양도인이 해야 하므로 丙이 甲의 대리인으로서 채권양도의
       통지에 관한 위임을 받았더라도 丙에 의한 양도통지는 효력이 없다.
    ㄴ. 甲이 乙과의 양도금지특약에 반하여 매매대금채권을 양도하였는데, 丙이 그
       특약을 경과실로 알지 못하였다면 丙은 乙을 상대로 그 양수금의 지급을 청구할 수 있다.
    ㄷ. 乙이 채권양도에 관하여 이의를 보류하지 않고 승낙하였으나 그 전에 甲의
       매매대금채권과 상계적상에 있는 채권을 가지고 있었다면, 이러한 사정을 알고
       있었던 丙의 양수금 지급청구에 대해서 乙은 상계로 대항할 수 있다.
  reference: 민법 | 채권법
  options:
    - text: ㄱ
      correct: true
    - text: ㄷ
    - text: ㄱ, ㄴ
    - text: ㄴ, ㄷ
    - text: ㄱ, ㄴ, ㄷ

- year: "2023"
  no: "35"
  type: choice
  question: 보증채무에 관한 설명으로 옳은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 채권법
  options:
    - text: 장래의 채무에 대한 보증계약은 효력이 없다.
    - text: 주채무자에 대한 시효의 중단은 보증인에 대하여 그 효력이 없다.
    - text: 보증인은 그 보증채무에 관한 위약금 기타 손해배상액을 예정할 수 없다.
    - text: 보증인의 보증의사를 표시하기 위한 '기명날인'은 보증인이 직접 하여야 하고 타인이 이를 대행하는 방법으로 할 수 없다.
    - text: 채무자의 부탁으로 보증인이 된 자의 구상권은 면책된 날 이후의 법정이자 및 피할 수 없는 비용 기타 손해배상을 포함한다.
      correct: true

- year: "2023"
  no: "36"
  type: choice
  question: 계약의 해제와 해지에 관한 설명으로 옳은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 채권법
  options:
    - text: 해지의 의사표시는 도달되더라도 철회할 수 있으나 해제의 의사표시는 철회할 수 없다.
    - text: 채무불이행을 원인으로 계약을 해제하면 그와 별도로 손해배상을 청구하지 못한다.
    - text: 당사자의 일방이 2인인 경우, 특별한 사정이 없는 한 그 중 1인의 해제권이 소멸하더라도 다른 당사자의 해제권은 소멸하지 않는다.
    - text: 당사자 사이에 별도의 약정이 없는 한 합의해지로 인하여 반환할 금전에는 그 받은 날로부터의 이자를 더하여 지급할 의무가 없다.
      correct: true
    - text: 소유권이전등기의무의 이행불능을 이유로 매매계약을 해제하기 위해서는 그와 동시이행관계에 있는 잔대금지급의무의 이행제공이 필요하다.

- year: "2023"
  no: "37"
  type: choice
  question: |
    매도인의 담보책임에 관한 설명으로 옳은 것을 모두 고른 것은? (다툼이 있으면
    판례에 따름)

    ㄱ. 변제기에 이르지 않은 채권의 매도인이 채무자의 자력을 담보한 경우, 변제기의
       자력을 담보한 것으로 추정한다.
    ㄴ. 매매의 목적 부동산에 설정된 저당권 행사로 매수인이 그 소유권을 취득할 수
       없는 경우, 저당권 설정 사실에 관하여 악의의 매수인은 그 입은 손해의 배상을
       청구할 수 없다.
    ㄷ. 매매의 목적이 된 권리가 타인에게 속하여 매도인이 그 권리를 취득한 후
       매수인에게 이전할 수 없는 때에는 매수인이 계약 당시 그 권리가 매도인에게
       속하지 아니함을 알았더라도 손해배상을 청구할 수 있다.
  reference: 민법 | 채권법
  options:
    - text: ㄱ
      correct: true
    - text: ㄴ
    - text: ㄷ
    - text: ㄱ, ㄴ
    - text: ㄴ, ㄷ

- year: "2023"
  no: "38"
  type: choice
  question: 도급계약에 관한 설명으로 옳지 않은 것은?
  reference: 민법 | 채권법
  options:
    - text: 목적물의 인도를 요하지 않는 경우, 보수(報酬)는 수급인이 일을 완성한 후 지체없이 지급하여야 한다.
    - text: 하자보수에 관한 담보책임이 없음을 약정한 경우에는 수급인이 하자에 관하여 알고서 고지하지 아니한 사실에 대하여 담보책임이 없다.
      correct: true
    - text: 수급인이 일을 완성하기 전에는 도급인은 손해를 배상하고 계약을 해제할 수 있다.
    - text: 완성된 목적물의 하자가 중요하지 않은 경우, 그 보수(補修)에 과다한 비용을 요할 때에는 하자의 보수(補修)를 청구할 수 없다.
    - text: 부동산공사의 수급인은 보수(報酬)에 관한 채권을 담보하기 위하여 그 부동산을 목적으로 한 저당권설정청구권을 갖는다.

- year: "2023"
  no: "39"
  type: choice
  question: 부당이득에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 채권법
  options:
    - text: 채무자가 채무 없음을 알고 변제한 때에는 원칙적으로 그 반환을 청구하지 못한다.
    - text: 채무자가 변제기에 있지 아니한 채무를 변제한 때에는 특별한 사정이 없는 한 그 반환을 청구하지 못한다.
    - text: 악의의 수익자는 그 받은 이익에 이자를 붙여 반환하고 손해가 있으면 이를 배상하여야 한다.
    - text: 수익자가 이익을 받은 후 법률상 원인 없음을 안 때에는 이익을 받은 때부터 악의의 수익자로서 이익반환의 책임이 있다.
      correct: true
    - text: 불법의 원인으로 인하여 재산을 급여하거나 노무를 제공한 경우, 특별한 사정이 없는 한 그 이익의 반환을 청구하지 못한다.

- year: "2023"
  no: "40"
  type: choice
  question: |
    甲의 고의와 乙의 과실이 경합한 공동불법행위로 丙에게 1억 원의 손해가 발생하였
    는데, 甲과 乙에 대한 丙의 과실이 각각 10%와 50%가 인정되었고 甲이 丙의 부주의를
    이용한 사실이 밝혀졌다. 그 후 甲이 丙에게 3,000만 원을 변제하였다. 이에 관한
    설명으로 옳지 않은 것을 모두 고른 것은? (이자나 지연배상금은 고려하지 않고, 다툼이
    있으면 판례에 따름)

    ㄱ. 甲의 손해배상액을 산정할 때 丙의 과실을 참작하여야 한다.
    ㄴ. 乙의 손해배상액을 산정할 때 丙의 과실을 참작하여야 한다.
    ㄷ. 甲의 丙에 대한 잔존 손해배상채무는 7,000만 원이다.
    ㄹ. 乙의 丙에 대한 잔존 손해배상채무는 2,000만 원이다.
  reference: 민법 | 채권법
  options:
    - text: ㄱ
    - text: ㄱ, ㄷ
    - text: ㄱ, ㄹ
      correct: true
    - text: ㄴ, ㄷ
    - text: ㄴ, ㄹ
`,ly=`# ─── 주택관리관계법규 (객관식) ──────────────────────────────────────

- year: "2023"
  no: "1"
  type: choice
  question: 주택법령상 주택건설공사에 대한 감리자에 관한 설명으로 옳지 않은 것은?
  reference: 주택관리관계법규(객관식) - 주택법
  options:
    - text: 감리자는 그의 업무를 수행하면서 위반 사항을 발견하였을 때에는 지체 없이 시공자 및 사업주체에게 위반 사항을 시정할 것을 통지하고, 14일 이내에 사업계획승인권자에게 그 내용을 보고하여야 한다.
      correct: true
    - text: 사업주체는 감리자와 「주택법」 제43조제3항에 따른 계약을 체결한 경우 사업계획승인권자에게 계약 내용을 통보하여야 하며, 이 경우 통보를 받은 사업계획승인권자는 즉시 사업주체 및 감리자에게 공사감리비 예치 및 지급 방식에 관한 내용을 안내하여야 한다.
    - text: 사업계획승인권자는 감리자가 감리업무 수행 중 발견한 위반 사항을 알고도 묵인한 경우 감리자를 교체하고, 그 감리자에 대하여는 1년의 범위에서 감리업무의 지정을 제한할 수 있다.
    - text: 주택건설공사에 대하여 「건설기술 진흥법」 제55조에 따른 품질시험을 하였는지 여부의 확인은 감리자의 업무에 해당한다.
    - text: 예정공정표보다 공사가 지연된 경우 대책의 검토 및 이행 여부의 확인은 감리자의 업무에 해당한다.

- year: "2023"
  no: "2"
  type: choice
  question: 주택법령상 도시형 생활주택 중 소형 주택의 요건으로 규정하고 있지 않은 것은? (단, 도시지역임을 전제로 함)
  reference: 주택관리관계법규(객관식) - 주택법
  options:
    - text: 세대별 주거전용면적은 60제곱미터 이하일 것
    - text: 세대별로 독립된 주거가 가능하도록 욕실 및 부엌을 설치할 것
    - text: 주거전용면적이 30제곱미터 미만인 경우에는 욕실 및 보일러실을 제외한 부분을 하나의 공간으로 구성할 것
    - text: 주거전용면적이 30제곱미터 이상인 경우에는 욕실 및 보일러실을 제외한 부분을 두 개 이하의 침실(각각의 면적이 7제곱미터 미만인 것을 말한다)과 그 밖의 공간으로 구성할 것
      correct: true
    - text: 지하층에는 세대를 설치하지 아니할 것

- year: "2023"
  no: "3"
  type: choice
  question: 주택법령상 주택조합(리모델링주택조합은 제외)의 업무 중 업무대행자에게 대행시킬 수 있는 업무가 아닌 것은?
  reference: 주택관리관계법규(객관식) - 주택법
  options:
    - text: 표준업무대행계약서의 작성·보급업무
      correct: true
    - text: 조합설립을 위한 업무 중 토지 확보
    - text: 설계자 및 시공자 선정에 관한 업무의 지원
    - text: 사업성 검토 및 사업계획서 작성업무
    - text: 조합 임원 선거 관리업무 지원

- year: "2023"
  no: "4"
  type: choice
  question: |
    주택법상 시장·군수·구청장이 조합원 모집 신고를 수리할 수 없는 경우를 모두
    고른 것은?

    ㄱ. 이미 신고된 사업대지와 일부가 중복되는 경우
    ㄴ. 수립 예정인 도시·군계획에 따라 해당 주택건설대지에 조합주택을 건설할
       수 없는 경우
    ㄷ. 조합업무를 대행할 수 있는 자가 아닌 자와 업무대행계약을 체결한 경우
    ㄹ. 신고한 내용이 사실과 다른 경우
  reference: 주택관리관계법규(객관식) - 주택법
  options:
    - text: ㄱ, ㄴ
    - text: ㄴ, ㄹ
    - text: ㄱ, ㄷ, ㄹ
    - text: ㄴ, ㄷ, ㄹ
    - text: ㄱ, ㄴ, ㄷ, ㄹ
      correct: true

- year: "2023"
  no: "5"
  type: choice
  question: 주택법령상 공동주택의 리모델링에 관한 설명으로 옳지 않은 것은?
  reference: 주택관리관계법규(객관식) - 주택법
  options:
    - text: 공동주택의 소유자가 리모델링에 의하여 일부 공용부분(「집합건물의 소유 및 관리에 관한 법률」에 따른 공용부분을 말한다)의 면적을 전유부분의 면적으로 변경한 경우에는 규약으로 달리 정하지 않는 한 그 소유자의 나머지 공용부분의 면적은 변하지 아니하는 것으로 본다.
    - text: 리모델링주택조합이 동을 리모델링하는 경우 리모델링 설계의 개요, 공사비, 조합원의 비용분담 명세가 적혀 있는 결의서에 그 동의 구분소유자 및 의결권의 각 50퍼센트 이상의 동의를 받아야 한다.
      correct: true
    - text: 리모델링주택조합은 법인으로 한다.
    - text: 공동주택의 관리주체가 리모델링을 하려는 경우 공사기간, 공사방법 등이 적혀 있는 동의서에 입주자 전체의 동의를 받아야 한다.
    - text: 수직증축형 리모델링의 설계자는 국토교통부장관이 정하여 고시하는 구조기준에 맞게 구조설계도서를 작성하여야 한다.

- year: "2023"
  no: "6"
  type: choice
  question: 공동주택관리법령상 공동주택의 관리방법에 관한 설명으로 옳지 않은 것은?
  reference: 주택관리관계법규(객관식) - 공동주택관리법
  options:
    - text: 전체 입주자등의 10분의 1 이상이 서면으로 제안하고 전체 입주자등의 과반수가 찬성하면 의무관리대상 공동주택 관리방법을 변경할 수 있다.
    - text: 의무관리대상 공동주택을 입주자들이 자치관리할 것을 정한 경우 자치관리기구의 대표자는 입주자대표회의의 회장이 겸임한다.
      correct: true
    - text: 입주자대표회의는 국토교통부령으로 정하는 바에 따라 500세대 이상의 단위로 나누어 관리하게 할 수 있다.
    - text: 입주자대표회의는 공동주택을 공동관리하는 경우에는 공동관리 단위별로 공동주택관리기구를 구성하여야 한다.
    - text: 입주자등은 의무관리대상 공동주택을 자치관리하거나 주택관리업자에게 위탁하여 관리하여야 한다.

- year: "2023"
  no: "7"
  type: choice
  question: 공동주택관리법령상 하자보수 등에 관한 설명으로 옳지 않은 것은?
  reference: 주택관리관계법규(객관식) - 공동주택관리법
  options:
    - text: 사업주체는 담보책임기간에 공동주택에 하자가 발생한 경우에는 하자 발생으로 인한 손해를 배상할 책임이 있다.
    - text: 하자보수청구 등에 관하여 입주자대표회의를 대행하는 관리주체는 공용부분의 하자에 대해 하자보수의 청구를 할 수 있다.
    - text: 의무관리대상 공동주택의 사업주체는 담보책임기간이 만료되기 30일 전까지 그 만료 예정일을 해당 의무관리대상 공동주택의 입주자대표회의에 서면으로 통보하여야 한다.
    - text: 전유부분에 대한 하자보수가 끝난 때에는 사업주체와 입주자는 담보책임기간이 만료되기 전에 공동으로 담보책임 종료확인서를 작성할 수 있다.
      correct: true
    - text: 공공임대주택의 전유부분에 대한 담보책임기간은 임차인에게 인도한 날부터 기산한다.

- year: "2023"
  no: "8"
  type: choice
  question: 공동주택관리법령상 관리규약에 관한 설명으로 옳지 않은 것은?
  reference: 주택관리관계법규(객관식) - 공동주택관리법
  options:
    - text: 공동주택 분양 후 최초의 관리규약은 사업주체가 제안한 내용을 해당 입주예정자의 과반수가 서면으로 동의하는 방법으로 결정한다.
    - text: 의무관리대상 전환 공동주택의 관리규약 제정안은 의무관리대상 전환 공동주택의 관리인이 제안하고, 그 내용을 전체 입주자등 과반수의 서면동의로 결정한다.
    - text: 관리규약은 입주자등의 지위를 승계한 사람에 대하여도 그 효력이 있다.
    - text: 입주자등이 공동주택에 광고물을 부착하는 행위를 하려는 경우에는 관리주체의 동의를 받아야 한다.
    - text: 입주자대표회의의 회장은 관리규약을 개정한 경우 시장·군수·구청장으로부터 승인을 받아야 한다.
      correct: true

- year: "2023"
  no: "9"
  type: choice
  question: 공동주택관리법령상 시·도지사가 주택관리사등의 자격을 취소하여야 하는 경우가 아닌 것은?
  reference: 주택관리관계법규(객관식) - 공동주택관리법
  options:
    - text: 공동주택의 관리업무와 관련하여 금고 이상의 형을 선고받은 경우
    - text: 의무관리대상 공동주택에 취업한 주택관리사등이 다른 공동주택 및 상가·오피스텔 등 주택 외의 시설에 취업한 경우
    - text: 고의 또는 중대한 과실로 공동주택을 잘못 관리하여 소유자 및 사용자에게 재산상의 손해를 입힌 경우
      correct: true
    - text: 다른 사람에게 자기의 명의를 사용하여 「공동주택관리법」에서 정한 업무를 수행하게 한 경우
    - text: 주택관리사등이 자격정지기간에 공동주택관리업무를 수행한 경우

- year: "2023"
  no: "10"
  type: choice
  question: 공동주택관리법령상 의무관리대상 공동주택의 관리주체의 직무에 관한 설명으로 옳지 않은 것은?
  reference: 주택관리관계법규(객관식) - 공동주택관리법
  options:
    - text: 공용부분에 관한 시설을 교체한 경우에는 그 실적을 시설별로 이력관리하여야 하며, 공동주택관리정보시스템에도 등록하여야 한다.
    - text: 소방시설에 관한 안전관리계획을 수립하여야 한다.
    - text: 안전관리계획에 따라 시설물별로 안전관리자 및 안전관리책임자를 지정하여 이를 시행하여야 한다.
    - text: 회계연도마다 사업실적서 및 결산서를 작성하여 회계연도 종료 후 2개월 이내에 입주자대표회의에 제출하여야 한다.
    - text: 회계감사의 감사인을 선정하여야 한다.
      correct: true

- year: "2023"
  no: "11"
  type: choice
  question: 건축법상 건축물 안전영향평가(이하 "안전영향평가"라 한다)에 관한 설명으로 옳지 않은 것은?
  reference: 주택관리관계법규(객관식) - 건축법
  options:
    - text: 초고층 건축물은 안전영향평가의 대상이다.
    - text: 안전영향평가에서는 건축물의 구조, 지반 및 풍환경(風環境) 등이 건축물의 구조안전과 인접 대지의 안전에 미치는 영향 등을 평가한다.
    - text: 안전영향평가 결과는 지방의회의 동의를 얻어 시·도지사가 확정한다.
      correct: true
    - text: 안전영향평가 대상 건축물의 건축주는 건축허가 신청 시 제출하여야 하는 도서에 안전영향평가 결과를 반영하여야 한다.
    - text: 허가권자는 건축위원회의 심의 결과 및 안전영향평가 내용을 즉시 공개하여야 한다.

- year: "2023"
  no: "12"
  type: choice
  question: 건축법령상 건축물의 건축등을 위한 설계를 건축사가 아니라도 할 수 있는 경우에 해당하는 것은? (단, 건축물의 소재지는 읍·면지역이 아니며, 가설건축물은 고려하지 않음)
  reference: 주택관리관계법규(객관식) - 건축법
  options:
    - text: 바닥면적의 합계가 85제곱미터인 건축물의 증축
    - text: 바닥면적의 합계가 100제곱미터인 건축물의 개축
    - text: 바닥면적의 합계가 150제곱미터인 건축물의 재축
    - text: 연면적이 150제곱미터이고 층수가 2층인 건축물의 대수선
      correct: true
    - text: 연면적이 200제곱미터이고 층수가 4층인 건축물의 대수선

- year: "2023"
  no: "13"
  type: choice
  question: |
    건축법령상 도시·군계획시설예정지에서 가설건축물을 축조하려는 자가 특별자치
    시장·특별자치도지사 또는 시장·군수·구청장에게 신고한 후 착공하여야 하는
    경우가 아닌 것은? (단, 조례 및 공용건축물에 대한 특례는 고려하지 않음)
  reference: 주택관리관계법규(객관식) - 건축법
  options:
    - text: 유원지에서 한시적인 문화행사를 목적으로 천막을 설치하는 것
    - text: 조립식 구조로 된 경비용으로 쓰는 가설건축물로서 연면적이 10제곱미터 이하인 것
    - text: 조립식 경량구조로 된 외벽이 없는 임시 자동차 차고
    - text: 야외홉업실 용도로 쓰는 가설건축물로서 연면적이 75제곱미터 이상인 것
      correct: true
    - text: 도시지역 중 주거지역에 설치하는 농업용 비닐하우스로서 연면적이 100제곱미터 이상인 것

- year: "2023"
  no: "14"
  type: choice
  question: 건축법령상 피난과 소화를 위해 관람실 또는 집회실로부터의 출구를 건축물에 설치해야 하는 시설이 아닌 것은?
  reference: 주택관리관계법규(객관식) - 건축법
  options:
    - text: 전시장
      correct: true
    - text: 종교시설
    - text: 위락시설
    - text: 장례시설
    - text: 제2종 근린생활시설 중 공연장(해당 용도로 쓰는 바닥면적의 합계가 300제곱미터인 경우)

- year: "2023"
  no: "15"
  type: choice
  question: 공공주택 특별법령상 공공주택지구(이하 "주택지구"라 한다)의 조성에 관한 설명으로 옳지 않은 것은?
  reference: 주택관리관계법규(객관식) - 공공주택 특별법
  options:
    - text: 공공주택사업자는 주택지구의 조성 또는 공공주택건설을 위하여 필요한 경우에는 토지등을 수용 또는 사용할 수 있다.
    - text: 공공주택사업자는 주택지구로 조성된 토지가 판매시설용지 등 영리를 목적으로 사용될 토지에 해당하는 경우 수의계약의 방법으로 공급할 수 있다.
      correct: true
    - text: 공공주택사업자는 지구조성사업을 효율적으로 시행하기 위하여 지구계획의 범위에서 주택지구 중 일부지역에 한정하여 준공검사를 신청할 수 있다.
    - text: 공공주택사업자는 「주택법」에 따른 국민주택의 건설용지로 사용할 토지를 공급할 때 그 가격을 조성원가 이하로 할 수 있다.
    - text: 주택지구 안에 있는 국가 또는 지방자치단체 소유의 토지로서 지구조성사업에 필요한 토지는 지구조성사업 외의 목적으로 매각하거나 양도할 수 없다.

- year: "2023"
  no: "16"
  type: choice
  question: 민간임대주택에 관한 특별법령상 임차인대표회의 및 특별수선충당금에 관한 설명으로 옳지 않은 것은?
  reference: 주택관리관계법규(객관식) - 민간임대주택법
  options:
    - text: 최초로 임차인대표회의를 구성하는 경우가 아닌 한, 동별 대표자가 될 수 있는 사람은 해당 민간임대주택단지에서 1년 이상 계속 거주하고 있는 임차인으로 한다.
      correct: true
    - text: 임차인대표회의는 회장 1명, 부회장 1명 및 감사 1명을 동별 대표자 중에서 선출하여야 한다.
    - text: 임차인대표회의를 소집하려는 경우에는 소집일 5일 전까지 회의의 목적·일시 및 장소 등을 임차인에게 알리거나 공고하여야 한다.
    - text: 임대사업자는 특별수선충당금을 사용하려면 미리 해당 민간임대주택의 소재지를 관할하는 시장·군수·구청장과 협의하여야 한다.
    - text: 특별수선충당금은 임대사업자와 해당 민간임대주택의 소재지를 관할하는 시장·군수·구청장의 공동 명의로 금융회사 등에 예치하여 따로 관리하여야 한다.

- year: "2023"
  no: "17"
  type: choice
  question: |
    시설물의 안전 및 유지관리에 관한 특별법령상 시설물의 안전점검 등에 관한 설명으로
    옳은 것을 모두 고른 것은?

    ㄱ. 제3종시설물에 대한 정밀안전점검은 정기안전점검 결과 해당 시설물의 안전등급이
       D등급(미흡) 또는 E등급(불량)인 경우에 한정하여 실시한다.
    ㄴ. 정밀안전점검, 긴급안전점검 및 정밀안전진단의 실시 완료일이 속한 반기에 실시하여야
       하는 정기안전점검은 생략할 수 있다.
    ㄷ. 관리주체로부터 안전점검등의 실시에 관한 도급을 받은 안전진단전문기관은 전문기술이
       필요한 경우 총 도급금액의 100분의 60 이하의 범위에서 한차례만 하도급할 수 있다.
  reference: 주택관리관계법규(객관식) - 시설물안전법
  options:
    - text: ㄱ
    - text: ㄴ
    - text: ㄱ, ㄴ
      correct: true
    - text: ㄴ, ㄷ
    - text: ㄱ, ㄴ, ㄷ

- year: "2023"
  no: "18"
  type: choice
  question: 소방기본법령상 소방활동 등에 관한 설명으로 옳지 않은 것은?
  reference: 주택관리관계법규(객관식) - 소방기본법
  options:
    - text: 소방서장은 공공의 안녕질서 유지 또는 복리증진을 위하여 필요한 경우 소방활동 외에 방송제작 또는 촬영 관련 소방지원활동을 하게 할 수 있다.
    - text: 화재발생 현장에서 소방활동 종사 명령에 따라 소방활동에 종사한 소방대상물의 점유자는 시·도지사로부터 소방활동의 비용을 지급받을 수 있다.
      correct: true
    - text: 소방대장은 화재 발생을 막기 위하여 가스·전기 또는 유류 등의 시설에 대하여 위험물질의 공급을 차단할 수 있다.
    - text: 시장지역에서 화재로 오인할 만한 우려가 있는 불을 피우려는 자는 시·도의 조례로 정하는 바에 따라 관할 소방본부장 또는 소방서장에게 신고하여야 한다.
    - text: 경찰공무원은 소방대가 화재발생 현장의 소방활동구역에 있지 아니한 경우 소방활동에 필요한 사람으로서 대통령령으로 정하는 사람 외에는 그 구역의 출입을 제한할 수 있다.

- year: "2023"
  no: "19"
  type: choice
  question: 소방시설 설치 및 관리에 관한 법률상 「건축법」에 따른 단독주택 또는 공동주택의 소유자가 주택용소방시설을 설치하지 않아도 되는 것은?
  reference: 주택관리관계법규(객관식) - 소방시설법
  options:
    - text: 기숙사
      correct: true
    - text: 연립주택
    - text: 다세대주택
    - text: 다중주택
    - text: 다가구주택

- year: "2023"
  no: "20"
  type: choice
  question: 승강기 안전관리법령상 책임보험 및 승강기의 안전관리에 관한 설명으로 옳은 것은?
  reference: 주택관리관계법규(객관식) - 승강기안전관리법
  options:
    - text: 책임보험의 종류는 승강기 사고배상책임보험 또는 승강기 사고배상책임보험과 같은 내용이 포함된 보험으로 한다.
      correct: true
    - text: 책임보험에 가입한 관리주체는 책임보험 판매자로 하여금 책임보험의 가입 사실을 가입한 날부터 30일 이내에 승강기안전종합정보망에 입력하게 해야 한다.
    - text: 관리주체는 승강기의 안전에 관한 자체점검을 월 2회 이상 하여야 한다.
    - text: 승강기의 안전검사는 정기검사, 임시검사, 정밀안전검사로 구분되며, 국토교통부장관은 안전검사를 받을 수 없다고 인정하면 그 사유가 없어질 때까지 안전검사를 연기할 수 있다.
    - text: 관리주체는 안전검사에 불합격한 승강기에 대하여 안전검사에 불합격한 날부터 3개월 이내에 안전검사를 다시 받아야 한다.

- year: "2023"
  no: "21"
  type: choice
  question: 전기사업법령상 전력거래에 관한 설명으로 옳은 것은?
  reference: 주택관리관계법규(객관식) - 전기사업법
  options:
    - text: 발전사업자 및 전기판매사업자는 한국전력거래소가 운영하는 전력계통에 연결되어 있지 아니한 도서지역에서 전력을 거래하는 경우 전력시장에서 전력거래를 하여야 한다.
    - text: 태양광 설비를 설치한 자가 해당 설비를 통하여 생산한 전력 중 자기가 사용하고 남은 전력을 거래하는 경우에는 전력시장에서 거래할 수 없다.
    - text: 전기판매사업자는 설비용량이 3만킬로와트인 발전사업자가 생산한 전력을 전력시장운영규칙으로 정하는 바에 따라 우선적으로 구매할 수 있다.
    - text: 구역전기사업자는 발전기의 고장, 정기점검 및 보수 등으로 인하여 해당 특정한 공급구역의 수요에 부족한 전력을 전력시장에서 거래할 수 있다.
      correct: true
    - text: 소규모전력중개사업자는 모집한 소규모전력자원에서 생산 또는 저장한 전력을 전력시장에서 거래하지 아니할 수 있다.

- year: "2023"
  no: "22"
  type: choice
  question: 집합건물의 소유 및 관리에 관한 법률상 규약 및 집회에 관한 설명으로 옳지 않은 것은?
  reference: 주택관리관계법규(객관식) - 집합건물법
  options:
    - text: 규약의 설정·변경 및 폐지는 관리단집회에서 구분소유자의 4분의 3 이상 및 의결권의 4분의 3 이상의 찬성을 얻어서 한다.
    - text: 규약은 관리인 또는 구분소유자나 그 대리인으로서 건물을 사용하고 있는 자 중 1인이 보관하여야 한다.
    - text: 관리단집회는 집회소집통지한 사항에 관하여만 결의할 수 있다.
    - text: 관리단집회는 구분소유자 전원이 동의하면 소집절차를 거치지 아니하고 소집할 수 있다.
    - text: 구분소유자는 관리단집회의 결의 내용이 법령 또는 규약에 위배되는 경우 집회 결의의 사실을 안 날부터 90일 이내에 결의취소의 소를 제기하여야 한다.
      correct: true

- year: "2023"
  no: "23"
  type: choice
  question: |
    도시 및 주거환경정비법상 사업시행계획서에 포함되어야 하는 사항을 모두 고른
    것은? (단, 조례는 고려하지 않음)

    ㄱ. 분양대상자별 종전의 토지 또는 건축물 명세
    ㄴ. 정비구역부터 200미터 이내의 교육시설의 교육환경 보호에 관한 계획
    ㄷ. 현금으로 청산하여야 하는 토지등소유자별 기존의 토지·건축물에 대한 청산방법
    ㄹ. 사업시행기간 동안 정비구역 내 가로등 설치, 폐쇄회로 텔레비전 설치 등 범죄예방대책
  reference: 주택관리관계법규(객관식) - 도시정비법
  options:
    - text: ㄱ, ㄷ
    - text: ㄱ, ㄹ
    - text: ㄴ, ㄹ
      correct: true
    - text: ㄱ, ㄴ, ㄷ
    - text: ㄴ, ㄷ, ㄹ

- year: "2023"
  no: "24"
  type: choice
  question: |
    도시재정비 촉진을 위한 특별법상 재정비촉진사업에 해당하는 것을 모두 고른 것은?

    ㄱ. 「도시 및 주거환경정비법」에 따른 재개발사업 및 재건축사업
    ㄴ. 「빈집 및 소규모주택 정비에 관한 특례법」에 따른 소규모재건축사업
    ㄷ. 「전통시장 및 상점가 육성을 위한 특별법」에 따른 시장정비사업
    ㄹ. 「국토의 계획 및 이용에 관한 법률」에 따른 도시·군계획시설사업
  reference: 주택관리관계법규(객관식) - 도시재정비법
  options:
    - text: ㄱ
    - text: ㄱ, ㄴ
    - text: ㄷ, ㄹ
    - text: ㄴ, ㄷ, ㄹ
    - text: ㄱ, ㄴ, ㄷ, ㄹ
      correct: true

# ─── 공동주택관리실무 (객관식) ──────────────────────────────────────

- year: "2023"
  no: "25"
  type: choice
  question: 공동주택관리법령상 입주자대표회의에 관한 설명으로 옳은 것은?
  reference: 공동주택관리실무(객관식) - 공동주택관리법
  options:
    - text: 입주자대표회의에는 회장 1명, 감사 3명 이상, 이사 2명 이상의 임원을 두어야 한다.
    - text: 서류 제출 마감일을 기준으로 「공동주택관리법」을 위반한 범죄로 금고 8월의 실형 선고를 받고 그 집행이 끝난 날부터 16개월이 지난 사람은 동별 대표자로 선출될 수 있다.
    - text: 입주자대표회의는 그 회의를 개최한 때에는 회의록을 작성하여 입주자대표회의 회장에게 보관하게 하여야 한다.
    - text: 입주자대표회의 회장은 입주자등의 10분의 1 이상이 요청하는 때에는 해당일부터 7일 이내에 입주자대표회의를 소집해야 한다.
    - text: 입주자대표회의의 회장 후보자가 2명 이상인 경우에는 전체 입주자등의 10분의 1 이상이 투표하고 후보자 중 최다득표자를 선출한다.
      correct: true

- year: "2023"
  no: "26"
  type: choice
  question: 공동주택관리법령상 의무관리대상 공동주택의 관리비 및 회계운영에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택관리실무(객관식) - 공동주택관리법
  options:
    - text: 관리주체는 입주자등이 납부하는 대통령령으로 정하는 사용료 등을 입주자등을 대행하여 그 사용료 등을 받을 자에게 납부할 수 있다.
    - text: 관리주체는 회계감사를 받은 경우에는 감사보고서의 결과를 제출받은 다음 날부터 2개월 이내에 입주자대표회의에 보고하고 해당 공동주택단지의 인터넷 홈페이지에 공개하여야 한다.
      correct: true
    - text: 공동주택의 소유자가 그 소유권을 상실한 경우 관리주체는 징수한 관리비예치금을 반환하여야 하되, 소유자가 관리비를 미납한 때에는 관리비예치금에서 정산한 후 그 잔액을 반환할 수 있다.
    - text: 관리주체는 보수가 필요한 시설이 2세대 이상의 공동사용에 제공되는 것인 경우에는 직접 보수하고 해당 입주자등에게 그 비용을 따로 부과할 수 있다.
    - text: 관리주체는 다음 회계연도에 관한 관리비등의 사업계획 및 예산안을 매 회계연도 개시 1개월 전까지 입주자대표회의에 제출하여 승인을 받아야 한다.

- year: "2023"
  no: "27"
  type: choice
  question: 공동주택관리법령상 의무관리대상 공동주택의 시설관리에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택관리실무(객관식) - 공동주택관리법
  options:
    - text: 관리주체는 장기수선계획에 따라 공동주택의 주요 시설의 교체 및 보수에 필요한 장기수선충당금을 해당 주택의 소유자로부터 징수하여 적립하여야 한다.
    - text: 입주자대표회의와 관리주체는 주요시설을 신설하는 등 관리여건상 필요하여 전체 입주자 3분의 1 이상의 서면동의를 받은 경우에는 장기수선계획을 조정할 수 있다.
      correct: true
    - text: 공동주택의 안전점검 방법, 안전점검의 실시 시기, 안전점검을 위한 보유 장비, 그 밖에 안전점검에 필요한 사항은 대통령령으로 정한다.
    - text: 공동주택의 소유자는 장기수선충당금을 사용자가 대신하여 납부한 경우에는 그 금액을 반환하여야 한다.
    - text: 관리주체는 공동주택의 사용자가 장기수선충당금의 납부 확인을 요구하는 경우에는 지체 없이 확인서를 발급해 주어야 한다.

- year: "2023"
  no: "28"
  type: choice
  question: |
    공동주택관리법령상 공동주택의 시설공사별 하자에 대한 담보책임기간으로 옳은
    것을 모두 고른 것은?

    ㄱ. 도배공사: 2년     ㄴ. 타일공사: 2년
    ㄷ. 공동구공사: 3년   ㄹ. 방수공사: 3년
  reference: 공동주택관리실무(객관식) - 공동주택관리법
  options:
    - text: ㄱ, ㄴ, ㄷ
      correct: true
    - text: ㄱ, ㄴ, ㄹ
    - text: ㄱ, ㄷ, ㄹ
    - text: ㄴ, ㄷ, ㄹ
    - text: ㄱ, ㄴ, ㄷ, ㄹ

- year: "2023"
  no: "29"
  type: choice
  question: 근로기준법령상 근로계약에 관한 설명으로 옳은 것은?
  reference: 공동주택관리실무(객관식) - 근로기준법
  options:
    - text: 사용자는 전차금(前借金)이나 그 밖에 근로할 것을 조건으로 하는 전대(前貸)채권과 임금을 상계할 수 있다.
    - text: 「근로기준법」에서 정하는 기준에 미치지 못하는 근로조건을 정한 근로계약은 그 계약 전부를 무효로 한다.
    - text: 사용자는 근로자 명부와 임금대장을 5년간 보존하여야 한다.
    - text: 노동위원회는 구제명령을 받은 후 이행기한까지 구제명령을 이행하지 아니한 사용자에게 3천만원 이하의 이행강제금을 부과한다.
      correct: true
    - text: 노동위원회의 구제명령, 기각결정 또는 재심판정은 행정소송 제기에 의하여 그 효력이 정지된다.

- year: "2023"
  no: "30"
  type: choice
  question: 국민건강보험법령상 가입자에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택관리실무(객관식) - 국민건강보험법
  options:
    - text: 가입자는 「의료급여법」에 따른 수급권자가 된 날의 다음 날에 그 자격을 잃는다.
      correct: true
    - text: 「병역법」에 따른 현역병은 직장가입자에서 제외된다.
    - text: 유공자등 의료보호대상자이었던 사람은 그 대상자에서 제외된 날에 직장가입자 또는 지역가입자의 자격을 얻는다.
    - text: 가입자는 국내에 거주하지 아니하게 된 날의 다음 날에 그 자격을 잃는다.
    - text: 직장가입자인 근로자등은 그 사용관계가 끝난 날의 다음 날에 그 자격이 변동된다.

- year: "2023"
  no: "31"
  type: choice
  question: |
    고용보험법령상 고용보험법의 적용 제외 대상인 사람을 모두 고른 것은?

    ㄱ. 「사립학교교직원 연금법」의 적용을 받는 사람
    ㄴ. 1주간의 소정근로시간이 15시간 미만인 일용근로자
    ㄷ. 「별정우체국법」에 따른 별정우체국 직원
  reference: 공동주택관리실무(객관식) - 고용보험법
  options:
    - text: ㄱ
    - text: ㄴ
    - text: ㄱ, ㄷ
      correct: true
    - text: ㄴ, ㄷ
    - text: ㄱ, ㄴ, ㄷ

- year: "2023"
  no: "32"
  type: choice
  question: 산업재해보상보험법령상 보험급여에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택관리실무(객관식) - 산업재해보상보험법
  options:
    - text: 업무상 사유로 인한 부상 또는 질병이 3일 이내의 요양으로 치유될 수 있으면 근로자에게 요양급여를 지급하지 아니한다.
    - text: 장해보상연금 또는 진폐보상연금의 수급권자가 사망한 경우 그 수급권이 소멸한다.
    - text: 장해보상연금의 수급권자가 재요양을 받는 경우에도 그 연금의 지급을 정지하지 아니한다.
    - text: 근로자가 사망할 당시 그 근로자와 생계를 같이 하고 있던 유족 중 25세 미만인 자녀는 유족보상연금 수급자격자에 해당한다.
    - text: 유족보상연금 수급자격자인 손자녀가 19세가 된 때에도 그 자격을 잃지 아니한다.
      correct: true

- year: "2023"
  no: "33"
  type: choice
  question: 공동주택관리법령상 주택관리사등에 관한 설명으로 옳은 것은?
  reference: 공동주택관리실무(객관식) - 공동주택관리법
  options:
    - text: 400세대의 의무관리대상 공동주택에는 주택관리사보를 해당 공동주택의 관리사무소장으로 배치할 수 없다.
    - text: 주택관리사보가 공무원으로 주택관련 인·허가 업무에 3년 9개월 종사한 경력이 있다면 주택관리사 자격을 취득할 수 있다.
    - text: 금고 이상의 형의 집행유예를 선고받고 그 유예기간이 끝난 날부터 1년 6개월이 지난 사람은 주택관리사가 될 수 없다.
    - text: 주택관리사로서 공동주택의 관리사무소장으로 12년 근무한 사람은 하자분쟁조정위원회의 위원으로 위촉될 수 없다.
    - text: 임원 또는 사원의 3분의 1 이상이 주택관리사인 상사법인은 주택관리업의 등록을 신청할 수 있다.
      correct: true

- year: "2023"
  no: "34"
  type: choice
  question: 공동주택관리법령상 관리사무소장 및 경비원의 업무에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택관리실무(객관식) - 공동주택관리법
  options:
    - text: 관리사무소장이 집행하는 업무에는 공동주택단지 안에서 발생한 도난사고에 대한 대응 조치의 지휘·총괄이 포함된다.
    - text: 관리사무소장의 업무에 대하여 입주자등이 관계 법령에 위반되는 지시를 하는 등 부당하게 간섭하는 행위를 한 경우 관리사무소장은 시장·군수·구청장에게 이를 보고하고, 사실 조사를 의뢰할 수 있다.
    - text: 경비원은 입주자등에게 수준 높은 근로 서비스를 제공하여야 한다.
    - text: 주택관리사등이 관리사무소장의 업무를 집행하면서 입주자등에게 재산상의 손해를 입힌 경우에 그 손해를 배상할 책임을 지는 것은 고의 또는 중대한 과실이 있는 경우에 한한다.
      correct: true
    - text: 공동주택에 경비원을 배치한 경비업자는 청소와 이에 준하는 미화의 보조 업무에 경비원을 종사하게 할 수 있다.

- year: "2023"
  no: "35"
  type: choice
  question: 공동주택관리법령상 지방자치단체의 장의 감사에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택관리실무(객관식) - 공동주택관리법
  options:
    - text: 감사 대상이 되는 업무는 입주자대표회의나 그 구성원, 관리주체, 관리사무소장 또는 선거관리위원회나 그 위원 등의 업무이다.
    - text: 공동주택단지 내 분쟁의 조정이 필요한 경우 공동주택의 입주자등은 지방자치단체의 장에게 감사를 요청할 수 있다.
    - text: 공동주택의 입주자등이 감사를 요청하려면 전체 입주자등의 과반수의 동의를 받아야 한다.
      correct: true
    - text: 지방자치단체의 장은 공동주택의 입주자등의 감사 요청이 없더라도 공동주택관리의 효율화와 입주자등의 보호를 위하여 필요하다고 인정하는 경우에는 감사를 실시할 수 있다.
    - text: 지방자치단체의 장은 감사 요청이 이유가 있다고 인정하는 경우에는 감사를 실시한 후 감사를 요청한 입주자등에게 그 결과를 통보하여야 한다.

- year: "2023"
  no: "36"
  type: choice
  question: |
    민간임대주택에 관한 특별법령상 임대를 목적으로 하는 주택에 대하여 자기관리형
    주택임대관리업자가 업무를 위탁받은 경우 작성하는 위·수탁계약서에 포함되어야
    하는 사항이 아닌 것은?
  reference: 공동주택관리실무(객관식) - 민간임대주택법
  options:
    - text: 임대료
    - text: 계약기간
    - text: 관리수수료
      correct: true
    - text: 전대료(轉貸料) 및 전대보증금
    - text: 주택임대관리업자 및 임대인의 권리·의무에 관한 사항

- year: "2023"
  no: "37"
  type: choice
  question: 주택건설기준 등에 관한 규정상 공동주택을 건설하는 주택단지 안의 도로에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택관리실무(객관식) - 주택건설기준
  options:
    - text: 유선형(流線型) 도로로 설계하여 도로의 설계속도(도로설계의 기초가 되는 속도를 말한다)가 시속 20킬로미터 이하가 되도록 하여야 한다.
    - text: 폭 1.5미터 이상의 보도를 포함한 폭 7미터 이상의 도로(보행자전용도로, 자전거도로는 제외한다)를 설치하여야 한다.
    - text: 도로노면의 요철(凹凸) 포장 또는 과속방지턱의 설치를 통하여 도로의 설계속도가 시속 20킬로미터 이하가 되도록 하여야 한다.
    - text: 300세대 이상의 경우 어린이 통학버스의 정차가 가능하도록 어린이 안전보호구역을 1개소 이상 설치하여야 한다.
      correct: true
    - text: 해당 도로를 이용하는 공동주택의 세대수가 100세대 미만이고 해당 도로가 막다른 도로로서 그 길이가 35미터 미만인 경우 도로의 폭을 4미터 이상으로 할 수 있다.

- year: "2023"
  no: "38"
  type: choice
  question: 주택건설기준 등에 관한 규칙상 주택단지에 비탈면이 있는 경우 수해방지에 관한 내용으로 옳지 않은 것은?
  reference: 공동주택관리실무(객관식) - 주택건설기준
  options:
    - text: 사업계획승인권자가 건축물의 안전상 지장이 없다고 인정하지 않은 경우, 비탈면의 높이가 3미터를 넘는 경우에는 높이 3미터이내마다 그 비탈면의 면적의 5분의 1이상에 해당하는 면적의 단을 만들어야 한다.
    - text: 토양의 유실을 막기 위하여 식재·합성수지재 또는 콘크리트를 사용한 배수로를 설치하여야 한다.
    - text: 비탈면의 안전을 위하여 필요한 경우에는 돌붙이기를 하거나 콘크리트격자블록 기타 비탈면보호용구조물을 설치하여야 한다.
    - text: 비탈면 아랫부분에 옹벽 또는 축대(이하 "옹벽등"이라 한다)가 있는 경우에는 그 옹벽등과 비탈면 사이에 너비 1미터이상의 단을 만들어야 한다.
    - text: 비탈면 윗부분에 옹벽등이 있는 경우에는 그 옹벽등과 비탈면 사이에 너비 1.5미터이상으로서 당해 옹벽등의 높이의 3분의 1이상에 해당하는 너비이상의 단을 만들어야 한다.
      correct: true

- year: "2023"
  no: "39"
  type: choice
  question: 건축물의 설비기준 등에 관한 규칙상 비상용승강기의 승강장과 승강로에 관한 설명으로 옳은 것은?
  reference: 공동주택관리실무(객관식) - 건축물설비기준
  options:
    - text: 각층으로부터 피난층까지 이르는 승강로는 화재대피의 효율성을 위해 단일구조로 연결하지 않는다.
    - text: 승강장은 각층의 내부와 연결될 수 있도록 하되, 그 출입구(승강로의 출입구를 제외한다)에는 을종방화문을 설치한다. 다만, 피난층에는 갑종방화문을 설치하여야 한다.
    - text: 승강로는 당해 건축물의 다른 부분과 방화구조로 구획하여야 한다.
    - text: 옥외에 승강장을 설치하는 경우 승강장의 바닥면적은 비상용승강기 1대에 대하여 6제곱미터 이상으로 한다.
    - text: 승강장의 벽 및 반자가 실내에 접하는 부분의 마감재료(마감을 위한 바탕을 포함한다)는 불연재료를 사용한다.
      correct: true

- year: "2023"
  no: "40"
  type: choice
  question: 급탕설비에 관한 내용으로 옳은 것은?
  reference: 공동주택관리실무(객관식) - 급탕설비
  options:
    - text: 급탕배관에서 하향 공급방식은 급탕관과 반탕(복귀)관을 모두 하향 구배로 한다.
      correct: true
    - text: 중앙식 급탕법에서 간접가열식은 보일러 내에 스케일이 부착될 염려가 크기 때문에 소규모 건물의 급탕설비에 적합하다.
    - text: 보일러 내의 온수 체적 팽창과 이상 압력을 흡수하기 위해 설치하는 팽창관에는 안전을 위해 감압밸브와 차단밸브를 설치한다.
    - text: 급탕배관 계통에서 급탕관과 반탕관의 마찰손실을 같게 하여 균등한 유량이 공급되도록 하는 배관 방식은 직접환수방식이다.
    - text: 급탕배관의 신축이음에서 벨로우즈형은 2개 이상의 엘보를 사용하여 나사 부분의 회전에 의하여 신축을 흡수한다.

- year: "2023"
  no: "41"
  type: choice
  question: 소방시설 설치 및 관리에 관한 법령상 화재를 진압하거나 인명구조활동을 위하여 사용하는 소화활동설비가 아닌 것은?
  reference: 공동주택관리실무(객관식) - 소방시설법
  options:
    - text: 연결송수관설비
    - text: 비상콘센트설비
    - text: 비상방송설비
      correct: true
    - text: 연소방지설비
    - text: 무선통신보조설비

- year: "2023"
  no: "42"
  type: choice
  question: 배수설비 배관 계통에 설치되는 트랩 및 통기관에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택관리실무(객관식) - 배수설비
  options:
    - text: 트랩의 유효 봉수 깊이가 깊으면 유수의 저항이 증가하여 통수능력이 감소된다.
    - text: 루프통기관은 배수수직관 상부에서 관경을 축소하지 않고 연장하여 대기 중에 개구한 통기관이다.
      correct: true
    - text: 통기관은 배수의 흐름을 원활하게 하는 동시에 트랩의 봉수를 보호한다.
    - text: 각개통기방식은 각 위생기구의 트랩마다 통기관을 설치하기 때문에 안정도가 높은 방식이다.
    - text: 대규모 설비에서 배수 수직관의 하층부 기구에서는 억압에 의한 분출작용으로 봉수가 파괴되는 현상이 발생한다.

- year: "2023"
  no: "43"
  type: choice
  question: |
    습공기선도에서 상대습도가 100%일 경우 같은 값을 갖는 것을 모두 고른 것은?

    ㄱ. 건구온도    ㄴ. 습구온도    ㄷ. 유효온도
    ㄹ. 노점온도    ㅁ. 등가온도
  reference: 공동주택관리실무(객관식) - 공기조화설비
  options:
    - text: ㄱ, ㄴ, ㄷ
    - text: ㄱ, ㄴ, ㄹ
      correct: true
    - text: ㄴ, ㄷ, ㄹ
    - text: ㄱ, ㄷ, ㄹ, ㅁ
    - text: ㄴ, ㄷ, ㄹ, ㅁ

- year: "2023"
  no: "44"
  type: choice
  question: 연결송수관설비의 화재안전성능기준(NFPC 502)에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택관리실무(객관식) - 소방시설
  options:
    - text: 체절운전은 펌프의 성능시험을 목적으로 펌프 토출측의 개폐밸브를 닫은 상태에서 펌프를 운전하는 것을 말한다.
    - text: 연결송수관설비의 송수구는 지면으로부터 높이가 0.5미터 이상 1미터 이하의 위치에 설치하며, 구경 65밀리미터의 쌍구형으로 설치해야 한다.
    - text: 방수구는 연결송수관설비의 전용방수구 또는 옥내소화전방수구로서 구경 65밀리미터의 것으로 설치해야 한다.
    - text: 지상 11층 이상인 특정소방대상물의 연결송수관설비의 배관은 건식설비로 설치해야 한다.
      correct: true
    - text: 지표면에서 최상층 방수구의 높이가 70미터 이상의 특정소방대상물에는 연결송수관설비의 가압송수장치를 설치해야 한다.

- year: "2023"
  no: "45"
  type: choice
  question: |
    다음의 조건에서 관리사무소의 환기횟수(회/h)는? (단, 주어진 조건 외는 고려하지 않음)

    ○ 근무인원: 8명
    ○ 1인당 CO₂ 발생량: 15 L/h
    ○ 실내의 CO₂ 허용농도: 1000 ppm
    ○ 외기 중의 CO₂ 농도: 500 ppm
    ○ 사무실의 크기: 10m(가로)×8m(세로)×3m(높이)
  reference: 공동주택관리실무(객관식) - 공기조화설비
  options:
    - text: "0.5"
    - text: "0.75"
    - text: "1.0"
      correct: true
    - text: "1.25"
    - text: "1.5"

- year: "2023"
  no: "46"
  type: choice
  question: 실내공기질 관리법 시행규칙에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택관리실무(객관식) - 실내공기질관리법
  options:
    - text: 주택 공기질 측정결과 보고(공고)는 주민입주 7일 전부터 30일간 주민들에게 공고하여야 한다.
      correct: true
    - text: 벽지와 바닥재의 품알데하이드 방출기준은 0.02mg/㎡·h 이하이다.
    - text: 신축 공동주택의 실내공기질 측정항목에는 폼알데하이드, 벤젠, 톨루엔, 에틸벤젠, 자일렌, 스티렌, 라돈이 있다.
    - text: 신축 공동주택의 실내공기질 권고기준에서 라돈은 148Bq/㎥ 이하이다.
    - text: 신축 공동주택의 시공자가 실내공기질을 측정하는 경우에는 「환경분야 시험·검사 등에 관한 법률」에 따른 환경오염공정시험기준에 따라 하여야 한다.

- year: "2023"
  no: "47"
  type: choice
  question: 어린이놀이시설 안전관리법령상 안전관리에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택관리실무(객관식) - 어린이놀이시설안전관리법
  options:
    - text: 정기시설검사는 안전검사기관으로부터 3년에 1회 이상 받아야 한다.
      correct: true
    - text: 관리주체는 안전점검을 월 1회 이상 실시하여야 한다.
    - text: 안전관리자가 변경된 경우, 변경된 날부터 3개월 이내에 안전교육을 받도록 하여야 한다.
    - text: 관리주체는 어린이놀이시설을 인도받은 날부터 30일 이내에 어린이놀이시설 사고배상책임보험에 가입하여야 한다.
    - text: 안전관리자의 안전교육의 주기는 2년에 1회 이상으로 하고, 1회 안전교육 시간은 4시간 이상으로 한다.

- year: "2023"
  no: "48"
  type: choice
  question: 신에너지 및 재생에너지 개발·이용·보급 촉진법에서 정의하는 재생에너지에 해당하지 않는 것은?
  reference: 공동주택관리실무(객관식) - 신에너지법
  options:
    - text: 풍력
    - text: 수력
    - text: 원자력
      correct: true
    - text: 해양에너지
    - text: 지열에너지

# ─── 주택관리관계법규 (주관식) ──────────────────────────────────────

- year: "2023"
  no: "49"
  type: short-answer
  question: |
    주택법 제48조의3(품질점검단의 설치 및 운영 등) 제1항 규정이다. ( )에 들어갈
    용어를 쓰시오.

    시·도지사는 제48조의2에 따른 ( ㄱ )(을)를 실시하고 제49조제1항에 따른
    ( ㄴ )(을)를 신청하기 전에 공동주택의 품질을 점검하여 사업계획의 내용에 적합한
    공동주택이 건설되도록 할 목적으로 주택 관련 분야 등의 전문가로 구성된 공동주택
    품질점검단(이하 "품질점검단"이라 한다)을 설치·운영할 수 있다. 이 경우 시·도지사는
    품질점검단의 설치·운영에 관한 사항을 ( ㄷ )(으)로 정하는 바에 따라 대도시 시장에게
    위임할 수 있다.
  reference: 주택관리관계법규(주관식) - 주택법
  answer: "ㄱ: 사전방문, ㄴ: 사용검사, ㄷ: 조례"

- year: "2023"
  no: "50"
  type: short-answer
  question: |
    주택법 제2조(정의) 규정의 일부이다. ( )에 들어갈 아라비아 숫자를 쓰시오.

    "주택단지"란 주택법 제15조에 따른 주택건설사업계획 또는 대지조성사업계획의
    승인을 받아 주택과 그 부대시설 및 복리시설을 건설하거나 대지를 조성하는 데
    사용되는 일단(一團)의 토지를 말한다. 다만, 다음 각 목의 시설로 분리된 토지는
    각각 별개의 주택단지로 본다.
    가. <생략>
    나. 폭 ( ㄱ )미터 이상인 일반도로
    다. 폭 ( ㄴ )미터 이상인 도시계획예정도로
    라. <생략>
  reference: 주택관리관계법규(주관식) - 주택법
  answer: "ㄱ: 20, ㄴ: 8"

- year: "2023"
  no: "51"
  type: short-answer
  question: |
    주택법 제11조(주택조합의 설립 등) 제2항 규정의 일부이다. ( )에 들어갈 용어를
    쓰시오.

    주택을 마련하기 위하여 주택조합설립인가를 받으려는 자는 다음 각 호의 요건을
    모두 갖추어야 한다.
    1. 해당 주택건설대지의 80퍼센트 이상에 해당하는 토지의 사용권원을 확보할 것
    2. 해당 주택건설대지의 15퍼센트 이상에 해당하는 토지의 ( ㄱ )(을)를 확보할 것
  reference: 주택관리관계법규(주관식) - 주택법
  answer: "ㄱ: 소유권"

- year: "2023"
  no: "52"
  type: short-answer
  question: |
    공동주택관리법 제14조(입주자대표회의의 구성 등) 제9항 규정의 일부이다. ( )에
    들어갈 아라비아 숫자와 용어를 쓰시오.

    ( ㄱ )세대 이상인 공동주택의 관리주체는 ( ㄴ )(으)로 정하는 법위·방법 및
    절차 등에 따라 회의록을 입주자등에게 공개하여야 하며, ( ㄱ )세대 미만인
    공동주택의 관리주체는 ( ㄴ )(으)로 정하는 바에 따라 회의록을 공개할 수 있다.
  reference: 주택관리관계법규(주관식) - 공동주택관리법
  answer: "ㄱ: 300, ㄴ: 관리규약"

- year: "2023"
  no: "53"
  type: short-answer
  question: |
    공동주택관리법 제26조(회계감사) 제2항 규정이다. ( )에 들어갈 아라비아 숫자와
    용어를 쓰시오.

    ( ㄱ )세대 미만인 공동주택으로서 의무관리대상 공동주택의 관리주체는 다음
    각 호의 어느 하나에 해당하는 경우 감사인의 회계감사를 받아야 한다.
    1. 입주자등의 ( ㄴ )분의 1 이상이 연서하여 요구한 경우
    2. ( ㄷ )에서 의결하여 요구한 경우
  reference: 주택관리관계법규(주관식) - 공동주택관리법
  answer: "ㄱ: 300, ㄴ: 10, ㄷ: 입주자대표회의"

- year: "2023"
  no: "54"
  type: short-answer
  question: |
    공동주택관리법 시행령 제70조(손해배상책임의 보장) 규정이다. ( )에 들어갈 아라비아
    숫자를 쓰시오.

    법 제64조제1항에 따라 관리사무소장으로 배치된 주택관리사등은 법 제66조제1항에
    따른 손해배상책임을 보장하기 위하여 다음 각 호의 구분에 따른 금액을 보장하는
    보증보험 또는 공제에 가입하거나 공탁을 하여야 한다.
    1. ( ㄱ )세대 미만의 공동주택: 3천만원
    2. ( ㄱ )세대 이상의 공동주택: 5천만원
  reference: 주택관리관계법규(주관식) - 공동주택관리법
  answer: "ㄱ: 500"

- year: "2023"
  no: "55"
  type: short-answer
  question: |
    건축법 시행령 제2조(정의) 규정의 일부이다. ( )에 들어갈 용어를 쓰시오.

    "발코니"란 건축물의 내부와 외부를 연결하는 ( ㄱ )(으)로서 전망이나 휴식 등의
    목적으로 건축물 ( ㄴ )에 접하여 부가적(附加的)으로 설치되는 공간을 말한다.
  reference: 주택관리관계법규(주관식) - 건축법
  answer: "ㄱ: 완충공간, ㄴ: 외벽"

- year: "2023"
  no: "56"
  type: short-answer
  question: |
    건축법 제50조(건축물의 내화구조와 방화벽) 제1항 규정이다. ( )에 들어갈 용어를
    쓰시오.

    문화 및 집회시설, 의료시설, 공동주택 등 대통령령으로 정하는 건축물은 국토교통
    부령으로 정하는 기준에 따라 ( ㄱ )(와)과 지붕을 내화(耐火)구조로 하여야 한다.
    다만, 막구조 등 대통령령으로 정하는 구조는 ( ㄱ )에만 내화구조로 할 수 있다.
  reference: 주택관리관계법규(주관식) - 건축법
  answer: "ㄱ: 주요구조부"

- year: "2023"
  no: "57"
  type: short-answer
  question: |
    건축법 제58조(대지 안의 공지) 규정이다. ( )에 들어갈 용어와 아라비아 숫자를
    쓰시오.

    건축물을 건축하는 경우에는 「국토의 계획 및 이용에 관한 법률」에 따른 용도지역·
    용도지구, 건축물의 용도 및 규모 등에 따라 ( ㄱ ) 및 인접 대지경계선으로부터
    ( ㄴ )미터 이내의 범위에서 대통령령으로 정하는 바에 따라 해당 지방자치단체의
    조례로 정하는 거리 이상을 띄워야 한다.
  reference: 주택관리관계법규(주관식) - 건축법
  answer: "ㄱ: 건축선, ㄴ: 6"

- year: "2023"
  no: "58"
  type: short-answer
  question: |
    공공주택 특별법 제6조의2(특별관리지역의 지정 등) 제1항 규정이다. ( )에 들어갈
    용어와 아라비아 숫자를 쓰시오.

    국토교통부장관은 제6조제1항에 따라 주택지구를 해제할 때 국토교통부령으로 정하는
    일정 규모 이상으로서 체계적인 관리계획을 수립하여 관리하지 아니할 경우 ( ㄱ )
    (이)가 우려되는 지역에 대하여 ( ㄴ )년의 범위에서 특별관리지역으로 지정할 수 있다.
  reference: 주택관리관계법규(주관식) - 공공주택 특별법
  answer: "ㄱ: 난개발, ㄴ: 10"

- year: "2023"
  no: "59"
  type: short-answer
  question: |
    민간임대주택에 관한 특별법 제5조의5(청약 철회 및 가입비등의 반환 등) 규정의
    일부이다. ( )에 들어갈 아라비아 숫자를 쓰시오.

    ○ 조합가입신청자는 민간임대협동조합 가입 계약체결일부터 ( ㄱ )일 이내에
       민간임대협동조합 가입에 관한 청약을 철회할 수 있다.
    ○ 모집주체는 조합가입신청자가 청약 철회를 한 경우 청약 철회 의사가 도달한
       날부터 ( ㄴ )일 이내에 예치기관의 장에게 가입비등의 반환을 요청하여야 한다.
  reference: 주택관리관계법규(주관식) - 민간임대주택법
  answer: "ㄱ: 30, ㄴ: 7"

- year: "2023"
  no: "60"
  type: short-answer
  question: |
    시설물의 안전 및 유지관리에 관한 특별법 제7조(시설물의 종류) 규정의 일부이다.
    ( )에 들어갈 아라비아 숫자를 쓰시오.

    제2종시설물: 제1종시설물 외에 사회기반시설 등 재난이 발생할 위험이 높거나
    재난을 예방하기 위하여 계속적으로 관리할 필요가 있는 시설물로서 다음 각 목의
    어느 하나에 해당하는 시설물 등 대통령령으로 정하는 시설물
    가. ~ 라. <생략>
    마. ( ㄱ )층 이상 또는 연면적 ( ㄴ )만제곱미터 이상의 건축물
    바. ~ 사. <생략>
  reference: 주택관리관계법규(주관식) - 시설물안전법
  answer: "ㄱ: 16, ㄴ: 3"

- year: "2023"
  no: "61"
  type: short-answer
  question: |
    화재의 예방 및 안전관리에 관한 법률 제2조(정의) 규정의 일부이다. ( )에 들어갈
    용어를 쓰시오.

    ( ㄱ )(이)란 특별시장·광역시장·특별자치시장·도지사 또는 특별자치도지사가
    화재발생 우려가 크거나 화재가 발생할 경우 피해가 클 것으로 예상되는 지역에
    대하여 화재의 예방 및 안전관리를 강화하기 위해 지정·관리하는 지역을 말한다.
  reference: 주택관리관계법규(주관식) - 화재예방법
  answer: "ㄱ: 화재예방강화지구"

- year: "2023"
  no: "62"
  type: short-answer
  question: |
    승강기 안전관리법 제28조(승강기의 설치검사) 제2항 규정이다. ( )에 들어갈 용어를
    쓰시오.

    승강기의 제조·수입업자 또는 ( ㄱ )(은)는 설치검사를 받지 아니하거나 설치검사에
    불합격한 승강기를 운행하게 하거나 운행하여서는 아니 된다.
  reference: 주택관리관계법규(주관식) - 승강기안전관리법
  answer: "ㄱ: 관리주체"

- year: "2023"
  no: "63"
  type: short-answer
  question: |
    전기사업법 제16조 규정의 일부이다. ( )에 들어갈 용어를 쓰시오.

    제16조(전기의 공급약관) ① 전기판매사업자는 대통령령으로 정하는 바에 따라
    전기요금과 그 밖의 공급조건에 관한 약관(이하 "기본공급약관"이라 한다)을
    작성하여 산업통상자원부장관의 인가를 받아야 한다.
    ② 산업통상자원부장관은 제1항에 따른 인가를 하려는 경우에는 ( ㄱ )의 심의를
    거쳐야 한다.
    ③ ~ ⑤ <생략>
  reference: 주택관리관계법규(주관식) - 전기사업법
  answer: "ㄱ: 전기위원회"

- year: "2023"
  no: "64"
  type: short-answer
  question: |
    도시 및 주거환경정비법 제61조(임시거주시설·임시상가의 설치 등) 규정의 일부이다.
    ( )에 들어갈 용어와 아라비아 숫자를 쓰시오.

    ○ 사업시행자는 주거환경개선사업 및 재개발사업의 시행으로 철거되는 주택의
       소유자 또는 ( ㄱ )에게 해당 정비구역 안과 밖에 위치한 임대주택 등의 시설에
       임시로 거주하게 하거나 주택자금의 융자를 알선하는 등 임시거주에 상응하는
       조치를 하여야 한다.
    ○ 사업시행자는 정비사업의 공사를 완료한 때에는 완료한 날부터 ( ㄴ )일 이내에
       임시거주시설을 철거하고, 사용한 건축물이나 토지를 원상회복하여야 한다.
  reference: 주택관리관계법규(주관식) - 도시정비법
  answer: "ㄱ: 세입자, ㄴ: 30"

# ─── 공동주택관리실무 (주관식) ──────────────────────────────────────

- year: "2023"
  no: "65"
  type: short-answer
  question: |
    공동주택관리법령상 선거관리위원회 구성원 수에 관한 내용이다. ( )에 들어갈 아라비아
    숫자를 쓰시오.

    500세대 이상인 공동주택의 동별 대표자 선출을 위한 선거관리위원회는 입주자등
    (서면으로 위임된 대리권이 없는 공동주택 소유자의 배우자 및 직계존비속이 그
    소유자를 대리하는 경우를 포함한다) 중에서 위원장을 포함하여 ( ㄱ )명 이상
    ( ㄴ )명 이하의 위원으로 구성한다.
  reference: 공동주택관리실무(주관식) - 공동주택관리법
  answer: "ㄱ: 5, ㄴ: 9"

- year: "2023"
  no: "66"
  type: short-answer
  question: |
    공동주택관리법령상 조정등의 처리기간 등에 관한 내용이다. ( )에 들어갈 용어를
    쓰시오.

    제45조(조정등의 처리기간 등) ① 하자분쟁조정위원회는 조정등의 신청을 받은
    때에는 지체 없이 조정등의 절차를 개시하여야 한다. 이 경우 하자분쟁조정위원회는
    그 신청을 받은 날부터 다음 각 호의 구분에 따른 기간(제2항에 따른 흠결보정기간
    및 제48조에 따른 하자감정기간은 제외한다) 이내에 그 절차를 완료하여야 한다.
    1. 하자심사 및 분쟁조정: 60일(공용부분의 경우 90일)
    2. 분쟁( ㄱ ): 150일(공용부분의 경우 180일)
  reference: 공동주택관리실무(주관식) - 공동주택관리법
  answer: "ㄱ: 재정"

- year: "2023"
  no: "67"
  type: short-answer
  question: |
    최저임금법령상 수습 중에 있는 근로자에 대한 최저임금액에 관한 내용이다. ( )에
    들어갈 아라비아 숫자를 쓰시오.

    1년 이상의 기간을 정하여 근로계약을 체결하고 수습 중에 있는 근로자로서 수습을
    시작한 날부터 ( ㄱ )개월 이내인 사람에 대해서는 시간급 최저임금액(최저임금으로
    정한 금액을 말한다)에서 100분의 ( ㄴ )을(를) 뺀 금액을 그 근로자의 시간급
    최저임금액으로 한다.
  reference: 공동주택관리실무(주관식) - 최저임금법
  answer: "ㄱ: 3, ㄴ: 10"

- year: "2023"
  no: "68"
  type: short-answer
  question: |
    남녀고용평등과 일·가정 양립 지원에 관한 법률상 배우자 출산휴가에 관한 내용이다.
    ( )에 들어갈 아라비아 숫자와 용어를 쓰시오.

    제18조의2(배우자 출산휴가) ① 사업주는 근로자가 배우자의 출산을 이유로 휴가
    (이하 "배우자 출산휴가"라 한다)를 청구하는 경우에 ( ㄱ )일의 휴가를 주어야
    한다. 이 경우 사용한 휴가기간은 ( ㄴ )(으)로 한다.
    ② 제1항 후단에도 불구하고 출산전후휴가급여등이 지급된 경우에는 그 금액의
    한도에서 지급의 책임을 면한다.
    ③ 배우자 출산휴가는 근로자의 배우자가 출산한 날부터 ( ㄷ )일이 지나면 청구할
    수 없다.
  reference: 공동주택관리실무(주관식) - 남녀고용평등법
  answer: "ㄱ: 10, ㄴ: 유급, ㄷ: 90"

- year: "2023"
  no: "69"
  type: short-answer
  question: |
    노동조합 및 노동관계조정법상 부당노동행위에 관한 내용이다. ( )에 들어갈 용어를
    쓰시오.

    사용자는 근로자가 어느 노동조합에 가입하지 아니할 것 또는 탈퇴할 것을 고용조건으로
    하거나 특정 노동조합의 조합원이 될 것을 고용조건으로 하는 행위를 할 수 없다.
    다만, 노동조합이 당해 사업장에 종사하는 근로자의 3분의 2 이상을 대표하고 있을
    때에는 근로자가 그 노동조합의 조합원이 될 것을 고용조건으로 하는 ( ㄱ )의
    체결은 예외로 한다.
  reference: 공동주택관리실무(주관식) - 노동조합법
  answer: "ㄱ: 단체협약"

- year: "2023"
  no: "70"
  type: short-answer
  question: |
    공동주택관리법령상 관리사무소장으로 배치받은 주택관리사등의 교육에 관한
    내용이다. ( )에 들어갈 용어를 쓰시오.

    관리사무소장으로 배치받은 주택관리사등은 국토교통부령으로 정하는 바에 따라
    관리사무소장으로 배치된 날부터 3개월 이내에 공동주택관리에 관한 교육과
    ( ㄱ )교육을 받아야 한다.
  reference: 공동주택관리실무(주관식) - 공동주택관리법
  answer: "ㄱ: 윤리"

- year: "2023"
  no: "71"
  type: short-answer
  question: |
    민간임대주택에 관한 특별법령상 주택임대관리업의 등록에 관한 내용이다. ( )에
    들어갈 아라비아 숫자를 쓰시오.

    다음 각 호의 구분에 따른 규모 이상으로 주택임대관리업을 하려는 자는 시장·군수·
    구청장에게 등록하여야 한다.
    1. 자기관리형 주택임대관리업의 경우
       가. 단독주택: ( ㄱ )호
       나. 공동주택: ( ㄱ )세대
    2. 위탁관리형 주택임대관리업의 경우
       가. 단독주택: ( ㄴ )호
       나. 공동주택: ( ㄴ )세대
  reference: 공동주택관리실무(주관식) - 민간임대주택법
  answer: "ㄱ: 100, ㄴ: 300"

- year: "2023"
  no: "72"
  type: short-answer
  question: |
    공동주택관리법령상 관리주체의 공개 의무에 관한 내용이다. ( )에 들어갈 아라비아
    숫자를 쓰시오.

    공동주택의 입주자등, 관리주체, 입주자대표회의나 그 구성원이 「공동주택관리법」을
    위반하여 지방자치단체의 장이 공사의 중지, 원상복구 또는 그 밖에 필요한 조치를
    명하는 경우, 지방자치단체의 장은 그 내용을 해당 공동주택의 입주자대표회의 및
    관리주체에게도 통보하여야 한다. 통보를 받은 관리주체는 통보를 받은 날부터
    ( ㄱ )일 이내에 그 내용을 공동주택단지의 인터넷 홈페이지 및 동별 게시판에
    ( ㄴ )일 이상 공개해야 한다.
  reference: 공동주택관리실무(주관식) - 공동주택관리법
  answer: "ㄱ: 10, ㄴ: 7"

- year: "2023"
  no: "73"
  type: short-answer
  question: |
    건축물의 에너지절약설계기준의 용어에 관한 설명이다. ( )에 들어갈 용어를 쓰시오.

    ( ㄱ )층이라 함은 습한 공기가 구조체에 침투하여 결로발생의 위험이 높아지는
    것을 방지하기 위해 설치하는 투습도가 24시간당 30g/㎡ 이하 또는 투습계수
    0.28g/㎡·h·mmHg 이하의 투습저항을 가진 층을 말한다.
  reference: 공동주택관리실무(주관식) - 에너지절약설계기준
  answer: "ㄱ: 방습"

- year: "2023"
  no: "74"
  type: short-answer
  question: |
    승강기 안전관리법령상 승강기의 정밀안전검사에 관한 내용이다. ( )에 들어갈 아라비아
    숫자를 쓰시오.

    승강기는 설치검사를 받은 날부터 ( ㄱ )년이 지난 경우 정밀안전검사를 받고,
    그 후 ( ㄴ )년마다 정기적으로 정밀안전검사를 받아야 한다.
  reference: 공동주택관리실무(주관식) - 승강기안전관리법
  answer: "ㄱ: 15, ㄴ: 3"

- year: "2023"
  no: "75"
  type: short-answer
  question: |
    주택건설기준 등에 관한 규칙상 주택단지 안의 도로 중 보도에 관한 내용이다. ( )에
    들어갈 아라비아 숫자를 쓰시오.

    보도는 보행자의 안전을 위하여 차도면보다 ( ㄱ )센티미터 이상 높게 하거나 도로에
    화단, 짧은 기둥, 그 밖에 이와 유사한 시설을 설치하여 차도와 구분되도록 설치할 것
  reference: 공동주택관리실무(주관식) - 주택건설기준
  answer: "ㄱ: 10"

- year: "2023"
  no: "76"
  type: short-answer
  question: |
    건축물의 설비기준 등에 관한 규칙상 공동주택 개별난방설비 설치기준에 관한
    내용이다. ( )에 들어갈 아라비아 숫자를 쓰시오.

    제13조(개별난방설비 등) ①영 제87조제2항의 규정에 의하여 공동주택과 오피스텔의
    난방설비를 개별난방방식으로 하는 경우에는 다음 각호의 기준에 적합하여야 한다.
    1. <생략>
    2. 보일러실의 윗부분에는 그 면적이 ( ㄱ )제곱미터 이상인 환기창을 설치하고,
       보일러실의 윗부분과 아랫부분에는 각각 지름 ( ㄴ )센티미터 이상의 공기흡입구
       및 배기구를 항상 열려있는 상태로 바깥공기에 접하도록 설치할 것. 다만, 전기
       보일러의 경우에는 그러하지 아니하다.
  reference: 공동주택관리실무(주관식) - 건축물설비기준
  answer: "ㄱ: 0.5, ㄴ: 10"

- year: "2023"
  no: "77"
  type: short-answer
  question: |
    건축물의 설비기준 등에 관한 규칙상 신축공동주택등의 기계환기설비의 설치기준에
    관한 내용이다. ( )에 들어갈 아라비아 숫자를 쓰시오.

    제11조제1항의 규정에 의한 신축공동주택등의 환기횟수를 확보하기 위하여 설치되는
    기계환기설비의 설계·시공 및 성능평가방법은 다음 각 호의 기준에 적합하여야 한다.
    1. ~ 14. <생략>
    15. 기계환기설비의 에너지 절약을 위하여 열회수형 환기장치를 설치하는 경우에는
        한국산업표준(KS B 6879)에 따라 시험한 열회수형 환기장치의 유효환기량이
        표시용량의 ( ㄱ )퍼센트 이상이어야 한다.
  reference: 공동주택관리실무(주관식) - 건축물설비기준
  answer: "ㄱ: 90"

- year: "2023"
  no: "78"
  type: short-answer
  question: |
    시설물의 안전 및 유지관리에 관한 특별법 시행령의 안전점검 및 진단의 실시 시기에
    관한 내용이다. ( )에 들어갈 아라비아 숫자를 쓰시오.

    D·E등급 시설물 기준:
    - 정기안전점검: 1년에 ( ㄱ )회 이상
    - 정밀안전점검(건축물): 2년에 1회 이상
    - 정밀안전점검(건축물 외 시설물): 1년에 1회 이상
    - 정밀안전진단: ( ㄴ )년에 1회 이상
    - 성능평가: ( ㄷ )년에 1회 이상
  reference: 공동주택관리실무(주관식) - 시설물안전법
  answer: "ㄱ: 3, ㄴ: 4, ㄷ: 5"

- year: "2023"
  no: "79"
  type: short-answer
  question: |
    먹는물 수질 및 검사 등에 관한 규칙상 수돗물 수질기준에 관한 내용이다. ( )에
    들어갈 아라비아 숫자를 쓰시오.

    5. 심미적(審美的) 영향물질에 관한 기준
    가. 경도(硬度)는 1,000mg/L(수돗물의 경우 ( ㄱ )mg/L, 먹는염지하수 및 먹는해양
       심층수의 경우 1,200mg/L)를 넘지 아니할 것. 다만, 샘물 및 염지하수의 경우에는
       적용하지 아니한다.
    나. ~ 아. <생략>
    자. 염소이온은 ( ㄴ )mg/L를 넘지 아니할 것(염지하수의 경우에는 적용하지 아니한다)
  reference: 공동주택관리실무(주관식) - 먹는물수질기준
  answer: "ㄱ: 300, ㄴ: 250"

- year: "2023"
  no: "80"
  type: short-answer
  question: |
    건축물의 설비기준 등에 관한 규칙 제20조(피뢰설비)에 관한 내용이다. ( )에 들어갈
    아라비아 숫자를 쓰시오.

    측면 낙뢰를 방지하기 위하여 높이가 ( ㄱ )미터를 초과하는 건축물 등에는 지면에서
    건축물 높이의 5분의 4가 되는 지점부터 최상단부분까지의 측면에 수뢰부를 설치하여야
    하며, 지표레벨에서 최상단부의 높이가 150미터를 초과하는 건축물은 ( ㄴ )미터 지점부터
    최상단부분까지의 측면에 수뢰부를 설치할 것
  reference: 공동주택관리실무(주관식) - 건축물설비기준
  answer: "ㄱ: 60, ㄴ: 120"
`,ay=`# 2024년 제27회 주택관리사보 1차 1교시 (회계원리 Q1-40, 공동주택시설개론 Q41-80)

- year: "2024"
  no: "1"
  type: choice
  question: |
    재무제표의 작성과 표시에 적용되는 일반사항에 관한 설명으로 옳지 않은 것은?
  reference: 회계원리 | K-IFRS 1001 재무제표 표시
  explanation: |
    ⑤ '모든 재무제표는 발생기준 회계를 사용하여야 한다'는 설명이 옳지 않다. 현금흐름표는 현금기준으로 작성한다(K-IFRS 1001 문단 27).
    ① 계속기업 평가 — 옳음. ② 부적절한 회계정책은 공시로 정당화될 수 없음 — 옳음. ③ 적어도 1년마다 작성 — 옳음. ④ 자산·부채·수익·비용 상계 금지 — 옳음.
  options:
    - text: 경영진은 재무제표를 작성할 때 계속기업으로서의 존속가능성을 평가해야 한다.
    - text: 부적절한 회계정책은 이에 대하여 공시나 주석 또는 보충 자료를 통해 설명하더라도 정당화될 수 있다.
    - text: 전체 재무제표(비교정보를 포함)는 적어도 1년마다 작성한다.
    - text: 한국채택국제회계기준에서 요구하거나 허용하지 않는 한 자산과 부채 그리고 수익과 비용은 상계하지 아니한다.
    - text: 모든 재무제표는 발생기준 회계를 사용하여 작성해야 한다.
      correct: true

- year: "2024"
  no: "2"
  type: choice
  question: |
    한국채택국제회계기준에서 제시하고 있는 전체 재무제표에 해당하지 않는 것을 모두 고른 것은?
    ㄱ. 기말 재무상태표          ㄴ. 경영진 재무검토보고서
    ㄷ. 환경보고서               ㄹ. 기간 현금흐름표
    ㅁ. 기간 손익과 기타포괄손익계산서   ㅂ. 주석
  reference: 회계원리 | K-IFRS 1001 재무제표 구성
  explanation: |
    K-IFRS 1001에 따른 전체 재무제표: 기말 재무상태표, 기간 손익과 기타포괄손익계산서, 기간 자본변동표, 기간 현금흐름표, 주석(중요한 회계정책 및 그 밖의 설명).
    경영진 재무검토보고서(ㄴ)와 환경보고서(ㄷ)는 재무제표에 해당하지 않는다.
    따라서 답은 ② ㄴ, ㄷ
  options:
    - text: ㄱ, ㄴ
    - text: ㄴ, ㄷ
      correct: true
    - text: ㄷ, ㄹ
    - text: ㄹ, ㅁ
    - text: ㅁ, ㅂ

- year: "2024"
  no: "3"
  type: choice
  question: |
    재고자산에 관한 설명으로 옳은 것은?
  reference: 회계원리 | K-IFRS 1002 재고자산
  explanation: |
    ④ 부동산매매를 주된 영업으로 하는 기업이 보유하는 판매목적 건물·토지는 재고자산으로 분류한다(K-IFRS 1002). — 옳음.
    ① 저가법은 옳지만 ④가 정답. ② K-IFRS에서 후입선출법(LIFO) 불허. ③ 파손·도난 시 매출원가 과대평가(과소 아님). ⑤ 물가 상승 시 선입선출법 매출원가가 가장 작게.
  options:
    - text: 재고자산은 취득원가와 순실현가능가치 중 낮은 금액으로 측정한다.
    - text: 개별법이 적용되지 않는 재고자산의 단위원가는 선입선출법, 가중평균법 및 후입선출법을 사용하여 결정한다.
    - text: 재고자산의 수량결정방법 중 실지재고조사법만 적용 시 파손이나 도난이 있는 경우 매출원가가 과소평가 될 수 있는 문제점이 있다.
    - text: 부동산매매를 주된 영업활동으로 하는 부동산매매기업이 보유하고 있는 판매목적의 건물과 토지는 재고자산으로 분류되어야 한다.
      correct: true
    - text: 물가가 지속적으로 상승하고 재고청산이 발생하지 않는 경우, 선입선출법의 매출원가가 다른 방법에 비해 가장 크게 나타난다.

- year: "2024"
  no: "4"
  type: choice
  question: |
    (주)한국의 다음 재고자산 관련 자료를 이용하여 구한 재고자산의 취득원가는?
    ○ 매입가격 ₩500,000      ○ 매입운임 ₩2,500
    ○ 매입할인 15,000         ○ 하역료   10,000
    ○ 수입관세(과세당국으로부터 추후 환급받을 금액 ₩7,500 포함) 10,000
    ○ 재료원가, 기타 제조원가 중 비정상적으로 낭비된 부분 4,000
    ○ 후속 생산단계에 투입 전 보관이 필요한 경우 이외의 보관원가 1,000
  reference: 회계원리 | K-IFRS 1002 재고자산 취득원가
  explanation: |
    취득원가 = 매입가격 - 매입할인 + 매입운임 + 하역료 + 수입관세(환급분 제외)
    = 500,000 - 15,000 + 2,500 + 10,000 + (10,000 - 7,500)
    = 500,000 - 15,000 + 2,500 + 10,000 + 2,500
    = 500,000
    비정상적 낭비분(4,000)과 불필요한 보관원가(1,000)는 취득원가에 포함하지 않음.
    매입할인: -15,000, 매입운임: +2,500, 하역료: +10,000, 수입관세(환급 후): +2,500
    500,000 - 15,000 + 2,500 + 10,000 + 2,500 = 500,000
  options:
    - text: ₩500,000
      correct: true
    - text: ₩505,000
    - text: ₩514,000
    - text: ₩522,500
    - text: ₩529,000

- year: "2024"
  no: "5"
  type: choice
  question: |
    (주)한국의 다음 재고자산 관련 거래내역을 계속기록법에 의한 이동평균법을 적용할 경우 기말재고액은? (단, 재고자산감모손실과 재고자산평가손실은 없으며, 재고자산 단가는 소수점 둘째자리에서 반올림한다.)
    일자     적요      수량(단위)   단위당 원가   단위당 판매가격
    1월 1일  기초재고   500         ₩75
    6월 1일  매출       250                       ₩100
    8월 1일  매입       250         ₩90
    12월 1일 매출       300                       ₩100
  reference: 회계원리 | K-IFRS 1002 재고자산 원가배분
  explanation: |
    [6월 1일 매출 후]
    잔량: 500 - 250 = 250단위, 단가 ₩75
    [8월 1일 매입 후]
    이동평균단가 = (250×75 + 250×90) / 500 = (18,750 + 22,500) / 500 = 41,250 / 500 = ₩82.5
    [12월 1일 매출 후]
    잔량: 500 - 300 = 200단위
    기말재고액 = 200 × ₩82.5 = ₩16,500
  options:
    - text: ₩15,000
    - text: ₩16,000
    - text: ₩16,500
      correct: true
    - text: ₩18,000
    - text: ₩18,500

- year: "2024"
  no: "6"
  type: choice
  question: |
    (주)한국의 다음 자료를 이용하여 구한 재고자산회전율은? (단, 재고자산회전율은 매출원가 및 기초와 기말의 평균재고자산을 이용하며, 계산결과는 소수점 둘째자리에서 반올림한다.)
    ○ 기초재고자산 ₩18,000    ○ 당기 매입액 ₩55,000
    ○ 당기 매출액  80,000     ○ 매출총이익률  30%
  reference: 회계원리 | K-IFRS 1002 재고자산 회전율
  explanation: |
    매출원가 = 매출액 × (1 - 매출총이익률) = 80,000 × 70% = 56,000
    기말재고자산 = 기초재고자산 + 당기매입액 - 매출원가 = 18,000 + 55,000 - 56,000 = 17,000
    평균재고자산 = (18,000 + 17,000) / 2 = 17,500
    재고자산회전율 = 56,000 / 17,500 = 3.2회
  options:
    - text: 2.0회
    - text: 3.2회
      correct: true
    - text: 4.7회
    - text: 5.1회
    - text: 6.0회

- year: "2024"
  no: "7"
  type: choice
  question: |
    (주)한국이 20×1년 말 실지재고조사한 재고자산 원가는 ₩50,000으로 파악되었다. (주)한국이 재고자산과 관련하여 다음 추가사항을 고려할 경우 정확한 기말재고자산은? (단, 재고자산감모손실과 재고자산평가손실은 없다.)
    ○ 20×1년 12월 27일 (주)대한으로부터 FOB 선적지 인도조건으로 매입하여 운송 중인 상품의 원가는 ₩15,000이며, 이 상품은 20×2년 초 (주)한국에 도착할 예정이다.
    ○ (주)한국이 20×1년 중 구매자에게 시용판매의 목적으로 인도한 상품의 원가는 ₩20,000이며, 기말 현재 구매자는 이 상품에 대해 30%의 구매의사 표시를 하였다.
    ○ (주)한국의 20×1년 말 실사한 재고자산 중 ₩20,000은 주거래은행의 차입금에 대한 담보로 제공 중이며, 저당권은 아직 실행되지 않았다.
    ○ (주)한국이 20×1년 중 위탁판매를 위해 수탁자인 (주)민국에게 적송한 상품의 원가는 ₩15,000이며, 기말 현재 (주)민국은 60%의 판매완료를 통보해 왔다.
  reference: 회계원리 | K-IFRS 1002 재고자산 범위
  explanation: |
    기초 실지재고: 50,000
    +FOB 선적지 운송 중 상품: +15,000 (매입자 소유권 귀속)
    +시용판매 미결정분: +20,000 × 70% = +14,000 (구매의사 미표시분 70%)
    +담보제공 재고: 이미 실지재고에 포함됨, 0
    +위탁판매 미판매분: +15,000 × 40% = +6,000
    합계 = 50,000 + 15,000 + 14,000 + 6,000 = 85,000
    단, 구매의사 30% 표시분(₩6,000)은 판매된 것으로 보아 제외
    기말재고 = 50,000 + 15,000 + 14,000 + 6,000 = 85,000
  options:
    - text: ₩70,000
    - text: ₩77,000
    - text: ₩85,000
      correct: true
    - text: ₩91,000
    - text: ₩105,000

- year: "2024"
  no: "8"
  type: choice
  question: |
    (주)한국의 20×1년 초 재무상태표상 당좌자산은 ₩3,500, 재고자산은 ₩1,500, 유동부채는 ₩2,000으로 나타났다. (주)한국이 20×1년 중 상품 ₩1,000을 현금매입하고 외상매출금 ₩500을 현금회수한 경우 (가) 당좌비율과 (나) 유동비율에 미치는 영향은? (단, (주)한국의 유동자산은 당좌자산과 재고자산만으로 구성되어 있으며, 계속기록법을 적용한다.)
    (가)      (나)
  reference: 회계원리 | 재무비율분석
  explanation: |
    초기: 당좌자산=3,500, 재고자산=1,500, 유동부채=2,000
    당좌비율=3,500/2,000=175%, 유동비율=(3,500+1,500)/2,000=250%
    거래①: 상품 1,000 현금매입 → 현금-1,000, 재고+1,000
    당좌자산=2,500, 재고=2,500, 유동부채=2,000
    당좌비율=2,500/2,000=125%(감소), 유동비율=5,000/2,000=250%(불변)
    거래②: 외상매출금 500 현금회수 → 외상매출금-500, 현금+500
    당좌자산 내부이동 → 당좌비율 불변, 유동비율 불변
    최종: (가) 감소 (나) 불변 → ②
  options:
    - text: "(가) 감소  (나) 감소"
    - text: "(가) 감소  (나) 불변"
      correct: true
    - text: "(가) 증가  (나) 감소"
    - text: "(가) 증가  (나) 불변"
    - text: "(가) 불변  (나) 불변"

- year: "2024"
  no: "9"
  type: choice
  question: |
    각 기업에 대한 감사의견이 순서대로 올바르게 제시된 것은?
    ○ (갑회사) 회계감사를 받기 위해 제출한 재무제표에는 한국채택국제회계기준을 중요하게 위배한 내용이 있었지만, 회계감사 종료 전에 모두 수정되어 최종 재무제표에는 한국채택국제회계기준을 중요하게 위배한 내용이 없었다.
    ○ (을회사) 회계감사 이후 최종 재무제표에 한국채택국제회계기준을 위배한 내용이 포함되어 있으나, 위배 내용이 미미하며 중요하지는 않다.
    ○ (병회사) 감사범위가 중대하게 제한되어 적절한 회계감사를 수행할 수 없었다.
  reference: 회계원리 | 회계감사
  explanation: |
    갑회사: 수정 후 중요한 위배 없음 → 적정의견
    을회사: 위배 내용이 미미하여 중요하지 않음 → 적정의견
    병회사: 감사범위 중대한 제한 → 의견거절
    답: ① 적정의견, 적정의견, 의견거절
  options:
    - text: 적정의견, 적정의견, 의견거절
      correct: true
    - text: 적정의견, 적정의견, 부적정의견
    - text: 한정의견, 한정의견, 한정의견
    - text: 한정의견, 적정의견, 의견거절
    - text: 한정의견, 적정의견, 부적정의견

- year: "2024"
  no: "10"
  type: choice
  question: |
    20×1년 말 재무제표에 부채로 반영해야 하는 항목을 모두 고른 것은? (단, 각 거래는 독립적이다.)
    ㄱ. 20×1년 근무결과로 20×2년에 연차를 사용할 수 있게 됨(해당 연차는 20×2년에 모두 사용될 것으로 예상되나, 사용되지 않은 연차에는 20×3년 초에 수당이 지급됨)
    ㄴ. 20×1년 말 구매계약이 체결되고 20×2년에 컴퓨터 납품예정
    ㄷ. 20×1년 재무제표 승인을 위해 20×2년 3월에 개최된 정기주주총회에서 현금배당 결의
  reference: 회계원리 | K-IFRS 1019 종업원급여
  explanation: |
    ㄱ. 누적 유급휴가 → 부채 인식 필요 (부채로 반영해야 함)
    ㄴ. 단순 구매계약 체결 → 이행 전 → 부채 아님
    ㄷ. 보고기간 후 배당결의 → 보고기간 말 의무 없음 → 부채 아님
    따라서 부채로 반영해야 하는 항목은 ㄱ만 → ① ㄱ
  options:
    - text: ㄱ
      correct: true
    - text: ㄴ
    - text: ㄷ
    - text: ㄱ, ㄷ
    - text: ㄱ, ㄴ, ㄷ

- year: "2024"
  no: "11"
  type: choice
  question: |
    (주)한국은 모든 매출거래를 매출채권 증가로 처리한다. 20×1년과 20×2년 중 회수불능이 확정되어 제거된 매출채권은 없으며, 회수불능으로 회계처리했던 매출채권을 현금으로 회수한 내역도 없을 때, 다음 중 옳지 않은 것은?
    계정과목           20×1년        20×2년
    기말 매출채권     ₩95,000      ₩100,000
    기말 손실충당금    15,500        17,000
    매출액            950,000       980,000
    손상차손           15,500          ?
  reference: 회계원리 | K-IFRS 1109 금융자산 손상
  explanation: |
    20×2년 손상차손 = 기말 손실충당금 - 기초 손실충당금 = 17,000 - 15,500 = 1,500
    ③ 20×2년 손상차손은 ₩1,500 — 옳음.
    ⑤ 20×2년 중 현금 회수된 매출채권 = 기초 매출채권 + 매출액 - 기말 매출채권
       = 95,000 + 980,000 - 100,000 = 975,000
    답 ⑤: 20×2년 중 현금 회수된 매출채권은 ₩976,500이다 — 틀림(₩975,000).
  options:
    - text: 20×2년 초 매출채권의 전기이월액은 ₩95,000이다.
    - text: 20×1년 초 손실충당금의 전기이월액은 ₩0이다.
    - text: 20×2년 손상차손은 ₩1,500이다.
    - text: 20×2년 초 손상차손의 전기이월액은 ₩0이다.
    - text: 20×2년 중 현금 회수된 매출채권은 ₩976,500이다.
      correct: true

- year: "2024"
  no: "12"
  type: choice
  question: |
    아파트 관리업무를 영위하는 (주)한국의 당기 말 자본총계에 영향을 미치는 거래는 모두 몇 개인가? (단, 각 거래는 독립적이다.)
    ○ 당기 관리비수입 발생(단, 당기 말까지 관리비 고지서는 미 발행)
    ○ 차기 관리비를 당기에 미리 수령
    ○ 당기 급여 발생(단, 급여지급은 차기에 이루어짐)
    ○ 당기 중 주식배당 실시
    ○ 당기 미수이자 발생(단, 이자수령은 차기에 이루어짐)
  reference: 회계원리 | 재무상태표
  explanation: |
    자본총계에 영향을 미치는 거래(수익 또는 비용 발생):
    ① 관리비수입 발생 → 수익 인식 → 자본 증가 ○
    ② 차기 관리비 미리 수령 → 선수수익(부채) → 자본 영향 없음 ×
    ③ 당기 급여 발생 → 비용 인식 → 자본 감소 ○
    ④ 주식배당 실시 → 이익잉여금 감소, 자본금 증가 → 자본총계 불변 ×
    ⑤ 미수이자 발생 → 수익 인식 → 자본 증가 ○
    영향 있는 거래: ①, ③, ⑤ = 3개
  options:
    - text: 1개
    - text: 2개
    - text: 3개
      correct: true
    - text: 4개
    - text: 5개

- year: "2024"
  no: "13"
  type: choice
  question: |
    20×1년과 20×2년 말 미수임대료와 선수임대료 잔액이 다음과 같을 때, 20×2년 중 현금으로 수취한 임대료가 ₩118,000이라면, 20×2년 포괄손익계산서에 표시될 임대료는?
    구분          20×1년 말    20×2년 말
    미수임대료    ₩11,000      ₩10,000
    선수임대료      7,800        8,500
  reference: 회계원리 | 발생기준 수익인식
  explanation: |
    발생기준 임대료 수익 = 현금수취액 + 미수임대료 증감 - 선수임대료 증감
    미수임대료 변동: 10,000 - 11,000 = -1,000 (감소)
    선수임대료 변동: 8,500 - 7,800 = +700 (증가)
    임대료 수익 = 118,000 + (-1,000) - 700 = 116,300
    또는: 수익 = 현금수취 + 기말미수 - 기초미수 - 기말선수 + 기초선수
    = 118,000 + 10,000 - 11,000 - 8,500 + 7,800 = 116,300
  options:
    - text: ₩116,300
      correct: true
    - text: ₩117,700
    - text: ₩118,000
    - text: ₩118,300
    - text: ₩119,700

- year: "2024"
  no: "14"
  type: choice
  question: |
    재무보고를 위한 개념체계에서 제시한 측정기준에 관한 설명으로 옳은 것은?
  reference: 회계원리 | K-IFRS 개념체계 측정기준
  explanation: |
    ④ 자산의 현행원가는 측정일 현재 동등한 자산의 원가로서 측정일에 지급할 대가와 그 날에 발생할 거래원가를 포함한다. — 옳음.
    ① 공정가치는 자산을 취득할 때 발생한 거래원가로 인해 증가할 수 없다(시장참여자 관점).
    ② 공정가치는 유출가치, 역사적원가는 유입가치에 해당한다.
    ③ 사용가치는 기업 특유의 가정을 반영한다.
    ⑤ 역사적 원가 기반 이익이 현행원가 기반 이익보다 미래 이익 예측에 더 유용하다는 것은 일반적 설명이 아님.
  options:
    - text: 공정가치는 자산을 취득할 때 발생한 거래원가로 인해 증가할 수 있다.
    - text: 공정가치와 역사적원가는 유입가치에 해당한다.
    - text: 사용가치는 기업 특유의 가정보다는 시장참여자의 가정을 반영한다.
    - text: 자산의 현행원가는 측정일 현재 동등한 자산의 원가로서 측정일에 지급할 대가와 그 날에 발생할 거래원가를 포함한다.
      correct: true
    - text: 역사적 원가를 기반으로 한 이익은 현행원가를 기반으로 한 이익보다 미래 이익을 예측하는 데 더 유용하다.

- year: "2024"
  no: "15"
  type: choice
  question: |
    근본적 질적특성에 해당하는 것은?
  reference: 회계원리 | K-IFRS 개념체계 질적특성
  explanation: |
    근본적 질적특성: 목적적합성, 충실한 표현
    보강적 질적특성: 비교가능성, 검증가능성, 적시성, 이해가능성
    ⑤ 목적적합성이 근본적 질적특성에 해당한다.
  options:
    - text: 비교가능성
    - text: 이해가능성
    - text: 검증가능성
    - text: 적시성
    - text: 목적적합성
      correct: true

- year: "2024"
  no: "16"
  type: choice
  question: |
    (주)한국은 20×1년 초 건물을 ₩50,000에 취득하고 투자부동산(공정가치모형 선택)으로 분류하였다. 동 건물의 20×1년 말 공정가치는 ₩38,000, 20×2년 말 공정가치는 ₩42,000일 때, 20×2년도 당기순이익에 미치는 영향은? (단, (주)한국은 건물을 내용연수 10년, 잔존가치 ₩0, 정액법 상각한다.)
  reference: 회계원리 | K-IFRS 1040 투자부동산
  explanation: |
    공정가치모형 적용 시 감가상각 없음.
    20×2년 공정가치 변동: 42,000 - 38,000 = +4,000 (투자부동산 평가이익)
    당기순이익 ₩4,000 증가.
  options:
    - text: ₩2,000 증가
    - text: ₩3,000 증가
    - text: ₩4,000 증가
      correct: true
    - text: ₩5,500 증가
    - text: ₩9,500 증가

- year: "2024"
  no: "17"
  type: choice
  question: |
    기계장치 취득과 관련된 자료가 다음과 같을 때, 취득원가는?
    ○ 구입가격                                      ₩1,050
    ○ 최초의 운송 및 취급 관련원가                    100
    ○ 신제품 광고 및 판촉활동 관련원가                 60
    ○ 정상작동여부를 시험하는 과정에서 발생하는 원가   100
    ○ 시험가동과정에서 생산된 시제품의 순매각금액       20
    ○ 다른 기계장치의 재배치 과정에서 발생한 원가       50
  reference: 회계원리 | K-IFRS 1016 유형자산 취득원가
  explanation: |
    취득원가에 포함: 구입가격(1,050) + 운송·취급(100) + 정상작동 시험원가(100) = 1,250
    시제품 순매각금액(20): K-IFRS 1016 개정(2022년 적용)에 따라 취득원가에서 차감하지 않고 당기손익으로 인식.
    광고·판촉(60): 판매비(포함 안 됨). 재배치 원가(50): 기간비용(포함 안 됨).
  options:
    - text: ₩1,050
    - text: ₩1,150
    - text: ₩1,230
    - text: ₩1,250
      correct: true
    - text: ₩1,340

- year: "2024"
  no: "18"
  type: choice
  question: |
    포괄손익계산서 회계요소에 해당하는 것은?
  reference: 회계원리 | K-IFRS 개념체계 회계요소
  explanation: |
    재무제표 회계요소:
    재무상태표: 자산, 부채, 자본
    포괄손익계산서: 수익, 비용
    ⑤ 수익이 포괄손익계산서의 회계요소.
  options:
    - text: 자산
    - text: 부채
    - text: 자본
    - text: 자본잉여금
    - text: 수익
      correct: true

- year: "2024"
  no: "19"
  type: choice
  question: |
    (주)한국은 20×1년 초 4년간 용역을 제공하기로 하고 총 계약금액 ₩100,000의 용역계약을 수주하였다. 관련 자료가 다음과 같을 때, 20×3년도 용역계약이익은? (단, 진행률에 의해 계약수익을 인식하며, 진행률은 총추정계약원가 대비 누적발생계약원가로 산정한다.)
    구분              20×1년    20×2년    20×3년    20×4년
    누적발생계약원가  ₩24,000   ₩52,000   ₩68,000   ₩80,000
    추가소요예정원가   56,000    28,000    12,000       -
  reference: 회계원리 | K-IFRS 1115 수익인식
  explanation: |
    총추정계약원가(각 연도):
    20×1: 24,000+56,000=80,000 / 20×2: 52,000+28,000=80,000 / 20×3: 68,000+12,000=80,000
    진행률: 20×1: 24/80=30%, 20×2: 52/80=65%, 20×3: 68/80=85%
    누적수익: 20×3: 100,000×85%=85,000 / 20×2: 100,000×65%=65,000
    20×3년 수익: 85,000-65,000=20,000
    20×3년 원가: 68,000-52,000=16,000
    20×3년 이익: 20,000-16,000=4,000
  options:
    - text: ₩4,000
      correct: true
    - text: ₩5,000
    - text: ₩6,000
    - text: ₩7,000
    - text: ₩8,000

- year: "2024"
  no: "20"
  type: choice
  question: |
    (주)한국은 20×1년 초 취득하고 즉시 사용한 기계장치(정액법 상각, 내용연수 4년, 잔존가치 ₩2,000, 원가모형 선택)를 20×4년 초 현금 ₩16,000에 처분하면서 유형자산처분이익 ₩1,500을 인식하였을 때, 기계장치의 취득원가는? (단, 손상 및 추가지출은 없다.)
  reference: 회계원리 | K-IFRS 1016 유형자산 처분
  explanation: |
    20×4년 초 = 4년 사용 후(내용연수 4년이므로 완전상각됨이 아니라 4년 초 = 3년 사용)
    3년간 감가상각누계액 = 3 × (취득원가 - 2,000) / 4
    장부금액 = 취득원가 - 3×(취득원가-2,000)/4
    처분이익: 처분가액 - 장부금액 = 1,500
    16,000 - [취득원가 - 3(취득원가-2,000)/4] = 1,500
    장부금액 = 16,000 - 1,500 = 14,500
    취득원가 - 3(취득원가-2,000)/4 = 14,500
    취득원가 × (1 - 3/4) + 2,000×3/4 = 14,500
    취득원가/4 + 1,500 = 14,500
    취득원가/4 = 13,000
    취득원가 = 52,000
  options:
    - text: ₩50,000
    - text: ₩52,000
      correct: true
    - text: ₩54,000
    - text: ₩56,000
    - text: ₩58,000

- year: "2024"
  no: "21"
  type: choice
  question: |
    20×1년 초 (주)한국은 현금 ₩12,000을 이전대가로 지급하고 (주)대한을 합병하였다. 합병일 현재 (주)대한의 식별가능한 자산과 부채의 공정가치가 다음과 같을 때, (주)한국이 인식할 영업권은?
    ○ 매출채권 ₩4,000    ○ 비유동부채 ₩7,000
    ○ 재고자산  7,000    ○ 매입채무    5,000
    ○ 유형자산  9,000
  reference: 회계원리 | K-IFRS 1103 사업결합
  explanation: |
    순자산 공정가치 = (4,000+7,000+9,000) - (7,000+5,000) = 20,000 - 12,000 = 8,000
    영업권 = 이전대가 - 순자산 공정가치 = 12,000 - 8,000 = 4,000
  options:
    - text: ₩3,000
    - text: ₩4,000
      correct: true
    - text: ₩5,000
    - text: ₩7,000
    - text: ₩8,000

- year: "2024"
  no: "22"
  type: choice
  question: |
    유형자산의 회계처리에 관한 설명으로 옳은 것은?
  reference: 회계원리 | K-IFRS 1016 유형자산
  explanation: |
    ④ 재평가모형을 적용하는 유형자산의 손상차손은 해당 자산에서 생긴 재평가잉여금에 해당하는 금액까지는 기타포괄손익으로 인식한다. — 옳음.
    ① 의무 이행에 소요될 것으로 최초에 추정되는 원가를 취득 시 비용 처리 — 틀림(자산으로 인식).
    ② 정기적 종합검사원가가 일부 대체되는 것은 장부금액에 포함하지 않는다 — 틀림(포함).
    ③ 차입원가는 발생기간에 비용 인식 — 틀림(적격자산의 경우 자본화).
    ⑤ 상업적 실질이 결여된 교환거래 취득원가 = 제공한 자산의 장부금액.
  options:
    - text: 자산을 해체, 제거하거나 부지를 복구하는 의무를 부담하게 되는 경우 의무 이행에 소요될 것으로 최초에 추정되는 원가를 취득 시 비용으로 처리한다.
    - text: 정기적인 종합검사과정에서 발생하는 원가가 인식기준을 충족하더라도 유형자산의 일부가 대체되는 것은 해당 유형자산의 장부금액에 포함하지 않는다.
    - text: 적격자산의 취득, 건설 또는 생산과 직접 관련된 차입원가는 발생기간에 비용으로 인식하여야 한다.
    - text: 재평가모형을 적용하는 유형자산의 손상차손은 해당 자산에서 생긴 재평가잉여금에 해당하는 금액까지는 기타포괄손익으로 인식한다.
      correct: true
    - text: 상업적 실질이 결여된 교환거래에서 취득한 자산의 취득원가는 제공한 자산의 공정가치로 측정한다.

- year: "2024"
  no: "23"
  type: choice
  question: |
    고객과의 계약에서 생기는 수익에서 설명하는 다음 (   )에 공통으로 들어갈 용어는?
    ○ 수익인식 5단계 : 계약의 식별 → (   )의 식별 → 거래가격을 산정 → 거래가격을 계약 내 (   )에 배분 → (   )의 이행에 따라 수익을 인식
    ○ (   ) : 고객과의 계약에서 구별되는 재화나 용역 또는 실질적으로 서로 같고 고객에게 이전하는 방식도 같은 일련의 구별되는 재화나 용역을 고객에게 이전하기로 한 약속
  reference: 회계원리 | K-IFRS 1115 수행의무
  explanation: |
    K-IFRS 1115 수익인식 5단계에서 빈칸에 공통으로 들어가는 말은 "수행의무"이다.
  options:
    - text: 환불부채
    - text: 계약자산
    - text: 계약부채
    - text: 판매가격
    - text: 수행의무
      correct: true

- year: "2024"
  no: "24"
  type: choice
  question: |
    다음에 해당하는 자본항목은?
    상법의 규정에 따라 자본금의 1/2에 달할 때까지 현금배당액의 1/10 이상을 의무적으로 적립해야 한다.
  reference: 회계원리 | 상법 이익준비금
  explanation: |
    이익준비금: 상법에 따라 자본금의 1/2에 달할 때까지 현금배당액의 1/10 이상을 의무적으로 적립.
    ⑤ 이익준비금
  options:
    - text: 주식발행초과금
    - text: 감자차익
    - text: 자기주식
    - text: 주식할인발행차금
    - text: 이익준비금
      correct: true

- year: "2024"
  no: "25"
  type: choice
  question: |
    기업이 종업원에게 급여를 지급하면서 소득세 등을 원천징수하여 일시적으로 보관하기 위한 계정과목은?
  reference: 회계원리 | 회계처리 계정과목
  explanation: |
    원천징수한 소득세를 일시적으로 보관하는 계정 → 예수금(부채).
  options:
    - text: 예수금
      correct: true
    - text: 선수금
    - text: 선급금
    - text: 미수금
    - text: 미지급금

- year: "2024"
  no: "26"
  type: choice
  question: |
    (주)한국은 20×1년 1월 1일에 상각후원가로 측정하는 액면금액 ₩10,000의 사채(표시이자율 연 5%, 이자는 매년 말 후급, 유효이자율 연 10%, 만기 20×3년 말)를 ₩8,757에 발행하였다. (주)한국이 동 사채의 90%를 20×3년 1월 1일에 ₩9,546을 지급하고 조기상환했을 때, 사채상환손익은? (단, 단수차가 발생할 경우 가장 근사치를 선택한다.)
  reference: 회계원리 | K-IFRS 1032 사채
  explanation: |
    20×1년 초 발행가: ₩8,757 (사채 전체)
    유효이자율법으로 상각:
    20×1년 말: 장부가 = 8,757 + 8,757×10% - 10,000×5% = 8,757 + 875.7 - 500 = 9,132.7
    20×2년 말: 장부가 = 9,132.7 + 9,132.7×10% - 500 = 9,132.7 + 913.27 - 500 = 9,545.97 ≈ 9,546
    20×3년 초(= 20×2년 말) 장부가: ₩9,546 (사채 전체)
    90% 해당 장부가: 9,546 × 90% = 8,591.4
    상환금액: ₩9,546 × 90%... 아니, 상환금액 = ₩9,546 (지급액)
    90% 장부가: 9,546 × 0.9 = 8,591.4
    사채상환손실 = 상환금액 - 장부금액 = 9,546 - 8,591.4 = 954.6 ≈ 손실 ₩955
    답: ④ 손실 ₩955
  options:
    - text: 손익 ₩0
    - text: 손실 ₩541
    - text: 이익 ₩541
    - text: 손실 ₩955
      correct: true
    - text: 이익 ₩955

- year: "2024"
  no: "27"
  type: choice
  question: |
    다음은 (주)한국의 20×1년 재무제표 자료이다. (주)한국의 20×1년 법인세비용차감전순이익은 ₩10,000일 때, 간접법으로 산출한 영업활동현금흐름은?
    ○ 감가상각비 ₩4,000      ○ 매출채권(순액)의 증가 ₩2,000
    ○ 재고자산의 증가  4,000  ○ 매입채무의 감소       2,000
    ○ 유상증자       2,000   ○ 사채의 상환            4,000
  reference: 회계원리 | K-IFRS 1007 현금흐름표
  explanation: |
    간접법 영업활동현금흐름:
    법인세비용차감전순이익: +10,000
    감가상각비(비현금): +4,000
    매출채권 증가: -2,000
    재고자산 증가: -4,000
    매입채무 감소: -2,000
    유상증자: 재무활동 → 제외
    사채상환: 재무활동 → 제외
    영업활동현금흐름 = 10,000 + 4,000 - 2,000 - 4,000 - 2,000 = 6,000
  options:
    - text: ₩6,000
      correct: true
    - text: ₩8,000
    - text: ₩10,000
    - text: ₩12,000
    - text: ₩14,000

- year: "2024"
  no: "28"
  type: choice
  question: |
    금융자산에 해당하지 않는 것은?
  reference: 회계원리 | K-IFRS 1032 금융상품
  explanation: |
    ④ 당기법인세자산은 세금과 관련된 자산으로 금융자산이 아니다(계약상 권리 아님).
    ①②③⑤는 모두 금융자산에 해당.
  options:
    - text: 매출채권
    - text: 투자사채
    - text: 다른 기업의 지분상품
    - text: 당기법인세자산
      correct: true
    - text: 거래상대방에게서 국채를 수취할 계약상의 권리

- year: "2024"
  no: "29"
  type: choice
  question: |
    20×1년 초에 설립된 (주)한국의 유통보통주식수는 10,000주(주당 액면금액 ₩1,000)이고 우선주는 3,000주(배당률 10%, 누적적, 비참가적, 주당 액면금액 ₩1,000)이며, 20×1년에 유통보통주식수의 변동은 없다. 20×1년 당기순이익이 ₩5,000,000일 때, (주)한국의 기본주당순이익은?
  reference: 회계원리 | K-IFRS 1033 주당이익
  explanation: |
    우선주 배당금 = 3,000주 × ₩1,000 × 10% = ₩300,000
    보통주 귀속 순이익 = 5,000,000 - 300,000 = 4,700,000
    기본주당순이익 = 4,700,000 / 10,000 = ₩470
  options:
    - text: ₩385
    - text: ₩400
    - text: ₩470
      correct: true
    - text: ₩485
    - text: ₩500

- year: "2024"
  no: "30"
  type: choice
  question: |
    (주)한국이 은행으로부터 통지받은 은행 예금잔액증명서 상 잔액은 ₩10,000이고, 장부상 당좌예금 잔액과 차이가 있다. 당좌예금계정 잔액의 불일치 원인이 다음과 같을 때, (주)한국의 조정 전 당좌예금 계정 잔액은?
    ○ (주)한국이 거래처에 발행하였으나 은행에서 미인출된 수표      ₩2,000
    ○ (주)한국은 입금처리하였으나 은행에서 미기록한 예금          1,000
    ○ (주)한국에서 회계처리하지 않은 은행수수료                   300
    ○ 타회사가 부담할 수수료를 (주)한국의 계정에서 차감한 은행의 오류  400
    ○ (주)한국에서 회계처리하지 않은 이자비용                    500
  reference: 회계원리 | 은행계정조정
  explanation: |
    은행잔액 조정:
    은행잔액 10,000 - 미인출수표(-2,000) + 미기록예금(+1,000) + 은행오류(+400) = 9,400 (은행 조정 후)
    회사잔액 조정:
    회사잔액(?) + 미기록예금(+1,000) - 은행수수료(-300) - 이자비용(-500) = 9,400
    → 회사잔액 = 9,400 + 300 + 500 - 1,000 = 9,200
    단, 위 은행오류 400은 은행측 조정항목이므로:
    은행 조정후: 10,000 - 2,000 + 1,000 + 400 = 9,400
    회사 조정후: X + 1,000(입금처리됐으므로 이미 포함) - 300 - 500 = 9,400
    X = 9,400 + 300 + 500 = 10,200
    조정 전 (주)한국 당좌예금 = ₩10,200
  options:
    - text: ₩8,600
    - text: ₩9,400
    - text: ₩9,800
    - text: ₩10,000
    - text: ₩10,200
      correct: true

- year: "2024"
  no: "31"
  type: choice
  question: |
    (주)한국은 20×1년 5월 1일 주식A 100주를 취득일의 공정가치인 주당 ₩100에 취득하고 당기손익-공정가치측정 금융자산으로 분류하였다. 20×1년 말과 20×2년 말의 주식A의 공정가치는 다음과 같다.
    구분         20×1년 말    20×2년 말
    주식A 공정가치   ₩120       ₩140
    (주)한국은 20×2년 5월 1일 주식A 50주를 처분일의 공정가치인 주당 ₩110에 처분하고, 나머지 50주는 계속 보유하고 있다. 20×2년 당기순이익에 미치는 영향은?
  reference: 회계원리 | K-IFRS 1109 금융자산
  explanation: |
    당기손익-공정가치측정 금융자산은 공정가치 변동을 당기손익으로 인식.
    20×2년 5월 1일: 50주 처분 시 장부금액 = 50×120 = 6,000, 처분가액 = 50×110 = 5,500
    처분손실: -500
    기말 보유 50주 평가: (140-120)×50 = +1,000
    20×2년 당기순이익 영향 = -500 + 1,000 = +500 (증가)
    답: ③ ₩500 증가
  options:
    - text: 영향 없음
    - text: ₩500 감소
    - text: ₩500 증가
      correct: true
    - text: ₩1,000 감소
    - text: ₩1,000 증가

- year: "2024"
  no: "32"
  type: choice
  question: |
    (주)한국의 20×1년 말 재무상태표에 표시된 현금및현금성자산은 ₩500이다. 다음 자료를 이용할 경우 보통예금은?
    ○ 통화 ₩50        ○ 송금수표 ₩100    ○ 선일자수표 ₩150
    ○ 보통예금 ?       ○ 당좌개설보증금 150  ○ 우편환증서 100
    ○ 양도성예금증서(취득일 20×1년 10월 1일, 만기일 20×2년 1월 10일) 150
  reference: 회계원리 | K-IFRS 1007 현금및현금성자산
  explanation: |
    현금및현금성자산 포함 항목:
    통화(50) + 송금수표(100) + 우편환증서(100) + 보통예금(?)
    선일자수표 → 수취채권, 당좌개설보증금 → 기타금융자산, 양도성예금증서(만기 3개월 초과) → 단기금융상품
    현금성자산 = 50 + 100 + 100 + 보통예금 = 500
    보통예금 = 500 - 250 = 250
  options:
    - text: ₩200
    - text: ₩250
      correct: true
    - text: ₩300
    - text: ₩350
    - text: ₩400

- year: "2024"
  no: "33"
  type: choice
  question: |
    (주)한국의 내년 예상손익자료는 다음과 같다. 연간 생산·판매량이 20% 증가한다면 영업이익은 얼마나 증가하는가?
    ○ 단위당 판매가격 ₩2,000    ○ 변동원가율 70%
    ○ 손익분기점 판매량 300개   ○ 연간 생산·판매량 400개
  reference: 회계원리 | CVP 분석
  explanation: |
    공헌이익률 = 1 - 0.7 = 30%
    단위당 공헌이익 = 2,000 × 30% = 600
    고정원가 = 손익분기점 × 단위당 공헌이익 = 300 × 600 = 180,000
    현재 영업이익 = 400 × 600 - 180,000 = 240,000 - 180,000 = 60,000
    20% 증가 후 판매량 = 480개
    증가 후 영업이익 = 480 × 600 - 180,000 = 288,000 - 180,000 = 108,000
    증가액 = 108,000 - 60,000 = 48,000
  options:
    - text: ₩48,000
      correct: true
    - text: ₩54,000
    - text: ₩56,000
    - text: ₩60,000
    - text: ₩66,000

- year: "2024"
  no: "34"
  type: choice
  question: |
    (주)한국의 20×1년 원가자료는 다음과 같다. 직접노무원가가 기본원가(prime cost)의 40%일 때 기말재공품 금액은?
    ○ 직접재료원가 ₩90,000    ○ 제조간접원가 ₩70,000
    ○ 당기제품제조원가 205,000  ○ 기초재공품   5,000
  reference: 회계원리 | 원가계산
  explanation: |
    기본원가(prime cost) = 직접재료원가 + 직접노무원가
    직접노무원가 = 40% × 기본원가
    → 직접노무원가 / (직접재료원가 + 직접노무원가) = 40%
    → 직접노무원가 = 0.4(90,000 + 직접노무원가)
    → 0.6 × 직접노무원가 = 36,000
    → 직접노무원가 = 60,000
    당기총제조원가 = 90,000 + 60,000 + 70,000 = 220,000
    기말재공품 = 기초재공품 + 당기총제조원가 - 당기제품제조원가
    = 5,000 + 220,000 - 205,000 = 20,000
  options:
    - text: ₩10,000
    - text: ₩20,000
      correct: true
    - text: ₩60,000
    - text: ₩90,000
    - text: ₩110,000

- year: "2024"
  no: "35"
  type: choice
  question: |
    (주)한국은 상품매매업을 영위하고 있다. 20×1년 3분기의 상품매입예산은 다음과 같다.
    구분         7월        8월        9월
    상품매입액(예산) ₩70,000  ₩90,000  ₩80,000
    매월 상품매입은 현금매입 40%와 외상매입 60%로 이루어진다. 매입시점의 현금매입에 대해서는 2%의 할인을 받고 있다. 외상매입의 30%는 매입한 달에 지급하고, 나머지는 그 다음 달에 지급한다. 20×1년 9월의 현금지출예상액은?
  reference: 회계원리 | 예산편성
  explanation: |
    9월 현금지출:
    ① 9월 현금매입 = 80,000 × 40% × (1-2%) = 32,000 × 0.98 = 31,360
    ② 9월 외상매입 당월 지급: 80,000 × 60% × 30% = 14,400
    ③ 8월 외상매입 익월 지급: 90,000 × 60% × 70% = 37,800
    합계 = 31,360 + 14,400 + 37,800 = 83,560
  options:
    - text: ₩78,560
    - text: ₩79,560
    - text: ₩83,560
      correct: true
    - text: ₩85,560
    - text: ₩88,560

- year: "2024"
  no: "36"
  type: choice
  question: |
    (주)한국의 20×1년 제조간접원가 표준 자료는 다음과 같다.
    구분             수량표준    표준배부율
    변동제조간접원가   2시간       ₩5
    고정제조간접원가   2시간        4
    20×1년 제조간접원가의 기준조업도는 2,500직접노무시간, 실제 발생한 직접노무시간은 2,750시간이다. 20×1년 제조간접원가의 조업도차이는 ₩2,000(불리)이었다. 제조간접원가 능률차이는?
  reference: 회계원리 | 표준원가계산 차이분석
  explanation: |
    조업도차이(불리) = 고정제조간접원가 표준배부율 × (기준조업도 - 실제조업도)
    2,000(불리) = 4 × (2,500 - 실제산출물에 대한 표준시간)
    → 표준시간 = 2,500 - 500 = 2,000시간
    능률차이 = (표준시간 - 실제시간) × (변동+고정 표준배부율)
    = (2,000 - 2,750) × (5+4) = -750 × 9 = -6,750 (불리)
    단, 변동제조간접원가 능률차이만:
    = (2,000 - 2,750) × 5 = -3,750 (불리)
    고정제조간접원가 능률차이:
    = (2,000 - 2,750) × 4 = -3,000 (불리)
    총 능률차이 = -3,750 + (-3,000)...
    실제로 "능률차이"는 변동+고정 합산:
    = (표준허용시간 - 실제시간) × (변동+고정)표준배부율
    = (2,000 - 2,750) × 9 = -6,750 불리
    하지만 변동만: (2,000-2,750)×5 = -3,750 불리
    정답⑤ ₩3,750(불리)는 변동제조간접원가 능률차이만 구한 경우.
    답: ⑤ ₩3,750(불리)
  options:
    - text: ₩1,250(유리)
    - text: ₩1,250(불리)
    - text: ₩2,450(유리)
    - text: ₩2,450(불리)
    - text: ₩3,750(불리)
      correct: true

- year: "2024"
  no: "37"
  type: choice
  question: |
    (주)한국은 1개의 보조부문S와 2개의 제조부문 P1과 P2를 통해 제품을 생산하고 있다. 부문공통원가인 화재보험료와 감가상각비는 각 부문의 점유면적을 기준으로 배분한다. 20×1년 6월의 관련자료가 다음과 같을 때 보조부문원가를 배분한 후 제조부문 P1의 부문원가(총액)는?
              보조부문  제조부문         계
                 S      P1     P2
    부문공통원가
    화재보험료                         ₩16,000
    감가상각비                          14,000
    부문개별원가  ₩10,000 ₩15,000 ₩18,000
    점유면적(㎡)    20      30     50    100
    용역수수관계(%)  20      50     30    100
  reference: 회계원리 | 부문별 원가계산
  explanation: |
    1. 부문공통원가 배분(점유면적 기준):
    화재보험료(16,000): S=3,200, P1=4,800, P2=8,000
    감가상각비(14,000): S=2,800, P1=4,200, P2=7,000
    2. 각 부문 합계 (부문개별 + 공통배분):
    S: 10,000 + 3,200 + 2,800 = 16,000
    P1: 15,000 + 4,800 + 4,200 = 24,000
    P2: 18,000 + 8,000 + 7,000 = 33,000
    3. 보조부문S 배분(용역수수 기준, P1:P2 = 50:30):
    P1에 배분: 16,000 × 50/80 = 10,000
    P2에 배분: 16,000 × 30/80 = 6,000
    4. P1 총액: 24,000 + 10,000 = 34,000
  options:
    - text: ₩21,000
    - text: ₩24,000
    - text: ₩28,000
    - text: ₩32,000
    - text: ₩34,000
      correct: true

- year: "2024"
  no: "38"
  type: choice
  question: |
    (주)한국은 20×1년 초에 설립되었다. 20×1년과 20×2년의 생산 및 판매활동은 동일한데 생산량은 500개이고, 판매량은 300개이다. 원가 및 물량흐름은 선입선출법을 적용한다. 20×2년 전부원가계산의 영업이익이 변동원가계산의 영업이익보다 ₩120,000 더 많았다. 20×2년 말 기말제품재고에 포함된 고정제조간접원가는? (단, 재공품은 없다.)
  reference: 회계원리 | 전부원가 vs 변동원가
  explanation: |
    전부원가 영업이익 - 변동원가 영업이익 = 기말재고에 포함된 고정제조간접원가 - 기초재고에 포함된 고정제조간접원가
    생산 500, 판매 300 → 기말재고 200개(매년 동일)
    선입선출법: 기초재고 = 전기 200개 분, 기말재고 = 당기 200개 분
    두 연도의 고정제조간접원가 단위당 = 동일
    → 기말 - 기초 = 0이어야 함...
    하지만 120,000 차이가 발생: 전부-변동 = 재고변동분 × 단위당 고정제조간접원가
    20×1년: 기초재고 0, 기말재고 200개 → 차이 = 200 × 단위당 고정간접
    20×2년: 기초재고 200개(20×1년 단가), 기말재고 200개(20×2년 단가)
    선입선출이므로 20×2년 판매분은 기초재고 200개 + 당기생산 100개
    기말재고 200개는 당기생산분
    20×2년 전부-변동 = 당기 기말재고 포함 고정비 - 기초재고 포함 고정비
    = 200×(20×2년 단위당 고정비) - 200×(20×1년 단위당 고정비)
    두 연도 생산량 동일(500개), 총고정비 동일하다고 보면 단위당 동일 → 차이=0
    문제에서 120,000 차이라고 했으므로... 20×2년 기말재고의 고정제조간접원가를 구함
    20×1년: 전부-변동 = 200개 × F = X (기초재고 없으므로)
    20×2년: 전부-변동 = 120,000 = (200×F_2) - (200×F_1) = 0 이 아님
    → 재계산: 20×2년 기말재고 200개는 20×2년 생산분(단가 F_2)
    20×2년 기초재고 200개는 20×1년 생산분(단가 F_1)
    120,000 = 200×F_2 - 200×F_1
    F_1 = F_2 (동일 조건) → 이상.
    실제로: 전부-변동 영업이익 차이 = 기말재고 증가량 × 단위당 고정제조간접원가
    매년 생산=판매이 아니라 생산500, 판매300이므로 매년 재고 +200
    20×2년 재고 증가분: 0 (이미 평형 상태 500-300=+200, 매년 동일)
    → 전부-변동 차이 = 0이어야 하는데 120,000이라 모순.
    따라서 매년 생산량 500, 판매량 300은 아니고 한 연도만 그런 것.
    20×1년: 생산500, 판매300 → 기말재고200
    20×2년: 생산500, 판매300 → 기초200, 생산500, 판매300, 기말400
    선입선출: 판매 300 = 기초 200 + 당기 100
    기말 400개 = 당기생산 400개
    전부-변동 20×2년 = 400×F_2 - 200×F_1
    같은 고정비라면 F_1=F_2=F
    = 400F - 200F = 200F = 120,000 → F = 600
    기말재고 포함 고정제조간접원가 = 400 × 600 = 240,000
  options:
    - text: ₩210,000
    - text: ₩220,000
    - text: ₩230,000
    - text: ₩240,000
      correct: true
    - text: ₩250,000

- year: "2024"
  no: "39"
  type: choice
  question: |
    (주)한국은 가중평균법으로 종합원가계산을 적용하고 있다. 모든 원가는 공정 전반에 걸쳐 균등하게 발생한다. 20×1년 기초재공품수량은 100개(완성도 60%), 당기착수수량은 1,100개, 당기완성품수량은 900개, 기말재공품수량은 200개(완성도 30%)이다. 20×1년의 완성품환산량 단위당 원가는 ₩187이다. 품질검사는 완성도 40% 시점에서 이루어지며, 검사를 통과한 합격품의 5%를 정상공손으로 간주한다. 정상공손원가를 정상품에 배분한 후의 기말재공품 금액은?
  reference: 회계원리 | 종합원가계산
  explanation: |
    투입 = 기초100 + 착수1,100 = 1,200
    산출 = 완성품900 + 기말200 + 공손X
    X = 1,200 - 900 - 200 = 100개 공손
    품질검사 완성도 40%, 기말재공품 완성도 30% → 기말재공품은 검사 미통과
    정상공손 기준: 합격품의 5% = 900 × 5% = 45개
    비정상공손 = 100 - 45 = 55개
    가중평균법 완성품환산량: 완성품900 + 기말200×30% + 공손100×40% = 900+60+40 = 1,000개
    단위당 원가 ₩187 (이미 주어짐)
    기말재공품 원가(공손 배분 전): 200×30%×187 = 60×187 = 11,220
    정상공손원가 배분: 정상공손원가 = 45×40%×187 = 18×187 = 3,366
    정상공손원가는 완성품과 기말재공품 중 검사 통과한 것에만 배분
    기말재공품은 검사 미통과(완성도 30% < 40%) → 정상공손원가 배분 안 됨
    기말재공품 금액 = 11,220
    답: ① ₩11,220
  options:
    - text: ₩11,220
      correct: true
    - text: ₩11,430
    - text: ₩11,640
    - text: ₩11,810
    - text: ₩11,890

- year: "2024"
  no: "40"
  type: choice
  question: |
    20×1년 초 설립된 (주)한국은 생산된 제품을 당해연도에 모두 판매한다. 20×1년에 제품A 900개를 생산하여 단위당 ₩3,000의 가격으로 판매하였다. 20×1년의 제품A의 원가구조는 다음과 같다.
    ○ 단위당 변동제조원가 ₩800    ○ 고정제조원가(총액) ₩800,000
    ○ 단위당 변동판매관리비  600   ○ 고정판매관리비(총액) 600,000
    20×2년 초 (주)한국의 경영자는 제품A의 제조공정을 개선하려고 한다. 제조공정을 개선하면 고정제조원가는 연간 ₩317,800 증가하고, 직접노무원가는 단위당 ₩100 절감된다. 단위당 변동판매관리비와 판매가격, 고정판매관리비는 20×1년과 동일하다. 20×2년 제품A의 영업이익을 20×1년과 동일하게 유지하기 위한 제품A의 생산·판매수량은? (단, 재공품은 없다.)
  reference: 회계원리 | 특별주문 의사결정
  explanation: |
    20×1년 영업이익 계산:
    매출 = 900 × 3,000 = 2,700,000
    변동원가 = 900 × (800+600) = 900 × 1,400 = 1,260,000
    고정원가 = 800,000 + 600,000 = 1,400,000
    영업이익 = 2,700,000 - 1,260,000 - 1,400,000 = 40,000
    20×2년 조건:
    단위당 변동제조원가 = 800 - 100 = 700
    단위당 변동원가 = 700 + 600 = 1,300
    고정원가 = (800,000+317,800) + 600,000 = 1,717,800
    단위당 공헌이익 = 3,000 - 1,300 = 1,700
    영업이익 = Q × 1,700 - 1,717,800 = 40,000
    Q = (40,000 + 1,717,800) / 1,700 = 1,757,800 / 1,700 = 1,034개
  options:
    - text: 1,021개
    - text: 1,034개
      correct: true
    - text: 1,045개
    - text: 1,073개
    - text: 1,099개

- year: "2024"
  no: "41"
  type: choice
  question: |
    창호 및 부속철물에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 창호공사
  explanation: |
    ⑤ 도어체크(door check)는 피스톤장치가 있어 개폐속도를 조절할 수 있다. — 틀림. 도어체크는 개폐속도 조절이 가능하다. 즉 ⑤가 옳지 않은 진술.
    ① 풍소란은 마중대와 여밈대가 서로 접하는 부분에 방풍 등의 목적으로 사용한다 — 옳음.
    ② 레버토리 힌지는 문이 저절로 닫히지만 15cm 정도 열려있도록 하는 철물 — 옳음.
    ③ 주름문은 도난방지 등의 방법목적으로 사용한다 — 옳음.
    ④ 피봇힌지는 주로 중량문에 사용한다 — 옳음.
  options:
    - text: 풍소란은 마중대와 여밈대가 서로 접하는 부분에 방풍 등의 목적으로 사용한다.
    - text: 레버토리 힌지는 문이 저절로 닫히지만 15cm 정도 열려있도록 하는 철물이다.
    - text: 주름문은 도난방지 등의 방법목적으로 사용한다.
    - text: 피봇힌지는 주로 중량문에 사용한다.
    - text: 도어체크는 피스톤장치가 있지만 개폐속도는 조절할 수 없다.
      correct: true

- year: "2024"
  no: "42"
  type: choice
  question: |
    유리의 종류에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 유리공사
  explanation: |
    ① 강화유리는 판유리를 연화점 이상으로 가열 후 서서히 냉각시켜 얼처리한 유리 — 틀림. 강화유리는 급랭(급속냉각)처리한 유리이다.
    ② 로이유리는 가시광선 투과율을 높인 에너지 절약형 유리 — 옳음.
    ③ 배강도 유리는 절단이 불가능하다 — 옳음.
    ④ 유리블록은 보온, 채광, 의장 등의 효과 — 옳음.
    ⑤ 접합유리는 파손 시 유리파편의 비산을 방지 — 옳음.
  options:
    - text: 강화유리는 판유리를 연화점 이상으로 가열 후 서서히 냉각시켜 열처리한 유리이다.
      correct: true
    - text: 로이유리는 가시광선 투과율을 높인 에너지 절약형 유리이다.
    - text: 배강도 유리는 절단이 불가능하다.
    - text: 유리블록은 보온, 채광, 의장 등의 효과가 있다.
    - text: 접합유리는 파손 시 유리파편의 비산을 방지할 수 있다.

- year: "2024"
  no: "43"
  type: choice
  question: |
    방수공사에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 방수공사
  explanation: |
    ④ 시멘트 액체방수 시 치켜올림 부위의 겹침폭은 30mm 이상으로 한다 — 틀림. 겹침폭은 100mm 이상이 일반적. 30mm는 너무 작다.
    ① 아스팔트 프라이머는 바탕면과 방수층을 밀착시킬 목적으로 사용 — 옳음.
    ② 안방수는 바깥방수에 비해 수압이 작고 얕은 지하실 방수공사에 적합 — 옳음.
    ③ 멤브레인 방수는 불투수성 피막을 형성하는 방수공사 — 옳음.
    ⑤ 백업재는 실링재의 줄눈깊이를 소정의 위치로 유지하기 위해 줄눈에 충전하는 성형재료 — 옳음.
  options:
    - text: 아스팔트 프라이머는 바탕면과 방수층을 밀착시킬 목적으로 사용한다.
    - text: 안방수는 바깥방수에 비해 수압이 작고 얕은 지하실 방수공사에 적합하다.
    - text: 멤브레인 방수는 불투수성 피막을 형성하는 방수공사이다.
    - text: 시멘트 액체방수 시 치켜올림 부위의 겹침폭은 30mm 이상으로 한다.
      correct: true
    - text: 백업재는 실링재의 줄눈깊이를 소정의 위치로 유지하기 위해 줄눈에 충전하는 성형재료이다.

- year: "2024"
  no: "44"
  type: choice
  question: |
    신축성 시트계 방습자재에 해당하는 것을 모두 고른 것은?
    ㄱ. 비닐 필름 방습지          ㄴ. 폴리에틸렌 방습층
    ㄷ. 아스팔트 필름 방습지      ㄹ. 방습층 테이프
  reference: 공동주택시설개론 | 방수공사
  explanation: |
    신축성 시트계 방습자재: 비닐 필름 방습지(ㄱ), 폴리에틸렌 방습층(ㄴ), 방습층 테이프(ㄹ).
    아스팔트 필름 방습지(ㄷ)는 아스팔트계 방습자재이므로 신축성 시트계가 아님.
  options:
    - text: ㄱ, ㄹ
    - text: ㄴ, ㄷ
    - text: ㄱ, ㄴ, ㄹ
      correct: true
    - text: ㄴ, ㄷ, ㄹ
    - text: ㄱ, ㄴ, ㄷ, ㄹ

- year: "2024"
  no: "45"
  type: choice
  question: |
    도장공사에 관한 설명으로 옳은 것은?
  reference: 공동주택시설개론 | 도장공사
  explanation: |
    ③ 도료의 건본품 제출 시 목재 바탕일 경우 100mm × 200mm 크기로 제출한다 — 옳음.
    ① 바니시(varnish)는 일체무늬 등의 도막이 생기도록 만든 에나멜이다 — 틀림(투명도료).
    ② 롤러도장은 붓도장보다 도장 속도가 빠르지만 일정한 도막두께를 유지하기 어렵다 — 틀림.
    ④ 수지는 물이나 용체에 녹지 않는 무채 또는 유채의 분말이다 — 틀림(안료의 설명).
    ⑤ 철재면 바탕 만들기는 일반적으로 가공 장소에서 바탕재 조립 후에 한다 — 틀림(조립 전).
  options:
    - text: 바니시(varnish)는 일체무늬 등의 도막이 생기도록 만든 에나멜이다.
    - text: 롤러도장은 붓도장보다 도장 속도가 느리지만 일정한 도막두께를 유지할 수 있다.
    - text: 도료의 건본품 제출 시 목재 바탕일 경우 100mm × 200mm 크기로 제출한다.
      correct: true
    - text: 수지는 물이나 용체에 녹지 않는 무채 또는 유채의 분말이다.
    - text: 철재면 바탕 만들기는 일반적으로 가공 장소에서 바탕재 조립 후에 한다.

- year: "2024"
  no: "46"
  type: choice
  question: |
    건축적산 및 건적에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 건축적산
  explanation: |
    ④ 공사원가는 일반관리비와 이윤을 포함한다 — 틀림. 공사원가(직접공사비+간접공사비)에는 일반관리비와 이윤이 포함되지 않는다. 공사비 총액에는 포함.
    ① 비계, 거푸집 같은 가설재는 간접재료비에 포함 — 옳음.
    ② 직접노무비에는 현장감독자의 기본급이 포함되지 않는다 — 옳음.
    ③ 개산견적은 과거 유사건물의 건적자료를 참고로 공사비를 개략적으로 산출하는 방법 — 옳음.
    ⑤ 아파트 적산의 경우 단위세대에서 전체로 산출한다 — 옳음.
  options:
    - text: 비계, 거푸집과 같은 가설재는 간접재료비에 포함된다.
    - text: 직접노무비에는 현장감독자의 기본급이 포함되지 않는다.
    - text: 개산견적은 과거 유사건물의 건적자료를 참고로 공사비를 개략적으로 산출하는 방법이다.
    - text: 공사원가는 일반관리비와 이윤을 포함한다.
      correct: true
    - text: 아파트 적산의 경우 단위세대에서 전체로 산출한다.

- year: "2024"
  no: "47"
  type: choice
  question: |
    길이 6m, 높이 2m의 벽체를 두께 1.0B로 쌓을 때 필요한 표준형 시멘트 벽돌의 정미량은? (단, 줄눈너비는 10mm를 기준으로 하고, 모르타르 배합비는 1:3이다.)
  reference: 공동주택시설개론 | 벽돌공사
  explanation: |
    표준형 벽돌 크기: 190×90×57mm, 줄눈 10mm
    1.0B 두께(한 장 쌓기)
    1㎡당 벽돌 매수(1.0B, 줄눈 10mm): (1000/200) × (1000/67) = 5 × 14.93 ≈ 74.63 → 약 75매/㎡
    단, 표준 산출: 1.0B는 1㎡당 74.5매 → 약 75매
    벽체 면적 = 6 × 2 = 12㎡
    정미량 = 12 × 149 = 1,788매 (1.0B, 줄눈 10mm: 149매/㎡는 0.5B 기준)
    실제: 1.0B 두께 기준 = 앞면+뒷면 = 2 × 74.5 = 149매/㎡
    정미량 = 12 × 149 = 1,788매
  options:
    - text: 1,720매
    - text: 1,754매
    - text: 1,788매
      correct: true
    - text: 1,822매
    - text: 1,856매

- year: "2024"
  no: "48"
  type: choice
  question: |
    지반특성 및 지반조사에 관한 설명으로 옳은 것은?
  reference: 공동주택시설개론 | 지반
  explanation: |
    ② 사운딩(sounding)은 로드의 선단에 설치된 저항체를 지중에 넣고 관입, 회전, 인발 등을 통해 토층의 성상을 탐사하는 시험이다 — 옳음.
    ① 액상화는 사질지반이 진동 및 지진 등에 의해 압축저항력을 상실하여 액체와 같이 거동하는 현상 — 틀림(점토지반이 아닌 사질지반).
    ③ 샌드벌킹(sand bulking)은 모래에 물이 배출되어 체적이 축소되는 현상 — 틀림(소량의 수분으로 체적 증가).
    ④ 간극수압은 모래 속에 포함된 물에 의한 하향수압 — 틀림(상향수압 또는 중립응력).
    ⑤ 압밀은 사질지반에서 외력에 의해 공기가 제거되어 체적이 증가 — 틀림(점토지반, 체적감소).
  options:
    - text: 액상화는 점토지반이 진동 및 지진 등에 의해 압축저항력을 상실하여 액체와 같이 거동하는 현상이다.
    - text: 사운딩(sounding)은 로드의 선단에 설치된 저항체를 지중에 넣고 관입, 회전, 인발 등을 통해 토층의 성상을 탐사하는 시험이다.
      correct: true
    - text: 샌드벌킹(sand bulking)은 사질지반의 모래에 물이 배출되어 체적이 축소되는 현상이다.
    - text: 간극수압은 모래 속에 포함된 물에 의한 하향수압을 의미한다.
    - text: 압밀은 사질지반에서 외력에 의해 공기가 제거되어 체적이 증가되는 현상이다.

- year: "2024"
  no: "49"
  type: choice
  question: |
    철근콘크리트 독립기초의 기초판 크기(면적) 결정에 큰 영향을 미치는 것은?
  reference: 공동주택시설개론 | 기초
  explanation: |
    독립기초의 기초판 크기(면적)는 지반의 허용지내력에 의해 결정된다.
    기초면적 = 기둥 하중 / 허용지내력
    ⑤ 허용지내력
  options:
    - text: 허용휩내력
    - text: 허용전단내력
    - text: 허용인장내력
    - text: 허용부착내력
    - text: 허용지내력
      correct: true

- year: "2024"
  no: "50"
  type: choice
  question: |
    철근콘크리트구조에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 철근콘크리트
  explanation: |
    ⑤ 내력벽의 철근배근 간격은 벽두께의 5배 이하, 500mm 이하로 한다 — 틀림. 내력벽 철근 배근 간격은 벽두께의 3배 이하, 450mm 이하가 정확한 기준.
    ① 2방향 슬래브의 경우 단변과 장변의 양 방향으로 하중이 전달된다 — 옳음.
    ② 복근직사각형보의 경우 보 단면의 인장 및 압축 양측에 철근이 배근된다 — 옳음.
    ③ T형보는 보와 슬래브가 일체화되어 슬래브의 일부분이 보의 플랜지를 형성한다 — 옳음.
    ④ 내력벽은 자중과 더불어 상부층의 연직하중을 지지하는 벽체이다 — 옳음.
  options:
    - text: 2방향 슬래브의 경우 단변과 장변의 양 방향으로 하중이 전달된다.
    - text: 복근직사각형보의 경우 보 단면의 인장 및 압축 양측에 철근이 배근된다.
    - text: T형보는 보와 슬래브가 일체화되어 슬래브의 일부분이 보의 플랜지를 형성한다.
    - text: 내력벽은 자중과 더불어 상부층의 연직하중을 지지하는 벽체이다.
    - text: 내력벽의 철근배근 간격은 벽두께의 5배 이하, 500mm 이하로 한다.
      correct: true

- year: "2024"
  no: "51"
  type: choice
  question: |
    철근콘크리트구조의 철근배근에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 철근콘크리트
  explanation: |
    ③ 주철근에 갈고리를 둘 경우 인장철근보다는 압축철근의 정착길이 확보에 더 큰 효과가 있다 — 틀림. 갈고리는 압축철근에는 효과 없고 인장철근의 정착에 효과적이다.
    ① 보부재의 경우 휨모멘트에 의해 주근을 배근하고, 전단력에 의해 스터럽을 배근한다 — 옳음.
    ② 기둥부재의 경우 띠철근과 나선철근은 콘크리트의 횡방향 벌어짐을 구속하는 효과가 있다 — 옳음.
    ④ 독립기초판의 주근은 주로 휨인장응력을 받는 하단에 배근된다 — 옳음.
    ⑤ 보 주근의 2단 배근에서 상하 철근의 순간격은 25mm 이상으로 한다 — 옳음.
  options:
    - text: 보부재의 경우 휨모멘트에 의해 주근을 배근하고, 전단력에 의해 스터럽을 배근한다.
    - text: 기둥부재의 경우 띠철근과 나선철근은 콘크리트의 횡방향 벌어짐을 구속하는 효과가 있다.
    - text: 주철근에 갈고리를 둘 경우 인장철근보다는 압축철근의 정착길이 확보에 더 큰 효과가 있다.
      correct: true
    - text: 독립기초판의 주근은 주로 휨인장응력을 받는 하단에 배근된다.
    - text: 보 주근의 2단 배근에서 상하 철근의 순간격은 25mm 이상으로 한다.

- year: "2024"
  no: "52"
  type: choice
  question: |
    철근콘크리트 구조물의 균열 및 처짐에 관한 설명으로 옳은 것은?
  reference: 공동주택시설개론 | 철근콘크리트
  explanation: |
    ⑤ 1방향 슬래브의 장변방향으로는 건조수축 및 온도변화에 따른 균열방지용 철근을 배근한다 — 옳음.
    ① 보단부의 사인장균열은 압축응력과 휨응력의 조합에 의한 응력으로 발생 — 틀림(전단+휨).
    ② 보단부의 사인장균열을 방지하기 위해 주로 수평철근으로 보강 — 틀림(스터럽 등 경사철근).
    ③ 연직하중을 받는 단순보의 중앙부 상단에서 휨인장응력에 의한 수직방향의 균열이 발생 — 틀림(하단).
    ④ 압축철근비가 클수록 장기처짐은 증가한다 — 틀림(감소).
  options:
    - text: 보단부의 사인장균열은 압축응력과 휨응력의 조합에 의한 응력으로 발생한다.
    - text: 보단부의 사인장균열을 방지하기 위해 주로 수평철근으로 보강한다.
    - text: 연직하중을 받는 단순보의 중앙부 상단에서 휨인장응력에 의한 수직방향의 균열이 발생한다.
    - text: 압축철근비가 클수록 장기처짐은 증가한다.
    - text: 1방향 슬래브의 장변방향으로는 건조수축 및 온도변화에 따른 균열방지용 철근을 배근한다.
      correct: true

- year: "2024"
  no: "53"
  type: choice
  question: |
    구조용 강재에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 구조재료
  explanation: |
    ① 강재의 화학적 성질에서 탄소량이 증가하면 강도는 감소하나, 연성과 용접성은 증가한다 — 틀림. 탄소량 증가 시 강도 증가, 연성·용접성 감소.
    ② SN은 건축구조용 압연강재를 의미한다 — 옳음.
    ③ TMCP강은 극후관의 용접성과 내진성을 개선한 제어열처리강이다 — 옳음.
    ④ 판두께 16mm 이하인 경우 SS275의 항복강도는 275 MPa이다 — 옳음.
    ⑤ 판두께 16mm 초과, 40mm 이하인 경우 SM355의 항복강도는 345 MPa이다 — 옳음.
  options:
    - text: 강재의 화학적 성질에서 탄소량이 증가하면 강도는 감소하나, 연성과 용접성은 증가한다.
      correct: true
    - text: SN은 건축구조용 압연강재를 의미한다.
    - text: TMCP강은 극후관의 용접성과 내진성을 개선한 제어열처리강이다.
    - text: 판두께 16mm 이하인 경우 SS275의 항복강도는 275 MPa이다.
    - text: 판두께 16mm 초과, 40mm 이하인 경우 SM355의 항복강도는 345 MPa이다.

- year: "2024"
  no: "54"
  type: choice
  question: |
    철골구조의 접합에 관한 설명으로 옳은 것은?
  reference: 공동주택시설개론 | 철골구조
  explanation: |
    ② 고장력볼트의 경우 표준볼트장력은 설계볼트장력을 10% 할증한 값으로 한다 — 옳음.
    ① 고장력볼트 F10T-M24의 표준구멍지름은 26mm — 틀림(27mm).
    ③ 플러그용접은 겹침이음에서 전단응력보다는 휨응력을 주로 전달 — 틀림(전단).
    ④ 필릿용접의 유효단면적은 유효목두께의 2배에 유효길이를 곱한 것 — 틀림(유효목두께×유효길이).
    ⑤ 용접을 먼저 한 후 고장력볼트를 시공한 경우 접합부의 내력은 양쪽 접합내력의 합으로 본다 — 틀림(용접내력만).
  options:
    - text: 고장력볼트 F10T-M24의 표준구멍지름은 26mm이다.
    - text: 고장력볼트의 경우 표준볼트장력은 설계볼트장력을 10% 할증한 값으로 한다.
      correct: true
    - text: 플러그용접은 겹침이음에서 전단응력보다는 휨응력을 주로 전달하게 해준다.
    - text: 필릿용접의 유효단면적은 유효목두께의 2배에 유효길이를 곱한 것이다.
    - text: 용접을 먼저 한 후 고장력볼트를 시공한 경우 접합부의 내력은 양쪽 접합내력의 합으로 본다.

- year: "2024"
  no: "55"
  type: choice
  question: |
    건물 구조 형식에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 구조형식
  explanation: |
    ① 건식구조는 물을 사용하지 않는 구조로 일체식구조, 목구조 등이 있다 — 틀림. 건식구조에는 철골구조, 목구조 등이 해당하나 일체식구조는 습식구조(콘크리트).
    ② 막구조는 주로 막이 갖는 인장력으로 저항하는 구조 — 옳음.
    ③ 현수구조는 케이블의 인장력으로 하중을 지지하는 구조 — 옳음.
    ④ 벽식구조는 벽체와 슬래브에 의해 하중이 전달되는 구조 — 옳음.
    ⑤ 플랫 플레이트 슬래브는 보와 지관이 없는 구조 — 옳음.
  options:
    - text: 건식구조는 물을 사용하지 않는 구조로 일체식구조, 목구조 등이 있다.
      correct: true
    - text: 막구조는 주로 막이 갖는 인장력으로 저항하는 구조이다.
    - text: 현수구조는 케이블의 인장력으로 하중을 지지하는 구조이다.
    - text: 벽식구조는 벽체와 슬래브에 의해 하중이 전달되는 구조이다.
    - text: 플랫 플레이트 슬래브는 보와 지관이 없는 구조이다.

- year: "2024"
  no: "56"
  type: choice
  question: |
    고열에 견디는 목적으로 불에 직접 면하는 벽난로 등에 사용하는 벽돌은?
  reference: 공동주택시설개론 | 벽돌공사
  explanation: |
    ② 내화벽돌: 고열에 견디는 목적으로 벽난로, 굴뚝 등 불에 직접 면하는 곳에 사용.
  options:
    - text: 시멘트벽돌
    - text: 내화벽돌
      correct: true
    - text: 오지벽돌
    - text: 아치벽돌
    - text: 경량벽돌

- year: "2024"
  no: "57"
  type: choice
  question: |
    미장공사에 관한 설명으로 옳은 것은?
  reference: 공동주택시설개론 | 미장공사
  explanation: |
    ③ 시멘트 모르타르 바름 시 초벌바름은 부배합, 재벌 및 정벌바름은 빈배합으로 부착력을 확보한다 — 옳음.
    ① 소석회, 돌로마이트 플라스터 등은 수경성 재료 — 틀림(기경성).
    ② 바탕처리 시 살붙임바름은 한꺼번에 두껍게 바르는 것이 좋다 — 틀림(얇게 여러 번).
    ④ 석고 플라스터는 기경성으로 경화속도가 느려 작업시간이 자유롭다 — 틀림(경화속도 빠름).
    ⑤ 셀프레벨링재 사용 시 통풍과 기류를 공급해 건조시간을 단축하여 표면평활도를 높인다 — 틀림(통풍 차단).
  options:
    - text: 소석회, 돌로마이트 플라스터 등은 수경성 재료로서 가수에 의해 경화한다.
    - text: 바탕처리 시 살붙임바름은 한꺼번에 두껍게 바르는 것이 좋다.
    - text: 시멘트 모르타르 바름 시 초벌바름은 부배합, 재벌 및 정벌바름은 빈배합으로 부착력을 확보한다.
      correct: true
    - text: 석고 플라스터는 기경성으로 경화속도가 느려 작업시간이 자유롭다.
    - text: 셀프레벨링재 사용 시 통풍과 기류를 공급해 건조시간을 단축하여 표면평활도를 높인다.

- year: "2024"
  no: "58"
  type: choice
  question: |
    타일공사에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 타일공사
  explanation: |
    ① 자기질 타일은 물기가 있는 곳과 외부에는 사용할 수 없다 — 틀림. 자기질 타일은 흡수율이 낮아 물기 있는 곳과 외부에 적합하다.
    ② 벽체타일이 시공되는 경우 바닥타일은 벽체타일을 먼저 붙인 후 시공한다 — 옳음.
    ③ 접착모르타르의 물시멘트비를 낮추어 동해를 방지한다 — 옳음.
    ④ 줄눈누르기를 충분히 하여 빗물침투를 방지한다 — 옳음.
    ⑤ 접착력 시험은 타일시공 후 4주 이상일 때 실시한다 — 옳음.
  options:
    - text: 자기질 타일은 물기가 있는 곳과 외부에는 사용할 수 없다.
      correct: true
    - text: 벽체타일이 시공되는 경우 바닥타일은 벽체타일을 먼저 붙인 후 시공한다.
    - text: 접착모르타르의 물시멘트비를 낮추어 동해를 방지한다.
    - text: 줄눈누르기를 충분히 하여 빗물침투를 방지한다.
    - text: 접착력 시험은 타일시공 후 4주 이상일 때 실시한다.

- year: "2024"
  no: "59"
  type: choice
  question: |
    지붕 및 홈통공사에 관한 설명으로 옳은 것은?
  reference: 공동주택시설개론 | 지붕공사
  explanation: |
    ④ 수평 거멀접기는 이음 방향이 배수 방향과 평행한 방향으로 설치한다 — 옳음.
    ① 지붕면적이 클수록 물매는 작게 하는 것이 좋다 — 틀림(크게).
    ② 되물매란 경사가 30°일 때의 물매 — 틀림(역구배).
    ③ 지붕 위에 작은 지붕을 설치하는 것은 박공지붕이다 — 틀림(도머).
    ⑤ 장식홈통은 선홈통 하부에 설치 — 틀림(상부).
  options:
    - text: 지붕면적이 클수록 물매는 작게 하는 것이 좋다.
    - text: 되물매란 경사가 30°일 때의 물매를 말한다.
    - text: 지붕 위에 작은 지붕을 설치하는 것은 박공지붕이다.
    - text: 수평 거멀접기는 이음 방향이 배수 방향과 평행한 방향으로 설치한다.
      correct: true
    - text: 장식홈통은 선홈통 하부에 설치되며, 장식기능 이외에 우수방향을 돌리거나 넘쳐흐름을 방지한다.

- year: "2024"
  no: "60"
  type: choice
  question: |
    건축물 주요실의 기본등분포활하중(kN/m²)의 크기가 가장 작은 것은?
  reference: 공동주택시설개론 | 구조설계
  explanation: |
    주요실별 기본등분포활하중 기준:
    ① 공동주택의 공용실: 5kN/m²
    ② 주거용 건축물의 거실: 2kN/m² ← 가장 작음
    ③ 판매장의 상점: 5kN/m²
    ④ 도서관의 서고: 7.5kN/m²
    ⑤ 기계실의 공조실: 6kN/m²
  options:
    - text: 공동주택의 공용실
    - text: 주거용 건축물의 거실
      correct: true
    - text: 판매장의 상점
    - text: 도서관의 서고
    - text: 기계실의 공조실

- year: "2024"
  no: "61"
  type: choice
  question: |
    수도법령상 절수설비와 절수기기의 종류 및 기준에 관한 내용으로 옳은 것은? (단, 공급수압은 98kPa이다.)
  reference: 공동주택시설개론 | 급수설비
  explanation: |
    ① 소변기는 물을 사용하지 않는 것이거나, 사용수량이 2리터 이하인 것 — 옳음.
    ② 공중용 화장실에 설치하는 수도꼭지는 최대토수유량이 1분당 6리터 이하 — 틀림(1분당 5리터 이하).
    ③ 대변기는 사용수량이 9리터 이하인 것 — 틀림(6리터 이하).
    ④ 샤워용 수도꼭지는 최대토수유량이 1분당 9리터 이하 — 틀림(7.5리터 이하).
    ⑤ 대·소변 구분형 대변기는 평균사용수량이 9리터 이하인 것 — 틀림(6리터 이하).
  options:
    - text: 소변기는 물을 사용하지 않는 것이거나, 사용수량이 2리터 이하인 것
      correct: true
    - text: 공중용 화장실에 설치하는 수도꼭지는 최대토수유량이 1분당 6리터 이하인 것
    - text: 대변기는 사용수량이 9리터 이하인 것
    - text: 샤워용 수도꼭지는 해당 수도꼭지에 샤워호스(hose)를 부착한 상태로 측정한 최대토수유량이 1분당 9리터 이하인 것
    - text: 대·소변 구분형 대변기는 평균사용수량이 9리터 이하인 것

- year: "2024"
  no: "62"
  type: choice
  question: |
    급수설비에 관한 설명으로 옳은 것은?
  reference: 공동주택시설개론 | 급수설비
  explanation: |
    ③ 초고층건물의 급수조닝 방식으로 감압밸브 방식이 있다 — 옳음.
    ① 고가수조방식은 타 급수방식에 비해 수질오염 가능성이 낮다 — 틀림(높다).
    ② 수도직결방식은 건물 내 정전 시 급수가 불가능하다 — 틀림(가능).
    ④ 배관의 크로스커넥션을 통해 수질오염을 방지한다 — 틀림(크로스커넥션은 오염 원인).
    ⑤ 동시사용률은 위생기기의 개수가 증가할수록 커진다 — 틀림(작아진다).
  options:
    - text: 고가수조방식은 타 급수방식에 비해 수질오염 가능성이 낮다.
    - text: 수도직결방식은 건물 내 정전 시 급수가 불가능하다.
    - text: 초고층건물의 급수조닝 방식으로 감압밸브 방식이 있다.
      correct: true
    - text: 배관의 크로스커넥션을 통해 수질오염을 방지한다.
    - text: 동시사용률은 위생기기의 개수가 증가할수록 커진다.

- year: "2024"
  no: "63"
  type: choice
  question: |
    부패탱크 방식의 정화조에서 오수의 처리 순서로 옳은 것은?
    ㄱ. 산화조    ㄴ. 소독조    ㄷ. 부패조
  reference: 공동주택시설개론 | 위생설비
  explanation: |
    부패탱크 방식: 부패조(ㄷ) → 산화조(ㄱ) → 소독조(ㄴ)
    답: ④ ㄷ → ㄱ → ㄴ
  options:
    - text: ㄱ → ㄴ → ㄷ
    - text: ㄱ → ㄷ → ㄴ
    - text: ㄴ → ㄷ → ㄱ
    - text: ㄷ → ㄱ → ㄴ
      correct: true
    - text: ㄷ → ㄴ → ㄱ

- year: "2024"
  no: "64"
  type: choice
  question: |
    급수펌프의 회전수를 증가시켜 양수량을 10% 증가시켰을 때, 펌프의 양정과 축동력의 변화로 옳은 것은?
  reference: 공동주택시설개론 | 급수설비
  explanation: |
    펌프의 상사법칙:
    - 양수량(Q)은 회전수(N)에 비례
    - 양정(H)은 회전수²에 비례
    - 축동력(P)은 회전수³에 비례
    양수량 10% 증가: N₂/N₁ = 1.1
    양정: H₂/H₁ = (1.1)² = 1.21 → 21% 증가
    축동력: P₂/P₁ = (1.1)³ = 1.331 ≈ 약 33% 증가
    답: ③ 양정은 21% 증가하고, 축동력은 약 33% 증가한다.
  options:
    - text: 양정은 10% 증가하고, 축동력은 21% 증가한다.
    - text: 양정은 21% 증가하고, 축동력은 10% 증가한다.
    - text: 양정은 21% 증가하고, 축동력은 약 33% 증가한다.
      correct: true
    - text: 양정은 약 33% 증가하고, 축동력은 10% 증가한다.
    - text: 양정은 약 33% 증가하고, 축동력은 21% 증가한다.

- year: "2024"
  no: "65"
  type: choice
  question: |
    급탕설비의 안전장치에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 급탕설비
  explanation: |
    ① 팽창관 도중에는 배관의 손상을 방지하기 위해 감압밸브를 설치한다 — 틀림. 팽창관에는 밸브류를 설치하면 안 된다.
    ② 급탕온도를 일정하게 유지하기 위해 자동온도조절장치를 설치한다 — 옳음.
    ③ 안전밸브는 저장조 등의 내부압력이 증가하면 온수를 배출하여 압력을 낮추는 장치 — 옳음.
    ④ 배관의 신축을 흡수 처리하기 위해 스위블 조인트, 벨로즈형 이음 등을 설치한다 — 옳음.
    ⑤ 팽창탱크의 용량은 급탕 계통 내 전체 수량에 대한 팽창량을 기준으로 산정한다 — 옳음.
  options:
    - text: 팽창관 도중에는 배관의 손상을 방지하기 위해 감압밸브를 설치한다.
      correct: true
    - text: 급탕온도를 일정하게 유지하기 위해 자동온도조절장치를 설치한다.
    - text: 안전밸브는 저장조 등의 내부압력이 증가하면 온수를 배출하여 압력을 낮추는 장치이다.
    - text: 배관의 신축을 흡수 처리하기 위해 스위블 조인트, 벨로즈형 이음 등을 설치한다.
    - text: 팽창탱크의 용량은 급탕 계통 내 전체 수량에 대한 팽창량을 기준으로 산정한다.

- year: "2024"
  no: "66"
  type: choice
  question: |
    배수 배관에서 청소구의 설치 장소로 옳지 않은 것은?
  reference: 공동주택시설개론 | 배수설비
  explanation: |
    ② 배수수평지관의 최하단부 — 틀림. 청소구는 배수수직관의 최하단부에 설치한다. 수평지관의 최하단부가 아니다.
    ① 배수수직관의 최하단부 — 옳음.
    ③ 건물 배수관과 부지 하수관이 접속하는 곳 — 옳음.
    ④ 배관이 45° 이상의 각도로 구부러지는 곳 — 옳음.
    ⑤ 수평관 관경이 100mm 초과 시 직선길이가 30m 이내마다 — 옳음.
  options:
    - text: 배수수직관의 최하단부
    - text: 배수수평지관의 최하단부
      correct: true
    - text: 건물 배수관과 부지 하수관이 접속하는 곳
    - text: 배관이 45° 이상의 각도로 구부러지는 곳
    - text: 수평관 관경이 100mm 초과 시 직선길이가 30m 이내마다

- year: "2024"
  no: "67"
  type: choice
  question: |
    대류난방과 비교한 복사난방에 관한 설명으로 옳은 것을 모두 고른 것은?
    ㄱ. 실내 상하 온도분포의 편차가 작다.
    ㄴ. 배관이 구조체에 매립되는 경우 열매체 누설 시 유지보수가 어렵다.
    ㄷ. 저온수를 이용하는 방식의 경우 일시적인 난방에 효과적이다.
    ㄹ. 실(室)이 개방된 상태에서도 난방 효과가 있다.
  reference: 공동주택시설개론 | 난방설비
  explanation: |
    ㄱ. 복사난방은 상하 온도 편차가 작다 — 옳음.
    ㄴ. 구조체 매립 시 누설 유지보수 어렵다 — 옳음.
    ㄷ. 복사난방은 예열시간이 길어 일시적 난방에 비효과적이다 — 틀림.
    ㄹ. 실이 개방된 상태에서도 복사열로 난방 효과가 있다 — 옳음.
    답: ④ ㄱ, ㄴ, ㄹ
  options:
    - text: ㄱ, ㄴ
    - text: ㄱ, ㄷ
    - text: ㄴ, ㄹ
    - text: ㄱ, ㄴ, ㄹ
      correct: true
    - text: ㄱ, ㄴ, ㄷ, ㄹ

- year: "2024"
  no: "68"
  type: choice
  question: |
    난방방식에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 난방설비
  explanation: |
    ② 온수난방에서 직접환수방식은 역환수방식에 비해 각 방열기에 온수를 균등히 공급할 수 있다 — 틀림. 역환수방식이 균등 공급에 유리하다.
    ① 온수난방은 증기난방에 비해 방열량을 조절하기 쉽다 — 옳음.
    ③ 증기난방은 온수난방에 비해 방열기의 방열면적을 작게 할 수 있다 — 옳음.
    ④ 온수난방은 증기난방에 비해 예열시간이 길다 — 옳음.
    ⑤ 지역난방방식에서 고온수를 열매로 할 경우에는 공동주택 단지 내의 기계실 등에서 열교환을 한다 — 옳음.
  options:
    - text: 온수난방은 증기난방에 비해 방열량을 조절하기 쉽다.
    - text: 온수난방에서 직접환수방식은 역환수방식에 비해 각 방열기에 온수를 균등히 공급할 수 있다.
      correct: true
    - text: 증기난방은 온수난방에 비해 방열기의 방열면적을 작게 할 수 있다.
    - text: 온수난방은 증기난방에 비해 예열시간이 길다.
    - text: 지역난방방식에서 고온수를 열매로 할 경우에는 공동주택 단지 내의 기계실 등에서 열교환을 한다.

- year: "2024"
  no: "69"
  type: choice
  question: |
    난방용 보일러에 관한 설명으로 옳은 것은?
  reference: 공동주택시설개론 | 난방설비
  explanation: |
    ③ 수관보일러는 노통연관보일러에 비해 대규모 시설에 적합하다 — 옳음.
    ① 상용출력은 난방부하, 급탕부하 및 축열부하의 합이다 — 틀림(난방+급탕, 배관 열손실 포함).
    ② 환산증발량은 100℃의 물을 102℃의 증기로 증발시키는 것을 기준 — 틀림(100℃ 포화증기 기준).
    ④ 이코노마이저(economizer)는 보일러 배기가스에서 회수한 열로 연소용 공기를 예열하는 장치 — 틀림(급수 예열).
    ⑤ 저위발열량은 연료 연소 시 발생하는 수증기의 잠열을 포함한 것 — 틀림(고위발열량이 잠열 포함).
  options:
    - text: 상용출력은 난방부하, 급탕부하 및 축열부하의 합이다.
    - text: 환산증발량은 100℃의 물을 102℃의 증기로 증발시키는 것을 기준으로 하여 보일러의 실제증발량을 환산한 것이다.
    - text: 수관보일러는 노통연관보일러에 비해 대규모 시설에 적합하다.
      correct: true
    - text: 이코노마이저(economizer)는 보일러 배기가스에서 회수한 열로 연소용 공기를 예열하는 장치이다.
    - text: 저위발열량은 연료 연소 시 발생하는 수증기의 잠열을 포함한 것이다.

- year: "2024"
  no: "70"
  type: choice
  question: |
    배관에 흐르는 유체의 마찰손실수두에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 배관설비
  explanation: |
    ⑤ 유체의 속도에 비례한다 — 틀림. 마찰손실수두는 유체 속도의 제곱(v²)에 비례한다(Darcy-Weisbach 공식).
    ① 배관의 길이에 비례한다 — 옳음.
    ② 배관의 내경에 반비례한다 — 옳음.
    ③ 중력가속도에 반비례한다 — 옳음.
    ④ 배관의 마찰계수에 비례한다 — 옳음.
  options:
    - text: 배관의 길이에 비례한다.
    - text: 배관의 내경에 반비례한다.
    - text: 중력가속도에 반비례한다.
    - text: 배관의 마찰계수에 비례한다.
    - text: 유체의 속도에 비례한다.
      correct: true

- year: "2024"
  no: "71"
  type: choice
  question: |
    20℃의 물 3kg을 100℃의 증기로 만들기 위해 필요한 열량(kJ)은? (단, 물의 비열은 4.2kJ/kg·K, 100℃ 온수의 증발잠열은 2,257kJ/kg으로 한다.)
  reference: 공동주택시설개론 | 열역학
  explanation: |
    현열(가열): Q₁ = m × c × ΔT = 3 × 4.2 × (100-20) = 3 × 4.2 × 80 = 1,008kJ
    잠열(증발): Q₂ = m × L = 3 × 2,257 = 6,771kJ
    총열량 = 1,008 + 6,771 = 7,779kJ
  options:
    - text: 3,153
    - text: 3,265
    - text: 6,771
    - text: 7,779
      correct: true
    - text: 8,031

- year: "2024"
  no: "72"
  type: choice
  question: |
    급탕설비에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 급탕설비
  explanation: |
    ① 중앙식에서 온수를 빨리 얻기 위해 단관식을 적용한다 — 틀림. 중앙식에서 온수를 빨리 얻으려면 복관식(순환식)을 적용해야 한다.
    ② 중앙식은 국소식(개별식)에 비해 배관에서의 열손실이 크다 — 옳음.
    ③ 대형 건물에는 간접가열식이 직접가열식보다 적합하다 — 옳음.
    ④ 배관의 신축을 고려하여 배관이 벽이나 바닥을 관통하는 경우 슬리브를 사용한다 — 옳음.
    ⑤ 간접가열식은 직접가열식에 비해 저압의 보일러를 적용할 수 있다 — 옳음.
  options:
    - text: 중앙식에서 온수를 빨리 얻기 위해 단관식을 적용한다.
      correct: true
    - text: 중앙식은 국소식(개별식)에 비해 배관에서의 열손실이 크다.
    - text: 대형 건물에는 간접가열식이 직접가열식보다 적합하다.
    - text: 배관의 신축을 고려하여 배관이 벽이나 바닥을 관통하는 경우 슬리브를 사용한다.
    - text: 간접가열식은 직접가열식에 비해 저압의 보일러를 적용할 수 있다.

- year: "2024"
  no: "73"
  type: choice
  question: |
    배수수직관 내·압력변동을 방지하기 위해 배수수직관과 통기수직관을 연결하는 통기관은?
  reference: 공동주택시설개론 | 통기설비
  explanation: |
    결합통기관: 배수수직관과 통기수직관을 연결하여 배수수직관 내의 압력변동을 방지하는 통기관.
  options:
    - text: 결합통기관
      correct: true
    - text: 공용통기관
    - text: 각개통기관
    - text: 루프통기관
    - text: 신정통기관

- year: "2024"
  no: "74"
  type: choice
  question: |
    건축물의 피난·방화구조 등의 기준에 관한 규칙상 피난용승강기의 설치기준의 일부이다. ( )에 들어갈 내용으로 옳은 것은?
    제30조(피난용승강기의 설치기준)
    4. 피난용승강기 전용 예비전원
    가. 정전시 피난용승강기, 기계실, 승강장 및 폐쇄회로 텔레비전 등의 설비를 작동할 수 있는 별도의 예비전원 설비를 설치할 것
    나. 가목에 따른 예비전원은 초고층 건축물의 경우에는 (ㄱ) 이상, 준초고층 건축물의 경우에는 (ㄴ) 이상 작동이 가능한 용량일 것
  reference: 공동주택시설개론 | 소방·방재설비
  explanation: |
    초고층 건축물: 2시간 이상, 준초고층 건축물: 1시간 이상
    답: ④ ㄱ: 2시간, ㄴ: 1시간
  options:
    - text: "ㄱ: 30분, ㄴ: 1시간"
    - text: "ㄱ: 1시간, ㄴ: 30분"
    - text: "ㄱ: 2시간, ㄴ: 30분"
    - text: "ㄱ: 2시간, ㄴ: 1시간"
      correct: true
    - text: "ㄱ: 3시간, ㄴ: 30분"

- year: "2024"
  no: "75"
  type: choice
  question: |
    지능형 홈네트워크 설비 설치 및 기술기준에서 명시하고 있는 원격검침시스템의 검침정보가 아닌 것은?
  reference: 공동주택시설개론 | 홈네트워크
  explanation: |
    원격검침시스템의 검침정보: 전력, 가스, 수도, 난방
    출입(⑤)은 원격검침의 대상이 아니다.
  options:
    - text: 전력
    - text: 가스
    - text: 수도
    - text: 난방
    - text: 출입
      correct: true

- year: "2024"
  no: "76"
  type: choice
  question: |
    도시가스사업법령상 도시가스설비에 관한 내용으로 옳은 것은?
  reference: 공동주택시설개론 | 가스설비
  explanation: |
    ② 지하매설배관은 최고사용압력이 지압인 배관은 황색으로, 중압 이상인 배관은 붉은색으로 도색하여야 한다 — 옳음.
    ① 가스계량기와 전기개폐기 및 전기점멸기와의 거리는 30cm 이상 — 틀림(60cm 이상).
    ③ 가스계량기와 화기 사이에 유지하여야 하는 거리는 1.5m 이상 — 틀림(2m 이상).
    ④ 가스계량기와 절연조치를 하지 아니한 전선과의 거리는 10cm 이상 — 틀림(15cm 이상).
    ⑤ 가스배관 호칭지름 13mm 미만의 것에는 2m마다 고정 장치 — 틀림(1m마다).
  options:
    - text: 가스계량기와 전기개폐기 및 전기점멸기와의 거리는 30cm 이상의 거리를 유지하여야 한다.
    - text: 지하매설배관은 최고사용압력이 지압인 배관은 황색으로, 중압 이상인 배관은 붉은색으로 도색하여야 한다.
      correct: true
    - text: 가스계량기와 화기(그 시설 안에서 사용하는 자체화기는 제외한다) 사이에 유지하여야 하는 거리는 1.5m 이상으로 하여야 한다.
    - text: 가스계량기와 절연조치를 하지 아니한 전선과의 거리는 10cm 이상의 거리를 유지하여야 한다.
    - text: 가스배관은 움직이지 않도록 고정 부착하는 조치를 하되 그 호칭지름이 13mm 미만의 것에는 2m마다 고정 장치를 설치하여야 한다.

- year: "2024"
  no: "77"
  type: choice
  question: |
    옥내소화전설비의 화재안전성능기준상 배관에 관한 내용이다. ( )에 들어갈 내용으로 옳은 것은?
    옥내소화전설비의 배관을 연결송수관설비와 겸용하는 경우 주배관은 구경 (ㄱ) 밀리미터 이상, 방수구로 연결되는 배관의 구경은 (ㄴ)밀리미터 이상의 것으로 해야 한다.
  reference: 공동주택시설개론 | 소방설비
  explanation: |
    연결송수관설비 겸용 옥내소화전설비: 주배관 구경 100mm 이상, 방수구 연결 배관 65mm 이상.
    답: ④ ㄱ: 100, ㄴ: 45 — 아니면 ⑤ ㄱ: 100, ㄴ: 65
    정답표에서 Q77 = 5번
    답: ⑤ ㄱ: 100, ㄴ: 65
  options:
    - text: "ㄱ: 60, ㄴ: 40"
    - text: "ㄱ: 65, ㄴ: 40"
    - text: "ㄱ: 65, ㄴ: 45"
    - text: "ㄱ: 100, ㄴ: 45"
    - text: "ㄱ: 100, ㄴ: 65"
      correct: true

- year: "2024"
  no: "78"
  type: choice
  question: |
    공동주택의 화재안전성능기준에 관한 내용으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 소방설비
  explanation: |
    ⑤ 아파트등의 세대 내 스프링클러헤드를 설치하는 경우 천장·반자·천장과 반자사이·덕트·선반등의 각 부분으로부터 하나의 스프링클러헤드까지의 수평거리는 3.2미터 이하로 해야 한다 — 틀림. 공동주택 세대 내 스프링클러 수평거리 기준은 2.3m 이하.
    ① 소화기는 바닥면적 100제곱미터마다 1단위 이상 — 옳음.
    ② 주거용 주방자동소화장치 설치 기준 — 옳음.
    ③ 비상방송설비 확성기 음성입력 2와트 이상 — 옳음.
    ④ 세대 내 거실에 연기감지기 설치 — 옳음.
  options:
    - text: 소화기는 바닥면적 100제곱미터 마다 1단위 이상의 능력단위를 기준으로 설치해야 한다.
    - text: 주거용 주방자동소화장치는 아파트등의 주방에 열원(가스 또는 전기)의 종류에 적합한 것으로 설치하고, 열원을 차단할 수 있는 차단장치를 설치해야 한다.
    - text: 아파트등의 경우 실내에 설치하는 비상방송설비의 확성기 음성입력은 2와트 이상이어야 한다.
    - text: 세대 내 거실(취침용도로 사용될 수 있는 통상적인 방 및 거실을 말한다)에는 연기감지기를 설치해야 한다.
    - text: 아파트등의 세대 내 스프링클러헤드를 설치하는 경우 천장·반자·천장과 반자사이·덕트·선반등의 각 부분으로부터 하나의 스프링클러헤드까지의 수평거리는 3.2미터 이하로 해야 한다.
      correct: true

- year: "2024"
  no: "79"
  type: choice
  question: |
    열관류저항이 3.5m²·K/W인 기존 벽체에 열전도율 0.04W/m·K인 두께 60mm의 단열재를 보강하였다. 이 때 단열이 보강된 벽체의 열관류율(W/m²·K)은?
  reference: 공동주택시설개론 | 건축환경
  explanation: |
    단열재 열저항 = 두께/열전도율 = 0.06/0.04 = 1.5m²·K/W
    보강 후 총 열저항 = 3.5 + 1.5 = 5.0m²·K/W
    열관류율 = 1/5.0 = 0.20W/m²·K
  options:
    - text: 0.15
    - text: 0.20
      correct: true
    - text: 0.25
    - text: 0.30
    - text: 0.35

- year: "2024"
  no: "80"
  type: choice
  question: |
    조명설비에 관한 설명으로 옳은 것은?
  reference: 공동주택시설개론 | 전기설비
  explanation: |
    ③ 밝은 곳에서 어두운 곳으로 들어갈 때 동공이 확대되어 감광도가 높아지는 현상을 암순응이라고 한다 — 옳음.
    ① 광도는 광원에서 발산하는 빛의 양을 의미하며, 단위는 루멘(lm)을 사용한다 — 틀림(광속의 설명).
    ② 어떤 물체의 색깔이 태양광 아래에서 보이는 색과 동일한 색으로 인식될 경우, 그 광원의 연색지수를 Ra50으로 한다 — 틀림(Ra100).
    ④ 수은등은 메탈할라이드등보다 효율과 연색성이 좋다 — 틀림(메탈할라이드등이 더 좋음).
    ⑤ 코브조명은 천장을 비추어 현휘를 방지할 수 있는 직접조명 방식이다 — 틀림(간접조명).
  options:
    - text: 광도는 광원에서 발산하는 빛의 양을 의미하며, 단위는 루멘(lm)을 사용한다.
    - text: 어떤 물체의 색깔이 태양광 아래에서 보이는 색과 동일한 색으로 인식될 경우, 그 광원의 연색지수를 Ra50으로 한다.
    - text: 밝은 곳에서 어두운 곳으로 들어갈 때 동공이 확대되어 감광도가 높아지는 현상을 암순응이라고 한다.
      correct: true
    - text: 수은등은 메탈할라이드등보다 효율과 연색성이 좋다.
    - text: 코브조명은 천장을 비추어 현휘를 방지할 수 있는 직접조명 방식이다.
`,iy=`# 2024년 제27회 주택관리사보 1차 2교시 (민법 Q1-40)

- year: "2024"
  no: "1"
  type: choice
  question: |
    민법의 법원(法源)에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙
  options:
    - text: 일반적으로 승인된 국제법규가 민사에 관한 것이면 민법의 법원이 될 수 있다.
    - text: 민사에 관한 대통령의 긴급재정명령은 민법의 법원이 될 수 없다.
      correct: true
    - text: 법원(法院)은 관습법에 관한 당사자의 주장이 없어도 직권으로 이를 확정할 수 있다.
    - text: 법원(法院)은 관습법이 헌법에 위반되는지 여부를 판단할 수 있다.
    - text: 사실인 관습은 사적자치가 인정되는 분야에서 법률행위 해석기준이 될 수 있다.

- year: "2024"
  no: "2"
  type: choice
  question: |
    형성권이 아닌 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙
  options:
    - text: 계약의 해제권
    - text: 법률행위의 취소권
    - text: 점유자의 유익비상환청구권
      correct: true
    - text: 매매의 일방예약완결권
    - text: 토지임차인의 지상물매수청구권

- year: "2024"
  no: "3"
  type: choice
  question: |
    신의성실의 원칙과 그 파생원칙에 관한 설명으로 옳은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙
  options:
    - text: 권리의 행사와 의무의 이행은 신의에 좇아 성실히 하여야 한다.
      correct: true
    - text: 권리를 남용한 경우 그 권리는 언제나 소멸한다.
    - text: 신의성실의 원칙에 반하는지의 여부는 법원이 직권으로 판단할 수 없다.
    - text: 신의성실의 원칙은 사법관계에만 적용되고, 공법관계에는 적용될 여지가 없다.
    - text: 사정변경의 원칙에서 사정은 계약의 기초가 된 일방당사자의 주관적 사정을 의미한다.

- year: "2024"
  no: "4"
  type: choice
  question: |
    민법상 자연인의 능력에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙
  options:
    - text: 법원은 인정사망이나 실종선고에 의하지 않고 경험칙에 의거하여 사람의 사망사실을 인정할 수 없다.
      correct: true
    - text: 의사능력의 유무는 구체적인 법률행위와 관련하여 개별적으로 판단되어야 한다.
    - text: 의사무능력을 이유로 법률행위의 무효를 주장하는 자는 의사무능력에 대하여 증명책임을 부담한다.
    - text: 의사무능력을 이유로 법률행위가 무효로 된 경우, 의사무능력자는 그 행위로 인해 받은 이익이 현존하는 한도에서 상환할 책임이 있다.
    - text: 태아가 불법행위로 인해 사산된 경우, 태아는 가해자에 대하여 자신의 생명침해로 인한 손해배상을 청구할 수 없다.

- year: "2024"
  no: "5"
  type: choice
  question: |
    부재자의 재산관리에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙
  options:
    - text: 법원이 선임한 재산관리인은 법정대리인이다.
    - text: 부재자는 성질상 자연인에 한하고 법인은 해당하지 않는다.
    - text: 법원이 선임한 재산관리인의 권한초과행위에 대한 법원의 허가는 사후적으로 그 행위를 추인하는 방법으로는 할 수 없다.
      correct: true
    - text: 재산관리인을 정한 부재자의 생사가 분명하지 아니한 경우, 그 재산관리인이 권한을 넘는 행위를 할 때에는 법원의 허가를 얻어야 한다.
    - text: 법원의 부재자 재산관리인 선임 결정이 취소된 경우, 그 취소의 효력은 장래에 향하여서만 생긴다.

- year: "2024"
  no: "6"
  type: choice
  question: |
    행위능력에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙
  options:
    - text: 가정법원은 성년후견 개시의 심판을 할 때 본인의 의사를 고려하여야 한다.
    - text: 가정법원은 성년후견 개시의 청구가 있더라도 필요하다면 한정후견을 개시할 수 있다.
    - text: 가정법원은 피한정후견인이 한정후견인의 동의를 받아야 하는 행위의 범위를 정할 수 있다.
    - text: 가정법원은 특정후견의 심판을 하는 경우에는 특정후견의 기간 또는 사무의 범위를 정하여야 한다.
    - text: 가정법원은 본인의 의사에 반하더라도 특정사무에 관한 후원의 필요가 있으면 특정후견 심판을 할 수 있다.
      correct: true

- year: "2024"
  no: "7"
  type: choice
  question: |
    민법상 비영리사단법인의 정관의 필요적 기재사항이 아닌 것은?
  reference: 민법 | 총칙
  options:
    - text: 목적
    - text: 명칭
    - text: 사무소의 소재지
    - text: 사원자격의 득실에 관한 규정
    - text: 이사회의 구성에 관한 규정
      correct: true

- year: "2024"
  no: "8"
  type: choice
  question: |
    민법상 비영리법인의 해산 및 청산에 관한 설명으로 옳은 것은?
  reference: 민법 | 총칙
  options:
    - text: 재단법인은 사원이 없게 되거나 총회의 결의로도 해산한다.
    - text: 해산한 법인의 재산은 정관으로 지정한 자에게 귀속하고, 정관에 정함이 없으면 출연자에게 귀속한다.
    - text: 해산한 법인은 청산의 목적범위내에서만 권리가 있고 의무를 부담한다.
      correct: true
    - text: 청산인은 현존사무의 종결, 채권의 추심 및 채무의 변제, 잔여재산의 인도만 할 수 있다.
    - text: 청산인은 알고 있는 채권자에게 채권신고를 최고하여야 하고, 최고를 받은 그 채권자가 채권신고를 하지 않으면 청산으로부터 제외하여야 한다.

- year: "2024"
  no: "9"
  type: choice
  question: |
    민법상 비영리법인에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙
  options:
    - text: 법인은 법률의 규정에 의함이 아니면 성립하지 못한다.
    - text: 감사의 임면에 관한 규정은 정관의 필요적 기재사항이므로 감사의 성명과 주소는 법인의 등기사항이다.
      correct: true
    - text: 법인과 이사의 이익이 상반하는 사항에 관하여는 그 이사는 대표권이 없다.
    - text: 사단법인의 사원의 지위는 정관에 별도의 정함이 있으면 상속될 수 있다.
    - text: 재단법인의 목적을 달성할 수 없는 경우, 설립자는 주무관청의 허가를 얻어 설립의 취지를 참작하여 그 목적에 관한 정관규정을 변경할 수 있다.

- year: "2024"
  no: "10"
  type: choice
  question: |
    법인 아닌 사단 및 재단에 관한 설명으로 옳은 것을 모두 고른 것은? (다툼이 있으면 판례에 따름)
    ㄱ. 총유물에 관한 보존행위는 특별한 사정이 없는 한 법인 아닌 사단의 사원 각자가 할 수 있다.
    ㄴ. 법인 아닌 재단은 법인격이 인정되지 않지만, 대표자 또는 관리인이 있는 경우에는 민사소송의 당사자능력은 인정된다.
    ㄷ. 공동주택의 입주자대표회의는 동별 세대수에 비례하여 선출되는 동별 대표자를 구성원으로 하는 법인 아닌 사단에 해당한다.
    ㄹ. 민법은 법인 아닌 재단의 재산 소유를 단독소유로 규정하고 있으므로, 법인 아닌 재단 자체의 명의로 부동산등기를 할 수 있다.
  reference: 민법 | 총칙
  options:
    - text: ㄱ, ㄴ
    - text: ㄱ, ㄹ
    - text: ㄴ, ㄷ
      correct: true
    - text: ㄱ, ㄷ, ㄹ
    - text: ㄴ, ㄷ, ㄹ

- year: "2024"
  no: "11"
  type: choice
  question: |
    동산과 부동산에 관한 설명으로 옳은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙
  options:
    - text: 건물은 토지와 별개의 독립한 동산이며, 이는 민법이 명문으로 규정하고 있다.
    - text: 지하에 매장되어 있는 미채굴 광물인 금(金)에는 토지의 소유권이 미치지 않는다.
      correct: true
    - text: 토지에 식재된 「입목에 관한 법률」상의 입목은 토지와 별개의 동산이다.
    - text: 지하수의 일종인 온천수는 토지와 별개의 부동산이다.
    - text: 토지는 질권의 객체가 될 수 있다.

- year: "2024"
  no: "12"
  type: choice
  question: |
    물건에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙
  options:
    - text: 권리의 객체는 물건에 한정된다.
      correct: true
    - text: 사람은 재산권의 객체가 될 수 없으나, 사람의 일정한 행위는 재산권의 객체가 될 수 있다.
    - text: 사람의 유체·유골은 매장·관리·제사·공양의 대상이 될 수 있는 유체물로서, 분묘에 안치되어 있는 선조의 유체·유골은 그 제사주재자에게 승계된다.
    - text: 반려동물은 민법 규정의 해석상 물건에 해당한다.
    - text: 자연력도 물건이 될 수 있으나, 배타적 지배를 할 수 있는 등 관리할 수 있어야 한다.

- year: "2024"
  no: "13"
  type: choice
  question: |
    사회질서에 반하는 법률행위에 해당하는 것을 모두 고른 것은? (다툼이 있으면 판례에 따름)
    ㄱ. 양도소득세의 회피 및 투기의 목적으로 자신 앞으로 소유권이전등기를 하지 아니하고 미등기인 채로 매매계약을 체결한 경우
    ㄴ. 보험계약자가 다수의 보험계약을 통하여 보험금을 부정취득할 목적으로 보험계약을 체결한 경우
    ㄷ. 전통사찰의 주지직을 거액의 금품을 대가로 양도·양수하기로 하는 약정이 있음을 알고도 이를 방조한 상태에서 한 종교법인의 주지임명행위
  reference: 민법 | 총칙
  options:
    - text: ㄱ
    - text: ㄴ
      correct: true
    - text: ㄱ, ㄷ
    - text: ㄴ, ㄷ
    - text: ㄱ, ㄴ, ㄷ

- year: "2024"
  no: "14"
  type: choice
  question: |
    대리에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙
  options:
    - text: 민법상 조합은 법인격이 없으므로 조합대리의 경우에는 반드시 조합원 전원의 성명을 표시하여 대리행위를 하여야 한다.
      correct: true
    - text: 매매계약을 체결할 대리권을 수여받은 대리인이 상대방으로부터 매매대금을 지급받은 경우, 특별한 사정이 없는 한 이를 본인에게 전달하지 않더라도 상대방의 대금지급의무는 소멸한다.
    - text: 임의대리의 경우, 대리권 수여의 원인이 된 법률관계가 기간만료로 종료되었다면 원칙적으로 그 시점에 대리권도 소멸한다.
    - text: 매매계약의 체결과 이행에 관하여 포괄적으로 대리권을 수여받은 대리인은 특별한 사정이 없는 한 상대방에 대하여 약정된 매매대금지급기일을 연기하여 줄 권한도 가진다.
    - text: 대여금의 영수권한만을 위임받은 대리인이 그 대여금 채무의 일부를 면제하기 위하여는 본인의 특별수권이 필요하다.

- year: "2024"
  no: "15"
  type: choice
  question: |
    불공정한 법률행위에 관한 설명으로 옳지 않은 것을 모두 고른 것은? (다툼이 있으면 판례에 따름)
    ㄱ. 공경매에 있어서도 불공정한 법률행위에 관한 민법 제104조가 적용된다.
    ㄴ. 급부와 반대급부가 현저히 균형을 잃은 법률행위는 궁박, 경솔 또는 무경험으로 인해 이루어진 것으로 추정된다.
    ㄷ. 대리인이 한 법률행위에 관하여 불공정한 법률행위가 문제되는 경우에 무경험은 대리인을 기준으로 판단하여야 한다.
    ㄹ. 대물변제예약의 경우, 대차의 목적물가격과 대물변제의 목적물가격이 불균형한지 여부는 원칙적으로 대물변제 예약 당시를 표준으로 결정한다.
  reference: 민법 | 총칙
  options:
    - text: ㄱ, ㄴ
    - text: ㄴ, ㄷ
    - text: ㄱ, ㄴ, ㄹ
      correct: true
    - text: ㄱ, ㄷ, ㄹ
    - text: ㄴ, ㄷ, ㄹ

- year: "2024"
  no: "16"
  type: choice
  question: |
    표현대리에 관한 설명으로 옳은 것을 모두 고른 것은? (다툼이 있으면 판례에 따름)
    ㄱ. 표현대리가 성립하여 본인이 이행책임을 지는 경우, 상대방에게 과실이 있더라도 과실상계의 법리가 유추적용되지 않는다.
    ㄴ. 권한을 넘는 표현대리규정은 법정대리의 경우에도 적용된다.
    ㄷ. 대리인의 권한을 넘는 행위가 범죄를 구성하는 경우에는 권한을 넘는 표현대리의 법리는 적용될 여지가 없다.
  reference: 민법 | 총칙
  options:
    - text: ㄱ
    - text: ㄷ
    - text: ㄱ, ㄴ
      correct: true
    - text: ㄴ, ㄷ
    - text: ㄱ, ㄴ, ㄷ

- year: "2024"
  no: "17"
  type: choice
  question: |
    취소할 수 있는 법률행위에 관한 취소권자의 이의 보류 없는 행위로서 '법정추인' 사유에 해당하지 않는 것은?
  reference: 민법 | 총칙
  options:
    - text: 경개
    - text: 담보의 제공
    - text: 계약의 해제
      correct: true
    - text: 전부나 일부의 이행
    - text: 취소할 수 있는 법률행위로 취득한 권리의 양도

- year: "2024"
  no: "18"
  type: choice
  question: |
    통정허위표시에 기초하여 새로운 법률상 이해관계를 맺은 제3자에 해당하는 경우를 모두 고른 것은? (다툼이 있으면 판례에 따름)
    ㄱ. 가장소비대차에서 대주의 계약상 지위를 이전받은 자
    ㄴ. 가장채권을 보유하고 있는 자가 파산선고를 받은 경우의 파산관재인
    ㄷ. 가장전세권설정계약에 의하여 형성된 법률관계로 생긴 전세금반환채권을 가압류한 채권자
  reference: 민법 | 총칙
  options:
    - text: ㄱ
    - text: ㄴ
    - text: ㄱ, ㄷ
    - text: ㄴ, ㄷ
      correct: true
    - text: ㄱ, ㄴ, ㄷ

- year: "2024"
  no: "19"
  type: choice
  question: |
    甲은 乙 소유의 X토지에 관하여 乙과 매매계약을 체결하였다. 이에 관한 설명으로 옳은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙
  options:
    - text: 甲이 乙에 의하여 유발된 동기의 착오로 매매계약을 체결한 경우, 甲은 체결 당시 그 동기를 표시한 경우에 한하여 그 계약을 취소할 수 있다.
    - text: 甲이 착오를 이유로 매매계약을 취소하려는 경우, 乙이 이를 지지하려면 甲의 중대한 과실을 증명하여야 한다.
      correct: true
    - text: X의 시가에 대한 甲의 착오는 특별한 사정이 없는 한 법률행위의 중요부분에 대한 착오에 해당한다.
    - text: 乙이 甲의 중도금 지급채무 불이행을 이유로 매매계약을 적법하게 해제한 경우, 甲은 그 계약내용에 착오가 있었더라도 이를 이유로 취소권을 행사할 여지가 없다.
    - text: 법률행위 내용의 중요부분의 착오가 되기 위해서는 특별한 사정이 없는 한 착오에 빠진 甲이 그로 인하여 경제적 불이익을 입어야 하는 것이 아니다.

- year: "2024"
  no: "20"
  type: choice
  question: |
    사기·강박의 의사표시에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙
  options:
    - text: 교환계약의 당사자가 자기 소유 목적물의 시가를 묵비한 것은 특별한 사정이 없는 한 기망행위가 아니다.
    - text: 매수인의 대리인이 매도인을 기망하여 매도인과 매매계약을 체결한 경우, 매수인이 그 대리인의 기망사실을 알 수 없었더라도 매도인은 사기를 이유로 의사표시를 취소할 수 있다.
    - text: 양수인의 사기로 의사표시를 한 부동산의 양도인이 제3자에 대하여 사기에 의한 의사표시의 취소를 주장하는 경우, 제3자는 특별한 사정이 없는 한 자신의 선의를 증명해야 한다.
      correct: true
    - text: 매매계약에 있어서 사기에 기한 취소권과 매도인의 담보책임이 경합하는 경우, 매도인으로부터 기망당한 매수인은 사기를 이유로 의사표시를 취소할 수 있다.
    - text: 강박에 의하여 의사결정의 자유가 완전히 박탈된 상태에서 이루어진 의사표시는 무효이다.

- year: "2024"
  no: "21"
  type: choice
  question: |
    법률행위의 부관에 관한 설명으로 옳지 않은 것은?
  reference: 민법 | 총칙
  options:
    - text: 정지조건있는 법률행위는 특별한 사정이 없는 한 그 조건이 성취한 때로부터 그 효력이 생긴다.
    - text: 해제조건있는 법률행위는 특별한 사정이 없는 한 그 조건이 성취한 때로부터 그 효력을 잃는다.
    - text: 법률행위의 조건이 선량한 풍속 기타 사회질서에 위반한 것인 때에는 그 법률행위는 무효로 한다.
    - text: 시기(始期)있는 법률행위는 그 기한이 도래한 때로부터 그 효력이 소멸한다.
      correct: true
    - text: 기한의 이익은 이를 포기할 수 있지만, 상대방의 이익을 해하지 못한다.

- year: "2024"
  no: "22"
  type: choice
  question: |
    소멸시효에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙
  options:
    - text: 채권 및 소유권은 10년간 행사하지 아니하면 소멸시효가 완성한다.
      correct: true
    - text: 지역권은 20년간 행사하지 아니하면 소멸시효가 완성한다.
    - text: 금전채무의 이행지체로 인하여 발생하는 지연손해금은 3년의 단기소멸시효가 적용되지 않는다.
    - text: 이자채권이라도 1년 이내의 정기로 지급하기로 한 것이 아니면 3년의 단기소멸시효가 적용되지 않는다.
    - text: 상행위로 인하여 발생한 상품 판매 대금채권은 3년의 단기소멸시효가 적용된다.

- year: "2024"
  no: "23"
  type: choice
  question: |
    추가적인 조치가 없더라도 소멸시효 중단의 효력이 발생하는 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙
  options:
    - text: 채권자의 승소 확정판결
      correct: true
    - text: 최고
    - text: 재산명시명령의 송달
    - text: 이행청구 의사가 표명된 소송고지
    - text: 내용증명우편에 의한 이행청구

- year: "2024"
  no: "24"
  type: choice
  question: |
    소멸시효에 관한 설명으로 옳은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙
  options:
    - text: 소멸시효 중단사유인 채무의 승인은 의사표시에 해당한다.
    - text: 시효중단의 효력있는 승인에는 상대방의 권리에 관한 처분의 능력이나 권한있음을 요하지 아니한다.
      correct: true
    - text: 소멸시효 이익의 포기사유인 채무의 묵시적 승인은 관념의 통지에 해당한다.
    - text: 시효완성 전에 채무의 일부를 변제한 경우에는 그 수액에 관하여 다툼이 없는 한 채무승인의 효력이 있어 채무 전부에 관하여 소멸시효 이익 포기의 효력이 발생한다.
    - text: 채무자가 담보 목적의 가등기를 설정하여 주는 것은 채무의 승인에 해당하므로, 그 가등기가 계속되고 있는 동안 그 피담보채권에 대한 소멸시효는 진행하지 않는다.

- year: "2024"
  no: "25"
  type: choice
  question: |
    청구권보전을 위한 가등기에 관한 설명으로 옳은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 물권법
  options:
    - text: 소유권이전등기청구권 보전을 위한 가등기가 있는 경우, 소유권이전등기를 청구할 어떤 법률관계가 있다고 추정된다.
    - text: 가등기된 소유권이전등기청구권은 타인에게 양도될 수 없다.
    - text: 가등기에 기하여 본등기가 마쳐진 경우, 본등기에 의한 물권변동의 효력은 가등기한 때로 소급하여 발생한다.
    - text: 가등기 후에 제3자에게 소유권이전등기가 이루어진 경우, 가등기권리자는 가등기 당시의 소유명의인이 아니라 현재의 소유명의인에게 본등기를 청구하여야 한다.
    - text: 가등기권리자는 가등기에 기하여 무효인 중복된 소유권보존등기의 말소를 구할 수 없다.
      correct: true

- year: "2024"
  no: "26"
  type: choice
  question: |
    자주점유에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 물권법
  options:
    - text: 자주점유는 소유자와 동일한 지배를 하려는 의사를 가지고 하는 점유를 의미한다.
    - text: 매매계약이 무효가 되는 사정이 있음을 알지 못하고 부동산을 매수한 자의 점유는 후일 그 매매가 무효로 되면 그 점유의 성질이 타주점유로 변한다.
      correct: true
    - text: 동산의 무주물선점에 의한 소유권취득은 자주점유인 경우에 인정된다.
    - text: 무허가 건물 부지가 타인의 소유라는 사정을 알면서 그 건물만을 매수한 경우, 특별한 사정이 없는 한 매수인의 그 부지에 대한 자주점유는 인정되지 않는다.
    - text: 타주점유자가 자신의 명의로 소유권이전등기를 마친 것만으로는 점유시킨 자에 대하여 소유의 의사를 표시한 것으로 인정되지 않으므로 자주점유로 전환되었다고 볼 수 없다.

- year: "2024"
  no: "27"
  type: choice
  question: |
    물권적 청구권에 관한 설명으로 옳은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 물권법
  options:
    - text: 지상권을 설정한 토지소유자는 그 토지에 대한 불법점유자에 대하여 물권적 청구권을 행사할 수 없다.
    - text: 점유를 상실하여 현실적으로 점유하고 있지 아니한 불법점유자에 대하여 소유자는 그 소유물의 인도를 청구할 수 있다.
    - text: 소유권을 상실한 전(前)소유자가 그 물건의 양수인에게 인도의무를 부담하는 경우, 제3자인 불법점유자에 대하여 소유권에 기한 물권적 청구권을 행사할 수 있다.
    - text: 소유자는 소유권을 현실적으로 방해하지 않고 그 방해를 할 염려있는 행위를 하는 자에 대하여도 그 예방을 청구할 수 있다.
      correct: true
    - text: 지역권자는 지역권의 행사를 방해하는 자에게 승역지의 반환청구를 할 수 있다.

- year: "2024"
  no: "28"
  type: choice
  question: |
    공유에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 물권법
  options:
    - text: 공유자는 그 지분권을 다른 공유자의 동의없이 담보로 제공할 수 있다.
    - text: 공유자 중 1인이 다른 공유자의 동의없이 그 공유 토지의 특정부분을 매도하여 타인 명의로 소유권이전등기가 마쳐졌다면 그 등기는 전부무효이다.
      correct: true
    - text: 공유자가 1년 이상 그 지분비율에 따른 공유물의 관리비용 등의 의무이행을 지체한 경우, 다른 공유자는 상당한 가액으로 그 지분을 매수할 수 있다.
    - text: 공유물의 소수지분권자가 다른 공유자와 협의없이 공유물의 일부를 독점적으로 점유·사용하고 있는 경우, 다른 소수지분권자는 공유물의 보존행위로서 공유물의 인도를 청구할 수 없다.
    - text: 공유자들이 공유물의 무단점유자에게 가지는 차임상당의 부당이득반환채권은 특별한 사정이 없는 한 가분채권에 해당한다.

- year: "2024"
  no: "29"
  type: choice
  question: |
    지상권과 관련하여 인정되지 않는 것을 모두 고른 것은? (다툼이 있으면 판례에 따름)
    ㄱ. 지상물과 지상권의 분리처분          ㄴ. 지료 없는 지상권
    ㄷ. 지상권의 법정갱신                   ㄹ. 수목의 소유를 위한 구분지상권
  reference: 민법 | 물권법
  options:
    - text: ㄱ, ㄴ
    - text: ㄱ, ㄹ
    - text: ㄴ, ㄷ
    - text: ㄴ, ㄹ
    - text: ㄷ, ㄹ
      correct: true

- year: "2024"
  no: "30"
  type: choice
  question: |
    전세권에 관한 설명으로 옳은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 물권법
  options:
    - text: 전세목적물의 인도는 전세권의 성립요건이다.
    - text: 존속기간의 만료로 토지전세계약이 종료되면 그 계약을 원인으로 한 전세권설정등기 절차의 이행청구권은 소멸한다.
      correct: true
    - text: 전세권이 존속하는 동안 전세권을 존속시키로 하면서 전세금반환채권만을 전세권과 분리하여 확정적으로 양도하는 것은 허용된다.
    - text: 전세권이 존속하는 동안 목적물의 소유권이 이전되는 경우, 전세권자와 구 소유자 간의 전세권 관계가 신 소유자에게 이전되는 것은 아니다.
    - text: 전세금은 현실적으로 수수되어야 하므로 임차보증금채권으로 전세금 지급에 갈음할 수 없다.

- year: "2024"
  no: "31"
  type: choice
  question: |
    甲 소유 X주택의 공사수급인 乙이 공사대금채권을 담보하기 위하여 X에 관하여 적법하게 유치권을 행사하고 있다. 이에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 물권법
  options:
    - text: 乙이 X에 계속 거주하며 사용하는 것은 특별한 사정이 없는 한 적법하다.
    - text: 乙은 X에 관하여 경매를 신청할 수 있으나 매각대금으로부터 우선변제를 받을 수는 없다.
    - text: 甲의 X에 관한 소유물반환청구의 소에 대하여 乙이 유치권의 항변을 하는 경우, 법원은 상환이행판결을 한다.
    - text: 乙이 X의 점유를 침탈당한 경우, 1년 내에 점유회수의 소를 제기하여 승소하면 점유를 회복하지 않더라도 유치권은 회복된다.
      correct: true
    - text: 乙이 X의 점유를 침탈당한 경우, 점유침탈자에 대한 유치권 소멸을 원인으로 한 손해배상청구권은 점유를 침탈당한 날부터 1년 내에 행사할 것을 요하지 않는다.

- year: "2024"
  no: "32"
  type: choice
  question: |
    저당권의 효력이 미치는 피담보채권의 범위에 속하는 것은? (근저당은 고려하지 않고, 이해관계 있는 제3자가 존재함)
  reference: 민법 | 물권법
  options:
    - text: 등기된 금액을 초과하는 원본
    - text: 지당물의 보존비용
    - text: 지당물의 하자로 인한 손해배상
    - text: 등기된 손해배상예정액
      correct: true
    - text: 원본의 이행기일 경과 후 1년분을 넘는 지연배상

- year: "2024"
  no: "33"
  type: choice
  question: |
    매매의 예약에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 채권법
  options:
    - text: 매매의 일방예약은 예약완결권자가 매매를 완결할 의사를 표시하는 때에 매매의 효력이 생긴다.
    - text: 예약목적물인 부동산을 인도받은 경우, 예약완결권은 제척기간의 경과로 인하여 소멸하지 않는다.
      correct: true
    - text: 예약완결권을 재판상 행사하는 경우, 그 의사표시가 담긴 소장 부본이 제척기간 내에 상대방에게 송달되면 적법하게 예약완결권을 행사하였다고 볼 수 있다.
    - text: 매매예약 완결의 의사표시 전에 목적물이 멸실된 경우, 매매예약 완결의 의사표시를 하여도 매매의 효력은 발생하지 않는다.
    - text: 예약완결권의 제척기간 도과 여부는 법원이 직권으로 조사하여 재판에 고려하여야 한다.

- year: "2024"
  no: "34"
  type: choice
  question: |
    채권의 효력에 관한 설명으로 옳지 않은 것은?
  reference: 민법 | 채권법
  options:
    - text: 채무자는 귀책사유가 없으면 민법 제390조의 채무불이행에 따른 손해배상책임을 지지 않는다.
    - text: 채무자의 법정대리인이 채무자를 위하여 채무를 이행하는 경우, 법정대리인의 고의나 과실은 채무자의 고의나 과실로 본다.
    - text: 채무이행의 불확정한 기한이 있는 경우에는 채무자는 기한이 도래함을 안 때로부터 지체책임이 있다.
    - text: 특별한 사정으로 인한 손해는 채무자가 그 사정을 알았거나 알 수 있었을 때에 한하여 배상의 책임이 있다.
    - text: 채무가 채무자의 법률행위를 목적으로 한 경우, 채무자가 이를 이행하지 않으면 채권자는 채무자의 비용으로 제3자에게 이를 하게 할 것을 법원에 청구할 수 있다.
      correct: true

- year: "2024"
  no: "35"
  type: choice
  question: |
    불가분채무에 해당하지 않는 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 채권법
  options:
    - text: 건물을 공동으로 상속한 상속인들의 건물철거의무
    - text: 자동차를 공유하는 매도인들의 매수인에 대한 자동차인도의무
    - text: 임대목적물을 공유하고 있는 공동임대인의 보증금반환채무
    - text: 공동임차인의 임대인에 대한 임차물반환의무
      correct: true
    - text: 공유 토지에 수목이 부합되어 이익을 얻은 토지공유자들의 제3자에 대한 부당이득반환채무

- year: "2024"
  no: "36"
  type: choice
  question: |
    임대인의 동의가 있는 전대차에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 채권법
  options:
    - text: 전차인은 전대차계약으로 전대인에 대하여 부담하는 의무 이상으로 임대인에게 의무를 지지 않고 동시에 임대차계약으로 임차인이 임대인에 대하여 부담하는 의무 이상으로 임대인에게 의무를 지지 않는다.
    - text: 전차인은 전대차의 차임지급시기 이후 전대인에게 차임을 지급한 것으로 임대인에게 대항할 수 있다.
    - text: 전차인이 전대차의 차임지급시기 이전에 전대인에게 차임을 지급한 경우, 임대인의 차임청구 전에 그 차임지급시기가 도래한 때에는 임대인에게 대항할 수 있다.
    - text: 건물전차인은 임대차 및 전대차의 기간이 동시에 만료되고 건물이 현존하는 경우, 특별한 사정이 없는 한 임대인에 대하여 이전 전대차와 동일한 조건으로 임대할 것을 청구할 수 있다.
      correct: true
    - text: 임대차계약이 해지의 통고로 인하여 종료된 경우, 임대인은 전차인에 대하여 그 사유를 통지하지 아니하면 해지로써 전차인에게 대항하지 못한다.

- year: "2024"
  no: "37"
  type: choice
  question: |
    도급에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 채권법
  options:
    - text: 공사도급계약의 경우, 특별한 사정이 없는 한 수급인은 제3자를 사용하여 일을 완성할 수 있다.
    - text: 수급인이 완공기한 내에 공사를 완성하지 못한 채 완공기한을 넘겨 도급계약이 해제된 경우, 그 지체상금의 발생 시기는 완공기한 다음 날이다.
    - text: 도급인이 파산선고를 받은 때에는 파산관재인은 도급계약을 해제할 수 있다.
    - text: 보수 일부를 선급하기로 하는 특약이 있는 경우, 도급인이 선급금 지급을 지체한 기간만큼은 수급인이 지급하여야 하는 지체상금의 발생기간에서 공제된다.
    - text: 하자확대손해로 인한 수급인의 손해배상채무와 도급인의 공사대금채무는 동시이행 관계가 인정되지 않는다.
      correct: true

- year: "2024"
  no: "38"
  type: choice
  question: |
    해제에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 채권법
  options:
    - text: 매도인의 소유권이전등기의무가 매수인의 귀책사유에 의해 이행불능이 된 경우, 매수인은 이를 이유로 계약을 해제할 수 있다.
      correct: true
    - text: 부수적 채무의 불이행을 이유로 계약을 해제하기 위해서는 그로 인하여 계약의 목적을 달성할 수 없거나 특별한 약정이 있어야 한다.
    - text: 소제기로써 계약해제권을 행사한 후 나중에 그 소송을 취하한 때에도 그 행사의 효력에는 영향이 없다.
    - text: 당사자의 일방 또는 쌍방이 수인인 경우, 해제권이 당사자 1인에 대하여 소멸한 때에는 다른 당사자에 대하여도 소멸한다.
    - text: 일방 당사자의 계약위반을 이유로 계약이 해제된 경우, 계약을 위반한 당사자도 당해 계약이 상대방의 해제로 소멸되었음을 들어 그 이행을 거절할 수 있다.

- year: "2024"
  no: "39"
  type: choice
  question: |
    부당이득에 관한 설명으로 옳은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 채권법
  options:
    - text: 불법도박채무에 대하여 양도담보의 명목으로 소유권이전등기를 해주는 것은 불법원인급여에 해당하지 않는다.
    - text: 부당이득반환채무는 이행의 기한이 없는 채무로서 이행청구 후 상당한 기간이 경과하면 지체책임이 있다.
    - text: 수익자가 부당이득을 얻기 위하여 비용을 지출한 경우, 그 비용은 수익자가 반환하여야 할 이득의 범위에서 공제되지 않는다.
    - text: 채무없는 자가 착오로 인하여 변제한 경우에 그 변제가 도의관념에 적합한 때에도 그 반환을 청구할 수 있다.
    - text: 불법원인급여가 인정되어 부당이득반환청구가 불가능한 경우, 특별한 사정이 없는 한 그 불법의 원인에 가공한 상대방에게 불법행위에 의한 손해배상청구권도 행사할 수 없다.
      correct: true

- year: "2024"
  no: "40"
  type: choice
  question: |
    甲 소유의 X창고에 몰래 들어가 함께 놀던 책임능력 있는 17세 동갑인 乙, 丙, 丁이 공동으로 X에 부설된 기계를 고장 냈으며, 그에 따라 甲에게 300만원의 손해가 발생하였다. 이에 관한 설명으로 옳은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 채권법
  options:
    - text: 乙, 丙, 丁이 甲에 대한 손해배상채무를 면하려면 스스로 고의나 과실이 없다는 것을 증명해야 한다.
    - text: 과실비율이 50%인 乙이 甲에게 300만원을 배상한 경우, 乙은 丙과 丁에게 구상권을 행사할 수 없다.
    - text: 乙, 丙, 丁의 과실비율이 동일한 경우, 丙은 甲에게 100만원의 손해배상채무만을 부담한다.
    - text: 甲이 丁의 친권자 A의 丁에 대한 감독의무 위반과 甲의 손해 사이에 상당인과관계를 증명하면, 甲은 A에 대해 일반불법행위에 따른 손해배상책임을 물을 수 있다.
      correct: true
    - text: 甲의 부주의를 이용하여 乙, 丙, 丁이 고의로 기계를 고장 낸 경우, 甲의 부주의를 이유로 한 과실상계가 적용된다.
`,cy=`# 2024년 제27회 주택관리사보 2차시험
# 주택관리관계법규(객관식) Q1-24 / 공동주택관리실무(객관식) Q25-48
# 주택관리관계법규(주관식) Q49-64 / 공동주택관리실무(주관식) Q65-80

- year: "2024"
  no: "1"
  type: choice
  question: |
    주택법령상 복리시설에 해당하는 것을 모두 고른 것은?
    ㄱ. 어린이놀이터          ㄴ. 다중생활시설          ㄷ. 유치원
    ㄹ. 주차장               ㅁ. 경로당
  reference: 주택관리관계법규(객관식) - 주택법
  options:
    - text: ㄱ, ㄴ, ㄹ
    - text: ㄱ, ㄴ, ㅁ
    - text: ㄱ, ㄷ, ㅁ
      correct: true
    - text: ㄴ, ㄷ, ㄹ
    - text: ㄷ, ㄹ, ㅁ

- year: "2024"
  no: "2"
  type: choice
  question: |
    주택법상 용어의 정의로 옳지 않은 것은?
  reference: 주택관리관계법규(객관식) - 주택법
  options:
    - text: "\\"주택\\"이란 세대의 구성원이 장기간 독립된 주거생활을 할 수 있는 구조로 된 건축물의 전부 또는 일부 및 그 부속토지를 말한다."
    - text: "\\"도시형 생활주택\\"이란 300세대 미만의 국민주택규모에 해당하는 주택으로서 대통령령으로 정하는 주택을 말한다."
    - text: "\\"장수명 주택\\"이란 구조적으로 오랫동안 유지·관리될 수 있는 내구성을 갖추고, 입주자의 필요에 따라 내부 구조를 쉽게 변경할 수 있는 가변성과 수리 용이성 등이 우수한 주택을 말한다."
    - text: "\\"간선시설\\"이란 도로·상하수도·전기시설·가스시설·통신시설·지역난방시설 등을 말한다."
      correct: true
    - text: "\\"건강친화형 주택\\"이란 건강하고 쾌적한 실내환경의 조성을 위하여 실내공기의 오염물질 등을 최소화할 수 있도록 대통령령으로 정하는 기준에 따라 건설된 주택을 말한다."

- year: "2024"
  no: "3"
  type: choice
  question: |
    주택법령상 주택조합의 가입 철회 및 가입비등의 반환에 관한 설명으로 옳지 않은 것은?
  reference: 주택관리관계법규(객관식) - 주택법
  options:
    - text: 청약 철회를 서면으로 하는 경우에는 청약 철회의 의사를 표시한 서면을 발송한 다음 날에 그 효력이 발생한다.
      correct: true
    - text: 주택조합의 가입을 신청한 자는 가입비등을 예치한 날부터 30일 이내에 주택조합 가입에 관한 청약을 철회할 수 있다.
    - text: 모집주체는 가입비등을 예치한 날부터 30일이 지난 경우 예치기관의 장에게 가입비등의 지급을 요청할 수 있다.
    - text: 모집주체는 주택조합의 가입을 신청한 자가 청약 철회를 한 경우 청약 철회 의사가 도달한 날부터 7일 이내에 예치기관의 장에게 가입비등의 반환을 요청하여야 한다.
    - text: 예치기관의 장은 정보통신망을 이용하여 가입비등의 예치·지급 및 반환 등에 필요한 업무를 수행할 수 있다.

- year: "2024"
  no: "4"
  type: choice
  question: |
    주택법령상 주택상환사채에 관한 설명으로 옳지 않은 것은?
  reference: 주택관리관계법규(객관식) - 주택법
  options:
    - text: 한국토지주택공사는 주택상환사채를 발행할 수 있다.
    - text: 주택상환사채를 발행하려는 자는 주택상환사채발행계획을 수립하여 국토교통부장관의 승인을 받아야 한다.
    - text: 「주택법」에 따라 등록사업자의 등록이 말소되면 등록사업자가 발행한 주택상환사채는 그 효력을 상실한다.
      correct: true
    - text: 등록사업자가 발행할 수 있는 주택상환사채의 규모는 최근 3년간의 연평균 주택건설호수 이내로 한다.
    - text: 국토교통부장관은 주택상환사채발행계획을 승인하였을 때에는 주택상환사채발행 대상 지역을 관할하는 시·도지사에게 그 내용을 통보하여야 한다.

- year: "2024"
  no: "5"
  type: choice
  question: |
    주택법령상 주택건설공사에 대한 감리자의 업무에 해당하는 것을 모두 고른 것은?
    ㄱ. 시공자가 설계도서에 맞게 시공하는지 여부의 확인
    ㄴ. 시공자가 사용하는 건축자재가 관계 법령에 따른 기준에 맞는 건축자재인지 여부의 확인
    ㄷ. 예정공정표보다 공사가 지연된 경우 대책의 검토 및 이행 여부의 확인
    ㄹ. 시공계획·예정공정표 및 시공도면 등의 검토·확인
  reference: 주택관리관계법규(객관식) - 주택법
  options:커
    - text: ㄱ, ㄴ, ㄷ
    - text: ㄱ, ㄴ, ㄹ
    - text: ㄱ, ㄷ, ㄹ
    - text: ㄴ, ㄷ, ㄹ
    - text: ㄱ, ㄴ, ㄷ, ㄹ
      correct: true

- year: "2024"
  no: "6"
  type: choice
  question: |
    공동주택관리법령상 입주자대표회의에 관한 설명으로 옳지 않은 것은?
  reference: 주택관리관계법규(객관식) - 공동주택관리법
  options:
    - text: 동별 대표자 선거구는 2개 동 이상으로 묶거나 통로나 층별로 구획하여 정할 수 있다.
    - text: 입주자인 동별 대표자 중에서 회장 후보자가 없는 경우로서 선출 전에 전체 입주자 과반수의 서면동의를 얻더라도 사용자인 동별 대표자는 회장이 될 수 없다.
      correct: true
    - text: 입주자대표회의에는 회장 1명, 감사 2명 이상, 이사 1명 이상의 임원을 두어야 한다.
    - text: 입주자대표회의의 임원 선출을 위한 선거관리위원회 위원장은 위원 중에서 호선한다.
    - text: 입주자대표회의는 공동주택 관리방법의 제안에 관하여 입주자대표회의 구성원 과반수의 찬성으로 의결한다.

- year: "2024"
  no: "7"
  type: choice
  question: |
    공동주택관리법령상 관리규약 등에 관한 설명으로 옳은 것은?
  reference: 주택관리관계법규(객관식) - 공동주택관리법
  options:
    - text: 관리규약은 입주자등의 지위를 승계한 사람에 대하여는 그 효력이 없다.
    - text: 사업주체는 공동주택의 관리 또는 사용에 관하여 준거가 되는 관리규약의 준칙을 정하여야 한다.
    - text: 의무관리대상 전환 공동주택의 관리인이 관리규약의 제정 신고를 하지 아니하는 경우에는 입주자등의 10분의 1 이상이 연서하여 신고할 수 있다.
      correct: true
    - text: 공동주택 층간소음의 범위와 기준은 국토교통부와 행정안전부의 공동부령으로 정한다.
    - text: 의무관리대상 공동주택의 입주자대표회의는 동별 대표자를 선출하는 등 공동주택의 관리와 관련한 의사결정에 대하여 서면의 방법을 우선적으로 이용하도록 노력하여야 한다.

- year: "2024"
  no: "8"
  type: choice
  question: |
    공동주택관리법령상 의무관리대상 공동주택에서 관리비와 구분하여 징수하여야 하는 비용을 모두 고른 것은?
    ㄱ. 장기수선충당금          ㄴ. 승강기유지비
    ㄷ. 냉방·난방시설의 청소비  ㄹ. 위탁관리수수료
  reference: 주택관리관계법규(객관식) - 공동주택관리법
  options:
    - text: ㄱ
      correct: true
    - text: ㄱ, ㄴ
    - text: ㄷ, ㄹ
    - text: ㄴ, ㄷ, ㄹ
    - text: ㄱ, ㄴ, ㄷ, ㄹ

- year: "2024"
  no: "9"
  type: choice
  question: |
    공동주택관리법령상 시설관리에 관한 설명으로 옳지 않은 것은?
  reference: 주택관리관계법규(객관식) - 공동주택관리법
  options:
    - text: 공동주택 중 분양되지 아니한 세대의 장기수선충당금은 사업주체가 부담한다.
    - text: 장기수선계획 조정은 관리주체가 조정안을 작성하고, 입주자대표회의가 의결하는 방법으로 한다.
    - text: 의무관리대상 공동주택의 관리주체는 「공동주택관리법」에 따른 안전점검 결과보고서를 기록·보관·유지하여야 한다.
    - text: 건설임대주택을 분양전환한 이후 관리업무를 인계하기 전까지의 장기수선충당금 요율은 「민간임대주택에 관한 특별법 시행령」 또는 「공공주택 특별법 시행령」에 따른 특별수선충당금 적립요율에 따른다.
    - text: 의무관리대상 공동주택의 관리주체는 세대별로 설치된 연탄가스배출기에 관한 안전관리계획을 수립하여야 한다.
      correct: true

- year: "2024"
  no: "10"
  type: choice
  question: |
    공동주택관리법령상 하자담보책임 및 하자보수에 관한 설명으로 옳지 않은 것은?
  reference: 주택관리관계법규(객관식) - 공동주택관리법
  options:
    - text: 「주택법」에 따른 리모델링을 수행한 시공자는 공동주택의 하자에 대하여 수급인의 담보책임을 진다.
    - text: 공동주택의 내력구조부별 하자에 대한 담보책임기간은 10년이다.
    - text: 공동주택의 마감공사 하자에 대한 담보책임기간은 2년이다.
    - text: 전유부분의 담보책임기간은 「건축법」에 따른 공동주택의 사용승인일부터 기산한다.
      correct: true
    - text: 하자보수를 실시한 사업주체는 하자보수가 완료되면 즉시 그 보수결과를 하자보수를 청구한 입주자대표회의등 또는 임차인등에 통보하여야 한다.

- year: "2024"
  no: "11"
  type: choice
  question: |
    건축법령상 용도별 건축물의 종류에 관한 설명으로 옳지 않은 것은?
  reference: 주택관리관계법규(객관식) - 건축법
  options:
    - text: 동물 전용의 장례식장은 '장례시설'이다.
    - text: 주택으로 쓰는 1개 동의 바닥면적 합계가 660제곱미터 이하이고 층수가 4개 층 이하인 주택은 '연립주택'이다.
      correct: true
    - text: 단란주점으로서 제2종 근린생활시설에 해당하지 아니하는 것은 '위락시설'이다.
    - text: 안마시술소와 노래연습장은 같은 건축물에 해당 용도로 쓰는 바닥면적의 합계가 150제곱미터를 초과하더라도 '제2종 근린생활시설'이다.
    - text: 층수가 3개 층 이하인 주택이더라도 주택으로 쓰는 1개 동의 바닥면적의 합계가 660제곱미터를 초과하면 '다가구주택'이 아니다.

- year: "2024"
  no: "12"
  type: choice
  question: |
    건축법상 건축법 적용 제외 건축물이 아닌 것은?
  reference: 주택관리관계법규(객관식) - 건축법
  options:
    - text: 고속도로 통행료 징수시설
    - text: 철도의 선로 부지에 있는 플랫폼
    - text: 궤도의 선로 부지에 있는 운전보안시설
    - text: 「자연유산의 보존 및 활용에 관한 법률」에 따라 지정된 임시지정명승
    - text: 「산업집적활성화 및 공장설립에 관한 법률」에 따른 공장의 용도가 아닌 건축물의 대지에 설치하는 것으로서 이동이 쉬운 컨테이너를 이용한 간이창고
      correct: true

- year: "2024"
  no: "13"
  type: choice
  question: |
    건축법령상 건축물과 분리하여 축조할 때 특별자치시장·특별자치도지사 또는 시장·군수·구청장에게 신고를 해야 하는 공작물이 아닌 것은? (단, 특례 및 조례는 고려하지 않음)
  reference: 주택관리관계법규(객관식) - 건축법
  options:
    - text: 높이 3미터의 첨탑
      correct: true
    - text: 주거지역에 설치하는 높이 8미터의 통신용 철탑
    - text: 높이 6미터의 「신에너지 및 재생에너지 개발·이용·보급 촉진법」에 따른 태양에너지를 이용하는 발전설비
    - text: 높이 7미터의 굴뚝
    - text: 높이 9미터의 고가수조

- year: "2024"
  no: "14"
  type: choice
  question: |
    건축법령상 피난시설로서 건축물로부터 바깥쪽으로 나가는 출구를 설치하여야 하는 건축물이 아닌 것은? (단, 특례 및 조례는 고려하지 않음)
  reference: 주택관리관계법규(객관식) - 건축법
  options:
    - text: 문화 및 집회시설(전시장 및 동·식물원만 해당한다)
      correct: true
    - text: 승강기를 설치하여야 하는 건축물
    - text: 연면적이 5천 제곱미터 이상인 창고시설
    - text: 교육연구시설 중 학교
    - text: 제2종 근린생활시설 중 인터넷컴퓨터게임시설제공업소(해당 용도로 쓰는 바닥면적의 합계가 300제곱미터 이상인 경우만 해당한다)

- year: "2024"
  no: "15"
  type: choice
  question: |
    건축법령상 건축관계자가 업무를 수행할 때 건축법 제56조(건축물의 용적률)의 기준을 완화하여 적용할 것을 허가권자에게 요청할 수 있는 건축물을 모두 고른 것은? (단, 특례 및 조례는 고려하지 않음)
    ㄱ. 초고층 건축물
    ㄴ. 수면 위에 건축하는 건축물
    ㄷ. 사용승인을 받은 후 15년 이상이 되어 리모델링이 필요한 건축물
    ㄹ. 경사진 대지에 계단식으로 건축하는 공동주택으로서 지면에서 직접 각 세대가 있는 층으로의 출입이 가능하고, 위층 세대가 아래층 세대의 지붕을 정원 등으로 활용하는 것이 가능한 형태의 건축물
  reference: 주택관리관계법규(객관식) - 건축법
  options:
    - text: ㄱ
    - text: ㄱ, ㄹ
    - text: ㄴ, ㄷ
      correct: true
    - text: ㄴ, ㄷ, ㄹ
    - text: ㄱ, ㄴ, ㄷ, ㄹ

- year: "2024"
  no: "16"
  type: choice
  question: |
    공공주택 특별법령상 공공주택사업자로 지정될 수 없는 자는?
  reference: 주택관리관계법규(객관식) - 공공주택 특별법
  options:
    - text: 「공무원연금법」에 따른 공무원연금공단
    - text: 지방자치단체가 시설물 관리를 목적으로 총지분의 100분의 40을 출자·설립한 지방공단
      correct: true
    - text: 「한국자산관리공사 설립 등에 관한 법률」에 따른 한국자산관리공사
    - text: 「한국철도공사법」에 따른 한국철도공사
    - text: 「국가철도공단법」에 따른 국가철도공단

- year: "2024"
  no: "17"
  type: choice
  question: |
    민간임대주택에 관한 특별법령상 임대보증금에 대한 보증에 관한 설명으로 옳지 않은 것은?
  reference: 주택관리관계법규(객관식) - 민간임대주택에 관한 특별법
  options:
    - text: 임대사업자가 분양주택 전부를 우선 공급받아 임대하는 민간매입임대주택을 임대하는 경우 임대보증금에 대한 보증에 가입하여야 한다.
    - text: 임대사업자는 임대보증금이 「주택임대차보호법」 제8조제3항에 따른 금액 이하이고 임차인이 임대보증금에 대한 보증에 가입하지 아니하는 것에 동의한 경우에는 임대보증금에 대한 보증에 가입하지 아니할 수 있다.
    - text: 임대사업자는 임대사업자 등록이 말소되는 날에 임대 중인 경우에는 임대차계약이 종료되는 날까지 임대보증금에 대한 보증 가입을 유지하여야 한다.
    - text: 임대사업자는 보증의 수수료를 6개월 단위로 재산정하여 분할납부할 수 있다.
      correct: true
    - text: 임대사업자가 보증에 가입하는 경우 보증회사는 보증 가입 사실을 시장·군수·구청장에게 알리고, 관련 자료를 제출하여야 한다.

- year: "2024"
  no: "18"
  type: choice
  question: |
    시설물의 안전 및 유지관리에 관한 특별법령상 시설물의 관리주체가 실시하는 안전점검 등의 실시시기에 관한 설명으로 옳은 것은?
  reference: 주택관리관계법규(객관식) - 시설물의 안전 및 유지관리에 관한 특별법
  options:
    - text: 제1종 및 제2종 시설물 중 D·E등급 시설물의 정기안전점검은 해빙기·우기·동절기 전 각각 2회 이상 실시한다.
    - text: 최초로 실시하는 정밀안전점검은 시설물의 준공일을 기준으로 5년 이내(건축물은 3년 이내)에 실시한다.
    - text: 정기안전점검 결과 안전등급이 D등급(미흡)으로 지정된 제3종시설물의 최초 정밀안전점검은 해당 정기안전점검을 완료한 날부터 6개월 이내에 실시하여야 한다.
    - text: 정밀안전점검, 긴급안전점검 및 정밀안전진단의 실시 완료일이 속한 반기에 실시하여야 하는 정기안전점검은 생략할 수 있다.
      correct: true
    - text: 증축을 위하여 공사 중인 시설물로서, 사용되지 않는 시설물에 대해서는 행정안전부장관과 협의하여 정밀안전점검을 생략하거나 그 시기를 조정할 수 있다.

- year: "2024"
  no: "19"
  type: choice
  question: |
    화재의 예방 및 안전관리에 관한 법령상 소방안전관리대상물 등에 관한 설명으로 옳은 것은?
  reference: 주택관리관계법규(객관식) - 화재의 예방 및 안전관리에 관한 법률
  options:
    - text: 「건축법 시행령」상 건축물 용도가 아파트인 경우에는 세대수와 무관하게 소방안전관리보조자를 추가로 선임하여야 한다.
    - text: 특급 소방안전관리대상물의 경우에는 소방안전관리자를 2명 이상 선임하여야 한다.
    - text: 지하층을 포함해서 30층 이상인 아파트는 특급 소방안전관리대상물에 해당한다.
    - text: 소방안전관리대상물의 관계인은 화기(火氣) 취급의 감독 업무를 수행한다.
    - text: 건축물대장의 건축물현황도에 표시된 대지경계선 안의 지역에 소방안전관리자를 두어야 하는 특정소방대상물이 둘 이상 있는 경우, 그 관리에 관한 권원을 가진 자가 동일인인 때에는 이를 하나의 특정소방대상물로 본다.
      correct: true

- year: "2024"
  no: "20"
  type: choice
  question: |
    승강기 안전관리법령상 승강기의 설치 및 안전관리에 관한 설명으로 옳지 않은 것은?
  reference: 주택관리관계법규(객관식) - 승강기 안전관리법
  options:
    - text: 설치공사업자는 승강기의 설치를 끝냈을 때에는 승강기의 설치를 끝낸 날부터 10일 이내에 한국승강기안전공단에 승강기의 설치신고를 해야 한다.
    - text: 관리주체가 직접 승강기를 관리하는 경우에는 승강기 안전관리자를 따로 선임할 필요가 없다.
    - text: 관리주체는 승강기의 사고로 승강기 이용자 등 다른 사람의 생명·신체 또는 재산상의 손해를 발생하게 하는 경우 그 손해에 대한 배상을 보장하기 위한 책임보험에 가입하여야 한다.
    - text: 책임보험의 보상한도액은 사망의 경우에는 1인당 8천만원 이상이나, 사망에 따른 실손해액이 2천만원 미만인 경우에는 2천만원으로 한다.
    - text: 승강기의 자체점검을 담당하는 사람은 자체점검을 마치면 지체 없이 자체점검 결과를 양호, 주의관찰 또는 긴급수리로 구분하여 자체점검 후 15일 이내에 승강기안전종합정보망에 입력해야 한다.
      correct: true

- year: "2024"
  no: "21"
  type: choice
  question: |
    전기사업법령상 전기자동차충전사업에 관한 설명으로 옳은 것은?
  reference: 주택관리관계법규(객관식) - 전기사업법
  options:
    - text: 전기자동차충전사업을 하려는 자는 산업통상자원부장관의 허가를 받아야 한다.
    - text: 전기자동차충전사업자는 충전요금을 표시하는 경우 이동통신단말장치에서 사용되는 애플리케이션에 게시하는 방법으로 할 수 있다.
      correct: true
    - text: 전기자동차충전사업자는 재생에너지를 이용하여 생산한 전기라도 전력시장을 거치지 아니하고는 전기자동차에 공급할 수 없다.
    - text: 전기자동차충전사업자는 전기요금과 그 밖의 공급조건에 관한 약관을 작성하여 산업통상자원부장관의 인가를 받아야 한다.
    - text: 전기자동차에 전기를 유상으로 공급하는 것을 주된 목적으로 하는 사업은 '전기판매사업'에 해당한다.

- year: "2024"
  no: "22"
  type: choice
  question: |
    집합건물의 소유 및 관리에 관한 법령상 공용부분에 관한 설명으로 옳지 않은 것은?
  reference: 주택관리관계법규(객관식) - 집합건물의 소유 및 관리에 관한 법률
  options:
    - text: 공용부분의 변경에 관한 사항은 관리단집회에서 구분소유자 전원의 동의로써 결정한다.
      correct: true
    - text: 구분소유할 수 있는 건물부분은 규약으로써 공용부분으로 정할 수 있다.
    - text: 공유자는 그가 가지는 전유부분과 분리하여 공용부분에 대한 지분을 처분할 수 없다.
    - text: 공용부분에 대한 각 공유자의 지분은 그가 가지는 전유부분의 면적 비율에 따르되, 규약으로써 달리 정할 수 있다.
    - text: 공용부분의 보존행위는 규약으로 달리 정하지 않는 한 각 공유자가 할 수 있다.

- year: "2024"
  no: "23"
  type: choice
  question: |
    도시 및 주거환경정비법령상 재건축사업을 위하여 조합을 설립하는 경우 토지등소유자의 동의자 수 산정 방법으로 옳지 않은 것은?
  reference: 주택관리관계법규(객관식) - 도시 및 주거환경정비법
  options:
    - text: 토지의 소유권을 여럿이서 공유하는 경우 공유하는 여럿을 각각 토지등소유자로 산정한다.
      correct: true
    - text: 1인이 둘 이상의 소유권을 소유하고 있는 경우 소유권의 수에 관계없이 토지등소유자를 1인으로 산정한다.
    - text: 둘 이상의 소유권을 소유한 공유자가 동일한 경우에는 그 공유자 여럿을 대표하는 1인을 토지등소유자로 한다.
    - text: 조합의 설립에 동의한 자로부터 건축물을 취득한 자는 조합의 설립에 동의한 것으로 본다.
    - text: 국·공유지에 대해서는 그 재산관리청 각각을 토지등소유자로 산정한다.

- year: "2024"
  no: "24"
  type: choice
  question: |
    도시재정비 촉진을 위한 특별법령상 재정비촉진지구 등에 관한 설명으로 옳지 않은 것은?
  reference: 주택관리관계법규(객관식) - 도시재정비 촉진을 위한 특별법
  options:
    - text: 재정비촉진지구는 지구의 특성에 따라 주거형, 중심형, 고밀복합형으로 구분한다.
    - text: 재정비촉진지구에서 시행되는 「공공주택 특별법」에 따른 도심 공공주택 복합사업은 '재정비촉진사업'에 해당한다.
    - text: 「도시개발법」에 따른 도시개발사업의 경우, 재정비촉진구역에 있는 건축물의 소유자는 '토지등소유자'에 해당한다.
      correct: true
    - text: 재정비촉진지구는 2개 이상의 재정비촉진사업을 포함하여 지정하여야 한다.
    - text: 재정비촉진지구의 지정이 해제된 경우 재정비촉진계획 결정의 효력은 상실된 것으로 본다.

- year: "2024"
  no: "25"
  type: choice
  question: |
    공동주택관리법령상 용어의 정의로서 옳은 것은?
  reference: 공동주택관리실무(객관식) - 공동주택관리법
  options:
    - text: "\\"혼합주택단지\\"란 분양을 목적으로 한 공동주택과 단독주택(임대주택은 제외한다)이 함께 있는 공동주택단지를 말한다."
    - text: "\\"입주자\\"란 공동주택의 소유자 또는 그 소유자를 대리하는 배우자 및 직계가족(직계비속은 제외한다)을 말한다."
    - text: "\\"주택관리사등\\"이란 주택관리사와 주택관리법인을 말한다."
    - text: "\\"사용자\\"란 공동주택을 임차하여 사용하는 사람(임대주택의 임차인은 제외한다) 등을 말한다."
      correct: true
    - text: "\\"임대주택\\"이란 「민간임대주택에 관한 특별법」에 따른 민간임대주택을 말하며, 「공공주택 특별법」에 따른 공공임대주택은 이에 포함되지 않는다."

- year: "2024"
  no: "26"
  type: choice
  question: |
    공동주택관리법령상 공동주택의 관리방법에 관한 설명으로 옳은 것은?
  reference: 공동주택관리실무(객관식) - 공동주택관리법
  options:
    - text: 의무관리대상 공동주택은 입주자등이 자치관리할 수 없다.
    - text: 의무관리대상 공동주택의 관리방법은 전체 입주자등의 5분의 1 이상이 서면으로 제안하고 전체 입주자등의 3분의 1 이상이 찬성하는 방법으로 결정할 수 있다.
    - text: 입주자대표회의는 해당 공동주택의 관리에 필요하다고 인정하는 경우 공동주택을 300세대 이상의 단위로 나누어 관리하게 할 수 있다.
    - text: 의무관리대상 공동주택 전환 신고를 하려는 자는 입주자등의 동의를 받은 날부터 15일 이내에 관할 시·도지사에게 신고하여야 한다.
    - text: 의무관리대상 전환 공동주택의 입주자등은 관리규약의 제정 신고가 수리된 날부터 3개월 이내에 입주자대표회의를 구성하여야 한다.
      correct: true

- year: "2024"
  no: "27"
  type: choice
  question: |
    민간임대주택에 관한 특별법상 주택임대관리업에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택관리실무(객관식) - 민간임대주택에 관한 특별법
  options:
    - text: 주택임대관리업의 등록기관은 시장·군수·구청장이다.
    - text: 주택임대관리업의 등록기관은 등록 사항의 변경 신고를 받은 때에는 신고를 받은 날부터 10일 이내에 신고수리 여부를 신고인에게 통지하여야 한다.
      correct: true
    - text: 주택임대관리업의 등록이 말소된 후 2년이 지나지 아니한 자는 주택임대관리업의 등록을 할 수 없다.
    - text: 거짓으로 주택임대관리업의 등록을 한 경우 주택임대관리업의 등록기관은 그 등록을 말소하여야 한다.
    - text: 임대 목적 주택에 대한 임대차계약의 갱신 및 갱신거절은 주택임대관리업자의 업무범위에 해당한다.

- year: "2024"
  no: "28"
  type: choice
  question: |
    공동주택관리법령상 공동주택의 관리주체에 관한 설명으로 옳은 것은?
  reference: 공동주택관리실무(객관식) - 공동주택관리법
  options:
    - text: 임대사업자는 관리주체가 될 수 없다.
    - text: 100세대 이상인 공동주택의 관리주체는 관리규약으로 정하는 바에 따라 입주자대표회의의 회의록을 입주자등에게 공개하여야 한다.
    - text: 주택내부의 구조물을 교체하는 행위로서 입주자가 창틀을 교체하는 행위는 관리주체의 동의를 받아야 한다.
      correct: true
    - text: 관리주체는 전체 입주자 3분의 1 이상의 서면동의를 받은 경우에는 3년이 지나기 전에 장기수선계획을 조정할 수 있다.
    - text: 의무관리대상 공동주택의 관리주체는 회계연도마다 사업실적서 및 결산서를 작성하여 회계연도 종료 후 1개월 이내에 입주자대표회의에 제출하여야 한다.

- year: "2024"
  no: "29"
  type: choice
  question: |
    공동주택관리법령상 의무관리대상 공동주택의 관리주체에 대한 회계감사 등에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택관리실무(객관식) - 공동주택관리법
  options:
    - text: 회계감사는 공동주택 회계의 특수성을 고려하여 제정된 회계감사기준에 따라 실시되어야 한다.
    - text: 입주자대표회의는 입주자등의 10분의 1 이상이 연서하여 감사인의 추천을 요구하는 경우 감사인의 추천을 의뢰한 후 추천을 받은 자 중에서 감사인을 선정하여야 한다.
    - text: 관리주체는 회계감사를 받은 경우에는 감사보고서 등 회계감사의 결과를 제출받은 날부터 1개월 이내에 입주자대표회의에 보고하고 해당 공동주택단지의 인터넷 홈페이지 및 동별 게시관에 공개하여야 한다.
    - text: 300세대 이상인 공동주택으로서 해당 연도에 회계감사를 받지 아니하기로 입주자등의 과반수의 서면동의를 받은 경우, 그 연도에는 회계감사를 받지 않아도 된다.
      correct: true
    - text: 회계감사의 감사인은 회계감사 완료일부터 1개월 이내에 회계감사 결과를 해당 공동주택을 관할하는 시장·군수·구청장에게 제출하고 공동주택관리정보시스템에 공개하여야 한다.

- year: "2024"
  no: "30"
  type: choice
  question: |
    공동주택관리법령상 선거관리위원회의 위원이 될 수 없는 사람을 모두 고른 것은?
    ㄱ. 피성년후견인 또는 피한정후견인
    ㄴ. 동별 대표자 후보자의 직계존비속
    ㄷ. 임기 중에 결격사유에 해당하여 동별 대표자에서 퇴임한 사람으로서 그 남은 임기 중에 있는 사람
    ㄹ. 선거관리위원회 위원에서 해임된 사람으로서 그 남은 임기 중에 있는 사람
  reference: 공동주택관리실무(객관식) - 공동주택관리법
  options:
    - text: ㄱ
    - text: ㄱ, ㄴ
    - text: ㄱ, ㄴ, ㄷ
    - text: ㄴ, ㄷ, ㄹ
    - text: ㄱ, ㄴ, ㄷ, ㄹ
      correct: true

- year: "2024"
  no: "31"
  type: choice
  question: |
    공동주택관리법령상 입주자대표회의의 구성에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택관리실무(객관식) - 공동주택관리법
  options:
    - text: 입주자대표회의는 4명 이상으로 구성한다.
    - text: 하나의 공동주택단지를 여러 개의 공구로 구분하여 순차적으로 건설하는 경우, 먼저 입주하여 이미 입주자대표회의를 구성한 공구의 입주자들은 다음 공구의 입주예정자의 과반수가 입주한 때에는 다시 입주자대표회의를 구성하여야 한다.
    - text: 동별 대표자 선출공고에서 정한 각종 서류 제출 마감일을 기준으로, 해당 동별 대표자에서 해임된 날부터 2년이 지나지 아니한 사람은 동별 대표자가 될 수 없으며 그 자격을 상실한다.
    - text: 동별 대표자는 선거구별로 1명씩 선출하되, 후보자가 1명인 경우 해당 선거구 전체 입주자등의 과반수가 투표하고 투표자 과반수의 찬성으로 선출한다.
    - text: 최초의 입주자대표회의를 구성하기 위하여 동별 대표자를 선출하는 경우, 동별 대표자는 동별 대표자 선출공고에서 정한 각종 서류 제출 마감일을 기준으로 해당 공동주택단지 안에서 주민등록을 마친 후 계속하여 3개월 이상 거주하고 있어야 한다.
      correct: true

- year: "2024"
  no: "32"
  type: choice
  question: |
    공동주택관리법령상 입주자등이 관리주체의 동의를 받아야 하는 행위에 해당하지 않는 것은?
  reference: 공동주택관리실무(객관식) - 공동주택관리법
  options:
    - text: 장애인 보조견을 사육함으로써 공동주거생활에 피해를 미치는 행위
      correct: true
    - text: 공동주택에 광고물을 부착하는 행위
    - text: 기계실에 출입하는 행위
    - text: 방송시설을 사용함으로써 공동주거생활에 피해를 미치는 행위
    - text: 「환경친화적 자동차의 개발 및 보급 촉진에 관한 법률」에 따른 전기자동차의 이동형 충전기를 이용하기 위한 차량무선인식장치[전자태그(RFID tag)를 말한다]를 콘센트 주위에 부착하는 행위

- year: "2024"
  no: "33"
  type: choice
  question: |
    근로기준법령상 부당해고 등의 구제절차에 관한 설명으로 옳은 것은?
  reference: 공동주택관리실무(객관식) - 근로기준법
  options:
    - text: 사용자가 근로자에게 부당해고를 하면 노동조합은 부당해고가 있었던 날부터 3개월 이내에 노동위원회에 구제를 신청할 수 있다.
    - text: 노동위원회가 사용자에게 구제명령을 하는 경우 이행기간을 정하여야 하며, 그 이행기한은 사용자가 구제명령을 서면으로 통지받은 날부터 30일 이내로 한다.
      correct: true
    - text: 중앙노동위원회의 재심판정에 대하여 근로자는 재심판정서를 송달받은 날부터 20일 이내에 행정소송을 제기할 수 있다.
    - text: 중앙노동위원회의 재심판정은 행정소송 제기에 의하여 그 효력이 정지된다.
    - text: 노동위원회는 최초의 구제명령을 한 날을 기준으로 매년 3회의 범위에서 구제명령이 이행될 때까지 반복하여 이행강제금을 부과·징수할 수 있다.

- year: "2024"
  no: "34"
  type: choice
  question: |
    고용보험법령상 고용보험사업에 관한 설명으로 옳은 것을 모두 고른 것은?
    ㄱ. 배우자의 직계존속이 사망한 경우는 육아휴직 급여 신청기간의 연장 사유에 해당하지 않는다.
    ㄴ. 조기재취업 수당의 금액은 구직급여의 소정급여일수 중 미지급일수의 비율에 따라 구직급여일액에 미지급일수의 2분의 1을 곱한 금액으로 한다.
    ㄷ. 이주비는 구직급여의 종류에 해당한다.
    ㄹ. 실업급여를 받을 권리는 양도할 수 없지만 담보로 제공할 수는 있다.
  reference: 공동주택관리실무(객관식) - 고용보험법
  options:
    - text: ㄱ
    - text: ㄴ
    - text: ㄱ, ㄴ
      correct: true
    - text: ㄷ, ㄹ
    - text: ㄴ, ㄷ, ㄹ

- year: "2024"
  no: "35"
  type: choice
  question: |
    국민건강보험법상 건강보험 가입자의 자격 상실 시기로 옳지 않은 것은?
  reference: 공동주택관리실무(객관식) - 국민건강보험법
  options:
    - text: 국내에 거주하지 아니하게 된 날
      correct: true
    - text: 사망한 날의 다음 날
    - text: 국적을 잃은 날의 다음 날
    - text: 직장가입자의 피부양자가 된 날
    - text: 건강보험을 적용받고 있던 사람이 유공자등 의료보호대상자가 되어 건강보험의 적용 배제신청을 한 날

- year: "2024"
  no: "36"
  type: choice
  question: |
    산업재해보상보험법령상 보험급여에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택관리실무(객관식) - 산업재해보상보험법
  options:
    - text: 직업재활급여는 보험급여의 종류에 해당하지 아니한다.
      correct: true
    - text: 업무상 사유로 인한 부상 또는 질병이 3일 이내의 요양으로 치유될 수 있으면 근로자에게 요양급여를 지급하지 아니한다.
    - text: 보험급여는 지급 결정일부터 14일 이내에 지급하여야 한다.
    - text: 유족보상연금 수급자격자인 유족이 사망한 근로자와의 친족 관계가 끝난 경우 그 자격을 잃는다.
    - text: 보험급여로서 지급된 금품에 대하여는 국가나 지방자치단체의 공과금을 부과하지 아니한다.

- year: "2024"
  no: "37"
  type: choice
  question: |
    환경친화적 자동차의 개발 및 보급 촉진에 관한 법률 시행령상 ( )에 들어갈 내용으로 옳은 것은?
    제18조의6(전용주차구역의 설치기준) ① …<생략>…. 다만, 2022년 1월 28일 전에 건축허가를 받은 시설(이하 "기축시설"이라 한다) 중 다음 각 호의 자가 소유하고 관리하는 기축시설(이하 "공공기축시설"이라 한다)이 아닌 기축시설의 경우에는 해당 시설의 총주차대수의 ( ) 이상의 범위에서 시·도의 조례로 정한다.
  reference: 공동주택관리실무(객관식) - 환경친화적 자동차의 개발 및 보급 촉진에 관한 법률
  options:
    - text: 100분의 1
    - text: 100분의 2
      correct: true
    - text: 100분의 3
    - text: 100분의 4
    - text: 100분의 5

- year: "2024"
  no: "38"
  type: choice
  question: |
    주택건설기준 등에 관한 규칙상 ( )에 들어갈 내용을 옳게 나열한 것은?
    제7조(수해방지) ①주택단지(단지경계선 주변외곽부분을 포함한다)에 비탈면이 있는 경우에는 다음 각호에서 정하는 바에 따라 수해방지등을 위한 조치를 하여야 한다.
    1. <생략>
    2. 비탈면의 높이가 3미터를 넘는 경우에는 높이 ( ㄱ )미터이내마다 그 비탈면의 면적의 ( ㄴ )이상에 해당하는 면적의 단을 만들 것. 다만, 사업계획승인권자가 그 비탈면의 토질·경사도 등으로 보아 건축물의 안전상 지장이 없다고 인정하는 경우에는 그러하지 아니하다.
  reference: 공동주택관리실무(객관식) - 주택건설기준 등에 관한 규칙
  explanation: |
    주택건설기준 등에 관한 규칙 제7조: 높이 3미터이내마다, 면적의 3분의 1 이상 → ③번 ㄱ: 3, ㄴ: 3분의 1
  options:
    - text: "ㄱ: 3, ㄴ: 2분의 1"
    - text: "ㄱ: 3, ㄴ: 3분의 1"
    - text: "ㄱ: 3, ㄴ: 5분의 1"
      correct: true
    - text: "ㄱ: 5, ㄴ: 3분의 1"
    - text: "ㄱ: 5, ㄴ: 5분의 1"

- year: "2024"
  no: "39"
  type: choice
  question: |
    다음 중 공동주택관리법 시행규칙상 장기수선계획의 수립기준에서 전면교체 수선주기가 가장 긴 것은?
  reference: 공동주택관리실무(객관식) - 공동주택관리법
  options:
    - text: 보도블록
    - text: 어린이놀이시설
    - text: 울타리
      correct: true
    - text: 조경시설물
    - text: 안내표지판

- year: "2024"
  no: "40"
  type: choice
  question: |
    건축설비의 기본사항에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택관리실무(객관식) - 공동주택관리실무
  options:
    - text: 잠열은 온도변화에 따라 유입 또는 유출되는 열이다.
      correct: true
    - text: 노점온도는 습공기를 냉각하는 경우 포화상태로 되는 온도이다.
    - text: 열관류율은 건물외피의 단열성능을 나타내며, 단위는 W/m²·K이다.
    - text: 압력의 단위로 Pa이 사용된다.
    - text: 열은 매체를 통해 전도나 대류로 전달되지만 진공 중에서도 전달될 수 있다.

- year: "2024"
  no: "41"
  type: choice
  question: |
    실의 크기가 가로 10m, 세로 10m, 천장고 2.5m인 공동주택 관리사무소의 환기횟수가 2회/h일 때, 이 실내의 CO₂ 농도(ppm)는? (단, 재실인원은 10명, 1인당 CO₂ 발생량은 20liter/h, 외기의 CO₂ 농도는 450ppm으로 하고, 이 외 조건은 고려하지 않음)
  reference: 공동주택관리실무(객관식) - 공동주택관리실무
  explanation: |
    실내 CO₂ 농도 계산:
    실 체적 = 10 × 10 × 2.5 = 250 m³
    환기량 = 250 × 2 = 500 m³/h = 500,000 liter/h
    CO₂ 발생량 합계 = 10명 × 20 liter/h = 200 liter/h
    실내 CO₂ 농도 = 외기 CO₂ + (CO₂ 발생량 / 환기량) × 10⁶
    = 450 + (200 / 500,000) × 10⁶
    = 450 + 400 = 850 ppm → ③번
  options:
    - text: 750
    - text: 800
    - text: 850
      correct: true
    - text: 900
    - text: 950

- year: "2024"
  no: "42"
  type: choice
  question: |
    난방설비에 관한 설명으로 옳은 것은?
  reference: 공동주택관리실무(객관식) - 공동주택관리실무
  options:
    - text: 증기난방은 현열을 이용하므로 온수난방에 비해 열운반능력이 크다.
    - text: 온수난방은 증기난방에 비해 예열시간이 짧다.
    - text: 복사난방은 대류난방에 비해 열용량이 작아 부하변동에 따른 방열량 조절이 용이하다.
    - text: 증기난방에 사용되는 트랩으로 열동트랩, 버켓(bucket)트랩 등이 있다.
      correct: true
    - text: 온수난방에서는 배관의 길이를 줄이기 위해 역환수 배관방식이 사용된다.

- year: "2024"
  no: "43"
  type: choice
  question: |
    실내공기질 관리법 시행규칙상 신축 공동주택의 실내공기질 권고기준으로 옳지 않은 것은?
  reference: 공동주택관리실무(객관식) - 실내공기질 관리법
  options:
    - text: "폼알데하이드: 210 μg/m³ 이하"
    - text: "벤젠: 300 μg/m³ 이하"
      correct: true
    - text: "톨루엔: 1,000 μg/m³ 이하"
    - text: "에틸벤젠: 360 μg/m³ 이하"
    - text: "라돈: 148 Bq/m³ 이하"

- year: "2024"
  no: "44"
  type: choice
  question: |
    수도법 시행규칙상 저수조의 설치기준에 관한 내용으로 옳지 않은 것은?
  reference: 공동주택관리실무(객관식) - 수도법
  options:
    - text: 저수조의 물이 일정 수준 이상 넘거나 일정 수준 이하로 줄어들 때 울리는 경보장치를 설치하여야 한다.
    - text: 5세제곱미터를 초과하는 저수조는 청소·위생점검 및 보수 등 유지관리를 위하여 1개의 저수조를 둘 이상의 부분으로 구획하거나 저수조를 2개 이상 설치하여야 한다.
    - text: 저수조의 바닥은 배출구를 향하여 100분의 1 이상의 경사를 두어 설치하는 등 배출이 쉬운 구조로 하여야 한다.
    - text: 소화용수가 저수조에 역류되는 것을 방지하기 위한 역류방지장치가 설치되어야 한다.
    - text: 저수조의 맨홀부분은 건축물(천정 및 보 등)으로부터 90센티미터 이상 떨어져야 하며, 그 밖의 부분은 60센티미터 이상의 간격을 띠워야 한다.
      correct: true

- year: "2024"
  no: "45"
  type: choice
  question: |
    어린이놀이시설 안전관리법 시행령상 어린이놀이시설로 인하여 이용자가 피해를 입은 사고 중에서 "대통령령이 정하는 중대한 사고"에 해당하는 것을 모두 고른 것은?
    ㄱ. 1도 이상의 화상
    ㄴ. 부상 면적이 신체 표면의 5퍼센트 이상인 부상
    ㄷ. 하나의 사고로 인한 3명 이상의 부상
    ㄹ. 골절상
  reference: 공동주택관리실무(객관식) - 어린이놀이시설 안전관리법
  options:
    - text: ㄱ, ㄴ
    - text: ㄱ, ㄹ
    - text: ㄷ, ㄹ
    - text: ㄱ, ㄴ, ㄷ
    - text: ㄴ, ㄷ, ㄹ
      correct: true

- year: "2024"
  no: "46"
  type: choice
  question: |
    배수배관 계통에 설치되는 통기관 설비에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택관리실무(객관식) - 공동주택관리실무
  options:
    - text: 공용통기관은 최하류 기구 배수관과 배수수직관 사이에 설치된다.
      correct: true
    - text: 신정통기관은 배수수직관 상부에서 관경을 축소하지 않고 연장하여 대기 중에 개구한 통기관이다.
    - text: 각개통기관은 자기사이펀 작용의 방지 효과가 있다.
    - text: 결합통기관은 배수수직관과 통기수직관을 연결한 통기관이다.
    - text: 섹스티아 통기방식은 1개의 배수수직관으로 배수와 통기가 이루어지도록 한다.

- year: "2024"
  no: "47"
  type: choice
  question: |
    먹는물 수질기준 및 검사 등에 관한 규칙상 심미적 영향물질에 관한 기준 항목에 해당하지 않는 것은?
  reference: 공동주택관리실무(객관식) - 먹는물 수질기준 및 검사 등에 관한 규칙
  options:
    - text: 염소이온
    - text: 경도
    - text: 색도
    - text: 페놀
      correct: true
    - text: 수소이온 농도

- year: "2024"
  no: "48"
  type: choice
  question: |
    시설물의 안전 및 유지관리에 관한 특별법 시행령상 정밀안전점검 및 긴급안전점검의 결과보고서에 포함되어야 할 사항에 해당하지 않는 것은?
  reference: 공동주택관리실무(객관식) - 시설물의 안전 및 유지관리에 관한 특별법
  options:
    - text: 설계도면, 구조계산서 및 보수·보강 이력 등 자료 수집 및 분석
    - text: 외관조사 결과분석, 재료시험 및 측정 결과분석 등 현장조사 및 시험
    - text: 콘크리트 또는 강재 등 시설물의 상태평가
    - text: 시설물의 구조해석 등 안전성 평가
      correct: true
    - text: 종합결론 및 건의사항

# ===== 주관식 =====

- year: "2024"
  no: "49"
  type: short-answer
  question: |
    주택법 제11조의3(조합원 모집 신고 및 공개모집) 제1항 규정이다. ( )에 들어갈 아라비아 숫자를 쓰시오.
    제11조제1항에 따라 지역주택조합 또는 직장주택조합의 설립인가를 받기 위하여 조합원을 모집하려는 자는 해당 주택건설대지의 ( ㄱ )퍼센트 이상에 해당하는 토지의 사용권원을 확보하여 관할 시장·군수·구청장에게 신고하고, 공개모집의 방법으로 조합원을 모집하여야 한다. 조합 설립인가를 받기 전에 신고한 내용을 변경하는 경우에도 또한 같다.
  reference: 주택관리관계법규(주관식) - 주택법
  answer: "ㄱ: 50"

- year: "2024"
  no: "50"
  type: short-answer
  question: |
    주택법 시행규칙 제18조의2(공사감리비의 예치 및 지급 등) 규정의 일부이다. ( )에 들어갈 아라비아 숫자를 쓰시오.
    ② 사업주체는 해당 공사감리비를 계약에서 정한 지급예정일 ( ㄱ )일 전까지 사업계획승인권자에게 예치하여야 한다.
    ③ 감리자는 계약에서 정한 공사감리비 지급예정일 ( ㄴ )일 전까지 사업계획승인권자에게 공사감리비 지급을 요청해야 하며, 사업계획승인권자는 제18조제4항에 따른 감리업무 수행 상황을 확인한 후 공사감리비를 지급해야 한다.
  reference: 주택관리관계법규(주관식) - 주택법
  answer: "ㄱ: 14, ㄴ: 7"

- year: "2024"
  no: "51"
  type: short-answer
  question: |
    주택법 제62조(사용검사 후 매도청구 등) 규정의 일부이다. ( )에 들어갈 아라비아 숫자를 쓰시오.
    ② 주택의 소유자들은 대표자를 선정하여 제1항에 따른 매도청구에 관한 소송을 제기할 수 있다. 이 경우 대표자는 주택의 소유자 전체의 ( ㄱ )분의 ( ㄴ ) 이상의 동의를 받아 선정한다.
    ④ 제1항에 따라 매도청구를 하려는 경우에는 해당 토지의 면적이 주택단지 전체 대지 면적의 ( ㄷ )퍼센트 미만이어야 한다.
  reference: 주택관리관계법규(주관식) - 주택법
  answer: "ㄱ: 4, ㄴ: 3, ㄷ: 5"

- year: "2024"
  no: "52"
  type: short-answer
  question: |
    공동주택관리법 제69조(주택관리사등의 자격취소 등) 제1항 규정의 일부이다. ( )에 들어갈 아라비아 숫자와 용어를 쓰시오.
    시·도지사는 주택관리사등이 다음 각 호의 어느 하나에 해당하면 그 자격을 취소하거나 ( ㄱ )년 이내의 기간을 정하여 그 자격을 정지시킬 수 있다. 다만, 제1호부터 제4호까지, 제7호 중 어느 하나에 해당하는 경우에는 그 자격을 취소하여야 한다.
    2. 공동주택의 관리업무와 관련하여 ( ㄴ ) 이상의 형을 선고받은 경우
    4. 주택관리사등이 ( ㄷ )기간에 공동주택관리업무를 수행한 경우
  reference: 주택관리관계법규(주관식) - 공동주택관리법
  answer: "ㄱ: 1, ㄴ: 금고, ㄷ: 자격정지"

- year: "2024"
  no: "53"
  type: short-answer
  question: |
    공동주택관리법 시행령 제31조(장기수선충당금의 적립 등) 제3항 규정이다. ( )에 들어갈 용어와 아라비아 숫자를 쓰시오.
    장기수선충당금은 다음의 계산식에 따라 산정한다.
    월간 세대별 장기수선충당금 = [장기수선계획기간 중의 수선비총액 ÷ (( ㄱ ) × ( ㄴ ) × 계획기간(년))] × 세대당 주택공급면적
  reference: 주택관리관계법규(주관식) - 공동주택관리법
  answer: "ㄱ: 총공급면적, ㄴ: 12"

- year: "2024"
  no: "54"
  type: short-answer
  question: |
    공동주택관리법 시행령 제45조(하자보수보증금의 반환) 제1항 규정의 일부이다. ( )에 들어갈 아라비아 숫자를 쓰시오.
    입주자대표회의는 사업주체가 예치한 하자보수보증금을 다음 각 호의 구분에 따라 순차적으로 사업주체에게 반환하여야 한다.
    3. 사용검사일부터 5년이 경과된 때: 하자보수보증금의 100분의 ( ㄱ )
  reference: 주택관리관계법규(주관식) - 공동주택관리법
  answer: "ㄱ: 25"

- year: "2024"
  no: "55"
  type: short-answer
  question: |
    건축법 제80조(이행강제금)와 건축법 시행령 제115조의3(이행강제금의 탄력적 운영)의 규정에 따를 때, 허가를 받지 아니하고 건축된 건축물에 부과하는 이행강제금의 산정방식이다. ( )에 들어갈 용어와 아라비아 숫자를 쓰시오. (단, 특례 및 조례는 고려하지 않음)
    「지방세법」에 따라 해당 건축물에 적용되는 1제곱미터의 시가표준액의 100분의 50에 해당하는 금액에 ( ㄱ )(을)를 곱한 금액 이하의 범위에서 100분의 ( ㄴ )을 곱한 금액
  reference: 주택관리관계법규(주관식) - 건축법
  answer: "ㄱ: 위반면적, ㄴ: 100"

- year: "2024"
  no: "56"
  type: short-answer
  question: |
    건축법 제2조(정의) 규정의 일부이다. ( )에 들어갈 용어를 쓰시오.
    "( ㄱ )구조물"이란 건축물의 안전·기능·환경 등을 향상시키기 위하여 건축물에 추가적으로 설치하는 환기시설물 등 대통령령으로 정하는 구조물을 말한다.
  reference: 주택관리관계법규(주관식) - 건축법
  answer: "ㄱ: 부속"

- year: "2024"
  no: "57"
  type: short-answer
  question: |
    공공주택 특별법 제50조의3(공공임대주택의 우선 분양전환 등) 제2항 규정이다. ( )에 들어갈 아라비아 숫자를 쓰시오.
    공공주택사업자는 공공건설임대주택의 임대의무기간이 지난 후 해당 주택의 임차인에게 제1항에 따른 우선 분양전환 자격, 우선 분양전환 가격 등 우선 분양전환에 관한 사항을 통보하여야 한다. 이 경우 우선 분양전환 자격이 있다고 통보받은 임차인이 우선 분양전환에 응하려는 경우에는 그 통보를 받은 후 ( ㄱ )개월(임대의무기간이 10년인 공공건설임대주택의 경우에는 12개월을 말한다) 이내에 우선 분양전환 계약을 하여야 한다.
  reference: 주택관리관계법규(주관식) - 공공주택 특별법
  answer: "ㄱ: 6"

- year: "2024"
  no: "58"
  type: short-answer
  question: |
    민간임대주택 특별법 제22조(촉진지구의 지정) 제1항 규정의 일부이다. ( )에 들어갈 아라비아 숫자를 쓰시오.
    시·도지사는 공공지원민간임대주택이 원활하게 공급될 수 있도록 공공지원민간임대주택 공급촉진지구(이하 "촉진지구"라 한다)를 지정할 수 있다. 이 경우 촉진지구는 다음 각 호의 요건을 모두 갖추어야 한다.
    1. 촉진지구에서 건설·공급되는 전체 주택 호수의 ( ㄱ )퍼센트 이상이 공공지원민간임대주택으로 건설·공급될 것
  reference: 주택관리관계법규(주관식) - 민간임대주택에 관한 특별법
  answer: "ㄱ: 50"

- year: "2024"
  no: "59"
  type: short-answer
  question: |
    시설물의 안전 및 유지관리에 관한 특별법 시행령 제11조(긴급안전점검의 실시 등) 규정의 일부이다. ( )에 들어갈 용어와 아라비아 숫자를 쓰시오.
    ① 국토교통부장관 및 관계 행정기관의 장은 법 제13조제2항에 따라 긴급안전점검을 실시할 때는 미리 긴급안전점검 대상 시설물의 ( ㄱ )에게 긴급안전점검의 목적·날짜 및 대상 등을 서면으로 통지하여야 한다.
    ② 국토교통부장관 또는 관계 행정기관의 장은 법 제13조제6항에 따라 긴급안전점검을 종료한 날부터 ( ㄴ )일 이내에 그 결과를 해당 ( ㄱ )에게 서면으로 통보하여야 한다.
  reference: 주택관리관계법규(주관식) - 시설물의 안전 및 유지관리에 관한 특별법
  answer: "ㄱ: 관리주체, ㄴ: 15"

- year: "2024"
  no: "60"
  type: short-answer
  question: |
    소방기본법 제7조(소방의 날 제정과 운영 등) 제1항 규정이다. ( )에 들어갈 아라비아 숫자를 쓰시오.
    국민의 안전의식과 화재에 대한 경각심을 높이고 안전문화를 정착시키기 위하여 매년 ( ㄱ )월 ( ㄴ )일을 소방의 날로 정하여 기념행사를 한다.
  reference: 주택관리관계법규(주관식) - 소방기본법
  answer: "ㄱ: 11, ㄴ: 9"

- year: "2024"
  no: "61"
  type: short-answer
  question: |
    소방시설 설치 및 관리에 관한 법률 제2조(정의) 규정의 일부이다. ( )에 들어갈 용어를 쓰시오.
    "( ㄱ )"(이)란 건축물 등의 규모·용도 및 수용인원 등을 고려하여 소방시설을 설치하여야 하는 소방대상물로서 대통령령으로 정하는 것을 말한다.
  reference: 주택관리관계법규(주관식) - 소방시설 설치 및 관리에 관한 법률
  answer: "ㄱ: 특정소방대상물"

- year: "2024"
  no: "62"
  type: short-answer
  question: |
    승강기 안전관리법 제33조(안전검사의 면제) 규정이다. ( )에 들어갈 용어를 쓰시오.
    행정안전부장관은 다음 각 호의 구분에 따른 승강기에 대해서는 해당 안전검사를 면제할 수 있다.
    1. 제18조제1호부터 제3호까지의 어느 하나에 해당하여 승강기안전인증을 면제받은 승강기: ( ㄱ )검사
    2. 제32조제1항제3호에 따른 정밀안전검사를 받았거나 정밀안전검사를 받아야 하는 승강기: 해당 연도의 ( ㄴ )검사
  reference: 주택관리관계법규(주관식) - 승강기 안전관리법
  answer: "ㄱ: 안전, ㄴ: 정기"

- year: "2024"
  no: "63"
  type: short-answer
  question: |
    전기사업법 시행규칙 제2조(정의) 규정의 일부이다. ( )에 들어갈 용어와 아라비아 숫자를 쓰시오.
    "( ㄱ )"(이)란 다음 각 목의 곳의 전압 ( ㄴ )만볼트 이상의 송전선로를 연결하거나 차단하기 위한 전기설비를 말한다.
    가. 발전소 상호간
    나. 변전소 상호간
    다. 발전소와 변전소 간
  reference: 주택관리관계법규(주관식) - 전기사업법
  answer: "ㄱ: 개폐소, ㄴ: 5"

- year: "2024"
  no: "64"
  type: short-answer
  question: |
    도시 및 주거환경정비법 제38조(조합의 법인격 등) 규정의 일부이다. ( )에 들어갈 아라비아 숫자와 용어를 쓰시오.
    ② 조합은 조합설립인가를 받은 날부터 ( ㄱ )일 이내에 주된 사무소의 소재지에서 대통령령으로 정하는 사항을 등기하는 때에 성립한다.
    ③ 조합은 명칭에 "( ㄴ )"(이)라는 문자를 사용하여야 한다.
  reference: 주택관리관계법규(주관식) - 도시 및 주거환경정비법
  answer: "ㄱ: 30, ㄴ: 정비사업조합"

- year: "2024"
  no: "65"
  type: short-answer
  question: |
    공동주택관리법령상 의무관리대상 공동주택의 관리사무소장에 관한 내용이다. ( )에 들어갈 아라비아 숫자를 쓰시오.
    ○ ( ㄱ )세대 미만의 공동주택에는 주택관리사를 갈음하여 주택관리사보를 해당 공동주택의 관리사무소장으로 배치할 수 있다.
    ○ 관리사무소장은 공동주택의 안전관리계획을 ( ㄴ )년마다 조정하되, 관리여건상 필요하여 관리사무소장이 입주자대표회의 구성원 과반수의 서면동의를 받은 경우에는 ( ㄴ )년이 지나기 전에 조정할 수 있다.
    ○ 입주자대표회의는 선임된 자치관리기구 관리사무소장이 해임되거나 그 밖의 사유로 결원이 되었을 때에는 그 사유가 발생한 날부터 ( ㄷ )일 이내에 새로운 관리사무소장을 선임하여야 한다.
  reference: 공동주택관리실무(주관식) - 공동주택관리법
  answer: "ㄱ: 500, ㄴ: 3, ㄷ: 30"

- year: "2024"
  no: "66"
  type: short-answer
  question: |
    공동주택관리법령상 관리주체가 주민공동시설을 위탁하기 위한 절차에 관한 내용이다. ( )에 들어갈 용어를 쓰시오.
    「주택법」 제15조에 따른 사업계획승인을 받아 건설한 건설임대주택의 경우에는 다음 어느 하나에 해당하는 방법으로 제안하고 임차인 과반수의 동의를 받아야 한다.
    가. ( ㄱ )의 요청
    나. 임차인 10분의 1 이상의 요청
  reference: 공동주택관리실무(주관식) - 공동주택관리법
  answer: "ㄱ: 임대사업자"

- year: "2024"
  no: "67"
  type: short-answer
  question: |
    민간임대주택에 관한 특별법상 시장·군수·구청장이 주택임대관리업자에게 영업정지를 갈음하여 부과하는 과징금에 관한 내용이다. ( )에 들어갈 아라비아 숫자를 쓰시오.
    과징금은 영업정지기간 1일당 ( ㄱ )만원을 부과하되, 영업정지 1개월은 30일을 기준으로 한다. 이 경우 과징금은 ( ㄴ )천만원을 초과할 수 없다.
  reference: 공동주택관리실무(주관식) - 민간임대주택에 관한 특별법
  answer: "ㄱ: 3, ㄴ: 1"

- year: "2024"
  no: "68"
  type: short-answer
  question: |
    공동주택관리법령상 입주자대표회의의 의결을 위한 소집에 관한 설명이다. ( )에 들어갈 아라비아 숫자와 용어를 쓰시오.
    입주자등의 10분의 1 이상이 요청하는 때에는 입주자대표회의의 회장은 해당일부터 ( ㄱ )일 이내에 입주자대표회의를 소집해야 하며, 회장이 회의를 소집하지 않는 경우에는 ( ㄴ )(으)로 정하는 이사가 그 회의를 소집하고 회장의 직무를 대행한다.
  reference: 공동주택관리실무(주관식) - 공동주택관리법
  answer: "ㄱ: 14, ㄴ: 관리규약"

- year: "2024"
  no: "69"
  type: short-answer
  question: |
    공동주택관리법상 회계서류 등의 작성·보관에 관한 설명이다. ( )에 들어갈 아라비아 숫자를 쓰시오.
    의무관리대상 공동주택의 관리주체는 관리비등의 징수·보관·예치·집행 등 모든 거래 행위에 관하여 월별로 작성한 장부 및 그 증빙서류를 해당 회계연도 종료일부터 ( ㄱ )년간 보관하여야 한다. 이 경우 관리주체는 「전자문서 및 전자거래 기본법」 제2조제2호에 따른 정보처리시스템을 통하여 장부 및 증빙서류를 작성하거나 보관할 수 있다.
  reference: 공동주택관리실무(주관식) - 공동주택관리법
  answer: "ㄱ: 5"

- year: "2024"
  no: "70"
  type: short-answer
  question: |
    최저임금법상 용어의 정의와 최저임금의 결정에 관한 내용이다. ( )에 들어갈 용어를 쓰시오.
    제2조(정의) 이 법에서 "근로자", "사용자" 및 "임금"이란 「( ㄱ )」 제2조에 따른 근로자, 사용자 및 임금을 말한다.
    제4조(최저임금의 결정기준과 구분) ② 제1항에 따른 사업의 종류별 구분은 제12조에 따른 ( ㄴ )의 심의를 거쳐 고용노동부장관이 정한다.
  reference: 공동주택관리실무(주관식) - 최저임금법
  answer: "ㄱ: 근로기준법, ㄴ: 최저임금위원회"

- year: "2024"
  no: "71"
  type: short-answer
  question: |
    남녀고용평등과 일·가정 양립 지원에 관한 법령상 육아휴직의 종료에 관한 내용이다. ( )에 들어갈 아라비아 숫자를 쓰시오.
    시행령 제14조(육아휴직의 종료)
    ① 육아휴직 중인 근로자는 다음 각 호의 구분에 따른 사유가 발생하면 그 사유가 발생한 날부터 ( ㄱ )일 이내에 그 사실을 사업주에게 알려야 한다.
    ② 사업주는 제1항에 따라 육아휴직 중인 근로자로부터 영유아의 사망 등에 대한 사실을 통지받은 경우에는 통지받은 날부터 ( ㄴ )일 이내로 근무개시일을 지정하여 그 근로자에게 알려야 한다.
  reference: 공동주택관리실무(주관식) - 남녀고용평등과 일·가정 양립 지원에 관한 법률
  answer: "ㄱ: 7, ㄴ: 30"

- year: "2024"
  no: "72"
  type: short-answer
  question: |
    노동조합 및 노동관계조정법상 근로자의 구속제한에 관한 내용이다. ( )에 들어갈 용어를 쓰시오.
    제39조(근로자의 구속제한) 근로자는 쟁의행위 기간중에는 ( ㄱ )외에는 이 법 위반을 이유로 구속되지 아니한다.
  reference: 공동주택관리실무(주관식) - 노동조합 및 노동관계조정법
  answer: "ㄱ: 현행범"

- year: "2024"
  no: "73"
  type: short-answer
  question: |
    건축물의 설비기준 등에 관한 규칙상 신축공동주택등의 기계환기설비의 설치기준에 관한 내용이다. ( )에 들어갈 아라비아 숫자를 쓰시오.
    외부에 면하는 공기흡입구와 배기구는 교차오염을 방지할 수 있도록 ( ㄱ )미터 이상의 이격거리를 확보하거나, 공기흡입구와 배기구의 방향이 서로 ( ㄴ )도 이상 되는 위치에 설치되어야 하고 화재 등 유사 시 안전에 대비할 수 있는 구조와 성능이 확보되어야 한다.
  reference: 공동주택관리실무(주관식) - 건축물의 설비기준 등에 관한 규칙
  answer: "ㄱ: 1.5, ㄴ: 90"

- year: "2024"
  no: "74"
  type: short-answer
  question: |
    주택건설기준 등에 관한 규정상 ( )에 들어갈 아라비아 숫자를 쓰시오.
    제14조(세대 간의 경계벽 등) ① 공동주택 각 세대 간의 경계벽 및 공동주택과 주택 외의 시설 간의 경계벽은 내화구조로서 다음 각 호의 어느 하나에 해당하는 구조로 해야 한다.
    1. 철근콘크리트조 또는 철골·철근콘크리트조로서 그 두께(시멘트모르타르, 회반죽, 석고플라스터, 그 밖에 이와 유사한 재료를 바른 후의 두께를 포함한다)가 ( ㄱ )센티미터 이상인 것
  reference: 공동주택관리실무(주관식) - 주택건설기준 등에 관한 규정
  answer: "ㄱ: 15"

- year: "2024"
  no: "75"
  type: short-answer
  question: |
    소방시설 설치 및 관리에 관한 법률 시행규칙상 소방시설등 자체점검 시 준수해야 할 사항에 관한 내용이다. ( )에 들어갈 아라비아 숫자를 쓰시오.
    6. 공동주택(아파트등으로 한정한다) 세대별 점검방법은 다음과 같다.
    다. 관리자는 수신기에서 원격 점검이 불가능한 경우 매년 작동점검만 실시하는 공동주택은 1회 점검 시 마다 전체 세대수의 ( ㄱ )퍼센트 이상, 종합점검을 실시하는 공동주택은 1회 점검 시 마다 전체 세대수의 ( ㄴ )퍼센트 이상 점검하도록 자체점검 계획을 수립·시행해야 한다.
  reference: 공동주택관리실무(주관식) - 소방시설 설치 및 관리에 관한 법률
  answer: "ㄱ: 50, ㄴ: 30"

- year: "2024"
  no: "76"
  type: short-answer
  question: |
    신에너지 및 재생에너지 개발·이용·보급 촉진법상 ( )에 들어갈 용어를 쓰시오.
    제2조(정의) 이 법에서 사용하는 용어의 뜻은 다음과 같다.
    1. "신에너지"란 기존의 화석연료를 변환시켜 이용하거나 수소·산소 등의 화학 반응을 통하여 전기 또는 열을 이용하는 에너지로서 다음 각 목의 어느 하나에 해당하는 것을 말한다.
    가. ( ㄱ )
    나. 연료전지
    다. 석탄을 액화·가스화한 에너지 및 중질잔사유(重質殘渣油)를 가스화한 에너지로서 대통령령으로 정하는 기준 및 범위에 해당하는 에너지
  reference: 공동주택관리실무(주관식) - 신에너지 및 재생에너지 개발·이용·보급 촉진법
  answer: "ㄱ: 수소에너지"

- year: "2024"
  no: "77"
  type: short-answer
  question: |
    공동주택의 화재안전성능기준(NFPC 608)상 ( )에 들어갈 아라비아 숫자를 쓰시오.
    제7조(스프링클러설비) 스프링클러설비는 다음 각 호의 기준에 따라 설치해야 한다.
    4. 아파트등의 세대 내 스프링클러헤드를 설치하는 경우 천장·반자·천장과 반자사이·덕트·선반등의 각 부분으로부터 하나의 스프링클러헤드까지의 수평거리는 ( ㄱ )미터 이하로 할 것
    5. 외벽에 설치된 창문에서 ( ㄴ )미터 이내에 스프링클러헤드를 배치하고, 배치된 헤드의 수평거리 이내에 창문이 모두 포함되도록 할 것. 다만, 다음 각 목의 어느 하나에 해당하는 경우에는 그렇지 않다
    나. 창문과 창문 사이의 수직부분이 내화구조로 ( ㄷ )센티미터 이상 이격되어 있거나...
  reference: 공동주택관리실무(주관식) - 공동주택의 화재안전성능기준
  answer: "ㄱ: 2.6, ㄴ: 0.6, ㄷ: 90"

- year: "2024"
  no: "78"
  type: short-answer
  question: |
    건축물의 에너지절약설계기준상 전기설비부문에 관한 용어의 정의이다. ( )에 들어갈 용어를 쓰시오.
    ( ㄱ )(이)라 함은 승강기가 균형추보다 무거운 상태로 하강(또는 반대의 경우)할 때 모터는 순간적으로 발전기로 동작하게 되며, 이 때 생산되는 전력을 다른 회로에서 전원으로 활용하는 방식으로 전력소비를 절감하는 장치를 말한다.
  reference: 공동주택관리실무(주관식) - 건축물의 에너지절약설계기준
  answer: "ㄱ: 회생제동장치"

- year: "2024"
  no: "79"
  type: short-answer
  question: |
    주택건설기준 등에 관한 규칙상 ( )에 들어갈 아라비아 숫자를 쓰시오.
    제8조(냉방설비 배기장치 설치공간의 기준) ① 영 제37조제6항에서 "국토교통부령으로 정하는 기준"이란 다음 각 호의 요건을 모두 갖춘 것을 말한다.
    3. 세대별 주거전용면적이 ( ㄱ )제곱미터를 초과하는 경우로서 세대 내 거실 또는 침실이 2개 이상인 경우에는 거실을 포함한 최소 ( ㄴ )개의 공간에 냉방설비 배기장치 연결배관을 설치할 것
  reference: 공동주택관리실무(주관식) - 주택건설기준 등에 관한 규칙
  answer: "ㄱ: 50, ㄴ: 2"

- year: "2024"
  no: "80"
  type: short-answer
  question: |
    도시가스사업법 시행규칙상 가스사용시설의 시설·기술·검사기준에 관한 내용이다. ( )에 들어갈 아라비아 숫자를 쓰시오.
    입상관과 화기(그 시설 안에서 사용하는 자체화기는 제외한다) 사이에 유지해야 하는 거리는 우회거리 ( ㄱ )m 이상으로 하고, 환기가 양호한 장소에 설치해야 하며 입상관의 밸브는 바닥으로부터 ( ㄴ )m 이상 2m 이내에 설치할 것. 다만, 보호 상자에 설치하는 경우에는 그러하지 아니하다.
  reference: 공동주택관리실무(주관식) - 도시가스사업법
  answer: "ㄱ: 2, ㄴ: 1.6"
`,uy=`- year: "2025"
  no: "1"
  type: choice
  question: |
    회계상 거래에 해당하는 것을 모두 고른 것은?

    ㄱ. 종업원을 채용하기로 계약하고 급여를 ₩5,000으로 책정하였다.
    ㄴ. 거래처로부터 상품을 ₩10,000에 매입하기로 계약하였다.
    ㄷ. 사무실을 임차하기로 계약하고 보증금 ₩30,000을 지급하였다.
    ㄹ. 상품을 ₩20,000에 판매하였으나 그 대금은 나중에 받기로 하였다.
  reference: 회계원리 | 회계처리 계정과목
  explanation: |
    회계상 거래는 자산·부채·자본의 변동을 초래하는 사건이다.
    ㄱ·ㄴ은 단순 계약이므로 회계 거래 아님.
    ㄷ 보증금 지급 → 자산(보증금) 증가, ㄹ 외상판매 → 수익 인식·매출채권 발생 ✓
  options:
    - text: ㄱ, ㄴ
    - text: ㄱ, ㄷ
    - text: ㄴ, ㄷ
    - text: ㄴ, ㄹ
    - text: ㄷ, ㄹ
      correct: true

- year: "2025"
  no: "2"
  type: choice
  question: |
    외부감사인이 다음과 같이 결론을 내리는 경우 한정의견에 해당하는 것을 모두 고른 것은?

    ㄱ. 감사인이 충분하고 적합한 감사증거를 입수한 결과, 왜곡표시가 재무제표에 개별적으로 또는 집합적으로 중요하나 전반적이지는 않다고 결론을 내리는 경우
    ㄴ. 감사인이 충분하고 적합한 감사증거를 입수한 결과, 왜곡표시가 재무제표에 개별적으로 또는 집합적으로 중요하며 동시에 전반적이라고 결론을 내리는 경우
    ㄷ. 감사인이 감사의견의 근거가 되는 충분하고 적합한 감사증거를 입수할 수 없었지만, 발견되지 아니한 왜곡표시가 재무제표에 미칠 수 있는 영향이 중요할 수는 있으나 전반적이지는 않을 것으로 결론을 내리는 경우
    ㄹ. 감사인이 감사의견의 근거가 되는 충분하고 적합한 감사증거를 입수할 수 없으며, 발견되지 아니한 왜곡표시가 있을 경우 이것이 재무제표에 미칠 수 있는 영향이 중요하고 동시에 전반적일 수 있다고 결론을 내리는 경우
  reference: 회계원리 | 회계감사
  explanation: |
    한정의견: ㄱ(충분 증거 입수 + 중요하나 비전반적 왜곡), ㄷ(증거 불충분 + 중요하나 비전반적).
    ㄴ은 부적정의견, ㄹ은 의견거절에 해당.
  options:
    - text: ㄱ, ㄴ
    - text: ㄱ, ㄷ
      correct: true
    - text: ㄱ, ㄹ
    - text: ㄴ, ㄹ
    - text: ㄷ, ㄹ

- year: "2025"
  no: "3"
  type: choice
  question: |
    (주)한국은 기중에 소모품을 ₩100,000에 구입하였으며, 기말 현재 남아 있는 소모품은 ₩90,000이다.
    수정전시산표상 소모품 잔액이 ₩120,000인 경우 기말 수정분개로 옳은 것은?

    (차변 / 대변)
  reference: 회계원리 | 회계처리 계정과목
  explanation: |
    수정전 소모품 잔액 ₩120,000, 기말 현재 남은 소모품 ₩90,000 → 차이 ₩30,000을 비용 처리.
    차) 소모품비 30,000 / 대) 소모품 30,000
  options:
    - text: "소모품비 30,000 / 소모품 30,000"
      correct: true
    - text: "소모품비 20,000 / 소모품 20,000"
    - text: "소모품비 10,000 / 소모품 10,000"
    - text: "소모품 20,000 / 소모품비 20,000"
    - text: "소모품 10,000 / 소모품비 10,000"

- year: "2025"
  no: "4"
  type: choice
  question: |
    장부마감 시 원장 기입에 관한 설명으로 옳은 것은?
  reference: 회계원리 | 회계처리 계정과목
  explanation: |
    수익 > 비용이면 집합손익 계정에 대변 잔액이 발생 → 차변에 마감(Dr. 집합손익 / Cr. 이익잉여금).
    ②수익은 차변 마감(Dr. 수익 / Cr. 집합손익). ③비용은 집합손익으로 마감. ④자산은 차기이월(맞음). ⑤부채는 차기이월.
  options:
    - text: 수익이 비용보다 큰 경우 집합손익계정 원장의 차변에 이익잉여금으로 마감한다.
      correct: true
    - text: 수익은 수익계정 원장의 대변에 집합손익으로 마감한다.
    - text: 비용은 비용계정 원장의 대변에 차기이월로 마감한다.
    - text: 자산은 자산계정 원장의 차변에 차기이월로 마감한다.
    - text: 부채는 부채계정 원장의 차변에 집합손익으로 마감한다.

- year: "2025"
  no: "5"
  type: choice
  question: |
    (주)한국이 20×1년도에 지급한 보험료는 ₩18,000이다. 재무상태표상 선급보험료 계정의 잔액이 다음과 같을 때,
    20×1년도 포괄손익계산서에 표시될 보험료는?

    | 계정과목   | 20×1년 초 | 20×1년 말 |
    |-----------|----------|----------|
    | 선급보험료 | ₩4,000   | ₩6,000   |
  reference: 회계원리 | 발생기준 수익인식
  explanation: |
    보험료비용 = 현금지급 - 기초 선급 + 기말 선급
    = ₩18,000 - ₩4,000 + ₩6,000 = ₩20,000
  options:
    - text: ₩16,000
    - text: ₩20,000
      correct: true
    - text: ₩22,000
    - text: ₩24,000
    - text: ₩26,000

- year: "2025"
  no: "6"
  type: choice
  question: |
    일반목적재무보고의 목적에 관한 설명으로 옳지 않은 것은?
  reference: 회계원리 | K-IFRS 개념체계 질적특성
  explanation: |
    ⑤ 과거 재무성과 및 수탁책임 이행 정보는 미래 수익 예측에 일반적으로 도움이 된다.
    "도움이 되지 않는다"고 한 ⑤가 틀린 설명.
  options:
    - text: 일반목적재무보고서는 기업의 경제적자원 및 보고기업에 대한 청구권에 관한 정보를 제공한다.
    - text: 보고기업의 재무성과에 대한 정보는 그 기업의 경제적자원에서 해당 기업이 창출한 수익을 이용자들이 이해하는 데 도움을 준다.
    - text: 보고기업의 경제적자원 및 청구권의 성격 및 금액에 대한 정보는 이용자들이 보고기업의 재무적 강점과 약점을 식별하는 데 도움을 줄 수 있다.
    - text: 보고기업의 한 기간의 재무성과에 대한 정보는 이용자들이 기업의 경제적자원에 대한 경영진의 수탁책임을 평가하는 데에도 도움을 줄 수 있다.
    - text: 보고기업의 과거 재무성과와 그 경영진이 수탁책임을 어떻게 이행했는지에 대한 정보는 기업의 경제적자원에서 발생하는 미래 수익을 예측하는 데 일반적으로 도움이 되지 않는다.
      correct: true

- year: "2025"
  no: "7"
  type: choice
  question: |
    유용한 재무정보의 질적특성 중 보강적 질적특성에 해당하는 것을 모두 고른 것은?

    ㄱ. 표현충실성   ㄴ. 목적적합성   ㄷ. 비교가능성
    ㄹ. 이해가능성   ㅁ. 검증가능성
  reference: 회계원리 | K-IFRS 개념체계 질적특성
  explanation: |
    근본적 질적특성: 목적적합성(ㄴ), 표현충실성(ㄱ)
    보강적 질적특성: 비교가능성(ㄷ), 검증가능성(ㅁ), 적시성, 이해가능성(ㄹ) → ㄷ,ㄹ,ㅁ
  options:
    - text: ㄱ, ㄴ, ㄷ
    - text: ㄱ, ㄴ, ㅁ
    - text: ㄱ, ㄷ, ㄹ
    - text: ㄴ, ㄷ, ㅁ
    - text: ㄷ, ㄹ, ㅁ
      correct: true

- year: "2025"
  no: "8"
  type: choice
  question: |
    재무제표 표시에 관한 설명으로 옳지 않은 것은?
  reference: 회계원리 | K-IFRS 1001 재무제표 표시
  explanation: |
    ⑤ K-IFRS 요구사항을 모두 충족한 경우에만 준수 사실을 기재할 수 있다.
    모두 충족하지 않더라도 기재할 수 있다고 한 ⑤가 틀린 설명.
  options:
    - text: 각각의 재무제표는 전체 재무제표에서 동등한 비중으로 표시한다.
    - text: 당기손익과 기타포괄손익은 단일의 포괄손익계산서에 두 부분으로 나누어 표시할 수 있다.
    - text: 재무제표는 동일한 문서에 포함되어 함께 공표되는 그 밖의 정보와 명확하게 구분되고 식별되어야 한다.
    - text: 재무제표 항목의 표시나 분류를 변경하는 경우 실무적으로 적용할 수 없는 것이 아니라면 비교금액도 재분류해야 한다.
    - text: 재무제표가 한국채택국제회계기준의 요구사항을 모두 충족한 경우가 아니라도 한국채택국제회계기준을 준수하여 작성되었다고 기재한다.
      correct: true

- year: "2025"
  no: "9"
  type: choice
  question: |
    유동부채로 분류되지 않는 것은?
  reference: 회계원리 | K-IFRS 1001 재무제표 표시
  explanation: |
    이연법인세부채는 비유동부채로 분류한다(K-IFRS 1012).
    당좌차월, 매입채무, 미지급배당금, 유동성장기차입금은 유동부채.
  options:
    - text: 당좌차월
    - text: 매입채무
    - text: 미지급배당금
    - text: 이연법인세부채
      correct: true
    - text: 유동성장기차입금

- year: "2025"
  no: "10"
  type: choice
  question: |
    (주)한국의 20×1년 재고자산 관련 자료는 다음과 같다. 가중평균(평균원가)소매재고법에 따라
    측정된 (주)한국의 20×1년 기말재고자산 장부금액은? (단, 재고자산감모손실과 재고자산평가손실은 없다.)

    | 구분      | 원가       | 판매가격    |
    |----------|-----------|-----------|
    | 기초재고자산 | ₩90,000   | ₩100,000  |
    | 당기매입액  | 630,000   | 900,000   |
    | 매출액     | -         | 800,000   |
  reference: 회계원리 | K-IFRS 1002 재고자산 원가배분
  explanation: |
    원가율 = (90,000+630,000)/(100,000+900,000) = 720,000/1,000,000 = 72%
    기말 판매가 재고 = 1,000,000 - 800,000 = 200,000
    기말 원가 재고 = 200,000 × 72% = ₩144,000
  options:
    - text: ₩140,000
    - text: ₩144,000
      correct: true
    - text: ₩160,000
    - text: ₩180,000
    - text: ₩224,000

- year: "2025"
  no: "11"
  type: choice
  question: |
    (주)한국의 20×1년 재고자산 관련 자료는 다음과 같다. (주)한국은 재고자산의 장부기록방법으로는
    계속기록법, 단위원가결정 방법으로는 선입선출법을 적용하고 있다. (주)한국의 20×1년도 매출총이익은?
    (단, 재고자산감모손실과 재고자산평가손실은 없다.)

    | 일자    | 적요   | 수량(단위) | 단위당 원가 | 단위당 판매가격 |
    |--------|-------|---------|----------|-------------|
    | 1월 1일 | 기초재고 | 100     | ₩50      |             |
    | 4월 1일 | 매입   | 150     | 60       |             |
    | 6월 1일 | 매출   | 200     |          | ₩100        |
    | 9월 1일 | 매입   | 100     | 65       |             |
    | 11월 1일| 매입   | 150     | 70       |             |
    | 12월 1일| 매출   | 100     |          | 120         |
  reference: 회계원리 | K-IFRS 1002 재고자산 원가배분
  explanation: |
    6/1 매출 200단위(FIFO): 기초100×50=5,000 + 4월분100×60=6,000 → 매출원가 11,000, 매출 20,000
    12/1 매출 100단위(FIFO): 4월분 잔여50×60=3,000 + 9월분50×65=3,250 → 매출원가 6,250, 매출 12,000
    총 매출총이익 = (20,000-11,000) + (12,000-6,250) = 9,000 + 5,750 = ₩14,750
  options:
    - text: ₩13,750
    - text: ₩14,000
    - text: ₩14,750
      correct: true
    - text: ₩17,250
    - text: ₩18,600

- year: "2025"
  no: "12"
  type: choice
  question: |
    (주)한국은 20×1년 12월 31일 창고에 보관하고 있던 상품 전부가 폭우로 인해 소실되었다.
    (주)한국의 20×1년 기초상품금액은 ₩5,000, 당기상품매입액은 ₩140,000, 매출액은 ₩150,000이다.
    (주)한국은 원가에 원가의 25%에 해당하는 이윤을 가산한 금액을 판매가격으로 책정하고 있다.
    20×1년 12월 31일 폭우로 인해 소실된 상품 추정액은? (단, (주)한국은 상품을 모두 창고에 보관한다.)
  reference: 회계원리 | K-IFRS 1002 재고자산 범위
  explanation: |
    매가(원가+25% 이윤) → 원가율 = 1/1.25 = 80%
    매출원가 = 150,000 × 80% = 120,000
    기말 재고(소실액) = 기초5,000 + 매입140,000 - 매출원가120,000 = ₩25,000
  options:
    - text: ₩5,000
    - text: ₩20,000
    - text: ₩25,000
      correct: true
    - text: ₩31,250
    - text: ₩32,500

- year: "2025"
  no: "13"
  type: choice
  question: |
    (주)한국의 20×1년 회계 자료는 다음과 같다. (주)한국의 20×1년도 총매입액은?

    ○ 기초재고자산 ₩40,000   ○ 총매출액   ₩498,000
    ○ 기말재고자산  30,000   ○ 매출할인    10,000
    ○ 총매입액      ?       ○ 매출운임     5,000
    ○ 매입환출      15,000   ○ 매출에누리   8,000
    ○ 매입할인       5,000   ○ 매출총이익  70,000
  reference: 회계원리 | K-IFRS 1002 재고자산 취득원가
  explanation: |
    순매출액 = 498,000 - 10,000 - 8,000 = 480,000 (매출운임은 판매비)
    매출원가 = 480,000 - 70,000 = 410,000
    순매입액 = 매출원가 = 기초 + 순매입 - 기말 → 40,000 + 순매입 - 30,000 = 410,000 → 순매입 = 400,000
    총매입액 = 400,000 + 매입환출15,000 + 매입할인5,000 = ₩420,000
  options:
    - text: ₩380,000
    - text: ₩400,000
    - text: ₩415,000
    - text: ₩420,000
      correct: true
    - text: ₩425,000

- year: "2025"
  no: "14"
  type: choice
  question: |
    20×1년 초 (주)한국은 사무용 건물을 (주)대한의 토지와 교환하면서 추가적으로 현금 ₩3,000을
    (주)대한에게 지급하였다. 교환일 현재 건물의 장부금액은 ₩30,000(취득원가 ₩90,000, 감가상각누계액
    ₩60,000)이며, 토지의 장부금액은 ₩25,000이다. 교환 시 건물의 공정가치는 ₩40,000으로 신뢰성
    있게 측정되었다. (주)한국이 자산 교환 시 인식할 토지의 취득원가는?
    (단, 동 교환거래는 상업적 실질이 존재하며, 건물의 공정가치가 토지의 공정가치보다 명백하다.)
  reference: 회계원리 | K-IFRS 1016 유형자산 취득원가
  explanation: |
    제공 자산의 공정가치 기준으로 취득원가 결정.
    토지 취득원가 = 건물 공정가치 + 추가 지급 현금 = 40,000 + 3,000 = ₩43,000
  options:
    - text: ₩25,000
    - text: ₩30,000
    - text: ₩37,000
    - text: ₩40,000
    - text: ₩43,000
      correct: true

- year: "2025"
  no: "15"
  type: choice
  question: |
    (주)한국은 20×1년 초 토지(유형자산)를 ₩70,000에 취득하였다. (주)한국은 토지에 대하여 재평가모형을
    적용하고 매년 말 재평가한다. 동 토지의 공정가치가 다음과 같을 경우, (주)한국이 동 토지와 관련하여
    20×2년 말 재무상태표의 기타포괄손익누계액으로 인식할 재평가잉여금은?
    (단, 손상은 발생하지 않았다.)

    | 구분   | 20×1년 말  | 20×2년 말  |
    |------|----------|----------|
    | 공정가치 | ₩65,000  | ₩80,000  |
  reference: 회계원리 | K-IFRS 1016 유형자산
  explanation: |
    20×1 말: 65,000 - 70,000 = -5,000 → 재평가손실 ₩5,000 (P&L)
    20×2 말: 80,000 - 65,000 = +15,000 → 먼저 손실 역전 5,000(P&L), 나머지 10,000은 OCI
    재평가잉여금(OCI누계) = ₩10,000
  options:
    - text: ₩0
    - text: ₩5,000
    - text: ₩8,000
    - text: ₩10,000
      correct: true
    - text: ₩15,000

- year: "2025"
  no: "16"
  type: choice
  question: |
    잔존가치가 변동하지 않는다고 가정할 때, 자산의 내용연수 동안 매 기간 일정액의 감가상각액을
    계상하는 감가상각방법은?
  reference: 회계원리 | K-IFRS 1016 유형자산
  explanation: |
    정액법: (취득원가 - 잔존가치) / 내용연수 → 매기 동일 금액 상각.
  options:
    - text: 정액법
      correct: true
    - text: 정률법
    - text: 연수합계법
    - text: 이중체감법
    - text: 체증상각법

- year: "2025"
  no: "17"
  type: choice
  question: |
    (주)한국은 20×1년 초 본사건물(내용연수 4년, 잔존가치 ₩0, 정액법 상각, 원가모형 적용)을
    ₩100,000에 취득하였다. (주)한국은 20×2년 초 동 건물에 대하여 ₩15,000을 지출하였고,
    이는 자산의 인식요건을 충족하며, 동 지출로 인하여 건물의 잔존가치가 ₩3,000 증가하였다.
    (주)한국이 동 건물과 관련하여 20×2년도에 인식할 감가상각비는? (단, 손상은 발생하지 않았다.)
  reference: 회계원리 | K-IFRS 1016 유형자산
  explanation: |
    20×1 말 장부금액 = 100,000 - 25,000 = 75,000
    20×2 초 지출 후: 75,000 + 15,000 = 90,000, 잔존가치 = 0+3,000 = 3,000
    잔여 내용연수 = 3년
    20×2 감가상각 = (90,000-3,000)/3 = 87,000/3 = ₩29,000
  options:
    - text: ₩25,000
    - text: ₩26,000
    - text: ₩28,000
    - text: ₩29,000
      correct: true
    - text: ₩30,000

- year: "2025"
  no: "18"
  type: choice
  question: |
    (주)한국은 20×1년 초 건물(내용연수 5년, 잔존가치 없음, 정액법 상각)을 ₩100,000에 취득하고
    투자부동산으로 분류하였다. (주)한국은 투자부동산에 대해 공정가치모형을 적용하고 있으며,
    동 건물에 대한 20×1년 말 공정가치는 ₩110,000이다. (주)한국은 20×2년 7월 1일 동 건물을
    ₩90,000에 처분하였다. 동 건물에 대한 회계처리가 20×1년도와 20×2년도의 당기순이익에 미치는 영향은?

    (20×1년도 / 20×2년도)
  reference: 회계원리 | K-IFRS 1040 투자부동산
  explanation: |
    공정가치모형 → 감가상각 없음.
    20×1: 공정가치 110,000-100,000 = +₩10,000 증가
    20×2: 처분이익 = 90,000-110,000 = -₩20,000 감소
  options:
    - text: "₩10,000 증가 / ₩20,000 감소"
      correct: true
    - text: "₩10,000 증가 / ₩10,000 감소"
    - text: "₩10,000 증가 / ₩10,000 증가"
    - text: "₩20,000 증가 / ₩20,000 감소"
    - text: "₩20,000 증가 / ₩10,000 증가"

- year: "2025"
  no: "19"
  type: choice
  question: |
    (주)한국은 20×1년 7월 1일에 주식A를 취득일의 공정가치인 ₩50,000에 취득하고 기타포괄손익-공정가치측정
    금융자산으로 분류하였다. (주)한국은 20×2년 4월 1일에 주식A와 관련하여 ₩1,000의 현금배당금을
    수령하고, 20×2년 12월 1일에 주식A를 ₩55,000에 전량 매각하였다. 주식A의 공정가치가 다음과 같을 때,
    주식A와 관련된 회계처리가 (주)한국의 20×2년도 당기순이익에 미치는 영향은? (단, 주식매매수수료는 없다.)

    | 구분   | 20×1년 12월 31일 | 20×2년 4월 1일 | 20×2년 12월 1일 |
    |------|----------------|--------------|----------------|
    | 공정가치 | ₩53,500        | ₩52,000      | ₩55,000        |
  reference: 회계원리 | K-IFRS 1109 금융자산
  explanation: |
    FVOCI 지분상품: 평가손익→OCI, 배당금→P&L, 처분시 OCI 재분류 불가.
    20×2 당기순이익 영향: 배당금 ₩1,000만 P&L → ₩1,000 증가
  options:
    - text: ₩1,000 증가
      correct: true
    - text: ₩1,500 증가
    - text: ₩3,000 증가
    - text: ₩5,000 증가
    - text: ₩6,000 증가

- year: "2025"
  no: "20"
  type: choice
  question: |
    (주)한국은 20×1년 1월 1일에 (주)대한이 발행한 사채(액면금액 ₩1,000,000, 표시이자율 연 10%,
    매년 말 이자지급, 만기 3년)를 공정가치로 취득하고 상각후원가 측정 금융자산으로 분류하였다.
    취득 당시 유효이자율은 연 8%이다. (주)한국이 동 사채를 만기까지 보유할 때, 보유기간 동안
    인식할 이자수익 총액은? (단, 사채발행일과 취득일은 동일하며, 단수차이가 발생할 경우 가장 근사치를 선택한다.)

    | 기간 | 단일금액 ₩1의 현재가치 |        | 정상연금 ₩1의 현재가치 |        |
    |-----|---------------------|--------|---------------------|--------|
    |     | 8%                  | 10%    | 8%                  | 10%    |
    | 3   | 0.7938              | 0.7513 | 2.5771              | 2.4869 |
  reference: 회계원리 | K-IFRS 1032 사채
  explanation: |
    취득원가 = 1,000,000×0.7938 + 100,000×2.5771 = 793,800 + 257,710 = 1,051,510
    총 이자수익 = 총 현금수령 - 취득원가 = (3×100,000+1,000,000) - 1,051,510 = 1,300,000 - 1,051,510 = ₩248,490
  options:
    - text: ₩228,690
    - text: ₩240,000
    - text: ₩248,490
      correct: true
    - text: ₩289,748
    - text: ₩300,000

- year: "2025"
  no: "21"
  type: choice
  question: |
    20×1년 말 현재 (주)한국의 장부상 당좌예금 잔액과 은행 측 잔액증명서상 잔액의 불일치 원인은
    다음과 같다. 불일치 원인을 조정한 후의 올바른 당좌예금 잔액이 ₩200,000일 때,
    (주)한국의 조정 전 장부상 당좌예금 잔액은?

    ○ (주)한국은 입금처리하였으나, 은행에서 미기록한 예금: ₩40,000
    ○ (주)한국에서 회계처리하지 않은 은행수수료: ₩10,000
    ○ 거래처가 입금한 금액 중 은행으로부터 통보받지 못한 금액: ₩30,000
    ○ (주)한국이 발행한 수표 중 은행에서 인출되지 않은 금액: ₩25,000
    ○ (주)한국이 은행에 예입한 ₩50,000의 수표를 회사장부에 ₩5,000으로 기록
  reference: 회계원리 | 은행계정조정
  explanation: |
    회사 장부 조정항목:
    +₩30,000 (거래처 입금 통보 미수령 → 회사 가산)
    +₩45,000 (수표 오기록: 50,000 → 5,000으로 기록, 차액 가산)
    -₩10,000 (은행수수료 미처리 → 차감)
    조정 전 = 200,000 - 30,000 - 45,000 + 10,000 = ₩135,000
  options:
    - text: ₩120,000
    - text: ₩135,000
      correct: true
    - text: ₩150,000
    - text: ₩185,000
    - text: ₩225,000

- year: "2025"
  no: "22"
  type: choice
  question: |
    (주)한국은 매출처로부터 받은 액면금액 ₩100,000(발행일 20×1년 7월 1일, 만기일 20×1년 12월 31일,
    표시이자율 연 9%, 만기 이자수취)인 이자부어음을 20×1년 8월 1일 은행에 이자율 연 12% 조건으로
    할인하였다. 동 어음 할인으로 (주)한국이 할인료를 제외하고 수취한 현금은?
    (단, 어음할인은 제거조건을 충족하며, 이자는 월할계산한다.)
  reference: 회계원리 | K-IFRS 1109 금융자산
  explanation: |
    만기금액 = 100,000 + 100,000×9%×6/12 = 104,500
    할인기간 = 8/1~12/31 = 5개월
    할인액 = 104,500 × 12% × 5/12 = 5,225
    수취금액 = 104,500 - 5,225 = ₩99,275
  options:
    - text: ₩98,525
    - text: ₩99,275
      correct: true
    - text: ₩100,000
    - text: ₩100,025
    - text: ₩104,500

- year: "2025"
  no: "23"
  type: choice
  question: |
    금융부채에 해당하는 것을 모두 고른 것은?

    ㄱ. 차입금   ㄴ. 선수금   ㄷ. 충당부채
    ㄹ. 미지급법인세   ㅁ. 지급어음
  reference: 회계원리 | K-IFRS 1032 금융상품
  explanation: |
    금융부채: 계약상 현금이나 금융자산 지급 의무.
    차입금(ㄱ), 지급어음(ㅁ) → 금융부채 ✓
    선수금(비금융), 충당부채(비금융), 미지급법인세(세금) → 금융부채 아님.
  options:
    - text: ㄱ, ㄷ
    - text: ㄱ, ㅁ
      correct: true
    - text: ㄴ, ㄹ
    - text: ㄱ, ㄷ, ㄹ
    - text: ㄴ, ㄹ, ㅁ

- year: "2025"
  no: "24"
  type: choice
  question: |
    (주)한국은 20×1년 초 사채(액면금액 ₩100,000, 표시이자율 연 5%, 매년 말 이자지급, 만기 3년)를
    ₩92,268에 발행하고 상각후원가로 측정하였다. 동 사채의 20×1년 말 장부금액이 ₩94,649인 경우,
    (주)한국이 20×2년도에 인식할 이자비용은? (단, 단수차이가 발생할 경우 가장 근사치를 선택한다.)
  reference: 회계원리 | K-IFRS 1032 사채
  explanation: |
    유효이자율 = (5,000 + (94,649-92,268)) / 92,268 ≈ 8%
    20×2 이자비용 = 94,649 × 8% = ₩7,571.9 ≈ ₩7,571
  options:
    - text: ₩5,679
    - text: ₩6,625
    - text: ₩7,571
      correct: true
    - text: ₩8,518
    - text: ₩9,465

- year: "2025"
  no: "25"
  type: choice
  question: |
    (주)한국은 20×1년 4월 1일부터 제품을 판매하기 시작하면서, 제품매출액의 2%에 해당하는 금액을
    제품보증비용(보증기간 2년)으로 추정하였다. 20×1년과 20×2년의 제품매출액과 보증비용 지출액이
    다음과 같을 때, 제품보증과 관련하여 20×2년 말 재무상태표에 인식할 충당부채는?
    (단, 제품보증은 확신유형보증이다.)

    | 연도   | 제품매출액   | 보증비용 지출액 |
    |-------|-----------|-------------|
    | 20×1년 | ₩300,000  | ₩5,000      |
    | 20×2년 | 500,000   | 8,000       |
  reference: 회계원리 | K-IFRS 1037 충당부채
  explanation: |
    20×1 말: 설정 6,000 - 지출 5,000 = 잔액 1,000
    20×2: +설정 10,000 - 지출 8,000 = 순증 2,000
    20×2 말: 1,000 + 2,000 = ₩3,000
  options:
    - text: ₩2,000
    - text: ₩3,000
      correct: true
    - text: ₩6,000
    - text: ₩10,000
    - text: ₩16,000

- year: "2025"
  no: "26"
  type: choice
  question: |
    (주)한국의 20×1년 초 자본총계는 ₩500,000이다. 20×1년 중 다음과 같은 거래가 발생하였다고 할 때,
    20×1년 말 자본총계는?

    ○ 보통주 10주(주당 액면금액 ₩1,000)를 주당 ₩2,000에 발행하여 전액 납입받았으며, 주식발행비 ₩3,000을 현금으로 지급하였다.
    ○ 보통주 20주(주당 액면금액 ₩1,000)를 주당 ₩900에 매입하여 소각하였다.
  reference: 회계원리 | 재무상태표
  explanation: |
    주식 발행: 10주 × 2,000 = 20,000 납입, 발행비 -3,000 → 자본 +17,000
    자기주식 소각: 20주 × 900 = 18,000 지급 → 자본 -18,000
    20×1 말 자본 = 500,000 + 17,000 - 18,000 = ₩499,000
  options:
    - text: ₩490,000
    - text: ₩497,000
    - text: ₩499,000
      correct: true
    - text: ₩500,000
    - text: ₩502,000

- year: "2025"
  no: "27"
  type: choice
  question: |
    20×1년 초 (주)한국은 (주)대한과 매출액의 5%를 판매수수료로 지급하는 위탁판매계약을 체결하였다.
    20×1년 (주)한국은 (주)대한에 단위당 원가 ₩800인 상품 100개를 적송하였다. (주)대한은 20×1년 중
    수탁한 상품 중 50개를 단위당 ₩1,000에 최종고객에게 판매하고 수탁상품 매출계산서와 함께
    판매수수료를 제외한 나머지 금액을 (주)한국에 송금하였다. 동 위탁판매와 관련된 회계처리가
    (주)한국의 20×1년도 당기순이익에 미치는 영향은?
    (단, (주)대한에 적송한 재화의 통제권은 최종고객에게 판매되기 전까지 (주)한국이 계속 보유한다.)
  reference: 회계원리 | K-IFRS 1115 수익인식
  explanation: |
    매출 = 50 × 1,000 = 50,000
    매출원가 = 50 × 800 = 40,000
    판매수수료 = 50,000 × 5% = 2,500
    당기순이익 영향 = 50,000 - 40,000 - 2,500 = ₩7,500 증가
  options:
    - text: ₩7,500 증가
      correct: true
    - text: ₩9,500 증가
    - text: ₩10,000 증가
    - text: ₩12,500 증가
    - text: ₩15,000 증가

- year: "2025"
  no: "28"
  type: choice
  question: |
    20×1년 초 (주)한국은 (주)대한과 총계약금액에 변동이 없는 용역제공 계약을 체결하였으며,
    용역제공기간은 20×1년 초부터 20×3년 말까지 3년이다. 용역과 관련된 20×1년의 자료가 다음과 같을 경우,
    동 용역제공계약의 총계약금액은?
    (단, 진행률에 의해 계약수익을 인식하며, 진행률은 총추정계약원가 대비 누적발생계약원가로 산정한다.)

    ○ 20×1년도 계약원가 발생액: ₩20,000
    ○ 20×1년 말에 추정한 추가소요예정 계약원가: ₩80,000
    ○ 20×1년도에 인식한 용역계약이익: ₩40,000
  reference: 회계원리 | K-IFRS 1115 수행의무
  explanation: |
    진행률 = 20,000 / (20,000+80,000) = 20%
    총계약금액 × 20% - 20,000(원가) = 40,000(이익)
    총계약금액 × 20% = 60,000
    총계약금액 = ₩300,000
  options:
    - text: ₩160,000
    - text: ₩200,000
    - text: ₩240,000
    - text: ₩300,000
      correct: true
    - text: ₩380,000

- year: "2025"
  no: "29"
  type: choice
  question: |
    아파트 관리용역을 제공하는 (주)한국의 현금흐름표상 투자활동 현금흐름에 속하지 않는 것은?
  reference: 회계원리 | K-IFRS 1007 현금흐름표
  explanation: |
    장기차입에 따른 현금유입은 재무활동 현금흐름에 속한다.
    나머지 ①~④ 모두 투자활동 현금흐름.
  options:
    - text: 유형자산 처분에 따른 현금유입
    - text: 상각후원가 측정 금융자산의 취득에 따른 현금유출
    - text: 대여금의 회수에 따른 현금유입
    - text: 무형자산 취득에 따른 현금유출
    - text: 장기차입에 따른 현금유입
      correct: true

- year: "2025"
  no: "30"
  type: choice
  question: |
    20×1년 초 (주)한국의 유통보통주식수는 500주(주당 액면금액 ₩1,000)이다. (주)한국은 20×1년 7월 1일
    자기주식 100주를 취득하였으며, 자기주식 취득을 제외하고는 유통보통주식수에 영향을 미치는 거래는
    없었다. 20×1년도 (주)한국의 당기순이익이 ₩90,000일 때, (주)한국의 20×1년 기본주당순이익은?
    (단, (주)한국은 우선주를 발행하지 않았으며, 가중평균유통보통주식수는 월수를 기준으로 산정한다.)
  reference: 회계원리 | K-IFRS 1033 주당이익
  explanation: |
    가중평균유통주식수 = 500×12/12 - 100×6/12 = 500 - 50 = 450주
    기본EPS = 90,000 / 450 = ₩200
  options:
    - text: ₩200
      correct: true
    - text: ₩205
    - text: ₩210
    - text: ₩215
    - text: ₩225

- year: "2025"
  no: "31"
  type: choice
  question: |
    (주)한국의 다음 자료를 이용하여 계산한 20×1년 기말 재무상태표상 매출채권은?
    (단, 매출채권의 손상차손은 없다.)

    ○ 20×1년 기초매출채권: ₩400,000
    ○ 20×1년도 신용매출액: ₩5,000,000
    ○ 20×1년도 신용매출액과 평균매출채권을 이용하여 계산한 매출채권회전율: 10회
  reference: 회계원리 | 재무비율분석
  explanation: |
    평균매출채권 = 5,000,000 / 10 = 500,000
    (400,000 + 기말) / 2 = 500,000
    기말 매출채권 = ₩600,000
  options:
    - text: ₩400,000
    - text: ₩450,000
    - text: ₩500,000
    - text: ₩550,000
    - text: ₩600,000
      correct: true

- year: "2025"
  no: "32"
  type: choice
  question: |
    (주)한국의 20×1년 6월 말 현재 유동자산은 ₩125,000, 당좌자산은 ₩20,000, 유동부채는 ₩100,000이다.
    (주)한국은 20×1년 7월 1일에 상품을 ₩10,000(원가 ₩5,000)에 판매하면서 현금 ₩5,000을 수령하고
    나머지는 1달 후에 받기로 하였다. 동 거래를 반영한 후의 당좌비율은?
    (단, 상품기록은 계속기록법을 적용한다.)
  reference: 회계원리 | 재무비율분석
  explanation: |
    거래 후: 현금 +5,000, 매출채권 +5,000 → 당좌자산 = 20,000+5,000+5,000 = 30,000
    당좌비율 = 30,000/100,000 = 30%
  options:
    - text: 20%
    - text: 25%
    - text: 30%
      correct: true
    - text: 130%
    - text: 135%

- year: "2025"
  no: "33"
  type: choice
  question: |
    (주)한국의 당기에 발생한 원가 자료는 다음과 같다.

    ○ 기본원가(prime cost): ₩25,000
    ○ 전환원가(conversion cost): ₩30,000
    ○ 직접노무원가: ₩10,000

    기초 재공품보다 기말 재공품이 ₩3,000 더 많을 때, 당기제품제조원가는?
  reference: 회계원리 | 원가계산
  explanation: |
    직접재료비 = 기본원가 - 직접노무비 = 25,000-10,000 = 15,000
    제조간접비 = 전환원가 - 직접노무비 = 30,000-10,000 = 20,000
    총제조원가 = 15,000+10,000+20,000 = 45,000
    당기제품제조원가 = 45,000 - (기말-기초 재공품) = 45,000-3,000 = ₩42,000
  options:
    - text: ₩42,000
      correct: true
    - text: ₩45,000
    - text: ₩48,000
    - text: ₩52,000
    - text: ₩58,000

- year: "2025"
  no: "34"
  type: choice
  question: |
    (주)한국은 두 개의 보조부문(S1, S2)과 두 개의 제조부문(P1, P2)으로 제품을 생산하고 있다.
    각 부문원가와 용역수수관계는 다음과 같다.

    |      | 보조부문    |         | 제조부문 |         |
    |      | S1         | S2      | P1      | P2      |
    | 부문원가 | ₩80,000  | ₩70,000 | ?       | ?       |
    | S1   | -          | 20%     | 50%     | 30%     |
    | S2   | 30%        | -       | 40%     | 30%     |

    직접배분법으로 보조부문원가를 제조부문에 배분하는 경우, 제조부문 P1에 배분될 총 보조부문원가는?
  reference: 회계원리 | 부문별 원가계산
  explanation: |
    직접배분법: 보조부문 간 배분 무시.
    S1→P1: 50/(50+30) × 80,000 = 50,000
    S2→P1: 40/(40+30) × 70,000 = 40,000
    P1 합계 = ₩90,000
  options:
    - text: ₩70,000
    - text: ₩80,000
    - text: ₩90,000
      correct: true
    - text: ₩100,000
    - text: ₩110,000

- year: "2025"
  no: "35"
  type: choice
  question: |
    다음에 설명하는 원가계산제도는?

    원가요소별로 수량 표준과 가격 표준을 설정하여 이를 기준으로 제품의 원가계산을 하고,
    차이분석을 통하여 원가를 관리 및 통제하는 제도
  reference: 회계원리 | 표준원가계산 차이분석
  explanation: |
    수량 표준과 가격 표준을 설정하고 차이분석으로 원가 통제 → 표준원가계산.
  options:
    - text: 실제원가계산
    - text: 정상원가계산
    - text: 활동기준원가계산
    - text: 품질원가계산
    - text: 표준원가계산
      correct: true

- year: "2025"
  no: "36"
  type: choice
  question: |
    (주)한국은 선입선출법을 적용하여 종합원가계산을 하며, 전환원가는 전체 공정에 걸쳐 균등하게
    발생한다. 관련 자료는 다음과 같으며, 괄호 안의 숫자는 전환원가 완성도를 의미한다.

    | 기초 재공품      | 당기 착수  | 기말 재공품      |
    |---------------|---------|---------------|
    | 200단위 (40%) | 800단위  | 100단위 (50%) |

    완성품환산량 단위당 전환원가가 ₩100이라면, 당기에 발생한 전환원가는?
    (단, 공손과 감손은 발생하지 않는다.)
  reference: 회계원리 | 종합원가계산
  explanation: |
    선입선출법 전환원가 완성품환산량:
    기초 재공품 완성분: 200×60% = 120
    당기 착수 완성분: (200+800-100-200) = 700
    기말 재공품: 100×50% = 50
    합계 = 870단위
    전환원가 = 870 × ₩100 = ₩87,000
  options:
    - text: ₩80,000
    - text: ₩83,000
    - text: ₩85,000
    - text: ₩87,000
      correct: true
    - text: ₩95,000

- year: "2025"
  no: "37"
  type: choice
  question: |
    (주)한국의 20×1년 기초 제품은 없고, 당기 제품 생산수량은 2,000단위이다. 20×1년 단위당 변동제조간접원가는
    ₩200이고, 총고정제조간접원가는 ₩600,000이다. 20×1년 전부원가계산에 의한 영업이익이
    변동원가계산에 의한 영업이익보다 ₩120,000 더 많은 경우, 20×1년 제품 판매수량은?
    (단, 기초와 기말 재공품은 없다.)
  reference: 회계원리 | 전부원가 vs 변동원가
  explanation: |
    단위당 고정제조간접원가 = 600,000/2,000 = ₩300
    전부-변동 차이 = 기말재고 × 300 = 120,000 → 기말재고 = 400단위
    판매수량 = 2,000 - 400 = ₩1,600단위
  options:
    - text: 1,400단위
    - text: 1,500단위
    - text: 1,600단위
      correct: true
    - text: 1,760단위
    - text: 1,860단위

- year: "2025"
  no: "38"
  type: choice
  question: |
    (주)한국은 단일 제품을 생산·판매하고 있다. 20×1년 제품의 단위당 판매가격은 ₩100이고,
    단위당 변동원가는 ₩80이며, 손익분기점 판매수량은 8,000단위이다.
    20×1년에 ₩50,000의 영업이익을 얻기 위한 제품 판매수량은? (단, 기초와 기말 재고자산은 없다.)
  reference: 회계원리 | CVP 분석
  explanation: |
    고정원가 = 8,000 × (100-80) = ₩160,000
    목표판매수량 = (160,000+50,000)/(100-80) = 210,000/20 = 10,500단위
  options:
    - text: 10,000단위
    - text: 10,500단위
      correct: true
    - text: 11,000단위
    - text: 11,500단위
    - text: 12,000단위

- year: "2025"
  no: "39"
  type: choice
  question: |
    (주)한국은 단일제품을 생산·판매한다. 제품의 단위당 판매가격은 ₩1,000이고, 단위당 변동원가는
    ₩600이며, 총고정원가는 ₩1,200,000이다. 그 동안 거래가 없던 곳으로부터 제품 500단위를
    단위당 ₩800에 구입하겠다는 특별주문을 받았다. 현재 유휴생산능력으로 제품 300단위를 생산할 수
    있으나, 특별주문을 전량 수락하기 위해서는 정규시장 판매량을 200단위 줄여야 한다.
    특별주문 전량 수락이 영업이익에 미치는 영향은?
  reference: 회계원리 | 특별주문 의사결정
  explanation: |
    특별주문 공헌이익 = 500 × (800-600) = 100,000
    기회비용(정규시장 포기) = 200 × (1,000-600) = 80,000
    순효과 = 100,000 - 80,000 = ₩20,000 증가
  options:
    - text: ₩10,000 감소
    - text: ₩10,000 증가
    - text: ₩20,000 감소
    - text: ₩20,000 증가
      correct: true
    - text: ₩30,000 감소

- year: "2025"
  no: "40"
  type: choice
  question: |
    (주)한국은 제품 단위당 4kg의 재료를 사용하며, 재료의 kg당 가격은 ₩50이다. (주)한국은 다음 분기
    재료 목표사용량의 20%를 분기 말 재료 재고로 유지하는 정책을 적용하고 있다. 3분기 목표 제품
    생산수량은 5,000단위이고, 4분기 목표 생산수량은 4,800단위이다. 3분기의 재료구입예산은?
    (단, 기초와 기말 재공품은 없다.)
  reference: 회계원리 | 예산편성
  explanation: |
    3분기 사용량 = 5,000×4 = 20,000 kg
    기말 재고 = 4,800×4×20% = 3,840 kg
    기초 재고 = 5,000×4×20% = 4,000 kg
    구입량 = 20,000+3,840-4,000 = 19,840 kg
    구입예산 = 19,840×50 = ₩992,000
  options:
    - text: ₩988,000
    - text: ₩992,000
      correct: true
    - text: ₩994,000
    - text: ₩1,004,000
    - text: ₩1,008,000

- year: "2025"
  no: "41"
  type: choice
  question: |
    기초판의 형식에 따른 분류에 해당하지 않는 것은?
  reference: 공동주택시설개론 | 기초
  explanation: |
    기초판 형식: 독립기초, 연속(줄)기초, 온통(매트)기초, 복합기초.
    잠함기초(케이슨 공법)는 기초 시공법이지 기초판 형식 분류에 해당하지 않음.
  options:
    - text: 독립기초
    - text: 잠함기초
      correct: true
    - text: 연속기초
    - text: 온통기초
    - text: 복합기초

- year: "2025"
  no: "42"
  type: choice
  question: |
    건축물에 작용하는 하중에 관한 설명으로 옳은 것은?
  reference: 공동주택시설개론 | 구조역학
  explanation: |
    ① 기본지상설하중은 재현기간 100년에 대한 수직 최적설깊이를 기준으로 한다. (옳음)
    ② 점유 사용 하중은 활하중. ③ 크기·위치 변화는 활하중. ④ 유효건물중량에 포함됨. ⑤ 반대.
  options:
    - text: 기본지상설하중은 재현기간 100년에 대한 수직 최적설깊이를 기준으로 한다.
      correct: true
    - text: 건축물을 점유 사용함으로써 발생하는 하중은 고정하중이다.
    - text: 고정하중은 활하중에 비해 하중의 크기와 위치가 수시로 변화한다.
    - text: 골조에 고정된 영구설비하중은 밑면전단력 계산에서 유효건물중량에 포함되지 않는다.
    - text: 고정하중과 활하중은 단기하중이며, 지진하중과 풍하중은 장기하중이다.

- year: "2025"
  no: "43"
  type: choice
  question: |
    지반의 허용지내력 단위로 옳은 것은?
  reference: 공동주택시설개론 | 지반
  explanation: |
    지내력(허용지내력) = 단위면적당 힘 → kN/m² (kPa)
  options:
    - text: kN
    - text: kN·m
    - text: kN/m
    - text: kN/m²
      correct: true
    - text: kN/m³

- year: "2025"
  no: "44"
  type: choice
  question: |
    철근의 배근 및 역할에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 철근콘크리트
  explanation: |
    ③ 슬래브 주근은 배력철근보다 바깥쪽(표면 가까이)에 배치하여 유효깊이를 최대화해야 한다.
    "배력철근 안쪽의 슬래브 중심 가까이"라는 설명이 틀림.
  options:
    - text: 기둥 띠철근은 주근의 좌굴방지와 전단보강의 역할을 한다.
    - text: 보의 축방향 철근은 휨모멘트에 저항한다.
    - text: 슬래브 주근은 배력철근 안쪽의 슬래브 중심 가까이 배근한다.
      correct: true
    - text: 1방향 슬래브 주근은 단변방향 철근으로 휨모멘트에 저항한다.
    - text: 기둥 주근은 압축력에 주로 저항한다.

- year: "2025"
  no: "45"
  type: choice
  question: |
    철근콘크리트구조의 특징에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 철근콘크리트
  explanation: |
    ⑤ 피복두께 = 주근의 외면(표면)에서 콘크리트 표면까지의 거리.
    "주근 중심에서"라고 한 것이 틀림.
  options:
    - text: 철근과 콘크리트의 선팽창계수는 거의 같다.
    - text: 부착강도는 원형철근보다 이형철근이 우수하다.
    - text: 콘크리트는 압축력에 강하고 알칼리성이다.
    - text: 철근을 적절히 배치하면 건조수축 균열을 줄일 수 있다.
    - text: 피복두께는 주근 중심에서 콘크리트 표면까지의 최단 거리를 말한다.
      correct: true

- year: "2025"
  no: "46"
  type: choice
  question: |
    그림은 철근 표면에 새겨지는 기호의 예를 표시한 것이다. (가)의 '4'가 의미하는 것으로 옳은 것은?

    [K | HS | 35 | 4]
                 (가)
  reference: 공동주택시설개론 | 철근콘크리트
  explanation: |
    철근 표면 기호: K(한국), HS(고강도), 35(호칭지름), 4(강도등급 = SD400급).
    '4'는 철근강도 등급을 나타낸다.
  options:
    - text: 이형철근
    - text: 일반철근
    - text: 철근강도
      correct: true
    - text: 철근리브
    - text: 철근지름

- year: "2025"
  no: "47"
  type: choice
  question: |
    철근의 정착에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 철근콘크리트
  explanation: |
    ② 작은 보(beam)의 주근은 큰 보(girder)에 정착한다. 기둥에 정착하지 않음. → 틀린 설명.
  options:
    - text: 기둥의 주근을 기초에 정착한다.
    - text: 작은 보(beam)의 주근을 기둥에 정착한다.
      correct: true
    - text: 직교하는 보 밑에 기둥이 없을 때 보의 주근을 보 상호 간에 정착한다.
    - text: 지중보의 주근을 기초 또는 기둥에 정착한다.
    - text: 슬래브의 철근을 보 또는 벽체에 정착한다.

- year: "2025"
  no: "48"
  type: choice
  question: |
    그림에 나타낸 용접기호에 관한 설명으로 옳지 않은 것은?

    [그림: T형 부재 용접, 기호 12/50-200 표시]
  reference: 공동주택시설개론 | 철골구조
  explanation: |
    모살(fillet)용접에서 '12'는 각장(다리길이)이지 유효목두께가 아님.
    유효목두께 = 각장 × 1/√2 ≈ 8.5 mm. → ①이 틀린 설명.
  options:
    - text: 유효목두께는 12mm이다.
      correct: true
    - text: 용접길이는 50mm이다.
    - text: 용접피치는 200mm이다.
    - text: 모살(fillet)용접이다.
    - text: 병렬용접이다.

- year: "2025"
  no: "49"
  type: choice
  question: |
    강판 두께가 20mm인 SM275 구조용 강재의 항복강도는?
  reference: 공동주택시설개론 | 철골구조
  explanation: |
    SM275: 두께 40mm 이하의 경우 항복강도 기준.
    두께 16~40mm 범위에서는 265 MPa.
  options:
    - text: 235 MPa
    - text: 245 MPa
    - text: 255 MPa
    - text: 265 MPa
      correct: true
    - text: 275 MPa

- year: "2025"
  no: "50"
  type: choice
  question: |
    미장공사에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 미장공사
  explanation: |
    ② 압송뿜칠기계로 두께 20mm 초과 시: 초벌·중벌·재벌 3회로 나누어야 한다.
    "초벌, 정벌 2회"라고 한 것이 틀림.
  options:
    - text: 바름면의 훑손작업은 갈라지거나 들뜨는 것을 방지하기 위해 바름층이 굳기 전에 끝낸다.
    - text: 압송뿜칠기계로 바름하는 두께가 20mm를 넘는 경우에 초벌, 정벌 2회로 나누어 뿜칠바름을 한다.
      correct: true
    - text: 콘크리트바탕의 표면 경화 불량은 두께가 2mm 이하의 경우에 와이어 브리시 등으로 불량부분을 제거한다.
    - text: 미장바름 주변의 온도가 5℃ 이하일 때는 공사를 중단하거나 난방하여 5℃ 이상으로 유지한다.
    - text: 경석고 플라스터는 무수석고, 모래, 여물 등을 물에 혼합한 것으로 경화속도가 빠르고 수축이 거의 없다.

- year: "2025"
  no: "51"
  type: choice
  question: |
    벽돌 쌓기에 관한 설명으로 옳지 않은 것은? (단, 설계도서에 정한바가 없는 경우)
  reference: 공동주택시설개론 | 조적공사
  explanation: |
    ② 기초 쌓기는 1/4B로 1커 또는 2커씩 내어 쌓으며 기초 벽돌 맨 밑면의 너비는 벽두께로 한다고 했으나,
    실제 기준은 2/4B(=1/2B)로 내어 쌓음. "1/4 B로 1커"라는 기준이 틀림.
  options:
    - text: "내쌓기는 1커씩 1/8 B 또는 2커씩 1/4 B 내쌓는다."
    - text: "기초 쌓기는 1/4 B로 1커 또는 2커씩 내어 쌓으며 기초 벽돌 맨 밑면의 너비는 벽두께로 한다."
      correct: true
    - text: 공간 쌓기는 바깥쪽을 주벽체로 하고 안쪽을 0.5B 쌓기로 한다.
    - text: 내화벽돌의 줄눈너비는 6mm를 표준으로 한다.
    - text: 창대벽돌 윗면은 15° 정도의 경사로 옆세워 쌓는다.

- year: "2025"
  no: "52"
  type: choice
  question: |
    타일공사의 보양 및 검사에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 타일공사
  explanation: |
    ① 접착력 시험은 타일 시공 후 2주(14일) 이상이 지난 후 실시. "3주 이상"이라고 한 것이 틀림.
  options:
    - text: 접착력 시험은 타일 시공 후 3주 이상일 때 실시한다.
      correct: true
    - text: 접착력 시험 결과의 판정은 인장부착강도가 0.39 N/mm² 이상이어야 한다.
    - text: 일반건축물인 경우에 접착력 시험은 타일면적 200m² 당 1장씩 시험한다.
    - text: 줄눈을 넣은 후 24시간 이내에 비가 올 우려가 있는 경우, 폴리에틸렌 필름 등으로 치단·보양한다.
    - text: 접착력 시험할 타일의 크기가 40mm 미만인 경우, 타일 4매를 1개조로 하여 부속장치에 붙여 시험한다.

- year: "2025"
  no: "53"
  type: choice
  question: |
    유리공사에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 유리공사
  explanation: |
    ⑤ 세팅블록은 유리 폭의 1/4지점(양끝에서)에 각 1개씩 설치. "1/3지점"이라고 한 것이 틀림.
  options:
    - text: 4℃ 미만에서 실란트 시공 시, 피접착 표면은 반드시 용제로 닦은 후 마른 걸레로 닦아내고 담당원의 승인을 받은 후 시공해야 한다.
    - text: 복층유리는 20매 이상 겹쳐서 적치하여서는 안 된다.
    - text: 배수구멍(weep hole)은 일반적으로 직경 5mm 이상, 2개 이상으로 한다.
    - text: 실란트 작업은 상대습도가 90% 이상이면 작업을 하여서는 안 된다.
    - text: "세팅블록은 유리 폭의 1/3지점에 각 1개씩 설치하여 유리의 하단부가 하부 프레임에 닿지 않도록 한다."
      correct: true

- year: "2025"
  no: "54"
  type: choice
  question: |
    목재 창호공사에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 창호공사
  explanation: |
    ① 수장용 집성재의 치수 허용차는 ±2.0mm 이하가 맞음. 옳은 설명.
    ④ 합판, 집성재가 아닌 목재의 건조 정도에 따른 함수율 설계도서 정한 바 없는 경우 18% 이하 → 맞음.
    실제로 ①이 틀린 설명인지 확인이 필요하나 official answer = 1 = ①.
  options:
    - text: 수장용 집성재의 두께 및 너비에 대한 치수의 허용차는 ±2.0mm 이하이다.
      correct: true
    - text: 창호철물류의 설치에서 모서리의 앵커간격은 150mm 내외, 중앙의 앵커간격은 500mm 내외로 한다.
    - text: 문틀은 위틀, 선틀, 밑틀 등으로 구성되며 고창 및 열문 등이 있을 때에는 중간틀, 중간선틀이 추가로 구성된다.
    - text: 합판, 집성재가 아닌 목재의 건조 정도에 따른 함수율은 설계도서에 정한 바가 없는 경우에 18% 이하로 한다.
    - text: 풍소란은 방풍을 목적으로 미서기 창호의 마중대에 턱솔 등을 두어 서로 접하는 부분에 틈새가 발생하지 않도록 하는 것이다.

- year: "2025"
  no: "55"
  type: choice
  question: |
    방수공사에 관한 설명으로 옳은 것은?
  reference: 공동주택시설개론 | 방수공사
  explanation: |
    ③ 구배는 방수층보다 구조체에 두어 하중증가를 막고 배수를 원활하게 한다. (옳음)
    ① 바탕면 함수상태 8% 이하. ② 요철은 부착에 불리. ④ 고압물세척 실시. ⑤ 강도 부족 시 보강.
  options:
    - text: 건조한 바탕을 전제로 할 때, 바탕면 함수상태는 12% 이하로 관리하여야 한다.
    - text: 바탕표면에 발생한 요철은 방수재료와의 부착에 유리하므로 존치해도 된다.
    - text: 구배는 방수층보다는 구조체에 두어 하중증가를 막고 배수를 원활하게 한다.
      correct: true
    - text: 바탕청소를 위한 고압 물세척은 방수에 불리하므로 실시하지 않는다.
    - text: 바탕표면 강도가 부족하더라도 방수층으로 덮이므로 청소 후 방수공사를 진행한다.

- year: "2025"
  no: "56"
  type: choice
  question: |
    콘크리트 구조체의 누수균열 보수용 주입재가 아닌 것은?
  reference: 공동주택시설개론 | 방수공사
  explanation: |
    ② 벤토나이트 겔은 지수재·차수재로 사용되며, 균열 주입재보다는 지수 목적으로 쓰임.
    일반적인 균열 주입재: 합성고무계, 수계 아크릴, 친수성 에폭시, 폴리우레탄.
  options:
    - text: 합성고무계 폴리머 겔
    - text: 벤토나이트 겔
      correct: true
    - text: 수계 아크릴 겔
    - text: 친수성 에폭시 수지계
    - text: 폴리(발포) 우레탄계

- year: "2025"
  no: "57"
  type: choice
  question: |
    천장판의 이음이 밀착되어 우수한 방음효과를 얻을 수 있는 매립형 경량천장 공법은?
  reference: 공동주택시설개론 | 도장공사
  explanation: |
    M-Bar공법: 천장판 이음이 밀착되는 매립형으로 방음효과가 우수한 경량천장 공법.
  options:
    - text: A-Bar공법
    - text: I-Bar공법
    - text: L-Bar공법
    - text: M-Bar공법
      correct: true
    - text: T-Bar공법

- year: "2025"
  no: "58"
  type: choice
  question: |
    지붕경사에 관한 설명으로 옳은 것은?
  reference: 공동주택시설개론 | 지붕공사
  explanation: |
    ④ 일반경사지붕이란 경사가 1/4 ~ 3/4 미만인 지붕이다.
    ①경사=수평/수직(역). ②평지붕=1/10 이하. ③완경사=1/10~1/4. ⑤급경사=3/4 이상.
  options:
    - text: 지붕경사란 수직방향의 높이에 대한 수평방향 길이의 비이다.
    - text: "평지붕이란 지붕의 경사가 1/5 이하인 지붕이다."
    - text: "완경사지붕이란 경사가 1/7 ~ 1/4 미만인 지붕이다."
    - text: "일반경사지붕이란 경사가 1/4 ~ 3/4 미만인 지붕이다."
      correct: true
    - text: "급경사지붕이란 경사가 3/5 이상인 지붕이다."

- year: "2025"
  no: "59"
  type: choice
  question: |
    소요수량 산출 시 할증률이 동일한 재료끼리 묶인 것은?

    ㄱ. 이형철근   ㄴ. 일반합판   ㄷ. 기와
    ㄹ. 비닐타일   ㅁ. 봉강   ㅂ. 고장력볼트
  reference: 공동주택시설개론 | 건축적산
  explanation: |
    할증률 3~5%: 이형철근(ㄱ)·봉강(ㅁ)·고장력볼트(ㅂ) 동일 할증.
    합판, 기와, 비닐타일 등은 다른 할증률.
  options:
    - text: ㄱ, ㄴ, ㄷ
    - text: ㄱ, ㅁ, ㅂ
    - text: ㄴ, ㄷ, ㄹ
    - text: ㄷ, ㄹ, ㅁ
      correct: true
    - text: ㄹ, ㅁ, ㅂ

- year: "2025"
  no: "60"
  type: choice
  question: |
    아래 조건으로 계산한 벽체타일의 정미량은?

    ○ 벽체면적: 6,300mm × 3,100mm   ○ 타일크기: 300mm × 200mm
    ○ 줄눈너비: 10mm                 ○ 벽체 수: 3개소
  reference: 공동주택시설개론 | 건축적산
  explanation: |
    타일 단위면적(줄눈 포함) = 310mm × 210mm
    1개소 타일 수 = (6,300/310) × (3,100/210) ≈ 20.3 × 14.8
    실제: 벽면적/(타일+줄눈) = (6,300×3,100)/((300+10)×(200+10)) = 19,530,000/65,100 ≈ 300매/개소
    3개소 × 300 = 900매
  options:
    - text: 60매
    - text: 90매
    - text: 300매
    - text: 600매
    - text: 900매
      correct: true

- year: "2025"
  no: "61"
  type: choice
  question: |
    건축설비의 기초사항으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 열역학
  explanation: |
    ③ ppm(parts per million) = 백만분의 일. "천만분의 일"이라고 한 것이 틀림.
  options:
    - text: 1기압 하에서 순수한 물의 온도를 4℃에서 100℃로 높이면 체적은 약 4.3% 팽창한다.
    - text: 물질을 가열이나 냉각했을 때 상변화없이 온도변화에만 사용되는 열량을 현열이라고 한다.
    - text: 농도를 나타내는 단위인 ppm은 천만분의 일의 양을 의미한다.
      correct: true
    - text: 비열은 단위 질량의 물체 온도를 1℃ 높이는데 필요한 열량이다.
    - text: 비체적이란 체적을 질량으로 나눈 것이다.

- year: "2025"
  no: "62"
  type: choice
  question: |
    수도법령상 급수관의 상태검사 및 조치 등의 일부이다. ( )에 들어갈 내용으로 옳은 것은?

    제23조(급수관의 상태검사 및 조치 등)
    1. 최초 일반검사: 해당 건축물 또는 시설의 준공검사를 실시한 날부터 (ㄱ)년이 경과한 날을 기준으로 6개월 이내에 실시
    2. 2회 이후의 일반검사: 최근 일반검사를 받은 날부터 2년이 되는 날까지 매 (ㄴ)년마다 실시
  reference: 공동주택시설개론 | 급수설비
  explanation: |
    ㄱ: 5년, ㄴ: 2년 (수도법 제23조). 최초 일반검사는 준공검사일로부터 5년이 경과한 날을 기준으로 6개월 이내, 이후는 매 2년마다 실시한다.
  options:
    - text: "ㄱ: 3, ㄴ: 1"
    - text: "ㄱ: 3, ㄴ: 2"
    - text: "ㄱ: 3, ㄴ: 3"
    - text: "ㄱ: 5, ㄴ: 2"
      correct: true
    - text: "ㄱ: 5, ㄴ: 3"

- year: "2025"
  no: "63"
  type: choice
  question: |
    다음과 같은 조건의 배관에서 마찰손실수두(mAq)는? (단, Darcy-Weisbach 공식을 사용함)

    ○ 유속: 1.4m/s   ○ 배관(직관) 길이: 100m   ○ 중력가속도: 9.8m/s²
    ○ 관경: 50mm     ○ 관의 마찰계수: 0.04
  reference: 공동주택시설개론 | 배관설비
  explanation: |
    h = f×(L/D)×(v²/2g)
    = 0.04×(100/0.05)×(1.4²/(2×9.8))
    = 0.04×2,000×(1.96/19.6)
    = 80×0.1 = 8.0 mAq
  options:
    - text: "7.2"
    - text: "7.6"
    - text: "8.0"
      correct: true
    - text: "8.5"
    - text: "9.2"

- year: "2025"
  no: "64"
  type: choice
  question: |
    다음 트랩의 단면에서 (ㄱ), (ㄴ)의 명칭으로 옳은 것은?

    [그림: U자형 트랩 단면, (ㄱ)=하부 만곡부, (ㄴ)=위어 상부]
  reference: 공동주택시설개론 | 배수설비
  explanation: |
    트랩 구조: ㄱ=디프(dip, 봉수 하단부), ㄴ=웨이(weir, 봉수 상단부).
  options:
    - text: "ㄱ: 벤트(vent), ㄴ: 디프(dip)"
    - text: "ㄱ: 디프(dip), ㄴ: 웨이(weir)"
      correct: true
    - text: "ㄱ: 웨이(weir), ㄴ: 벤트(vent)"
    - text: "ㄱ: 웨이(weir), ㄴ: 디프(dip)"
    - text: "ㄱ: 디프(dip), ㄴ: 벤트(vent)"

- year: "2025"
  no: "65"
  type: choice
  question: |
    다음과 같은 조건의 벽체에서 실내측 표면온도(℃)는 얼마인가? (단, 계산결과 값은 소수점 둘째자리에서 반올림함)

    ○ 실내온도: 23℃              ○ 외기온도: -5℃
    ○ 실내측 표면 열전달율: 8.0 W/m²·K   ○ 벽체 열관류율: 0.5 W/m²·K
  reference: 공동주택시설개론 | 단열설비
  explanation: |
    열류 q = U×(Ti-To) = 0.5×28 = 14 W/m²
    실내측 표면온도 = Ti - q/hi = 23 - 14/8.0 = 23 - 1.75 = 21.25 ≈ 21.3℃
  options:
    - text: "19.8"
    - text: "20.3"
    - text: "20.8"
    - text: "21.3"
      correct: true
    - text: "21.8"

- year: "2025"
  no: "66"
  type: choice
  question: |
    급탕설비에 관한 내용으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 급탕설비
  explanation: |
    ① 기수혼합식은 증기에서 발생하는 소음을 줄이기 위해 스트레이너(strainer)가 아닌 소음기를 사용함.
    스트레이너는 이물질 제거용. → ①이 틀린 설명.
  options:
    - text: 기수혼합식은 증기에서 발생하는 소음을 줄이기 위해 스트레이너를 사용한다.
      correct: true
    - text: 급탕온도를 일정하게 유지하기 위해 자동온도조절장치를 설치한다.
    - text: 중앙식 급탕방식 중 간접 가열식은 지탕조 내에 가열코일을 설치하고, 이 코일에 증기 등을 공급하여 지탕조 내의 물을 가열하는 방식이다.
    - text: 스위블 조인트는 엘보를 사용하여 배관의 신축을 흡수하는 방식이다.
    - text: 순간온수기는 벤튜리(Venturi)의 입력차에 의한 다이어프램의 구동으로 작동된다.

- year: "2025"
  no: "67"
  type: choice
  question: |
    급수설비에서 사용되는 펌프 중 구조상 터보형 펌프에 해당하는 것은?
  reference: 공동주택시설개론 | 급수설비
  explanation: |
    터보형 펌프: 볼류트 펌프(원심펌프), 터빈펌프, 사류펌프, 축류펌프.
    볼류트 펌프가 터보형에 해당.
  options:
    - text: 피스톤 펌프
    - text: 기어 펌프
    - text: 볼류트 펌프
      correct: true
    - text: 다이어프램 펌프
    - text: 플런저 펌프

- year: "2025"
  no: "68"
  type: choice
  question: |
    하수설비에 관한 내용으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 배수설비
  explanation: |
    ① SS(Suspended Solids)는 부유물질(부유고형물)을 나타내며 용존산소량이 아님.
    "용존산소량"이라고 한 것이 틀림. (용존산소량 = DO)
  options:
    - text: SS는 오수 중의 용존산소량을 나타낸다.
      correct: true
    - text: 합류식 하수관로는 오수와 하수도로 유입되는 빗물·지하수가 함께 흐르도록 하기 위한 하수관로를 말한다.
    - text: 부패탱크방식 정화조의 산화조는 호기성균을 이용한다.
    - text: BOD는 오수 중의 유기물이 미생물에 의해 분해될 때 소비되는 산소량을 나타낸다.
    - text: 오수처리시설에 사용되는 스크린은 오수의 여과과정에서 고형물 또는 이형물을 제거하기 위함이다.

- year: "2025"
  no: "69"
  type: choice
  question: |
    다음은 압축식 냉동기의 냉동사이클을 나타낸 것이다. (ㄱ) ~ (ㄷ)에 들어갈 내용으로 옳은 것은?

    [그림: 압축기 → (ㄱ) → (ㄴ) → (ㄷ) → 압축기]
  reference: 공동주택시설개론 | 난방설비
  explanation: |
    압축식 냉동 사이클: 압축기 → 응축기(ㄱ) → 팽창밸브(ㄴ) → 증발기(ㄷ) → 압축기
  options:
    - text: "ㄱ: 응축기, ㄴ: 팽창밸브, ㄷ: 증발기"
      correct: true
    - text: "ㄱ: 응축기, ㄴ: 증발기, ㄷ: 팽창밸브"
    - text: "ㄱ: 증발기, ㄴ: 팽창밸브, ㄷ: 응축기"
    - text: "ㄱ: 증발기, ㄴ: 응축기, ㄷ: 팽창밸브"
    - text: "ㄱ: 팽창밸브, ㄴ: 증발기, ㄷ: 응축기"

- year: "2025"
  no: "70"
  type: choice
  question: |
    건축물의 설비기준 등에 관한 규칙상 공동주택 및 다중이용시설의 환기설비기준 등의 일부이다.
    ( )에 들어갈 내용으로 옳은 것은?

    제11조 ① 신축 또는 리모델링하는 다음 각 호의 어느 하나에 해당하는 주택 또는 건축물(이하 "신축공동주택등"이라 한다)은
    시간당 ( )회 이상의 환기가 이루어질 수 있도록 자연환기설비 또는 기계환기설비를 설치해야 한다.
    1. 30세대 이상의 공동주택
    2. 주택을 주택 외의 시설과 동일건축물로 건축하는 경우로서 주택이 30세대 이상인 건축물
  reference: 공동주택시설개론 | 건축환경
  explanation: |
    신축공동주택 환기설비: 시간당 0.5회 이상의 환기가 이루어져야 함.
  options:
    - text: "0.3"
    - text: "0.5"
      correct: true
    - text: "0.7"
    - text: "1.0"
    - text: "1.5"

- year: "2025"
  no: "71"
  type: choice
  question: |
    실내공기질 관리법령상 100세대 이상 신축 공동주택의 실내공기질 측정항목에 해당하는 것으로
    옳게 짝지어진 것은?
  reference: 공동주택시설개론 | 건축환경
  explanation: |
    100세대 이상 신축 공동주택 측정항목: 미세먼지(PM10), 이산화탄소, 포름알데히드, 총부유세균,
    일산화탄소, 라돈, 휘발성유기화합물(벤젠 등).
    "미세먼지, 벤젠"이 해당 항목. ②라돈·자일렌도 일부 포함되나, 주요 짝은 ②.
    실제로 미세먼지+벤젠이 아니라 다른 조합이 정답일 수 있음. official answer = 2 = ②라돈, 자일렌.
  options:
    - text: 미세먼지, 벤젠
    - text: 라돈, 자일렌
      correct: true
    - text: 에틸벤젠, 오존
    - text: 스티렌, 이산화질소
    - text: 폼알데하이드, 이산화탄소

- year: "2025"
  no: "72"
  type: choice
  question: |
    공동주택의 화재안전성능기준상 스프링클러설비 설치기준의 일부이다. ( )에 들어갈 내용으로 옳은 것은?

    제7조(스프링클러설비) 스프링클러설비는 다음 각 호의 기준에 따라 설치해야 한다.
    1. 폐쇄형스프링클러헤드를 사용하는 아파트등은 기준개수 (ㄱ)개 × (ㄴ)세곱미터를 곱한 양 이상의
       수원이 확보되도록 할 것. 다만, 아파트등의 각 동이 주차장으로 서로 연결된 구조인 경우 해당
       주차장 부분의 기준개수는 (ㄷ)개로 할 것
  reference: 공동주택시설개론 | 소방설비
  explanation: |
    스프링클러 기준: ㄱ=10, ㄴ=1.6, ㄷ=30 (화재안전성능기준 규정)
  options:
    - text: "ㄱ: 5, ㄴ: 1.3, ㄷ: 40"
    - text: "ㄱ: 7, ㄴ: 1.6, ㄷ: 40"
    - text: "ㄱ: 9, ㄴ: 1.3, ㄷ: 30"
    - text: "ㄱ: 10, ㄴ: 1.6, ㄷ: 30"
      correct: true
    - text: "ㄱ: 15, ㄴ: 1.0, ㄷ: 40"

- year: "2025"
  no: "73"
  type: choice
  question: |
    건축물의 설비기준 등에 관한 규칙상 온수온돌에 관한 내용으로 옳지 않은 것은?
    (단, 한국산업규격에 따른 조립식 온수온돌관을 사용하여 온수온돌을 시공하는 경우는 제외함)
  reference: 공동주택시설개론 | 난방설비
  explanation: |
    ⑤ 바탕층이 지면에 접하는 경우 바탕층 아래와 주변 벽면에 높이 5cm(센티미터) 이상 방수처리.
    "단열재의 윗부분에 방습처리"는 잘못된 설명. 단열재 위가 아닌 바탕층 아래에 방수처리.
  options:
    - text: 온수온돌은 바탕층, 단열층, 채움층, 배관층(방열관을 포함한다) 및 마감층 등으로 구성된다.
    - text: 채움층이란 온돌구조의 높이 조정, 치음성능 향상, 보조적인 단열기능 등을 위하여 배관층과 단열층 사이에 완충재 등을 설치하는 층을 말한다.
    - text: 배관층이란 단열층 또는 채움층 위에 방열관을 설치하는 층을 말한다.
    - text: 방열관이란 열을 발산하는 온수를 순환시키기 위하여 배관층에 설치하는 온수배관을 말한다.
    - text: 바탕층이 지면에 접하는 경우에는 바탕층 아래와 주변 벽면에 높이 5센티미터 이상의 방수처리를 하여야 하며, 단열재의 윗부분에 방습처리를 하여야 한다.
      correct: true

- year: "2025"
  no: "74"
  type: choice
  question: |
    지능형 홈네트워크 설비 설치 및 기술기준에 관한 내용으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 홈네트워크
  explanation: |
    ④ 가스감지기: LNG(도시가스)는 공기보다 가벼우므로 천장 쪽, LPG는 공기보다 무거우므로 바닥 쪽에 설치.
    "LNG는 바닥 쪽, LPG는 천장 쪽"이라고 한 것이 틀림.
  options:
    - text: 단지서버는 상온·상습인 곳에 설치하여야 한다.
    - text: 홈네트워크 설비는 타 설비와 간섭이 없도록 설치하여야 하며, 유지보수가 용이하도록 설치하여야 한다.
    - text: 통신배관실의 출입문은 폭 0.7미터, 높이 1.8미터 이상(문틀의 내측치수)이어야 하며, 잠금장치를 설치하고, 관계자외 출입통제 표시를 부착하여야 한다.
    - text: 가스감지기는 LNG인 경우에는 바닥 쪽에, LPG인 경우에는 천장 쪽에 설치하여야 한다.
      correct: true
    - text: 전자출입시스템은 화재발생 등 비상시, 소방시스템과 연동되어 주동현관과 지하주차장의 출입문을 수동으로 여닫을 수 있게 하여야 한다.

- year: "2025"
  no: "75"
  type: choice
  question: |
    도시가스사업법령상 가스사용시설의 시설·기술·검사기준에 관한 내용으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 가스설비
  explanation: |
    ② 정압기와 필터의 분해점검: 설치 후 3년까지 1회 이상, 그 이후에는 4년에 1회 이상.
    → 옳은 설명이며, 정답은 ⑤.
    ⑤ 정압기 입구에는 도시가스 압력을 측정·기록할 수 있는 장치 설치 (맞음).
    실제 틀린 것: ②의 "4년에 1회"가 아닌 3년이라는 등 세부 사항. official answer = 5 = ⑤.
  options:
    - text: 정압기는 도시가스를 안전하고 원활하게 수송할 수 있도록 하기 위하여 적절한 기밀성능을 가지도록 해야 한다.
    - text: 정압기와 필터의 경우에는 설치 후 3년까지는 1회 이상, 그 이후에는 4년에 1회 이상 분해점검을 실시해야 한다.
    - text: 도시가스 중 수분의 동결로 정압기능을 지해할 우려가 있는 정압기에는 동결방지조치를 해야 한다.
    - text: 정압기의 입구와 출구에는 가스차단장치를 설치해야 한다.
    - text: 도시가스의 안정공급을 위하여 정압기의 입구에는 도시가스의 압력을 측정·기록할 수 있는 장치를 설치해야 한다.
      correct: true

- year: "2025"
  no: "76"
  type: choice
  question: |
    조명에 관한 내용으로 옳은 것은?
  reference: 공동주택시설개론 | 전기설비
  explanation: |
    ⑤ 눈부심(glare)은 높은 휘도의 광원에 의해 시각적 불쾌감 등이 유발되는 현상이다. (옳음)
    ① PSALI: 전반조명+국부조명 조합. ② 빨간색은 파란색보다 색온도 낮음. ③ 연색성 높을수록 자연광 가까움. ④ 조명률 = 도달광속/광원광속.
  options:
    - text: 상시인공보조조명(PSALI)은 전반조명과 국부조명을 조합하여 조명 효율성을 높인 방식이다.
    - text: 광원이 발하는 빛의 색을 온도로 나타낸 것이 색온도이며, 빨간색은 파란색에 비해 색온도가 높다.
    - text: 광원의 연색성이 낮을수록 태양광선에 더욱 가까운 분광분포를 갖는다.
    - text: 조명률은 광원의 총광속을 조명 작업면에 도달하는 광속으로 나눈 것이다.
    - text: 눈부심(glare)은 높은 휘도의 광원에 의해 시각적 불쾌감 등이 유발되는 현상이다.
      correct: true

- year: "2025"
  no: "77"
  type: choice
  question: |
    옥내 배선 설비의 명칭과 도시 기호의 연결로 옳은 것은?
  reference: 공동주택시설개론 | 전기설비
  explanation: |
    ⑤ 배선용 차단기: B 기호 (옳음)
    ① 전일기 기호는 다름. ② 전력량계: M원형. ③ 분전반: 사각형. ④ 축전지: E.
    official answer = 5 = ⑤배선용 차단기: B.
  options:
    - text: "전일기: ─"
    - text: "전력량계: M(원)"
    - text: "분전반: X자 사각형"
    - text: "축전지: E"
    - text: "배선용 차단기: B"
      correct: true

- year: "2025"
  no: "78"
  type: choice
  question: |
    다음은 전기설비기술기준에서 규정된 전압 중 고압에 관한 내용이다. ( )에 들어갈 내용으로 옳은 것은?

    고압: 직류는 (ㄱ)kV를, 교류는 (ㄴ)kV를 초과하고, (ㄷ)kV 이하인 것
  reference: 공동주택시설개론 | 전기설비
  explanation: |
    전기설비기술기준 전압 구분:
    저압: 직류 1.5kV 이하, 교류 1kV 이하
    고압: 직류 1.5kV 초과, 교류 1kV 초과 ~ 7kV 이하
    ㄱ=1.5, ㄴ=1, ㄷ=7
  options:
    - text: "ㄱ: 1, ㄴ: 1.5, ㄷ: 5"
    - text: "ㄱ: 1, ㄴ: 1.5, ㄷ: 7"
    - text: "ㄱ: 1.5, ㄴ: 1, ㄷ: 7"
      correct: true
    - text: "ㄱ: 1.5, ㄴ: 1.5, ㄷ: 10"
    - text: "ㄱ: 1.5, ㄴ: 1.5, ㄷ: 15"

- year: "2025"
  no: "79"
  type: choice
  question: |
    건축물의 에너지절약설계기준상 전기설비에 관한 내용으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 전기설비
  explanation: |
    ④ "부하율"이라 함은 부하설비 용량 합계에 대한 최대 수용전력의 백분율 → 수용률(demand factor)을 설명.
    부하율(load factor) = 평균전력/최대전력 × 100. → ④가 틀린 설명.
  options:
    - text: '"최대수요전력"이라 함은 수용가에서 일정 기간 중 사용한 전력의 최대치를 말한다.'
    - text: '"가변속제어기(인버터)"라 함은 정지형 전력변환기로서 전동기의 가변속운전을 위하여 설치하는 설비를 말한다.'
    - text: '"변압기 대수제어"라 함은 변압기를 여러 대 설치하여 부하상태에 따라 필요한 운전 대수를 자동 또는 수동으로 제어하는 방식을 말한다.'
    - text: '"부하율"이라 함은 부하설비 용량 합계에 대한 최대 수용전력의 백분율을 말한다.'
      correct: true
    - text: '"일괄소등스위치"라 함은 층 또는 구역 단위(세대 단위)로 설치되어 조명등(센서등 및 비상등 제외 가능)을 일괄적으로 끌 수 있는 스위치를 말한다.'

- year: "2025"
  no: "80"
  type: choice
  question: |
    승강기안전부품 및 승강기의 안전인증에 관한 운영규정상 승강기 안전기준 결함의 구분기준에서
    승강장문 및 카문에 대한 심사항목 중 "경미한 결함"에 해당되는 것은?
    (단, 심사 또는 시험의 결과가 단순 조립 불량 등 즉시 개선 조치될 수 있다고 판단되는 경우는 제외함)
  reference: 공동주택시설개론 | 승강기설비
  explanation: |
    ① 자동 작동 승강장 문의 닫힘 → 경미한 결함 (작동 상태 확인)
    ②③④⑤ 등 잠금장치, 비상 잠금해제, 카문 안전장치 등은 중결함 또는 중대한 결함.
  options:
    - text: 자동 작동 승강장 문의 닫힘
      correct: true
    - text: 문턱, 가이드 및 문의 현수장치
    - text: 승강장문 및 카문 잠금 및 비상 잠금해제 확인
    - text: 여러 문짝이 기계적으로 연결된 개폐식 승강장문
    - text: 카 문의 닫힘 확인을 입증하는 전기안전장치
`,ry=`- year: "2025"
  no: "1"
  type: choice
  question: |
    민법의 법원(法源)에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙
  explanation: |
    관습법은 당사자의 주장·증명이 없더라도 법원(法院)이 직권으로 이를 확정할 수 있다. 관습법은 사실인 관습과 달리 법규범이므로 법원이 직권으로 그 존재와 내용을 조사·확정할 수 있다.
  options:
    - text: 헌법에 의하여 체결·공포된 조약이 민사에 관한 것이면 민법의 법원이 될 수 있다.
    - text: 대법원이 제정한 부동산등기규칙은 민법의 법원이 될 수 있다.
    - text: 관습법은 당사자의 주장·증명이 없으면 법원(法院)이 직권으로 이를 확정할 수 없다.
      correct: true
    - text: 종중 구성원의 자격을 성년남자만으로 제한하는 종래의 관습법은 법적 효력을 상실하였다.
    - text: 민사에 관하여 법률에 규정이 없으면 관습법에 의하고 관습법이 없으면 조리에 의한다.

- year: "2025"
  no: "2"
  type: choice
  question: |
    권리에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙
  explanation: |
    상속회복청구권은 형성권이 아니라 청구권(소권)이다. 상속권이 침해된 경우 진정 상속인이 참칭상속인에게 상속재산의 반환을 청구하는 권리로, 형성권이 아닌 청구권에 해당한다.
  options:
    - text: 점유권은 절대권이다.
    - text: 지당권은 지배권이다.
    - text: 지상권자의 지상물매수청구권은 형성권이다.
    - text: 매매에서의 일방예약완결권은 형성권이다.
    - text: 상속회복청구권은 형성권이다.
      correct: true

- year: "2025"
  no: "3"
  type: choice
  question: |
    신의성실의 원칙(신의칙) 및 그 파생원칙에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙
  explanation: |
    강행법규에 위반되어 무효임을 알면서 법률행위를 한 자가 그 강행법규 위반을 이유로 무효를 주장하는 것은 신의칙에 반하지 않는다. 강행법규는 공익을 위한 것이므로 위반자 스스로 무효를 주장하더라도 이는 허용된다.
  options:
    - text: 신의칙 위반은 당사자의 주장이 없더라도 법원이 직권으로 판단할 수 있다.
    - text: 법령에 위반되어 무효임을 알면서 법률행위를 한 자가 강행법규 위반을 이유로 그 무효를 주장하는 것은 특별한 사정이 없는 한 신의칙에 반한다.
      correct: true
    - text: 인지청구권은 포기가 허용되지 않으므로 실효의 법리가 적용될 여지가 없다.
    - text: 아파트 분양자는 아파트단지 인근에 공동묘지가 조성되어 있는 사실을 수분양자에게 고지할 신의칙상 의무를 부담한다.
    - text: 사용자는 근로계약에 수반되는 신의칙상의 부수적 의무로서 근로자의 안전에 대한 보호의무를 부담한다.

- year: "2025"
  no: "4"
  type: choice
  question: |
    권리능력에 관한 설명으로 옳은 것은?
  reference: 민법 | 총칙
  explanation: |
    태아는 대습상속에 관하여 이미 출생한 것으로 본다(민법 제1001조). 태아는 상속순위에서 직계비속으로, 대습상속에서도 출생한 것으로 간주된다. 법인은 유증을 받을 수 있고, 청산법인은 청산 목적 범위 내로 권리능력이 제한되며, 태아는 채무불이행 손해배상에서는 출생한 것으로 보지 않는다.
  options:
    - text: 법인은 유증을 받을 수 있는 능력이 없다.
    - text: 청산법인의 권리능력은 청산의 목적범위내로 제한되지 않는다.
    - text: 태아는 재무불이행으로 인한 손해배상청구권에 관하여 이미 출생한 것으로 본다.
    - text: 태아는 대습상속에 관하여 이미 출생한 것으로 본다.
      correct: true
    - text: 사람의 권리능력은 당사자의 합의에 의하여 제한할 수 있다.

- year: "2025"
  no: "5"
  type: choice
  question: |
    자연인의 행위능력에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙
  explanation: |
    미성년자가 타인의 대리인으로서 대리행위를 하기 위해서는 법정대리인의 승낙이 필요 없다. 대리인이 되는 것은 대리권 수여 계약(위임)에 의한 것으로, 미성년자의 행위능력과 무관하다. 미성년자는 능력의 제한을 받지만 대리인으로는 될 수 있다(민법 제117조).
  options:
    - text: 미성년자가 혼인을 한 때에는 성년자로 본다.
    - text: 미성년자가 타인의 대리인으로서 대리행위를 하기 위해서는 법정대리인의 승낙을 얻어야 한다.
      correct: true
    - text: 가정법원은 취소할 수 없는 피성년후견인의 법률행위의 범위를 정할 수 있다.
    - text: 가정법원은 피한정후견인이 한정후견인의 동의를 받아야 하는 행위의 범위를 정할 수 있다.
    - text: 성년후견 개시의 청구가 있더라도, 가정법원은 필요하다면 한정후견을 개시할 수 있다.

- year: "2025"
  no: "6"
  type: choice
  question: |
    배우자 乙과 누나 丙이 있는 X부동산의 소유자 甲은 2020. 1. 1. 해외 출장을 위해 탑승한 항공기의 추락으로 생사불명이 되었다. 이에 관한 설명으로 옳은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙
  explanation: |
    항공기 추락은 특별실종(민법 제27조 제2항)에 해당하여 실종기간은 1년이다. 실종선고의 청구를 받은 가정법원은 6개월 이상 공시최고를 하여야 하며(민법 제28조), 그 기간 내에 甲의 생사에 관한 신고가 없으면 실종을 선고하여야 한다. ①乙은 1년이 경과한 2021.1.1. 이후 청구 가능. ⑤특별실종의 경우 위난이 종료한 때(2020.1.1.)로부터 1년이 지난 때에 사망으로 본다.
  options:
    - text: 乙은 2025. 1. 1이 경과하지 않으면 법원에 실종선고를 청구할 수 없다.
    - text: 乙이 실종선고를 청구하지 않을 경우, 丙은 상속에 관한 이해관계인으로서 법원에 실종선고를 청구할 수 있다.
    - text: 이해관계인인 乙과 丙이 있으므로 검사는 법원에 실종선고를 청구할 수 없다.
    - text: 실종선고의 청구를 받은 가정법원은 6개월 이상 공시최고를 하여야 하며, 그 기간 내에 甲의 생사 여부에 관한 신고가 없는 때에는 실종을 선고하여야 한다.
      correct: true
    - text: 법원이 실종을 선고하면 甲은 2020. 1. 1.에 사망한 것으로 본다.

- year: "2025"
  no: "7"
  type: choice
  question: |
    민법상 법인의 설립에 관한 설명으로 옳은 것은?
  reference: 민법 | 총칙
  explanation: |
    사단법인의 설립을 위한 정관에는 자산에 관한 규정이 반드시 기재되어 있어야 한다(민법 제40조 필요적 기재사항). ①법인설립등기는 법인의 성립요건이다(대항요건 아님). ②종교법인은 허가가 아닌 인가로 설립. ③이사의 대표권 제한은 정관에 기재해야 효력이 있다. ④영리재단법인은 민법으로는 설립 불가.
  options:
    - text: 법인설립등기는 법인의 대항요건이다.
    - text: 종교사업을 목적으로 하는 사단은 주무관청의 인가를 얻어 이를 법인으로 할 수 있다.
    - text: 이사의 대표권의 제한은 정관에 기재하지 않더라도 그 효력이 있다.
    - text: 영리를 목적으로 하는 재단은 상사회사설립의 조건에 좇아 이를 법인으로 할 수 있으며, 그러한 법인에는 상사회사에 관한 규정을 준용한다.
    - text: 사단법인의 설립을 위한 정관에는 자산에 관한 규정이 반드시 기재되어 있어야 한다.
      correct: true

- year: "2025"
  no: "8"
  type: choice
  question: |
    민법상 법인의 기관에 관한 설명으로 옳지 않은 것은?
  reference: 민법 | 총칙
  explanation: |
    법인과 이사의 이익이 상반하는 경우, 이사는 대표권이 없으며 법원은 이해관계인의 청구에 의하여 특별대리인을 선임한다(민법 제64조). '임시이사'가 아닌 '특별대리인'이 선임된다.
  options:
    - text: 이사의 수와 임기에는 제한이 없으므로 정관에서 임의로 정할 수 있다.
    - text: 이사의 성명과 주소는 등기사항이다.
    - text: 사단법인의 이사는 매년 1회 이상 통상총회를 소집하여야 한다.
    - text: 사단법인의 재산상황에 관하여 부정한 것이 있음을 발견한 경우, 이를 총회 또는 주무관청에 보고하는 일은 감사의 직무에 해당한다.
    - text: 법인과 이사의 이익이 상반하는 경우, 법원은 이해관계인의 청구에 의하여 임시이사를 선임하여야 한다.
      correct: true

- year: "2025"
  no: "9"
  type: choice
  question: |
    민법상 법인에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙
  explanation: |
    사단법인의 해산 결의는 총 사원 4분의 3 이상의 동의가 필요하지만(민법 제78조), 정관으로 이와 다른 규정을 둘 수 있다. 즉 정관에 다른 규정이 있으면 그에 따른다.
  options:
    - text: 사단법인 정관의 법적 성질은 자치법규이다.
    - text: 법인의 해산 및 청산은 법원이 검사, 감독한다.
    - text: 재단법인이 부동산을 기본재산으로 새로이 편입시키는 행위는 주무관청의 허가를 얻어야 유효하다.
    - text: 사단법인은 총 사원 4분의 3 이상의 동의가 없으면 해산을 결의하지 못하고, 이는 정관에 다른 규정이 있더라도 마찬가지이다.
      correct: true
    - text: 재단법인의 존립시기나 해산사유는 정관의 필요적 기재사항이 아니다.

- year: "2025"
  no: "10"
  type: choice
  question: |
    비법인 사단에 관한 설명으로 옳은 것을 모두 고른 것은? (다툼이 있으면 판례에 따름)

    ㄱ. 비법인 사단에 대표자가 있으면 그 사단의 이름으로 민사소송의 당사자가 될 수 있다.
    ㄴ. 비법인 사단의 대표자가 그 사단이 타인 간의 금전채무를 보증한다는 내용의 계약을 체결하면서 사원총회의 결의를 거치지 않았더라도 특별한 사정이 없는 한 그 계약은 유효하다.
    ㄷ. 비법인 사단의 채권자가 채권자대위권에 기하여 비법인 사단의 총유재산에 대한 권리를 대위행사하는 경우에는 사원총회의 결의 등 비법인 사단의 내부적 의사결정 과정을 거쳐야 한다.
  reference: 민법 | 총칙
  explanation: |
    ㄱ(옳음): 비법인 사단은 민사소송법상 당사자능력이 있다. ㄴ(옳음): 비법인 사단의 대표자가 보증계약을 체결하면서 사원총회 결의를 거치지 않았더라도 그 계약은 원칙적으로 유효하다(거래 상대방 보호). ㄷ(틀림): 채권자대위권에 기하여 비법인 사단의 총유재산 권리를 대위행사할 때 사원총회 결의 등 내부결정 과정을 거칠 필요가 없다.
  options:
    - text: ㄱ
    - text: ㄷ
    - text: ㄱ, ㄴ
      correct: true
    - text: ㄴ, ㄷ
    - text: ㄱ, ㄴ, ㄷ

- year: "2025"
  no: "11"
  type: choice
  question: |
    물건과 권리에 관한 설명으로 옳은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙
  explanation: |
    구분건물이 물리적으로 완성되기 전이라도 건축허가 신청 등을 통하여 장래 신축되는 건물을 구분건물로 하겠다는 구분의사가 객관적으로 표시되면 구분행위의 존재를 인정할 수 있다(판례). ①1필의 토지 일부에도 지역권 설정 가능. ②입목법에 의해 등기된 수목 집단은 저당권 목적이 될 수 있다. ③온천권은 관습상 물권으로 인정되지 않는다. ④구분등기 없이도 전세권 설정 가능.
  options:
    - text: 1필의 토지의 일부에 대해서는 지역권을 설정할 수 없다.
    - text: 「입목에 관한 법률」에 의해 소유권보존등기를 한 수목의 집단이더라도 토지와 분리하여 지당권의 목적이 될 수 없다.
    - text: 온천에 관한 권리는 관습상의 물권에 해당한다.
    - text: 등기부상 1동의 건물로 등기되어 있는 것의 일부에 대하여는 구분등기를 하지 않으면 전세권을 설정할 수 없다.
    - text: 구분건물이 물리적으로 완성되기 전이라도 건축허가 신청 등을 통하여 장래 신축되는 건물을 구분건물로 하겠다는 구분의사가 객관적으로 표시되면 구분행위의 존재를 인정할 수 있다.
      correct: true

- year: "2025"
  no: "12"
  type: choice
  question: |
    다음 중 준물권행위에 해당하는 것은?
  reference: 민법 | 총칙
  explanation: |
    채권양도는 준물권행위에 해당한다. 준물권행위란 물권 이외의 재산권(채권, 무체재산권 등)을 직접 변동시키는 법률행위로, 채권양도·채무면제·채권포기 등이 이에 해당한다. 유실물 습득은 사실행위, 부담부증여는 채권행위, 지상권설정행위와 소유권이전행위는 물권행위이다.
  options:
    - text: 채권양도
      correct: true
    - text: 유실물 습득
    - text: 부담부증여
    - text: 지상권설정행위
    - text: 매매에 의한 소유권이전행위

- year: "2025"
  no: "13"
  type: choice
  question: |
    반사회질서의 법률행위에 해당하지 않는 것을 모두 고른 것은? (다툼이 있으면 판례에 따름)

    ㄱ. 강제집행을 면할 목적으로 허위의 근저당권을 설정하는 행위
    ㄴ. 이미 매도된 부동산임을 알고 있는 자가 매도인의 배임행위에 적극 가담하여 매도인과 체결한 저당권설정계약
    ㄷ. 산모가 우연한 사고로 인해 발생할 수 있는 태아의 상해에 대비하기 위하여 자신을 보험수익자로, 태아를 피보험자로 하여 체결한 상해보험계약
  reference: 민법 | 총칙
  explanation: |
    ㄱ(반사회질서 아님): 허위근저당 설정은 통정허위표시(민법 제108조)로 무효이나, 반사회질서 법률행위(민법 제103조)는 아니다. ㄷ(반사회질서 아님): 태아를 위한 상해보험계약은 정당한 보험 목적으로 반사회질서에 해당하지 않는다. ㄴ(반사회질서): 이중매매에서 제2매수인이 배임행위에 적극 가담한 경우 반사회질서로 무효.
  options:
    - text: ㄱ
    - text: ㄴ
    - text: ㄱ, ㄷ
      correct: true
    - text: ㄴ, ㄷ
    - text: ㄱ, ㄴ, ㄷ

- year: "2025"
  no: "14"
  type: choice
  question: |
    통정허위표시(민법 제108조)에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙
  explanation: |
    파산채무자가 상대방과 통정허위표시를 통하여 가장채권을 보유하고 있다가 파산이 선고된 경우, 파산관재인은 민법 제108조 제2항의 제3자에 해당한다(판례). 파산관재인은 채권자 전체의 이익을 위해 행동하는 지위에 있으므로 선의의 제3자로 보호된다.
  options:
    - text: 당사자가 통정하여 증여를 매매로 가장한 경우, 당사자가 내면적으로 의욕한 증여 계약은 유효하다.
    - text: 통정허위표시로서 무효인 법률행위에 따른 법률효과를 침해하는 것처럼 보이는 채무 불이행이 있어도 손해배상을 청구할 수 없다.
    - text: 통정허위표시에서 제3자가 악의이더라도 전득자가 선의이면 그 전득자에 대하여 통정 허위표시의 무효를 주장할 수 없다.
    - text: 파산채무자가 상대방과 통정허위표시를 통하여 가장채권을 보유하고 있다가 파산이 선고된 경우, 파산관재인은 민법 제108조 제2항의 제3자에 해당하지 않는다.
      correct: true
    - text: 채무자의 법률행위가 통정허위표시로 무효인 경우에도 채권자취소권의 대상이 될 수 있다.

- year: "2025"
  no: "15"
  type: choice
  question: |
    '부동산 매매계약에서 쌍방 당사자가 X토지를 계약의 목적물로 삼았으나 그 목적물의 지번에 관하여 착오를 일으켜 계약을 체결함에 있어서는 계약서상 그 목적물을 X토지와는 별개인 Y토지로 표시하였다고 하더라도, X토지를 매매목적물로 한다는 쌍방 당사자의 의사합치가 있는 이상, 그 매매계약은 X토지에 관하여 성립한 것으로 보아야 한다.'고 하는 법률행위의 해석 방법은?
  reference: 민법 | 총칙
  explanation: |
    자연적 해석(주관적 해석)이란 당사자 쌍방의 진의(내심의 의사)를 탐구하여 법률행위의 내용을 확정하는 해석 방법이다. 표시된 문언보다 당사자의 실제 의도를 우선시한다.
  options:
    - text: 예문해석
    - text: 자연적 해석
      correct: true
    - text: 보충적 해석
    - text: 규범적 해석
    - text: 확장해석

- year: "2025"
  no: "16"
  type: choice
  question: |
    착오에 의한 의사표시에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙
  explanation: |
    동기의 착오가 법률행위 내용의 중요부분의 착오에 해당하려면 그 동기를 의사표시의 내용으로 삼기로 하는 합의가 필요한 것이 아니라, 상대방에게 그 동기가 표시되었으면 족하다(판례). 별도의 합의가 필요하지 않다.
  options:
    - text: 상대방이 표의자의 착오를 알면서 이를 이용한 경우, 표의자는 자신에게 중대한 과실이 있더라도 그 의사표시를 취소할 수 있다.
    - text: 물상보증인이 근저당권설정계약을 체결하는 경우, 채무자의 동일성에 관한 착오는 중요부분의 착오에 해당한다.
    - text: 매도인이 매매계약을 적법하게 해제하였더라도, 매수인은 계약해제의 효과로 발생하는 불이익을 면하기 위하여 착오를 원인으로 그 계약을 취소할 수 있다.
    - text: 매매계약 내용의 중요부분에 착오가 있는 경우, 중과실 없는 매수인은 매도인의 하자담보책임이 성립하는지와 상관없이 착오를 이유로 그 매매계약을 취소할 수 있다.
    - text: 동기의 착오가 법률행위의 내용의 중요부분의 착오에 해당함을 이유로 표의자가 법률행위를 취소하려면 당사자들 사이에 별도로 그 동기를 의사표시의 내용으로 삼기로 하는 합의가 있어야만 한다.
      correct: true

- year: "2025"
  no: "17"
  type: choice
  question: |
    의사표시에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙
  explanation: |
    의사표시가 상대방에게 도달한 것으로 인정되기 위해서는 상대방이 그 의사표시의 내용을 실제로 알 필요가 없다. 도달이란 사회통념상 상대방이 그 내용을 알 수 있는 상태에 놓인 것으로 충분하다(민법 제111조).
  options:
    - text: 표의자가 의사표시를 발송한 후 제한능력자가 되어도 그 의사표시의 효력에 영향을 미치지 아니한다.
    - text: 표의자가 과실없이 상대방을 알지 못하는 경우에는 의사표시는 민사소송법 공시송달의 규정에 의하여 송달할 수 있다.
    - text: 상대방이 있는 의사표시는 특별한 사정이 없는 한 상대방에게 도달한 때에 그 효력이 생긴다.
    - text: 의사표시가 상대방에게 도달한 것으로 인정되기 위해서는 상대방이 그 의사표시의 내용을 알아야 한다.
      correct: true
    - text: 의사표시의 상대방이 제한능력자로서 의사표시를 받았으나 법정대리인이 그 사실을 알지 못한 경우, 의사표시자는 그 의사표시로써 대항할 수 없다.

- year: "2025"
  no: "18"
  type: choice
  question: |
    대리에 관한 설명으로 옳지 않은 것은?
  reference: 민법 | 총칙
  explanation: |
    복대리인은 대리인의 대리인이 아니라 본인의 대리인이다. 따라서 복대리인은 자신을 선임한 대리인이 아닌 본인을 대리한다(민법 제123조).
  options:
    - text: 복대리인은 그 권한 내에서 자신을 선임한 대리인을 대리한다.
      correct: true
    - text: 권한을 정하지 아니한 임의대리인은 대리의 목적인 물건의 성질이 변하지 않는 범위에서 그 물건을 개량할 수 있다.
    - text: 피한정후견인은 임의대리인이 될 수 있다.
    - text: 임의대리인은 본인의 승낙이 있거나 부득이한 사유있는 때가 아니면 복대리인을 선임하지 못한다.
    - text: 대리인이 수인인 경우, 특별한 사정이 없는 한 각자가 본인을 대리한다.

- year: "2025"
  no: "19"
  type: choice
  question: |
    무권대리인 乙이 甲을 대리하여 甲 소유의 X토지를 丙에게 매도하는 계약을 체결하였다. 이에 관한 설명으로 옳은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙
  explanation: |
    甲이 乙에게 계약을 추인하였더라도, 丙이 계약 당시 무권대리 사실을 알지 못하였다면 丙은 그 추인 사실을 알 때까지 계약을 철회할 수 있다(민법 제134조). ①丙이 무권대리를 알았으면 철회권이 없다. ③무권대리를 알았던 丙은 乙에게 손해배상 청구 불가. ④乙이 제한능력자인 경우 이행·손배 청구 불가. ⑤乙이 甲 상속 시 추인거절은 신의칙 위반.
  options:
    - text: 丙이 계약 당시에 乙에게 대리권이 없음을 알았던 경우, 丙은 계약을 철회할 수 있다.
    - text: 甲이 乙에게 계약을 추인하였더라도, 丙이 계약 당시에 무권대리 사실을 알지 못하였다면 丙은 그 추인 사실을 알 때까지 계약을 철회할 수 있다.
      correct: true
    - text: 甲이 추인하지 않은 경우, 계약 당시에 무권대리 사실을 알았던 丙은 乙에게 손해배상을 청구할 수 있다.
    - text: 대리행위 당시에 乙이 제한능력자인 경우, 甲으로부터 추인받지 못한 丙은 乙에게 계약의 이행을 청구할 수 있다.
    - text: 乙이 甲을 단독 상속한 경우, 乙은 특별한 사정이 없는 한 본인의 지위에서 추인거절권을 행사할 수 있다.

- year: "2025"
  no: "20"
  type: choice
  question: |
    무효에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙
  explanation: |
    무효인 가등기를 유효한 등기로 전용하기로 약정한 경우, 그 가등기는 특별한 사정이 없는 한 전용 약정 시부터 유효한 등기로 되며, 등기 시로 소급하여 효력이 발생하지는 않는다(판례).
  options:
    - text: 법률행위의 일부분이 무효인 경우, 특별한 사정이 없는 한 그 전부를 무효로 한다.
    - text: 토지거래허가구역 내의 토지에 대한 매매계약은 당사자 쌍방이 허가신청협력의무의 이행거절 의사를 상대방에게 명백히 표시한 경우에는 확정적으로 무효가 된다.
    - text: 무효인 가등기를 유효한 등기로 전용하기로 약정한 경우, 그 가등기는 특별한 사정이 없는 한 등기 시로 소급하여 유효한 등기로 된다.
      correct: true
    - text: 비진의 의사표시의 무효는 선의의 제3자에게 대항할 수 없다.
    - text: 불공정한 법률행위로서 무효인 법률행위는 추인에 의하여 유효로 될 수 없다.

- year: "2025"
  no: "21"
  type: choice
  question: |
    취소에 관한 설명으로 옳지 않은 것은?
  reference: 민법 | 총칙
  explanation: |
    취소권은 추인할 수 있는 날로부터 3년 내에 행사하여야 하고, 법률행위를 한 날로부터 10년 내에 행사하여야 한다(민법 제146조). 두 기간 중 하나라도 경과하면 취소권이 소멸한다. 따라서 추인할 수 있는 날로부터 3년이 경과하면, 법률행위를 한 날로부터 10년이 지나지 않았더라도 취소권은 소멸한다.
  options:
    - text: 추인할 수 있는 날로부터 3년이 경과하였지만 법률행위를 한 날로부터 10년이 경과하지 않았다면, 취소권자는 그 법률행위를 취소할 수 있다.
      correct: true
    - text: 제한능력을 이유로 법률행위가 취소된 경우, 제한능력자는 그 행위로 인하여 받은 이익이 현존하는 한도에서 상환할 책임이 있다.
    - text: 제한능력을 이유로 취소할 수 있는 법률행위를 한 미성년자가 행위능력자가 된 후 이의를 보류함이 없이 그 법률행위에 따라 이행한 때에는 추인한 것으로 본다.
    - text: 취소할 수 있는 법률행위를 추인한 취소권자는 특별한 사정이 없는 한 그 법률행위를 다시 취소할 수 없다.
    - text: 취소할 수 있는 법률행위의 상대방이 확정된 경우, 그 취소는 특별한 사정이 없는 한 그 상대방에 대한 의사표시로 하여야 한다.

- year: "2025"
  no: "22"
  type: choice
  question: |
    조건과 기한에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙
  explanation: |
    조건이 법률행위 당시에 이미 성취할 수 없는 것인 경우, 그 조건이 해제조건이면 그 법률행위는 무효가 아니라 조건 없는 법률행위(확정적으로 유효)가 된다(민법 제151조 제2항). 불능해제조건 → 무조건 법률행위(유효), 불능정지조건 → 무효.
  options:
    - text: 조건의 성취가 미정한 권리도 일반규정에 의하여 담보로 할 수 있다.
    - text: 조건부 법률행위에 있어 조건의 내용 자체가 불법적인 것이어서 무효인 경우, 그 법률행위 전부가 무효로 된다.
    - text: 조건이 법률행위의 당시에 이미 성취할 수 없는 것인 경우, 그 조건이 해제조건이면 그 법률행위는 무효로 한다.
      correct: true
    - text: 기한이익 상실의 특약은 특별한 사정이 없는 한 형성권적 기한이익 상실의 특약으로 추정한다.
    - text: 기한의 이익은 포기할 수 있지만, 특별한 사정이 없는 한 상대방의 이익을 해하지 못한다.

- year: "2025"
  no: "23"
  type: choice
  question: |
    소멸시효에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙
  explanation: |
    소멸시효의 진행이 개시되기 전에 채무자가 승인하더라도 소멸시효는 중단되지 않는다. 시효중단 사유로서의 승인은 시효가 진행 중인 경우에만 효력이 있다(판례). 아직 시효가 시작되지 않은 상태에서의 승인은 시효 중단 효력이 없다.
  options:
    - text: 매수인이 목적 부동산을 인도받아 계속 점유하는 경우에는 그 부동산에 관한 소유권이전등기청구권의 소멸시효가 진행하지 않는다.
    - text: 건물이 완공되기 전에는 건물에 관한 소유권이전등기청구권의 시효가 진행하지 않는다.
    - text: 가압류에 의한 시효중단의 효력은 가압류의 집행보전의 효력이 존속하는 동안 계속된다.
    - text: 소멸시효의 진행이 개시되기 전에 채무자가 승인한 경우, 그 승인에 따라 채권의 소멸시효는 중단된다.
      correct: true
    - text: 지급명령에서 확정된 채권은 특별한 사정이 없는 한 단기의 소멸시효에 해당하는 것이라도 그 소멸시효는 10년으로 한다.

- year: "2025"
  no: "24"
  type: choice
  question: |
    소멸시효의 효력에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙
  explanation: |
    후순위 담보권자는 선순위 담보권의 피담보채권의 시효소멸로 직접 이익을 받는 자에 해당하지 않으므로 그 피담보채권의 소멸시효 완성을 주장할 수 없다(판례). 후순위 담보권자는 간접적 이익을 받을 뿐이므로 소멸시효 완성을 원용할 수 있는 제3자에 해당하지 않는다.
  options:
    - text: 소유권이전등기청구권의 소멸시효기간이 지난 사실을 알고 있는 등기의무자가 소유권이전등기를 해 주기로 약정한 경우, 특별한 사정이 없는 한 이는 시효이익의 포기로 보아야 한다.
    - text: 소멸시효가 완성된 채권이 그 완성전에 상계할 수 있었던 것이면 그 채권자는 상계할 수 있다.
    - text: 후순위 담보권자는 선순위 담보권의 피담보채권의 시효소멸로 직접 이익을 받는 자에 해당하기 때문에 그 피담보채권의 소멸시효 완성을 주장할 수 있다.
      correct: true
    - text: 시효완성의 이익을 받을 당사자 또는 그 대리인이 아닌 제3자가 시효완성의 이익을 포기한 경우, 그 포기는 시효완성의 이익을 받을 자에게 효력이 없다.
    - text: 소멸시효 이익의 포기는 가분채무 일부에 대하여도 가능하다.

- year: "2025"
  no: "25"
  type: choice
  question: |
    부동산등기에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 물권법
  explanation: |
    소유권이전청구권 보전을 위한 가등기가 있다고 하여 소유권이전등기를 청구할 어떤 법률관계가 있다고 추정되지는 않는다(판례). 가등기는 본등기를 위한 순위 보전의 효력만 있을 뿐, 그 자체로 권리 관계를 추정시키지 않는다.
  options:
    - text: 물권에 관한 등기가 원인 없이 말소된 경우에 그 물권의 효력에는 아무런 영향을 미치지 않는다.
    - text: 소유권이전등기명의자는 그 전(前)소유자에 대하여 적법한 등기원인에 의해 소유권을 취득한 것으로 추정된다.
    - text: 사망자 명의로 신청하여 이루어진 소유권이전등기는 특별한 사정이 없는 한 원인무효의 등기이다.
    - text: 등기한 토지임차권은 제3자에게 대항할 수 있다.
    - text: 소유권이전청구권 보전을 위한 가등기가 있으면 소유권이전등기를 청구할 어떤 법률관계가 있다고 추정된다.
      correct: true

- year: "2025"
  no: "26"
  type: choice
  question: |
    자주점유에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 물권법
  explanation: |
    타인의 물건을 관리하기 위하여 한 점유는 점유권원의 성질상 타주점유이다(판례). 관리 목적의 점유는 소유 의사가 없으므로 자주점유가 아니다.
  options:
    - text: 부동산에 관한 자주점유의 추정은 국가가 점유하는 경우에도 적용된다.
    - text: 타인의 물건을 관리하기 위하여 한 점유는 점유권원의 성질상 자주점유이다.
      correct: true
    - text: 공유자 1인이 공유부동산 전부를 점유하고 있더라도 특별한 사정이 없는 한 다른 공유자의 지분비율의 범위 내에서는 타주점유이다.
    - text: 타주점유자가 그 명의로 소유권보존등기를 경료한 것만으로는 타주점유가 자주점유로 전환되지 않는다.
    - text: 자주점유는 소유자와 동일한 지배를 사실상 행사하려는 의사를 가지고 하는 점유이다.

- year: "2025"
  no: "27"
  type: choice
  question: |
    소유권에 기한 물권적 청구권에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 물권법
  explanation: |
    불법점유자가 물건을 다른 사람에게 인도하여 현실적으로 점유를 하고 있지 않다면, 소유자는 그 불법점유자를 상대로 인도청구를 할 수 없다(판례). 인도청구는 현재 점유자를 상대로 해야 한다.
  options:
    - text: 소유권이전등기를 마치지 않은 매수인은 직접 소유권에 기한 방해제거청구를 할 수 없다.
    - text: 소유권에 기한 물권적 청구권은 소멸시효의 대상이 되지 않는다.
    - text: 건물소유자가 건물의 소유를 통해 타인 소유의 토지 전부를 불법점유하고 있는 경우, 그 토지소유자는 특별한 사정이 없는 한 건물소유자에게 건물철거를 청구할 수 있다.
    - text: 불법점유자가 물건을 다른 사람에게 인도하여 현실적으로 점유를 하고 있지 않더라도 소유자는 그 불법점유자를 상대로 그 소유물의 인도청구를 할 수 있다.
      correct: true
    - text: 소유권에 기한 방해배제청구는 현재 계속되고 있는 방해의 원인을 제거하는 것을 내용으로 해야 한다.

- year: "2025"
  no: "28"
  type: choice
  question: |
    공유에 관한 설명으로 옳은 것을 모두 고른 것은? (다툼이 있으면 판례에 따름)

    ㄱ. 공유자의 지분은 특별한 사정이 없는 한 균등한 것으로 추정한다.
    ㄴ. 부동산 공유자의 공유지분 포기에 따른 등기는 해당 지분에 관하여 다른 공유자 앞으로 소유권이전등기를 하는 형태가 되어야 한다.
    ㄷ. 공유물을 단독으로 점유하고 있는 소수지분권자는 공유물관리를 위한 과반수지분권자의 공유물 인도청구를 공유물의 사용수익권으로 거부할 수 없다.
  reference: 민법 | 물권법
  explanation: |
    ㄱ(옳음): 민법 제262조 제2항. ㄴ(옳음): 공유지분 포기는 다른 공유자에게 귀속되며, 이전등기 형태로 이루어져야 한다(판례). ㄷ(옳음): 과반수지분권자의 공유물 인도청구에 대해 소수지분권자는 사용수익권을 이유로 거부할 수 없다(판례).
  options:
    - text: ㄱ
    - text: ㄴ
    - text: ㄱ, ㄷ
    - text: ㄴ, ㄷ
    - text: ㄱ, ㄴ, ㄷ
      correct: true

- year: "2025"
  no: "29"
  type: choice
  question: |
    민법상 상린관계에 관한 설명으로 옳지 않은 것을 모두 고른 것은? (다툼이 있으면 판례에 따름)

    ㄱ. 토지 주변의 소음이 사회통념상 수인한도를 넘지 않은 경우에도 그 토지소유자는 소유권에 기하여 소음피해의 제거를 청구할 수 있다.
    ㄴ. 토지소유자가 부담하는 자연유수의 승수의무(承水義務)에는 적극적으로 그 자연유수의 소통을 유지할 의무가 포함된다.
    ㄷ. 경계에 설치된 담이 상린자의 공유인 경우, 상린자는 공유를 이유로 공유물 분할을 청구하지 못한다.
    ㄹ. 분할로 인하여 공로에 통하지 못하는 토지가 있는 때에는 그 토지소유자는 공로에 출입하기 위하여 다른 분할자의 토지를 보상 없이 통행할 수 있다.
  reference: 민법 | 물권법
  explanation: |
    ㄱ(틀림): 소음이 수인한도를 넘지 않으면 소유권에 기한 방해제거청구를 할 수 없다. ㄴ(틀림): 자연유수 승수의무는 소극적 수인 의무로, 자연유수의 소통을 적극적으로 유지할 의무까지 포함하지 않는다(판례). ㄷ(옳음): 경계 설치물은 분할 청구 금지. ㄹ(옳음): 분할로 생긴 포위지 통행권은 보상 없이 가능.
  options:
    - text: ㄱ, ㄴ
      correct: true
    - text: ㄴ, ㄷ
    - text: ㄷ, ㄹ
    - text: ㄱ, ㄴ, ㄹ
    - text: ㄱ, ㄷ, ㄹ

- year: "2025"
  no: "30"
  type: choice
  question: |
    전세권에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 물권법
  explanation: |
    전세권자는 전세권설정자의 동의 없이도 전세권을 타인에게 양도할 수 있다(민법 제306조). 전세권은 물권이므로 양도·담보 제공이 자유롭다.
  options:
    - text: 전세권자는 목적물의 현상을 유지하고 그 통상의 관리에 속한 수선을 하여야 한다.
    - text: 전세권자는 특별한 사정이 없는 한 전세권설정자의 동의 없이 전세권을 타인에게 양도할 수 없다.
      correct: true
    - text: 전세목적물의 인도는 전세권의 성립요건이 아니다.
    - text: 전세목적물에 대한 사용·수익 권능을 배제하고 채권담보만을 위해 설정한 전세권설정등기는 무효이다.
    - text: 전세권이 갱신없이 그 존속기간이 만료되면 전세권의 용익물권적 권능은 전세권설정등기의 말소 없이도 당연히 소멸한다.

- year: "2025"
  no: "31"
  type: choice
  question: |
    민사유치권에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 물권법
  explanation: |
    유치권 배제 특약에는 조건을 붙일 수 있다(판례). 유치권 배제 특약은 당사자 간의 약정으로 가능하며, 그 특약에 조건을 붙이는 것도 허용된다.
  options:
    - text: 유치권 배제 특약에는 조건을 붙일 수 없다.
      correct: true
    - text: 채무자의 직접점유를 통한 채권자의 간접점유는 유치권의 요건으로서의 점유에 해당하지 않는다.
    - text: 유치권자는 피담보채권을 변제받기 위하여 유치물을 경매할 수 있다.
    - text: 채무자는 상당한 담보를 제공하고 유치권의 소멸을 청구할 수 있다.
    - text: 유치권의 행사는 피담보채권의 소멸시효의 진행에 영향을 미치지 아니한다.

- year: "2025"
  no: "32"
  type: choice
  question: |
    저당권에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 물권법
  explanation: |
    저당물의 소유권을 취득한 제3자(제3취득자)는 그 저당물의 경매에서 경매인(매수인)이 될 수 있다(민법 제363조 제2항). 저당권설정자 본인만 경매인이 될 수 없는 것이 아니라, 제3취득자는 경매 참가가 가능하다.
  options:
    - text: 건물에 대한 저당권의 효력은 특별한 사정이 없는 한 그 건물에 종된 권리인 건물의 소유를 목적으로 하는 지상권에도 미친다.
    - text: 저당권은 피담보채권과 분리하여 타인에게 양도할 수 없다.
    - text: 저당권자는 피담보채권의 변제를 받기 위하여 저당물의 경매를 청구할 수 있다.
    - text: 저당물의 소유권을 취득한 제3자는 그 저당물의 경매에서 경매인이 될 수 없다.
      correct: true
    - text: 저당권으로 담보한 채권이 시효의 완성으로 소멸한 때에는 저당권도 소멸한다.

- year: "2025"
  no: "33"
  type: choice
  question: |
    변제에 관한 설명으로 옳은 것은?
  reference: 민법 | 채권법
  explanation: |
    채권의 준점유자에 대한 변제는 변제자가 선의이며 과실없는 때에 한하여 효력이 있다(민법 제470조). ①특정물의 인도는 채무자의 현주소(현재 있는 곳)에서 한다. ②이해관계 없는 제3자는 채무자의 의사에 반하여 변제 불가. ③변제할 정당한 이익 있는 자는 채권자 승낙 없이도 대위 가능. ⑤변제충당은 비용, 이자, 원본 순서.
  options:
    - text: 특정물의 인도는 특별한 사정이 없는 한 채권자의 현주소에서 하여야 한다.
    - text: 변제는 채무자에게 이익이 되므로, 이해관계 없는 제3자라도 채무자의 의사에 반하여 변제할 수 있다.
    - text: 변제할 정당한 이익이 있는 자는 채권자의 승낙을 얻어야만 변제로 채권자를 대위할 수 있다.
    - text: 채권의 준점유자에 대한 변제는 변제자가 선의이며 과실없는 때에 한하여 효력이 있다.
      correct: true
    - text: 변제충당은 원본, 이자, 비용의 순서에 의한다.

- year: "2025"
  no: "34"
  type: choice
  question: |
    보증채무에 관한 설명으로 옳은 것을 모두 고른 것은?

    ㄱ. 보증인의 보증채무는 주채무의 위약금이나 손해배상을 포함하지 않는다.
    ㄴ. 주채무자의 항변포기는 보증인에게 효력이 없다.
    ㄷ. 보증인은 주채무자의 채권에 의한 상계로 채권자에게 대항할 수 있다.
    ㄹ. 주채무자에 대한 시효의 중단은 보증인에 대하여 효력이 없다.
  reference: 민법 | 채권법
  explanation: |
    ㄴ(옳음): 주채무자의 항변포기는 보증인에게 효력이 없다(민법 제433조). ㄷ(옳음): 보증인은 주채무자의 채권에 의한 상계로 채권자에게 대항할 수 있다(민법 제434조). ㄱ(틀림): 보증채무는 주채무의 위약금, 손해배상을 포함한다(민법 제429조). ㄹ(틀림): 주채무자에 대한 시효중단은 보증인에게도 효력이 있다(민법 제440조).
  options:
    - text: ㄱ, ㄴ
    - text: ㄴ, ㄷ
      correct: true
    - text: ㄷ, ㄹ
    - text: ㄱ, ㄴ, ㄷ
    - text: ㄴ, ㄷ, ㄹ

- year: "2025"
  no: "35"
  type: choice
  question: |
    채무자의 이행지체로 인한 계약해제에 관한 설명으로 옳은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 채권법
  explanation: |
    정기행위(일정한 시기에 이행하지 않으면 계약목적을 달성할 수 없는 경우)의 경우, 채권자는 이행의 최고 없이 계약을 해제할 수 있다(민법 제545조). ②확정기한부 채무는 기한 도래 시부터 지체. ③해제의사표시는 도달 후 철회 불가. ④반환금에 이자도 가산. ⑤계약해제는 소급효가 있어 처음부터 없었던 것으로 된다.
  options:
    - text: 정기행위의 경우, 채권자는 이행의 최고 없이 계약을 해제할 수 있다.
      correct: true
    - text: 확정기한부 채무의 경우, 채무자는 이행청구를 받은 때부터 지체책임을 지게 된다.
    - text: 채권자는 채무자에게 도달한 계약해제의 의사표시를 철회할 수 있다.
    - text: 계약해제로 채권자가 받은 금전을 반환해야 할 경우, 채권자는 그 원금만 반환하면 족하다.
    - text: 채권자가 매매계약을 해제하면 그 계약은 장래에 향하여 효력을 잃는다.

- year: "2025"
  no: "36"
  type: choice
  question: |
    매매에 관한 설명으로 옳지 않은 것은?
  reference: 민법 | 채권법
  explanation: |
    매매목적물에 하자가 있다는 사실을 과실로 알지 못한 매수인은 매도인에게 하자담보책임을 물을 수 없다(민법 제580조). 하자담보책임은 매수인이 선의·무과실인 경우에만 인정된다.
  options:
    - text: 매매목적물에 하자가 있다는 사실을 과실로 알지 못한 매수인은 매도인에 대하여 하자담보책임을 물을 수 있다.
      correct: true
    - text: 매매계약에 관한 비용은 당사자 쌍방이 균분하여 부담한다.
    - text: 매매목적물의 인도와 동시에 대금을 지급할 경우에는 그 인도장소에서 이를 지급하여야 한다.
    - text: 매매의 목적이 된 권리가 타인에게 속한 경우에는 매도인은 그 권리를 취득하여 매수인에게 이전하여야 한다.
    - text: 매매의 당사자 일방에 대한 의무이행의 기한이 있는 때에는 상대방의 의무이행에 대하여도 동일한 기한이 있는 것으로 추정한다.

- year: "2025"
  no: "37"
  type: choice
  question: |
    민법상 건물의 소유를 목적으로 한 토지임차인이 토지소유자인 임대인에게 행사할 수 있는 권리가 아닌 것은?
  reference: 민법 | 채권법
  explanation: |
    건물의 소유를 목적으로 한 토지임차인이 임대인에게 행사할 수 있는 권리는 비용상환청구권(민법 제626조), 차임감액청구권(민법 제627조), 계약갱신청구권(민법 제643조), 건물매수청구권(민법 제643조)이다. 부속물매수청구권(민법 제646조)은 건물 임차인이 임대인에게 행사하는 권리이지, 토지임차인이 토지소유자에게 행사하는 권리가 아니다.
  options:
    - text: 비용상환청구권
    - text: 차임감액청구권
    - text: 부속물매수청구권
      correct: true
    - text: 계약갱신청구권
    - text: 건물매수청구권

- year: "2025"
  no: "38"
  type: choice
  question: |
    민법상 위임에 관한 설명으로 옳은 것은?
  reference: 민법 | 채권법
  explanation: |
    위임사무의 처리에 비용을 요하는 때에는 위임인은 수임인의 청구에 의하여 이를 선급하여야 한다(민법 제687조). ①위임은 원칙적으로 무상. ③수임인은 선량한 관리자의 주의의무(자기재산과 동일 주의가 아님). ④복임은 위임인 승낙이나 부득이한 사유가 있어야 가능. ⑤수임인은 부득이한 경우 불리한 시기에도 해지 가능하나 손해배상 필요.
  options:
    - text: 위임인은 수임인에 대하여 보수를 지급하여야 함이 원칙이다.
    - text: 위임사무의 처리에 비용을 요하는 때에는 위임인은 수임인의 청구에 의하여 이를 선급하여야 한다.
      correct: true
    - text: 수임인은 자기재산과 동일한 주의로 위임사무를 처리하여야 한다.
    - text: 위임인의 승낙이나 부득이한 사유가 없더라도 수임인은 제3자로 하여금 자기에 갈음하여 위임사무를 처리하게 할 수 있다.
    - text: 수임인은 위임인의 불리한 시기에 위임계약을 해지하지 못한다.

- year: "2025"
  no: "39"
  type: choice
  question: |
    甲, 乙, 丙은 X건물을 각 1/4, 1/2, 1/4씩 공유하고 있다. 甲은 다른 공유자의 동의 없이 丁에게 X건물의 창호공사를 도급하였고, 丁이 약정기간 내에 위 공사를 완료하였으나, 공사대금을 전혀 지급받지 못하였다. 이 공사로 인하여 X건물의 가치가 크게 증가하였다. 이에 관한 설명으로 옳지 않은 것을 모두 고른 것은? (다툼이 있으면 판례에 따름)

    ㄱ. 丁은 乙과 丙에 대하여 부당이득반환을 청구할 수 있다.
    ㄴ. 丁은 乙과 丙에 대하여 점유자와 회복자의 관계에 기한 유익비상환을 청구할 수 있다.
    ㄷ. 乙과 丙은 각자의 지분에 상응하여 도급계약에 따른 공사대금을 丁에게 지급하여야 한다.
  reference: 민법 | 채권법
  explanation: |
    ㄱ(틀림): 丁은 甲과 계약을 체결한 것이므로 乙·丙과는 법률관계가 없다. 乙·丙이 건물 가치 증가로 이익을 얻었더라도 丁의 급부는 甲에 대한 것이므로 丁이 乙·丙에게 직접 부당이득반환을 청구할 수 없다(판례). ㄴ(틀림): 丁은 乙·丙의 점유자와 회복자 관계에 있지 않다. ㄷ(틀림): 乙·丙은 도급계약 당사자가 아니므로 공사대금 지급 의무가 없다.
  options:
    - text: ㄱ
    - text: ㄱ, ㄴ
    - text: ㄱ, ㄷ
    - text: ㄴ, ㄷ
    - text: ㄱ, ㄴ, ㄷ
      correct: true

- year: "2025"
  no: "40"
  type: choice
  question: |
    A회사에서 근무하는 책임능력이 있는 미성년자 甲은 퇴근 후 함께 사는 아버지 乙의 오토바이를 몰래 타고 친구를 만나러 가던 중 신호를 위반하여 丙을 치어 즉사하게 하였다. 이에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 채권법
  explanation: |
    A회사는 甲의 사용자이지만, 사고는 퇴근 후 개인 용무 중에 발생한 것으로 사무집행 관련성이 없다. 따라서 A는 사용자책임을 지지 않는다(민법 제756조). 퇴근 후 개인적 행위는 사무집행 범위를 벗어난다.
  options:
    - text: 甲은 丙의 사망에 대하여 불법행위책임을 진다.
    - text: 丙의 사망으로 인한 손해발생과 乙의 감독의무 위반이 상당인과관계가 있으면 乙은 일반불법행위 책임을 진다.
    - text: A는 甲과 연대하여 丙에게 사용자책임을 진다.
      correct: true
    - text: 丙의 배우자는 재산상의 손해가 없어도 甲에 대하여 위자료를 청구할 수 있다.
    - text: 위 사고와 관련하여 丙에게 과실이 있는 경우, 특별한 사정이 없는 한 과실상계에 관한 민법의 규정이 적용된다.
`,oy=`- year: "2025"
  no: "1"
  type: choice
  question: |
    주택법령상 리모델링에 관한 설명으로 옳은 것은?
  reference: 주택관리관계법규(객관식) - 주택법
  explanation: |
    50세대 이상으로 세대수가 증가하는 리모델링을 허가하려는 경우 기반시설의 영향이나 도시·군관리계획과의 부합 여부 등에 대하여 「국토의 계획 및 이용에 관한 법률」에 따라 설치된 시·군·구도시계획위원회의 심의를 거쳐야 한다. ①공동주택 리모델링 허가는 시장·군수·구청장이 한다. ②동의 철회는 허가신청서 제출 전까지. ④입주자 과반수가 아닌 구분소유자 및 의결권 각 2/3 이상. ⑤공사방법 동의서에 입주자 2/3 이상.
  options:
    - text: 공동주택 리모델링의 허가는 시·도지사가 한다.
    - text: 리모델링에 동의한 소유자는 입주자대표회의가 시·도지사에게 허가신청서를 제출한 후 7일 이내에 서면으로 동의를 철회할 수 있다.
    - text: 50세대 이상으로 세대수가 증가하는 리모델링을 허가하려는 경우 기반시설의 영향이나 도시·군관리계획과의 부합 여부 등에 대하여 「국토의 계획 및 이용에 관한 법률」에 따라 설치된 시·군·구도시계획위원회의 심의를 거쳐야 한다.
      correct: true
    - text: 「공동주택관리법」에 따른 입주자대표회의가 리모델링을 하려면 주택단지 입주자 과반수의 동의를 받아야 한다.
    - text: 공동주택의 관리주체가 리모델링을 하려는 경우 공사기간, 공사방법 등이 적혀 있는 동의서에 입주자 3분의 2 이상의 동의를 받아야 한다.

- year: "2025"
  no: "2"
  type: choice
  question: |
    주택법령상 토지임대부 분양주택의 입주자의 거주의무에 관한 설명으로 옳은 것은?
  reference: 주택관리관계법규(객관식) - 주택법
  explanation: |
    입주자의 거주의무기간은 5년이다. ①거주의무는 입주자에게만 적용되며 상속인에게는 적용되지 않는다. ③거주의무기간 중 매매는 불가하고 증여도 할 수 없다. ④준비기간 인정은 최초 입주가능일부터 60일이 아닌 90일이다. ⑤확인 요구 권한은 국토교통부장관이 한다.
  options:
    - text: 입주자의 거주의무는 입주자뿐만 아니라 그 입주자의 상속인에게도 적용된다.
    - text: 입주자의 거주의무기간은 5년이다.
      correct: true
    - text: 거주의무자는 거주의무기간 중에는 해당 주택을 매매할 수 없으나 증여는 할 수 있다.
    - text: 토지임대부 분양주택에 입주하기 위해 준비기간이 필요한 경우 해당 주택에 거주한 것으로 보는 기간은 최초 입주가능일부터 60일까지로 한다.
    - text: 국토교통부장관 또는 행정안전부장관은 거주의무자등의 실제 거주 여부를 확인하기 위하여 거주의무자등에게 필요한 서류 등의 제출을 요구할 수 있다.

- year: "2025"
  no: "3"
  type: choice
  question: |
    주택법령상 입주자저축에 관한 설명으로 옳지 않은 것은?
  reference: 주택관리관계법규(객관식) - 주택법
  explanation: |
    입주자저축취급기관의 장이 국토교통부장관에게 입주자저축정보를 제공한 경우 「금융실명거래 및 비밀보장에 관한 법률」에 따라 입주자저축정보의 제공사실을 명의인에게 통보하여야 한다는 것은 옳지 않다. 이 경우에는 해당 법률의 통보의무가 면제된다. ①"입주자저축"은 국민주택과 민영주택을 공급받기 위하여 가입하는 주택청약종합저축. ②취급기관은 은행법에 따른 은행 중 국토교통부장관이 지정. ③한 사람이 한 계좌만 가입. ④국토교통부장관은 국토교통부령 개정 시 기획재정부장관과 협의.
  options:
    - text: '「입주자저축」이란 국민주택과 민영주택을 공급받기 위하여 가입하는 주택청약종합저축을 말한다.'
    - text: 입주자저축계좌를 취급하는 기관은 「은행법」에 따른 은행 중 국토교통부장관이 지정한다.
    - text: 입주자저축은 한 사람이 한 계좌만 가입할 수 있다.
    - text: 국토교통부장관은 입주자저축에 관한 국토교통부령을 개정할 때에는 기획재정부장관과 미리 협의해야 한다.
    - text: 입주자저축취급기관의 장이 국토교통부장관에게 입주자저축정보를 제공한 경우 「금융실명거래 및 비밀보장에 관한 법률」에 따라 입주자저축정보의 제공사실을 명의인에게 통보하여야 한다.
      correct: true

- year: "2025"
  no: "4"
  type: choice
  question: |
    주택법령상 주택건설사업을 완료한 경우 주택의 사용검사에 관한 설명으로 옳은 것을 모두 고른 것은?

    ㄱ. 한국토지주택공사가 주택건설사업의 사업주체인 경우 시장·군수·구청장의 사용검사를 받아야 한다.
    ㄴ. 사용검사권자는 사용검사를 할 때 주택이 사업계획의 내용에 적합한지 여부를 확인해야 한다.
    ㄷ. 사용검사는 신청일부터 15일 이내에 하여야 한다.
    ㄹ. 사업주체가 파산 등으로 사용검사를 받을 수 없는 경우에는 해당 주택의 시공을 보증한 자 또는 입주예정자는 대통령령으로 정하는 바에 따라 사용검사를 받을 수 있다.
  reference: 주택관리관계법규(객관식) - 주택법
  explanation: |
    ㄴ(옳음): 사용검사권자는 사업계획 적합 여부 확인. ㄷ(옳음): 신청일부터 15일 이내. ㄹ(옳음): 파산 시 시공보증자 또는 입주예정자가 사용검사 신청 가능. ㄱ(틀림): 한국토지주택공사가 사업주체인 경우에는 국토교통부장관의 사용검사를 받아야 한다.
  options:
    - text: ㄱ
    - text: ㄱ, ㄴ
    - text: ㄴ, ㄷ
    - text: ㄴ, ㄷ, ㄹ
      correct: true
    - text: ㄱ, ㄴ, ㄷ, ㄹ

- year: "2025"
  no: "5"
  type: choice
  question: |
    주택법령상 투기과열지구에 관한 설명으로 옳은 것은?
  reference: 주택관리관계법규(객관식) - 주택법
  explanation: |
    투기과열지구는 국토교통부장관 또는 시·도지사가 지정한다(주택법 제63조). ②전매행위 제한기간 내 전매는 「주택법」에 따른 벌칙 적용 대상이다. ③투기과열지구는 시·도 또는 시·군·구 단위로 지정(읍·면·동 단위 불가). ④지정 직전월 주택분양실적이 전달보다 30% 이상 감소한 곳. ⑤수도권의 투기과열지구에서 전매행위 제한기간은 3년이다.
  options:
    - text: 투기과열지구는 국토교통부장관 또는 시·도지사가 지정한다.
      correct: true
    - text: 투기과열지구에서 전매행위 제한규정에 위반하여 전매행위 제한기간 내에 주택을 전매하는 행위는 「주택법」에 따른 벌칙의 적용대상이 아니다.
    - text: 투기과열지구는 그 지정 목적을 달성할 수 있는 최소한의 범위에서 시·도 또는 시·군·구 단위로 지정한다.
    - text: 투기과열지구지정직전월의 주택분양실적이 전달보다 20퍼센트 이상 감소한 곳으로 주택공급이 위축될 우려가 있는 곳은 투기과열지구로 지정될 수 있다.
    - text: 「수도권정비계획법」에 따른 수도권의 투기과열지구에서 건설·공급되는 주택의 전매행위 제한기간은 1년이다.

- year: "2025"
  no: "6"
  type: choice
  question: |
    공동주택관리법령상 의무관리대상 공동주택의 관리방법 등에 관한 설명으로 옳지 않은 것은?
  reference: 주택관리관계법규(객관식) - 공동주택관리법
  explanation: |
    시장·군수·구청장은 관할구역내 공동주택의 관리에 필요하다고 인정하는 경우에는 인접한 공동주택단지를 공동으로 관리하게 할 수 없다. 인접 공동주택단지의 공동관리는 입주자대표회의와 관리주체가 결정하는 사항이다. ②입주자대표회의 구성원은 자치관리기구의 직원 겸직 불가. ③전체 입주자등의 10분의 1 이상이 서면으로 제안하고 전체 입주자등의 과반수가 찬성. ④입주자대표회의의 의결로 제안하고 전체 입주자등의 과반수가 찬성. ⑤500세대 이상의 단위로 나누어 관리.
  options:
    - text: 시장·군수·구청장은 관할구역내 공동주택의 관리에 필요하다고 인정하는 경우에는 인접한 공동주택단지를 공동으로 관리하게 할 수 있다.
      correct: true
    - text: 입주자대표회의 구성원은 자치관리기구의 직원을 겸할 수 없다.
    - text: 입주자등이 공동주택의 관리방법을 변경하는 경우, 전체 입주자등의 10분의 1 이상이 서면으로 제안하고 전체 입주자등의 과반수가 찬성하는 방법으로 관리방법을 변경할 수 있다.
    - text: 입주자등이 공동주택의 관리방법을 정하는 경우, 입주자대표회의의 의결로 제안하고 전체 입주자등의 과반수가 찬성하는 방법으로 관리방법을 결정할 수 있다.
    - text: 입주자대표회의는 해당 공동주택의 관리에 필요하다고 인정하는 경우에는 국토교통부령으로 정하는 바에 따라 500세대 이상의 단위로 나누어 관리하게 할 수 있다.

- year: "2025"
  no: "7"
  type: choice
  question: |
    공동주택관리법령상 입주자대표회의의 구성 등에 관한 설명으로 옳지 않은 것은?
  reference: 주택관리관계법규(객관식) - 공동주택관리법
  explanation: |
    ③ 서류 제출 마감일 기준 미성년자였으나 선거일에 성년이 된 경우, 자격 기준일(마감일)에 미성년자이므로 동별 대표자가 될 수 없다 — 옳지 않은 설명.
    ①4명 이상 구성 — 옳음. ②선거구는 통로·층별 구획 가능 — 옳음. ④임기 중 파산자 당연퇴임 — 옳음(결격사유 해당). ⑤입주자 중 회장 후보 있으면 사용자 동별 대표자는 회장 불가 — 옳음.
  options:
    - text: 입주자대표회의는 4명 이상으로 구성한다.
    - text: 입주자대표회의의 구성을 위한 동별 대표자 선거구는 2개 동 이상으로 묶거나 통로나 층별로 구획하여 정할 수 있다.
    - text: 동별 대표자 선출공고에서 정한 각종 서류 제출 마감일을 기준으로는 미성년자였으나 선거일 기준으로는 성년이 된 자의 경우에는 동별 대표자가 될 수 있다.
      correct: true
    - text: 동별 대표자가 임기 중에 파산자가 된 경우에는 당연히 퇴임한다.
    - text: 입주자인 동별 대표자 중에서 회장 후보자가 있는 경우, 사용자인 동별 대표자는 회장이 될 수 없다.

- year: "2025"
  no: "8"
  type: choice
  question: |
    공동주택관리법령상 관리주체가 관리비를 예치할 수 있도록 입주자대표회의가 지정할 수 있는 금융기관에 해당하지 않는 것은?
  reference: 주택관리관계법규(객관식) - 공동주택관리법
  explanation: |
    「건설기술 진흥법」에 따른 공제조합은 관리비 예치 금융기관에 해당하지 않는다. 관리비 예치 금융기관에는 산림조합(산림조합법), 한국주택금융공사(한국주택금융공사법), 보험회사(보험업법), 수산업협동조합(수산업협동조합법) 등이 포함된다.
  options:
    - text: 「산림조합법」에 따른 산림조합
    - text: 「한국주택금융공사법」에 따른 한국주택금융공사
    - text: 「보험업법」에 따른 보험회사
    - text: 「수산업협동조합법」에 따른 수산업협동조합
    - text: 「건설기술 진흥법」에 따른 공제조합
      correct: true

- year: "2025"
  no: "9"
  type: choice
  question: |
    공동주택관리법령상 주택관리업의 등록신청을 할 때 그 신청서에 첨부하여야 하는 서류에 해당하지 않는 것은?
  reference: 주택관리관계법규(객관식) - 공동주택관리법
  explanation: |
    개인인 경우에는 보증보험 가입증명서 및 관련 서류는 등록신청 첨부서류에 해당하지 않는다. 첨부서류: 장비보유현황 및 증명서류, 기술자의 기술자격 및 주택관리사의 자격에 관한 증명서 사본, 사무실 확보를 증명하는 서류, 법인인 경우 납입자본금 증명서류.
  options:
    - text: 장비보유현황 및 그 증명서류
    - text: 기술자의 기술자격 및 주택관리사의 자격에 관한 증명서 사본
    - text: 사무실 확보를 증명하는 서류(건물 임대차 계약서 사본 등 사용에 관한 권리를 증명하는 서류)
    - text: 법인인 경우에는 납입자본금에 관한 증명서류
    - text: 개인인 경우에는 보증보험 가입증명서 및 관련 서류
      correct: true

- year: "2025"
  no: "10"
  type: choice
  question: |
    공동주택관리법령상 의무관리대상 공동주택의 안전점검의 결과 건축물의 구조·설비의 안전도가 매우 낮아 위해 발생의 우려가 있는 경우에 관리주체가 시장·군수·구청장에게 보고해야 할 사항으로 명시된 것이 아닌 것은?
  reference: 주택관리관계법규(객관식) - 공동주택관리법
  explanation: |
    점검기관의 정보 및 검사기간은 보고해야 할 사항으로 명시되어 있지 않다. 명시된 보고사항: 점검대상 구조·설비, 취약의 정도, 발생 가능한 위해의 내용, 조치할 사항.
  options:
    - text: 점검기관의 정보 및 검사기간
      correct: true
    - text: 점검대상 구조·설비
    - text: 취약의 정도
    - text: 발생 가능한 위해의 내용
    - text: 조치할 사항

- year: "2025"
  no: "11"
  type: choice
  question: |
    건축법령상 위반 건축물에 대한 조치 등에 관한 설명으로 옳지 않은 것은?
  reference: 주택관리관계법규(객관식) - 건축법
  explanation: |
    위반 건축물에 대한 실태조사는 현장조사의 방법으로만 실시하여야 하는 것이 아니라 서면조사의 방법으로도 할 수 있다. ①시정명령 시 건축물대장에 위반내용 기재 ③실태조사 계획 수립 필요 ④매년 정기적 조사 ⑤위반 건축물 관리대장 작성·관리.
  options:
    - text: 허가권자는 위반 건축물에 대하여 시정명령을 하는 경우 건축물대장에 위반내용을 적어야 한다.
    - text: 위반 건축물에 대한 실태조사는 현장조사의 방법으로 실시하여야 하며, 서면조사의 방법으로 할 수는 없다.
      correct: true
    - text: 허가권자는 위반 건축물에 대한 실태조사를 하려는 경우에는 조사 목적·기간·대상 및 방법 등이 포함된 실태조사 계획을 수립해야 한다.
    - text: 허가권자는 위반 건축물의 실태를 파악하기 위한 조사를 매년 정기적으로 한다.
    - text: 허가권자는 위반 건축물의 체계적인 사후 관리와 정비를 위하여 위반 건축물 관리대장을 작성·관리해야 한다.

- year: "2025"
  no: "12"
  type: choice
  question: |
    건축법령상 건축물의 구조 등에 관한 설명으로 옳은 것은? (단, 주어진 조건 외의 다른 조건은 고려하지 않음)
  reference: 주택관리관계법규(객관식) - 건축법
  explanation: |
    주요구조물의 해체 없이 주계단·피난계단 또는 특별피난계단을 수선하는 경우 미리 특별자치시장·특별자치도지사 또는 시장·군수·구청장에게 국토교통부령으로 정하는 바에 따라 신고를 하면 건축허가를 받은 것으로 본다. ①구조 안전의 확인 서류는 착공신고가 아닌 사용승인 시 제출. ②옥상광장 주위 난간은 1.2미터 이상. ③각 구획된 바닥면적의 합계는 3천 제곱미터 미만. ④피난구 설치 경우에도 대피공간 설치 면제.
  options:
    - text: 높이가 10미터 이상인 건축물의 건축주는 해당 건축물의 설계자로부터 구조 안전의 확인 서류를 받아 착공신고를 하는 때에 허가권자에게 제출하여야 한다.
    - text: 옥상광장의 주위에는 높이 1.5미터 이상의 난간을 설치하여야 한다.
    - text: 주요구조부가 내화구조이거나 불연재료인 연면적 1천 제곱미터 이상인 건축물은 방화벽으로 구획하되, 각 구획된 바닥면적의 합계는 1천 제곱미터 미만이어야 한다.
    - text: 아파트의 4층 이상인 층에서는 발코니의 경계벽에 피난구를 설치한 경우에도 발코니에 대피공간을 설치하여야 한다.
    - text: 주요구조물의 해체 없이 주계단·피난계단 또는 특별피난계단을 수선하는 경우 미리 특별자치시장·특별자치도지사 또는 시장·군수·구청장에게 국토교통부령으로 정하는 바에 따라 신고를 하면 건축허가를 받은 것으로 본다.
      correct: true

- year: "2025"
  no: "13"
  type: choice
  question: |
    건축법령상 국토교통부장관이 정하여 고시하는 범죄예방 기준에 따라 건축하여야 하는 건축물이 아닌 것은?
  reference: 주택관리관계법규(객관식) - 건축법
  explanation: |
    교육연구시설 중 도서관은 범죄예방 기준에 따라 건축하여야 하는 건축물에 해당하지 않는다. 해당 건축물: 아파트, 수련시설, 업무시설 중 오피스텔, 제1종 근린생활시설 중 일용품 판매 소매점 등이다.
  options:
    - text: 아파트
    - text: 수련시설
    - text: 업무시설 중 오피스텔
    - text: 교육연구시설 중 도서관
      correct: true
    - text: 제1종 근린생활시설 중 일용품을 판매하는 소매점

- year: "2025"
  no: "14"
  type: choice
  question: |
    건축법령상 승강기에 관한 설명으로 옳은 것을 모두 고른 것은? (단, 특례규정은 고려하지 않음)

    ㄱ. 건축주는 연면적이 1천8백제곱미터인 7층의 건축물을 건축하려면 승강기를 설치하여야 한다.
    ㄴ. 층수가 30층인 건축물에는 승용승강기 중 1대 이상을 피난용승강기로 설치하여야 한다.
    ㄷ. 고층건축물의 피난용승강기는 각 층으로부터 피난층까지 이르는 승강로를 단일구조로 연결하여 설치할 수 없다.
    ㄹ. 승강기탑은 바닥면적에 산입하지 않는다.
  reference: 주택관리관계법규(객관식) - 건축법
  explanation: |
    ㄴ(옳음): 층수가 30층 이상인 건축물에는 피난용승강기 1대 이상 설치 의무. ㄹ(옳음): 승강기탑은 바닥면적 산입 제외. ㄱ(틀림): 6층 이상이거나 연면적 2천㎡ 이상인 건축물에 설치 의무 - 7층에 연면적 1800㎡는 요건 미충족. ㄷ(틀림): 단일구조로 연결하여 설치할 수 있다.
  options:
    - text: ㄱ
    - text: ㄴ
    - text: ㄱ, ㄷ
    - text: ㄴ, ㄹ
      correct: true
    - text: ㄴ, ㄷ, ㄹ

- year: "2025"
  no: "15"
  type: choice
  question: |
    소방기본법령상 소방신호의 종류에 해당하지 않는 것은?
  reference: 주택관리관계법규(객관식) - 소방기본법
  explanation: |
    피난신호는 소방기본법령상 소방신호의 종류에 해당하지 않는다. 소방신호의 종류는 경계신호, 발화신호, 해제신호, 훈련신호의 4가지이다.
  options:
    - text: 피난신호
      correct: true
    - text: 경계신호
    - text: 발화신호
    - text: 훈련신호
    - text: 해제신호

- year: "2025"
  no: "16"
  type: choice
  question: |
    공공주택 특별법령상 공공주택의 운영·관리 등에 관한 설명으로 옳은 것은?
  reference: 주택관리관계법규(객관식) - 공공주택 특별법
  explanation: |
    지분적립형 분양주택의 공공주택사업자는 거주의무자가 거주의무기간 동안 계속하여 거주하여야 함을 소유권에 관한 등기에 부기등기하여야 하며, 이 경우 부기등기는 소유권보존등기와 동시에 하여야 한다. ①임대료 증액 후 1년 이내에는 증액 불가. ②2개월 이상 연속 연체 시 재계약 거절 가능. ③임대의무기간 10년인 경우 임차권 전대 불가. ⑤귀책사유 시 2개월이 아닌 3개월 이내 미입주 시 해제·해지 가능.
  options:
    - text: 공공임대주택의 공공주택사업자는 임대료 증액이 있은 후 3년 이내에는 증액하지 못한다.
    - text: 공공주택사업자는 임차인이 월 임대료를 2개월 이상 연속하여 연체한 경우에는 임대차계약의 재계약을 거절할 수 있다.
    - text: 임대의무기간이 10년인 공공임대주택의 임차인의 세대구성원 중 1인이 6개월 이상 국외에 머무를 경우로서 공공주택사업자의 동의를 받은 경우에는 임차권을 전대할 수 있다.
    - text: 지분적립형 분양주택의 공공주택사업자는 거주의무자가 거주의무기간 동안 계속하여 거주하여야 함을 소유권에 관한 등기에 부기등기하여야 하며, 이 경우 부기등기는 소유권보존등기와 동시에 하여야 한다.
      correct: true
    - text: 공공임대주택의 임차인은 공공주택사업자의 귀책사유로 입주기간 종료일부터 2개월 이내에 입주할 수 없는 경우 임대차계약을 해제 또는 해지할 수 있다.

- year: "2025"
  no: "17"
  type: choice
  question: |
    민간임대주택에 관한 특별법령상 임대사업자 등에 관한 설명으로 옳지 않은 것은?
  reference: 주택관리관계법규(객관식) - 민간임대주택법
  explanation: |
    100세대 이상의 공동주택을 임대하는 임대사업자는 임대치기간을 변경한 날부터 3개월 이내에 시장·군수·구청장에게 변경신고를 하여야 한다는 것은 옳지 않다. 실제로는 변경한 날부터 3개월이 아닌 다른 기간이 적용된다. 또한 임대사업자가 민간임대주택에 대한 임대차계약을 체결하려는 경우에는 국토교통부령으로 정하는 표준임대차계약서를 사용하여야 한다.
  options:
    - text: 공공지원민간임대주택의 임차인은 거짓이나 그 밖의 부정한 방법으로 공공지원민간임대주택을 공급받아서는 아니 된다.
    - text: 100세대 이상의 공동주택을 임대하는 임대사업자는 임대치기간을 변경한 날부터 3개월 이내에 시장·군수·구청장에게 변경신고를 하여야 한다.
      correct: true
    - text: 장기일반민간임대주택의 임대사업자는 임대기간 중 임차인 자격 및 선정방법 등에 대하여 임대사업자가 정한 기준에 따라 공급하여야 한다.
    - text: 임대사업자가 민간임대주택에 대한 임대차계약을 체결하려는 경우에는 국토교통부령으로 정하는 표준임대차계약서를 사용하여야 한다.
    - text: 임대사업자가 공급하는 150세대 이상의 공동주택으로서 승강기가 설치된 공동주택에 입주하는 임차인은 임차인대표회의를 구성하여야 한다.

- year: "2025"
  no: "18"
  type: choice
  question: |
    시설물의 안전 및 유지관리에 관한 특별법령상 시설물의 안전관리에 관한 설명으로 옳지 않은 것은?
  reference: 주택관리관계법규(객관식) - 시설물안전법
  explanation: |
    국토교통부장관은 지방자치단체가 관리주체인 소규모 취약시설에 대하여 해당 시설의 관리자가 요청하는 경우 안전점검 등을 실시하여야 한다는 것은 옳지 않다. 실제로는 이러한 의무적 실시 규정이 없으며, 안전점검 등은 관리주체가 주체적으로 실시한다. ①제3종 시설물 정밀안전점검은 D등급 또는 E등급에 한정. ②설계·시공·감리한 자의 계열회사인 안전진단전문기관에는 의뢰 불가. ④하자담보책임기간 만료 전 마지막 정밀안전점검은 안전진단전문기관이나 국토안전관리원에 의뢰. ⑤구조상 공중의 안전한 이용에 영향이 중대한 경우 사용제한·사용금지·철거, 주민대피 등의 안전조치 가능.
  options:
    - text: 제3종 시설물에 대한 정밀안전점검은 정기안전점검 결과 해당 시설물의 안전등급이 D등급(미흡) 또는 E등급(불량)인 경우에 한정하여 실시한다.
    - text: 관리주체는 해당 시설물을 설계·시공·감리한 자 또는 그 계열회사인 안전진단전문기관에 정밀안전진단을 의뢰해서는 아니 된다.
    - text: 국토교통부장관은 지방자치단체가 관리주체인 소규모 취약시설에 대하여 해당 시설의 관리자가 요청하는 경우 안전점검 등을 실시하여야 한다.
      correct: true
    - text: 관리주체는 시설물의 하자담보책임기간이 끝나기 전에 마지막으로 실시하는 정밀안전점검의 경우에는 안전진단전문기관이나 국토안전관리원에 의뢰하여 실시하여야 한다.
    - text: 관리주체는 시설물의 구조상 공중의 안전한 이용에 미치는 영향이 중대하여 긴급한 조치가 필요하다고 인정되는 경우에는 시설물의 사용제한·사용금지·철거, 주민대피 등의 안전조치를 하여야 한다.

- year: "2025"
  no: "19"
  type: choice
  question: |
    집합건물의 소유 및 관리에 관한 법률상 관리단집회에 관한 설명으로 옳은 것은?
  reference: 주택관리관계법규(객관식) - 집합건물법
  explanation: |
    관리단집회는 구분소유자 전원이 동의하면 소집절차를 거치지 아니하고 소집할 수 있다(집합건물법 제34조). ①매년 회계연도가 종료되기 2개월 전에 정기관리단집회 소집. ②구분소유자의 5분의 1 이상은 소집할 수 있으며, 이 정수는 규약으로 감경 가능. ③1주일 전에 통지하여야 하며, 기간은 규약으로 달리 정할 수 있다. ⑤점유자도 이해관계 있는 경우 의견을 진술할 수 있다.
  options:
    - text: 관리인은 매년 회계연도가 종료되기 2개월 전에 정기 관리단집회를 소집하여야 한다.
    - text: 관리인이 없는 경우에 구분소유자의 5분의 1 이상은 관리단집회를 소집할 수 있으며, 이 정수는 규약으로 감경할 수 없다.
    - text: 관리단집회를 소집하려면 관리단집회일 1주일 전에 회의의 목적사항을 구체적으로 밝혀 각 구분소유자에게 통지하여야 하며, 이 기간은 규약으로 달리 정할 수 없다.
    - text: 관리단집회는 구분소유자 전원이 동의하면 소집절차를 거치지 아니하고 소집할 수 있다.
      correct: true
    - text: 구분소유자의 승낙을 받아 전유부분을 점유하는 자는 관리단집회의 목적사항에 관하여 이해관계가 있는 경우라도 관리단집회에 출석하여 의견을 진술할 수 없다.

- year: "2025"
  no: "20"
  type: choice
  question: |
    도시재정비 촉진을 위한 특별법령상 재정비촉진지구 등에 관한 설명으로 옳지 않은 것은?
  reference: 주택관리관계법규(객관식) - 도시재정비법
  explanation: |
    재정비촉진지구 지정을 고시한 날부터 1년이 되는 날까지 재정비촉진계획이 결정되지 아니하면 그 1년이 되는 날에 재정비촉진지구 지정의 효력이 상실된다는 것은 옳지 않다. 실제로는 2년이 되는 날에 효력이 상실된다. ①재정비촉진지구 면적은 10만㎡ 이상. ②주거지형, 중심지형, 고밀복합형으로 구분. ④용적률, 건축물 높이 등 조정 가능. ⑤2개 이상의 재정비촉진사업을 포함하여 지정.
  options:
    - text: 재정비촉진지구의 면적은 10만제곱미터 이상으로 한다.
    - text: 재정비촉진지구는 지구의 특성에 따라 주거지형, 중심지형, 고밀복합형으로 구분한다.
    - text: 재정비촉진지구 지정을 고시한 날부터 1년이 되는 날까지 재정비촉진계획이 결정되지 아니하면 그 1년이 되는 날에 재정비촉진지구 지정의 효력이 상실된다.
      correct: true
    - text: 사업시행자가 기반시설의 설치를 위하여 필요한 부지를 제공하는 경우에는 해당 재정비촉진계획에 용적률, 건축물의 높이 등을 조정하는 내용을 포함시킬 수 있다.
    - text: 재정비촉진지구는 2개 이상의 재정비촉진사업을 포함하여 지정하여야 한다.

- year: "2025"
  no: "21"
  type: choice
  question: |
    승강기 안전관리법령상 승강기의 설치 및 안전관리에 관한 설명으로 옳은 것은?
  reference: 주택관리관계법규(객관식) - 승강기안전관리법
  explanation: |
    승강기 정기검사의 검사기간은 정기검사의 검사주기 도래일 전후 각각 30일 이내로 한다. ②관리주체는 승강기 안전관리자가 변경되었을 때에는 30일 이내에 시장·군수·구청장에게 통보. ③승강기 설치공사사업자는 설치를 끝낸 날부터 30일 이내에 한국승강기안전공단의 설치인가. ④승강기 정기검사의 검사주기는 2년 이하로 하되, 승강기별로 검사주기를 달리할 수 있다. ⑤승강기 책임보험의 보상한도액은 사망의 경우 사고당 8천만원 이상.
  options:
    - text: 승강기 정기검사의 검사기간은 정기검사의 검사주기 도래일 전후 각각 30일 이내로 한다.
      correct: true
    - text: 관리주체는 승강기 안전관리자가 변경되었을 때에는 15일 이내에 시장·군수·구청장에게 그 사실을 통보하여야 한다.
    - text: 승강기 설치공사사업자는 승강기의 설치를 끝낸 날부터 7일 이내에 한국승강기안전공단의 승강기 설치인가를 받아야 한다.
    - text: 승강기 정기검사의 검사주기는 2년 이하로 하되, 승강기의 종류 및 사용 연수에 따라 승강기별로 검사주기를 달리하여서는 아니 된다.
    - text: 승강기 책임보험의 보상한도액은 재산피해의 경우 사고당 2천만원 이상으로 하되, 지급보험금액은 실손해액을 초과할 수 없다.

- year: "2025"
  no: "22"
  type: choice
  question: |
    전기사업법령상 전기판매사업자에 관한 설명으로 옳은 것을 모두 고른 것은?

    ㄱ. 전기판매사업자는 전기요금을 산정하기 위하여 행정안전부장관 또는 지방자치단체의 장에게 「주민등록법」에 따른 주민등록전산정보자료를 요청할 수 있다.
    ㄴ. 전기판매사업자는 설비용량이 2만킬로와트 이하인 발전사업자가 생산한 전력을 전력시장운영규칙으로 정하는 바에 따라 우선적으로 구매할 수 있다.
    ㄷ. 구역전기사업자가 부족한 전력 또는 남는 전력을 전기판매사업자와 거래하는 경우 전기판매사업자는 보완공급약관을 작성하여 전기위원회의 허가를 받아야 한다.
  reference: 주택관리관계법규(객관식) - 전기사업법
  explanation: |
    ㄱ(옳음): 전기판매사업자는 전기요금 산정을 위해 주민등록전산정보자료 요청 가능. ㄴ(옳음): 설비용량 2만킬로와트 이하인 발전사업자의 전력 우선 구매 가능. ㄷ(틀림): 구역전기사업자와의 전력 거래 시 보완공급약관은 전기위원회의 허가가 아닌 인가를 받아야 한다.
  options:
    - text: ㄱ
    - text: ㄷ
    - text: ㄱ, ㄴ
      correct: true
    - text: ㄴ, ㄷ
    - text: ㄱ, ㄴ, ㄷ

- year: "2025"
  no: "23"
  type: choice
  question: |
    도시 및 주거환경정비법령상 조합임원에 관한 설명으로 옳지 않은 것은?
  reference: 주택관리관계법규(객관식) - 도시및주거환경정비법
  explanation: |
    조합의 조합장은 선임일부터 정비사업의 준공인가를 받을 때까지는 해당 정비구역에서 거주하여야 한다는 것은 옳지 않다. 조합장의 거주의무는 선임 후 해당 정비구역 내 거주이지만, 준공인가를 받을 때까지라는 기간 제한이 그대로 적용되지 않는다. ①금고 이상의 실형 집행 면제 후 2년 미경과자는 조합임원 불가. ②감사는 대의원회 대의원 겸직 불가. ③조합장은 대의원회 소집청구가 있으면 14일 이내 소집. ④6개월 이상 조합임원 미선임 시 시장·군수 등이 총회 소집.
  options:
    - text: 금고 이상의 실형을 선고받고 그 집행이 면제된 날부터 2년이 지나지 아니한 자는 조합임원이 될 수 없다.
    - text: 조합의 감사는 대의원회의 대의원이 될 수 없다.
    - text: 조합장은 정관으로 정하는 바에 따라 대의원회의 소집청구가 있는 때에는 해당일부터 14일 이내에 대의원회를 소집하여야 한다.
    - text: 조합임원의 사임 후 6개월 이상 조합임원이 선임되지 아니한 경우에는 시장·군수등이 조합임원 선출을 위한 총회를 소집할 수 있다.
    - text: 조합의 조합장은 선임일부터 정비사업의 준공인가를 받을 때까지는 해당 정비구역에서 거주하여야 한다.
      correct: true

- year: "2025"
  no: "24"
  type: choice
  question: |
    소방시설 설치 및 관리에 관한 법령상 소방용품에 관한 설명으로 옳지 않은 것은?
  reference: 주택관리관계법규(객관식) - 소방시설법
  explanation: |
    하나의 소방용품에 성능인증 사항이 두 가지 이상 결합된 경우에는 해당 성능인증 시험을 모두 실시하여야 하며, 하나의 성능인증을 할 수는 없다는 것은 옳지 않다. 성능인증 사항이 둘 이상 결합된 경우에는 하나의 성능인증으로 갈음할 수 있다. ①경보설비 음향장치 중 경종은 소방용품 해당. ③형식승인 소방용품에 대한 제품검사는 소방청장이 실시. ④분말형태 소화약제 소화기의 내용연수는 10년. ⑤성능인증 취소된 날부터 2년 이내 동일 품목 성능인증 신청 불가.
  options:
    - text: 경보설비를 구성하는 음향장치 중 경종은 소방용품에 해당한다.
    - text: 하나의 소방용품에 성능인증 사항이 두 가지 이상 결합된 경우에는 해당 성능인증 시험을 모두 실시하여야 하며, 하나의 성능인증을 할 수는 없다.
      correct: true
    - text: 소방청장으로부터 소방용품의 형식승인을 받은 자는 그 소방용품에 대하여 소방청장이 실시하는 제품검사를 받아야 한다.
    - text: 분말형태의 소화약제를 사용하는 소화기의 내용연수는 10년으로 한다.
    - text: 소방용품의 성능인증이 취소된 자는 그 취소된 날부터 2년 이내에는 성능인증이 취소된 소방용품과 동일한 품목에 대하여는 성능인증을 받을 수 없다.

- year: "2025"
  no: "25"
  type: choice
  question: |
    공동주택관리법령상 공동주택의 입주자등 또는 관리주체가 시장·군수·구청장의 허가를 받거나 시장·군수·구청장에게 신고를 하여야 하는 행위가 아닌 것은?
  reference: 공동주택관리실무(객관식) - 공동주택관리법
  explanation: |
    급·배수관 등 배관설비의 교체는 허가 또는 신고 행위에 해당하지 않는다. 허가·신고 행위: 공동주택을 사업계획에 따른 용도 외의 용도에 사용하는 행위, 공동주택의 효율적 관리에 지장을 주는 행위로서 공동주택의 용도폐지, 공동주택을 증축·개축·대수선하는 행위(주택법에 따른 리모델링 제외), 세대구분형 공동주택 설치.
  options:
    - text: 공동주택을 사업계획에 따른 용도 외의 용도에 사용하는 행위
    - text: 급·배수관 등 배관설비의 교체
      correct: true
    - text: 공동주택의 효율적 관리에 지장을 주는 행위로서 공동주택의 용도폐지
    - text: 공동주택을 증축·개축·대수선하는 행위(「주택법」에 따른 리모델링은 제외한다)
    - text: 「주택법」에 따른 세대구분형 공동주택을 설치하는 행위

- year: "2025"
  no: "26"
  type: choice
  question: |
    공동주택관리법령상 의무관리대상 공동주택 전환 등에 관한 설명으로 옳은 것은?
  reference: 공동주택관리실무(객관식) - 공동주택관리법
  explanation: |
    의무관리대상 전환 공동주택의 입주자등이 공동주택을 위탁관리할 것을 결정한 경우 입주자대표회의는 입주자대표회의의 구성 신고가 수리된 날부터 6개월 이내에 주택관리업자를 선정하여야 한다. ①관리인이 신고하지 않으면 입주자등도 신고 가능. ②관리규약 제정 신고가 수리된 날부터 6개월 이내에 입주자대표회의 구성. ④시장·군수·구청장은 신고를 받은 날부터 3일 이내에 신고수리 여부 통지. ⑤동의를 받은 날부터 10일이 아닌 30일 이내 신고서 제출.
  options:
    - text: 의무관리대상 전환 공동주택의 관리인이 의무관리대상 공동주택 전환 신고를 하지 않는 경우 입주자등은 신고를 할 수 없다.
    - text: 의무관리대상 전환 공동주택의 입주자등은 관리규약의 제정 신고가 수리된 날부터 6개월 이내에 입주자대표회의를 구성하여야 한다.
    - text: 의무관리대상 전환 공동주택의 입주자등이 공동주택을 위탁관리할 것을 결정한 경우 입주자대표회의는 입주자대표회의의 구성 신고가 수리된 날부터 6개월 이내에 주택관리업자를 선정하여야 한다.
      correct: true
    - text: 시장·군수·구청장은 의무관리대상 공동주택 전환 신고를 받은 날부터 7일 이내에 신고수리 여부를 신고인에게 통지하여야 한다.
    - text: 의무관리대상 공동주택 전환 신고를 하려는 자는 입주자등의 동의를 받은 날부터 10일 이내에 관할 시장·군수·구청장에게 국토교통부령으로 정하는 신고서를 제출해야 한다.

- year: "2025"
  no: "27"
  type: choice
  question: |
    공동주택관리법령상 공동주택의 하자담보책임기간이 3년에 해당하는 것은?
  reference: 공동주택관리실무(객관식) - 공동주택관리법
  explanation: |
    옥외급수·위생 관련공사 중 지수조(물탱크)공사는 하자담보책임기간이 3년이다. ①마감공사 중 미장공사: 2년. ②마감공사 중 수장공사(건축물 내부 마무리 공사): 2년. ③대지조성공사 중 배수공사: 2년. ④대지조성공사 중 옹벽공사(토목옹벽): 5년.
  options:
    - text: 마감공사 중 미장공사
    - text: 마감공사 중 수장공사(건축물 내부 마무리 공사)
    - text: 대지조성공사 중 배수공사
    - text: 대지조성공사 중 옹벽공사(토목옹벽)
    - text: 옥외급수·위생 관련공사 중 지수조(물탱크)공사
      correct: true

- year: "2025"
  no: "28"
  type: choice
  question: |
    공동주택관리법령상 자치관리에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택관리실무(객관식) - 공동주택관리법
  explanation: |
    자치관리기구 관리사무소장은 입주자대표회의가 입주자대표회의 구성원 3분의 2 이상의 찬성으로 선임한다는 것은 옳지 않다. 자치관리기구의 관리사무소장은 입주자대표회의가 선임하되, 특별한 가중 정족수 없이 의결로 선임한다. ②위탁관리에서 자치관리로 변경 시 위탁관리 종료일까지 자치관리기구 구성. ③의무관리대상 자치관리 시 관리사무소장을 자치관리기구의 대표자로 선임. ④선임된 관리사무소장이 해임되면 30일 이내에 새로운 관리사무소장 선임. ⑤자치관리기구는 입주자대표회의의 감독을 받는다.
  options:
    - text: 자치관리기구 관리사무소장은 입주자대표회의가 입주자대표회의 구성원 3분의 2 이상의 찬성으로 선임한다.
      correct: true
    - text: 주택관리업자에게 위탁관리하다가 자치관리로 관리방법을 변경하는 경우 입주자대표회의는 그 위탁관리의 종료일까지 자치관리기구를 구성하여야 한다.
    - text: 의무관리대상 공동주택의 입주자등이 공동주택을 자치관리할 것을 정한 경우 입주자 대표회의는 공동주택의 관리사무소장을 자치관리기구의 대표자로 선임하여야 한다.
    - text: 입주자대표회의는 선임된 관리사무소장이 해임되었을 때에는 그 사유가 발생한 날부터 30일 이내에 새로운 관리사무소장을 선임하여야 한다.
    - text: 자치관리기구는 입주자대표회의의 감독을 받는다.

- year: "2025"
  no: "29"
  type: choice
  question: |
    공동주택관리법령상 의무관리대상 공동주택의 일반관리비 중 인건비에 해당하지 않는 것은?
  reference: 공동주택관리실무(객관식) - 공동주택관리법
  explanation: |
    피복비는 일반관리비 중 인건비에 해당하지 않는다. 인건비에 해당하는 항목: 급여(식대 포함), 제수당, 상여금, 퇴직금, 산재보험료, 고용보험료, 국민건강보험료, 국민연금보험료, 퇴직적립금 등이다. 피복비는 인건비가 아닌 별도 항목이다.
  options:
    - text: 식대
    - text: 퇴직금
    - text: 고용보험료
    - text: 피복비
      correct: true
    - text: 국민건강보험료

- year: "2025"
  no: "30"
  type: choice
  question: |
    공동주택관리법령상 주택관리업자에게 영업정지를 갈음하여 과징금을 부과할 수 있는 경우를 모두 고른 것은?

    ㄱ. 관리비와 장기수선충당금을 「공동주택관리법」에 따른 용도 외의 목적으로 사용한 경우
    ㄴ. 매년 12월 31일을 기준으로 최근 3년간 공동주택의 관리 실적이 없는 경우
    ㄷ. 과실로 공동주택을 잘못 관리하여 소유자에게 재산상의 손해를 입힌 경우
    ㄹ. 법인인 주택관리업자의 자본금이 2억원에 미달하게 된 경우
  reference: 공동주택관리실무(객관식) - 공동주택관리법
  explanation: |
    ㄴ,ㄷ,ㄹ이 영업정지를 갈음하는 과징금 부과 가능 사유이다. ㄱ(관리비 등 용도 외 사용)은 영업정지 사유이지만 과징금으로 갈음할 수 없는 경우이다. 영업정지 갈음 과징금은 공동주택 관리에 지장을 줄 우려가 있는 경우 등에 부과된다.
  options:
    - text: ㄱ, ㄴ, ㄷ
    - text: ㄱ, ㄴ, ㄹ
    - text: ㄱ, ㄷ, ㄹ
    - text: ㄴ, ㄷ, ㄹ
      correct: true
    - text: ㄱ, ㄴ, ㄷ, ㄹ

- year: "2025"
  no: "31"
  type: choice
  question: |
    공동주택관리법령상 하자심사·분쟁조정위원회 소위원회의 심의·의결사항을 모두 고른 것은?

    ㄱ. 1천만원 미만의 소액 사건
    ㄴ. 전문분야 등을 고려하여 분과위원회에서 소위원회가 의결하도록 결정한 사건
    ㄷ. 당사자 쌍방이 소위원회의 조정안을 수락하기로 합의한 사건
    ㄹ. 하자의 발견 또는 보수가 쉬운 공용부분에 관한 하자 중 조경공사에서 발생한 하자와 관련된 심사 및 분쟁조정 사건
  reference: 공동주택관리실무(객관식) - 공동주택관리법
  explanation: |
    ㄱ(소액사건), ㄴ(분과위원회 결정), ㄷ(당사자 합의)는 소위원회 심의·의결사항이다. ㄹ(조경공사 하자)은 소위원회 심의·의결사항이 아니다 - 조경공사는 발견·보수가 쉬운 공용부분에 포함되지 않거나 별도 규정이 없다.
  options:
    - text: ㄱ
    - text: ㄴ, ㄷ
    - text: ㄱ, ㄴ, ㄷ
      correct: true
    - text: ㄴ, ㄷ, ㄹ
    - text: ㄱ, ㄴ, ㄷ, ㄹ

- year: "2025"
  no: "32"
  type: choice
  question: |
    공동주택관리법령상 위탁관리를 위해 입찰방식으로 주택관리업자를 선정하는 경우에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택관리실무(객관식) - 공동주택관리법
  explanation: |
    기존 주택관리업자의 관리 서비스가 만족스럽지 못한 경우라도 기존 주택관리업자의 입찰참가를 제한할 수 없다는 것은 옳지 않다. 기존 관리업자의 서비스가 불만족스러운 경우 입찰 참가 제한을 할 수 있다. ①국토교통부장관이 정하여 고시하는 경우 외에는 경쟁입찰. ②참가자격 제한 시 전체 입주자등의 과반수 동의. ③계약기간은 장기수선계획 조정 주기 고려. ④감사가 원하는 경우 입찰과정 참관 허용.
  options:
    - text: 국토교통부장관이 정하여 고시하는 경우 외에는 경쟁입찰방식으로 선정하여야 한다.
    - text: 경쟁입찰의 참가자격을 제한하려면 전체 입주자등의 과반수의 동의를 얻어야 한다.
    - text: 계약기간은 장기수선계획의 조정 주기를 고려하여 정하여야 한다.
    - text: 입주자대표회의의 감사가 입찰과정 참관을 원하는 경우에는 참관할 수 있도록 하여야 한다.
    - text: 기존 주택관리업자의 관리 서비스가 만족스럽지 못한 경우라도 기존 주택관리업자의 입찰참가를 제한할 수 없다.
      correct: true

- year: "2025"
  no: "33"
  type: choice
  question: |
    민간임대주택에 관한 특별법령상 공공주택사업자 또는 임차인대표회의가 임대주택분쟁조정위원회에 조정을 신청할 수 있는 사항이 아닌 것은?
  reference: 공동주택관리실무(객관식) - 민간임대주택법
  explanation: |
    공공임대주택의 분양전환승인은 임대주택분쟁조정위원회에 조정을 신청할 수 있는 사항이 아니다. 조정 신청 가능 사항: 관리비, 임대료의 증감, 민간임대주택의 공용부분·부대시설 및 복리시설의 유지·보수, 거래정지 처분을 받은 임대사업자의 민간임대주택 분양전환 등.
  options:
    - text: 관리비
    - text: 임대료의 증감
    - text: 공공임대주택의 분양전환승인
      correct: true
    - text: 민간임대주택의 공용부분·부대시설 및 복리시설의 유지·보수
    - text: 발행한 어음 및 수표를 기한까지 결제하지 못하여 어음교환소로부터 거래정지 처분을 받은 임대사업자의 민간임대주택에 대한 분양전환

- year: "2025"
  no: "34"
  type: choice
  question: |
    국민건강보험법령상 직장가입자가 될 수 있는 자는?
  reference: 공동주택관리실무(객관식) - 국민건강보험법
  explanation: |
    고용 기간이 1개월인 일용근로자는 직장가입자가 될 수 있다(국민건강보험법 제6조). 직장가입자 제외: 비상근 근로자, 근로자가 없는 사업장의 사업주, 소재지가 일정하지 아니한 사업장의 근로자, 1개월 동안의 소정근로시간이 60시간 미만인 단시간근로자(단, 3개월 이상 근로 예정인 경우 등 예외 있음).
  options:
    - text: 비상근 근로자
    - text: 근로자가 없는 사업장의 사업주
    - text: 소재지가 일정하지 아니한 사업장의 근로자
    - text: 고용 기간이 1개월인 일용근로자
      correct: true
    - text: 1개월 동안의 소정근로시간이 50시간인 단시간근로자

- year: "2025"
  no: "35"
  type: choice
  question: |
    산업재해보상보험법령상 용어에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택관리실무(객관식) - 산업재해보상보험법
  explanation: |
    취업과 관련하여 한 취업장소에서 다른 취업장소로의 이동은 "출퇴근"에 해당하지 않는다는 것은 옳지 않다. 산업재해보상보험법에서 출퇴근에는 취업장소에서 다른 취업장소로의 이동도 포함된다. ①사실상 혼인 관계에 있는 사람도 "유족"에 해당. ③치유: 부상 또는 질병이 치료의 효과를 더 이상 기대할 수 없고 그 증상이 고정된 상태. ④업무상 질병으로 인한 정신적 훼손은 중증요양상태에 해당. ⑤임금이나 평균임금 결정이 어려운 경우 고용노동부장관이 고시하는 금액으로 한다.
  options:
    - text: 사망한 사람의 배우자(사실상 혼인 관계에 있는 사람 포함)는 "유족"에 해당한다.
    - text: 취업과 관련하여 한 취업장소에서 다른 취업장소로의 이동은 "출퇴근"에 해당하지 않는다.
      correct: true
    - text: 부상이 치료의 효과를 더 이상 기대할 수 없고 그 증상이 고정된 상태에 이르게 된 것은 "치유"에 해당한다.
    - text: 업무상의 질병에 따른 정신적 훼손으로 노동능력이 감소된 상태로서 그 질병이 치유되지 아니한 상태는 "중증요양상태"에 해당한다.
    - text: 「근로기준법」에 따라 "임금" 또는 "평균임금"을 결정하기 어렵다고 인정되면 고용노동부장관이 정하여 고시하는 금액을 해당 "임금" 또는 "평균임금"으로 한다.

- year: "2025"
  no: "36"
  type: choice
  question: |
    고용보험법령상 취업촉진 수당의 종류에 해당하지 않는 것은?
  reference: 공동주택관리실무(객관식) - 고용보험법
  explanation: |
    구직급여는 취업촉진 수당에 해당하지 않는다. 구직급여는 실업급여의 종류 중 하나이다. 취업촉진 수당의 종류: 조기(早期)재취업 수당, 직업능력개발 수당, 광역 구직활동비, 이주비.
  options:
    - text: 구직급여
      correct: true
    - text: 조기(早期)재취업 수당
    - text: 직업능력개발 수당
    - text: 광역 구직활동비
    - text: 이주비

- year: "2025"
  no: "37"
  type: choice
  question: |
    건축물의 에너지절약설계기준상 건축부문의 의무사항에서 기밀 및 결로방지 등을 위한 조치에 관한 내용으로 옳지 않은 것은?
  reference: 공동주택관리실무(객관식) - 건축물에너지절약설계기준
  explanation: |
    단열부위가 만나는 모서리 부위에 알루미늄박 또는 플라스틱게 필름 등을 사용할 경우 그 이음부는 80mm 이상 중첩되게 시공하여야 한다는 것은 옳지 않다. 실제 기준은 이음부는 100mm 이상 중첩되게 시공하여야 한다. ②기밀 처리 방법(코킹, 가스켓 사용) ③방풍구조 출입문에서 회전문과 일반문 함께 설치 시 일반문은 이중문 설치 ④외기에 직접 면하는 1층 출입문은 방풍구조로, 너비 1.2미터 이하는 예외 ⑤거실의 창이 외기에 직접 면하는 경우 기밀성 창 설치.
  options:
    - text: 단열부위가 만나는 모서리 부위에 알루미늄박 또는 플라스틱게 필름 등을 사용할 경우 그 이음부는 80mm 이상 중첩되게 시공하여야 한다.
      correct: true
    - text: 건축물 외피 단열부위의 접합부, 틈 등은 밀폐될 수 있도록 코킹과 가스켓 등을 사용하여 기밀하게 처리하여야 한다.
    - text: 방풍구조를 설치하여야 하는 출입문에서 회전문과 일반문이 같이 설치되어진 경우, 일반문 부위는 방풍실 구조의 이중문을 설치하여야 한다.
    - text: 외기에 직접 면하고 1층 또는 지상으로 연결된 출입문은 방풍구조로 하여야 한다. 다만, 너비 1.2미터 이하의 출입문은 그러하지 않을 수 있다.
    - text: 건축물의 거실의 창이 외기에 직접 면하는 부위인 경우에는 기밀성 창을 설치하여야 한다.

- year: "2025"
  no: "38"
  type: choice
  question: |
    건축물의 설비기준 등에 관한 규칙상 비상용승강기의 승강장에 설치하는 배연설비의 구조에 관한 내용으로 옳은 것을 모두 고른 것은? (단, 공기유입방식을 급기가압방식 또는 급·배기방식으로 하는 경우는 제외함)

    ㄱ. 배연구 및 배연풍도는 난연재료로 하고, 화재가 발생한 경우 원활하게 배연시킬 수 있는 규모로서 외기 또는 평상시에 사용하지 아니하는 굴뚝에 연결할 것
    ㄴ. 배연구에 설치하는 수동개방장치 또는 자동개방장치(열감지기 또는 연기감지기에 의한 것을 말한다)는 손으로도 열고 닫을 수 있도록 할 것
    ㄷ. 배연구는 평상시에는 닫힌 상태를 유지하고, 연 경우에는 배연에 의한 기류로 인하여 닫히지 아니하도록 할 것
  reference: 공동주택관리실무(객관식) - 건축물설비기준규칙
  explanation: |
    ㄴ(옳음): 배연구의 수동·자동 개방장치는 손으로도 열고 닫을 수 있어야 한다. ㄷ(옳음): 배연구는 평상시 닫힌 상태 유지, 연 경우 기류로 닫히지 않도록. ㄱ(틀림): 배연구 및 배연풍도는 난연재료가 아닌 불연재료로 하여야 한다.
  options:
    - text: ㄱ
    - text: ㄴ
    - text: ㄱ, ㄴ
    - text: ㄱ, ㄷ
    - text: ㄴ, ㄷ
      correct: true

- year: "2025"
  no: "39"
  type: choice
  question: |
    승강기 안전관리법령상 승강기의 안전검사에 관한 내용으로 옳지 않은 것은?
  reference: 공동주택관리실무(객관식) - 승강기안전관리법
  explanation: |
    관리주체는 승강기에 대하여 국토교통부장관이 실시하는 안전검사를 받아야 한다는 것은 옳지 않다. 승강기 안전검사는 한국승강기안전공단이 실시한다(국토교통부장관이 아님). ①관리주체가 요청하는 경우 수시검사. ②제어반 또는 구동기 교체 시 수시검사. ③설치검사를 받은 날부터 15년이 지난 경우 정밀안전검사. ⑤정기검사는 설치검사 후 정기적으로 실시.
  options:
    - text: 관리주체가 요청하는 경우는 수시검사를 받아야 한다.
    - text: 승강기의 제어반(制御盤) 또는 구동기(驅動機)를 교체한 경우는 수시검사를 받아야 한다.
    - text: 설치검사를 받은 날부터 15년이 지난 경우는 정밀안전검사를 받아야 한다.
    - text: 관리주체는 승강기에 대하여 국토교통부장관이 실시하는 안전검사를 받아야 한다.
      correct: true
    - text: 정기검사는 설치검사 후 정기적으로 하는 검사이다.

- year: "2025"
  no: "40"
  type: choice
  question: |
    주택건설기준 등에 관한 규정상 난간에 관한 내용이다. ( )에 들어갈 내용을 옳게 나열한 것은?

    제18조(난간) ① <생략>
    ②난간의 각 부위의 치수는 다음 각호의 기준에 적합하여야 한다.
    1. 난간의 높이 : 바닥의 마감면으로부터 ( ㄱ ) 센티미터 이상. 다만, 건물 내부계단에 설치하는 난간, 계단중간에 설치하는 난간 기타 이와 유사한 것으로 위험이 적은 장소에 설치하는 난간의 경우에는 ( ㄴ ) 센티미터 이상으로 할 수 있다.
    2. 난간의 간살의 간격 : 안목치수 10 센티미터 이하
  reference: 공동주택관리실무(객관식) - 주택건설기준
  explanation: |
    난간의 높이 기준: 일반적으로 120cm 이상, 위험이 적은 장소(건물 내부계단 난간, 계단 중간 난간 등)에는 90cm 이상으로 할 수 있다.
  options:
    - text: ㄱ:100, ㄴ:90
    - text: ㄱ:120, ㄴ:60
    - text: ㄱ:120, ㄴ:90
      correct: true
    - text: ㄱ:150, ㄴ:60
    - text: ㄱ:150, ㄴ:80

- year: "2025"
  no: "41"
  type: choice
  question: |
    실내공기질 관리법 시행규칙상 신축 공동주택의 실내공기질 측정항목에 해당하는 것을 모두 고른 것은?

    ㄱ. 라돈    ㄴ. 에틸벤젠    ㄷ. 석면    ㄹ. 스티렌
  reference: 공동주택관리실무(객관식) - 실내공기질관리법
  explanation: |
    신축 공동주택의 실내공기질 측정항목: 포름알데히드, 벤젠, 톨루엔, 에틸벤젠(ㄴ), 자일렌, 스티렌(ㄹ), 라돈(ㄱ), 총휘발성유기화합물(TVOC), 폴리시클릭방향족탄화수소 등이다. 석면(ㄷ)은 신축 공동주택 측정항목이 아니다.
  options:
    - text: ㄱ
    - text: ㄴ, ㄷ
    - text: ㄷ, ㄹ
    - text: ㄱ, ㄴ, ㄷ
    - text: ㄱ, ㄴ, ㄹ
      correct: true

- year: "2025"
  no: "42"
  type: choice
  question: |
    관경이 동일한 배관을 직선으로 이음하는데 사용하는 배관의 부속품이 아닌 것은?
  reference: 공동주택관리실무(객관식) - 배관설비
  explanation: |
    부싱(bushing)은 크기가 서로 다른 배관을 이을 때 사용하는 이경(異徑) 이음용 부속품으로, 관경이 동일한 배관을 직선으로 이음하는데 사용하는 것이 아니다. 동일 관경 직선 이음 부속품: 유니언, 소켓, 플랜지, 니플.
  options:
    - text: 유니언
    - text: 소켓
    - text: 부싱
      correct: true
    - text: 플랜지
    - text: 니플

- year: "2025"
  no: "43"
  type: choice
  question: |
    급탕설비에 관한 설명으로 옳은 것은?
  reference: 공동주택관리실무(객관식) - 급탕설비
  explanation: |
    중앙식 급탕방식 중 간접가열식은 고층건물에서 직접가열식에 비해 지압의 보일러로 충분하여 고압용 보일러를 설치할 필요가 없다. 간접가열식은 증기나 고온수를 이용하여 열교환기로 온수를 가열하므로 저압 보일러로도 충분하다. ①개별식 급탕방식은 중앙식에 비해 배관길이가 짧아 열손실이 적다. ③팽창관에는 체크밸브를 설치하지 않는다. ④2개 이상의 엘보를 이용한 신축흡수는 루프형. ⑤신축이음의 종류: 슬리브형, 벨로즈형, 루프형, 스위블형 등.
  options:
    - text: 개별식 급탕방식은 중앙식 급탕방식에 비해 배관길이가 길어져 열손실이 크다.
    - text: 중앙식 급탕방식 중 간접가열식은 고층건물에서 직접가열식에 비해 지압의 보일러로 충분하여 고압용 보일러를 설치할 필요가 없다.
      correct: true
    - text: 팽창관은 배관 도중에 이상 압력을 차단하는 체크밸브를 설치해야 한다.
    - text: 2개 이상의 엘보를 이용하여 신축을 흡수하는 이음은 더블 벨로즈형이다.
    - text: 신축이음의 종류에는 슬리브형, 라인형, 컬링형 등이 있다.

- year: "2025"
  no: "44"
  type: choice
  question: |
    펌프에 관한 설명으로 옳은 것은?
  reference: 공동주택관리실무(객관식) - 배관설비
  explanation: |
    펌프의 성능 곡선은 가로축에 양수량, 세로축에 전양정, 효율, 축동력을 나타낸 것이다. ①펌프의 흡상높이는 수온이 올라갈수록 낮아진다(증기압이 높아져 공동현상 발생). ②회전수를 1.2배로 하면 양수량은 1.2배가 된다(상사법칙: 유량 ∝ 회전수). ③흡입양정을 크게 하면 공동현상 발생 가능성이 커진다. ⑤비속도가 클수록 대유량, 저양정 펌프.
  options:
    - text: 펌프의 흡상높이는 수온이 올라갈수록 높아진다.
    - text: 펌프의 회전수를 1.2배로 하면 양수량은 1.73배가 된다.
    - text: 펌프의 흡입양정을 작게 하면 공동현상(cavitation)의 발생 가능성은 커진다.
    - text: 펌프의 성능 곡선은 가로축에 양수량, 세로축에 전양정, 효율, 축동력을 나타낸 것이다.
      correct: true
    - text: 비속도는 펌프의 형식을 결정하는 척도로 사용되며, 펌프가 대유량, 지양정일수록 그 값은 작아진다.

- year: "2025"
  no: "45"
  type: choice
  question: |
    난방설비에 관한 설명으로 옳은 것은?
  reference: 공동주택관리실무(객관식) - 난방설비
  explanation: |
    중앙난방 방식의 온수난방에는 팽창탱크가 필요하다. 온수의 온도 상승에 따른 부피 팽창을 흡수하기 위한 팽창탱크가 필수적이다. ②증기난방은 온수난방에 비해 부하변동에 따른 실내 온도조절이 어렵다. ③온수난방에는 공기빼기 장치(에어벤트)를 사용한다. ④방열기의 상당방열면적은 방열기의 방열량을 표준방열량으로 나눈 값. ⑤직접환수방식이 역환수방식에 비해 배관설치 비용이 감소한다.
  options:
    - text: 중앙난방 방식의 온수난방에는 팽창탱크가 필요하다.
      correct: true
    - text: 증기난방은 온수난방에 비해 부하변동에 따른 실내 온도조절이 용이하다.
    - text: 온수난방에는 방열기 트랩을 사용하여 열효율을 증가시킨다.
    - text: 방열기의 상당방열면적은 표준방열량을 방열기의 방열량으로 나눈 값을 말한다.
    - text: 직접환수방식은 역환수방식에 비해 배관설치 비용이 증가한다.

- year: "2025"
  no: "46"
  type: choice
  question: |
    냉동설비에 관한 내용으로 옳지 않은 것은?
  reference: 공동주택관리실무(객관식) - 냉동설비
  explanation: |
    1중효용(단효용) 흡수식냉동기는 2중효용 흡수식냉동기에 비해 에너지효율이 좋다는 것은 옳지 않다. 2중효용 흡수식냉동기가 1중효용에 비해 에너지효율(COP)이 더 높다. ①히트펌프는 냉방용 및 난방용으로 사용 가능. ②흡수식냉동기는 압축식냉동기에 비해 소음이 작다. ④히트펌프는 난방운전 시가 냉방운전 시보다 COP가 높다. ⑤응축기와 팽창밸브는 압축식냉동기의 구성요소.
  options:
    - text: 히트펌프는 냉방용 및 난방용으로 사용할 수 있다.
    - text: 흡수식냉동기는 압축식냉동기에 비해 소음이 작다.
    - text: 1중효용(단효용) 흡수식냉동기는 2중효용 흡수식냉동기에 비해 에너지효율이 좋다.
      correct: true
    - text: 히트펌프는 난방운전 시가 냉방운전 시보다 성적계수(COP)가 높다.
    - text: 응축기와 팽창밸브는 압축식냉동기의 구성요소에 포함된다.

- year: "2025"
  no: "47"
  type: choice
  question: |
    소방시설 설치 및 관리에 관한 법률 시행령에서 정하고 있는 소방시설 중 경보설비가 아닌 것은?
  reference: 공동주택관리실무(객관식) - 소방시설법
  explanation: |
    무선통신보조설비는 경보설비가 아닌 소화활동설비에 해당한다. 경보설비의 종류: 단독경보형감지기, 비상경보설비(비상벨설비, 자동식사이렌설비), 시각경보기, 자동화재탐지설비, 비상방송설비, 자동화재속보설비, 통합감시시설, 누전경보기, 가스누설경보기.
  options:
    - text: 시각경보기
    - text: 비상경보설비
    - text: 비상방송설비
    - text: 자동화재탐지설비
    - text: 무선통신보조설비
      correct: true

- year: "2025"
  no: "48"
  type: choice
  question: |
    가로 20m, 세로 10m, 높이 6m인 기계실의 발열량이 20kW일 때 실내온도를 30℃로 유지하기 위한 환기횟수(회/h)는? (단, 외기온도 25℃, 공기의 비중 1.2 kg/m³, 공기의 비열 1.0 kJ/kg·K로 하고, 주어진 조건 외는 고려하지 않음)
  reference: 공동주택관리실무(객관식) - 건축환경
  explanation: |
    기계실 체적 = 20×10×6 = 1,200 m³
    발열량 Q = 20 kW = 72,000 kJ/h
    온도차 ΔT = 30 - 25 = 5℃
    필요 환기량 = Q / (ρ × Cp × ΔT) = 72,000 / (1.2 × 1.0 × 5) = 72,000 / 6 = 12,000 m³/h
    환기횟수 = 12,000 / 1,200 = 10회/h
  options:
    - text: "5"
    - text: "10"
      correct: true
    - text: "15"
    - text: "20"
    - text: "30"

- year: "2025"
  no: "49"
  type: short-answer
  question: |
    주택법 제2조(정의) 규정의 일부이다. ( )에 들어갈 용어를 쓰시오.

    "공구"란 하나의 ( ㄱ )에서 대통령령으로 정하는 기준에 따라 둘 이상으로 구분되는 일단의 구역으로, 착공신고 및 ( ㄴ )을(를) 별도로 수행할 수 있는 구역을 말한다.
  reference: 주택관리관계법규(주관식) - 주택법
  answer: "ㄱ: 주택단지, ㄴ: 사용검사"

- year: "2025"
  no: "50"
  type: short-answer
  question: |
    주택법 시행령 제86조(주택상환사채의 상환 등) 제1항 규정이다. ( )에 들어갈 아라비아 숫자를 쓰시오.

    주택상환사채의 상환기간은 ( ㄱ )년을 초과할 수 없다.
  reference: 주택관리관계법규(주관식) - 주택법 시행령
  answer: "ㄱ: 3"

- year: "2025"
  no: "51"
  type: short-answer
  question: |
    주택법 제75조(리모델링 지원센터의 설치·운영) 제2항 규정이다. ( )에 들어갈 용어를 쓰시오.

    리모델링 지원센터는 다음 각 호의 업무를 수행할 수 있다.
    1. ( ㄱ ) 설립을 위한 업무 지원
    2. 설계자 및 ( ㄴ ) 선정 등에 대한 지원
    3. ( ㄷ ) 수립에 관한 지원
    4. 그 밖에 지방자치단체의 조례로 정하는 사항
  reference: 주택관리관계법규(주관식) - 주택법
  answer: "ㄱ: 리모델링주택조합, ㄴ: 시공자, ㄷ: 권리변동계획"

- year: "2025"
  no: "52"
  type: short-answer
  question: |
    공동주택관리법 제7조(위탁관리) 제1항 규정의 일부이다. ( )에 들어갈 용어를 쓰시오.

    의무관리대상 공동주택의 입주자등이 공동주택을 위탁관리할 것을 정한 경우에는 입주자대표회의는 다음 각 호의 기준에 따라 ( ㄱ )을(를) 선정하여야 한다.
    1의2. 다음 각 목의 구분에 따른 사항에 대하여 전체 입주자등의 과반수의 동의를 얻을 것
    가. ( ㄴ )입찰: 입찰의 종류 및 방법, 낙찰방법, 참가자격 제한 등 입찰과 관련한 중요사항
    나. ( ㄷ )계약: 계약상대자 선정, 계약 조건 등 계약과 관련한 중요사항
    2. 그 밖에 입찰의 방법 등 대통령령으로 정하는 방식을 따를 것
  reference: 주택관리관계법규(주관식) - 공동주택관리법
  answer: "ㄱ: 주택관리업자, ㄴ: 경쟁, ㄷ: 수의"

- year: "2025"
  no: "53"
  type: short-answer
  question: |
    공동주택관리법 시행령 제21조의3(층간소음관리위원회 구성원의 교육) 제2항 규정이다. ( )에 들어갈 아라비아 숫자를 쓰시오.

    층간소음관리위원회의 구성원은 매년 ( ㄱ )시간의 층간소음예방등교육을 이수해야 한다.
  reference: 주택관리관계법규(주관식) - 공동주택관리법 시행령
  answer: "ㄱ: 4"

- year: "2025"
  no: "54"
  type: short-answer
  question: |
    공동주택관리법 시행령 제26조(관리비등의 사업계획 및 예산안 수립 등) 제1항 규정이다. ( )에 들어갈 아라비아 숫자와 용어를 쓰시오.

    의무관리대상 공동주택의 관리주체는 다음 회계연도에 관한 관리비등의 사업계획 및 예산안을 매 회계연도 개시 ( ㄱ )개월 전까지 ( ㄴ )에 제출하여 승인을 받아야 하며, 승인사항에 변경이 있는 때에는 변경승인을 받아야 한다.
  reference: 주택관리관계법규(주관식) - 공동주택관리법 시행령
  answer: "ㄱ: 1, ㄴ: 입주자대표회의"

- year: "2025"
  no: "55"
  type: short-answer
  question: |
    건축법 제51조(방화지구 안의 건축물) 규정의 일부이다. ( )에 들어갈 용어와 아라비아 숫자를 쓰시오.

    ① 「국토의 계획 및 이용에 관한 법률」 제37조제1항제3호에 따른 방화지구 안에서는 건축물의 주요구조부와 지붕·외벽을 ( ㄱ )구조로 하여야 한다. 다만, 대통령령으로 정하는 경우에는 그러하지 아니한다.
    ② 방화지구 안의 공작물로서 간판, 광고탑, 그 밖에 대통령령으로 정하는 공작물 중 건축물의 지붕 위에 설치하는 공작물이나 높이 ( ㄴ )미터 이상의 공작물은 주요부를 불연(不燃)재료로 하여야 한다.
  reference: 주택관리관계법규(주관식) - 건축법
  answer: "ㄱ: 내화, ㄴ: 3"

- year: "2025"
  no: "56"
  type: short-answer
  question: |
    건축법 시행령 제34조(직통계단의 설치) 제4항 규정이다. ( )에 들어갈 아라비아 숫자를 쓰시오.

    준초고층 건축물에는 피난층 또는 지상으로 통하는 직통계단과 직접 연결되는 피난안전구역을 해당 건축물 전체 층수의 ( ㄱ )분의 1에 해당하는 층으로부터 상하 ( ㄴ )개층 이내에 1개소 이상 설치하여야 한다. 다만, 국토교통부령으로 정하는 기준에 따라 피난층 또는 지상으로 통하는 직통계단을 설치하는 경우에는 그러하지 아니한다.
  reference: 주택관리관계법규(주관식) - 건축법 시행령
  answer: "ㄱ: 2, ㄴ: 5"

- year: "2025"
  no: "57"
  type: short-answer
  question: |
    건축법 시행령 제119조(면적 등의 산정방법) 제1항 규정의 일부이다. ( )에 들어갈 용어를 쓰시오.

    법 제84조에 따라 건축물의 면적·높이 및 층수 등은 다음 각 호의 방법에 따라 산정한다.
    6. ( ㄱ ) 높이: 지표면으로부터 건축물의 지붕틀 또는 이와 비슷한 수평재를 지지하는 벽·깔도리 또는 기둥의 상단까지의 높이로 한다.
  reference: 주택관리관계법규(주관식) - 건축법 시행령
  answer: "ㄱ: 처마"

- year: "2025"
  no: "58"
  type: short-answer
  question: |
    공공주택 특별법 제2조(정의) 규정의 일부이다. ( )에 들어갈 아라비아 숫자를 쓰시오.

    "공공주택지구"란 공공주택의 공급을 위하여 공공주택이 전체주택 중 100분의 ( ㄱ ) 이상이 되고, 제6조제1항에 따라 지정·고시하는 지구를 말한다.
  reference: 주택관리관계법규(주관식) - 공공주택 특별법
  answer: "ㄱ: 50"

- year: "2025"
  no: "59"
  type: short-answer
  question: |
    민간임대주택에 관한 특별법 제50조(준주택의 용도제한) 제1항 규정이다. ( )에 들어갈 용어를 쓰시오.

    민간임대주택으로 등록한 준주택은 ( ㄱ )이(가) 아닌 용도로 사용할 수 없다.
  reference: 주택관리관계법규(주관식) - 민간임대주택법
  answer: "ㄱ: 주거용"

- year: "2025"
  no: "60"
  type: short-answer
  question: |
    시설물의 안전 및 유지관리에 관한 특별법 제56조(비용의 부담) 규정이다. ( )에 들어갈 용어를 쓰시오.

    안전점검등과 성능평가에 드는 비용은 ( ㄱ )이(가) 부담한다. 다만, 하자담보책임기간 내에 ( ㄴ )이(가) 책임져야 할 사유로 정밀안전진단을 실시하여야 하는 경우 그에 드는 비용은 ( ㄴ )이(가) 부담한다.
  reference: 주택관리관계법규(주관식) - 시설물안전법
  answer: "ㄱ: 관리주체, ㄴ: 시공자"

- year: "2025"
  no: "61"
  type: short-answer
  question: |
    화재의 예방 및 안전관리에 관한 법률 제2조(정의) 규정의 일부이다. ( )에 들어갈 용어를 쓰시오.

    "( ㄱ )"이란 화재가 발생할 경우 사회·경제적으로 피해 규모가 클 것으로 예상되는 소방대상물에 대하여 화재위험요인을 조사하고 그 위험성을 평가하여 개선대책을 수립하는 것을 말한다.
  reference: 주택관리관계법규(주관식) - 화재예방법
  answer: "ㄱ: 화재예방안전진단"

- year: "2025"
  no: "62"
  type: short-answer
  question: |
    승강기 안전관리법 제31조(승강기의 자체점검) 제1항 규정의 일부이다. ( )에 들어갈 아라비아 숫자와 용어를 쓰시오.

    관리주체는 승강기의 안전에 관한 자체점검을 월 ( ㄱ )회 이상 하고, 그 결과를 대통령령으로 정하는 기간 이내에 제73조에 따른 ( ㄴ )에 입력하여야 한다.
  reference: 주택관리관계법규(주관식) - 승강기안전관리법
  answer: "ㄱ: 1, ㄴ: 승강기안전종합정보망"

- year: "2025"
  no: "63"
  type: short-answer
  question: |
    전기사업법 제2조(정의) 규정의 일부이다. ( )에 들어갈 용어를 쓰시오.

    12의2. "( ㄱ )"이란 전기자동차충전사업, 소규모전력중개사업, 재생에너지전기공급사업, 통합발전소사업, 재생에너지전기저장판매사업 및 송전제약발생지역전기공급사업을 말한다.
    15. "( ㄴ ) 공급"이란 전기사용자가 언제 어디서나 적정한 요금으로 전기를 사용할 수 있도록 전기를 공급하는 것을 말한다.
  reference: 주택관리관계법규(주관식) - 전기사업법
  answer: "ㄱ: 전기신사업, ㄴ: 보편적"

- year: "2025"
  no: "64"
  type: short-answer
  question: |
    도시 및 주거환경정비법 시행령 제40조(조합임원의 수) 규정이다. ( )에 들어갈 아라비아 숫자를 쓰시오.

    법 제41조제1항에 따라 조합에 두는 이사의 수는 ( ㄱ )명 이상으로 하고, 감사의 수는 1명 이상 3명 이하로 한다. 다만, 토지등소유자의 수가 ( ㄴ )인을 초과하는 경우에는 이사의 수를 5명 이상으로 한다.
  reference: 주택관리관계법규(주관식) - 도시및주거환경정비법 시행령
  answer: "ㄱ: 3, ㄴ: 100"

- year: "2025"
  no: "65"
  type: short-answer
  question: |
    공동주택관리법상 용어 정의에 관한 규정이다. ( )에 들어갈 용어를 쓰시오.

    "( ㄱ )"이란 분양을 목적으로 한 공동주택과 임대주택이 함께 있는 공동주택단지를 말한다.
  reference: 공동주택관리실무(주관식) - 공동주택관리법
  answer: "ㄱ: 혼합주택단지"

- year: "2025"
  no: "66"
  type: short-answer
  question: |
    공동주택관리법령상 선거관리위원회 구성원 수 등에 관한 규정의 일부이다. ( )에 들어갈 용어와 아라비아 숫자를 쓰시오.

    ○ 법 제15조 ① 입주자등은 동별 대표자나 입주자대표회의의 임원을 선출하거나 해임하기 위하여 선거관리위원회를 구성한다.
    ○ 시행령 제15조 ① 법 제15조제1항에 따른 선거관리위원회는 입주자등(서면으로 위임된 대리권이 없는 공동주택 ( ㄱ )의 배우자 및 직계존비속이 그 ( ㄱ )을(를) 대리하는 경우를 포함한다) 중에서 위원장을 포함하여 다음 각 호의 구분에 따른 위원으로 구성한다.
    1. 500세대 이상인 공동주택: ( ㄴ )명 이상 9명 이하
    2. 500세대 미만인 공동주택: ( ㄷ )명 이상 9명 이하
  reference: 공동주택관리실무(주관식) - 공동주택관리법 시행령
  answer: "ㄱ: 소유자, ㄴ: 5, ㄷ: 3"

- year: "2025"
  no: "67"
  type: short-answer
  question: |
    공동주택관리법 제19조(관리규약 등의 신고) 규정의 일부이다. ( )에 들어갈 아라비아 숫자를 쓰시오.

    의무관리대상 전환 공동주택의 관리인이 관리규약의 제정 신고를 하지 아니하는 경우에는 입주자등의 ( ㄱ )분의 1 이상이 연서하여 신고할 수 있다.
  reference: 공동주택관리실무(주관식) - 공동주택관리법
  answer: "ㄱ: 10"

- year: "2025"
  no: "68"
  type: short-answer
  question: |
    공동주택관리법령상 업무의 위탁에 관한 규정의 일부이다. ( )에 들어갈 용어를 쓰시오.

    시행령 제95조 ⑧ 시장·군수·구청장은 법 제89조제2항에 따라 소규모 공동주택의 안전관리 업무를 다음 각 호의 어느 하나에 해당하는 법인을 지정하여 위탁한다.
    1. 국토안전관리원
    2. ( ㄱ )
    3. 그 밖에 ( ㄴ )이 소규모 공동주택의 안전관리 업무를 수행할 수 있다고 인정하여 고시하는 법인
    ※ 법 제89조(권한의 위임·위탁)
  reference: 공동주택관리실무(주관식) - 공동주택관리법 시행령
  answer: "ㄱ: 주택관리사단체, ㄴ: 국토교통부장관"

- year: "2025"
  no: "69"
  type: short-answer
  question: |
    공동주택관리법령상 층간소음 실태조사에 관한 규정의 일부이다. ( )에 들어갈 용어를 쓰시오.

    ○ 법 제85조의2 ③ 국토교통부장관 또는 지방자치단체의 장은 층간소음에 관한 실태조사 업무를 대통령령으로 정하는 기관 또는 단체에 위탁하여 실시할 수 있다.
    ○ 시행령 제91조의2 ② 법 제85조의2제3항에서 "대통령령으로 정하는 기관 또는 단체"란 다음 각 호의 기관 또는 단체를 말한다.
    1. 법 제86조에 따른 공동주택관리 ( ㄱ )
  reference: 공동주택관리실무(주관식) - 공동주택관리법 시행령
  answer: "ㄱ: 지원기구"

- year: "2025"
  no: "70"
  type: short-answer
  question: |
    근로자퇴직급여 보장법상 퇴직급여제도의 설정에 관한 규정의 일부이다. ( )에 들어갈 아라비아 숫자를 쓰시오.

    제4조 ① 사용자는 퇴직하는 근로자에게 급여를 지급하기 위하여 퇴직급여제도 중 하나 이상의 제도를 설정하여야 한다. 다만, 계속근로기간이 ( ㄱ )년 미만인 근로자, 4주간을 평균하여 1주간의 소정근로시간이 ( ㄴ )시간 미만인 근로자에 대하여는 그러하지 아니한다.
  reference: 공동주택관리실무(주관식) - 근로자퇴직급여 보장법
  answer: "ㄱ: 1, ㄴ: 15"

- year: "2025"
  no: "71"
  type: short-answer
  question: |
    민간임대주택에 관한 특별법령상 민간임대주택의 임대사업자의 관리업무에 관한 규정의 일부이다. ( )에 들어갈 용어를 쓰시오.

    ○ 법 제51조 ② 임대사업자는 민간임대주택이 300세대 이상의 공동주택 등 대통령령으로 정하는 규모 이상에 해당하면 「공동주택관리법」에 따른 주택관리업자에게 관리를 위탁하거나 자체관리하여야 한다.
    ○ 법 제53조 ① 제51조제2항에 따른 민간임대주택의 임대사업자는 주요 시설을 교체하고 보수하는 데에 필요한 ( ㄱ )을(를) 적립하여야 한다.
    ○ 시행령 제43조 ① 법 제53조제1항에 따른 민간임대주택의 임대사업자는 해당 민간임대주택의 공용부분, 부대시설 및 복리시설(분양된 시설은 제외한다)에 대한 장기수선계획을 수립하여 「주택법」 제49조에 따른 사용검사 신청 시 함께 제출하여야 하며, 임대기간 중 해당 민간임대주택단지에 있는 ( ㄴ )에 장기수선계획을 갖춰 놓아야 한다.
  reference: 공동주택관리실무(주관식) - 민간임대주택법
  answer: "ㄱ: 특별수선충당금, ㄴ: 관리사무소"

- year: "2025"
  no: "72"
  type: short-answer
  question: |
    남녀고용평등과 일·가정 양립 지원에 관한 법률상 난임치료휴가에 관한 규정의 일부이다. ( )에 들어갈 아라비아 숫자를 쓰시오.

    제18조의3 ① 사업주는 근로자가 인공수정 또는 체외수정 등 난임치료를 받기 위하여 휴가를 청구하는 경우에 연간 ( ㄱ )일 이내의 휴가를 주어야 하며, 이 경우 최초 ( ㄴ )일은 유급으로 한다. 다만, 근로자가 청구한 시기에 휴가를 주는 것이 정상적인 사업 운영에 중대한 지장을 초래하는 경우에는 근로자와 협의하여 그 시기를 변경할 수 있다.
  reference: 공동주택관리실무(주관식) - 남녀고용평등법
  answer: "ㄱ: 6, ㄴ: 2"

- year: "2025"
  no: "73"
  type: short-answer
  question: |
    주택건설기준 등에 관한 규정상 급·배수시설에 관한 내용이다. ( )에 들어갈 용어와 아라비아 숫자를 쓰시오.

    제43조(급·배수시설) ① 1.~3. <생략>
    ② 주택의 화장실에 설치하는 급수·배수용 배관은 다음 각 호의 기준에 적합해야 한다.
    1. 급수용 배관에는 ( ㄱ )밸브 등 수압을 조절하는 장치를 설치하여 각 세대별 수압이 일정하게 유지되도록 할 것
    2. 배수용 배관은 층상배관공법 또는 층하배관공법으로 설치할 수 있으며, 층하배관공법으로 설치하는 경우에는 일반용 경질(단단한 재질) 염화비닐관을 설치하는 경우보다 같은 측정조건에서 ( ㄴ )데시벨 이상 소음 차단성능이 있는 저소음형 배관을 사용할 것
  reference: 공동주택관리실무(주관식) - 주택건설기준
  answer: "ㄱ: 감압, ㄴ: 5"

- year: "2025"
  no: "74"
  type: short-answer
  question: |
    주차장법 시행규칙상 노외주차장의 구조·설비기준에 관한 내용이다. ( )에 들어갈 아라비아 숫자를 쓰시오.

    노외주차장 내부 공간의 일산화탄소 농도는 주차장을 이용하는 차량이 가장 빈번한 시각의 앞뒤 8시간의 평균치가 ( ㄱ )피피엠 이하(「실내공기질 관리법」 제3조제1항제19호에 따른 실내주차장은 ( ㄴ )피피엠 이하)로 유지되어야 한다.
  reference: 공동주택관리실무(주관식) - 주차장법 시행규칙
  answer: "ㄱ: 50, ㄴ: 25"

- year: "2025"
  no: "75"
  type: short-answer
  question: |
    건축물의 설비기준 등에 관한 규칙상 피뢰설비에 관한 내용이다. ( )에 공통으로 들어갈 아라비아 숫자를 쓰시오.

    제20조(피뢰설비) 영 제87조제2항에 따라 낙뢰의 우려가 있는 건축물, 높이 ( ㄱ )미터 이상의 건축물 또는 영 제118조제1항에 따른 공작물로서 높이 ( ㄱ )미터 이상의 공작물(건축물에 영 제118조제1항에 따른 공작물을 설치하여 그 전체 높이가 ( ㄱ )미터 이상인 것을 포함한다)에는 다음 각 호의 기준에 적합하게 피뢰설비를 설치해야 한다.
    1. ~ 9. <생략>
  reference: 공동주택관리실무(주관식) - 건축물의 설비기준 등에 관한 규칙
  answer: "ㄱ: 20"

- year: "2025"
  no: "76"
  type: short-answer
  question: |
    신에너지 및 재생에너지 개발·이용·보급 촉진법상 용어의 정의에 관한 내용이다. ( )에 들어갈 용어를 쓰시오.

    제2조(정의) 이 법에서 사용하는 용어의 뜻은 다음과 같다.
    1. <생략>
    2. "재생에너지"란 햇빛·물·지열(地熱)·강수(降水)·생물유기체 등을 포함하는 재생 가능한 에너지를 변환시켜 이용하는 에너지로서 다음 각 목의 어느 하나에 해당하는 것을 말한다.
    가. ( ㄱ )에너지
    나. ( ㄴ )
    다. 수력
    라. 해양에너지
    마. 지열에너지
    바. 생물자원을 변환시켜 이용하는 ( ㄷ )에너지로서 대통령령으로 정하는 기준 및 범위에 해당하는 에너지
    사. 폐기물에너지(비재생폐기물로부터 생산된 것은 제외한다)로서 대통령령으로 정하는 기준 및 범위에 해당하는 에너지
    아. 그 밖에 석유·석탄·원자력 또는 천연가스가 아닌 에너지로서 대통령령으로 정하는 에너지
  reference: 공동주택관리실무(주관식) - 신에너지 및 재생에너지법
  answer: "ㄱ: 태양, ㄴ: 풍력, ㄷ: 바이오"

- year: "2025"
  no: "77"
  type: short-answer
  question: |
    먹는물 수질기준 및 검사 등에 관한 규칙상 먹는물의 수질기준에 관한 내용이다. ( )에 들어갈 아라비아 숫자를 쓰시오.

    2. 건강상 유해영향 무기물질에 관한 기준
    가. 납은 ( ㄱ )mg/L를 넘지 아니할 것
    나. 불소는 1.5mg/L(샘물·먹는샘물 및 염지하수·먹는염지하수의 경우에는 2.0mg/L)를 넘지 아니할 것
    다. ~ 하. <생략>
  reference: 공동주택관리실무(주관식) - 먹는물 수질기준 규칙
  answer: "ㄱ: 0.01"

- year: "2025"
  no: "78"
  type: short-answer
  question: |
    도시가스사업법 시행규칙상 가스사용시설의 시설·기술·검사기준에 관한 내용이다. ( )에 들어갈 용어와 아라비아 숫자를 쓰시오.

    1. 배관 및 배관설비
    가. 시설기준
    자) 배관은 안전을 확보하기 위하여 배관임을 명확하게 알아볼 수 있도록 다음 기준에 따라 도색 및 표시를 할 것
    ② 지상배관은 부식방지도장 후 표면색상을 황색으로 도색하고, 지하매설 배관은 최고사용압력이 ( ㄱ )인 배관은 황색으로, 중압 이상인 배관은 붉은색으로 할 것. 다만, 지상배관의 경우 건축물의 내·외벽에 노출된 것으로서 바닥(2층 이상의 건물의 경우에는 각 층의 바닥을 말한다)에서 ( ㄴ )m의 높이에 폭 3cm의 황색띠를 2중으로 표시한 경우에는 표면색상을 황색으로 하지 아니할 수 있다.
  reference: 공동주택관리실무(주관식) - 도시가스사업법 시행규칙
  answer: "ㄱ: 저압, ㄴ: 1"

- year: "2025"
  no: "79"
  type: short-answer
  question: |
    화재의 예방 및 안전관리에 관한 법률 시행령상 특급 소방안전관리대상물에 관한 내용이다. ( )에 들어갈 아라비아 숫자를 쓰시오.

    1. 특급 소방안전관리대상물
    가. 특급 소방안전관리대상물의 범위
    「소방시설 설치 및 관리에 관한 법률 시행령」, 별표 2의 특정소방대상물 중 다음의 어느 하나에 해당하는 것
    1) ( ㄱ )층 이상(지하층은 제외한다)이거나 지상으로부터 높이가 ( ㄴ )미터 이상인 아파트
    2) ~ 3) <생략>
  reference: 공동주택관리실무(주관식) - 화재예방법 시행령
  answer: "ㄱ: 50, ㄴ: 200"

- year: "2025"
  no: "80"
  type: short-answer
  question: |
    피난기구의 화재안전기술기준(NFTC 301)상 승강식 피난기 및 하향식 피난구용 내립식사다리에 관한 내용이다. ( )에 들어갈 아라비아 숫자를 쓰시오.

    대피실의 면적은 ( ㄱ )m²(2세대 이상일 경우에는 3m²) 이상으로 하고, 「건축법 시행령」 제46조제4항 각 호의 규정에 적합하여야 하며 하강구(개구부) 규격은 직경 60cm 이상일 것. 다만, 외기와 개방된 장소에는 그렇지 않다.
  reference: 공동주택관리실무(주관식) - 피난기구 화재안전기술기준
  answer: "ㄱ: 2"
`;/*! js-yaml 4.1.1 https://github.com/nodeca/js-yaml @license MIT */function zx(a){return typeof a>"u"||a===null}function fy(a){return typeof a=="object"&&a!==null}function xy(a){return Array.isArray(a)?a:zx(a)?[]:[a]}function sy(a,r){var f,o,s,y;if(r)for(y=Object.keys(r),f=0,o=y.length;f<o;f+=1)s=y[f],a[s]=r[s];return a}function py(a,r){var f="",o;for(o=0;o<r;o+=1)f+=a;return f}function yy(a){return a===0&&Number.NEGATIVE_INFINITY===1/a}var hy=zx,my=fy,dy=xy,vy=py,gy=yy,Sy=sy,Kn={isNothing:hy,isObject:my,toArray:dy,repeat:vy,isNegativeZero:gy,extend:Sy};function Nx(a,r){var f="",o=a.reason||"(unknown reason)";return a.mark?(a.mark.name&&(f+='in "'+a.mark.name+'" '),f+="("+(a.mark.line+1)+":"+(a.mark.column+1)+")",!r&&a.mark.snippet&&(f+=`

`+a.mark.snippet),o+" "+f):o}function Ll(a,r){Error.call(this),this.name="YAMLException",this.reason=a,this.mark=r,this.message=Nx(this,!1),Error.captureStackTrace?Error.captureStackTrace(this,this.constructor):this.stack=new Error().stack||""}Ll.prototype=Object.create(Error.prototype);Ll.prototype.constructor=Ll;Ll.prototype.toString=function(r){return this.name+": "+Nx(this,r)};var ae=Ll;function wu(a,r,f,o,s){var y="",p="",d=Math.floor(s/2)-1;return o-r>d&&(y=" ... ",r=o-d+y.length),f-o>d&&(p=" ...",f=o+d-p.length),{str:y+a.slice(r,f).replace(/\t/g,"→")+p,pos:o-r+y.length}}function Yu(a,r){return Kn.repeat(" ",r-a.length)+a}function qy(a,r){if(r=Object.create(r||null),!a.buffer)return null;r.maxLength||(r.maxLength=79),typeof r.indent!="number"&&(r.indent=1),typeof r.linesBefore!="number"&&(r.linesBefore=3),typeof r.linesAfter!="number"&&(r.linesAfter=2);for(var f=/\r?\n|\r|\0/g,o=[0],s=[],y,p=-1;y=f.exec(a.buffer);)s.push(y.index),o.push(y.index+y[0].length),a.position<=y.index&&p<0&&(p=o.length-2);p<0&&(p=o.length-1);var d="",S,v,j=Math.min(a.line+r.linesAfter,s.length).toString().length,O=r.maxLength-(r.indent+j+3);for(S=1;S<=r.linesBefore&&!(p-S<0);S++)v=wu(a.buffer,o[p-S],s[p-S],a.position-(o[p]-o[p-S]),O),d=Kn.repeat(" ",r.indent)+Yu((a.line-S+1).toString(),j)+" | "+v.str+`
`+d;for(v=wu(a.buffer,o[p],s[p],a.position,O),d+=Kn.repeat(" ",r.indent)+Yu((a.line+1).toString(),j)+" | "+v.str+`
`,d+=Kn.repeat("-",r.indent+j+3+v.pos)+`^
`,S=1;S<=r.linesAfter&&!(p+S>=s.length);S++)v=wu(a.buffer,o[p+S],s[p+S],a.position-(o[p]-o[p+S]),O),d+=Kn.repeat(" ",r.indent)+Yu((a.line+S+1).toString(),j)+" | "+v.str+`
`;return d.replace(/\n$/,"")}var by=qy,Ay=["kind","multi","resolve","construct","instanceOf","predicate","represent","representName","defaultStyle","styleAliases"],_y=["scalar","sequence","mapping"];function Ey(a){var r={};return a!==null&&Object.keys(a).forEach(function(f){a[f].forEach(function(o){r[String(o)]=f})}),r}function Ty(a,r){if(r=r||{},Object.keys(r).forEach(function(f){if(Ay.indexOf(f)===-1)throw new ae('Unknown option "'+f+'" is met in definition of "'+a+'" YAML type.')}),this.options=r,this.tag=a,this.kind=r.kind||null,this.resolve=r.resolve||function(){return!0},this.construct=r.construct||function(f){return f},this.instanceOf=r.instanceOf||null,this.predicate=r.predicate||null,this.represent=r.represent||null,this.representName=r.representName||null,this.defaultStyle=r.defaultStyle||null,this.multi=r.multi||!1,this.styleAliases=Ey(r.styleAliases||null),_y.indexOf(this.kind)===-1)throw new ae('Unknown kind "'+this.kind+'" is specified for "'+a+'" YAML type.')}var In=Ty;function px(a,r){var f=[];return a[r].forEach(function(o){var s=f.length;f.forEach(function(y,p){y.tag===o.tag&&y.kind===o.kind&&y.multi===o.multi&&(s=p)}),f[s]=o}),f}function Oy(){var a={scalar:{},sequence:{},mapping:{},fallback:{},multi:{scalar:[],sequence:[],mapping:[],fallback:[]}},r,f;function o(s){s.multi?(a.multi[s.kind].push(s),a.multi.fallback.push(s)):a[s.kind][s.tag]=a.fallback[s.tag]=s}for(r=0,f=arguments.length;r<f;r+=1)arguments[r].forEach(o);return a}function Gu(a){return this.extend(a)}Gu.prototype.extend=function(r){var f=[],o=[];if(r instanceof In)o.push(r);else if(Array.isArray(r))o=o.concat(r);else if(r&&(Array.isArray(r.implicit)||Array.isArray(r.explicit)))r.implicit&&(f=f.concat(r.implicit)),r.explicit&&(o=o.concat(r.explicit));else throw new ae("Schema.extend argument should be a Type, [ Type ], or a schema definition ({ implicit: [...], explicit: [...] })");f.forEach(function(y){if(!(y instanceof In))throw new ae("Specified list of YAML types (or a single Type object) contains a non-Type object.");if(y.loadKind&&y.loadKind!=="scalar")throw new ae("There is a non-scalar type in the implicit list of a schema. Implicit resolving of such types is not supported.");if(y.multi)throw new ae("There is a multi type in the implicit list of a schema. Multi tags can only be listed as explicit.")}),o.forEach(function(y){if(!(y instanceof In))throw new ae("Specified list of YAML types (or a single Type object) contains a non-Type object.")});var s=Object.create(Gu.prototype);return s.implicit=(this.implicit||[]).concat(f),s.explicit=(this.explicit||[]).concat(o),s.compiledImplicit=px(s,"implicit"),s.compiledExplicit=px(s,"explicit"),s.compiledTypeMap=Oy(s.compiledImplicit,s.compiledExplicit),s};var Mx=Gu,Dx=new In("tag:yaml.org,2002:str",{kind:"scalar",construct:function(a){return a!==null?a:""}}),Rx=new In("tag:yaml.org,2002:seq",{kind:"sequence",construct:function(a){return a!==null?a:[]}}),jx=new In("tag:yaml.org,2002:map",{kind:"mapping",construct:function(a){return a!==null?a:{}}}),Ux=new Mx({explicit:[Dx,Rx,jx]});function Cy(a){if(a===null)return!0;var r=a.length;return r===1&&a==="~"||r===4&&(a==="null"||a==="Null"||a==="NULL")}function zy(){return null}function Ny(a){return a===null}var Hx=new In("tag:yaml.org,2002:null",{kind:"scalar",resolve:Cy,construct:zy,predicate:Ny,represent:{canonical:function(){return"~"},lowercase:function(){return"null"},uppercase:function(){return"NULL"},camelcase:function(){return"Null"},empty:function(){return""}},defaultStyle:"lowercase"});function My(a){if(a===null)return!1;var r=a.length;return r===4&&(a==="true"||a==="True"||a==="TRUE")||r===5&&(a==="false"||a==="False"||a==="FALSE")}function Dy(a){return a==="true"||a==="True"||a==="TRUE"}function Ry(a){return Object.prototype.toString.call(a)==="[object Boolean]"}var Bx=new In("tag:yaml.org,2002:bool",{kind:"scalar",resolve:My,construct:Dy,predicate:Ry,represent:{lowercase:function(a){return a?"true":"false"},uppercase:function(a){return a?"TRUE":"FALSE"},camelcase:function(a){return a?"True":"False"}},defaultStyle:"lowercase"});function jy(a){return 48<=a&&a<=57||65<=a&&a<=70||97<=a&&a<=102}function Uy(a){return 48<=a&&a<=55}function Hy(a){return 48<=a&&a<=57}function By(a){if(a===null)return!1;var r=a.length,f=0,o=!1,s;if(!r)return!1;if(s=a[f],(s==="-"||s==="+")&&(s=a[++f]),s==="0"){if(f+1===r)return!0;if(s=a[++f],s==="b"){for(f++;f<r;f++)if(s=a[f],s!=="_"){if(s!=="0"&&s!=="1")return!1;o=!0}return o&&s!=="_"}if(s==="x"){for(f++;f<r;f++)if(s=a[f],s!=="_"){if(!jy(a.charCodeAt(f)))return!1;o=!0}return o&&s!=="_"}if(s==="o"){for(f++;f<r;f++)if(s=a[f],s!=="_"){if(!Uy(a.charCodeAt(f)))return!1;o=!0}return o&&s!=="_"}}if(s==="_")return!1;for(;f<r;f++)if(s=a[f],s!=="_"){if(!Hy(a.charCodeAt(f)))return!1;o=!0}return!(!o||s==="_")}function wy(a){var r=a,f=1,o;if(r.indexOf("_")!==-1&&(r=r.replace(/_/g,"")),o=r[0],(o==="-"||o==="+")&&(o==="-"&&(f=-1),r=r.slice(1),o=r[0]),r==="0")return 0;if(o==="0"){if(r[1]==="b")return f*parseInt(r.slice(2),2);if(r[1]==="x")return f*parseInt(r.slice(2),16);if(r[1]==="o")return f*parseInt(r.slice(2),8)}return f*parseInt(r,10)}function Yy(a){return Object.prototype.toString.call(a)==="[object Number]"&&a%1===0&&!Kn.isNegativeZero(a)}var wx=new In("tag:yaml.org,2002:int",{kind:"scalar",resolve:By,construct:wy,predicate:Yy,represent:{binary:function(a){return a>=0?"0b"+a.toString(2):"-0b"+a.toString(2).slice(1)},octal:function(a){return a>=0?"0o"+a.toString(8):"-0o"+a.toString(8).slice(1)},decimal:function(a){return a.toString(10)},hexadecimal:function(a){return a>=0?"0x"+a.toString(16).toUpperCase():"-0x"+a.toString(16).toUpperCase().slice(1)}},defaultStyle:"decimal",styleAliases:{binary:[2,"bin"],octal:[8,"oct"],decimal:[10,"dec"],hexadecimal:[16,"hex"]}}),Ly=new RegExp("^(?:[-+]?(?:[0-9][0-9_]*)(?:\\.[0-9_]*)?(?:[eE][-+]?[0-9]+)?|\\.[0-9_]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");function Xy(a){return!(a===null||!Ly.test(a)||a[a.length-1]==="_")}function Gy(a){var r,f;return r=a.replace(/_/g,"").toLowerCase(),f=r[0]==="-"?-1:1,"+-".indexOf(r[0])>=0&&(r=r.slice(1)),r===".inf"?f===1?Number.POSITIVE_INFINITY:Number.NEGATIVE_INFINITY:r===".nan"?NaN:f*parseFloat(r,10)}var Ky=/^[-+]?[0-9]+e/;function Qy(a,r){var f;if(isNaN(a))switch(r){case"lowercase":return".nan";case"uppercase":return".NAN";case"camelcase":return".NaN"}else if(Number.POSITIVE_INFINITY===a)switch(r){case"lowercase":return".inf";case"uppercase":return".INF";case"camelcase":return".Inf"}else if(Number.NEGATIVE_INFINITY===a)switch(r){case"lowercase":return"-.inf";case"uppercase":return"-.INF";case"camelcase":return"-.Inf"}else if(Kn.isNegativeZero(a))return"-0.0";return f=a.toString(10),Ky.test(f)?f.replace("e",".e"):f}function Zy(a){return Object.prototype.toString.call(a)==="[object Number]"&&(a%1!==0||Kn.isNegativeZero(a))}var Yx=new In("tag:yaml.org,2002:float",{kind:"scalar",resolve:Xy,construct:Gy,predicate:Zy,represent:Qy,defaultStyle:"lowercase"}),Lx=Ux.extend({implicit:[Hx,Bx,wx,Yx]}),Xx=Lx,Gx=new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"),Kx=new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$");function Vy(a){return a===null?!1:Gx.exec(a)!==null||Kx.exec(a)!==null}function Jy(a){var r,f,o,s,y,p,d,S=0,v=null,j,O,T;if(r=Gx.exec(a),r===null&&(r=Kx.exec(a)),r===null)throw new Error("Date resolve error");if(f=+r[1],o=+r[2]-1,s=+r[3],!r[4])return new Date(Date.UTC(f,o,s));if(y=+r[4],p=+r[5],d=+r[6],r[7]){for(S=r[7].slice(0,3);S.length<3;)S+="0";S=+S}return r[9]&&(j=+r[10],O=+(r[11]||0),v=(j*60+O)*6e4,r[9]==="-"&&(v=-v)),T=new Date(Date.UTC(f,o,s,y,p,d,S)),v&&T.setTime(T.getTime()-v),T}function Fy(a){return a.toISOString()}var Qx=new In("tag:yaml.org,2002:timestamp",{kind:"scalar",resolve:Vy,construct:Jy,instanceOf:Date,represent:Fy});function ky(a){return a==="<<"||a===null}var Zx=new In("tag:yaml.org,2002:merge",{kind:"scalar",resolve:ky}),Fu=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=
\r`;function Wy(a){if(a===null)return!1;var r,f,o=0,s=a.length,y=Fu;for(f=0;f<s;f++)if(r=y.indexOf(a.charAt(f)),!(r>64)){if(r<0)return!1;o+=6}return o%8===0}function $y(a){var r,f,o=a.replace(/[\r\n=]/g,""),s=o.length,y=Fu,p=0,d=[];for(r=0;r<s;r++)r%4===0&&r&&(d.push(p>>16&255),d.push(p>>8&255),d.push(p&255)),p=p<<6|y.indexOf(o.charAt(r));return f=s%4*6,f===0?(d.push(p>>16&255),d.push(p>>8&255),d.push(p&255)):f===18?(d.push(p>>10&255),d.push(p>>2&255)):f===12&&d.push(p>>4&255),new Uint8Array(d)}function Iy(a){var r="",f=0,o,s,y=a.length,p=Fu;for(o=0;o<y;o++)o%3===0&&o&&(r+=p[f>>18&63],r+=p[f>>12&63],r+=p[f>>6&63],r+=p[f&63]),f=(f<<8)+a[o];return s=y%3,s===0?(r+=p[f>>18&63],r+=p[f>>12&63],r+=p[f>>6&63],r+=p[f&63]):s===2?(r+=p[f>>10&63],r+=p[f>>4&63],r+=p[f<<2&63],r+=p[64]):s===1&&(r+=p[f>>2&63],r+=p[f<<4&63],r+=p[64],r+=p[64]),r}function Py(a){return Object.prototype.toString.call(a)==="[object Uint8Array]"}var Vx=new In("tag:yaml.org,2002:binary",{kind:"scalar",resolve:Wy,construct:$y,predicate:Py,represent:Iy}),nh=Object.prototype.hasOwnProperty,eh=Object.prototype.toString;function th(a){if(a===null)return!0;var r=[],f,o,s,y,p,d=a;for(f=0,o=d.length;f<o;f+=1){if(s=d[f],p=!1,eh.call(s)!=="[object Object]")return!1;for(y in s)if(nh.call(s,y))if(!p)p=!0;else return!1;if(!p)return!1;if(r.indexOf(y)===-1)r.push(y);else return!1}return!0}function lh(a){return a!==null?a:[]}var Jx=new In("tag:yaml.org,2002:omap",{kind:"sequence",resolve:th,construct:lh}),ah=Object.prototype.toString;function ih(a){if(a===null)return!0;var r,f,o,s,y,p=a;for(y=new Array(p.length),r=0,f=p.length;r<f;r+=1){if(o=p[r],ah.call(o)!=="[object Object]"||(s=Object.keys(o),s.length!==1))return!1;y[r]=[s[0],o[s[0]]]}return!0}function ch(a){if(a===null)return[];var r,f,o,s,y,p=a;for(y=new Array(p.length),r=0,f=p.length;r<f;r+=1)o=p[r],s=Object.keys(o),y[r]=[s[0],o[s[0]]];return y}var Fx=new In("tag:yaml.org,2002:pairs",{kind:"sequence",resolve:ih,construct:ch}),uh=Object.prototype.hasOwnProperty;function rh(a){if(a===null)return!0;var r,f=a;for(r in f)if(uh.call(f,r)&&f[r]!==null)return!1;return!0}function oh(a){return a!==null?a:{}}var kx=new In("tag:yaml.org,2002:set",{kind:"mapping",resolve:rh,construct:oh}),ku=Xx.extend({implicit:[Qx,Zx],explicit:[Vx,Jx,Fx,kx]}),jt=Object.prototype.hasOwnProperty,ri=1,Wx=2,$x=3,oi=4,Lu=1,fh=2,yx=3,xh=/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/,sh=/[\x85\u2028\u2029]/,ph=/[,\[\]\{\}]/,Ix=/^(?:!|!!|![a-z\-]+!)$/i,Px=/^(?:!|[^,\[\]\{\}])(?:%[0-9a-f]{2}|[0-9a-z\-#;\/\?:@&=\+\$,_\.!~\*'\(\)\[\]])*$/i;function hx(a){return Object.prototype.toString.call(a)}function Ge(a){return a===10||a===13}function n0(a){return a===9||a===32}function se(a){return a===9||a===32||a===10||a===13}function X0(a){return a===44||a===91||a===93||a===123||a===125}function yh(a){var r;return 48<=a&&a<=57?a-48:(r=a|32,97<=r&&r<=102?r-97+10:-1)}function hh(a){return a===120?2:a===117?4:a===85?8:0}function mh(a){return 48<=a&&a<=57?a-48:-1}function mx(a){return a===48?"\0":a===97?"\x07":a===98?"\b":a===116||a===9?"	":a===110?`
`:a===118?"\v":a===102?"\f":a===114?"\r":a===101?"\x1B":a===32?" ":a===34?'"':a===47?"/":a===92?"\\":a===78?"":a===95?" ":a===76?"\u2028":a===80?"\u2029":""}function dh(a){return a<=65535?String.fromCharCode(a):String.fromCharCode((a-65536>>10)+55296,(a-65536&1023)+56320)}function ns(a,r,f){r==="__proto__"?Object.defineProperty(a,r,{configurable:!0,enumerable:!0,writable:!0,value:f}):a[r]=f}var es=new Array(256),ts=new Array(256);for(var Y0=0;Y0<256;Y0++)es[Y0]=mx(Y0)?1:0,ts[Y0]=mx(Y0);function vh(a,r){this.input=a,this.filename=r.filename||null,this.schema=r.schema||ku,this.onWarning=r.onWarning||null,this.legacy=r.legacy||!1,this.json=r.json||!1,this.listener=r.listener||null,this.implicitTypes=this.schema.compiledImplicit,this.typeMap=this.schema.compiledTypeMap,this.length=a.length,this.position=0,this.line=0,this.lineStart=0,this.lineIndent=0,this.firstTabInLine=-1,this.documents=[]}function ls(a,r){var f={name:a.filename,buffer:a.input.slice(0,-1),position:a.position,line:a.line,column:a.position-a.lineStart};return f.snippet=by(f),new ae(r,f)}function Z(a,r){throw ls(a,r)}function fi(a,r){a.onWarning&&a.onWarning.call(null,ls(a,r))}var dx={YAML:function(r,f,o){var s,y,p;r.version!==null&&Z(r,"duplication of %YAML directive"),o.length!==1&&Z(r,"YAML directive accepts exactly one argument"),s=/^([0-9]+)\.([0-9]+)$/.exec(o[0]),s===null&&Z(r,"ill-formed argument of the YAML directive"),y=parseInt(s[1],10),p=parseInt(s[2],10),y!==1&&Z(r,"unacceptable YAML version of the document"),r.version=o[0],r.checkLineBreaks=p<2,p!==1&&p!==2&&fi(r,"unsupported YAML version of the document")},TAG:function(r,f,o){var s,y;o.length!==2&&Z(r,"TAG directive accepts exactly two arguments"),s=o[0],y=o[1],Ix.test(s)||Z(r,"ill-formed tag handle (first argument) of the TAG directive"),jt.call(r.tagMap,s)&&Z(r,'there is a previously declared suffix for "'+s+'" tag handle'),Px.test(y)||Z(r,"ill-formed tag prefix (second argument) of the TAG directive");try{y=decodeURIComponent(y)}catch{Z(r,"tag prefix is malformed: "+y)}r.tagMap[s]=y}};function Rt(a,r,f,o){var s,y,p,d;if(r<f){if(d=a.input.slice(r,f),o)for(s=0,y=d.length;s<y;s+=1)p=d.charCodeAt(s),p===9||32<=p&&p<=1114111||Z(a,"expected valid JSON character");else xh.test(d)&&Z(a,"the stream contains non-printable characters");a.result+=d}}function vx(a,r,f,o){var s,y,p,d;for(Kn.isObject(f)||Z(a,"cannot merge mappings; the provided source object is unacceptable"),s=Object.keys(f),p=0,d=s.length;p<d;p+=1)y=s[p],jt.call(r,y)||(ns(r,y,f[y]),o[y]=!0)}function G0(a,r,f,o,s,y,p,d,S){var v,j;if(Array.isArray(s))for(s=Array.prototype.slice.call(s),v=0,j=s.length;v<j;v+=1)Array.isArray(s[v])&&Z(a,"nested arrays are not supported inside keys"),typeof s=="object"&&hx(s[v])==="[object Object]"&&(s[v]="[object Object]");if(typeof s=="object"&&hx(s)==="[object Object]"&&(s="[object Object]"),s=String(s),r===null&&(r={}),o==="tag:yaml.org,2002:merge")if(Array.isArray(y))for(v=0,j=y.length;v<j;v+=1)vx(a,r,y[v],f);else vx(a,r,y,f);else!a.json&&!jt.call(f,s)&&jt.call(r,s)&&(a.line=p||a.line,a.lineStart=d||a.lineStart,a.position=S||a.position,Z(a,"duplicated mapping key")),ns(r,s,y),delete f[s];return r}function Wu(a){var r;r=a.input.charCodeAt(a.position),r===10?a.position++:r===13?(a.position++,a.input.charCodeAt(a.position)===10&&a.position++):Z(a,"a line break is expected"),a.line+=1,a.lineStart=a.position,a.firstTabInLine=-1}function Xn(a,r,f){for(var o=0,s=a.input.charCodeAt(a.position);s!==0;){for(;n0(s);)s===9&&a.firstTabInLine===-1&&(a.firstTabInLine=a.position),s=a.input.charCodeAt(++a.position);if(r&&s===35)do s=a.input.charCodeAt(++a.position);while(s!==10&&s!==13&&s!==0);if(Ge(s))for(Wu(a),s=a.input.charCodeAt(a.position),o++,a.lineIndent=0;s===32;)a.lineIndent++,s=a.input.charCodeAt(++a.position);else break}return f!==-1&&o!==0&&a.lineIndent<f&&fi(a,"deficient indentation"),o}function pi(a){var r=a.position,f;return f=a.input.charCodeAt(r),!!((f===45||f===46)&&f===a.input.charCodeAt(r+1)&&f===a.input.charCodeAt(r+2)&&(r+=3,f=a.input.charCodeAt(r),f===0||se(f)))}function $u(a,r){r===1?a.result+=" ":r>1&&(a.result+=Kn.repeat(`
`,r-1))}function gh(a,r,f){var o,s,y,p,d,S,v,j,O=a.kind,T=a.result,U;if(U=a.input.charCodeAt(a.position),se(U)||X0(U)||U===35||U===38||U===42||U===33||U===124||U===62||U===39||U===34||U===37||U===64||U===96||(U===63||U===45)&&(s=a.input.charCodeAt(a.position+1),se(s)||f&&X0(s)))return!1;for(a.kind="scalar",a.result="",y=p=a.position,d=!1;U!==0;){if(U===58){if(s=a.input.charCodeAt(a.position+1),se(s)||f&&X0(s))break}else if(U===35){if(o=a.input.charCodeAt(a.position-1),se(o))break}else{if(a.position===a.lineStart&&pi(a)||f&&X0(U))break;if(Ge(U))if(S=a.line,v=a.lineStart,j=a.lineIndent,Xn(a,!1,-1),a.lineIndent>=r){d=!0,U=a.input.charCodeAt(a.position);continue}else{a.position=p,a.line=S,a.lineStart=v,a.lineIndent=j;break}}d&&(Rt(a,y,p,!1),$u(a,a.line-S),y=p=a.position,d=!1),n0(U)||(p=a.position+1),U=a.input.charCodeAt(++a.position)}return Rt(a,y,p,!1),a.result?!0:(a.kind=O,a.result=T,!1)}function Sh(a,r){var f,o,s;if(f=a.input.charCodeAt(a.position),f!==39)return!1;for(a.kind="scalar",a.result="",a.position++,o=s=a.position;(f=a.input.charCodeAt(a.position))!==0;)if(f===39)if(Rt(a,o,a.position,!0),f=a.input.charCodeAt(++a.position),f===39)o=a.position,a.position++,s=a.position;else return!0;else Ge(f)?(Rt(a,o,s,!0),$u(a,Xn(a,!1,r)),o=s=a.position):a.position===a.lineStart&&pi(a)?Z(a,"unexpected end of the document within a single quoted scalar"):(a.position++,s=a.position);Z(a,"unexpected end of the stream within a single quoted scalar")}function qh(a,r){var f,o,s,y,p,d;if(d=a.input.charCodeAt(a.position),d!==34)return!1;for(a.kind="scalar",a.result="",a.position++,f=o=a.position;(d=a.input.charCodeAt(a.position))!==0;){if(d===34)return Rt(a,f,a.position,!0),a.position++,!0;if(d===92){if(Rt(a,f,a.position,!0),d=a.input.charCodeAt(++a.position),Ge(d))Xn(a,!1,r);else if(d<256&&es[d])a.result+=ts[d],a.position++;else if((p=hh(d))>0){for(s=p,y=0;s>0;s--)d=a.input.charCodeAt(++a.position),(p=yh(d))>=0?y=(y<<4)+p:Z(a,"expected hexadecimal character");a.result+=dh(y),a.position++}else Z(a,"unknown escape sequence");f=o=a.position}else Ge(d)?(Rt(a,f,o,!0),$u(a,Xn(a,!1,r)),f=o=a.position):a.position===a.lineStart&&pi(a)?Z(a,"unexpected end of the document within a double quoted scalar"):(a.position++,o=a.position)}Z(a,"unexpected end of the stream within a double quoted scalar")}function bh(a,r){var f=!0,o,s,y,p=a.tag,d,S=a.anchor,v,j,O,T,U,X=Object.create(null),Q,$,sn,Y;if(Y=a.input.charCodeAt(a.position),Y===91)j=93,U=!1,d=[];else if(Y===123)j=125,U=!0,d={};else return!1;for(a.anchor!==null&&(a.anchorMap[a.anchor]=d),Y=a.input.charCodeAt(++a.position);Y!==0;){if(Xn(a,!0,r),Y=a.input.charCodeAt(a.position),Y===j)return a.position++,a.tag=p,a.anchor=S,a.kind=U?"mapping":"sequence",a.result=d,!0;f?Y===44&&Z(a,"expected the node content, but found ','"):Z(a,"missed comma between flow collection entries"),$=Q=sn=null,O=T=!1,Y===63&&(v=a.input.charCodeAt(a.position+1),se(v)&&(O=T=!0,a.position++,Xn(a,!0,r))),o=a.line,s=a.lineStart,y=a.position,K0(a,r,ri,!1,!0),$=a.tag,Q=a.result,Xn(a,!0,r),Y=a.input.charCodeAt(a.position),(T||a.line===o)&&Y===58&&(O=!0,Y=a.input.charCodeAt(++a.position),Xn(a,!0,r),K0(a,r,ri,!1,!0),sn=a.result),U?G0(a,d,X,$,Q,sn,o,s,y):O?d.push(G0(a,null,X,$,Q,sn,o,s,y)):d.push(Q),Xn(a,!0,r),Y=a.input.charCodeAt(a.position),Y===44?(f=!0,Y=a.input.charCodeAt(++a.position)):f=!1}Z(a,"unexpected end of the stream within a flow collection")}function Ah(a,r){var f,o,s=Lu,y=!1,p=!1,d=r,S=0,v=!1,j,O;if(O=a.input.charCodeAt(a.position),O===124)o=!1;else if(O===62)o=!0;else return!1;for(a.kind="scalar",a.result="";O!==0;)if(O=a.input.charCodeAt(++a.position),O===43||O===45)Lu===s?s=O===43?yx:fh:Z(a,"repeat of a chomping mode identifier");else if((j=mh(O))>=0)j===0?Z(a,"bad explicit indentation width of a block scalar; it cannot be less than one"):p?Z(a,"repeat of an indentation width identifier"):(d=r+j-1,p=!0);else break;if(n0(O)){do O=a.input.charCodeAt(++a.position);while(n0(O));if(O===35)do O=a.input.charCodeAt(++a.position);while(!Ge(O)&&O!==0)}for(;O!==0;){for(Wu(a),a.lineIndent=0,O=a.input.charCodeAt(a.position);(!p||a.lineIndent<d)&&O===32;)a.lineIndent++,O=a.input.charCodeAt(++a.position);if(!p&&a.lineIndent>d&&(d=a.lineIndent),Ge(O)){S++;continue}if(a.lineIndent<d){s===yx?a.result+=Kn.repeat(`
`,y?1+S:S):s===Lu&&y&&(a.result+=`
`);break}for(o?n0(O)?(v=!0,a.result+=Kn.repeat(`
`,y?1+S:S)):v?(v=!1,a.result+=Kn.repeat(`
`,S+1)):S===0?y&&(a.result+=" "):a.result+=Kn.repeat(`
`,S):a.result+=Kn.repeat(`
`,y?1+S:S),y=!0,p=!0,S=0,f=a.position;!Ge(O)&&O!==0;)O=a.input.charCodeAt(++a.position);Rt(a,f,a.position,!1)}return!0}function gx(a,r){var f,o=a.tag,s=a.anchor,y=[],p,d=!1,S;if(a.firstTabInLine!==-1)return!1;for(a.anchor!==null&&(a.anchorMap[a.anchor]=y),S=a.input.charCodeAt(a.position);S!==0&&(a.firstTabInLine!==-1&&(a.position=a.firstTabInLine,Z(a,"tab characters must not be used in indentation")),!(S!==45||(p=a.input.charCodeAt(a.position+1),!se(p))));){if(d=!0,a.position++,Xn(a,!0,-1)&&a.lineIndent<=r){y.push(null),S=a.input.charCodeAt(a.position);continue}if(f=a.line,K0(a,r,$x,!1,!0),y.push(a.result),Xn(a,!0,-1),S=a.input.charCodeAt(a.position),(a.line===f||a.lineIndent>r)&&S!==0)Z(a,"bad indentation of a sequence entry");else if(a.lineIndent<r)break}return d?(a.tag=o,a.anchor=s,a.kind="sequence",a.result=y,!0):!1}function _h(a,r,f){var o,s,y,p,d,S,v=a.tag,j=a.anchor,O={},T=Object.create(null),U=null,X=null,Q=null,$=!1,sn=!1,Y;if(a.firstTabInLine!==-1)return!1;for(a.anchor!==null&&(a.anchorMap[a.anchor]=O),Y=a.input.charCodeAt(a.position);Y!==0;){if(!$&&a.firstTabInLine!==-1&&(a.position=a.firstTabInLine,Z(a,"tab characters must not be used in indentation")),o=a.input.charCodeAt(a.position+1),y=a.line,(Y===63||Y===58)&&se(o))Y===63?($&&(G0(a,O,T,U,X,null,p,d,S),U=X=Q=null),sn=!0,$=!0,s=!0):$?($=!1,s=!0):Z(a,"incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line"),a.position+=1,Y=o;else{if(p=a.line,d=a.lineStart,S=a.position,!K0(a,f,Wx,!1,!0))break;if(a.line===y){for(Y=a.input.charCodeAt(a.position);n0(Y);)Y=a.input.charCodeAt(++a.position);if(Y===58)Y=a.input.charCodeAt(++a.position),se(Y)||Z(a,"a whitespace character is expected after the key-value separator within a block mapping"),$&&(G0(a,O,T,U,X,null,p,d,S),U=X=Q=null),sn=!0,$=!1,s=!1,U=a.tag,X=a.result;else if(sn)Z(a,"can not read an implicit mapping pair; a colon is missed");else return a.tag=v,a.anchor=j,!0}else if(sn)Z(a,"can not read a block mapping entry; a multiline key may not be an implicit key");else return a.tag=v,a.anchor=j,!0}if((a.line===y||a.lineIndent>r)&&($&&(p=a.line,d=a.lineStart,S=a.position),K0(a,r,oi,!0,s)&&($?X=a.result:Q=a.result),$||(G0(a,O,T,U,X,Q,p,d,S),U=X=Q=null),Xn(a,!0,-1),Y=a.input.charCodeAt(a.position)),(a.line===y||a.lineIndent>r)&&Y!==0)Z(a,"bad indentation of a mapping entry");else if(a.lineIndent<r)break}return $&&G0(a,O,T,U,X,null,p,d,S),sn&&(a.tag=v,a.anchor=j,a.kind="mapping",a.result=O),sn}function Eh(a){var r,f=!1,o=!1,s,y,p;if(p=a.input.charCodeAt(a.position),p!==33)return!1;if(a.tag!==null&&Z(a,"duplication of a tag property"),p=a.input.charCodeAt(++a.position),p===60?(f=!0,p=a.input.charCodeAt(++a.position)):p===33?(o=!0,s="!!",p=a.input.charCodeAt(++a.position)):s="!",r=a.position,f){do p=a.input.charCodeAt(++a.position);while(p!==0&&p!==62);a.position<a.length?(y=a.input.slice(r,a.position),p=a.input.charCodeAt(++a.position)):Z(a,"unexpected end of the stream within a verbatim tag")}else{for(;p!==0&&!se(p);)p===33&&(o?Z(a,"tag suffix cannot contain exclamation marks"):(s=a.input.slice(r-1,a.position+1),Ix.test(s)||Z(a,"named tag handle cannot contain such characters"),o=!0,r=a.position+1)),p=a.input.charCodeAt(++a.position);y=a.input.slice(r,a.position),ph.test(y)&&Z(a,"tag suffix cannot contain flow indicator characters")}y&&!Px.test(y)&&Z(a,"tag name cannot contain such characters: "+y);try{y=decodeURIComponent(y)}catch{Z(a,"tag name is malformed: "+y)}return f?a.tag=y:jt.call(a.tagMap,s)?a.tag=a.tagMap[s]+y:s==="!"?a.tag="!"+y:s==="!!"?a.tag="tag:yaml.org,2002:"+y:Z(a,'undeclared tag handle "'+s+'"'),!0}function Th(a){var r,f;if(f=a.input.charCodeAt(a.position),f!==38)return!1;for(a.anchor!==null&&Z(a,"duplication of an anchor property"),f=a.input.charCodeAt(++a.position),r=a.position;f!==0&&!se(f)&&!X0(f);)f=a.input.charCodeAt(++a.position);return a.position===r&&Z(a,"name of an anchor node must contain at least one character"),a.anchor=a.input.slice(r,a.position),!0}function Oh(a){var r,f,o;if(o=a.input.charCodeAt(a.position),o!==42)return!1;for(o=a.input.charCodeAt(++a.position),r=a.position;o!==0&&!se(o)&&!X0(o);)o=a.input.charCodeAt(++a.position);return a.position===r&&Z(a,"name of an alias node must contain at least one character"),f=a.input.slice(r,a.position),jt.call(a.anchorMap,f)||Z(a,'unidentified alias "'+f+'"'),a.result=a.anchorMap[f],Xn(a,!0,-1),!0}function K0(a,r,f,o,s){var y,p,d,S=1,v=!1,j=!1,O,T,U,X,Q,$;if(a.listener!==null&&a.listener("open",a),a.tag=null,a.anchor=null,a.kind=null,a.result=null,y=p=d=oi===f||$x===f,o&&Xn(a,!0,-1)&&(v=!0,a.lineIndent>r?S=1:a.lineIndent===r?S=0:a.lineIndent<r&&(S=-1)),S===1)for(;Eh(a)||Th(a);)Xn(a,!0,-1)?(v=!0,d=y,a.lineIndent>r?S=1:a.lineIndent===r?S=0:a.lineIndent<r&&(S=-1)):d=!1;if(d&&(d=v||s),(S===1||oi===f)&&(ri===f||Wx===f?Q=r:Q=r+1,$=a.position-a.lineStart,S===1?d&&(gx(a,$)||_h(a,$,Q))||bh(a,Q)?j=!0:(p&&Ah(a,Q)||Sh(a,Q)||qh(a,Q)?j=!0:Oh(a)?(j=!0,(a.tag!==null||a.anchor!==null)&&Z(a,"alias node should not have any properties")):gh(a,Q,ri===f)&&(j=!0,a.tag===null&&(a.tag="?")),a.anchor!==null&&(a.anchorMap[a.anchor]=a.result)):S===0&&(j=d&&gx(a,$))),a.tag===null)a.anchor!==null&&(a.anchorMap[a.anchor]=a.result);else if(a.tag==="?"){for(a.result!==null&&a.kind!=="scalar"&&Z(a,'unacceptable node kind for !<?> tag; it should be "scalar", not "'+a.kind+'"'),O=0,T=a.implicitTypes.length;O<T;O+=1)if(X=a.implicitTypes[O],X.resolve(a.result)){a.result=X.construct(a.result),a.tag=X.tag,a.anchor!==null&&(a.anchorMap[a.anchor]=a.result);break}}else if(a.tag!=="!"){if(jt.call(a.typeMap[a.kind||"fallback"],a.tag))X=a.typeMap[a.kind||"fallback"][a.tag];else for(X=null,U=a.typeMap.multi[a.kind||"fallback"],O=0,T=U.length;O<T;O+=1)if(a.tag.slice(0,U[O].tag.length)===U[O].tag){X=U[O];break}X||Z(a,"unknown tag !<"+a.tag+">"),a.result!==null&&X.kind!==a.kind&&Z(a,"unacceptable node kind for !<"+a.tag+'> tag; it should be "'+X.kind+'", not "'+a.kind+'"'),X.resolve(a.result,a.tag)?(a.result=X.construct(a.result,a.tag),a.anchor!==null&&(a.anchorMap[a.anchor]=a.result)):Z(a,"cannot resolve a node with !<"+a.tag+"> explicit tag")}return a.listener!==null&&a.listener("close",a),a.tag!==null||a.anchor!==null||j}function Ch(a){var r=a.position,f,o,s,y=!1,p;for(a.version=null,a.checkLineBreaks=a.legacy,a.tagMap=Object.create(null),a.anchorMap=Object.create(null);(p=a.input.charCodeAt(a.position))!==0&&(Xn(a,!0,-1),p=a.input.charCodeAt(a.position),!(a.lineIndent>0||p!==37));){for(y=!0,p=a.input.charCodeAt(++a.position),f=a.position;p!==0&&!se(p);)p=a.input.charCodeAt(++a.position);for(o=a.input.slice(f,a.position),s=[],o.length<1&&Z(a,"directive name must not be less than one character in length");p!==0;){for(;n0(p);)p=a.input.charCodeAt(++a.position);if(p===35){do p=a.input.charCodeAt(++a.position);while(p!==0&&!Ge(p));break}if(Ge(p))break;for(f=a.position;p!==0&&!se(p);)p=a.input.charCodeAt(++a.position);s.push(a.input.slice(f,a.position))}p!==0&&Wu(a),jt.call(dx,o)?dx[o](a,o,s):fi(a,'unknown document directive "'+o+'"')}if(Xn(a,!0,-1),a.lineIndent===0&&a.input.charCodeAt(a.position)===45&&a.input.charCodeAt(a.position+1)===45&&a.input.charCodeAt(a.position+2)===45?(a.position+=3,Xn(a,!0,-1)):y&&Z(a,"directives end mark is expected"),K0(a,a.lineIndent-1,oi,!1,!0),Xn(a,!0,-1),a.checkLineBreaks&&sh.test(a.input.slice(r,a.position))&&fi(a,"non-ASCII line breaks are interpreted as content"),a.documents.push(a.result),a.position===a.lineStart&&pi(a)){a.input.charCodeAt(a.position)===46&&(a.position+=3,Xn(a,!0,-1));return}if(a.position<a.length-1)Z(a,"end of the stream or a document separator is expected");else return}function as(a,r){a=String(a),r=r||{},a.length!==0&&(a.charCodeAt(a.length-1)!==10&&a.charCodeAt(a.length-1)!==13&&(a+=`
`),a.charCodeAt(0)===65279&&(a=a.slice(1)));var f=new vh(a,r),o=a.indexOf("\0");for(o!==-1&&(f.position=o,Z(f,"null byte is not allowed in input")),f.input+="\0";f.input.charCodeAt(f.position)===32;)f.lineIndent+=1,f.position+=1;for(;f.position<f.length-1;)Ch(f);return f.documents}function zh(a,r,f){r!==null&&typeof r=="object"&&typeof f>"u"&&(f=r,r=null);var o=as(a,f);if(typeof r!="function")return o;for(var s=0,y=o.length;s<y;s+=1)r(o[s])}function Nh(a,r){var f=as(a,r);if(f.length!==0){if(f.length===1)return f[0];throw new ae("expected a single document in the stream, but found more")}}var Mh=zh,Dh=Nh,is={loadAll:Mh,load:Dh},cs=Object.prototype.toString,us=Object.prototype.hasOwnProperty,Iu=65279,Rh=9,Xl=10,jh=13,Uh=32,Hh=33,Bh=34,Ku=35,wh=37,Yh=38,Lh=39,Xh=42,rs=44,Gh=45,xi=58,Kh=61,Qh=62,Zh=63,Vh=64,os=91,fs=93,Jh=96,xs=123,Fh=124,ss=125,ee={};ee[0]="\\0";ee[7]="\\a";ee[8]="\\b";ee[9]="\\t";ee[10]="\\n";ee[11]="\\v";ee[12]="\\f";ee[13]="\\r";ee[27]="\\e";ee[34]='\\"';ee[92]="\\\\";ee[133]="\\N";ee[160]="\\_";ee[8232]="\\L";ee[8233]="\\P";var kh=["y","Y","yes","Yes","YES","on","On","ON","n","N","no","No","NO","off","Off","OFF"],Wh=/^[-+]?[0-9_]+(?::[0-9_]+)+(?:\.[0-9_]*)?$/;function $h(a,r){var f,o,s,y,p,d,S;if(r===null)return{};for(f={},o=Object.keys(r),s=0,y=o.length;s<y;s+=1)p=o[s],d=String(r[p]),p.slice(0,2)==="!!"&&(p="tag:yaml.org,2002:"+p.slice(2)),S=a.compiledTypeMap.fallback[p],S&&us.call(S.styleAliases,d)&&(d=S.styleAliases[d]),f[p]=d;return f}function Ih(a){var r,f,o;if(r=a.toString(16).toUpperCase(),a<=255)f="x",o=2;else if(a<=65535)f="u",o=4;else if(a<=4294967295)f="U",o=8;else throw new ae("code point within a string may not be greater than 0xFFFFFFFF");return"\\"+f+Kn.repeat("0",o-r.length)+r}var Ph=1,Gl=2;function n5(a){this.schema=a.schema||ku,this.indent=Math.max(1,a.indent||2),this.noArrayIndent=a.noArrayIndent||!1,this.skipInvalid=a.skipInvalid||!1,this.flowLevel=Kn.isNothing(a.flowLevel)?-1:a.flowLevel,this.styleMap=$h(this.schema,a.styles||null),this.sortKeys=a.sortKeys||!1,this.lineWidth=a.lineWidth||80,this.noRefs=a.noRefs||!1,this.noCompatMode=a.noCompatMode||!1,this.condenseFlow=a.condenseFlow||!1,this.quotingType=a.quotingType==='"'?Gl:Ph,this.forceQuotes=a.forceQuotes||!1,this.replacer=typeof a.replacer=="function"?a.replacer:null,this.implicitTypes=this.schema.compiledImplicit,this.explicitTypes=this.schema.compiledExplicit,this.tag=null,this.result="",this.duplicates=[],this.usedDuplicates=null}function Sx(a,r){for(var f=Kn.repeat(" ",r),o=0,s=-1,y="",p,d=a.length;o<d;)s=a.indexOf(`
`,o),s===-1?(p=a.slice(o),o=d):(p=a.slice(o,s+1),o=s+1),p.length&&p!==`
`&&(y+=f),y+=p;return y}function Qu(a,r){return`
`+Kn.repeat(" ",a.indent*r)}function e5(a,r){var f,o,s;for(f=0,o=a.implicitTypes.length;f<o;f+=1)if(s=a.implicitTypes[f],s.resolve(r))return!0;return!1}function si(a){return a===Uh||a===Rh}function Kl(a){return 32<=a&&a<=126||161<=a&&a<=55295&&a!==8232&&a!==8233||57344<=a&&a<=65533&&a!==Iu||65536<=a&&a<=1114111}function qx(a){return Kl(a)&&a!==Iu&&a!==jh&&a!==Xl}function bx(a,r,f){var o=qx(a),s=o&&!si(a);return(f?o:o&&a!==rs&&a!==os&&a!==fs&&a!==xs&&a!==ss)&&a!==Ku&&!(r===xi&&!s)||qx(r)&&!si(r)&&a===Ku||r===xi&&s}function t5(a){return Kl(a)&&a!==Iu&&!si(a)&&a!==Gh&&a!==Zh&&a!==xi&&a!==rs&&a!==os&&a!==fs&&a!==xs&&a!==ss&&a!==Ku&&a!==Yh&&a!==Xh&&a!==Hh&&a!==Fh&&a!==Kh&&a!==Qh&&a!==Lh&&a!==Bh&&a!==wh&&a!==Vh&&a!==Jh}function l5(a){return!si(a)&&a!==xi}function Yl(a,r){var f=a.charCodeAt(r),o;return f>=55296&&f<=56319&&r+1<a.length&&(o=a.charCodeAt(r+1),o>=56320&&o<=57343)?(f-55296)*1024+o-56320+65536:f}function ps(a){var r=/^\n* /;return r.test(a)}var ys=1,Zu=2,hs=3,ms=4,L0=5;function a5(a,r,f,o,s,y,p,d){var S,v=0,j=null,O=!1,T=!1,U=o!==-1,X=-1,Q=t5(Yl(a,0))&&l5(Yl(a,a.length-1));if(r||p)for(S=0;S<a.length;v>=65536?S+=2:S++){if(v=Yl(a,S),!Kl(v))return L0;Q=Q&&bx(v,j,d),j=v}else{for(S=0;S<a.length;v>=65536?S+=2:S++){if(v=Yl(a,S),v===Xl)O=!0,U&&(T=T||S-X-1>o&&a[X+1]!==" ",X=S);else if(!Kl(v))return L0;Q=Q&&bx(v,j,d),j=v}T=T||U&&S-X-1>o&&a[X+1]!==" "}return!O&&!T?Q&&!p&&!s(a)?ys:y===Gl?L0:Zu:f>9&&ps(a)?L0:p?y===Gl?L0:Zu:T?ms:hs}function i5(a,r,f,o,s){a.dump=(function(){if(r.length===0)return a.quotingType===Gl?'""':"''";if(!a.noCompatMode&&(kh.indexOf(r)!==-1||Wh.test(r)))return a.quotingType===Gl?'"'+r+'"':"'"+r+"'";var y=a.indent*Math.max(1,f),p=a.lineWidth===-1?-1:Math.max(Math.min(a.lineWidth,40),a.lineWidth-y),d=o||a.flowLevel>-1&&f>=a.flowLevel;function S(v){return e5(a,v)}switch(a5(r,d,a.indent,p,S,a.quotingType,a.forceQuotes&&!o,s)){case ys:return r;case Zu:return"'"+r.replace(/'/g,"''")+"'";case hs:return"|"+Ax(r,a.indent)+_x(Sx(r,y));case ms:return">"+Ax(r,a.indent)+_x(Sx(c5(r,p),y));case L0:return'"'+u5(r)+'"';default:throw new ae("impossible error: invalid scalar style")}})()}function Ax(a,r){var f=ps(a)?String(r):"",o=a[a.length-1]===`
`,s=o&&(a[a.length-2]===`
`||a===`
`),y=s?"+":o?"":"-";return f+y+`
`}function _x(a){return a[a.length-1]===`
`?a.slice(0,-1):a}function c5(a,r){for(var f=/(\n+)([^\n]*)/g,o=(function(){var v=a.indexOf(`
`);return v=v!==-1?v:a.length,f.lastIndex=v,Ex(a.slice(0,v),r)})(),s=a[0]===`
`||a[0]===" ",y,p;p=f.exec(a);){var d=p[1],S=p[2];y=S[0]===" ",o+=d+(!s&&!y&&S!==""?`
`:"")+Ex(S,r),s=y}return o}function Ex(a,r){if(a===""||a[0]===" ")return a;for(var f=/ [^ ]/g,o,s=0,y,p=0,d=0,S="";o=f.exec(a);)d=o.index,d-s>r&&(y=p>s?p:d,S+=`
`+a.slice(s,y),s=y+1),p=d;return S+=`
`,a.length-s>r&&p>s?S+=a.slice(s,p)+`
`+a.slice(p+1):S+=a.slice(s),S.slice(1)}function u5(a){for(var r="",f=0,o,s=0;s<a.length;f>=65536?s+=2:s++)f=Yl(a,s),o=ee[f],!o&&Kl(f)?(r+=a[s],f>=65536&&(r+=a[s+1])):r+=o||Ih(f);return r}function r5(a,r,f){var o="",s=a.tag,y,p,d;for(y=0,p=f.length;y<p;y+=1)d=f[y],a.replacer&&(d=a.replacer.call(f,String(y),d)),(ut(a,r,d,!1,!1)||typeof d>"u"&&ut(a,r,null,!1,!1))&&(o!==""&&(o+=","+(a.condenseFlow?"":" ")),o+=a.dump);a.tag=s,a.dump="["+o+"]"}function Tx(a,r,f,o){var s="",y=a.tag,p,d,S;for(p=0,d=f.length;p<d;p+=1)S=f[p],a.replacer&&(S=a.replacer.call(f,String(p),S)),(ut(a,r+1,S,!0,!0,!1,!0)||typeof S>"u"&&ut(a,r+1,null,!0,!0,!1,!0))&&((!o||s!=="")&&(s+=Qu(a,r)),a.dump&&Xl===a.dump.charCodeAt(0)?s+="-":s+="- ",s+=a.dump);a.tag=y,a.dump=s||"[]"}function o5(a,r,f){var o="",s=a.tag,y=Object.keys(f),p,d,S,v,j;for(p=0,d=y.length;p<d;p+=1)j="",o!==""&&(j+=", "),a.condenseFlow&&(j+='"'),S=y[p],v=f[S],a.replacer&&(v=a.replacer.call(f,S,v)),ut(a,r,S,!1,!1)&&(a.dump.length>1024&&(j+="? "),j+=a.dump+(a.condenseFlow?'"':"")+":"+(a.condenseFlow?"":" "),ut(a,r,v,!1,!1)&&(j+=a.dump,o+=j));a.tag=s,a.dump="{"+o+"}"}function f5(a,r,f,o){var s="",y=a.tag,p=Object.keys(f),d,S,v,j,O,T;if(a.sortKeys===!0)p.sort();else if(typeof a.sortKeys=="function")p.sort(a.sortKeys);else if(a.sortKeys)throw new ae("sortKeys must be a boolean or a function");for(d=0,S=p.length;d<S;d+=1)T="",(!o||s!=="")&&(T+=Qu(a,r)),v=p[d],j=f[v],a.replacer&&(j=a.replacer.call(f,v,j)),ut(a,r+1,v,!0,!0,!0)&&(O=a.tag!==null&&a.tag!=="?"||a.dump&&a.dump.length>1024,O&&(a.dump&&Xl===a.dump.charCodeAt(0)?T+="?":T+="? "),T+=a.dump,O&&(T+=Qu(a,r)),ut(a,r+1,j,!0,O)&&(a.dump&&Xl===a.dump.charCodeAt(0)?T+=":":T+=": ",T+=a.dump,s+=T));a.tag=y,a.dump=s||"{}"}function Ox(a,r,f){var o,s,y,p,d,S;for(s=f?a.explicitTypes:a.implicitTypes,y=0,p=s.length;y<p;y+=1)if(d=s[y],(d.instanceOf||d.predicate)&&(!d.instanceOf||typeof r=="object"&&r instanceof d.instanceOf)&&(!d.predicate||d.predicate(r))){if(f?d.multi&&d.representName?a.tag=d.representName(r):a.tag=d.tag:a.tag="?",d.represent){if(S=a.styleMap[d.tag]||d.defaultStyle,cs.call(d.represent)==="[object Function]")o=d.represent(r,S);else if(us.call(d.represent,S))o=d.represent[S](r,S);else throw new ae("!<"+d.tag+'> tag resolver accepts not "'+S+'" style');a.dump=o}return!0}return!1}function ut(a,r,f,o,s,y,p){a.tag=null,a.dump=f,Ox(a,f,!1)||Ox(a,f,!0);var d=cs.call(a.dump),S=o,v;o&&(o=a.flowLevel<0||a.flowLevel>r);var j=d==="[object Object]"||d==="[object Array]",O,T;if(j&&(O=a.duplicates.indexOf(f),T=O!==-1),(a.tag!==null&&a.tag!=="?"||T||a.indent!==2&&r>0)&&(s=!1),T&&a.usedDuplicates[O])a.dump="*ref_"+O;else{if(j&&T&&!a.usedDuplicates[O]&&(a.usedDuplicates[O]=!0),d==="[object Object]")o&&Object.keys(a.dump).length!==0?(f5(a,r,a.dump,s),T&&(a.dump="&ref_"+O+a.dump)):(o5(a,r,a.dump),T&&(a.dump="&ref_"+O+" "+a.dump));else if(d==="[object Array]")o&&a.dump.length!==0?(a.noArrayIndent&&!p&&r>0?Tx(a,r-1,a.dump,s):Tx(a,r,a.dump,s),T&&(a.dump="&ref_"+O+a.dump)):(r5(a,r,a.dump),T&&(a.dump="&ref_"+O+" "+a.dump));else if(d==="[object String]")a.tag!=="?"&&i5(a,a.dump,r,y,S);else{if(d==="[object Undefined]")return!1;if(a.skipInvalid)return!1;throw new ae("unacceptable kind of an object to dump "+d)}a.tag!==null&&a.tag!=="?"&&(v=encodeURI(a.tag[0]==="!"?a.tag.slice(1):a.tag).replace(/!/g,"%21"),a.tag[0]==="!"?v="!"+v:v.slice(0,18)==="tag:yaml.org,2002:"?v="!!"+v.slice(18):v="!<"+v+">",a.dump=v+" "+a.dump)}return!0}function x5(a,r){var f=[],o=[],s,y;for(Vu(a,f,o),s=0,y=o.length;s<y;s+=1)r.duplicates.push(f[o[s]]);r.usedDuplicates=new Array(y)}function Vu(a,r,f){var o,s,y;if(a!==null&&typeof a=="object")if(s=r.indexOf(a),s!==-1)f.indexOf(s)===-1&&f.push(s);else if(r.push(a),Array.isArray(a))for(s=0,y=a.length;s<y;s+=1)Vu(a[s],r,f);else for(o=Object.keys(a),s=0,y=o.length;s<y;s+=1)Vu(a[o[s]],r,f)}function s5(a,r){r=r||{};var f=new n5(r);f.noRefs||x5(a,f);var o=a;return f.replacer&&(o=f.replacer.call({"":o},"",o)),ut(f,0,o,!0,!0)?f.dump+`
`:""}var p5=s5,y5={dump:p5};function Pu(a,r){return function(){throw new Error("Function yaml."+a+" is removed in js-yaml 4. Use yaml."+r+" instead, which is now safe by default.")}}var h5=In,m5=Mx,d5=Ux,v5=Lx,g5=Xx,S5=ku,q5=is.load,b5=is.loadAll,A5=y5.dump,_5=ae,E5={binary:Vx,float:Yx,map:jx,null:Hx,pairs:Fx,set:kx,timestamp:Qx,bool:Bx,int:wx,merge:Zx,omap:Jx,seq:Rx,str:Dx},T5=Pu("safeLoad","load"),O5=Pu("safeLoadAll","loadAll"),C5=Pu("safeDump","dump"),ds={Type:h5,Schema:m5,FAILSAFE_SCHEMA:d5,JSON_SCHEMA:v5,CORE_SCHEMA:g5,DEFAULT_SCHEMA:S5,load:q5,loadAll:b5,dump:A5,YAMLException:_5,types:E5,safeLoad:T5,safeLoadAll:O5,safeDump:C5};function z5(a){const r={id:crypto.randomUUID(),year:String(a.year??""),no:String(a.no??""),question:String(a.question??""),reference:String(a.reference??""),explanation:String(a.explanation??"")};if(a.type==="choice"){if(!Array.isArray(a.options)||a.options.length!==5)throw new Error(`[${r.year}년 ${r.no}번] 5지선다 문제는 options 5개가 필요합니다.`);const f=a.options.map(s=>({text:String(s.text??""),...s.correct?{correct:!0}:{}}));if(!f.some(s=>s.correct))throw new Error(`[${r.year}년 ${r.no}번] correct: true 인 보기가 없습니다.`);return{...r,type:"choice",options:f}}if(a.type==="ox"){if(a.correct===void 0)throw new Error(`[${r.year}년 ${r.no}번] OX 문제에 correct 필드가 필요합니다.`);return{...r,type:"ox",correct:!!a.correct}}if(a.type==="short-answer"){if(!a.answer&&a.answer!==0)throw new Error(`[${r.year}년 ${r.no}번] 단답형 문제에 answer 필드가 필요합니다.`);return{...r,type:"short-answer",answer:String(a.answer)}}throw new Error(`[${r.year}년 ${r.no}번] type은 choice | ox | short-answer 중 하나여야 합니다.`)}function vs(a){const r=[];let f;try{f=ds.load(a)}catch(s){return{problems:[],errors:[`YAML 파싱 오류: ${s.message}`]}}if(!Array.isArray(f))return{problems:[],errors:["YAML 최상위 값은 배열이어야 합니다."]};const o=[];for(const s of f)try{o.push(z5(s))}catch(y){r.push(y.message)}return{problems:o,errors:r}}function N5(a){const r=a.map(f=>{const{id:o,...s}=f;return s.type==="choice"?{...s,options:s.options.map(y=>y.correct?{text:y.text,correct:!0}:{text:y.text})}:s});return ds.dump(r,{lineWidth:120})}const M5=Object.assign({"../input/2023년 제26회/1차_1교시.yaml":ey,"../input/2023년 제26회/1차_2교시.yaml":ty,"../input/2023년 제26회/2차_시험.yaml":ly,"../input/2024년 제27회/1차_1교시.yaml":ay,"../input/2024년 제27회/1차_2교시.yaml":iy,"../input/2024년 제27회/2차_시험.yaml":cy,"../input/2025년 제28회/1차_1교시.yaml":uy,"../input/2025년 제28회/1차_2교시.yaml":ry,"../input/2025년 제28회/2차_시험.yaml":oy});function Cx(){const a=[],r=Object.entries(M5).sort(([f],[o])=>f.localeCompare(o,"ko"));for(const[,f]of r){const{problems:o}=vs(f);a.push(...o)}return a}const gs="housing-manager-problems",Ss="housing-manager-wrong-ids";function D5(){try{const a=localStorage.getItem(gs);return a?JSON.parse(a):Cx()}catch{return Cx()}}function R5(a){localStorage.setItem(gs,JSON.stringify(a))}function j5(){try{const a=localStorage.getItem(Ss);return a?new Set(JSON.parse(a)):new Set}catch{return new Set}}function U5(a){localStorage.setItem(Ss,JSON.stringify([...a]))}function qs({problem:a,showAnswer:r=!0}){return b.jsxs("div",{className:"problem-detail",children:[b.jsxs("div",{className:"detail-question",children:[b.jsx("strong",{children:"문제"}),b.jsx("p",{children:a.question})]}),a.type==="choice"&&b.jsx("ol",{className:"options-list",children:a.options.map((f,o)=>b.jsxs("li",{className:r&&f.correct?"correct-option":"",children:[r&&f.correct&&b.jsx("span",{className:"correct-mark",children:"✓ "}),f.text]},o))}),a.type==="ox"&&r&&b.jsxs("p",{className:"ox-answer",children:["정답: ",b.jsx("strong",{children:a.correct?"O":"X"})]}),a.type==="short-answer"&&r&&b.jsxs("p",{className:"short-answer",children:["정답: ",b.jsx("strong",{children:a.answer})]}),r&&a.explanation&&b.jsxs("div",{className:"explanation",children:[b.jsx("strong",{children:"해설"}),b.jsx("p",{children:a.explanation})]}),a.reference&&b.jsxs("p",{className:"reference",children:["참조: ",a.reference]})]})}function Xu(a){var o,s;const r=a.indexOf(" | ")!==-1?" | ":" - ",f=a.split(r);return{subject:((o=f[0])==null?void 0:o.trim())??"",unit:((s=f[1])==null?void 0:s.trim())??""}}function H5({problems:a,wrongIds:r,onEdit:f,onDelete:o,onQuiz:s}){const[y,p]=En.useState(""),[d,S]=En.useState(""),[v,j]=En.useState(""),[O,T]=En.useState(!1),[U,X]=En.useState(""),[Q,$]=En.useState(null),sn=[...new Set(a.map(H=>H.year))].sort((H,W)=>W.localeCompare(H)),Y=[...new Set(a.map(H=>Xu(H.reference).subject).filter(Boolean))].sort((H,W)=>H.localeCompare(W,"ko")),pn=[...new Set(a.map(H=>Xu(H.reference)).filter(H=>!d||H.subject===d).map(H=>H.unit).filter(Boolean))].sort((H,W)=>H.localeCompare(W,"ko"));function tn(H){S(H),j("")}const Dn=a.filter(H=>r.has(H.id)).length,Cn=a.filter(H=>{const W=Xu(H.reference);return!(y&&H.year!==y||d&&W.subject!==d||v&&W.unit!==v||O&&!r.has(H.id)||U&&!H.question.includes(U)&&!H.reference.includes(U)&&!H.no.includes(U))}),en={choice:"5지선다",ox:"O/X","short-answer":"단답형"};return b.jsxs("div",{className:"problem-list",children:[b.jsxs("div",{className:"filters",children:[b.jsx("input",{type:"text",placeholder:"문제 검색...",value:U,onChange:H=>X(H.target.value),className:"search-input"}),b.jsxs("select",{value:y,onChange:H=>p(H.target.value),children:[b.jsx("option",{value:"",children:"전체 연도"}),sn.map(H=>b.jsxs("option",{value:H,children:[H,"년"]},H))]}),b.jsxs("select",{value:d,onChange:H=>tn(H.target.value),children:[b.jsx("option",{value:"",children:"전체 과목"}),Y.map(H=>b.jsx("option",{value:H,children:H},H))]}),b.jsxs("select",{value:v,onChange:H=>j(H.target.value),disabled:pn.length===0,children:[b.jsx("option",{value:"",children:"전체 단원"}),pn.map(H=>b.jsx("option",{value:H,children:H},H))]}),b.jsxs("button",{className:`btn-filter-wrong ${O?"active":""}`,onClick:()=>T(H=>!H),disabled:Dn===0,children:["오답만 (",Dn,")"]}),b.jsxs("span",{className:"count",children:[Cn.length,"문제"]}),b.jsx("button",{className:"btn-quiz-filtered",disabled:Cn.length===0,onClick:()=>s(Cn),children:"검색 결과로 퀴즈"})]}),Cn.length===0?b.jsx("p",{className:"empty",children:"문제가 없습니다."}):b.jsx("ul",{className:"problem-items",children:Cn.map(H=>b.jsxs("li",{className:"problem-item",children:[b.jsxs("div",{className:"problem-header",onClick:()=>$(Q===H.id?null:H.id),children:[b.jsxs("div",{className:"problem-meta",children:[b.jsxs("span",{className:"badge year",children:[H.year,"년"]}),b.jsx("span",{className:"badge type",children:en[H.type]}),b.jsxs("span",{className:"problem-no",children:["제",H.no,"번"]}),r.has(H.id)&&b.jsx("span",{className:"badge wrong",children:"오답"})]}),b.jsxs("p",{className:"problem-question-preview",children:[H.question.slice(0,80),H.question.length>80?"...":""]}),b.jsx("span",{className:"expand-icon",children:Q===H.id?"▲":"▼"})]}),Q===H.id&&b.jsxs("div",{className:"problem-expanded",children:[b.jsx(qs,{problem:H}),b.jsxs("div",{className:"problem-actions",children:[b.jsx("button",{className:"btn-edit",onClick:()=>f(H),children:"편집"}),b.jsx("button",{className:"btn-delete",onClick:()=>o(H.id),children:"삭제"})]})]})]},H.id))})]})}function B5(a){const r={year:"",no:"",type:"choice",question:"",reference:"",explanation:"",options:["","","","",""],correctOption:0,oxCorrect:!0,answer:""};if(!a)return r;const f={...r,year:a.year,no:a.no,type:a.type,question:a.question,reference:a.reference,explanation:a.explanation};return a.type==="choice"?(f.options=a.options.map(o=>o.text),f.correctOption=a.options.findIndex(o=>o.correct===!0)):a.type==="ox"?f.oxCorrect=a.correct:a.type==="short-answer"&&(f.answer=a.answer),f}function w5({initial:a,onSubmit:r,onCancel:f}){const[o,s]=En.useState(()=>B5(a)),[y,p]=En.useState([]);function d(T,U){s(X=>({...X,[T]:U}))}function S(T,U){const X=[...o.options];X[T]=U,s(Q=>({...Q,options:X}))}function v(){const T=[];return o.year.trim()||T.push("연도를 입력하세요."),o.no.trim()||T.push("문제번호를 입력하세요."),o.question.trim()||T.push("문제를 입력하세요."),o.type==="choice"&&o.options.some(U=>!U.trim())&&T.push("5개 보기를 모두 입력하세요."),o.type==="short-answer"&&!o.answer.trim()&&T.push("정답을 입력하세요."),p(T),T.length===0}function j(){const T={id:(a==null?void 0:a.id)??crypto.randomUUID(),year:o.year.trim(),no:o.no.trim(),question:o.question.trim(),reference:o.reference.trim(),explanation:o.explanation.trim()};if(o.type==="choice"){const U=o.options.map((X,Q)=>({text:X.trim(),...Q===o.correctOption?{correct:!0}:{}}));return{...T,type:"choice",options:U}}return o.type==="ox"?{...T,type:"ox",correct:o.oxCorrect}:{...T,type:"short-answer",answer:o.answer.trim()}}function O(T){T.preventDefault(),v()&&r(j())}return b.jsxs("form",{className:"problem-form",onSubmit:O,children:[b.jsx("h2",{children:a?"문제 편집":"문제 추가"}),y.length>0&&b.jsx("ul",{className:"form-errors",children:y.map((T,U)=>b.jsx("li",{children:T},U))}),b.jsxs("div",{className:"form-row",children:[b.jsxs("label",{children:["연도",b.jsx("input",{type:"text",placeholder:"예: 2023",value:o.year,onChange:T=>d("year",T.target.value)})]}),b.jsxs("label",{children:["문제번호",b.jsx("input",{type:"text",placeholder:"예: 1",value:o.no,onChange:T=>d("no",T.target.value)})]}),b.jsxs("label",{children:["유형",b.jsxs("select",{value:o.type,onChange:T=>d("type",T.target.value),children:[b.jsx("option",{value:"choice",children:"5지선다"}),b.jsx("option",{value:"ox",children:"O/X"}),b.jsx("option",{value:"short-answer",children:"단답형"})]})]})]}),b.jsxs("label",{className:"form-block",children:["문제 ",b.jsx("span",{className:"hint",children:"(markdown 지원)"}),b.jsx("textarea",{rows:3,value:o.question,onChange:T=>d("question",T.target.value),placeholder:"문제를 입력하세요..."})]}),o.type==="choice"&&b.jsxs("div",{className:"options-form",children:[b.jsx("p",{className:"form-label",children:"보기 (정답 선택)"}),o.options.map((T,U)=>b.jsxs("div",{className:"option-row",children:[b.jsx("input",{type:"radio",name:"correct",checked:o.correctOption===U,onChange:()=>d("correctOption",U)}),b.jsx("span",{className:"option-num",children:U+1}),b.jsx("input",{type:"text",value:T,onChange:X=>S(U,X.target.value),placeholder:`보기 ${U+1}`})]},U))]}),o.type==="ox"&&b.jsxs("div",{className:"ox-form",children:[b.jsx("p",{className:"form-label",children:"정답"}),b.jsxs("label",{children:[b.jsx("input",{type:"radio",checked:o.oxCorrect===!0,onChange:()=>d("oxCorrect",!0)}),"O (옳음)"]}),b.jsxs("label",{children:[b.jsx("input",{type:"radio",checked:o.oxCorrect===!1,onChange:()=>d("oxCorrect",!1)}),"X (틀림)"]})]}),o.type==="short-answer"&&b.jsxs("label",{className:"form-block",children:["정답",b.jsx("input",{type:"text",value:o.answer,onChange:T=>d("answer",T.target.value),placeholder:"정답을 입력하세요..."})]}),b.jsxs("label",{className:"form-block",children:["참조",b.jsx("input",{type:"text",value:o.reference,onChange:T=>d("reference",T.target.value),placeholder:"예: 공동주택관리법 제2조"})]}),b.jsxs("label",{className:"form-block",children:["해설 ",b.jsx("span",{className:"hint",children:"(markdown 지원)"}),b.jsx("textarea",{rows:4,value:o.explanation,onChange:T=>d("explanation",T.target.value),placeholder:"해설을 입력하세요..."})]}),b.jsxs("div",{className:"form-actions",children:[b.jsx("button",{type:"submit",className:"btn-primary",children:a?"저장":"추가"}),b.jsx("button",{type:"button",className:"btn-cancel",onClick:f,children:"취소"})]})]})}function Y5(a){return/않은|아닌|틀린|잘못된|옳지/.test(a)}function L5(a){const r=Y5(a.question);return a.options.map((f,o)=>({id:`${a.id}-ox-${o}`,year:a.year,no:`${a.no}-(${o+1})`,type:"ox",question:f.text,reference:a.reference,explanation:`[원문] ${a.question}

${a.explanation??""}`.trim(),correct:r?!f.correct:!!f.correct}))}function X5({problems:a,wrongIds:r,onWrongIdsChange:f,onExit:o,onRetryWrong:s}){const[y,p]=En.useState(!1),[d,S]=En.useState(!1),v=En.useMemo(()=>{if(!y)return[];const W=[];for(const bn of a)d&&bn.type==="choice"&&bn.reference.includes("민법")&&/않은|아닌|틀린|잘못된|옳지|옳은/.test(bn.question)?W.push(...L5(bn)):W.push(bn);return W.sort(()=>Math.random()-.5)},[y,d,a]),[j,O]=En.useState(0),[T,U]=En.useState(null),[X,Q]=En.useState(!1),[$,sn]=En.useState(0),[Y,pn]=En.useState(!1),tn=v[j],Dn=v.length;if(!y){const W=a.filter(bn=>bn.type==="choice"&&bn.reference.includes("민법")&&/않은|아닌|틀린|잘못된|옳지|옳은/.test(bn.question)).length;return b.jsxs("div",{className:"quiz-setup",children:[b.jsx("h2",{children:"퀴즈 설정"}),b.jsxs("label",{className:"setup-option",children:[b.jsx("input",{type:"checkbox",checked:d,onChange:bn=>S(bn.target.checked)}),b.jsxs("span",{children:["OX 확장 모드",b.jsxs("small",{children:["민법 옳은/않은 문제(",W,"개)의 보기를 각각 OX 문제로 변환 (",W*5,"문제 추가)"]})]})]}),b.jsx("button",{className:"btn-primary",onClick:()=>p(!0),children:"시작"}),b.jsx("button",{className:"btn-cancel",onClick:o,children:"취소"})]})}function Cn(){var W;return T?tn.type==="choice"&&T.type==="choice"?((W=tn.options[T.selected])==null?void 0:W.correct)===!0:tn.type==="ox"&&T.type==="ox"?T.selected===tn.correct:tn.type==="short-answer"&&T.type==="short-answer"?T.text.trim()===tn.answer.trim():!1:!1}function en(){if(!T)return;Q(!0);const W=Cn();W&&sn(Hn=>Hn+1);const bn=tn.id.includes("-ox-")?tn.id.replace(/-ox-\d+$/,""):tn.id,Pn=new Set(r);W?Pn.delete(bn):Pn.add(bn),f(Pn)}function H(){j+1>=Dn?pn(!0):(O(W=>W+1),U(null),Q(!1))}if(Y){const W=Dn-$,bn=v.filter(Vn=>{const Re=Vn.id.includes("-ox-")?Vn.id.replace(/-ox-\d+$/,""):Vn.id;return r.has(Re)}),Pn=new Set(bn.map(Vn=>Vn.id.includes("-ox-")?Vn.id.replace(/-ox-\d+$/,""):Vn.id)),Hn=a.filter(Vn=>Pn.has(Vn.id));return b.jsxs("div",{className:"quiz-done",children:[b.jsx("h2",{children:"퀴즈 완료!"}),b.jsxs("p",{className:"score",children:[Dn,"문제 중 ",b.jsxs("strong",{children:[$,"문제"]})," 정답"]}),b.jsxs("p",{className:"score-pct",children:[Math.round($/Dn*100),"점"]}),W>0&&b.jsxs("p",{className:"wrong-count",children:["오답 ",b.jsxs("strong",{children:[W,"문제"]})," 누적 저장됨"]}),b.jsxs("div",{className:"done-actions",children:[Hn.length>0&&s&&b.jsxs("button",{className:"btn-retry-wrong",onClick:()=>s(Hn),children:["오답만 다시 풀기 (",Hn.length,"문제)"]}),b.jsx("button",{className:"btn-primary",onClick:o,children:"목록으로 돌아가기"})]})]})}return b.jsxs("div",{className:"quiz-mode",children:[b.jsxs("div",{className:"quiz-progress",children:[b.jsxs("span",{children:[j+1," / ",Dn]}),b.jsx("div",{className:"progress-bar",children:b.jsx("div",{className:"progress-fill",style:{width:`${(j+1)/Dn*100}%`}})}),b.jsx("button",{className:"btn-exit",onClick:o,children:"나가기"})]}),b.jsxs("div",{className:"quiz-card",children:[b.jsxs("div",{className:"quiz-meta",children:[b.jsxs("span",{className:"badge year",children:[tn.year,"년"]}),b.jsxs("span",{className:"badge",children:["제",tn.no,"번"]})]}),b.jsx("p",{className:"quiz-question",children:tn.question}),!X&&b.jsxs("div",{className:"quiz-input",children:[tn.type==="choice"&&b.jsx("ol",{className:"options-list",children:tn.options.map((W,bn)=>b.jsx("li",{className:`option-btn ${(T==null?void 0:T.type)==="choice"&&T.selected===bn?"selected":""}`,onClick:()=>U({type:"choice",selected:bn}),children:W.text},bn))}),tn.type==="ox"&&b.jsxs("div",{className:"ox-btns",children:[b.jsx("button",{className:`ox-btn ${(T==null?void 0:T.type)==="ox"&&T.selected===!0?"selected":""}`,onClick:()=>U({type:"ox",selected:!0}),children:"O"}),b.jsx("button",{className:`ox-btn ${(T==null?void 0:T.type)==="ox"&&T.selected===!1?"selected":""}`,onClick:()=>U({type:"ox",selected:!1}),children:"X"})]}),tn.type==="short-answer"&&b.jsx("input",{type:"text",className:"short-answer-input",placeholder:"정답을 입력하세요...",value:(T==null?void 0:T.type)==="short-answer"?T.text:"",onChange:W=>U({type:"short-answer",text:W.target.value}),onKeyDown:W=>W.key==="Enter"&&T&&en()}),b.jsx("button",{className:"btn-primary",disabled:!T,onClick:en,children:"정답 확인"})]}),X&&b.jsxs("div",{className:"quiz-result",children:[b.jsx("p",{className:`result-badge ${Cn()?"correct":"wrong"}`,children:Cn()?"정답!":"오답"}),b.jsx(qs,{problem:tn,showAnswer:!0}),b.jsx("button",{className:"btn-primary",onClick:H,children:j+1<Dn?"다음 문제":"결과 보기"})]})]})]})}function G5({problems:a,onImport:r}){const f=En.useRef(null),[o,s]=En.useState(null),[y,p]=En.useState("merge");function d(j){var U;const O=(U=j.target.files)==null?void 0:U[0];if(!O)return;const T=new FileReader;T.onload=X=>{var $;const Q=($=X.target)==null?void 0:$.result;s(vs(Q))},T.readAsText(O,"utf-8")}function S(){!o||o.problems.length===0||(r(o.problems,y),s(null),f.current&&(f.current.value=""))}function v(){const j=N5(a),O=new Blob([j],{type:"text/yaml;charset=utf-8"}),T=URL.createObjectURL(O),U=document.createElement("a");U.href=T,U.download="problems.yaml",U.click(),URL.revokeObjectURL(T)}return b.jsxs("div",{className:"yaml-panel",children:[b.jsxs("div",{className:"yaml-section",children:[b.jsx("h3",{children:"YAML 가져오기"}),b.jsxs("div",{className:"import-row",children:[b.jsx("input",{ref:f,type:"file",accept:".yaml,.yml",onChange:d,className:"file-input"}),b.jsxs("label",{className:"mode-label",children:[b.jsx("input",{type:"radio",value:"merge",checked:y==="merge",onChange:()=>p("merge")}),"기존 문제에 추가"]}),b.jsxs("label",{className:"mode-label",children:[b.jsx("input",{type:"radio",value:"replace",checked:y==="replace",onChange:()=>p("replace")}),"전체 교체"]})]}),o&&b.jsxs("div",{className:"import-preview",children:[o.errors.length>0&&b.jsx("ul",{className:"import-errors",children:o.errors.map((j,O)=>b.jsx("li",{children:j},O))}),o.problems.length>0&&b.jsxs("p",{className:"import-ok",children:[o.problems.length,"개 문제를 읽었습니다.",o.errors.length>0&&` (오류 ${o.errors.length}개는 건너뜁니다)`]}),b.jsxs("div",{className:"import-actions",children:[b.jsx("button",{className:"btn-primary",disabled:o.problems.length===0,onClick:S,children:"가져오기"}),b.jsx("button",{className:"btn-cancel",onClick:()=>{s(null),f.current&&(f.current.value="")},children:"취소"})]})]})]}),b.jsxs("div",{className:"yaml-section",children:[b.jsx("h3",{children:"YAML 내보내기"}),b.jsxs("p",{className:"yaml-desc",children:["현재 ",a.length,"개 문제를 YAML 파일로 다운로드합니다."]}),b.jsx("button",{className:"btn-export",disabled:a.length===0,onClick:v,children:"problems.yaml 다운로드"})]}),b.jsxs("div",{className:"yaml-section yaml-schema",children:[b.jsx("h3",{children:"YAML 포맷 예시"}),b.jsx("pre",{className:"yaml-example",children:K5})]})]})}const K5=`# 5지선다
- year: "2023"
  no: "1"
  type: choice
  question: 공동주택관리법상 의무관리대상에 해당하는 것은?
  reference: 공동주택관리법 제2조
  explanation: 300세대 이상의 아파트는 의무관리대상입니다.
  options:
    - text: 100세대 미만의 아파트
    - text: 50세대 이상의 다세대주택
    - text: 300세대 이상의 아파트
      correct: true
    - text: 200세대 미만의 연립주택
    - text: 100세대 이상의 주상복합

# O/X 퀴즈
- year: "2023"
  no: "2"
  type: ox
  question: 입주자대표회의 구성원은 해당 공동주택 입주자 중에서 선출한다.
  reference: 공동주택관리법 제14조
  explanation: 동별 대표자는 입주자 중에서 선출합니다.
  correct: true

# 단답형
- year: "2023"
  no: "3"
  type: short-answer
  question: 의무관리대상 공동주택의 안전점검 주기는?
  reference: 공동주택관리법 제33조
  explanation: 2년마다 안전점검을 실시합니다.
  answer: 2년`;function Q5(){const[a,r]=En.useState([]),[f,o]=En.useState("list"),[s,y]=En.useState(null),[p,d]=En.useState([]),[S,v]=En.useState(0),[j,O]=En.useState(new Set);En.useEffect(()=>{r(D5()),O(j5())},[]);function T(Y){O(new Set(Y)),U5(Y)}function U(Y){r(Y),R5(Y)}function X(Y){const pn=[...a,Y];U(pn),o("list")}function Q(Y){const pn=a.map(tn=>tn.id===Y.id?Y:tn);U(pn),o("list"),y(null)}function $(Y){if(!confirm("이 문제를 삭제하시겠습니까?"))return;const pn=a.filter(tn=>tn.id!==Y);U(pn)}function sn(Y){y(Y),o("edit")}return b.jsxs("div",{className:"app",children:[b.jsxs("header",{className:"app-header",children:[b.jsx("h1",{children:"주택관리사 기출문제"}),b.jsxs("nav",{children:[b.jsx("button",{className:f==="list"?"active":"",onClick:()=>o("list"),children:"문제 목록"}),b.jsx("button",{className:f==="add"?"active":"",onClick:()=>{y(null),o("add")},children:"+ 문제 추가"}),b.jsx("button",{className:f==="quiz"?"active":"",onClick:()=>{d(a),o("quiz")},disabled:a.length===0,children:"퀴즈 모드"}),b.jsx("button",{className:f==="yaml"?"active":"",onClick:()=>o("yaml"),children:"YAML 가져오기/내보내기"})]})]}),b.jsxs("main",{className:"app-main",children:[f==="list"&&b.jsx(H5,{problems:a,wrongIds:j,onEdit:sn,onDelete:$,onQuiz:Y=>{d(Y),o("quiz")}}),(f==="add"||f==="edit")&&b.jsx(w5,{initial:s,onSubmit:f==="add"?X:Q,onCancel:()=>{o("list"),y(null)}}),f==="quiz"&&b.jsx(X5,{problems:p,wrongIds:j,onWrongIdsChange:T,onExit:()=>o("list"),onRetryWrong:Y=>{d(Y),v(pn=>pn+1)}},S),f==="yaml"&&b.jsx(G5,{problems:a,onImport:(Y,pn)=>{const tn=pn==="replace"?Y:[...a,...Y];U(tn),o("list")}})]})]})}ny.createRoot(document.getElementById("root")).render(b.jsx(En.StrictMode,{children:b.jsx(Q5,{})}));
