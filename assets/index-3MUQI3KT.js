(function(){const i=document.createElement("link").relList;if(i&&i.supports&&i.supports("modulepreload"))return;for(const f of document.querySelectorAll('link[rel="modulepreload"]'))l(f);new MutationObserver(f=>{for(const h of f)if(h.type==="childList")for(const y of h.addedNodes)y.tagName==="LINK"&&y.rel==="modulepreload"&&l(y)}).observe(document,{childList:!0,subtree:!0});function u(f){const h={};return f.integrity&&(h.integrity=f.integrity),f.referrerPolicy&&(h.referrerPolicy=f.referrerPolicy),f.crossOrigin==="use-credentials"?h.credentials="include":f.crossOrigin==="anonymous"?h.credentials="omit":h.credentials="same-origin",h}function l(f){if(f.ep)return;f.ep=!0;const h=u(f);fetch(f.href,h)}})();var Wi={exports:{}},Jr={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Cf;function ky(){if(Cf)return Jr;Cf=1;var r=Symbol.for("react.transitional.element"),i=Symbol.for("react.fragment");function u(l,f,h){var y=null;if(h!==void 0&&(y=""+h),f.key!==void 0&&(y=""+f.key),"key"in f){h={};for(var q in f)q!=="key"&&(h[q]=f[q])}else h=f;return f=h.ref,{$$typeof:r,type:l,key:y,ref:f!==void 0?f:null,props:h}}return Jr.Fragment=i,Jr.jsx=u,Jr.jsxs=u,Jr}var zf;function Jy(){return zf||(zf=1,Wi.exports=ky()),Wi.exports}var s=Jy(),Ii={exports:{}},an={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Mf;function $y(){if(Mf)return an;Mf=1;var r=Symbol.for("react.transitional.element"),i=Symbol.for("react.portal"),u=Symbol.for("react.fragment"),l=Symbol.for("react.strict_mode"),f=Symbol.for("react.profiler"),h=Symbol.for("react.consumer"),y=Symbol.for("react.context"),q=Symbol.for("react.forward_ref"),d=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),E=Symbol.for("react.lazy"),O=Symbol.for("react.activity"),T=Symbol.iterator;function C(m){return m===null||typeof m!="object"?null:(m=T&&m[T]||m["@@iterator"],typeof m=="function"?m:null)}var D={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},B=Object.assign,$={};function en(m,N,L){this.props=m,this.context=N,this.refs=$,this.updater=L||D}en.prototype.isReactComponent={},en.prototype.setState=function(m,N){if(typeof m!="object"&&typeof m!="function"&&m!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,m,N,"setState")},en.prototype.forceUpdate=function(m){this.updater.enqueueForceUpdate(this,m,"forceUpdate")};function Q(){}Q.prototype=en.prototype;function tn(m,N,L){this.props=m,this.context=N,this.refs=$,this.updater=L||D}var un=tn.prototype=new Q;un.constructor=tn,B(un,en.prototype),un.isPureReactComponent=!0;var on=Array.isArray;function Y(){}var Z={H:null,A:null,T:null,S:null},U=Object.prototype.hasOwnProperty;function On(m,N,L){var K=L.ref;return{$$typeof:r,type:m,key:N,ref:K!==void 0?K:null,props:L}}function ye(m,N){return On(m.type,N,m.props)}function Sn(m){return typeof m=="object"&&m!==null&&m.$$typeof===r}function Mn(m){var N={"=":"=0",":":"=2"};return"$"+m.replace(/[=:]/g,function(L){return N[L]})}var oe=/\/+/g;function ae(m,N){return typeof m=="object"&&m!==null&&m.key!=null?Mn(""+m.key):N.toString(36)}function Pn(m){switch(m.status){case"fulfilled":return m.value;case"rejected":throw m.reason;default:switch(typeof m.status=="string"?m.then(Y,Y):(m.status="pending",m.then(function(N){m.status==="pending"&&(m.status="fulfilled",m.value=N)},function(N){m.status==="pending"&&(m.status="rejected",m.reason=N)})),m.status){case"fulfilled":return m.value;case"rejected":throw m.reason}}throw m}function z(m,N,L,K,G){var J=typeof m;(J==="undefined"||J==="boolean")&&(m=null);var rn=!1;if(m===null)rn=!0;else switch(J){case"bigint":case"string":case"number":rn=!0;break;case"object":switch(m.$$typeof){case r:case i:rn=!0;break;case E:return rn=m._init,z(rn(m._payload),N,L,K,G)}}if(rn)return G=G(m),rn=K===""?"."+ae(m,0):K,on(G)?(L="",rn!=null&&(L=rn.replace(oe,"$&/")+"/"),z(G,N,L,"",function(tr){return tr})):G!=null&&(Sn(G)&&(G=ye(G,L+(G.key==null||m&&m.key===G.key?"":(""+G.key).replace(oe,"$&/")+"/")+rn)),N.push(G)),1;rn=0;var mn=K===""?".":K+":";if(on(m))for(var Tn=0;Tn<m.length;Tn++)K=m[Tn],J=mn+ae(K,Tn),rn+=z(K,N,L,J,G);else if(Tn=C(m),typeof Tn=="function")for(m=Tn.call(m),Tn=0;!(K=m.next()).done;)K=K.value,J=mn+ae(K,Tn++),rn+=z(K,N,L,J,G);else if(J==="object"){if(typeof m.then=="function")return z(Pn(m),N,L,K,G);throw N=String(m),Error("Objects are not valid as a React child (found: "+(N==="[object Object]"?"object with keys {"+Object.keys(m).join(", ")+"}":N)+"). If you meant to render a collection of children, use an array instead.")}return rn}function H(m,N,L){if(m==null)return m;var K=[],G=0;return z(m,K,"","",function(J){return N.call(L,J,G++)}),K}function F(m){if(m._status===-1){var N=m._result;N=N(),N.then(function(L){(m._status===0||m._status===-1)&&(m._status=1,m._result=L)},function(L){(m._status===0||m._status===-1)&&(m._status=2,m._result=L)}),m._status===-1&&(m._status=0,m._result=N)}if(m._status===1)return m._result.default;throw m._result}var xn=typeof reportError=="function"?reportError:function(m){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var N=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof m=="object"&&m!==null&&typeof m.message=="string"?String(m.message):String(m),error:m});if(!window.dispatchEvent(N))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",m);return}console.error(m)},dn={map:H,forEach:function(m,N,L){H(m,function(){N.apply(this,arguments)},L)},count:function(m){var N=0;return H(m,function(){N++}),N},toArray:function(m){return H(m,function(N){return N})||[]},only:function(m){if(!Sn(m))throw Error("React.Children.only expected to receive a single React element child.");return m}};return an.Activity=O,an.Children=dn,an.Component=en,an.Fragment=u,an.Profiler=f,an.PureComponent=tn,an.StrictMode=l,an.Suspense=d,an.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Z,an.__COMPILER_RUNTIME={__proto__:null,c:function(m){return Z.H.useMemoCache(m)}},an.cache=function(m){return function(){return m.apply(null,arguments)}},an.cacheSignal=function(){return null},an.cloneElement=function(m,N,L){if(m==null)throw Error("The argument must be a React element, but you passed "+m+".");var K=B({},m.props),G=m.key;if(N!=null)for(J in N.key!==void 0&&(G=""+N.key),N)!U.call(N,J)||J==="key"||J==="__self"||J==="__source"||J==="ref"&&N.ref===void 0||(K[J]=N[J]);var J=arguments.length-2;if(J===1)K.children=L;else if(1<J){for(var rn=Array(J),mn=0;mn<J;mn++)rn[mn]=arguments[mn+2];K.children=rn}return On(m.type,G,K)},an.createContext=function(m){return m={$$typeof:y,_currentValue:m,_currentValue2:m,_threadCount:0,Provider:null,Consumer:null},m.Provider=m,m.Consumer={$$typeof:h,_context:m},m},an.createElement=function(m,N,L){var K,G={},J=null;if(N!=null)for(K in N.key!==void 0&&(J=""+N.key),N)U.call(N,K)&&K!=="key"&&K!=="__self"&&K!=="__source"&&(G[K]=N[K]);var rn=arguments.length-2;if(rn===1)G.children=L;else if(1<rn){for(var mn=Array(rn),Tn=0;Tn<rn;Tn++)mn[Tn]=arguments[Tn+2];G.children=mn}if(m&&m.defaultProps)for(K in rn=m.defaultProps,rn)G[K]===void 0&&(G[K]=rn[K]);return On(m,J,G)},an.createRef=function(){return{current:null}},an.forwardRef=function(m){return{$$typeof:q,render:m}},an.isValidElement=Sn,an.lazy=function(m){return{$$typeof:E,_payload:{_status:-1,_result:m},_init:F}},an.memo=function(m,N){return{$$typeof:g,type:m,compare:N===void 0?null:N}},an.startTransition=function(m){var N=Z.T,L={};Z.T=L;try{var K=m(),G=Z.S;G!==null&&G(L,K),typeof K=="object"&&K!==null&&typeof K.then=="function"&&K.then(Y,xn)}catch(J){xn(J)}finally{N!==null&&L.types!==null&&(N.types=L.types),Z.T=N}},an.unstable_useCacheRefresh=function(){return Z.H.useCacheRefresh()},an.use=function(m){return Z.H.use(m)},an.useActionState=function(m,N,L){return Z.H.useActionState(m,N,L)},an.useCallback=function(m,N){return Z.H.useCallback(m,N)},an.useContext=function(m){return Z.H.useContext(m)},an.useDebugValue=function(){},an.useDeferredValue=function(m,N){return Z.H.useDeferredValue(m,N)},an.useEffect=function(m,N){return Z.H.useEffect(m,N)},an.useEffectEvent=function(m){return Z.H.useEffectEvent(m)},an.useId=function(){return Z.H.useId()},an.useImperativeHandle=function(m,N,L){return Z.H.useImperativeHandle(m,N,L)},an.useInsertionEffect=function(m,N){return Z.H.useInsertionEffect(m,N)},an.useLayoutEffect=function(m,N){return Z.H.useLayoutEffect(m,N)},an.useMemo=function(m,N){return Z.H.useMemo(m,N)},an.useOptimistic=function(m,N){return Z.H.useOptimistic(m,N)},an.useReducer=function(m,N,L){return Z.H.useReducer(m,N,L)},an.useRef=function(m){return Z.H.useRef(m)},an.useState=function(m){return Z.H.useState(m)},an.useSyncExternalStore=function(m,N,L){return Z.H.useSyncExternalStore(m,N,L)},an.useTransition=function(){return Z.H.useTransition()},an.version="19.2.4",an}var wf;function vl(){return wf||(wf=1,Ii.exports=$y()),Ii.exports}var W=vl(),Pi={exports:{}},$r={},nl={exports:{}},el={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Rf;function Wy(){return Rf||(Rf=1,(function(r){function i(z,H){var F=z.length;z.push(H);n:for(;0<F;){var xn=F-1>>>1,dn=z[xn];if(0<f(dn,H))z[xn]=H,z[F]=dn,F=xn;else break n}}function u(z){return z.length===0?null:z[0]}function l(z){if(z.length===0)return null;var H=z[0],F=z.pop();if(F!==H){z[0]=F;n:for(var xn=0,dn=z.length,m=dn>>>1;xn<m;){var N=2*(xn+1)-1,L=z[N],K=N+1,G=z[K];if(0>f(L,F))K<dn&&0>f(G,L)?(z[xn]=G,z[K]=F,xn=K):(z[xn]=L,z[N]=F,xn=N);else if(K<dn&&0>f(G,F))z[xn]=G,z[K]=F,xn=K;else break n}}return H}function f(z,H){var F=z.sortIndex-H.sortIndex;return F!==0?F:z.id-H.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var h=performance;r.unstable_now=function(){return h.now()}}else{var y=Date,q=y.now();r.unstable_now=function(){return y.now()-q}}var d=[],g=[],E=1,O=null,T=3,C=!1,D=!1,B=!1,$=!1,en=typeof setTimeout=="function"?setTimeout:null,Q=typeof clearTimeout=="function"?clearTimeout:null,tn=typeof setImmediate<"u"?setImmediate:null;function un(z){for(var H=u(g);H!==null;){if(H.callback===null)l(g);else if(H.startTime<=z)l(g),H.sortIndex=H.expirationTime,i(d,H);else break;H=u(g)}}function on(z){if(B=!1,un(z),!D)if(u(d)!==null)D=!0,Y||(Y=!0,Mn());else{var H=u(g);H!==null&&Pn(on,H.startTime-z)}}var Y=!1,Z=-1,U=5,On=-1;function ye(){return $?!0:!(r.unstable_now()-On<U)}function Sn(){if($=!1,Y){var z=r.unstable_now();On=z;var H=!0;try{n:{D=!1,B&&(B=!1,Q(Z),Z=-1),C=!0;var F=T;try{e:{for(un(z),O=u(d);O!==null&&!(O.expirationTime>z&&ye());){var xn=O.callback;if(typeof xn=="function"){O.callback=null,T=O.priorityLevel;var dn=xn(O.expirationTime<=z);if(z=r.unstable_now(),typeof dn=="function"){O.callback=dn,un(z),H=!0;break e}O===u(d)&&l(d),un(z)}else l(d);O=u(d)}if(O!==null)H=!0;else{var m=u(g);m!==null&&Pn(on,m.startTime-z),H=!1}}break n}finally{O=null,T=F,C=!1}H=void 0}}finally{H?Mn():Y=!1}}}var Mn;if(typeof tn=="function")Mn=function(){tn(Sn)};else if(typeof MessageChannel<"u"){var oe=new MessageChannel,ae=oe.port2;oe.port1.onmessage=Sn,Mn=function(){ae.postMessage(null)}}else Mn=function(){en(Sn,0)};function Pn(z,H){Z=en(function(){z(r.unstable_now())},H)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(z){z.callback=null},r.unstable_forceFrameRate=function(z){0>z||125<z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):U=0<z?Math.floor(1e3/z):5},r.unstable_getCurrentPriorityLevel=function(){return T},r.unstable_next=function(z){switch(T){case 1:case 2:case 3:var H=3;break;default:H=T}var F=T;T=H;try{return z()}finally{T=F}},r.unstable_requestPaint=function(){$=!0},r.unstable_runWithPriority=function(z,H){switch(z){case 1:case 2:case 3:case 4:case 5:break;default:z=3}var F=T;T=z;try{return H()}finally{T=F}},r.unstable_scheduleCallback=function(z,H,F){var xn=r.unstable_now();switch(typeof F=="object"&&F!==null?(F=F.delay,F=typeof F=="number"&&0<F?xn+F:xn):F=xn,z){case 1:var dn=-1;break;case 2:dn=250;break;case 5:dn=1073741823;break;case 4:dn=1e4;break;default:dn=5e3}return dn=F+dn,z={id:E++,callback:H,priorityLevel:z,startTime:F,expirationTime:dn,sortIndex:-1},F>xn?(z.sortIndex=F,i(g,z),u(d)===null&&z===u(g)&&(B?(Q(Z),Z=-1):B=!0,Pn(on,F-xn))):(z.sortIndex=dn,i(d,z),D||C||(D=!0,Y||(Y=!0,Mn()))),z},r.unstable_shouldYield=ye,r.unstable_wrapCallback=function(z){var H=T;return function(){var F=T;T=H;try{return z.apply(this,arguments)}finally{T=F}}}})(el)),el}var Df;function Iy(){return Df||(Df=1,nl.exports=Wy()),nl.exports}var tl={exports:{}},ne={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Uf;function Py(){if(Uf)return ne;Uf=1;var r=vl();function i(d){var g="https://react.dev/errors/"+d;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var E=2;E<arguments.length;E++)g+="&args[]="+encodeURIComponent(arguments[E])}return"Minified React error #"+d+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(){}var l={d:{f:u,r:function(){throw Error(i(522))},D:u,C:u,L:u,m:u,X:u,S:u,M:u},p:0,findDOMNode:null},f=Symbol.for("react.portal");function h(d,g,E){var O=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:f,key:O==null?null:""+O,children:d,containerInfo:g,implementation:E}}var y=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function q(d,g){if(d==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return ne.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=l,ne.createPortal=function(d,g){var E=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(i(299));return h(d,g,null,E)},ne.flushSync=function(d){var g=y.T,E=l.p;try{if(y.T=null,l.p=2,d)return d()}finally{y.T=g,l.p=E,l.d.f()}},ne.preconnect=function(d,g){typeof d=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,l.d.C(d,g))},ne.prefetchDNS=function(d){typeof d=="string"&&l.d.D(d)},ne.preinit=function(d,g){if(typeof d=="string"&&g&&typeof g.as=="string"){var E=g.as,O=q(E,g.crossOrigin),T=typeof g.integrity=="string"?g.integrity:void 0,C=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;E==="style"?l.d.S(d,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:O,integrity:T,fetchPriority:C}):E==="script"&&l.d.X(d,{crossOrigin:O,integrity:T,fetchPriority:C,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},ne.preinitModule=function(d,g){if(typeof d=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var E=q(g.as,g.crossOrigin);l.d.M(d,{crossOrigin:E,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0})}}else g==null&&l.d.M(d)},ne.preload=function(d,g){if(typeof d=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var E=g.as,O=q(E,g.crossOrigin);l.d.L(d,E,{crossOrigin:O,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},ne.preloadModule=function(d,g){if(typeof d=="string")if(g){var E=q(g.as,g.crossOrigin);l.d.m(d,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:E,integrity:typeof g.integrity=="string"?g.integrity:void 0})}else l.d.m(d)},ne.requestFormReset=function(d){l.d.r(d)},ne.unstable_batchedUpdates=function(d,g){return d(g)},ne.useFormState=function(d,g,E){return y.H.useFormState(d,g,E)},ne.useFormStatus=function(){return y.H.useHostTransitionStatus()},ne.version="19.2.4",ne}var Bf;function n3(){if(Bf)return tl.exports;Bf=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(i){console.error(i)}}return r(),tl.exports=Py(),tl.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Hf;function e3(){if(Hf)return $r;Hf=1;var r=Iy(),i=vl(),u=n3();function l(n){var e="https://react.dev/errors/"+n;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function f(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function h(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,(e.flags&4098)!==0&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function y(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function q(n){if(n.tag===31){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function d(n){if(h(n)!==n)throw Error(l(188))}function g(n){var e=n.alternate;if(!e){if(e=h(n),e===null)throw Error(l(188));return e!==n?null:n}for(var t=n,o=e;;){var a=t.return;if(a===null)break;var c=a.alternate;if(c===null){if(o=a.return,o!==null){t=o;continue}break}if(a.child===c.child){for(c=a.child;c;){if(c===t)return d(a),n;if(c===o)return d(a),e;c=c.sibling}throw Error(l(188))}if(t.return!==o.return)t=a,o=c;else{for(var x=!1,p=a.child;p;){if(p===t){x=!0,t=a,o=c;break}if(p===o){x=!0,o=a,t=c;break}p=p.sibling}if(!x){for(p=c.child;p;){if(p===t){x=!0,t=c,o=a;break}if(p===o){x=!0,o=c,t=a;break}p=p.sibling}if(!x)throw Error(l(189))}}if(t.alternate!==o)throw Error(l(190))}if(t.tag!==3)throw Error(l(188));return t.stateNode.current===t?n:e}function E(n){var e=n.tag;if(e===5||e===26||e===27||e===6)return n;for(n=n.child;n!==null;){if(e=E(n),e!==null)return e;n=n.sibling}return null}var O=Object.assign,T=Symbol.for("react.element"),C=Symbol.for("react.transitional.element"),D=Symbol.for("react.portal"),B=Symbol.for("react.fragment"),$=Symbol.for("react.strict_mode"),en=Symbol.for("react.profiler"),Q=Symbol.for("react.consumer"),tn=Symbol.for("react.context"),un=Symbol.for("react.forward_ref"),on=Symbol.for("react.suspense"),Y=Symbol.for("react.suspense_list"),Z=Symbol.for("react.memo"),U=Symbol.for("react.lazy"),On=Symbol.for("react.activity"),ye=Symbol.for("react.memo_cache_sentinel"),Sn=Symbol.iterator;function Mn(n){return n===null||typeof n!="object"?null:(n=Sn&&n[Sn]||n["@@iterator"],typeof n=="function"?n:null)}var oe=Symbol.for("react.client.reference");function ae(n){if(n==null)return null;if(typeof n=="function")return n.$$typeof===oe?null:n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case B:return"Fragment";case en:return"Profiler";case $:return"StrictMode";case on:return"Suspense";case Y:return"SuspenseList";case On:return"Activity"}if(typeof n=="object")switch(n.$$typeof){case D:return"Portal";case tn:return n.displayName||"Context";case Q:return(n._context.displayName||"Context")+".Consumer";case un:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case Z:return e=n.displayName||null,e!==null?e:ae(n.type)||"Memo";case U:e=n._payload,n=n._init;try{return ae(n(e))}catch{}}return null}var Pn=Array.isArray,z=i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,H=u.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,F={pending:!1,data:null,method:null,action:null},xn=[],dn=-1;function m(n){return{current:n}}function N(n){0>dn||(n.current=xn[dn],xn[dn]=null,dn--)}function L(n,e){dn++,xn[dn]=n.current,n.current=e}var K=m(null),G=m(null),J=m(null),rn=m(null);function mn(n,e){switch(L(J,e),L(G,n),L(K,null),e.nodeType){case 9:case 11:n=(n=e.documentElement)&&(n=n.namespaceURI)?Px(n):0;break;default:if(n=e.tagName,e=e.namespaceURI)e=Px(e),n=nf(e,n);else switch(n){case"svg":n=1;break;case"math":n=2;break;default:n=0}}N(K),L(K,n)}function Tn(){N(K),N(G),N(J)}function tr(n){n.memoizedState!==null&&L(rn,n);var e=K.current,t=nf(e,n.type);e!==t&&(L(G,n),L(K,t))}function ao(n){G.current===n&&(N(K),N(G)),rn.current===n&&(N(rn),Zr._currentValue=F)}var Ma,jl;function Ht(n){if(Ma===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);Ma=e&&e[1]||"",jl=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Ma+n+jl}var wa=!1;function Ra(n,e){if(!n||wa)return"";wa=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(e){var R=function(){throw Error()};if(Object.defineProperty(R.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(R,[])}catch(j){var _=j}Reflect.construct(n,[],R)}else{try{R.call()}catch(j){_=j}n.call(R.prototype)}}else{try{throw Error()}catch(j){_=j}(R=n())&&typeof R.catch=="function"&&R.catch(function(){})}}catch(j){if(j&&_&&typeof j.stack=="string")return[j.stack,_.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var a=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");a&&a.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=o.DetermineComponentFrameRoot(),x=c[0],p=c[1];if(x&&p){var v=x.split(`
`),A=p.split(`
`);for(a=o=0;o<v.length&&!v[o].includes("DetermineComponentFrameRoot");)o++;for(;a<A.length&&!A[a].includes("DetermineComponentFrameRoot");)a++;if(o===v.length||a===A.length)for(o=v.length-1,a=A.length-1;1<=o&&0<=a&&v[o]!==A[a];)a--;for(;1<=o&&0<=a;o--,a--)if(v[o]!==A[a]){if(o!==1||a!==1)do if(o--,a--,0>a||v[o]!==A[a]){var M=`
`+v[o].replace(" at new "," at ");return n.displayName&&M.includes("<anonymous>")&&(M=M.replace("<anonymous>",n.displayName)),M}while(1<=o&&0<=a);break}}}finally{wa=!1,Error.prepareStackTrace=t}return(t=n?n.displayName||n.name:"")?Ht(t):""}function A1(n,e){switch(n.tag){case 26:case 27:case 5:return Ht(n.type);case 16:return Ht("Lazy");case 13:return n.child!==e&&e!==null?Ht("Suspense Fallback"):Ht("Suspense");case 19:return Ht("SuspenseList");case 0:case 15:return Ra(n.type,!1);case 11:return Ra(n.type.render,!1);case 1:return Ra(n.type,!0);case 31:return Ht("Activity");default:return""}}function Nl(n){try{var e="",t=null;do e+=A1(n,t),t=n,n=n.return;while(n);return e}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var Da=Object.prototype.hasOwnProperty,Ua=r.unstable_scheduleCallback,Ba=r.unstable_cancelCallback,_1=r.unstable_shouldYield,E1=r.unstable_requestPaint,he=r.unstable_now,T1=r.unstable_getCurrentPriorityLevel,Cl=r.unstable_ImmediatePriority,zl=r.unstable_UserBlockingPriority,co=r.unstable_NormalPriority,j1=r.unstable_LowPriority,Ml=r.unstable_IdlePriority,N1=r.log,C1=r.unstable_setDisableYieldValue,rr=null,me=null;function ft(n){if(typeof N1=="function"&&C1(n),me&&typeof me.setStrictMode=="function")try{me.setStrictMode(rr,n)}catch{}}var de=Math.clz32?Math.clz32:w1,z1=Math.log,M1=Math.LN2;function w1(n){return n>>>=0,n===0?32:31-(z1(n)/M1|0)|0}var io=256,lo=262144,uo=4194304;function Lt(n){var e=n&42;if(e!==0)return e;switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return n&261888;case 262144:case 524288:case 1048576:case 2097152:return n&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return n&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return n}}function xo(n,e,t){var o=n.pendingLanes;if(o===0)return 0;var a=0,c=n.suspendedLanes,x=n.pingedLanes;n=n.warmLanes;var p=o&134217727;return p!==0?(o=p&~c,o!==0?a=Lt(o):(x&=p,x!==0?a=Lt(x):t||(t=p&~n,t!==0&&(a=Lt(t))))):(p=o&~c,p!==0?a=Lt(p):x!==0?a=Lt(x):t||(t=o&~n,t!==0&&(a=Lt(t)))),a===0?0:e!==0&&e!==a&&(e&c)===0&&(c=a&-a,t=e&-e,c>=t||c===32&&(t&4194048)!==0)?e:a}function or(n,e){return(n.pendingLanes&~(n.suspendedLanes&~n.pingedLanes)&e)===0}function R1(n,e){switch(n){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function wl(){var n=uo;return uo<<=1,(uo&62914560)===0&&(uo=4194304),n}function Ha(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function ar(n,e){n.pendingLanes|=e,e!==268435456&&(n.suspendedLanes=0,n.pingedLanes=0,n.warmLanes=0)}function D1(n,e,t,o,a,c){var x=n.pendingLanes;n.pendingLanes=t,n.suspendedLanes=0,n.pingedLanes=0,n.warmLanes=0,n.expiredLanes&=t,n.entangledLanes&=t,n.errorRecoveryDisabledLanes&=t,n.shellSuspendCounter=0;var p=n.entanglements,v=n.expirationTimes,A=n.hiddenUpdates;for(t=x&~t;0<t;){var M=31-de(t),R=1<<M;p[M]=0,v[M]=-1;var _=A[M];if(_!==null)for(A[M]=null,M=0;M<_.length;M++){var j=_[M];j!==null&&(j.lane&=-536870913)}t&=~R}o!==0&&Rl(n,o,0),c!==0&&a===0&&n.tag!==0&&(n.suspendedLanes|=c&~(x&~e))}function Rl(n,e,t){n.pendingLanes|=e,n.suspendedLanes&=~e;var o=31-de(e);n.entangledLanes|=e,n.entanglements[o]=n.entanglements[o]|1073741824|t&261930}function Dl(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var o=31-de(t),a=1<<o;a&e|n[o]&e&&(n[o]|=e),t&=~a}}function Ul(n,e){var t=e&-e;return t=(t&42)!==0?1:La(t),(t&(n.suspendedLanes|e))!==0?0:t}function La(n){switch(n){case 2:n=1;break;case 8:n=4;break;case 32:n=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:n=128;break;case 268435456:n=134217728;break;default:n=0}return n}function Ya(n){return n&=-n,2<n?8<n?(n&134217727)!==0?32:268435456:8:2}function Bl(){var n=H.p;return n!==0?n:(n=window.event,n===void 0?32:bf(n.type))}function Hl(n,e){var t=H.p;try{return H.p=n,e()}finally{H.p=t}}var st=Math.random().toString(36).slice(2),Fn="__reactFiber$"+st,ce="__reactProps$"+st,l0="__reactContainer$"+st,Ka="__reactEvents$"+st,U1="__reactListeners$"+st,B1="__reactHandles$"+st,Ll="__reactResources$"+st,cr="__reactMarker$"+st;function Ga(n){delete n[Fn],delete n[ce],delete n[Ka],delete n[U1],delete n[B1]}function u0(n){var e=n[Fn];if(e)return e;for(var t=n.parentNode;t;){if(e=t[l0]||t[Fn]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=lf(n);n!==null;){if(t=n[Fn])return t;n=lf(n)}return e}n=t,t=n.parentNode}return null}function x0(n){if(n=n[Fn]||n[l0]){var e=n.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return n}return null}function ir(n){var e=n.tag;if(e===5||e===26||e===27||e===6)return n.stateNode;throw Error(l(33))}function f0(n){var e=n[Ll];return e||(e=n[Ll]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function Zn(n){n[cr]=!0}var Yl=new Set,Kl={};function Yt(n,e){s0(n,e),s0(n+"Capture",e)}function s0(n,e){for(Kl[n]=e,n=0;n<e.length;n++)Yl.add(e[n])}var H1=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Gl={},Ql={};function L1(n){return Da.call(Ql,n)?!0:Da.call(Gl,n)?!1:H1.test(n)?Ql[n]=!0:(Gl[n]=!0,!1)}function fo(n,e,t){if(L1(e))if(t===null)n.removeAttribute(e);else{switch(typeof t){case"undefined":case"function":case"symbol":n.removeAttribute(e);return;case"boolean":var o=e.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){n.removeAttribute(e);return}}n.setAttribute(e,""+t)}}function so(n,e,t){if(t===null)n.removeAttribute(e);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":n.removeAttribute(e);return}n.setAttribute(e,""+t)}}function Ze(n,e,t,o){if(o===null)n.removeAttribute(t);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":n.removeAttribute(t);return}n.setAttributeNS(e,t,""+o)}}function Ae(n){switch(typeof n){case"bigint":case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Zl(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Y1(n,e,t){var o=Object.getOwnPropertyDescriptor(n.constructor.prototype,e);if(!n.hasOwnProperty(e)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var a=o.get,c=o.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return a.call(this)},set:function(x){t=""+x,c.call(this,x)}}),Object.defineProperty(n,e,{enumerable:o.enumerable}),{getValue:function(){return t},setValue:function(x){t=""+x},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function Qa(n){if(!n._valueTracker){var e=Zl(n)?"checked":"value";n._valueTracker=Y1(n,e,""+n[e])}}function Vl(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),o="";return n&&(o=Zl(n)?n.checked?"true":"false":n.value),n=o,n!==t?(e.setValue(n),!0):!1}function po(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}var K1=/[\n"\\]/g;function _e(n){return n.replace(K1,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function Za(n,e,t,o,a,c,x,p){n.name="",x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"?n.type=x:n.removeAttribute("type"),e!=null?x==="number"?(e===0&&n.value===""||n.value!=e)&&(n.value=""+Ae(e)):n.value!==""+Ae(e)&&(n.value=""+Ae(e)):x!=="submit"&&x!=="reset"||n.removeAttribute("value"),e!=null?Va(n,x,Ae(e)):t!=null?Va(n,x,Ae(t)):o!=null&&n.removeAttribute("value"),a==null&&c!=null&&(n.defaultChecked=!!c),a!=null&&(n.checked=a&&typeof a!="function"&&typeof a!="symbol"),p!=null&&typeof p!="function"&&typeof p!="symbol"&&typeof p!="boolean"?n.name=""+Ae(p):n.removeAttribute("name")}function Fl(n,e,t,o,a,c,x,p){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(n.type=c),e!=null||t!=null){if(!(c!=="submit"&&c!=="reset"||e!=null)){Qa(n);return}t=t!=null?""+Ae(t):"",e=e!=null?""+Ae(e):t,p||e===n.value||(n.value=e),n.defaultValue=e}o=o??a,o=typeof o!="function"&&typeof o!="symbol"&&!!o,n.checked=p?n.checked:!!o,n.defaultChecked=!!o,x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"&&(n.name=x),Qa(n)}function Va(n,e,t){e==="number"&&po(n.ownerDocument)===n||n.defaultValue===""+t||(n.defaultValue=""+t)}function p0(n,e,t,o){if(n=n.options,e){e={};for(var a=0;a<t.length;a++)e["$"+t[a]]=!0;for(t=0;t<n.length;t++)a=e.hasOwnProperty("$"+n[t].value),n[t].selected!==a&&(n[t].selected=a),a&&o&&(n[t].defaultSelected=!0)}else{for(t=""+Ae(t),e=null,a=0;a<n.length;a++){if(n[a].value===t){n[a].selected=!0,o&&(n[a].defaultSelected=!0);return}e!==null||n[a].disabled||(e=n[a])}e!==null&&(e.selected=!0)}}function kl(n,e,t){if(e!=null&&(e=""+Ae(e),e!==n.value&&(n.value=e),t==null)){n.defaultValue!==e&&(n.defaultValue=e);return}n.defaultValue=t!=null?""+Ae(t):""}function Jl(n,e,t,o){if(e==null){if(o!=null){if(t!=null)throw Error(l(92));if(Pn(o)){if(1<o.length)throw Error(l(93));o=o[0]}t=o}t==null&&(t=""),e=t}t=Ae(e),n.defaultValue=t,o=n.textContent,o===t&&o!==""&&o!==null&&(n.value=o),Qa(n)}function y0(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var G1=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function $l(n,e,t){var o=e.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?o?n.setProperty(e,""):e==="float"?n.cssFloat="":n[e]="":o?n.setProperty(e,t):typeof t!="number"||t===0||G1.has(e)?e==="float"?n.cssFloat=t:n[e]=(""+t).trim():n[e]=t+"px"}function Wl(n,e,t){if(e!=null&&typeof e!="object")throw Error(l(62));if(n=n.style,t!=null){for(var o in t)!t.hasOwnProperty(o)||e!=null&&e.hasOwnProperty(o)||(o.indexOf("--")===0?n.setProperty(o,""):o==="float"?n.cssFloat="":n[o]="");for(var a in e)o=e[a],e.hasOwnProperty(a)&&t[a]!==o&&$l(n,a,o)}else for(var c in e)e.hasOwnProperty(c)&&$l(n,c,e[c])}function Fa(n){if(n.indexOf("-")===-1)return!1;switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Q1=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Z1=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function yo(n){return Z1.test(""+n)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":n}function Ve(){}var ka=null;function Ja(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var h0=null,m0=null;function Il(n){var e=x0(n);if(e&&(n=e.stateNode)){var t=n[ce]||null;n:switch(n=e.stateNode,e.type){case"input":if(Za(n,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+_e(""+e)+'"][type="radio"]'),e=0;e<t.length;e++){var o=t[e];if(o!==n&&o.form===n.form){var a=o[ce]||null;if(!a)throw Error(l(90));Za(o,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(e=0;e<t.length;e++)o=t[e],o.form===n.form&&Vl(o)}break n;case"textarea":kl(n,t.value,t.defaultValue);break n;case"select":e=t.value,e!=null&&p0(n,!!t.multiple,e,!1)}}}var $a=!1;function Pl(n,e,t){if($a)return n(e,t);$a=!0;try{var o=n(e);return o}finally{if($a=!1,(h0!==null||m0!==null)&&(ta(),h0&&(e=h0,n=m0,m0=h0=null,Il(e),n)))for(e=0;e<n.length;e++)Il(n[e])}}function lr(n,e){var t=n.stateNode;if(t===null)return null;var o=t[ce]||null;if(o===null)return null;t=o[e];n:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(n=n.type,o=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!o;break n;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(l(231,e,typeof t));return t}var Fe=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Wa=!1;if(Fe)try{var ur={};Object.defineProperty(ur,"passive",{get:function(){Wa=!0}}),window.addEventListener("test",ur,ur),window.removeEventListener("test",ur,ur)}catch{Wa=!1}var pt=null,Ia=null,ho=null;function n2(){if(ho)return ho;var n,e=Ia,t=e.length,o,a="value"in pt?pt.value:pt.textContent,c=a.length;for(n=0;n<t&&e[n]===a[n];n++);var x=t-n;for(o=1;o<=x&&e[t-o]===a[c-o];o++);return ho=a.slice(n,1<o?1-o:void 0)}function mo(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function qo(){return!0}function e2(){return!1}function ie(n){function e(t,o,a,c,x){this._reactName=t,this._targetInst=a,this.type=o,this.nativeEvent=c,this.target=x,this.currentTarget=null;for(var p in n)n.hasOwnProperty(p)&&(t=n[p],this[p]=t?t(c):c[p]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?qo:e2,this.isPropagationStopped=e2,this}return O(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=qo)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=qo)},persist:function(){},isPersistent:qo}),e}var Kt={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},vo=ie(Kt),xr=O({},Kt,{view:0,detail:0}),V1=ie(xr),Pa,nc,fr,go=O({},xr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:tc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==fr&&(fr&&n.type==="mousemove"?(Pa=n.screenX-fr.screenX,nc=n.screenY-fr.screenY):nc=Pa=0,fr=n),Pa)},movementY:function(n){return"movementY"in n?n.movementY:nc}}),t2=ie(go),F1=O({},go,{dataTransfer:0}),k1=ie(F1),J1=O({},xr,{relatedTarget:0}),ec=ie(J1),$1=O({},Kt,{animationName:0,elapsedTime:0,pseudoElement:0}),W1=ie($1),I1=O({},Kt,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),P1=ie(I1),np=O({},Kt,{data:0}),r2=ie(np),ep={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},tp={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},rp={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function op(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=rp[n])?!!e[n]:!1}function tc(){return op}var ap=O({},xr,{key:function(n){if(n.key){var e=ep[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=mo(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?tp[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:tc,charCode:function(n){return n.type==="keypress"?mo(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?mo(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),cp=ie(ap),ip=O({},go,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),o2=ie(ip),lp=O({},xr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:tc}),up=ie(lp),xp=O({},Kt,{propertyName:0,elapsedTime:0,pseudoElement:0}),fp=ie(xp),sp=O({},go,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),pp=ie(sp),yp=O({},Kt,{newState:0,oldState:0}),hp=ie(yp),mp=[9,13,27,32],rc=Fe&&"CompositionEvent"in window,sr=null;Fe&&"documentMode"in document&&(sr=document.documentMode);var dp=Fe&&"TextEvent"in window&&!sr,a2=Fe&&(!rc||sr&&8<sr&&11>=sr),c2=" ",i2=!1;function l2(n,e){switch(n){case"keyup":return mp.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function u2(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var d0=!1;function qp(n,e){switch(n){case"compositionend":return u2(e);case"keypress":return e.which!==32?null:(i2=!0,c2);case"textInput":return n=e.data,n===c2&&i2?null:n;default:return null}}function vp(n,e){if(d0)return n==="compositionend"||!rc&&l2(n,e)?(n=n2(),ho=Ia=pt=null,d0=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return a2&&e.locale!=="ko"?null:e.data;default:return null}}var gp={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function x2(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!gp[n.type]:e==="textarea"}function f2(n,e,t,o){h0?m0?m0.push(o):m0=[o]:h0=o,e=ua(e,"onChange"),0<e.length&&(t=new vo("onChange","change",null,t,o),n.push({event:t,listeners:e}))}var pr=null,yr=null;function Op(n){Fx(n,0)}function Oo(n){var e=ir(n);if(Vl(e))return n}function s2(n,e){if(n==="change")return e}var p2=!1;if(Fe){var oc;if(Fe){var ac="oninput"in document;if(!ac){var y2=document.createElement("div");y2.setAttribute("oninput","return;"),ac=typeof y2.oninput=="function"}oc=ac}else oc=!1;p2=oc&&(!document.documentMode||9<document.documentMode)}function h2(){pr&&(pr.detachEvent("onpropertychange",m2),yr=pr=null)}function m2(n){if(n.propertyName==="value"&&Oo(yr)){var e=[];f2(e,yr,n,Ja(n)),Pl(Op,e)}}function Sp(n,e,t){n==="focusin"?(h2(),pr=e,yr=t,pr.attachEvent("onpropertychange",m2)):n==="focusout"&&h2()}function Xp(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Oo(yr)}function bp(n,e){if(n==="click")return Oo(e)}function Ap(n,e){if(n==="input"||n==="change")return Oo(e)}function _p(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var qe=typeof Object.is=="function"?Object.is:_p;function hr(n,e){if(qe(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),o=Object.keys(e);if(t.length!==o.length)return!1;for(o=0;o<t.length;o++){var a=t[o];if(!Da.call(e,a)||!qe(n[a],e[a]))return!1}return!0}function d2(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function q2(n,e){var t=d2(n);n=0;for(var o;t;){if(t.nodeType===3){if(o=n+t.textContent.length,n<=e&&o>=e)return{node:t,offset:e-n};n=o}n:{for(;t;){if(t.nextSibling){t=t.nextSibling;break n}t=t.parentNode}t=void 0}t=d2(t)}}function v2(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?v2(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function g2(n){n=n!=null&&n.ownerDocument!=null&&n.ownerDocument.defaultView!=null?n.ownerDocument.defaultView:window;for(var e=po(n.document);e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=po(n.document)}return e}function cc(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}var Ep=Fe&&"documentMode"in document&&11>=document.documentMode,q0=null,ic=null,mr=null,lc=!1;function O2(n,e,t){var o=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;lc||q0==null||q0!==po(o)||(o=q0,"selectionStart"in o&&cc(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),mr&&hr(mr,o)||(mr=o,o=ua(ic,"onSelect"),0<o.length&&(e=new vo("onSelect","select",null,e,t),n.push({event:e,listeners:o}),e.target=q0)))}function Gt(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var v0={animationend:Gt("Animation","AnimationEnd"),animationiteration:Gt("Animation","AnimationIteration"),animationstart:Gt("Animation","AnimationStart"),transitionrun:Gt("Transition","TransitionRun"),transitionstart:Gt("Transition","TransitionStart"),transitioncancel:Gt("Transition","TransitionCancel"),transitionend:Gt("Transition","TransitionEnd")},uc={},S2={};Fe&&(S2=document.createElement("div").style,"AnimationEvent"in window||(delete v0.animationend.animation,delete v0.animationiteration.animation,delete v0.animationstart.animation),"TransitionEvent"in window||delete v0.transitionend.transition);function Qt(n){if(uc[n])return uc[n];if(!v0[n])return n;var e=v0[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in S2)return uc[n]=e[t];return n}var X2=Qt("animationend"),b2=Qt("animationiteration"),A2=Qt("animationstart"),Tp=Qt("transitionrun"),jp=Qt("transitionstart"),Np=Qt("transitioncancel"),_2=Qt("transitionend"),E2=new Map,xc="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");xc.push("scrollEnd");function De(n,e){E2.set(n,e),Yt(e,[n])}var So=typeof reportError=="function"?reportError:function(n){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof n=="object"&&n!==null&&typeof n.message=="string"?String(n.message):String(n),error:n});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",n);return}console.error(n)},Ee=[],g0=0,fc=0;function Xo(){for(var n=g0,e=fc=g0=0;e<n;){var t=Ee[e];Ee[e++]=null;var o=Ee[e];Ee[e++]=null;var a=Ee[e];Ee[e++]=null;var c=Ee[e];if(Ee[e++]=null,o!==null&&a!==null){var x=o.pending;x===null?a.next=a:(a.next=x.next,x.next=a),o.pending=a}c!==0&&T2(t,a,c)}}function bo(n,e,t,o){Ee[g0++]=n,Ee[g0++]=e,Ee[g0++]=t,Ee[g0++]=o,fc|=o,n.lanes|=o,n=n.alternate,n!==null&&(n.lanes|=o)}function sc(n,e,t,o){return bo(n,e,t,o),Ao(n)}function Zt(n,e){return bo(n,null,null,e),Ao(n)}function T2(n,e,t){n.lanes|=t;var o=n.alternate;o!==null&&(o.lanes|=t);for(var a=!1,c=n.return;c!==null;)c.childLanes|=t,o=c.alternate,o!==null&&(o.childLanes|=t),c.tag===22&&(n=c.stateNode,n===null||n._visibility&1||(a=!0)),n=c,c=c.return;return n.tag===3?(c=n.stateNode,a&&e!==null&&(a=31-de(t),n=c.hiddenUpdates,o=n[a],o===null?n[a]=[e]:o.push(e),e.lane=t|536870912),c):null}function Ao(n){if(50<Br)throw Br=0,Oi=null,Error(l(185));for(var e=n.return;e!==null;)n=e,e=n.return;return n.tag===3?n.stateNode:null}var O0={};function Cp(n,e,t,o){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ve(n,e,t,o){return new Cp(n,e,t,o)}function pc(n){return n=n.prototype,!(!n||!n.isReactComponent)}function ke(n,e){var t=n.alternate;return t===null?(t=ve(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&65011712,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t.refCleanup=n.refCleanup,t}function j2(n,e){n.flags&=65011714;var t=n.alternate;return t===null?(n.childLanes=0,n.lanes=e,n.child=null,n.subtreeFlags=0,n.memoizedProps=null,n.memoizedState=null,n.updateQueue=null,n.dependencies=null,n.stateNode=null):(n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.subtreeFlags=0,n.deletions=null,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,n.type=t.type,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n}function _o(n,e,t,o,a,c){var x=0;if(o=n,typeof n=="function")pc(n)&&(x=1);else if(typeof n=="string")x=Dy(n,t,K.current)?26:n==="html"||n==="head"||n==="body"?27:5;else n:switch(n){case On:return n=ve(31,t,e,a),n.elementType=On,n.lanes=c,n;case B:return Vt(t.children,a,c,e);case $:x=8,a|=24;break;case en:return n=ve(12,t,e,a|2),n.elementType=en,n.lanes=c,n;case on:return n=ve(13,t,e,a),n.elementType=on,n.lanes=c,n;case Y:return n=ve(19,t,e,a),n.elementType=Y,n.lanes=c,n;default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case tn:x=10;break n;case Q:x=9;break n;case un:x=11;break n;case Z:x=14;break n;case U:x=16,o=null;break n}x=29,t=Error(l(130,n===null?"null":typeof n,"")),o=null}return e=ve(x,t,e,a),e.elementType=n,e.type=o,e.lanes=c,e}function Vt(n,e,t,o){return n=ve(7,n,o,e),n.lanes=t,n}function yc(n,e,t){return n=ve(6,n,null,e),n.lanes=t,n}function N2(n){var e=ve(18,null,null,0);return e.stateNode=n,e}function hc(n,e,t){return e=ve(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}var C2=new WeakMap;function Te(n,e){if(typeof n=="object"&&n!==null){var t=C2.get(n);return t!==void 0?t:(e={value:n,source:e,stack:Nl(e)},C2.set(n,e),e)}return{value:n,source:e,stack:Nl(e)}}var S0=[],X0=0,Eo=null,dr=0,je=[],Ne=0,yt=null,Le=1,Ye="";function Je(n,e){S0[X0++]=dr,S0[X0++]=Eo,Eo=n,dr=e}function z2(n,e,t){je[Ne++]=Le,je[Ne++]=Ye,je[Ne++]=yt,yt=n;var o=Le;n=Ye;var a=32-de(o)-1;o&=~(1<<a),t+=1;var c=32-de(e)+a;if(30<c){var x=a-a%5;c=(o&(1<<x)-1).toString(32),o>>=x,a-=x,Le=1<<32-de(e)+a|t<<a|o,Ye=c+n}else Le=1<<c|t<<a|o,Ye=n}function mc(n){n.return!==null&&(Je(n,1),z2(n,1,0))}function dc(n){for(;n===Eo;)Eo=S0[--X0],S0[X0]=null,dr=S0[--X0],S0[X0]=null;for(;n===yt;)yt=je[--Ne],je[Ne]=null,Ye=je[--Ne],je[Ne]=null,Le=je[--Ne],je[Ne]=null}function M2(n,e){je[Ne++]=Le,je[Ne++]=Ye,je[Ne++]=yt,Le=e.id,Ye=e.overflow,yt=n}var kn=null,Nn=null,hn=!1,ht=null,Ce=!1,qc=Error(l(519));function mt(n){var e=Error(l(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw qr(Te(e,n)),qc}function w2(n){var e=n.stateNode,t=n.type,o=n.memoizedProps;switch(e[Fn]=n,e[ce]=o,t){case"dialog":sn("cancel",e),sn("close",e);break;case"iframe":case"object":case"embed":sn("load",e);break;case"video":case"audio":for(t=0;t<Lr.length;t++)sn(Lr[t],e);break;case"source":sn("error",e);break;case"img":case"image":case"link":sn("error",e),sn("load",e);break;case"details":sn("toggle",e);break;case"input":sn("invalid",e),Fl(e,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":sn("invalid",e);break;case"textarea":sn("invalid",e),Jl(e,o.value,o.defaultValue,o.children)}t=o.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||e.textContent===""+t||o.suppressHydrationWarning===!0||Wx(e.textContent,t)?(o.popover!=null&&(sn("beforetoggle",e),sn("toggle",e)),o.onScroll!=null&&sn("scroll",e),o.onScrollEnd!=null&&sn("scrollend",e),o.onClick!=null&&(e.onclick=Ve),e=!0):e=!1,e||mt(n,!0)}function R2(n){for(kn=n.return;kn;)switch(kn.tag){case 5:case 31:case 13:Ce=!1;return;case 27:case 3:Ce=!0;return;default:kn=kn.return}}function b0(n){if(n!==kn)return!1;if(!hn)return R2(n),hn=!0,!1;var e=n.tag,t;if((t=e!==3&&e!==27)&&((t=e===5)&&(t=n.type,t=!(t!=="form"&&t!=="button")||Di(n.type,n.memoizedProps)),t=!t),t&&Nn&&mt(n),R2(n),e===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(l(317));Nn=cf(n)}else if(e===31){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(l(317));Nn=cf(n)}else e===27?(e=Nn,Nt(n.type)?(n=Yi,Yi=null,Nn=n):Nn=e):Nn=kn?Me(n.stateNode.nextSibling):null;return!0}function Ft(){Nn=kn=null,hn=!1}function vc(){var n=ht;return n!==null&&(fe===null?fe=n:fe.push.apply(fe,n),ht=null),n}function qr(n){ht===null?ht=[n]:ht.push(n)}var gc=m(null),kt=null,$e=null;function dt(n,e,t){L(gc,e._currentValue),e._currentValue=t}function We(n){n._currentValue=gc.current,N(gc)}function Oc(n,e,t){for(;n!==null;){var o=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,o!==null&&(o.childLanes|=e)):o!==null&&(o.childLanes&e)!==e&&(o.childLanes|=e),n===t)break;n=n.return}}function Sc(n,e,t,o){var a=n.child;for(a!==null&&(a.return=n);a!==null;){var c=a.dependencies;if(c!==null){var x=a.child;c=c.firstContext;n:for(;c!==null;){var p=c;c=a;for(var v=0;v<e.length;v++)if(p.context===e[v]){c.lanes|=t,p=c.alternate,p!==null&&(p.lanes|=t),Oc(c.return,t,n),o||(x=null);break n}c=p.next}}else if(a.tag===18){if(x=a.return,x===null)throw Error(l(341));x.lanes|=t,c=x.alternate,c!==null&&(c.lanes|=t),Oc(x,t,n),x=null}else x=a.child;if(x!==null)x.return=a;else for(x=a;x!==null;){if(x===n){x=null;break}if(a=x.sibling,a!==null){a.return=x.return,x=a;break}x=x.return}a=x}}function A0(n,e,t,o){n=null;for(var a=e,c=!1;a!==null;){if(!c){if((a.flags&524288)!==0)c=!0;else if((a.flags&262144)!==0)break}if(a.tag===10){var x=a.alternate;if(x===null)throw Error(l(387));if(x=x.memoizedProps,x!==null){var p=a.type;qe(a.pendingProps.value,x.value)||(n!==null?n.push(p):n=[p])}}else if(a===rn.current){if(x=a.alternate,x===null)throw Error(l(387));x.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(n!==null?n.push(Zr):n=[Zr])}a=a.return}n!==null&&Sc(e,n,t,o),e.flags|=262144}function To(n){for(n=n.firstContext;n!==null;){if(!qe(n.context._currentValue,n.memoizedValue))return!0;n=n.next}return!1}function Jt(n){kt=n,$e=null,n=n.dependencies,n!==null&&(n.firstContext=null)}function Jn(n){return D2(kt,n)}function jo(n,e){return kt===null&&Jt(n),D2(n,e)}function D2(n,e){var t=e._currentValue;if(e={context:e,memoizedValue:t,next:null},$e===null){if(n===null)throw Error(l(308));$e=e,n.dependencies={lanes:0,firstContext:e},n.flags|=524288}else $e=$e.next=e;return t}var zp=typeof AbortController<"u"?AbortController:function(){var n=[],e=this.signal={aborted:!1,addEventListener:function(t,o){n.push(o)}};this.abort=function(){e.aborted=!0,n.forEach(function(t){return t()})}},Mp=r.unstable_scheduleCallback,wp=r.unstable_NormalPriority,Bn={$$typeof:tn,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Xc(){return{controller:new zp,data:new Map,refCount:0}}function vr(n){n.refCount--,n.refCount===0&&Mp(wp,function(){n.controller.abort()})}var gr=null,bc=0,_0=0,E0=null;function Rp(n,e){if(gr===null){var t=gr=[];bc=0,_0=Ei(),E0={status:"pending",value:void 0,then:function(o){t.push(o)}}}return bc++,e.then(U2,U2),e}function U2(){if(--bc===0&&gr!==null){E0!==null&&(E0.status="fulfilled");var n=gr;gr=null,_0=0,E0=null;for(var e=0;e<n.length;e++)(0,n[e])()}}function Dp(n,e){var t=[],o={status:"pending",value:null,reason:null,then:function(a){t.push(a)}};return n.then(function(){o.status="fulfilled",o.value=e;for(var a=0;a<t.length;a++)(0,t[a])(e)},function(a){for(o.status="rejected",o.reason=a,a=0;a<t.length;a++)(0,t[a])(void 0)}),o}var B2=z.S;z.S=function(n,e){Ox=he(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&Rp(n,e),B2!==null&&B2(n,e)};var $t=m(null);function Ac(){var n=$t.current;return n!==null?n:jn.pooledCache}function No(n,e){e===null?L($t,$t.current):L($t,e.pool)}function H2(){var n=Ac();return n===null?null:{parent:Bn._currentValue,pool:n}}var T0=Error(l(460)),_c=Error(l(474)),Co=Error(l(542)),zo={then:function(){}};function L2(n){return n=n.status,n==="fulfilled"||n==="rejected"}function Y2(n,e,t){switch(t=n[t],t===void 0?n.push(e):t!==e&&(e.then(Ve,Ve),e=t),e.status){case"fulfilled":return e.value;case"rejected":throw n=e.reason,G2(n),n;default:if(typeof e.status=="string")e.then(Ve,Ve);else{if(n=jn,n!==null&&100<n.shellSuspendCounter)throw Error(l(482));n=e,n.status="pending",n.then(function(o){if(e.status==="pending"){var a=e;a.status="fulfilled",a.value=o}},function(o){if(e.status==="pending"){var a=e;a.status="rejected",a.reason=o}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw n=e.reason,G2(n),n}throw It=e,T0}}function Wt(n){try{var e=n._init;return e(n._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(It=t,T0):t}}var It=null;function K2(){if(It===null)throw Error(l(459));var n=It;return It=null,n}function G2(n){if(n===T0||n===Co)throw Error(l(483))}var j0=null,Or=0;function Mo(n){var e=Or;return Or+=1,j0===null&&(j0=[]),Y2(j0,n,e)}function Sr(n,e){e=e.props.ref,n.ref=e!==void 0?e:null}function wo(n,e){throw e.$$typeof===T?Error(l(525)):(n=Object.prototype.toString.call(e),Error(l(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n)))}function Q2(n){function e(X,S){if(n){var b=X.deletions;b===null?(X.deletions=[S],X.flags|=16):b.push(S)}}function t(X,S){if(!n)return null;for(;S!==null;)e(X,S),S=S.sibling;return null}function o(X){for(var S=new Map;X!==null;)X.key!==null?S.set(X.key,X):S.set(X.index,X),X=X.sibling;return S}function a(X,S){return X=ke(X,S),X.index=0,X.sibling=null,X}function c(X,S,b){return X.index=b,n?(b=X.alternate,b!==null?(b=b.index,b<S?(X.flags|=67108866,S):b):(X.flags|=67108866,S)):(X.flags|=1048576,S)}function x(X){return n&&X.alternate===null&&(X.flags|=67108866),X}function p(X,S,b,w){return S===null||S.tag!==6?(S=yc(b,X.mode,w),S.return=X,S):(S=a(S,b),S.return=X,S)}function v(X,S,b,w){var P=b.type;return P===B?M(X,S,b.props.children,w,b.key):S!==null&&(S.elementType===P||typeof P=="object"&&P!==null&&P.$$typeof===U&&Wt(P)===S.type)?(S=a(S,b.props),Sr(S,b),S.return=X,S):(S=_o(b.type,b.key,b.props,null,X.mode,w),Sr(S,b),S.return=X,S)}function A(X,S,b,w){return S===null||S.tag!==4||S.stateNode.containerInfo!==b.containerInfo||S.stateNode.implementation!==b.implementation?(S=hc(b,X.mode,w),S.return=X,S):(S=a(S,b.children||[]),S.return=X,S)}function M(X,S,b,w,P){return S===null||S.tag!==7?(S=Vt(b,X.mode,w,P),S.return=X,S):(S=a(S,b),S.return=X,S)}function R(X,S,b){if(typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint")return S=yc(""+S,X.mode,b),S.return=X,S;if(typeof S=="object"&&S!==null){switch(S.$$typeof){case C:return b=_o(S.type,S.key,S.props,null,X.mode,b),Sr(b,S),b.return=X,b;case D:return S=hc(S,X.mode,b),S.return=X,S;case U:return S=Wt(S),R(X,S,b)}if(Pn(S)||Mn(S))return S=Vt(S,X.mode,b,null),S.return=X,S;if(typeof S.then=="function")return R(X,Mo(S),b);if(S.$$typeof===tn)return R(X,jo(X,S),b);wo(X,S)}return null}function _(X,S,b,w){var P=S!==null?S.key:null;if(typeof b=="string"&&b!==""||typeof b=="number"||typeof b=="bigint")return P!==null?null:p(X,S,""+b,w);if(typeof b=="object"&&b!==null){switch(b.$$typeof){case C:return b.key===P?v(X,S,b,w):null;case D:return b.key===P?A(X,S,b,w):null;case U:return b=Wt(b),_(X,S,b,w)}if(Pn(b)||Mn(b))return P!==null?null:M(X,S,b,w,null);if(typeof b.then=="function")return _(X,S,Mo(b),w);if(b.$$typeof===tn)return _(X,S,jo(X,b),w);wo(X,b)}return null}function j(X,S,b,w,P){if(typeof w=="string"&&w!==""||typeof w=="number"||typeof w=="bigint")return X=X.get(b)||null,p(S,X,""+w,P);if(typeof w=="object"&&w!==null){switch(w.$$typeof){case C:return X=X.get(w.key===null?b:w.key)||null,v(S,X,w,P);case D:return X=X.get(w.key===null?b:w.key)||null,A(S,X,w,P);case U:return w=Wt(w),j(X,S,b,w,P)}if(Pn(w)||Mn(w))return X=X.get(b)||null,M(S,X,w,P,null);if(typeof w.then=="function")return j(X,S,b,Mo(w),P);if(w.$$typeof===tn)return j(X,S,b,jo(S,w),P);wo(S,w)}return null}function V(X,S,b,w){for(var P=null,qn=null,k=S,ln=S=0,yn=null;k!==null&&ln<b.length;ln++){k.index>ln?(yn=k,k=null):yn=k.sibling;var vn=_(X,k,b[ln],w);if(vn===null){k===null&&(k=yn);break}n&&k&&vn.alternate===null&&e(X,k),S=c(vn,S,ln),qn===null?P=vn:qn.sibling=vn,qn=vn,k=yn}if(ln===b.length)return t(X,k),hn&&Je(X,ln),P;if(k===null){for(;ln<b.length;ln++)k=R(X,b[ln],w),k!==null&&(S=c(k,S,ln),qn===null?P=k:qn.sibling=k,qn=k);return hn&&Je(X,ln),P}for(k=o(k);ln<b.length;ln++)yn=j(k,X,ln,b[ln],w),yn!==null&&(n&&yn.alternate!==null&&k.delete(yn.key===null?ln:yn.key),S=c(yn,S,ln),qn===null?P=yn:qn.sibling=yn,qn=yn);return n&&k.forEach(function(Rt){return e(X,Rt)}),hn&&Je(X,ln),P}function nn(X,S,b,w){if(b==null)throw Error(l(151));for(var P=null,qn=null,k=S,ln=S=0,yn=null,vn=b.next();k!==null&&!vn.done;ln++,vn=b.next()){k.index>ln?(yn=k,k=null):yn=k.sibling;var Rt=_(X,k,vn.value,w);if(Rt===null){k===null&&(k=yn);break}n&&k&&Rt.alternate===null&&e(X,k),S=c(Rt,S,ln),qn===null?P=Rt:qn.sibling=Rt,qn=Rt,k=yn}if(vn.done)return t(X,k),hn&&Je(X,ln),P;if(k===null){for(;!vn.done;ln++,vn=b.next())vn=R(X,vn.value,w),vn!==null&&(S=c(vn,S,ln),qn===null?P=vn:qn.sibling=vn,qn=vn);return hn&&Je(X,ln),P}for(k=o(k);!vn.done;ln++,vn=b.next())vn=j(k,X,ln,vn.value,w),vn!==null&&(n&&vn.alternate!==null&&k.delete(vn.key===null?ln:vn.key),S=c(vn,S,ln),qn===null?P=vn:qn.sibling=vn,qn=vn);return n&&k.forEach(function(Fy){return e(X,Fy)}),hn&&Je(X,ln),P}function En(X,S,b,w){if(typeof b=="object"&&b!==null&&b.type===B&&b.key===null&&(b=b.props.children),typeof b=="object"&&b!==null){switch(b.$$typeof){case C:n:{for(var P=b.key;S!==null;){if(S.key===P){if(P=b.type,P===B){if(S.tag===7){t(X,S.sibling),w=a(S,b.props.children),w.return=X,X=w;break n}}else if(S.elementType===P||typeof P=="object"&&P!==null&&P.$$typeof===U&&Wt(P)===S.type){t(X,S.sibling),w=a(S,b.props),Sr(w,b),w.return=X,X=w;break n}t(X,S);break}else e(X,S);S=S.sibling}b.type===B?(w=Vt(b.props.children,X.mode,w,b.key),w.return=X,X=w):(w=_o(b.type,b.key,b.props,null,X.mode,w),Sr(w,b),w.return=X,X=w)}return x(X);case D:n:{for(P=b.key;S!==null;){if(S.key===P)if(S.tag===4&&S.stateNode.containerInfo===b.containerInfo&&S.stateNode.implementation===b.implementation){t(X,S.sibling),w=a(S,b.children||[]),w.return=X,X=w;break n}else{t(X,S);break}else e(X,S);S=S.sibling}w=hc(b,X.mode,w),w.return=X,X=w}return x(X);case U:return b=Wt(b),En(X,S,b,w)}if(Pn(b))return V(X,S,b,w);if(Mn(b)){if(P=Mn(b),typeof P!="function")throw Error(l(150));return b=P.call(b),nn(X,S,b,w)}if(typeof b.then=="function")return En(X,S,Mo(b),w);if(b.$$typeof===tn)return En(X,S,jo(X,b),w);wo(X,b)}return typeof b=="string"&&b!==""||typeof b=="number"||typeof b=="bigint"?(b=""+b,S!==null&&S.tag===6?(t(X,S.sibling),w=a(S,b),w.return=X,X=w):(t(X,S),w=yc(b,X.mode,w),w.return=X,X=w),x(X)):t(X,S)}return function(X,S,b,w){try{Or=0;var P=En(X,S,b,w);return j0=null,P}catch(k){if(k===T0||k===Co)throw k;var qn=ve(29,k,null,X.mode);return qn.lanes=w,qn.return=X,qn}finally{}}}var Pt=Q2(!0),Z2=Q2(!1),qt=!1;function Ec(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Tc(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,callbacks:null})}function vt(n){return{lane:n,tag:0,payload:null,callback:null,next:null}}function gt(n,e,t){var o=n.updateQueue;if(o===null)return null;if(o=o.shared,(gn&2)!==0){var a=o.pending;return a===null?e.next=e:(e.next=a.next,a.next=e),o.pending=e,e=Ao(n),T2(n,null,t),e}return bo(n,o,e,t),Ao(n)}function Xr(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194048)!==0)){var o=e.lanes;o&=n.pendingLanes,t|=o,e.lanes=t,Dl(n,t)}}function jc(n,e){var t=n.updateQueue,o=n.alternate;if(o!==null&&(o=o.updateQueue,t===o)){var a=null,c=null;if(t=t.firstBaseUpdate,t!==null){do{var x={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};c===null?a=c=x:c=c.next=x,t=t.next}while(t!==null);c===null?a=c=e:c=c.next=e}else a=c=e;t={baseState:o.baseState,firstBaseUpdate:a,lastBaseUpdate:c,shared:o.shared,callbacks:o.callbacks},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}var Nc=!1;function br(){if(Nc){var n=E0;if(n!==null)throw n}}function Ar(n,e,t,o){Nc=!1;var a=n.updateQueue;qt=!1;var c=a.firstBaseUpdate,x=a.lastBaseUpdate,p=a.shared.pending;if(p!==null){a.shared.pending=null;var v=p,A=v.next;v.next=null,x===null?c=A:x.next=A,x=v;var M=n.alternate;M!==null&&(M=M.updateQueue,p=M.lastBaseUpdate,p!==x&&(p===null?M.firstBaseUpdate=A:p.next=A,M.lastBaseUpdate=v))}if(c!==null){var R=a.baseState;x=0,M=A=v=null,p=c;do{var _=p.lane&-536870913,j=_!==p.lane;if(j?(pn&_)===_:(o&_)===_){_!==0&&_===_0&&(Nc=!0),M!==null&&(M=M.next={lane:0,tag:p.tag,payload:p.payload,callback:null,next:null});n:{var V=n,nn=p;_=e;var En=t;switch(nn.tag){case 1:if(V=nn.payload,typeof V=="function"){R=V.call(En,R,_);break n}R=V;break n;case 3:V.flags=V.flags&-65537|128;case 0:if(V=nn.payload,_=typeof V=="function"?V.call(En,R,_):V,_==null)break n;R=O({},R,_);break n;case 2:qt=!0}}_=p.callback,_!==null&&(n.flags|=64,j&&(n.flags|=8192),j=a.callbacks,j===null?a.callbacks=[_]:j.push(_))}else j={lane:_,tag:p.tag,payload:p.payload,callback:p.callback,next:null},M===null?(A=M=j,v=R):M=M.next=j,x|=_;if(p=p.next,p===null){if(p=a.shared.pending,p===null)break;j=p,p=j.next,j.next=null,a.lastBaseUpdate=j,a.shared.pending=null}}while(!0);M===null&&(v=R),a.baseState=v,a.firstBaseUpdate=A,a.lastBaseUpdate=M,c===null&&(a.shared.lanes=0),At|=x,n.lanes=x,n.memoizedState=R}}function V2(n,e){if(typeof n!="function")throw Error(l(191,n));n.call(e)}function F2(n,e){var t=n.callbacks;if(t!==null)for(n.callbacks=null,n=0;n<t.length;n++)V2(t[n],e)}var N0=m(null),Ro=m(0);function k2(n,e){n=ct,L(Ro,n),L(N0,e),ct=n|e.baseLanes}function Cc(){L(Ro,ct),L(N0,N0.current)}function zc(){ct=Ro.current,N(N0),N(Ro)}var ge=m(null),ze=null;function Ot(n){var e=n.alternate;L(Dn,Dn.current&1),L(ge,n),ze===null&&(e===null||N0.current!==null||e.memoizedState!==null)&&(ze=n)}function Mc(n){L(Dn,Dn.current),L(ge,n),ze===null&&(ze=n)}function J2(n){n.tag===22?(L(Dn,Dn.current),L(ge,n),ze===null&&(ze=n)):St()}function St(){L(Dn,Dn.current),L(ge,ge.current)}function Oe(n){N(ge),ze===n&&(ze=null),N(Dn)}var Dn=m(0);function Do(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||Hi(t)||Li(t)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Ie=0,cn=null,An=null,Hn=null,Uo=!1,C0=!1,n0=!1,Bo=0,_r=0,z0=null,Up=0;function wn(){throw Error(l(321))}function wc(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!qe(n[t],e[t]))return!1;return!0}function Rc(n,e,t,o,a,c){return Ie=c,cn=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,z.H=n===null||n.memoizedState===null?zu:$c,n0=!1,c=t(o,a),n0=!1,C0&&(c=W2(e,t,o,a)),$2(n),c}function $2(n){z.H=jr;var e=An!==null&&An.next!==null;if(Ie=0,Hn=An=cn=null,Uo=!1,_r=0,z0=null,e)throw Error(l(300));n===null||Ln||(n=n.dependencies,n!==null&&To(n)&&(Ln=!0))}function W2(n,e,t,o){cn=n;var a=0;do{if(C0&&(z0=null),_r=0,C0=!1,25<=a)throw Error(l(301));if(a+=1,Hn=An=null,n.updateQueue!=null){var c=n.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}z.H=Mu,c=e(t,o)}while(C0);return c}function Bp(){var n=z.H,e=n.useState()[0];return e=typeof e.then=="function"?Er(e):e,n=n.useState()[0],(An!==null?An.memoizedState:null)!==n&&(cn.flags|=1024),e}function Dc(){var n=Bo!==0;return Bo=0,n}function Uc(n,e,t){e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~t}function Bc(n){if(Uo){for(n=n.memoizedState;n!==null;){var e=n.queue;e!==null&&(e.pending=null),n=n.next}Uo=!1}Ie=0,Hn=An=cn=null,C0=!1,_r=Bo=0,z0=null}function te(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Hn===null?cn.memoizedState=Hn=n:Hn=Hn.next=n,Hn}function Un(){if(An===null){var n=cn.alternate;n=n!==null?n.memoizedState:null}else n=An.next;var e=Hn===null?cn.memoizedState:Hn.next;if(e!==null)Hn=e,An=n;else{if(n===null)throw cn.alternate===null?Error(l(467)):Error(l(310));An=n,n={memoizedState:An.memoizedState,baseState:An.baseState,baseQueue:An.baseQueue,queue:An.queue,next:null},Hn===null?cn.memoizedState=Hn=n:Hn=Hn.next=n}return Hn}function Ho(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Er(n){var e=_r;return _r+=1,z0===null&&(z0=[]),n=Y2(z0,n,e),e=cn,(Hn===null?e.memoizedState:Hn.next)===null&&(e=e.alternate,z.H=e===null||e.memoizedState===null?zu:$c),n}function Lo(n){if(n!==null&&typeof n=="object"){if(typeof n.then=="function")return Er(n);if(n.$$typeof===tn)return Jn(n)}throw Error(l(438,String(n)))}function Hc(n){var e=null,t=cn.updateQueue;if(t!==null&&(e=t.memoCache),e==null){var o=cn.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(e={data:o.data.map(function(a){return a.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),t===null&&(t=Ho(),cn.updateQueue=t),t.memoCache=e,t=e.data[e.index],t===void 0)for(t=e.data[e.index]=Array(n),o=0;o<n;o++)t[o]=ye;return e.index++,t}function Pe(n,e){return typeof e=="function"?e(n):e}function Yo(n){var e=Un();return Lc(e,An,n)}function Lc(n,e,t){var o=n.queue;if(o===null)throw Error(l(311));o.lastRenderedReducer=t;var a=n.baseQueue,c=o.pending;if(c!==null){if(a!==null){var x=a.next;a.next=c.next,c.next=x}e.baseQueue=a=c,o.pending=null}if(c=n.baseState,a===null)n.memoizedState=c;else{e=a.next;var p=x=null,v=null,A=e,M=!1;do{var R=A.lane&-536870913;if(R!==A.lane?(pn&R)===R:(Ie&R)===R){var _=A.revertLane;if(_===0)v!==null&&(v=v.next={lane:0,revertLane:0,gesture:null,action:A.action,hasEagerState:A.hasEagerState,eagerState:A.eagerState,next:null}),R===_0&&(M=!0);else if((Ie&_)===_){A=A.next,_===_0&&(M=!0);continue}else R={lane:0,revertLane:A.revertLane,gesture:null,action:A.action,hasEagerState:A.hasEagerState,eagerState:A.eagerState,next:null},v===null?(p=v=R,x=c):v=v.next=R,cn.lanes|=_,At|=_;R=A.action,n0&&t(c,R),c=A.hasEagerState?A.eagerState:t(c,R)}else _={lane:R,revertLane:A.revertLane,gesture:A.gesture,action:A.action,hasEagerState:A.hasEagerState,eagerState:A.eagerState,next:null},v===null?(p=v=_,x=c):v=v.next=_,cn.lanes|=R,At|=R;A=A.next}while(A!==null&&A!==e);if(v===null?x=c:v.next=p,!qe(c,n.memoizedState)&&(Ln=!0,M&&(t=E0,t!==null)))throw t;n.memoizedState=c,n.baseState=x,n.baseQueue=v,o.lastRenderedState=c}return a===null&&(o.lanes=0),[n.memoizedState,o.dispatch]}function Yc(n){var e=Un(),t=e.queue;if(t===null)throw Error(l(311));t.lastRenderedReducer=n;var o=t.dispatch,a=t.pending,c=e.memoizedState;if(a!==null){t.pending=null;var x=a=a.next;do c=n(c,x.action),x=x.next;while(x!==a);qe(c,e.memoizedState)||(Ln=!0),e.memoizedState=c,e.baseQueue===null&&(e.baseState=c),t.lastRenderedState=c}return[c,o]}function I2(n,e,t){var o=cn,a=Un(),c=hn;if(c){if(t===void 0)throw Error(l(407));t=t()}else t=e();var x=!qe((An||a).memoizedState,t);if(x&&(a.memoizedState=t,Ln=!0),a=a.queue,Qc(eu.bind(null,o,a,n),[n]),a.getSnapshot!==e||x||Hn!==null&&Hn.memoizedState.tag&1){if(o.flags|=2048,M0(9,{destroy:void 0},nu.bind(null,o,a,t,e),null),jn===null)throw Error(l(349));c||(Ie&127)!==0||P2(o,e,t)}return t}function P2(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=cn.updateQueue,e===null?(e=Ho(),cn.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function nu(n,e,t,o){e.value=t,e.getSnapshot=o,tu(e)&&ru(n)}function eu(n,e,t){return t(function(){tu(e)&&ru(n)})}function tu(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!qe(n,t)}catch{return!0}}function ru(n){var e=Zt(n,2);e!==null&&se(e,n,2)}function Kc(n){var e=te();if(typeof n=="function"){var t=n;if(n=t(),n0){ft(!0);try{t()}finally{ft(!1)}}}return e.memoizedState=e.baseState=n,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Pe,lastRenderedState:n},e}function ou(n,e,t,o){return n.baseState=t,Lc(n,An,typeof o=="function"?o:Pe)}function Hp(n,e,t,o,a){if(Qo(n))throw Error(l(485));if(n=e.action,n!==null){var c={payload:a,action:n,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(x){c.listeners.push(x)}};z.T!==null?t(!0):c.isTransition=!1,o(c),t=e.pending,t===null?(c.next=e.pending=c,au(e,c)):(c.next=t.next,e.pending=t.next=c)}}function au(n,e){var t=e.action,o=e.payload,a=n.state;if(e.isTransition){var c=z.T,x={};z.T=x;try{var p=t(a,o),v=z.S;v!==null&&v(x,p),cu(n,e,p)}catch(A){Gc(n,e,A)}finally{c!==null&&x.types!==null&&(c.types=x.types),z.T=c}}else try{c=t(a,o),cu(n,e,c)}catch(A){Gc(n,e,A)}}function cu(n,e,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(o){iu(n,e,o)},function(o){return Gc(n,e,o)}):iu(n,e,t)}function iu(n,e,t){e.status="fulfilled",e.value=t,lu(e),n.state=t,e=n.pending,e!==null&&(t=e.next,t===e?n.pending=null:(t=t.next,e.next=t,au(n,t)))}function Gc(n,e,t){var o=n.pending;if(n.pending=null,o!==null){o=o.next;do e.status="rejected",e.reason=t,lu(e),e=e.next;while(e!==o)}n.action=null}function lu(n){n=n.listeners;for(var e=0;e<n.length;e++)(0,n[e])()}function uu(n,e){return e}function xu(n,e){if(hn){var t=jn.formState;if(t!==null){n:{var o=cn;if(hn){if(Nn){e:{for(var a=Nn,c=Ce;a.nodeType!==8;){if(!c){a=null;break e}if(a=Me(a.nextSibling),a===null){a=null;break e}}c=a.data,a=c==="F!"||c==="F"?a:null}if(a){Nn=Me(a.nextSibling),o=a.data==="F!";break n}}mt(o)}o=!1}o&&(e=t[0])}}return t=te(),t.memoizedState=t.baseState=e,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:uu,lastRenderedState:e},t.queue=o,t=ju.bind(null,cn,o),o.dispatch=t,o=Kc(!1),c=Jc.bind(null,cn,!1,o.queue),o=te(),a={state:e,dispatch:null,action:n,pending:null},o.queue=a,t=Hp.bind(null,cn,a,c,t),a.dispatch=t,o.memoizedState=n,[e,t,!1]}function fu(n){var e=Un();return su(e,An,n)}function su(n,e,t){if(e=Lc(n,e,uu)[0],n=Yo(Pe)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var o=Er(e)}catch(x){throw x===T0?Co:x}else o=e;e=Un();var a=e.queue,c=a.dispatch;return t!==e.memoizedState&&(cn.flags|=2048,M0(9,{destroy:void 0},Lp.bind(null,a,t),null)),[o,c,n]}function Lp(n,e){n.action=e}function pu(n){var e=Un(),t=An;if(t!==null)return su(e,t,n);Un(),e=e.memoizedState,t=Un();var o=t.queue.dispatch;return t.memoizedState=n,[e,o,!1]}function M0(n,e,t,o){return n={tag:n,create:t,deps:o,inst:e,next:null},e=cn.updateQueue,e===null&&(e=Ho(),cn.updateQueue=e),t=e.lastEffect,t===null?e.lastEffect=n.next=n:(o=t.next,t.next=n,n.next=o,e.lastEffect=n),n}function yu(){return Un().memoizedState}function Ko(n,e,t,o){var a=te();cn.flags|=n,a.memoizedState=M0(1|e,{destroy:void 0},t,o===void 0?null:o)}function Go(n,e,t,o){var a=Un();o=o===void 0?null:o;var c=a.memoizedState.inst;An!==null&&o!==null&&wc(o,An.memoizedState.deps)?a.memoizedState=M0(e,c,t,o):(cn.flags|=n,a.memoizedState=M0(1|e,c,t,o))}function hu(n,e){Ko(8390656,8,n,e)}function Qc(n,e){Go(2048,8,n,e)}function Yp(n){cn.flags|=4;var e=cn.updateQueue;if(e===null)e=Ho(),cn.updateQueue=e,e.events=[n];else{var t=e.events;t===null?e.events=[n]:t.push(n)}}function mu(n){var e=Un().memoizedState;return Yp({ref:e,nextImpl:n}),function(){if((gn&2)!==0)throw Error(l(440));return e.impl.apply(void 0,arguments)}}function du(n,e){return Go(4,2,n,e)}function qu(n,e){return Go(4,4,n,e)}function vu(n,e){if(typeof e=="function"){n=n();var t=e(n);return function(){typeof t=="function"?t():e(null)}}if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function gu(n,e,t){t=t!=null?t.concat([n]):null,Go(4,4,vu.bind(null,e,n),t)}function Zc(){}function Ou(n,e){var t=Un();e=e===void 0?null:e;var o=t.memoizedState;return e!==null&&wc(e,o[1])?o[0]:(t.memoizedState=[n,e],n)}function Su(n,e){var t=Un();e=e===void 0?null:e;var o=t.memoizedState;if(e!==null&&wc(e,o[1]))return o[0];if(o=n(),n0){ft(!0);try{n()}finally{ft(!1)}}return t.memoizedState=[o,e],o}function Vc(n,e,t){return t===void 0||(Ie&1073741824)!==0&&(pn&261930)===0?n.memoizedState=e:(n.memoizedState=t,n=Xx(),cn.lanes|=n,At|=n,t)}function Xu(n,e,t,o){return qe(t,e)?t:N0.current!==null?(n=Vc(n,t,o),qe(n,e)||(Ln=!0),n):(Ie&42)===0||(Ie&1073741824)!==0&&(pn&261930)===0?(Ln=!0,n.memoizedState=t):(n=Xx(),cn.lanes|=n,At|=n,e)}function bu(n,e,t,o,a){var c=H.p;H.p=c!==0&&8>c?c:8;var x=z.T,p={};z.T=p,Jc(n,!1,e,t);try{var v=a(),A=z.S;if(A!==null&&A(p,v),v!==null&&typeof v=="object"&&typeof v.then=="function"){var M=Dp(v,o);Tr(n,e,M,be(n))}else Tr(n,e,o,be(n))}catch(R){Tr(n,e,{then:function(){},status:"rejected",reason:R},be())}finally{H.p=c,x!==null&&p.types!==null&&(x.types=p.types),z.T=x}}function Kp(){}function Fc(n,e,t,o){if(n.tag!==5)throw Error(l(476));var a=Au(n).queue;bu(n,a,e,F,t===null?Kp:function(){return _u(n),t(o)})}function Au(n){var e=n.memoizedState;if(e!==null)return e;e={memoizedState:F,baseState:F,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Pe,lastRenderedState:F},next:null};var t={};return e.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Pe,lastRenderedState:t},next:null},n.memoizedState=e,n=n.alternate,n!==null&&(n.memoizedState=e),e}function _u(n){var e=Au(n);e.next===null&&(e=n.alternate.memoizedState),Tr(n,e.next.queue,{},be())}function kc(){return Jn(Zr)}function Eu(){return Un().memoizedState}function Tu(){return Un().memoizedState}function Gp(n){for(var e=n.return;e!==null;){switch(e.tag){case 24:case 3:var t=be();n=vt(t);var o=gt(e,n,t);o!==null&&(se(o,e,t),Xr(o,e,t)),e={cache:Xc()},n.payload=e;return}e=e.return}}function Qp(n,e,t){var o=be();t={lane:o,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},Qo(n)?Nu(e,t):(t=sc(n,e,t,o),t!==null&&(se(t,n,o),Cu(t,e,o)))}function ju(n,e,t){var o=be();Tr(n,e,t,o)}function Tr(n,e,t,o){var a={lane:o,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(Qo(n))Nu(e,a);else{var c=n.alternate;if(n.lanes===0&&(c===null||c.lanes===0)&&(c=e.lastRenderedReducer,c!==null))try{var x=e.lastRenderedState,p=c(x,t);if(a.hasEagerState=!0,a.eagerState=p,qe(p,x))return bo(n,e,a,0),jn===null&&Xo(),!1}catch{}finally{}if(t=sc(n,e,a,o),t!==null)return se(t,n,o),Cu(t,e,o),!0}return!1}function Jc(n,e,t,o){if(o={lane:2,revertLane:Ei(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},Qo(n)){if(e)throw Error(l(479))}else e=sc(n,t,o,2),e!==null&&se(e,n,2)}function Qo(n){var e=n.alternate;return n===cn||e!==null&&e===cn}function Nu(n,e){C0=Uo=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function Cu(n,e,t){if((t&4194048)!==0){var o=e.lanes;o&=n.pendingLanes,t|=o,e.lanes=t,Dl(n,t)}}var jr={readContext:Jn,use:Lo,useCallback:wn,useContext:wn,useEffect:wn,useImperativeHandle:wn,useLayoutEffect:wn,useInsertionEffect:wn,useMemo:wn,useReducer:wn,useRef:wn,useState:wn,useDebugValue:wn,useDeferredValue:wn,useTransition:wn,useSyncExternalStore:wn,useId:wn,useHostTransitionStatus:wn,useFormState:wn,useActionState:wn,useOptimistic:wn,useMemoCache:wn,useCacheRefresh:wn};jr.useEffectEvent=wn;var zu={readContext:Jn,use:Lo,useCallback:function(n,e){return te().memoizedState=[n,e===void 0?null:e],n},useContext:Jn,useEffect:hu,useImperativeHandle:function(n,e,t){t=t!=null?t.concat([n]):null,Ko(4194308,4,vu.bind(null,e,n),t)},useLayoutEffect:function(n,e){return Ko(4194308,4,n,e)},useInsertionEffect:function(n,e){Ko(4,2,n,e)},useMemo:function(n,e){var t=te();e=e===void 0?null:e;var o=n();if(n0){ft(!0);try{n()}finally{ft(!1)}}return t.memoizedState=[o,e],o},useReducer:function(n,e,t){var o=te();if(t!==void 0){var a=t(e);if(n0){ft(!0);try{t(e)}finally{ft(!1)}}}else a=e;return o.memoizedState=o.baseState=a,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:a},o.queue=n,n=n.dispatch=Qp.bind(null,cn,n),[o.memoizedState,n]},useRef:function(n){var e=te();return n={current:n},e.memoizedState=n},useState:function(n){n=Kc(n);var e=n.queue,t=ju.bind(null,cn,e);return e.dispatch=t,[n.memoizedState,t]},useDebugValue:Zc,useDeferredValue:function(n,e){var t=te();return Vc(t,n,e)},useTransition:function(){var n=Kc(!1);return n=bu.bind(null,cn,n.queue,!0,!1),te().memoizedState=n,[!1,n]},useSyncExternalStore:function(n,e,t){var o=cn,a=te();if(hn){if(t===void 0)throw Error(l(407));t=t()}else{if(t=e(),jn===null)throw Error(l(349));(pn&127)!==0||P2(o,e,t)}a.memoizedState=t;var c={value:t,getSnapshot:e};return a.queue=c,hu(eu.bind(null,o,c,n),[n]),o.flags|=2048,M0(9,{destroy:void 0},nu.bind(null,o,c,t,e),null),t},useId:function(){var n=te(),e=jn.identifierPrefix;if(hn){var t=Ye,o=Le;t=(o&~(1<<32-de(o)-1)).toString(32)+t,e="_"+e+"R_"+t,t=Bo++,0<t&&(e+="H"+t.toString(32)),e+="_"}else t=Up++,e="_"+e+"r_"+t.toString(32)+"_";return n.memoizedState=e},useHostTransitionStatus:kc,useFormState:xu,useActionState:xu,useOptimistic:function(n){var e=te();e.memoizedState=e.baseState=n;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=t,e=Jc.bind(null,cn,!0,t),t.dispatch=e,[n,e]},useMemoCache:Hc,useCacheRefresh:function(){return te().memoizedState=Gp.bind(null,cn)},useEffectEvent:function(n){var e=te(),t={impl:n};return e.memoizedState=t,function(){if((gn&2)!==0)throw Error(l(440));return t.impl.apply(void 0,arguments)}}},$c={readContext:Jn,use:Lo,useCallback:Ou,useContext:Jn,useEffect:Qc,useImperativeHandle:gu,useInsertionEffect:du,useLayoutEffect:qu,useMemo:Su,useReducer:Yo,useRef:yu,useState:function(){return Yo(Pe)},useDebugValue:Zc,useDeferredValue:function(n,e){var t=Un();return Xu(t,An.memoizedState,n,e)},useTransition:function(){var n=Yo(Pe)[0],e=Un().memoizedState;return[typeof n=="boolean"?n:Er(n),e]},useSyncExternalStore:I2,useId:Eu,useHostTransitionStatus:kc,useFormState:fu,useActionState:fu,useOptimistic:function(n,e){var t=Un();return ou(t,An,n,e)},useMemoCache:Hc,useCacheRefresh:Tu};$c.useEffectEvent=mu;var Mu={readContext:Jn,use:Lo,useCallback:Ou,useContext:Jn,useEffect:Qc,useImperativeHandle:gu,useInsertionEffect:du,useLayoutEffect:qu,useMemo:Su,useReducer:Yc,useRef:yu,useState:function(){return Yc(Pe)},useDebugValue:Zc,useDeferredValue:function(n,e){var t=Un();return An===null?Vc(t,n,e):Xu(t,An.memoizedState,n,e)},useTransition:function(){var n=Yc(Pe)[0],e=Un().memoizedState;return[typeof n=="boolean"?n:Er(n),e]},useSyncExternalStore:I2,useId:Eu,useHostTransitionStatus:kc,useFormState:pu,useActionState:pu,useOptimistic:function(n,e){var t=Un();return An!==null?ou(t,An,n,e):(t.baseState=n,[n,t.queue.dispatch])},useMemoCache:Hc,useCacheRefresh:Tu};Mu.useEffectEvent=mu;function Wc(n,e,t,o){e=n.memoizedState,t=t(o,e),t=t==null?e:O({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var Ic={enqueueSetState:function(n,e,t){n=n._reactInternals;var o=be(),a=vt(o);a.payload=e,t!=null&&(a.callback=t),e=gt(n,a,o),e!==null&&(se(e,n,o),Xr(e,n,o))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var o=be(),a=vt(o);a.tag=1,a.payload=e,t!=null&&(a.callback=t),e=gt(n,a,o),e!==null&&(se(e,n,o),Xr(e,n,o))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=be(),o=vt(t);o.tag=2,e!=null&&(o.callback=e),e=gt(n,o,t),e!==null&&(se(e,n,t),Xr(e,n,t))}};function wu(n,e,t,o,a,c,x){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(o,c,x):e.prototype&&e.prototype.isPureReactComponent?!hr(t,o)||!hr(a,c):!0}function Ru(n,e,t,o){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,o),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,o),e.state!==n&&Ic.enqueueReplaceState(e,e.state,null)}function e0(n,e){var t=e;if("ref"in e){t={};for(var o in e)o!=="ref"&&(t[o]=e[o])}if(n=n.defaultProps){t===e&&(t=O({},t));for(var a in n)t[a]===void 0&&(t[a]=n[a])}return t}function Du(n){So(n)}function Uu(n){console.error(n)}function Bu(n){So(n)}function Zo(n,e){try{var t=n.onUncaughtError;t(e.value,{componentStack:e.stack})}catch(o){setTimeout(function(){throw o})}}function Hu(n,e,t){try{var o=n.onCaughtError;o(t.value,{componentStack:t.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(a){setTimeout(function(){throw a})}}function Pc(n,e,t){return t=vt(t),t.tag=3,t.payload={element:null},t.callback=function(){Zo(n,e)},t}function Lu(n){return n=vt(n),n.tag=3,n}function Yu(n,e,t,o){var a=t.type.getDerivedStateFromError;if(typeof a=="function"){var c=o.value;n.payload=function(){return a(c)},n.callback=function(){Hu(e,t,o)}}var x=t.stateNode;x!==null&&typeof x.componentDidCatch=="function"&&(n.callback=function(){Hu(e,t,o),typeof a!="function"&&(_t===null?_t=new Set([this]):_t.add(this));var p=o.stack;this.componentDidCatch(o.value,{componentStack:p!==null?p:""})})}function Zp(n,e,t,o,a){if(t.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(e=t.alternate,e!==null&&A0(e,t,a,!0),t=ge.current,t!==null){switch(t.tag){case 31:case 13:return ze===null?ra():t.alternate===null&&Rn===0&&(Rn=3),t.flags&=-257,t.flags|=65536,t.lanes=a,o===zo?t.flags|=16384:(e=t.updateQueue,e===null?t.updateQueue=new Set([o]):e.add(o),bi(n,o,a)),!1;case 22:return t.flags|=65536,o===zo?t.flags|=16384:(e=t.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([o])},t.updateQueue=e):(t=e.retryQueue,t===null?e.retryQueue=new Set([o]):t.add(o)),bi(n,o,a)),!1}throw Error(l(435,t.tag))}return bi(n,o,a),ra(),!1}if(hn)return e=ge.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=a,o!==qc&&(n=Error(l(422),{cause:o}),qr(Te(n,t)))):(o!==qc&&(e=Error(l(423),{cause:o}),qr(Te(e,t))),n=n.current.alternate,n.flags|=65536,a&=-a,n.lanes|=a,o=Te(o,t),a=Pc(n.stateNode,o,a),jc(n,a),Rn!==4&&(Rn=2)),!1;var c=Error(l(520),{cause:o});if(c=Te(c,t),Ur===null?Ur=[c]:Ur.push(c),Rn!==4&&(Rn=2),e===null)return!0;o=Te(o,t),t=e;do{switch(t.tag){case 3:return t.flags|=65536,n=a&-a,t.lanes|=n,n=Pc(t.stateNode,o,n),jc(t,n),!1;case 1:if(e=t.type,c=t.stateNode,(t.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(_t===null||!_t.has(c))))return t.flags|=65536,a&=-a,t.lanes|=a,a=Lu(a),Yu(a,n,t,o),jc(t,a),!1}t=t.return}while(t!==null);return!1}var ni=Error(l(461)),Ln=!1;function $n(n,e,t,o){e.child=n===null?Z2(e,null,t,o):Pt(e,n.child,t,o)}function Ku(n,e,t,o,a){t=t.render;var c=e.ref;if("ref"in o){var x={};for(var p in o)p!=="ref"&&(x[p]=o[p])}else x=o;return Jt(e),o=Rc(n,e,t,x,c,a),p=Dc(),n!==null&&!Ln?(Uc(n,e,a),nt(n,e,a)):(hn&&p&&mc(e),e.flags|=1,$n(n,e,o,a),e.child)}function Gu(n,e,t,o,a){if(n===null){var c=t.type;return typeof c=="function"&&!pc(c)&&c.defaultProps===void 0&&t.compare===null?(e.tag=15,e.type=c,Qu(n,e,c,o,a)):(n=_o(t.type,null,o,e,e.mode,a),n.ref=e.ref,n.return=e,e.child=n)}if(c=n.child,!li(n,a)){var x=c.memoizedProps;if(t=t.compare,t=t!==null?t:hr,t(x,o)&&n.ref===e.ref)return nt(n,e,a)}return e.flags|=1,n=ke(c,o),n.ref=e.ref,n.return=e,e.child=n}function Qu(n,e,t,o,a){if(n!==null){var c=n.memoizedProps;if(hr(c,o)&&n.ref===e.ref)if(Ln=!1,e.pendingProps=o=c,li(n,a))(n.flags&131072)!==0&&(Ln=!0);else return e.lanes=n.lanes,nt(n,e,a)}return ei(n,e,t,o,a)}function Zu(n,e,t,o){var a=o.children,c=n!==null?n.memoizedState:null;if(n===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((e.flags&128)!==0){if(c=c!==null?c.baseLanes|t:t,n!==null){for(o=e.child=n.child,a=0;o!==null;)a=a|o.lanes|o.childLanes,o=o.sibling;o=a&~c}else o=0,e.child=null;return Vu(n,e,c,t,o)}if((t&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},n!==null&&No(e,c!==null?c.cachePool:null),c!==null?k2(e,c):Cc(),J2(e);else return o=e.lanes=536870912,Vu(n,e,c!==null?c.baseLanes|t:t,t,o)}else c!==null?(No(e,c.cachePool),k2(e,c),St(),e.memoizedState=null):(n!==null&&No(e,null),Cc(),St());return $n(n,e,a,t),e.child}function Nr(n,e){return n!==null&&n.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function Vu(n,e,t,o,a){var c=Ac();return c=c===null?null:{parent:Bn._currentValue,pool:c},e.memoizedState={baseLanes:t,cachePool:c},n!==null&&No(e,null),Cc(),J2(e),n!==null&&A0(n,e,o,!0),e.childLanes=a,null}function Vo(n,e){return e=ko({mode:e.mode,children:e.children},n.mode),e.ref=n.ref,n.child=e,e.return=n,e}function Fu(n,e,t){return Pt(e,n.child,null,t),n=Vo(e,e.pendingProps),n.flags|=2,Oe(e),e.memoizedState=null,n}function Vp(n,e,t){var o=e.pendingProps,a=(e.flags&128)!==0;if(e.flags&=-129,n===null){if(hn){if(o.mode==="hidden")return n=Vo(e,o),e.lanes=536870912,Nr(null,n);if(Mc(e),(n=Nn)?(n=af(n,Ce),n=n!==null&&n.data==="&"?n:null,n!==null&&(e.memoizedState={dehydrated:n,treeContext:yt!==null?{id:Le,overflow:Ye}:null,retryLane:536870912,hydrationErrors:null},t=N2(n),t.return=e,e.child=t,kn=e,Nn=null)):n=null,n===null)throw mt(e);return e.lanes=536870912,null}return Vo(e,o)}var c=n.memoizedState;if(c!==null){var x=c.dehydrated;if(Mc(e),a)if(e.flags&256)e.flags&=-257,e=Fu(n,e,t);else if(e.memoizedState!==null)e.child=n.child,e.flags|=128,e=null;else throw Error(l(558));else if(Ln||A0(n,e,t,!1),a=(t&n.childLanes)!==0,Ln||a){if(o=jn,o!==null&&(x=Ul(o,t),x!==0&&x!==c.retryLane))throw c.retryLane=x,Zt(n,x),se(o,n,x),ni;ra(),e=Fu(n,e,t)}else n=c.treeContext,Nn=Me(x.nextSibling),kn=e,hn=!0,ht=null,Ce=!1,n!==null&&M2(e,n),e=Vo(e,o),e.flags|=4096;return e}return n=ke(n.child,{mode:o.mode,children:o.children}),n.ref=e.ref,e.child=n,n.return=e,n}function Fo(n,e){var t=e.ref;if(t===null)n!==null&&n.ref!==null&&(e.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(l(284));(n===null||n.ref!==t)&&(e.flags|=4194816)}}function ei(n,e,t,o,a){return Jt(e),t=Rc(n,e,t,o,void 0,a),o=Dc(),n!==null&&!Ln?(Uc(n,e,a),nt(n,e,a)):(hn&&o&&mc(e),e.flags|=1,$n(n,e,t,a),e.child)}function ku(n,e,t,o,a,c){return Jt(e),e.updateQueue=null,t=W2(e,o,t,a),$2(n),o=Dc(),n!==null&&!Ln?(Uc(n,e,c),nt(n,e,c)):(hn&&o&&mc(e),e.flags|=1,$n(n,e,t,c),e.child)}function Ju(n,e,t,o,a){if(Jt(e),e.stateNode===null){var c=O0,x=t.contextType;typeof x=="object"&&x!==null&&(c=Jn(x)),c=new t(o,c),e.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=Ic,e.stateNode=c,c._reactInternals=e,c=e.stateNode,c.props=o,c.state=e.memoizedState,c.refs={},Ec(e),x=t.contextType,c.context=typeof x=="object"&&x!==null?Jn(x):O0,c.state=e.memoizedState,x=t.getDerivedStateFromProps,typeof x=="function"&&(Wc(e,t,x,o),c.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(x=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),x!==c.state&&Ic.enqueueReplaceState(c,c.state,null),Ar(e,o,c,a),br(),c.state=e.memoizedState),typeof c.componentDidMount=="function"&&(e.flags|=4194308),o=!0}else if(n===null){c=e.stateNode;var p=e.memoizedProps,v=e0(t,p);c.props=v;var A=c.context,M=t.contextType;x=O0,typeof M=="object"&&M!==null&&(x=Jn(M));var R=t.getDerivedStateFromProps;M=typeof R=="function"||typeof c.getSnapshotBeforeUpdate=="function",p=e.pendingProps!==p,M||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(p||A!==x)&&Ru(e,c,o,x),qt=!1;var _=e.memoizedState;c.state=_,Ar(e,o,c,a),br(),A=e.memoizedState,p||_!==A||qt?(typeof R=="function"&&(Wc(e,t,R,o),A=e.memoizedState),(v=qt||wu(e,t,v,o,_,A,x))?(M||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(e.flags|=4194308)):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=o,e.memoizedState=A),c.props=o,c.state=A,c.context=x,o=v):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),o=!1)}else{c=e.stateNode,Tc(n,e),x=e.memoizedProps,M=e0(t,x),c.props=M,R=e.pendingProps,_=c.context,A=t.contextType,v=O0,typeof A=="object"&&A!==null&&(v=Jn(A)),p=t.getDerivedStateFromProps,(A=typeof p=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(x!==R||_!==v)&&Ru(e,c,o,v),qt=!1,_=e.memoizedState,c.state=_,Ar(e,o,c,a),br();var j=e.memoizedState;x!==R||_!==j||qt||n!==null&&n.dependencies!==null&&To(n.dependencies)?(typeof p=="function"&&(Wc(e,t,p,o),j=e.memoizedState),(M=qt||wu(e,t,M,o,_,j,v)||n!==null&&n.dependencies!==null&&To(n.dependencies))?(A||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(o,j,v),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(o,j,v)),typeof c.componentDidUpdate=="function"&&(e.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof c.componentDidUpdate!="function"||x===n.memoizedProps&&_===n.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||x===n.memoizedProps&&_===n.memoizedState||(e.flags|=1024),e.memoizedProps=o,e.memoizedState=j),c.props=o,c.state=j,c.context=v,o=M):(typeof c.componentDidUpdate!="function"||x===n.memoizedProps&&_===n.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||x===n.memoizedProps&&_===n.memoizedState||(e.flags|=1024),o=!1)}return c=o,Fo(n,e),o=(e.flags&128)!==0,c||o?(c=e.stateNode,t=o&&typeof t.getDerivedStateFromError!="function"?null:c.render(),e.flags|=1,n!==null&&o?(e.child=Pt(e,n.child,null,a),e.child=Pt(e,null,t,a)):$n(n,e,t,a),e.memoizedState=c.state,n=e.child):n=nt(n,e,a),n}function $u(n,e,t,o){return Ft(),e.flags|=256,$n(n,e,t,o),e.child}var ti={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function ri(n){return{baseLanes:n,cachePool:H2()}}function oi(n,e,t){return n=n!==null?n.childLanes&~t:0,e&&(n|=Xe),n}function Wu(n,e,t){var o=e.pendingProps,a=!1,c=(e.flags&128)!==0,x;if((x=c)||(x=n!==null&&n.memoizedState===null?!1:(Dn.current&2)!==0),x&&(a=!0,e.flags&=-129),x=(e.flags&32)!==0,e.flags&=-33,n===null){if(hn){if(a?Ot(e):St(),(n=Nn)?(n=af(n,Ce),n=n!==null&&n.data!=="&"?n:null,n!==null&&(e.memoizedState={dehydrated:n,treeContext:yt!==null?{id:Le,overflow:Ye}:null,retryLane:536870912,hydrationErrors:null},t=N2(n),t.return=e,e.child=t,kn=e,Nn=null)):n=null,n===null)throw mt(e);return Li(n)?e.lanes=32:e.lanes=536870912,null}var p=o.children;return o=o.fallback,a?(St(),a=e.mode,p=ko({mode:"hidden",children:p},a),o=Vt(o,a,t,null),p.return=e,o.return=e,p.sibling=o,e.child=p,o=e.child,o.memoizedState=ri(t),o.childLanes=oi(n,x,t),e.memoizedState=ti,Nr(null,o)):(Ot(e),ai(e,p))}var v=n.memoizedState;if(v!==null&&(p=v.dehydrated,p!==null)){if(c)e.flags&256?(Ot(e),e.flags&=-257,e=ci(n,e,t)):e.memoizedState!==null?(St(),e.child=n.child,e.flags|=128,e=null):(St(),p=o.fallback,a=e.mode,o=ko({mode:"visible",children:o.children},a),p=Vt(p,a,t,null),p.flags|=2,o.return=e,p.return=e,o.sibling=p,e.child=o,Pt(e,n.child,null,t),o=e.child,o.memoizedState=ri(t),o.childLanes=oi(n,x,t),e.memoizedState=ti,e=Nr(null,o));else if(Ot(e),Li(p)){if(x=p.nextSibling&&p.nextSibling.dataset,x)var A=x.dgst;x=A,o=Error(l(419)),o.stack="",o.digest=x,qr({value:o,source:null,stack:null}),e=ci(n,e,t)}else if(Ln||A0(n,e,t,!1),x=(t&n.childLanes)!==0,Ln||x){if(x=jn,x!==null&&(o=Ul(x,t),o!==0&&o!==v.retryLane))throw v.retryLane=o,Zt(n,o),se(x,n,o),ni;Hi(p)||ra(),e=ci(n,e,t)}else Hi(p)?(e.flags|=192,e.child=n.child,e=null):(n=v.treeContext,Nn=Me(p.nextSibling),kn=e,hn=!0,ht=null,Ce=!1,n!==null&&M2(e,n),e=ai(e,o.children),e.flags|=4096);return e}return a?(St(),p=o.fallback,a=e.mode,v=n.child,A=v.sibling,o=ke(v,{mode:"hidden",children:o.children}),o.subtreeFlags=v.subtreeFlags&65011712,A!==null?p=ke(A,p):(p=Vt(p,a,t,null),p.flags|=2),p.return=e,o.return=e,o.sibling=p,e.child=o,Nr(null,o),o=e.child,p=n.child.memoizedState,p===null?p=ri(t):(a=p.cachePool,a!==null?(v=Bn._currentValue,a=a.parent!==v?{parent:v,pool:v}:a):a=H2(),p={baseLanes:p.baseLanes|t,cachePool:a}),o.memoizedState=p,o.childLanes=oi(n,x,t),e.memoizedState=ti,Nr(n.child,o)):(Ot(e),t=n.child,n=t.sibling,t=ke(t,{mode:"visible",children:o.children}),t.return=e,t.sibling=null,n!==null&&(x=e.deletions,x===null?(e.deletions=[n],e.flags|=16):x.push(n)),e.child=t,e.memoizedState=null,t)}function ai(n,e){return e=ko({mode:"visible",children:e},n.mode),e.return=n,n.child=e}function ko(n,e){return n=ve(22,n,null,e),n.lanes=0,n}function ci(n,e,t){return Pt(e,n.child,null,t),n=ai(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function Iu(n,e,t){n.lanes|=e;var o=n.alternate;o!==null&&(o.lanes|=e),Oc(n.return,e,t)}function ii(n,e,t,o,a,c){var x=n.memoizedState;x===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:o,tail:t,tailMode:a,treeForkCount:c}:(x.isBackwards=e,x.rendering=null,x.renderingStartTime=0,x.last=o,x.tail=t,x.tailMode=a,x.treeForkCount=c)}function Pu(n,e,t){var o=e.pendingProps,a=o.revealOrder,c=o.tail;o=o.children;var x=Dn.current,p=(x&2)!==0;if(p?(x=x&1|2,e.flags|=128):x&=1,L(Dn,x),$n(n,e,o,t),o=hn?dr:0,!p&&n!==null&&(n.flags&128)!==0)n:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Iu(n,t,e);else if(n.tag===19)Iu(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break n;for(;n.sibling===null;){if(n.return===null||n.return===e)break n;n=n.return}n.sibling.return=n.return,n=n.sibling}switch(a){case"forwards":for(t=e.child,a=null;t!==null;)n=t.alternate,n!==null&&Do(n)===null&&(a=t),t=t.sibling;t=a,t===null?(a=e.child,e.child=null):(a=t.sibling,t.sibling=null),ii(e,!1,a,t,c,o);break;case"backwards":case"unstable_legacy-backwards":for(t=null,a=e.child,e.child=null;a!==null;){if(n=a.alternate,n!==null&&Do(n)===null){e.child=a;break}n=a.sibling,a.sibling=t,t=a,a=n}ii(e,!0,t,null,c,o);break;case"together":ii(e,!1,null,null,void 0,o);break;default:e.memoizedState=null}return e.child}function nt(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),At|=e.lanes,(t&e.childLanes)===0)if(n!==null){if(A0(n,e,t,!1),(t&e.childLanes)===0)return null}else return null;if(n!==null&&e.child!==n.child)throw Error(l(153));if(e.child!==null){for(n=e.child,t=ke(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=ke(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function li(n,e){return(n.lanes&e)!==0?!0:(n=n.dependencies,!!(n!==null&&To(n)))}function Fp(n,e,t){switch(e.tag){case 3:mn(e,e.stateNode.containerInfo),dt(e,Bn,n.memoizedState.cache),Ft();break;case 27:case 5:tr(e);break;case 4:mn(e,e.stateNode.containerInfo);break;case 10:dt(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,Mc(e),null;break;case 13:var o=e.memoizedState;if(o!==null)return o.dehydrated!==null?(Ot(e),e.flags|=128,null):(t&e.child.childLanes)!==0?Wu(n,e,t):(Ot(e),n=nt(n,e,t),n!==null?n.sibling:null);Ot(e);break;case 19:var a=(n.flags&128)!==0;if(o=(t&e.childLanes)!==0,o||(A0(n,e,t,!1),o=(t&e.childLanes)!==0),a){if(o)return Pu(n,e,t);e.flags|=128}if(a=e.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),L(Dn,Dn.current),o)break;return null;case 22:return e.lanes=0,Zu(n,e,t,e.pendingProps);case 24:dt(e,Bn,n.memoizedState.cache)}return nt(n,e,t)}function nx(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps)Ln=!0;else{if(!li(n,t)&&(e.flags&128)===0)return Ln=!1,Fp(n,e,t);Ln=(n.flags&131072)!==0}else Ln=!1,hn&&(e.flags&1048576)!==0&&z2(e,dr,e.index);switch(e.lanes=0,e.tag){case 16:n:{var o=e.pendingProps;if(n=Wt(e.elementType),e.type=n,typeof n=="function")pc(n)?(o=e0(n,o),e.tag=1,e=Ju(null,e,n,o,t)):(e.tag=0,e=ei(null,e,n,o,t));else{if(n!=null){var a=n.$$typeof;if(a===un){e.tag=11,e=Ku(null,e,n,o,t);break n}else if(a===Z){e.tag=14,e=Gu(null,e,n,o,t);break n}}throw e=ae(n)||n,Error(l(306,e,""))}}return e;case 0:return ei(n,e,e.type,e.pendingProps,t);case 1:return o=e.type,a=e0(o,e.pendingProps),Ju(n,e,o,a,t);case 3:n:{if(mn(e,e.stateNode.containerInfo),n===null)throw Error(l(387));o=e.pendingProps;var c=e.memoizedState;a=c.element,Tc(n,e),Ar(e,o,null,t);var x=e.memoizedState;if(o=x.cache,dt(e,Bn,o),o!==c.cache&&Sc(e,[Bn],t,!0),br(),o=x.element,c.isDehydrated)if(c={element:o,isDehydrated:!1,cache:x.cache},e.updateQueue.baseState=c,e.memoizedState=c,e.flags&256){e=$u(n,e,o,t);break n}else if(o!==a){a=Te(Error(l(424)),e),qr(a),e=$u(n,e,o,t);break n}else{switch(n=e.stateNode.containerInfo,n.nodeType){case 9:n=n.body;break;default:n=n.nodeName==="HTML"?n.ownerDocument.body:n}for(Nn=Me(n.firstChild),kn=e,hn=!0,ht=null,Ce=!0,t=Z2(e,null,o,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling}else{if(Ft(),o===a){e=nt(n,e,t);break n}$n(n,e,o,t)}e=e.child}return e;case 26:return Fo(n,e),n===null?(t=sf(e.type,null,e.pendingProps,null))?e.memoizedState=t:hn||(t=e.type,n=e.pendingProps,o=xa(J.current).createElement(t),o[Fn]=e,o[ce]=n,Wn(o,t,n),Zn(o),e.stateNode=o):e.memoizedState=sf(e.type,n.memoizedProps,e.pendingProps,n.memoizedState),null;case 27:return tr(e),n===null&&hn&&(o=e.stateNode=uf(e.type,e.pendingProps,J.current),kn=e,Ce=!0,a=Nn,Nt(e.type)?(Yi=a,Nn=Me(o.firstChild)):Nn=a),$n(n,e,e.pendingProps.children,t),Fo(n,e),n===null&&(e.flags|=4194304),e.child;case 5:return n===null&&hn&&((a=o=Nn)&&(o=Xy(o,e.type,e.pendingProps,Ce),o!==null?(e.stateNode=o,kn=e,Nn=Me(o.firstChild),Ce=!1,a=!0):a=!1),a||mt(e)),tr(e),a=e.type,c=e.pendingProps,x=n!==null?n.memoizedProps:null,o=c.children,Di(a,c)?o=null:x!==null&&Di(a,x)&&(e.flags|=32),e.memoizedState!==null&&(a=Rc(n,e,Bp,null,null,t),Zr._currentValue=a),Fo(n,e),$n(n,e,o,t),e.child;case 6:return n===null&&hn&&((n=t=Nn)&&(t=by(t,e.pendingProps,Ce),t!==null?(e.stateNode=t,kn=e,Nn=null,n=!0):n=!1),n||mt(e)),null;case 13:return Wu(n,e,t);case 4:return mn(e,e.stateNode.containerInfo),o=e.pendingProps,n===null?e.child=Pt(e,null,o,t):$n(n,e,o,t),e.child;case 11:return Ku(n,e,e.type,e.pendingProps,t);case 7:return $n(n,e,e.pendingProps,t),e.child;case 8:return $n(n,e,e.pendingProps.children,t),e.child;case 12:return $n(n,e,e.pendingProps.children,t),e.child;case 10:return o=e.pendingProps,dt(e,e.type,o.value),$n(n,e,o.children,t),e.child;case 9:return a=e.type._context,o=e.pendingProps.children,Jt(e),a=Jn(a),o=o(a),e.flags|=1,$n(n,e,o,t),e.child;case 14:return Gu(n,e,e.type,e.pendingProps,t);case 15:return Qu(n,e,e.type,e.pendingProps,t);case 19:return Pu(n,e,t);case 31:return Vp(n,e,t);case 22:return Zu(n,e,t,e.pendingProps);case 24:return Jt(e),o=Jn(Bn),n===null?(a=Ac(),a===null&&(a=jn,c=Xc(),a.pooledCache=c,c.refCount++,c!==null&&(a.pooledCacheLanes|=t),a=c),e.memoizedState={parent:o,cache:a},Ec(e),dt(e,Bn,a)):((n.lanes&t)!==0&&(Tc(n,e),Ar(e,null,null,t),br()),a=n.memoizedState,c=e.memoizedState,a.parent!==o?(a={parent:o,cache:o},e.memoizedState=a,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=a),dt(e,Bn,o)):(o=c.cache,dt(e,Bn,o),o!==a.cache&&Sc(e,[Bn],t,!0))),$n(n,e,e.pendingProps.children,t),e.child;case 29:throw e.pendingProps}throw Error(l(156,e.tag))}function et(n){n.flags|=4}function ui(n,e,t,o,a){if((e=(n.mode&32)!==0)&&(e=!1),e){if(n.flags|=16777216,(a&335544128)===a)if(n.stateNode.complete)n.flags|=8192;else if(Ex())n.flags|=8192;else throw It=zo,_c}else n.flags&=-16777217}function ex(n,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)n.flags&=-16777217;else if(n.flags|=16777216,!df(e))if(Ex())n.flags|=8192;else throw It=zo,_c}function Jo(n,e){e!==null&&(n.flags|=4),n.flags&16384&&(e=n.tag!==22?wl():536870912,n.lanes|=e,U0|=e)}function Cr(n,e){if(!hn)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var o=null;t!==null;)t.alternate!==null&&(o=t),t=t.sibling;o===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:o.sibling=null}}function Cn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,o=0;if(e)for(var a=n.child;a!==null;)t|=a.lanes|a.childLanes,o|=a.subtreeFlags&65011712,o|=a.flags&65011712,a.return=n,a=a.sibling;else for(a=n.child;a!==null;)t|=a.lanes|a.childLanes,o|=a.subtreeFlags,o|=a.flags,a.return=n,a=a.sibling;return n.subtreeFlags|=o,n.childLanes=t,e}function kp(n,e,t){var o=e.pendingProps;switch(dc(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Cn(e),null;case 1:return Cn(e),null;case 3:return t=e.stateNode,o=null,n!==null&&(o=n.memoizedState.cache),e.memoizedState.cache!==o&&(e.flags|=2048),We(Bn),Tn(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(n===null||n.child===null)&&(b0(e)?et(e):n===null||n.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,vc())),Cn(e),null;case 26:var a=e.type,c=e.memoizedState;return n===null?(et(e),c!==null?(Cn(e),ex(e,c)):(Cn(e),ui(e,a,null,o,t))):c?c!==n.memoizedState?(et(e),Cn(e),ex(e,c)):(Cn(e),e.flags&=-16777217):(n=n.memoizedProps,n!==o&&et(e),Cn(e),ui(e,a,n,o,t)),null;case 27:if(ao(e),t=J.current,a=e.type,n!==null&&e.stateNode!=null)n.memoizedProps!==o&&et(e);else{if(!o){if(e.stateNode===null)throw Error(l(166));return Cn(e),null}n=K.current,b0(e)?w2(e):(n=uf(a,o,t),e.stateNode=n,et(e))}return Cn(e),null;case 5:if(ao(e),a=e.type,n!==null&&e.stateNode!=null)n.memoizedProps!==o&&et(e);else{if(!o){if(e.stateNode===null)throw Error(l(166));return Cn(e),null}if(c=K.current,b0(e))w2(e);else{var x=xa(J.current);switch(c){case 1:c=x.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:c=x.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":c=x.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":c=x.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":c=x.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof o.is=="string"?x.createElement("select",{is:o.is}):x.createElement("select"),o.multiple?c.multiple=!0:o.size&&(c.size=o.size);break;default:c=typeof o.is=="string"?x.createElement(a,{is:o.is}):x.createElement(a)}}c[Fn]=e,c[ce]=o;n:for(x=e.child;x!==null;){if(x.tag===5||x.tag===6)c.appendChild(x.stateNode);else if(x.tag!==4&&x.tag!==27&&x.child!==null){x.child.return=x,x=x.child;continue}if(x===e)break n;for(;x.sibling===null;){if(x.return===null||x.return===e)break n;x=x.return}x.sibling.return=x.return,x=x.sibling}e.stateNode=c;n:switch(Wn(c,a,o),a){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break n;case"img":o=!0;break n;default:o=!1}o&&et(e)}}return Cn(e),ui(e,e.type,n===null?null:n.memoizedProps,e.pendingProps,t),null;case 6:if(n&&e.stateNode!=null)n.memoizedProps!==o&&et(e);else{if(typeof o!="string"&&e.stateNode===null)throw Error(l(166));if(n=J.current,b0(e)){if(n=e.stateNode,t=e.memoizedProps,o=null,a=kn,a!==null)switch(a.tag){case 27:case 5:o=a.memoizedProps}n[Fn]=e,n=!!(n.nodeValue===t||o!==null&&o.suppressHydrationWarning===!0||Wx(n.nodeValue,t)),n||mt(e,!0)}else n=xa(n).createTextNode(o),n[Fn]=e,e.stateNode=n}return Cn(e),null;case 31:if(t=e.memoizedState,n===null||n.memoizedState!==null){if(o=b0(e),t!==null){if(n===null){if(!o)throw Error(l(318));if(n=e.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(l(557));n[Fn]=e}else Ft(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Cn(e),n=!1}else t=vc(),n!==null&&n.memoizedState!==null&&(n.memoizedState.hydrationErrors=t),n=!0;if(!n)return e.flags&256?(Oe(e),e):(Oe(e),null);if((e.flags&128)!==0)throw Error(l(558))}return Cn(e),null;case 13:if(o=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(a=b0(e),o!==null&&o.dehydrated!==null){if(n===null){if(!a)throw Error(l(318));if(a=e.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(l(317));a[Fn]=e}else Ft(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Cn(e),a=!1}else a=vc(),n!==null&&n.memoizedState!==null&&(n.memoizedState.hydrationErrors=a),a=!0;if(!a)return e.flags&256?(Oe(e),e):(Oe(e),null)}return Oe(e),(e.flags&128)!==0?(e.lanes=t,e):(t=o!==null,n=n!==null&&n.memoizedState!==null,t&&(o=e.child,a=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(a=o.alternate.memoizedState.cachePool.pool),c=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(c=o.memoizedState.cachePool.pool),c!==a&&(o.flags|=2048)),t!==n&&t&&(e.child.flags|=8192),Jo(e,e.updateQueue),Cn(e),null);case 4:return Tn(),n===null&&Ci(e.stateNode.containerInfo),Cn(e),null;case 10:return We(e.type),Cn(e),null;case 19:if(N(Dn),o=e.memoizedState,o===null)return Cn(e),null;if(a=(e.flags&128)!==0,c=o.rendering,c===null)if(a)Cr(o,!1);else{if(Rn!==0||n!==null&&(n.flags&128)!==0)for(n=e.child;n!==null;){if(c=Do(n),c!==null){for(e.flags|=128,Cr(o,!1),n=c.updateQueue,e.updateQueue=n,Jo(e,n),e.subtreeFlags=0,n=t,t=e.child;t!==null;)j2(t,n),t=t.sibling;return L(Dn,Dn.current&1|2),hn&&Je(e,o.treeForkCount),e.child}n=n.sibling}o.tail!==null&&he()>na&&(e.flags|=128,a=!0,Cr(o,!1),e.lanes=4194304)}else{if(!a)if(n=Do(c),n!==null){if(e.flags|=128,a=!0,n=n.updateQueue,e.updateQueue=n,Jo(e,n),Cr(o,!0),o.tail===null&&o.tailMode==="hidden"&&!c.alternate&&!hn)return Cn(e),null}else 2*he()-o.renderingStartTime>na&&t!==536870912&&(e.flags|=128,a=!0,Cr(o,!1),e.lanes=4194304);o.isBackwards?(c.sibling=e.child,e.child=c):(n=o.last,n!==null?n.sibling=c:e.child=c,o.last=c)}return o.tail!==null?(n=o.tail,o.rendering=n,o.tail=n.sibling,o.renderingStartTime=he(),n.sibling=null,t=Dn.current,L(Dn,a?t&1|2:t&1),hn&&Je(e,o.treeForkCount),n):(Cn(e),null);case 22:case 23:return Oe(e),zc(),o=e.memoizedState!==null,n!==null?n.memoizedState!==null!==o&&(e.flags|=8192):o&&(e.flags|=8192),o?(t&536870912)!==0&&(e.flags&128)===0&&(Cn(e),e.subtreeFlags&6&&(e.flags|=8192)):Cn(e),t=e.updateQueue,t!==null&&Jo(e,t.retryQueue),t=null,n!==null&&n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),o=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(o=e.memoizedState.cachePool.pool),o!==t&&(e.flags|=2048),n!==null&&N($t),null;case 24:return t=null,n!==null&&(t=n.memoizedState.cache),e.memoizedState.cache!==t&&(e.flags|=2048),We(Bn),Cn(e),null;case 25:return null;case 30:return null}throw Error(l(156,e.tag))}function Jp(n,e){switch(dc(e),e.tag){case 1:return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return We(Bn),Tn(),n=e.flags,(n&65536)!==0&&(n&128)===0?(e.flags=n&-65537|128,e):null;case 26:case 27:case 5:return ao(e),null;case 31:if(e.memoizedState!==null){if(Oe(e),e.alternate===null)throw Error(l(340));Ft()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 13:if(Oe(e),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(l(340));Ft()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return N(Dn),null;case 4:return Tn(),null;case 10:return We(e.type),null;case 22:case 23:return Oe(e),zc(),n!==null&&N($t),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 24:return We(Bn),null;case 25:return null;default:return null}}function tx(n,e){switch(dc(e),e.tag){case 3:We(Bn),Tn();break;case 26:case 27:case 5:ao(e);break;case 4:Tn();break;case 31:e.memoizedState!==null&&Oe(e);break;case 13:Oe(e);break;case 19:N(Dn);break;case 10:We(e.type);break;case 22:case 23:Oe(e),zc(),n!==null&&N($t);break;case 24:We(Bn)}}function zr(n,e){try{var t=e.updateQueue,o=t!==null?t.lastEffect:null;if(o!==null){var a=o.next;t=a;do{if((t.tag&n)===n){o=void 0;var c=t.create,x=t.inst;o=c(),x.destroy=o}t=t.next}while(t!==a)}}catch(p){bn(e,e.return,p)}}function Xt(n,e,t){try{var o=e.updateQueue,a=o!==null?o.lastEffect:null;if(a!==null){var c=a.next;o=c;do{if((o.tag&n)===n){var x=o.inst,p=x.destroy;if(p!==void 0){x.destroy=void 0,a=e;var v=t,A=p;try{A()}catch(M){bn(a,v,M)}}}o=o.next}while(o!==c)}}catch(M){bn(e,e.return,M)}}function rx(n){var e=n.updateQueue;if(e!==null){var t=n.stateNode;try{F2(e,t)}catch(o){bn(n,n.return,o)}}}function ox(n,e,t){t.props=e0(n.type,n.memoizedProps),t.state=n.memoizedState;try{t.componentWillUnmount()}catch(o){bn(n,e,o)}}function Mr(n,e){try{var t=n.ref;if(t!==null){switch(n.tag){case 26:case 27:case 5:var o=n.stateNode;break;case 30:o=n.stateNode;break;default:o=n.stateNode}typeof t=="function"?n.refCleanup=t(o):t.current=o}}catch(a){bn(n,e,a)}}function Ke(n,e){var t=n.ref,o=n.refCleanup;if(t!==null)if(typeof o=="function")try{o()}catch(a){bn(n,e,a)}finally{n.refCleanup=null,n=n.alternate,n!=null&&(n.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(a){bn(n,e,a)}else t.current=null}function ax(n){var e=n.type,t=n.memoizedProps,o=n.stateNode;try{n:switch(e){case"button":case"input":case"select":case"textarea":t.autoFocus&&o.focus();break n;case"img":t.src?o.src=t.src:t.srcSet&&(o.srcset=t.srcSet)}}catch(a){bn(n,n.return,a)}}function xi(n,e,t){try{var o=n.stateNode;dy(o,n.type,t,e),o[ce]=e}catch(a){bn(n,n.return,a)}}function cx(n){return n.tag===5||n.tag===3||n.tag===26||n.tag===27&&Nt(n.type)||n.tag===4}function fi(n){n:for(;;){for(;n.sibling===null;){if(n.return===null||cx(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.tag===27&&Nt(n.type)||n.flags&2||n.child===null||n.tag===4)continue n;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function si(n,e,t){var o=n.tag;if(o===5||o===6)n=n.stateNode,e?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(n,e):(e=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,e.appendChild(n),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=Ve));else if(o!==4&&(o===27&&Nt(n.type)&&(t=n.stateNode,e=null),n=n.child,n!==null))for(si(n,e,t),n=n.sibling;n!==null;)si(n,e,t),n=n.sibling}function $o(n,e,t){var o=n.tag;if(o===5||o===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(o!==4&&(o===27&&Nt(n.type)&&(t=n.stateNode),n=n.child,n!==null))for($o(n,e,t),n=n.sibling;n!==null;)$o(n,e,t),n=n.sibling}function ix(n){var e=n.stateNode,t=n.memoizedProps;try{for(var o=n.type,a=e.attributes;a.length;)e.removeAttributeNode(a[0]);Wn(e,o,t),e[Fn]=n,e[ce]=t}catch(c){bn(n,n.return,c)}}var tt=!1,Yn=!1,pi=!1,lx=typeof WeakSet=="function"?WeakSet:Set,Vn=null;function $p(n,e){if(n=n.containerInfo,wi=da,n=g2(n),cc(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else n:{t=(t=n.ownerDocument)&&t.defaultView||window;var o=t.getSelection&&t.getSelection();if(o&&o.rangeCount!==0){t=o.anchorNode;var a=o.anchorOffset,c=o.focusNode;o=o.focusOffset;try{t.nodeType,c.nodeType}catch{t=null;break n}var x=0,p=-1,v=-1,A=0,M=0,R=n,_=null;e:for(;;){for(var j;R!==t||a!==0&&R.nodeType!==3||(p=x+a),R!==c||o!==0&&R.nodeType!==3||(v=x+o),R.nodeType===3&&(x+=R.nodeValue.length),(j=R.firstChild)!==null;)_=R,R=j;for(;;){if(R===n)break e;if(_===t&&++A===a&&(p=x),_===c&&++M===o&&(v=x),(j=R.nextSibling)!==null)break;R=_,_=R.parentNode}R=j}t=p===-1||v===-1?null:{start:p,end:v}}else t=null}t=t||{start:0,end:0}}else t=null;for(Ri={focusedElem:n,selectionRange:t},da=!1,Vn=e;Vn!==null;)if(e=Vn,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,Vn=n;else for(;Vn!==null;){switch(e=Vn,c=e.alternate,n=e.flags,e.tag){case 0:if((n&4)!==0&&(n=e.updateQueue,n=n!==null?n.events:null,n!==null))for(t=0;t<n.length;t++)a=n[t],a.ref.impl=a.nextImpl;break;case 11:case 15:break;case 1:if((n&1024)!==0&&c!==null){n=void 0,t=e,a=c.memoizedProps,c=c.memoizedState,o=t.stateNode;try{var V=e0(t.type,a);n=o.getSnapshotBeforeUpdate(V,c),o.__reactInternalSnapshotBeforeUpdate=n}catch(nn){bn(t,t.return,nn)}}break;case 3:if((n&1024)!==0){if(n=e.stateNode.containerInfo,t=n.nodeType,t===9)Bi(n);else if(t===1)switch(n.nodeName){case"HEAD":case"HTML":case"BODY":Bi(n);break;default:n.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((n&1024)!==0)throw Error(l(163))}if(n=e.sibling,n!==null){n.return=e.return,Vn=n;break}Vn=e.return}}function ux(n,e,t){var o=t.flags;switch(t.tag){case 0:case 11:case 15:ot(n,t),o&4&&zr(5,t);break;case 1:if(ot(n,t),o&4)if(n=t.stateNode,e===null)try{n.componentDidMount()}catch(x){bn(t,t.return,x)}else{var a=e0(t.type,e.memoizedProps);e=e.memoizedState;try{n.componentDidUpdate(a,e,n.__reactInternalSnapshotBeforeUpdate)}catch(x){bn(t,t.return,x)}}o&64&&rx(t),o&512&&Mr(t,t.return);break;case 3:if(ot(n,t),o&64&&(n=t.updateQueue,n!==null)){if(e=null,t.child!==null)switch(t.child.tag){case 27:case 5:e=t.child.stateNode;break;case 1:e=t.child.stateNode}try{F2(n,e)}catch(x){bn(t,t.return,x)}}break;case 27:e===null&&o&4&&ix(t);case 26:case 5:ot(n,t),e===null&&o&4&&ax(t),o&512&&Mr(t,t.return);break;case 12:ot(n,t);break;case 31:ot(n,t),o&4&&sx(n,t);break;case 13:ot(n,t),o&4&&px(n,t),o&64&&(n=t.memoizedState,n!==null&&(n=n.dehydrated,n!==null&&(t=ay.bind(null,t),Ay(n,t))));break;case 22:if(o=t.memoizedState!==null||tt,!o){e=e!==null&&e.memoizedState!==null||Yn,a=tt;var c=Yn;tt=o,(Yn=e)&&!c?at(n,t,(t.subtreeFlags&8772)!==0):ot(n,t),tt=a,Yn=c}break;case 30:break;default:ot(n,t)}}function xx(n){var e=n.alternate;e!==null&&(n.alternate=null,xx(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&Ga(e)),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}var zn=null,le=!1;function rt(n,e,t){for(t=t.child;t!==null;)fx(n,e,t),t=t.sibling}function fx(n,e,t){if(me&&typeof me.onCommitFiberUnmount=="function")try{me.onCommitFiberUnmount(rr,t)}catch{}switch(t.tag){case 26:Yn||Ke(t,e),rt(n,e,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:Yn||Ke(t,e);var o=zn,a=le;Nt(t.type)&&(zn=t.stateNode,le=!1),rt(n,e,t),Kr(t.stateNode),zn=o,le=a;break;case 5:Yn||Ke(t,e);case 6:if(o=zn,a=le,zn=null,rt(n,e,t),zn=o,le=a,zn!==null)if(le)try{(zn.nodeType===9?zn.body:zn.nodeName==="HTML"?zn.ownerDocument.body:zn).removeChild(t.stateNode)}catch(c){bn(t,e,c)}else try{zn.removeChild(t.stateNode)}catch(c){bn(t,e,c)}break;case 18:zn!==null&&(le?(n=zn,rf(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.stateNode),Z0(n)):rf(zn,t.stateNode));break;case 4:o=zn,a=le,zn=t.stateNode.containerInfo,le=!0,rt(n,e,t),zn=o,le=a;break;case 0:case 11:case 14:case 15:Xt(2,t,e),Yn||Xt(4,t,e),rt(n,e,t);break;case 1:Yn||(Ke(t,e),o=t.stateNode,typeof o.componentWillUnmount=="function"&&ox(t,e,o)),rt(n,e,t);break;case 21:rt(n,e,t);break;case 22:Yn=(o=Yn)||t.memoizedState!==null,rt(n,e,t),Yn=o;break;default:rt(n,e,t)}}function sx(n,e){if(e.memoizedState===null&&(n=e.alternate,n!==null&&(n=n.memoizedState,n!==null))){n=n.dehydrated;try{Z0(n)}catch(t){bn(e,e.return,t)}}}function px(n,e){if(e.memoizedState===null&&(n=e.alternate,n!==null&&(n=n.memoizedState,n!==null&&(n=n.dehydrated,n!==null))))try{Z0(n)}catch(t){bn(e,e.return,t)}}function Wp(n){switch(n.tag){case 31:case 13:case 19:var e=n.stateNode;return e===null&&(e=n.stateNode=new lx),e;case 22:return n=n.stateNode,e=n._retryCache,e===null&&(e=n._retryCache=new lx),e;default:throw Error(l(435,n.tag))}}function Wo(n,e){var t=Wp(n);e.forEach(function(o){if(!t.has(o)){t.add(o);var a=cy.bind(null,n,o);o.then(a,a)}})}function ue(n,e){var t=e.deletions;if(t!==null)for(var o=0;o<t.length;o++){var a=t[o],c=n,x=e,p=x;n:for(;p!==null;){switch(p.tag){case 27:if(Nt(p.type)){zn=p.stateNode,le=!1;break n}break;case 5:zn=p.stateNode,le=!1;break n;case 3:case 4:zn=p.stateNode.containerInfo,le=!0;break n}p=p.return}if(zn===null)throw Error(l(160));fx(c,x,a),zn=null,le=!1,c=a.alternate,c!==null&&(c.return=null),a.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)yx(e,n),e=e.sibling}var Ue=null;function yx(n,e){var t=n.alternate,o=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:ue(e,n),xe(n),o&4&&(Xt(3,n,n.return),zr(3,n),Xt(5,n,n.return));break;case 1:ue(e,n),xe(n),o&512&&(Yn||t===null||Ke(t,t.return)),o&64&&tt&&(n=n.updateQueue,n!==null&&(o=n.callbacks,o!==null&&(t=n.shared.hiddenCallbacks,n.shared.hiddenCallbacks=t===null?o:t.concat(o))));break;case 26:var a=Ue;if(ue(e,n),xe(n),o&512&&(Yn||t===null||Ke(t,t.return)),o&4){var c=t!==null?t.memoizedState:null;if(o=n.memoizedState,t===null)if(o===null)if(n.stateNode===null){n:{o=n.type,t=n.memoizedProps,a=a.ownerDocument||a;e:switch(o){case"title":c=a.getElementsByTagName("title")[0],(!c||c[cr]||c[Fn]||c.namespaceURI==="http://www.w3.org/2000/svg"||c.hasAttribute("itemprop"))&&(c=a.createElement(o),a.head.insertBefore(c,a.querySelector("head > title"))),Wn(c,o,t),c[Fn]=n,Zn(c),o=c;break n;case"link":var x=hf("link","href",a).get(o+(t.href||""));if(x){for(var p=0;p<x.length;p++)if(c=x[p],c.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&c.getAttribute("rel")===(t.rel==null?null:t.rel)&&c.getAttribute("title")===(t.title==null?null:t.title)&&c.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){x.splice(p,1);break e}}c=a.createElement(o),Wn(c,o,t),a.head.appendChild(c);break;case"meta":if(x=hf("meta","content",a).get(o+(t.content||""))){for(p=0;p<x.length;p++)if(c=x[p],c.getAttribute("content")===(t.content==null?null:""+t.content)&&c.getAttribute("name")===(t.name==null?null:t.name)&&c.getAttribute("property")===(t.property==null?null:t.property)&&c.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&c.getAttribute("charset")===(t.charSet==null?null:t.charSet)){x.splice(p,1);break e}}c=a.createElement(o),Wn(c,o,t),a.head.appendChild(c);break;default:throw Error(l(468,o))}c[Fn]=n,Zn(c),o=c}n.stateNode=o}else mf(a,n.type,n.stateNode);else n.stateNode=yf(a,o,n.memoizedProps);else c!==o?(c===null?t.stateNode!==null&&(t=t.stateNode,t.parentNode.removeChild(t)):c.count--,o===null?mf(a,n.type,n.stateNode):yf(a,o,n.memoizedProps)):o===null&&n.stateNode!==null&&xi(n,n.memoizedProps,t.memoizedProps)}break;case 27:ue(e,n),xe(n),o&512&&(Yn||t===null||Ke(t,t.return)),t!==null&&o&4&&xi(n,n.memoizedProps,t.memoizedProps);break;case 5:if(ue(e,n),xe(n),o&512&&(Yn||t===null||Ke(t,t.return)),n.flags&32){a=n.stateNode;try{y0(a,"")}catch(V){bn(n,n.return,V)}}o&4&&n.stateNode!=null&&(a=n.memoizedProps,xi(n,a,t!==null?t.memoizedProps:a)),o&1024&&(pi=!0);break;case 6:if(ue(e,n),xe(n),o&4){if(n.stateNode===null)throw Error(l(162));o=n.memoizedProps,t=n.stateNode;try{t.nodeValue=o}catch(V){bn(n,n.return,V)}}break;case 3:if(pa=null,a=Ue,Ue=fa(e.containerInfo),ue(e,n),Ue=a,xe(n),o&4&&t!==null&&t.memoizedState.isDehydrated)try{Z0(e.containerInfo)}catch(V){bn(n,n.return,V)}pi&&(pi=!1,hx(n));break;case 4:o=Ue,Ue=fa(n.stateNode.containerInfo),ue(e,n),xe(n),Ue=o;break;case 12:ue(e,n),xe(n);break;case 31:ue(e,n),xe(n),o&4&&(o=n.updateQueue,o!==null&&(n.updateQueue=null,Wo(n,o)));break;case 13:ue(e,n),xe(n),n.child.flags&8192&&n.memoizedState!==null!=(t!==null&&t.memoizedState!==null)&&(Po=he()),o&4&&(o=n.updateQueue,o!==null&&(n.updateQueue=null,Wo(n,o)));break;case 22:a=n.memoizedState!==null;var v=t!==null&&t.memoizedState!==null,A=tt,M=Yn;if(tt=A||a,Yn=M||v,ue(e,n),Yn=M,tt=A,xe(n),o&8192)n:for(e=n.stateNode,e._visibility=a?e._visibility&-2:e._visibility|1,a&&(t===null||v||tt||Yn||t0(n)),t=null,e=n;;){if(e.tag===5||e.tag===26){if(t===null){v=t=e;try{if(c=v.stateNode,a)x=c.style,typeof x.setProperty=="function"?x.setProperty("display","none","important"):x.display="none";else{p=v.stateNode;var R=v.memoizedProps.style,_=R!=null&&R.hasOwnProperty("display")?R.display:null;p.style.display=_==null||typeof _=="boolean"?"":(""+_).trim()}}catch(V){bn(v,v.return,V)}}}else if(e.tag===6){if(t===null){v=e;try{v.stateNode.nodeValue=a?"":v.memoizedProps}catch(V){bn(v,v.return,V)}}}else if(e.tag===18){if(t===null){v=e;try{var j=v.stateNode;a?of(j,!0):of(v.stateNode,!1)}catch(V){bn(v,v.return,V)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===n)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break n;for(;e.sibling===null;){if(e.return===null||e.return===n)break n;t===e&&(t=null),e=e.return}t===e&&(t=null),e.sibling.return=e.return,e=e.sibling}o&4&&(o=n.updateQueue,o!==null&&(t=o.retryQueue,t!==null&&(o.retryQueue=null,Wo(n,t))));break;case 19:ue(e,n),xe(n),o&4&&(o=n.updateQueue,o!==null&&(n.updateQueue=null,Wo(n,o)));break;case 30:break;case 21:break;default:ue(e,n),xe(n)}}function xe(n){var e=n.flags;if(e&2){try{for(var t,o=n.return;o!==null;){if(cx(o)){t=o;break}o=o.return}if(t==null)throw Error(l(160));switch(t.tag){case 27:var a=t.stateNode,c=fi(n);$o(n,c,a);break;case 5:var x=t.stateNode;t.flags&32&&(y0(x,""),t.flags&=-33);var p=fi(n);$o(n,p,x);break;case 3:case 4:var v=t.stateNode.containerInfo,A=fi(n);si(n,A,v);break;default:throw Error(l(161))}}catch(M){bn(n,n.return,M)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function hx(n){if(n.subtreeFlags&1024)for(n=n.child;n!==null;){var e=n;hx(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),n=n.sibling}}function ot(n,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)ux(n,e.alternate,e),e=e.sibling}function t0(n){for(n=n.child;n!==null;){var e=n;switch(e.tag){case 0:case 11:case 14:case 15:Xt(4,e,e.return),t0(e);break;case 1:Ke(e,e.return);var t=e.stateNode;typeof t.componentWillUnmount=="function"&&ox(e,e.return,t),t0(e);break;case 27:Kr(e.stateNode);case 26:case 5:Ke(e,e.return),t0(e);break;case 22:e.memoizedState===null&&t0(e);break;case 30:t0(e);break;default:t0(e)}n=n.sibling}}function at(n,e,t){for(t=t&&(e.subtreeFlags&8772)!==0,e=e.child;e!==null;){var o=e.alternate,a=n,c=e,x=c.flags;switch(c.tag){case 0:case 11:case 15:at(a,c,t),zr(4,c);break;case 1:if(at(a,c,t),o=c,a=o.stateNode,typeof a.componentDidMount=="function")try{a.componentDidMount()}catch(A){bn(o,o.return,A)}if(o=c,a=o.updateQueue,a!==null){var p=o.stateNode;try{var v=a.shared.hiddenCallbacks;if(v!==null)for(a.shared.hiddenCallbacks=null,a=0;a<v.length;a++)V2(v[a],p)}catch(A){bn(o,o.return,A)}}t&&x&64&&rx(c),Mr(c,c.return);break;case 27:ix(c);case 26:case 5:at(a,c,t),t&&o===null&&x&4&&ax(c),Mr(c,c.return);break;case 12:at(a,c,t);break;case 31:at(a,c,t),t&&x&4&&sx(a,c);break;case 13:at(a,c,t),t&&x&4&&px(a,c);break;case 22:c.memoizedState===null&&at(a,c,t),Mr(c,c.return);break;case 30:break;default:at(a,c,t)}e=e.sibling}}function yi(n,e){var t=null;n!==null&&n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),n=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),n!==t&&(n!=null&&n.refCount++,t!=null&&vr(t))}function hi(n,e){n=null,e.alternate!==null&&(n=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==n&&(e.refCount++,n!=null&&vr(n))}function Be(n,e,t,o){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)mx(n,e,t,o),e=e.sibling}function mx(n,e,t,o){var a=e.flags;switch(e.tag){case 0:case 11:case 15:Be(n,e,t,o),a&2048&&zr(9,e);break;case 1:Be(n,e,t,o);break;case 3:Be(n,e,t,o),a&2048&&(n=null,e.alternate!==null&&(n=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==n&&(e.refCount++,n!=null&&vr(n)));break;case 12:if(a&2048){Be(n,e,t,o),n=e.stateNode;try{var c=e.memoizedProps,x=c.id,p=c.onPostCommit;typeof p=="function"&&p(x,e.alternate===null?"mount":"update",n.passiveEffectDuration,-0)}catch(v){bn(e,e.return,v)}}else Be(n,e,t,o);break;case 31:Be(n,e,t,o);break;case 13:Be(n,e,t,o);break;case 23:break;case 22:c=e.stateNode,x=e.alternate,e.memoizedState!==null?c._visibility&2?Be(n,e,t,o):wr(n,e):c._visibility&2?Be(n,e,t,o):(c._visibility|=2,w0(n,e,t,o,(e.subtreeFlags&10256)!==0||!1)),a&2048&&yi(x,e);break;case 24:Be(n,e,t,o),a&2048&&hi(e.alternate,e);break;default:Be(n,e,t,o)}}function w0(n,e,t,o,a){for(a=a&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var c=n,x=e,p=t,v=o,A=x.flags;switch(x.tag){case 0:case 11:case 15:w0(c,x,p,v,a),zr(8,x);break;case 23:break;case 22:var M=x.stateNode;x.memoizedState!==null?M._visibility&2?w0(c,x,p,v,a):wr(c,x):(M._visibility|=2,w0(c,x,p,v,a)),a&&A&2048&&yi(x.alternate,x);break;case 24:w0(c,x,p,v,a),a&&A&2048&&hi(x.alternate,x);break;default:w0(c,x,p,v,a)}e=e.sibling}}function wr(n,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var t=n,o=e,a=o.flags;switch(o.tag){case 22:wr(t,o),a&2048&&yi(o.alternate,o);break;case 24:wr(t,o),a&2048&&hi(o.alternate,o);break;default:wr(t,o)}e=e.sibling}}var Rr=8192;function R0(n,e,t){if(n.subtreeFlags&Rr)for(n=n.child;n!==null;)dx(n,e,t),n=n.sibling}function dx(n,e,t){switch(n.tag){case 26:R0(n,e,t),n.flags&Rr&&n.memoizedState!==null&&Uy(t,Ue,n.memoizedState,n.memoizedProps);break;case 5:R0(n,e,t);break;case 3:case 4:var o=Ue;Ue=fa(n.stateNode.containerInfo),R0(n,e,t),Ue=o;break;case 22:n.memoizedState===null&&(o=n.alternate,o!==null&&o.memoizedState!==null?(o=Rr,Rr=16777216,R0(n,e,t),Rr=o):R0(n,e,t));break;default:R0(n,e,t)}}function qx(n){var e=n.alternate;if(e!==null&&(n=e.child,n!==null)){e.child=null;do e=n.sibling,n.sibling=null,n=e;while(n!==null)}}function Dr(n){var e=n.deletions;if((n.flags&16)!==0){if(e!==null)for(var t=0;t<e.length;t++){var o=e[t];Vn=o,gx(o,n)}qx(n)}if(n.subtreeFlags&10256)for(n=n.child;n!==null;)vx(n),n=n.sibling}function vx(n){switch(n.tag){case 0:case 11:case 15:Dr(n),n.flags&2048&&Xt(9,n,n.return);break;case 3:Dr(n);break;case 12:Dr(n);break;case 22:var e=n.stateNode;n.memoizedState!==null&&e._visibility&2&&(n.return===null||n.return.tag!==13)?(e._visibility&=-3,Io(n)):Dr(n);break;default:Dr(n)}}function Io(n){var e=n.deletions;if((n.flags&16)!==0){if(e!==null)for(var t=0;t<e.length;t++){var o=e[t];Vn=o,gx(o,n)}qx(n)}for(n=n.child;n!==null;){switch(e=n,e.tag){case 0:case 11:case 15:Xt(8,e,e.return),Io(e);break;case 22:t=e.stateNode,t._visibility&2&&(t._visibility&=-3,Io(e));break;default:Io(e)}n=n.sibling}}function gx(n,e){for(;Vn!==null;){var t=Vn;switch(t.tag){case 0:case 11:case 15:Xt(8,t,e);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var o=t.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:vr(t.memoizedState.cache)}if(o=t.child,o!==null)o.return=t,Vn=o;else n:for(t=n;Vn!==null;){o=Vn;var a=o.sibling,c=o.return;if(xx(o),o===t){Vn=null;break n}if(a!==null){a.return=c,Vn=a;break n}Vn=c}}}var Ip={getCacheForType:function(n){var e=Jn(Bn),t=e.data.get(n);return t===void 0&&(t=n(),e.data.set(n,t)),t},cacheSignal:function(){return Jn(Bn).controller.signal}},Pp=typeof WeakMap=="function"?WeakMap:Map,gn=0,jn=null,fn=null,pn=0,Xn=0,Se=null,bt=!1,D0=!1,mi=!1,ct=0,Rn=0,At=0,r0=0,di=0,Xe=0,U0=0,Ur=null,fe=null,qi=!1,Po=0,Ox=0,na=1/0,ea=null,_t=null,Gn=0,Et=null,B0=null,it=0,vi=0,gi=null,Sx=null,Br=0,Oi=null;function be(){return(gn&2)!==0&&pn!==0?pn&-pn:z.T!==null?Ei():Bl()}function Xx(){if(Xe===0)if((pn&536870912)===0||hn){var n=lo;lo<<=1,(lo&3932160)===0&&(lo=262144),Xe=n}else Xe=536870912;return n=ge.current,n!==null&&(n.flags|=32),Xe}function se(n,e,t){(n===jn&&(Xn===2||Xn===9)||n.cancelPendingCommit!==null)&&(H0(n,0),Tt(n,pn,Xe,!1)),ar(n,t),((gn&2)===0||n!==jn)&&(n===jn&&((gn&2)===0&&(r0|=t),Rn===4&&Tt(n,pn,Xe,!1)),Ge(n))}function bx(n,e,t){if((gn&6)!==0)throw Error(l(327));var o=!t&&(e&127)===0&&(e&n.expiredLanes)===0||or(n,e),a=o?ty(n,e):Xi(n,e,!0),c=o;do{if(a===0){D0&&!o&&Tt(n,e,0,!1);break}else{if(t=n.current.alternate,c&&!ny(t)){a=Xi(n,e,!1),c=!1;continue}if(a===2){if(c=e,n.errorRecoveryDisabledLanes&c)var x=0;else x=n.pendingLanes&-536870913,x=x!==0?x:x&536870912?536870912:0;if(x!==0){e=x;n:{var p=n;a=Ur;var v=p.current.memoizedState.isDehydrated;if(v&&(H0(p,x).flags|=256),x=Xi(p,x,!1),x!==2){if(mi&&!v){p.errorRecoveryDisabledLanes|=c,r0|=c,a=4;break n}c=fe,fe=a,c!==null&&(fe===null?fe=c:fe.push.apply(fe,c))}a=x}if(c=!1,a!==2)continue}}if(a===1){H0(n,0),Tt(n,e,0,!0);break}n:{switch(o=n,c=a,c){case 0:case 1:throw Error(l(345));case 4:if((e&4194048)!==e)break;case 6:Tt(o,e,Xe,!bt);break n;case 2:fe=null;break;case 3:case 5:break;default:throw Error(l(329))}if((e&62914560)===e&&(a=Po+300-he(),10<a)){if(Tt(o,e,Xe,!bt),xo(o,0,!0)!==0)break n;it=e,o.timeoutHandle=ef(Ax.bind(null,o,t,fe,ea,qi,e,Xe,r0,U0,bt,c,"Throttled",-0,0),a);break n}Ax(o,t,fe,ea,qi,e,Xe,r0,U0,bt,c,null,-0,0)}}break}while(!0);Ge(n)}function Ax(n,e,t,o,a,c,x,p,v,A,M,R,_,j){if(n.timeoutHandle=-1,R=e.subtreeFlags,R&8192||(R&16785408)===16785408){R={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ve},dx(e,c,R);var V=(c&62914560)===c?Po-he():(c&4194048)===c?Ox-he():0;if(V=By(R,V),V!==null){it=c,n.cancelPendingCommit=V(Mx.bind(null,n,e,c,t,o,a,x,p,v,M,R,null,_,j)),Tt(n,c,x,!A);return}}Mx(n,e,c,t,o,a,x,p,v)}function ny(n){for(var e=n;;){var t=e.tag;if((t===0||t===11||t===15)&&e.flags&16384&&(t=e.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var o=0;o<t.length;o++){var a=t[o],c=a.getSnapshot;a=a.value;try{if(!qe(c(),a))return!1}catch{return!1}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Tt(n,e,t,o){e&=~di,e&=~r0,n.suspendedLanes|=e,n.pingedLanes&=~e,o&&(n.warmLanes|=e),o=n.expirationTimes;for(var a=e;0<a;){var c=31-de(a),x=1<<c;o[c]=-1,a&=~x}t!==0&&Rl(n,t,e)}function ta(){return(gn&6)===0?(Hr(0),!1):!0}function Si(){if(fn!==null){if(Xn===0)var n=fn.return;else n=fn,$e=kt=null,Bc(n),j0=null,Or=0,n=fn;for(;n!==null;)tx(n.alternate,n),n=n.return;fn=null}}function H0(n,e){var t=n.timeoutHandle;t!==-1&&(n.timeoutHandle=-1,gy(t)),t=n.cancelPendingCommit,t!==null&&(n.cancelPendingCommit=null,t()),it=0,Si(),jn=n,fn=t=ke(n.current,null),pn=e,Xn=0,Se=null,bt=!1,D0=or(n,e),mi=!1,U0=Xe=di=r0=At=Rn=0,fe=Ur=null,qi=!1,(e&8)!==0&&(e|=e&32);var o=n.entangledLanes;if(o!==0)for(n=n.entanglements,o&=e;0<o;){var a=31-de(o),c=1<<a;e|=n[a],o&=~c}return ct=e,Xo(),t}function _x(n,e){cn=null,z.H=jr,e===T0||e===Co?(e=K2(),Xn=3):e===_c?(e=K2(),Xn=4):Xn=e===ni?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,Se=e,fn===null&&(Rn=1,Zo(n,Te(e,n.current)))}function Ex(){var n=ge.current;return n===null?!0:(pn&4194048)===pn?ze===null:(pn&62914560)===pn||(pn&536870912)!==0?n===ze:!1}function Tx(){var n=z.H;return z.H=jr,n===null?jr:n}function jx(){var n=z.A;return z.A=Ip,n}function ra(){Rn=4,bt||(pn&4194048)!==pn&&ge.current!==null||(D0=!0),(At&134217727)===0&&(r0&134217727)===0||jn===null||Tt(jn,pn,Xe,!1)}function Xi(n,e,t){var o=gn;gn|=2;var a=Tx(),c=jx();(jn!==n||pn!==e)&&(ea=null,H0(n,e)),e=!1;var x=Rn;n:do try{if(Xn!==0&&fn!==null){var p=fn,v=Se;switch(Xn){case 8:Si(),x=6;break n;case 3:case 2:case 9:case 6:ge.current===null&&(e=!0);var A=Xn;if(Xn=0,Se=null,L0(n,p,v,A),t&&D0){x=0;break n}break;default:A=Xn,Xn=0,Se=null,L0(n,p,v,A)}}ey(),x=Rn;break}catch(M){_x(n,M)}while(!0);return e&&n.shellSuspendCounter++,$e=kt=null,gn=o,z.H=a,z.A=c,fn===null&&(jn=null,pn=0,Xo()),x}function ey(){for(;fn!==null;)Nx(fn)}function ty(n,e){var t=gn;gn|=2;var o=Tx(),a=jx();jn!==n||pn!==e?(ea=null,na=he()+500,H0(n,e)):D0=or(n,e);n:do try{if(Xn!==0&&fn!==null){e=fn;var c=Se;e:switch(Xn){case 1:Xn=0,Se=null,L0(n,e,c,1);break;case 2:case 9:if(L2(c)){Xn=0,Se=null,Cx(e);break}e=function(){Xn!==2&&Xn!==9||jn!==n||(Xn=7),Ge(n)},c.then(e,e);break n;case 3:Xn=7;break n;case 4:Xn=5;break n;case 7:L2(c)?(Xn=0,Se=null,Cx(e)):(Xn=0,Se=null,L0(n,e,c,7));break;case 5:var x=null;switch(fn.tag){case 26:x=fn.memoizedState;case 5:case 27:var p=fn;if(x?df(x):p.stateNode.complete){Xn=0,Se=null;var v=p.sibling;if(v!==null)fn=v;else{var A=p.return;A!==null?(fn=A,oa(A)):fn=null}break e}}Xn=0,Se=null,L0(n,e,c,5);break;case 6:Xn=0,Se=null,L0(n,e,c,6);break;case 8:Si(),Rn=6;break n;default:throw Error(l(462))}}ry();break}catch(M){_x(n,M)}while(!0);return $e=kt=null,z.H=o,z.A=a,gn=t,fn!==null?0:(jn=null,pn=0,Xo(),Rn)}function ry(){for(;fn!==null&&!_1();)Nx(fn)}function Nx(n){var e=nx(n.alternate,n,ct);n.memoizedProps=n.pendingProps,e===null?oa(n):fn=e}function Cx(n){var e=n,t=e.alternate;switch(e.tag){case 15:case 0:e=ku(t,e,e.pendingProps,e.type,void 0,pn);break;case 11:e=ku(t,e,e.pendingProps,e.type.render,e.ref,pn);break;case 5:Bc(e);default:tx(t,e),e=fn=j2(e,ct),e=nx(t,e,ct)}n.memoizedProps=n.pendingProps,e===null?oa(n):fn=e}function L0(n,e,t,o){$e=kt=null,Bc(e),j0=null,Or=0;var a=e.return;try{if(Zp(n,a,e,t,pn)){Rn=1,Zo(n,Te(t,n.current)),fn=null;return}}catch(c){if(a!==null)throw fn=a,c;Rn=1,Zo(n,Te(t,n.current)),fn=null;return}e.flags&32768?(hn||o===1?n=!0:D0||(pn&536870912)!==0?n=!1:(bt=n=!0,(o===2||o===9||o===3||o===6)&&(o=ge.current,o!==null&&o.tag===13&&(o.flags|=16384))),zx(e,n)):oa(e)}function oa(n){var e=n;do{if((e.flags&32768)!==0){zx(e,bt);return}n=e.return;var t=kp(e.alternate,e,ct);if(t!==null){fn=t;return}if(e=e.sibling,e!==null){fn=e;return}fn=e=n}while(e!==null);Rn===0&&(Rn=5)}function zx(n,e){do{var t=Jp(n.alternate,n);if(t!==null){t.flags&=32767,fn=t;return}if(t=n.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!e&&(n=n.sibling,n!==null)){fn=n;return}fn=n=t}while(n!==null);Rn=6,fn=null}function Mx(n,e,t,o,a,c,x,p,v){n.cancelPendingCommit=null;do aa();while(Gn!==0);if((gn&6)!==0)throw Error(l(327));if(e!==null){if(e===n.current)throw Error(l(177));if(c=e.lanes|e.childLanes,c|=fc,D1(n,t,c,x,p,v),n===jn&&(fn=jn=null,pn=0),B0=e,Et=n,it=t,vi=c,gi=a,Sx=o,(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?(n.callbackNode=null,n.callbackPriority=0,iy(co,function(){return Bx(),null})):(n.callbackNode=null,n.callbackPriority=0),o=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||o){o=z.T,z.T=null,a=H.p,H.p=2,x=gn,gn|=4;try{$p(n,e,t)}finally{gn=x,H.p=a,z.T=o}}Gn=1,wx(),Rx(),Dx()}}function wx(){if(Gn===1){Gn=0;var n=Et,e=B0,t=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||t){t=z.T,z.T=null;var o=H.p;H.p=2;var a=gn;gn|=4;try{yx(e,n);var c=Ri,x=g2(n.containerInfo),p=c.focusedElem,v=c.selectionRange;if(x!==p&&p&&p.ownerDocument&&v2(p.ownerDocument.documentElement,p)){if(v!==null&&cc(p)){var A=v.start,M=v.end;if(M===void 0&&(M=A),"selectionStart"in p)p.selectionStart=A,p.selectionEnd=Math.min(M,p.value.length);else{var R=p.ownerDocument||document,_=R&&R.defaultView||window;if(_.getSelection){var j=_.getSelection(),V=p.textContent.length,nn=Math.min(v.start,V),En=v.end===void 0?nn:Math.min(v.end,V);!j.extend&&nn>En&&(x=En,En=nn,nn=x);var X=q2(p,nn),S=q2(p,En);if(X&&S&&(j.rangeCount!==1||j.anchorNode!==X.node||j.anchorOffset!==X.offset||j.focusNode!==S.node||j.focusOffset!==S.offset)){var b=R.createRange();b.setStart(X.node,X.offset),j.removeAllRanges(),nn>En?(j.addRange(b),j.extend(S.node,S.offset)):(b.setEnd(S.node,S.offset),j.addRange(b))}}}}for(R=[],j=p;j=j.parentNode;)j.nodeType===1&&R.push({element:j,left:j.scrollLeft,top:j.scrollTop});for(typeof p.focus=="function"&&p.focus(),p=0;p<R.length;p++){var w=R[p];w.element.scrollLeft=w.left,w.element.scrollTop=w.top}}da=!!wi,Ri=wi=null}finally{gn=a,H.p=o,z.T=t}}n.current=e,Gn=2}}function Rx(){if(Gn===2){Gn=0;var n=Et,e=B0,t=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||t){t=z.T,z.T=null;var o=H.p;H.p=2;var a=gn;gn|=4;try{ux(n,e.alternate,e)}finally{gn=a,H.p=o,z.T=t}}Gn=3}}function Dx(){if(Gn===4||Gn===3){Gn=0,E1();var n=Et,e=B0,t=it,o=Sx;(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?Gn=5:(Gn=0,B0=Et=null,Ux(n,n.pendingLanes));var a=n.pendingLanes;if(a===0&&(_t=null),Ya(t),e=e.stateNode,me&&typeof me.onCommitFiberRoot=="function")try{me.onCommitFiberRoot(rr,e,void 0,(e.current.flags&128)===128)}catch{}if(o!==null){e=z.T,a=H.p,H.p=2,z.T=null;try{for(var c=n.onRecoverableError,x=0;x<o.length;x++){var p=o[x];c(p.value,{componentStack:p.stack})}}finally{z.T=e,H.p=a}}(it&3)!==0&&aa(),Ge(n),a=n.pendingLanes,(t&261930)!==0&&(a&42)!==0?n===Oi?Br++:(Br=0,Oi=n):Br=0,Hr(0)}}function Ux(n,e){(n.pooledCacheLanes&=e)===0&&(e=n.pooledCache,e!=null&&(n.pooledCache=null,vr(e)))}function aa(){return wx(),Rx(),Dx(),Bx()}function Bx(){if(Gn!==5)return!1;var n=Et,e=vi;vi=0;var t=Ya(it),o=z.T,a=H.p;try{H.p=32>t?32:t,z.T=null,t=gi,gi=null;var c=Et,x=it;if(Gn=0,B0=Et=null,it=0,(gn&6)!==0)throw Error(l(331));var p=gn;if(gn|=4,vx(c.current),mx(c,c.current,x,t),gn=p,Hr(0,!1),me&&typeof me.onPostCommitFiberRoot=="function")try{me.onPostCommitFiberRoot(rr,c)}catch{}return!0}finally{H.p=a,z.T=o,Ux(n,e)}}function Hx(n,e,t){e=Te(t,e),e=Pc(n.stateNode,e,2),n=gt(n,e,2),n!==null&&(ar(n,2),Ge(n))}function bn(n,e,t){if(n.tag===3)Hx(n,n,t);else for(;e!==null;){if(e.tag===3){Hx(e,n,t);break}else if(e.tag===1){var o=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(_t===null||!_t.has(o))){n=Te(t,n),t=Lu(2),o=gt(e,t,2),o!==null&&(Yu(t,o,e,n),ar(o,2),Ge(o));break}}e=e.return}}function bi(n,e,t){var o=n.pingCache;if(o===null){o=n.pingCache=new Pp;var a=new Set;o.set(e,a)}else a=o.get(e),a===void 0&&(a=new Set,o.set(e,a));a.has(t)||(mi=!0,a.add(t),n=oy.bind(null,n,e,t),e.then(n,n))}function oy(n,e,t){var o=n.pingCache;o!==null&&o.delete(e),n.pingedLanes|=n.suspendedLanes&t,n.warmLanes&=~t,jn===n&&(pn&t)===t&&(Rn===4||Rn===3&&(pn&62914560)===pn&&300>he()-Po?(gn&2)===0&&H0(n,0):di|=t,U0===pn&&(U0=0)),Ge(n)}function Lx(n,e){e===0&&(e=wl()),n=Zt(n,e),n!==null&&(ar(n,e),Ge(n))}function ay(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),Lx(n,t)}function cy(n,e){var t=0;switch(n.tag){case 31:case 13:var o=n.stateNode,a=n.memoizedState;a!==null&&(t=a.retryLane);break;case 19:o=n.stateNode;break;case 22:o=n.stateNode._retryCache;break;default:throw Error(l(314))}o!==null&&o.delete(e),Lx(n,t)}function iy(n,e){return Ua(n,e)}var ca=null,Y0=null,Ai=!1,ia=!1,_i=!1,jt=0;function Ge(n){n!==Y0&&n.next===null&&(Y0===null?ca=Y0=n:Y0=Y0.next=n),ia=!0,Ai||(Ai=!0,uy())}function Hr(n,e){if(!_i&&ia){_i=!0;do for(var t=!1,o=ca;o!==null;){if(n!==0){var a=o.pendingLanes;if(a===0)var c=0;else{var x=o.suspendedLanes,p=o.pingedLanes;c=(1<<31-de(42|n)+1)-1,c&=a&~(x&~p),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(t=!0,Qx(o,c))}else c=pn,c=xo(o,o===jn?c:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(c&3)===0||or(o,c)||(t=!0,Qx(o,c));o=o.next}while(t);_i=!1}}function ly(){Yx()}function Yx(){ia=Ai=!1;var n=0;jt!==0&&vy()&&(n=jt);for(var e=he(),t=null,o=ca;o!==null;){var a=o.next,c=Kx(o,e);c===0?(o.next=null,t===null?ca=a:t.next=a,a===null&&(Y0=t)):(t=o,(n!==0||(c&3)!==0)&&(ia=!0)),o=a}Gn!==0&&Gn!==5||Hr(n),jt!==0&&(jt=0)}function Kx(n,e){for(var t=n.suspendedLanes,o=n.pingedLanes,a=n.expirationTimes,c=n.pendingLanes&-62914561;0<c;){var x=31-de(c),p=1<<x,v=a[x];v===-1?((p&t)===0||(p&o)!==0)&&(a[x]=R1(p,e)):v<=e&&(n.expiredLanes|=p),c&=~p}if(e=jn,t=pn,t=xo(n,n===e?t:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),o=n.callbackNode,t===0||n===e&&(Xn===2||Xn===9)||n.cancelPendingCommit!==null)return o!==null&&o!==null&&Ba(o),n.callbackNode=null,n.callbackPriority=0;if((t&3)===0||or(n,t)){if(e=t&-t,e===n.callbackPriority)return e;switch(o!==null&&Ba(o),Ya(t)){case 2:case 8:t=zl;break;case 32:t=co;break;case 268435456:t=Ml;break;default:t=co}return o=Gx.bind(null,n),t=Ua(t,o),n.callbackPriority=e,n.callbackNode=t,e}return o!==null&&o!==null&&Ba(o),n.callbackPriority=2,n.callbackNode=null,2}function Gx(n,e){if(Gn!==0&&Gn!==5)return n.callbackNode=null,n.callbackPriority=0,null;var t=n.callbackNode;if(aa()&&n.callbackNode!==t)return null;var o=pn;return o=xo(n,n===jn?o:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),o===0?null:(bx(n,o,e),Kx(n,he()),n.callbackNode!=null&&n.callbackNode===t?Gx.bind(null,n):null)}function Qx(n,e){if(aa())return null;bx(n,e,!0)}function uy(){Oy(function(){(gn&6)!==0?Ua(Cl,ly):Yx()})}function Ei(){if(jt===0){var n=_0;n===0&&(n=io,io<<=1,(io&261888)===0&&(io=256)),jt=n}return jt}function Zx(n){return n==null||typeof n=="symbol"||typeof n=="boolean"?null:typeof n=="function"?n:yo(""+n)}function Vx(n,e){var t=e.ownerDocument.createElement("input");return t.name=e.name,t.value=e.value,n.id&&t.setAttribute("form",n.id),e.parentNode.insertBefore(t,e),n=new FormData(n),t.parentNode.removeChild(t),n}function xy(n,e,t,o,a){if(e==="submit"&&t&&t.stateNode===a){var c=Zx((a[ce]||null).action),x=o.submitter;x&&(e=(e=x[ce]||null)?Zx(e.formAction):x.getAttribute("formAction"),e!==null&&(c=e,x=null));var p=new vo("action","action",null,o,a);n.push({event:p,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(jt!==0){var v=x?Vx(a,x):new FormData(a);Fc(t,{pending:!0,data:v,method:a.method,action:c},null,v)}}else typeof c=="function"&&(p.preventDefault(),v=x?Vx(a,x):new FormData(a),Fc(t,{pending:!0,data:v,method:a.method,action:c},c,v))},currentTarget:a}]})}}for(var Ti=0;Ti<xc.length;Ti++){var ji=xc[Ti],fy=ji.toLowerCase(),sy=ji[0].toUpperCase()+ji.slice(1);De(fy,"on"+sy)}De(X2,"onAnimationEnd"),De(b2,"onAnimationIteration"),De(A2,"onAnimationStart"),De("dblclick","onDoubleClick"),De("focusin","onFocus"),De("focusout","onBlur"),De(Tp,"onTransitionRun"),De(jp,"onTransitionStart"),De(Np,"onTransitionCancel"),De(_2,"onTransitionEnd"),s0("onMouseEnter",["mouseout","mouseover"]),s0("onMouseLeave",["mouseout","mouseover"]),s0("onPointerEnter",["pointerout","pointerover"]),s0("onPointerLeave",["pointerout","pointerover"]),Yt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Yt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Yt("onBeforeInput",["compositionend","keypress","textInput","paste"]),Yt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Yt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Yt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Lr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),py=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Lr));function Fx(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var o=n[t],a=o.event;o=o.listeners;n:{var c=void 0;if(e)for(var x=o.length-1;0<=x;x--){var p=o[x],v=p.instance,A=p.currentTarget;if(p=p.listener,v!==c&&a.isPropagationStopped())break n;c=p,a.currentTarget=A;try{c(a)}catch(M){So(M)}a.currentTarget=null,c=v}else for(x=0;x<o.length;x++){if(p=o[x],v=p.instance,A=p.currentTarget,p=p.listener,v!==c&&a.isPropagationStopped())break n;c=p,a.currentTarget=A;try{c(a)}catch(M){So(M)}a.currentTarget=null,c=v}}}}function sn(n,e){var t=e[Ka];t===void 0&&(t=e[Ka]=new Set);var o=n+"__bubble";t.has(o)||(kx(e,n,2,!1),t.add(o))}function Ni(n,e,t){var o=0;e&&(o|=4),kx(t,n,o,e)}var la="_reactListening"+Math.random().toString(36).slice(2);function Ci(n){if(!n[la]){n[la]=!0,Yl.forEach(function(t){t!=="selectionchange"&&(py.has(t)||Ni(t,!1,n),Ni(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[la]||(e[la]=!0,Ni("selectionchange",!1,e))}}function kx(n,e,t,o){switch(bf(e)){case 2:var a=Yy;break;case 8:a=Ky;break;default:a=Vi}t=a.bind(null,e,t,n),a=void 0,!Wa||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(a=!0),o?a!==void 0?n.addEventListener(e,t,{capture:!0,passive:a}):n.addEventListener(e,t,!0):a!==void 0?n.addEventListener(e,t,{passive:a}):n.addEventListener(e,t,!1)}function zi(n,e,t,o,a){var c=o;if((e&1)===0&&(e&2)===0&&o!==null)n:for(;;){if(o===null)return;var x=o.tag;if(x===3||x===4){var p=o.stateNode.containerInfo;if(p===a)break;if(x===4)for(x=o.return;x!==null;){var v=x.tag;if((v===3||v===4)&&x.stateNode.containerInfo===a)return;x=x.return}for(;p!==null;){if(x=u0(p),x===null)return;if(v=x.tag,v===5||v===6||v===26||v===27){o=c=x;continue n}p=p.parentNode}}o=o.return}Pl(function(){var A=c,M=Ja(t),R=[];n:{var _=E2.get(n);if(_!==void 0){var j=vo,V=n;switch(n){case"keypress":if(mo(t)===0)break n;case"keydown":case"keyup":j=cp;break;case"focusin":V="focus",j=ec;break;case"focusout":V="blur",j=ec;break;case"beforeblur":case"afterblur":j=ec;break;case"click":if(t.button===2)break n;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":j=t2;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":j=k1;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":j=up;break;case X2:case b2:case A2:j=W1;break;case _2:j=fp;break;case"scroll":case"scrollend":j=V1;break;case"wheel":j=pp;break;case"copy":case"cut":case"paste":j=P1;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":j=o2;break;case"toggle":case"beforetoggle":j=hp}var nn=(e&4)!==0,En=!nn&&(n==="scroll"||n==="scrollend"),X=nn?_!==null?_+"Capture":null:_;nn=[];for(var S=A,b;S!==null;){var w=S;if(b=w.stateNode,w=w.tag,w!==5&&w!==26&&w!==27||b===null||X===null||(w=lr(S,X),w!=null&&nn.push(Yr(S,w,b))),En)break;S=S.return}0<nn.length&&(_=new j(_,V,null,t,M),R.push({event:_,listeners:nn}))}}if((e&7)===0){n:{if(_=n==="mouseover"||n==="pointerover",j=n==="mouseout"||n==="pointerout",_&&t!==ka&&(V=t.relatedTarget||t.fromElement)&&(u0(V)||V[l0]))break n;if((j||_)&&(_=M.window===M?M:(_=M.ownerDocument)?_.defaultView||_.parentWindow:window,j?(V=t.relatedTarget||t.toElement,j=A,V=V?u0(V):null,V!==null&&(En=h(V),nn=V.tag,V!==En||nn!==5&&nn!==27&&nn!==6)&&(V=null)):(j=null,V=A),j!==V)){if(nn=t2,w="onMouseLeave",X="onMouseEnter",S="mouse",(n==="pointerout"||n==="pointerover")&&(nn=o2,w="onPointerLeave",X="onPointerEnter",S="pointer"),En=j==null?_:ir(j),b=V==null?_:ir(V),_=new nn(w,S+"leave",j,t,M),_.target=En,_.relatedTarget=b,w=null,u0(M)===A&&(nn=new nn(X,S+"enter",V,t,M),nn.target=b,nn.relatedTarget=En,w=nn),En=w,j&&V)e:{for(nn=yy,X=j,S=V,b=0,w=X;w;w=nn(w))b++;w=0;for(var P=S;P;P=nn(P))w++;for(;0<b-w;)X=nn(X),b--;for(;0<w-b;)S=nn(S),w--;for(;b--;){if(X===S||S!==null&&X===S.alternate){nn=X;break e}X=nn(X),S=nn(S)}nn=null}else nn=null;j!==null&&Jx(R,_,j,nn,!1),V!==null&&En!==null&&Jx(R,En,V,nn,!0)}}n:{if(_=A?ir(A):window,j=_.nodeName&&_.nodeName.toLowerCase(),j==="select"||j==="input"&&_.type==="file")var qn=s2;else if(x2(_))if(p2)qn=Ap;else{qn=Xp;var k=Sp}else j=_.nodeName,!j||j.toLowerCase()!=="input"||_.type!=="checkbox"&&_.type!=="radio"?A&&Fa(A.elementType)&&(qn=s2):qn=bp;if(qn&&(qn=qn(n,A))){f2(R,qn,t,M);break n}k&&k(n,_,A),n==="focusout"&&A&&_.type==="number"&&A.memoizedProps.value!=null&&Va(_,"number",_.value)}switch(k=A?ir(A):window,n){case"focusin":(x2(k)||k.contentEditable==="true")&&(q0=k,ic=A,mr=null);break;case"focusout":mr=ic=q0=null;break;case"mousedown":lc=!0;break;case"contextmenu":case"mouseup":case"dragend":lc=!1,O2(R,t,M);break;case"selectionchange":if(Ep)break;case"keydown":case"keyup":O2(R,t,M)}var ln;if(rc)n:{switch(n){case"compositionstart":var yn="onCompositionStart";break n;case"compositionend":yn="onCompositionEnd";break n;case"compositionupdate":yn="onCompositionUpdate";break n}yn=void 0}else d0?l2(n,t)&&(yn="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(yn="onCompositionStart");yn&&(a2&&t.locale!=="ko"&&(d0||yn!=="onCompositionStart"?yn==="onCompositionEnd"&&d0&&(ln=n2()):(pt=M,Ia="value"in pt?pt.value:pt.textContent,d0=!0)),k=ua(A,yn),0<k.length&&(yn=new r2(yn,n,null,t,M),R.push({event:yn,listeners:k}),ln?yn.data=ln:(ln=u2(t),ln!==null&&(yn.data=ln)))),(ln=dp?qp(n,t):vp(n,t))&&(yn=ua(A,"onBeforeInput"),0<yn.length&&(k=new r2("onBeforeInput","beforeinput",null,t,M),R.push({event:k,listeners:yn}),k.data=ln)),xy(R,n,A,t,M)}Fx(R,e)})}function Yr(n,e,t){return{instance:n,listener:e,currentTarget:t}}function ua(n,e){for(var t=e+"Capture",o=[];n!==null;){var a=n,c=a.stateNode;if(a=a.tag,a!==5&&a!==26&&a!==27||c===null||(a=lr(n,t),a!=null&&o.unshift(Yr(n,a,c)),a=lr(n,e),a!=null&&o.push(Yr(n,a,c))),n.tag===3)return o;n=n.return}return[]}function yy(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5&&n.tag!==27);return n||null}function Jx(n,e,t,o,a){for(var c=e._reactName,x=[];t!==null&&t!==o;){var p=t,v=p.alternate,A=p.stateNode;if(p=p.tag,v!==null&&v===o)break;p!==5&&p!==26&&p!==27||A===null||(v=A,a?(A=lr(t,c),A!=null&&x.unshift(Yr(t,A,v))):a||(A=lr(t,c),A!=null&&x.push(Yr(t,A,v)))),t=t.return}x.length!==0&&n.push({event:e,listeners:x})}var hy=/\r\n?/g,my=/\u0000|\uFFFD/g;function $x(n){return(typeof n=="string"?n:""+n).replace(hy,`
`).replace(my,"")}function Wx(n,e){return e=$x(e),$x(n)===e}function _n(n,e,t,o,a,c){switch(t){case"children":typeof o=="string"?e==="body"||e==="textarea"&&o===""||y0(n,o):(typeof o=="number"||typeof o=="bigint")&&e!=="body"&&y0(n,""+o);break;case"className":so(n,"class",o);break;case"tabIndex":so(n,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":so(n,t,o);break;case"style":Wl(n,o,c);break;case"data":if(e!=="object"){so(n,"data",o);break}case"src":case"href":if(o===""&&(e!=="a"||t!=="href")){n.removeAttribute(t);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){n.removeAttribute(t);break}o=yo(""+o),n.setAttribute(t,o);break;case"action":case"formAction":if(typeof o=="function"){n.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(t==="formAction"?(e!=="input"&&_n(n,e,"name",a.name,a,null),_n(n,e,"formEncType",a.formEncType,a,null),_n(n,e,"formMethod",a.formMethod,a,null),_n(n,e,"formTarget",a.formTarget,a,null)):(_n(n,e,"encType",a.encType,a,null),_n(n,e,"method",a.method,a,null),_n(n,e,"target",a.target,a,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){n.removeAttribute(t);break}o=yo(""+o),n.setAttribute(t,o);break;case"onClick":o!=null&&(n.onclick=Ve);break;case"onScroll":o!=null&&sn("scroll",n);break;case"onScrollEnd":o!=null&&sn("scrollend",n);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(l(61));if(t=o.__html,t!=null){if(a.children!=null)throw Error(l(60));n.innerHTML=t}}break;case"multiple":n.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":n.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){n.removeAttribute("xlink:href");break}t=yo(""+o),n.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?n.setAttribute(t,""+o):n.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?n.setAttribute(t,""):n.removeAttribute(t);break;case"capture":case"download":o===!0?n.setAttribute(t,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?n.setAttribute(t,o):n.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?n.setAttribute(t,o):n.removeAttribute(t);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?n.removeAttribute(t):n.setAttribute(t,o);break;case"popover":sn("beforetoggle",n),sn("toggle",n),fo(n,"popover",o);break;case"xlinkActuate":Ze(n,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":Ze(n,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":Ze(n,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":Ze(n,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":Ze(n,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":Ze(n,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":Ze(n,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":Ze(n,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":Ze(n,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":fo(n,"is",o);break;case"innerText":case"textContent":break;default:(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(t=Q1.get(t)||t,fo(n,t,o))}}function Mi(n,e,t,o,a,c){switch(t){case"style":Wl(n,o,c);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(l(61));if(t=o.__html,t!=null){if(a.children!=null)throw Error(l(60));n.innerHTML=t}}break;case"children":typeof o=="string"?y0(n,o):(typeof o=="number"||typeof o=="bigint")&&y0(n,""+o);break;case"onScroll":o!=null&&sn("scroll",n);break;case"onScrollEnd":o!=null&&sn("scrollend",n);break;case"onClick":o!=null&&(n.onclick=Ve);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Kl.hasOwnProperty(t))n:{if(t[0]==="o"&&t[1]==="n"&&(a=t.endsWith("Capture"),e=t.slice(2,a?t.length-7:void 0),c=n[ce]||null,c=c!=null?c[t]:null,typeof c=="function"&&n.removeEventListener(e,c,a),typeof o=="function")){typeof c!="function"&&c!==null&&(t in n?n[t]=null:n.hasAttribute(t)&&n.removeAttribute(t)),n.addEventListener(e,o,a);break n}t in n?n[t]=o:o===!0?n.setAttribute(t,""):fo(n,t,o)}}}function Wn(n,e,t){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":sn("error",n),sn("load",n);var o=!1,a=!1,c;for(c in t)if(t.hasOwnProperty(c)){var x=t[c];if(x!=null)switch(c){case"src":o=!0;break;case"srcSet":a=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(l(137,e));default:_n(n,e,c,x,t,null)}}a&&_n(n,e,"srcSet",t.srcSet,t,null),o&&_n(n,e,"src",t.src,t,null);return;case"input":sn("invalid",n);var p=c=x=a=null,v=null,A=null;for(o in t)if(t.hasOwnProperty(o)){var M=t[o];if(M!=null)switch(o){case"name":a=M;break;case"type":x=M;break;case"checked":v=M;break;case"defaultChecked":A=M;break;case"value":c=M;break;case"defaultValue":p=M;break;case"children":case"dangerouslySetInnerHTML":if(M!=null)throw Error(l(137,e));break;default:_n(n,e,o,M,t,null)}}Fl(n,c,p,v,A,x,a,!1);return;case"select":sn("invalid",n),o=x=c=null;for(a in t)if(t.hasOwnProperty(a)&&(p=t[a],p!=null))switch(a){case"value":c=p;break;case"defaultValue":x=p;break;case"multiple":o=p;default:_n(n,e,a,p,t,null)}e=c,t=x,n.multiple=!!o,e!=null?p0(n,!!o,e,!1):t!=null&&p0(n,!!o,t,!0);return;case"textarea":sn("invalid",n),c=a=o=null;for(x in t)if(t.hasOwnProperty(x)&&(p=t[x],p!=null))switch(x){case"value":o=p;break;case"defaultValue":a=p;break;case"children":c=p;break;case"dangerouslySetInnerHTML":if(p!=null)throw Error(l(91));break;default:_n(n,e,x,p,t,null)}Jl(n,o,a,c);return;case"option":for(v in t)if(t.hasOwnProperty(v)&&(o=t[v],o!=null))switch(v){case"selected":n.selected=o&&typeof o!="function"&&typeof o!="symbol";break;default:_n(n,e,v,o,t,null)}return;case"dialog":sn("beforetoggle",n),sn("toggle",n),sn("cancel",n),sn("close",n);break;case"iframe":case"object":sn("load",n);break;case"video":case"audio":for(o=0;o<Lr.length;o++)sn(Lr[o],n);break;case"image":sn("error",n),sn("load",n);break;case"details":sn("toggle",n);break;case"embed":case"source":case"link":sn("error",n),sn("load",n);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(A in t)if(t.hasOwnProperty(A)&&(o=t[A],o!=null))switch(A){case"children":case"dangerouslySetInnerHTML":throw Error(l(137,e));default:_n(n,e,A,o,t,null)}return;default:if(Fa(e)){for(M in t)t.hasOwnProperty(M)&&(o=t[M],o!==void 0&&Mi(n,e,M,o,t,void 0));return}}for(p in t)t.hasOwnProperty(p)&&(o=t[p],o!=null&&_n(n,e,p,o,t,null))}function dy(n,e,t,o){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var a=null,c=null,x=null,p=null,v=null,A=null,M=null;for(j in t){var R=t[j];if(t.hasOwnProperty(j)&&R!=null)switch(j){case"checked":break;case"value":break;case"defaultValue":v=R;default:o.hasOwnProperty(j)||_n(n,e,j,null,o,R)}}for(var _ in o){var j=o[_];if(R=t[_],o.hasOwnProperty(_)&&(j!=null||R!=null))switch(_){case"type":c=j;break;case"name":a=j;break;case"checked":A=j;break;case"defaultChecked":M=j;break;case"value":x=j;break;case"defaultValue":p=j;break;case"children":case"dangerouslySetInnerHTML":if(j!=null)throw Error(l(137,e));break;default:j!==R&&_n(n,e,_,j,o,R)}}Za(n,x,p,v,A,M,c,a);return;case"select":j=x=p=_=null;for(c in t)if(v=t[c],t.hasOwnProperty(c)&&v!=null)switch(c){case"value":break;case"multiple":j=v;default:o.hasOwnProperty(c)||_n(n,e,c,null,o,v)}for(a in o)if(c=o[a],v=t[a],o.hasOwnProperty(a)&&(c!=null||v!=null))switch(a){case"value":_=c;break;case"defaultValue":p=c;break;case"multiple":x=c;default:c!==v&&_n(n,e,a,c,o,v)}e=p,t=x,o=j,_!=null?p0(n,!!t,_,!1):!!o!=!!t&&(e!=null?p0(n,!!t,e,!0):p0(n,!!t,t?[]:"",!1));return;case"textarea":j=_=null;for(p in t)if(a=t[p],t.hasOwnProperty(p)&&a!=null&&!o.hasOwnProperty(p))switch(p){case"value":break;case"children":break;default:_n(n,e,p,null,o,a)}for(x in o)if(a=o[x],c=t[x],o.hasOwnProperty(x)&&(a!=null||c!=null))switch(x){case"value":_=a;break;case"defaultValue":j=a;break;case"children":break;case"dangerouslySetInnerHTML":if(a!=null)throw Error(l(91));break;default:a!==c&&_n(n,e,x,a,o,c)}kl(n,_,j);return;case"option":for(var V in t)if(_=t[V],t.hasOwnProperty(V)&&_!=null&&!o.hasOwnProperty(V))switch(V){case"selected":n.selected=!1;break;default:_n(n,e,V,null,o,_)}for(v in o)if(_=o[v],j=t[v],o.hasOwnProperty(v)&&_!==j&&(_!=null||j!=null))switch(v){case"selected":n.selected=_&&typeof _!="function"&&typeof _!="symbol";break;default:_n(n,e,v,_,o,j)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var nn in t)_=t[nn],t.hasOwnProperty(nn)&&_!=null&&!o.hasOwnProperty(nn)&&_n(n,e,nn,null,o,_);for(A in o)if(_=o[A],j=t[A],o.hasOwnProperty(A)&&_!==j&&(_!=null||j!=null))switch(A){case"children":case"dangerouslySetInnerHTML":if(_!=null)throw Error(l(137,e));break;default:_n(n,e,A,_,o,j)}return;default:if(Fa(e)){for(var En in t)_=t[En],t.hasOwnProperty(En)&&_!==void 0&&!o.hasOwnProperty(En)&&Mi(n,e,En,void 0,o,_);for(M in o)_=o[M],j=t[M],!o.hasOwnProperty(M)||_===j||_===void 0&&j===void 0||Mi(n,e,M,_,o,j);return}}for(var X in t)_=t[X],t.hasOwnProperty(X)&&_!=null&&!o.hasOwnProperty(X)&&_n(n,e,X,null,o,_);for(R in o)_=o[R],j=t[R],!o.hasOwnProperty(R)||_===j||_==null&&j==null||_n(n,e,R,_,o,j)}function Ix(n){switch(n){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function qy(){if(typeof performance.getEntriesByType=="function"){for(var n=0,e=0,t=performance.getEntriesByType("resource"),o=0;o<t.length;o++){var a=t[o],c=a.transferSize,x=a.initiatorType,p=a.duration;if(c&&p&&Ix(x)){for(x=0,p=a.responseEnd,o+=1;o<t.length;o++){var v=t[o],A=v.startTime;if(A>p)break;var M=v.transferSize,R=v.initiatorType;M&&Ix(R)&&(v=v.responseEnd,x+=M*(v<p?1:(p-A)/(v-A)))}if(--o,e+=8*(c+x)/(a.duration/1e3),n++,10<n)break}}if(0<n)return e/n/1e6}return navigator.connection&&(n=navigator.connection.downlink,typeof n=="number")?n:5}var wi=null,Ri=null;function xa(n){return n.nodeType===9?n:n.ownerDocument}function Px(n){switch(n){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function nf(n,e){if(n===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return n===1&&e==="foreignObject"?0:n}function Di(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Ui=null;function vy(){var n=window.event;return n&&n.type==="popstate"?n===Ui?!1:(Ui=n,!0):(Ui=null,!1)}var ef=typeof setTimeout=="function"?setTimeout:void 0,gy=typeof clearTimeout=="function"?clearTimeout:void 0,tf=typeof Promise=="function"?Promise:void 0,Oy=typeof queueMicrotask=="function"?queueMicrotask:typeof tf<"u"?function(n){return tf.resolve(null).then(n).catch(Sy)}:ef;function Sy(n){setTimeout(function(){throw n})}function Nt(n){return n==="head"}function rf(n,e){var t=e,o=0;do{var a=t.nextSibling;if(n.removeChild(t),a&&a.nodeType===8)if(t=a.data,t==="/$"||t==="/&"){if(o===0){n.removeChild(a),Z0(e);return}o--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")o++;else if(t==="html")Kr(n.ownerDocument.documentElement);else if(t==="head"){t=n.ownerDocument.head,Kr(t);for(var c=t.firstChild;c;){var x=c.nextSibling,p=c.nodeName;c[cr]||p==="SCRIPT"||p==="STYLE"||p==="LINK"&&c.rel.toLowerCase()==="stylesheet"||t.removeChild(c),c=x}}else t==="body"&&Kr(n.ownerDocument.body);t=a}while(t);Z0(e)}function of(n,e){var t=n;n=0;do{var o=t.nextSibling;if(t.nodeType===1?e?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(e?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),o&&o.nodeType===8)if(t=o.data,t==="/$"){if(n===0)break;n--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||n++;t=o}while(t)}function Bi(n){var e=n.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var t=e;switch(e=e.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":Bi(t),Ga(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}n.removeChild(t)}}function Xy(n,e,t,o){for(;n.nodeType===1;){var a=t;if(n.nodeName.toLowerCase()!==e.toLowerCase()){if(!o&&(n.nodeName!=="INPUT"||n.type!=="hidden"))break}else if(o){if(!n[cr])switch(e){case"meta":if(!n.hasAttribute("itemprop"))break;return n;case"link":if(c=n.getAttribute("rel"),c==="stylesheet"&&n.hasAttribute("data-precedence"))break;if(c!==a.rel||n.getAttribute("href")!==(a.href==null||a.href===""?null:a.href)||n.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin)||n.getAttribute("title")!==(a.title==null?null:a.title))break;return n;case"style":if(n.hasAttribute("data-precedence"))break;return n;case"script":if(c=n.getAttribute("src"),(c!==(a.src==null?null:a.src)||n.getAttribute("type")!==(a.type==null?null:a.type)||n.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin))&&c&&n.hasAttribute("async")&&!n.hasAttribute("itemprop"))break;return n;default:return n}}else if(e==="input"&&n.type==="hidden"){var c=a.name==null?null:""+a.name;if(a.type==="hidden"&&n.getAttribute("name")===c)return n}else return n;if(n=Me(n.nextSibling),n===null)break}return null}function by(n,e,t){if(e==="")return null;for(;n.nodeType!==3;)if((n.nodeType!==1||n.nodeName!=="INPUT"||n.type!=="hidden")&&!t||(n=Me(n.nextSibling),n===null))return null;return n}function af(n,e){for(;n.nodeType!==8;)if((n.nodeType!==1||n.nodeName!=="INPUT"||n.type!=="hidden")&&!e||(n=Me(n.nextSibling),n===null))return null;return n}function Hi(n){return n.data==="$?"||n.data==="$~"}function Li(n){return n.data==="$!"||n.data==="$?"&&n.ownerDocument.readyState!=="loading"}function Ay(n,e){var t=n.ownerDocument;if(n.data==="$~")n._reactRetry=e;else if(n.data!=="$?"||t.readyState!=="loading")e();else{var o=function(){e(),t.removeEventListener("DOMContentLoaded",o)};t.addEventListener("DOMContentLoaded",o),n._reactRetry=o}}function Me(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return n}var Yi=null;function cf(n){n=n.nextSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"||t==="/&"){if(e===0)return Me(n.nextSibling);e--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||e++}n=n.nextSibling}return null}function lf(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(e===0)return n;e--}else t!=="/$"&&t!=="/&"||e++}n=n.previousSibling}return null}function uf(n,e,t){switch(e=xa(t),n){case"html":if(n=e.documentElement,!n)throw Error(l(452));return n;case"head":if(n=e.head,!n)throw Error(l(453));return n;case"body":if(n=e.body,!n)throw Error(l(454));return n;default:throw Error(l(451))}}function Kr(n){for(var e=n.attributes;e.length;)n.removeAttributeNode(e[0]);Ga(n)}var we=new Map,xf=new Set;function fa(n){return typeof n.getRootNode=="function"?n.getRootNode():n.nodeType===9?n:n.ownerDocument}var lt=H.d;H.d={f:_y,r:Ey,D:Ty,C:jy,L:Ny,m:Cy,X:My,S:zy,M:wy};function _y(){var n=lt.f(),e=ta();return n||e}function Ey(n){var e=x0(n);e!==null&&e.tag===5&&e.type==="form"?_u(e):lt.r(n)}var K0=typeof document>"u"?null:document;function ff(n,e,t){var o=K0;if(o&&typeof e=="string"&&e){var a=_e(e);a='link[rel="'+n+'"][href="'+a+'"]',typeof t=="string"&&(a+='[crossorigin="'+t+'"]'),xf.has(a)||(xf.add(a),n={rel:n,crossOrigin:t,href:e},o.querySelector(a)===null&&(e=o.createElement("link"),Wn(e,"link",n),Zn(e),o.head.appendChild(e)))}}function Ty(n){lt.D(n),ff("dns-prefetch",n,null)}function jy(n,e){lt.C(n,e),ff("preconnect",n,e)}function Ny(n,e,t){lt.L(n,e,t);var o=K0;if(o&&n&&e){var a='link[rel="preload"][as="'+_e(e)+'"]';e==="image"&&t&&t.imageSrcSet?(a+='[imagesrcset="'+_e(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(a+='[imagesizes="'+_e(t.imageSizes)+'"]')):a+='[href="'+_e(n)+'"]';var c=a;switch(e){case"style":c=G0(n);break;case"script":c=Q0(n)}we.has(c)||(n=O({rel:"preload",href:e==="image"&&t&&t.imageSrcSet?void 0:n,as:e},t),we.set(c,n),o.querySelector(a)!==null||e==="style"&&o.querySelector(Gr(c))||e==="script"&&o.querySelector(Qr(c))||(e=o.createElement("link"),Wn(e,"link",n),Zn(e),o.head.appendChild(e)))}}function Cy(n,e){lt.m(n,e);var t=K0;if(t&&n){var o=e&&typeof e.as=="string"?e.as:"script",a='link[rel="modulepreload"][as="'+_e(o)+'"][href="'+_e(n)+'"]',c=a;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=Q0(n)}if(!we.has(c)&&(n=O({rel:"modulepreload",href:n},e),we.set(c,n),t.querySelector(a)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(Qr(c)))return}o=t.createElement("link"),Wn(o,"link",n),Zn(o),t.head.appendChild(o)}}}function zy(n,e,t){lt.S(n,e,t);var o=K0;if(o&&n){var a=f0(o).hoistableStyles,c=G0(n);e=e||"default";var x=a.get(c);if(!x){var p={loading:0,preload:null};if(x=o.querySelector(Gr(c)))p.loading=5;else{n=O({rel:"stylesheet",href:n,"data-precedence":e},t),(t=we.get(c))&&Ki(n,t);var v=x=o.createElement("link");Zn(v),Wn(v,"link",n),v._p=new Promise(function(A,M){v.onload=A,v.onerror=M}),v.addEventListener("load",function(){p.loading|=1}),v.addEventListener("error",function(){p.loading|=2}),p.loading|=4,sa(x,e,o)}x={type:"stylesheet",instance:x,count:1,state:p},a.set(c,x)}}}function My(n,e){lt.X(n,e);var t=K0;if(t&&n){var o=f0(t).hoistableScripts,a=Q0(n),c=o.get(a);c||(c=t.querySelector(Qr(a)),c||(n=O({src:n,async:!0},e),(e=we.get(a))&&Gi(n,e),c=t.createElement("script"),Zn(c),Wn(c,"link",n),t.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},o.set(a,c))}}function wy(n,e){lt.M(n,e);var t=K0;if(t&&n){var o=f0(t).hoistableScripts,a=Q0(n),c=o.get(a);c||(c=t.querySelector(Qr(a)),c||(n=O({src:n,async:!0,type:"module"},e),(e=we.get(a))&&Gi(n,e),c=t.createElement("script"),Zn(c),Wn(c,"link",n),t.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},o.set(a,c))}}function sf(n,e,t,o){var a=(a=J.current)?fa(a):null;if(!a)throw Error(l(446));switch(n){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(e=G0(t.href),t=f0(a).hoistableStyles,o=t.get(e),o||(o={type:"style",instance:null,count:0,state:null},t.set(e,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){n=G0(t.href);var c=f0(a).hoistableStyles,x=c.get(n);if(x||(a=a.ownerDocument||a,x={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(n,x),(c=a.querySelector(Gr(n)))&&!c._p&&(x.instance=c,x.state.loading=5),we.has(n)||(t={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},we.set(n,t),c||Ry(a,n,t,x.state))),e&&o===null)throw Error(l(528,""));return x}if(e&&o!==null)throw Error(l(529,""));return null;case"script":return e=t.async,t=t.src,typeof t=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(e=Q0(t),t=f0(a).hoistableScripts,o=t.get(e),o||(o={type:"script",instance:null,count:0,state:null},t.set(e,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(l(444,n))}}function G0(n){return'href="'+_e(n)+'"'}function Gr(n){return'link[rel="stylesheet"]['+n+"]"}function pf(n){return O({},n,{"data-precedence":n.precedence,precedence:null})}function Ry(n,e,t,o){n.querySelector('link[rel="preload"][as="style"]['+e+"]")?o.loading=1:(e=n.createElement("link"),o.preload=e,e.addEventListener("load",function(){return o.loading|=1}),e.addEventListener("error",function(){return o.loading|=2}),Wn(e,"link",t),Zn(e),n.head.appendChild(e))}function Q0(n){return'[src="'+_e(n)+'"]'}function Qr(n){return"script[async]"+n}function yf(n,e,t){if(e.count++,e.instance===null)switch(e.type){case"style":var o=n.querySelector('style[data-href~="'+_e(t.href)+'"]');if(o)return e.instance=o,Zn(o),o;var a=O({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return o=(n.ownerDocument||n).createElement("style"),Zn(o),Wn(o,"style",a),sa(o,t.precedence,n),e.instance=o;case"stylesheet":a=G0(t.href);var c=n.querySelector(Gr(a));if(c)return e.state.loading|=4,e.instance=c,Zn(c),c;o=pf(t),(a=we.get(a))&&Ki(o,a),c=(n.ownerDocument||n).createElement("link"),Zn(c);var x=c;return x._p=new Promise(function(p,v){x.onload=p,x.onerror=v}),Wn(c,"link",o),e.state.loading|=4,sa(c,t.precedence,n),e.instance=c;case"script":return c=Q0(t.src),(a=n.querySelector(Qr(c)))?(e.instance=a,Zn(a),a):(o=t,(a=we.get(c))&&(o=O({},t),Gi(o,a)),n=n.ownerDocument||n,a=n.createElement("script"),Zn(a),Wn(a,"link",o),n.head.appendChild(a),e.instance=a);case"void":return null;default:throw Error(l(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(o=e.instance,e.state.loading|=4,sa(o,t.precedence,n));return e.instance}function sa(n,e,t){for(var o=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),a=o.length?o[o.length-1]:null,c=a,x=0;x<o.length;x++){var p=o[x];if(p.dataset.precedence===e)c=p;else if(c!==a)break}c?c.parentNode.insertBefore(n,c.nextSibling):(e=t.nodeType===9?t.head:t,e.insertBefore(n,e.firstChild))}function Ki(n,e){n.crossOrigin==null&&(n.crossOrigin=e.crossOrigin),n.referrerPolicy==null&&(n.referrerPolicy=e.referrerPolicy),n.title==null&&(n.title=e.title)}function Gi(n,e){n.crossOrigin==null&&(n.crossOrigin=e.crossOrigin),n.referrerPolicy==null&&(n.referrerPolicy=e.referrerPolicy),n.integrity==null&&(n.integrity=e.integrity)}var pa=null;function hf(n,e,t){if(pa===null){var o=new Map,a=pa=new Map;a.set(t,o)}else a=pa,o=a.get(t),o||(o=new Map,a.set(t,o));if(o.has(n))return o;for(o.set(n,null),t=t.getElementsByTagName(n),a=0;a<t.length;a++){var c=t[a];if(!(c[cr]||c[Fn]||n==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var x=c.getAttribute(e)||"";x=n+x;var p=o.get(x);p?p.push(c):o.set(x,[c])}}return o}function mf(n,e,t){n=n.ownerDocument||n,n.head.insertBefore(t,e==="title"?n.querySelector("head > title"):null)}function Dy(n,e,t){if(t===1||e.itemProp!=null)return!1;switch(n){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return n=e.disabled,typeof e.precedence=="string"&&n==null;default:return!0}case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function df(n){return!(n.type==="stylesheet"&&(n.state.loading&3)===0)}function Uy(n,e,t,o){if(t.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var a=G0(o.href),c=e.querySelector(Gr(a));if(c){e=c._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(n.count++,n=ya.bind(n),e.then(n,n)),t.state.loading|=4,t.instance=c,Zn(c);return}c=e.ownerDocument||e,o=pf(o),(a=we.get(a))&&Ki(o,a),c=c.createElement("link"),Zn(c);var x=c;x._p=new Promise(function(p,v){x.onload=p,x.onerror=v}),Wn(c,"link",o),t.instance=c}n.stylesheets===null&&(n.stylesheets=new Map),n.stylesheets.set(t,e),(e=t.state.preload)&&(t.state.loading&3)===0&&(n.count++,t=ya.bind(n),e.addEventListener("load",t),e.addEventListener("error",t))}}var Qi=0;function By(n,e){return n.stylesheets&&n.count===0&&ma(n,n.stylesheets),0<n.count||0<n.imgCount?function(t){var o=setTimeout(function(){if(n.stylesheets&&ma(n,n.stylesheets),n.unsuspend){var c=n.unsuspend;n.unsuspend=null,c()}},6e4+e);0<n.imgBytes&&Qi===0&&(Qi=62500*qy());var a=setTimeout(function(){if(n.waitingForImages=!1,n.count===0&&(n.stylesheets&&ma(n,n.stylesheets),n.unsuspend)){var c=n.unsuspend;n.unsuspend=null,c()}},(n.imgBytes>Qi?50:800)+e);return n.unsuspend=t,function(){n.unsuspend=null,clearTimeout(o),clearTimeout(a)}}:null}function ya(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)ma(this,this.stylesheets);else if(this.unsuspend){var n=this.unsuspend;this.unsuspend=null,n()}}}var ha=null;function ma(n,e){n.stylesheets=null,n.unsuspend!==null&&(n.count++,ha=new Map,e.forEach(Hy,n),ha=null,ya.call(n))}function Hy(n,e){if(!(e.state.loading&4)){var t=ha.get(n);if(t)var o=t.get(null);else{t=new Map,ha.set(n,t);for(var a=n.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<a.length;c++){var x=a[c];(x.nodeName==="LINK"||x.getAttribute("media")!=="not all")&&(t.set(x.dataset.precedence,x),o=x)}o&&t.set(null,o)}a=e.instance,x=a.getAttribute("data-precedence"),c=t.get(x)||o,c===o&&t.set(null,a),t.set(x,a),this.count++,o=ya.bind(this),a.addEventListener("load",o),a.addEventListener("error",o),c?c.parentNode.insertBefore(a,c.nextSibling):(n=n.nodeType===9?n.head:n,n.insertBefore(a,n.firstChild)),e.state.loading|=4}}var Zr={$$typeof:tn,Provider:null,Consumer:null,_currentValue:F,_currentValue2:F,_threadCount:0};function Ly(n,e,t,o,a,c,x,p,v){this.tag=1,this.containerInfo=n,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ha(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ha(0),this.hiddenUpdates=Ha(null),this.identifierPrefix=o,this.onUncaughtError=a,this.onCaughtError=c,this.onRecoverableError=x,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=v,this.incompleteTransitions=new Map}function qf(n,e,t,o,a,c,x,p,v,A,M,R){return n=new Ly(n,e,t,x,v,A,M,R,p),e=1,c===!0&&(e|=24),c=ve(3,null,null,e),n.current=c,c.stateNode=n,e=Xc(),e.refCount++,n.pooledCache=e,e.refCount++,c.memoizedState={element:o,isDehydrated:t,cache:e},Ec(c),n}function vf(n){return n?(n=O0,n):O0}function gf(n,e,t,o,a,c){a=vf(a),o.context===null?o.context=a:o.pendingContext=a,o=vt(e),o.payload={element:t},c=c===void 0?null:c,c!==null&&(o.callback=c),t=gt(n,o,e),t!==null&&(se(t,n,e),Xr(t,n,e))}function Of(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function Zi(n,e){Of(n,e),(n=n.alternate)&&Of(n,e)}function Sf(n){if(n.tag===13||n.tag===31){var e=Zt(n,67108864);e!==null&&se(e,n,67108864),Zi(n,67108864)}}function Xf(n){if(n.tag===13||n.tag===31){var e=be();e=La(e);var t=Zt(n,e);t!==null&&se(t,n,e),Zi(n,e)}}var da=!0;function Yy(n,e,t,o){var a=z.T;z.T=null;var c=H.p;try{H.p=2,Vi(n,e,t,o)}finally{H.p=c,z.T=a}}function Ky(n,e,t,o){var a=z.T;z.T=null;var c=H.p;try{H.p=8,Vi(n,e,t,o)}finally{H.p=c,z.T=a}}function Vi(n,e,t,o){if(da){var a=Fi(o);if(a===null)zi(n,e,o,qa,t),Af(n,o);else if(Qy(a,n,e,t,o))o.stopPropagation();else if(Af(n,o),e&4&&-1<Gy.indexOf(n)){for(;a!==null;){var c=x0(a);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var x=Lt(c.pendingLanes);if(x!==0){var p=c;for(p.pendingLanes|=2,p.entangledLanes|=2;x;){var v=1<<31-de(x);p.entanglements[1]|=v,x&=~v}Ge(c),(gn&6)===0&&(na=he()+500,Hr(0))}}break;case 31:case 13:p=Zt(c,2),p!==null&&se(p,c,2),ta(),Zi(c,2)}if(c=Fi(o),c===null&&zi(n,e,o,qa,t),c===a)break;a=c}a!==null&&o.stopPropagation()}else zi(n,e,o,null,t)}}function Fi(n){return n=Ja(n),ki(n)}var qa=null;function ki(n){if(qa=null,n=u0(n),n!==null){var e=h(n);if(e===null)n=null;else{var t=e.tag;if(t===13){if(n=y(e),n!==null)return n;n=null}else if(t===31){if(n=q(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null)}}return qa=n,null}function bf(n){switch(n){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(T1()){case Cl:return 2;case zl:return 8;case co:case j1:return 32;case Ml:return 268435456;default:return 32}default:return 32}}var Ji=!1,Ct=null,zt=null,Mt=null,Vr=new Map,Fr=new Map,wt=[],Gy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Af(n,e){switch(n){case"focusin":case"focusout":Ct=null;break;case"dragenter":case"dragleave":zt=null;break;case"mouseover":case"mouseout":Mt=null;break;case"pointerover":case"pointerout":Vr.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Fr.delete(e.pointerId)}}function kr(n,e,t,o,a,c){return n===null||n.nativeEvent!==c?(n={blockedOn:e,domEventName:t,eventSystemFlags:o,nativeEvent:c,targetContainers:[a]},e!==null&&(e=x0(e),e!==null&&Sf(e)),n):(n.eventSystemFlags|=o,e=n.targetContainers,a!==null&&e.indexOf(a)===-1&&e.push(a),n)}function Qy(n,e,t,o,a){switch(e){case"focusin":return Ct=kr(Ct,n,e,t,o,a),!0;case"dragenter":return zt=kr(zt,n,e,t,o,a),!0;case"mouseover":return Mt=kr(Mt,n,e,t,o,a),!0;case"pointerover":var c=a.pointerId;return Vr.set(c,kr(Vr.get(c)||null,n,e,t,o,a)),!0;case"gotpointercapture":return c=a.pointerId,Fr.set(c,kr(Fr.get(c)||null,n,e,t,o,a)),!0}return!1}function _f(n){var e=u0(n.target);if(e!==null){var t=h(e);if(t!==null){if(e=t.tag,e===13){if(e=y(t),e!==null){n.blockedOn=e,Hl(n.priority,function(){Xf(t)});return}}else if(e===31){if(e=q(t),e!==null){n.blockedOn=e,Hl(n.priority,function(){Xf(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function va(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=Fi(n.nativeEvent);if(t===null){t=n.nativeEvent;var o=new t.constructor(t.type,t);ka=o,t.target.dispatchEvent(o),ka=null}else return e=x0(t),e!==null&&Sf(e),n.blockedOn=t,!1;e.shift()}return!0}function Ef(n,e,t){va(n)&&t.delete(e)}function Zy(){Ji=!1,Ct!==null&&va(Ct)&&(Ct=null),zt!==null&&va(zt)&&(zt=null),Mt!==null&&va(Mt)&&(Mt=null),Vr.forEach(Ef),Fr.forEach(Ef)}function ga(n,e){n.blockedOn===e&&(n.blockedOn=null,Ji||(Ji=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,Zy)))}var Oa=null;function Tf(n){Oa!==n&&(Oa=n,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){Oa===n&&(Oa=null);for(var e=0;e<n.length;e+=3){var t=n[e],o=n[e+1],a=n[e+2];if(typeof o!="function"){if(ki(o||t)===null)continue;break}var c=x0(t);c!==null&&(n.splice(e,3),e-=3,Fc(c,{pending:!0,data:a,method:t.method,action:o},o,a))}}))}function Z0(n){function e(v){return ga(v,n)}Ct!==null&&ga(Ct,n),zt!==null&&ga(zt,n),Mt!==null&&ga(Mt,n),Vr.forEach(e),Fr.forEach(e);for(var t=0;t<wt.length;t++){var o=wt[t];o.blockedOn===n&&(o.blockedOn=null)}for(;0<wt.length&&(t=wt[0],t.blockedOn===null);)_f(t),t.blockedOn===null&&wt.shift();if(t=(n.ownerDocument||n).$$reactFormReplay,t!=null)for(o=0;o<t.length;o+=3){var a=t[o],c=t[o+1],x=a[ce]||null;if(typeof c=="function")x||Tf(t);else if(x){var p=null;if(c&&c.hasAttribute("formAction")){if(a=c,x=c[ce]||null)p=x.formAction;else if(ki(a)!==null)continue}else p=x.action;typeof p=="function"?t[o+1]=p:(t.splice(o,3),o-=3),Tf(t)}}}function jf(){function n(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(x){return a=x})},focusReset:"manual",scroll:"manual"})}function e(){a!==null&&(a(),a=null),o||setTimeout(t,20)}function t(){if(!o&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,a=null;return navigation.addEventListener("navigate",n),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(t,100),function(){o=!0,navigation.removeEventListener("navigate",n),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),a!==null&&(a(),a=null)}}}function $i(n){this._internalRoot=n}Sa.prototype.render=$i.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(l(409));var t=e.current,o=be();gf(t,o,n,e,null,null)},Sa.prototype.unmount=$i.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;gf(n.current,2,null,n,null,null),ta(),e[l0]=null}};function Sa(n){this._internalRoot=n}Sa.prototype.unstable_scheduleHydration=function(n){if(n){var e=Bl();n={blockedOn:null,target:n,priority:e};for(var t=0;t<wt.length&&e!==0&&e<wt[t].priority;t++);wt.splice(t,0,n),t===0&&_f(n)}};var Nf=i.version;if(Nf!=="19.2.4")throw Error(l(527,Nf,"19.2.4"));H.findDOMNode=function(n){var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(l(188)):(n=Object.keys(n).join(","),Error(l(268,n)));return n=g(e),n=n!==null?E(n):null,n=n===null?null:n.stateNode,n};var Vy={bundleType:0,version:"19.2.4",rendererPackageName:"react-dom",currentDispatcherRef:z,reconcilerVersion:"19.2.4"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Xa=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Xa.isDisabled&&Xa.supportsFiber)try{rr=Xa.inject(Vy),me=Xa}catch{}}return $r.createRoot=function(n,e){if(!f(n))throw Error(l(299));var t=!1,o="",a=Du,c=Uu,x=Bu;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(o=e.identifierPrefix),e.onUncaughtError!==void 0&&(a=e.onUncaughtError),e.onCaughtError!==void 0&&(c=e.onCaughtError),e.onRecoverableError!==void 0&&(x=e.onRecoverableError)),e=qf(n,1,!1,null,null,t,o,null,a,c,x,jf),n[l0]=e.current,Ci(n),new $i(e)},$r.hydrateRoot=function(n,e,t){if(!f(n))throw Error(l(299));var o=!1,a="",c=Du,x=Uu,p=Bu,v=null;return t!=null&&(t.unstable_strictMode===!0&&(o=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onUncaughtError!==void 0&&(c=t.onUncaughtError),t.onCaughtError!==void 0&&(x=t.onCaughtError),t.onRecoverableError!==void 0&&(p=t.onRecoverableError),t.formState!==void 0&&(v=t.formState)),e=qf(n,1,!0,e,t??null,o,a,v,c,x,p,jf),e.context=vf(null),t=e.current,o=be(),o=La(o),a=vt(o),a.callback=null,gt(t,a,o),t=o,e.current.lanes=t,ar(e,t),Ge(e),n[l0]=e.current,Ci(n),new Sa(e)},$r.version="19.2.4",$r}var Lf;function t3(){if(Lf)return Pi.exports;Lf=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(i){console.error(i)}}return r(),Pi.exports=e3(),Pi.exports}var r3=t3();function $0(r=new Date){return[r.getFullYear(),String(r.getMonth()+1).padStart(2,"0"),String(r.getDate()).padStart(2,"0")].join("-")}function xl(r){const[i,u,l]=r.split("-").map(Number);return new Date(i,u-1,l)}function Yf(r,i){const u=xl(r);return u.setDate(u.getDate()+i),$0(u)}function fs(r,i){return Math.round((xl(i).getTime()-xl(r).getTime())/864e5)}function ss(r){return`${r.split("-").map(Number).join(". ")}.`}function gl(r){const i=[...r.matchAll(/(?:^|[,\n])\s*([ㄱ-ㅎ])\s*[:：]\s*/g)];return i.length===0?[{label:"",answer:r.trim()}]:i.map((u,l)=>{var f;return{label:u[1],answer:r.slice(u.index+u[0].length,(f=i[l+1])==null?void 0:f.index).trim()}})}function fl(r){return r.normalize("NFKC").replace(/[\s'"‘’“”「」]/g,"").replace(/(\d),(?=\d{3}(?!\d))/g,"$1").toLowerCase()}function Kf(r,i){if(r===i)return!0;const u=/^\d+(\.\d+)?$/;return u.test(r)&&u.test(i)&&Number(r)===Number(i)}function o3(r,i){return r.split(new RegExp(`\\(\\s*${i}\\s*\\)`)).slice(1).map(fl)}function Aa(r,i,u){const l=fl(r),f=fl(i.answer);return l?Kf(l,f)?!0:i.label?o3(u,i.label).some(h=>{for(let y=1;y<l.length;y++)if(h.startsWith(l.slice(y))&&Kf(l.slice(0,y),f))return!0;return!1}):!1:!1}function W0(r){return Array.isArray(r)?r.some(i=>i.trim()):r!=null}function oo(r,i){var u;return r.type==="choice"?typeof i=="number"&&((u=r.options[i])==null?void 0:u.correct)===!0:r.type==="ox"?i===r.correct:Array.isArray(i)&&gl(r.answer).every((l,f)=>Aa(i[f]??"",l,r.question))}function He(r){var l,f;const i=r.includes(" | ")?" | ":" - ",u=r.split(i);return{subject:((l=u[0])==null?void 0:l.trim())??"",unit:((f=u[1])==null?void 0:f.trim())??""}}function _a(r){return[r.year,He(r.reference).subject,r.no].join("|")}function ps(r){return r.year.replace(/^.*OX(\d{2})$/,"20$1")}function sl(r){return`${r.year}|${He(r.reference).subject}`}function ys(r){return`${ps(r)}년 ${r.no.split("-")[0]}번`}function a3(r){return[ps(r),He(r.reference).subject,r.no.split("-")[0]].join("|")}function hs(r){const i=new Map;for(const l of r)l.type==="choice"&&!i.has(_a(l))&&i.set(_a(l),l.id);const u=new Map;for(const l of r){if(l.type!=="ox")continue;const f=i.get(a3(l));f&&u.set(l.id,f)}return u}function c3(r,i){const u=new Map;for(const l of r){const f=i.get(l.id);f&&u.set(f,[...u.get(f)??[],l])}return u}const rl=[1,3,7],ms={last:null,lastDate:null,wrongCount:0,due:null,step:0};function ds(r,i,u,l=!1){const f=r??ms;if(l&&i)return f;const h={...f};return!l&&f.lastDate!==u&&(h.last=i,h.lastDate=u),i?f.due&&f.due<=u&&(h.step+=1,h.due=h.step<rl.length?Yf(u,rl[h.step]):null):(h.wrongCount+=1,h.step=0,h.due=Yf(u,rl[0])),h}function i3(r,i){return Object.fromEntries([...r].map(u=>[u,{...ms,wrongCount:1,due:i}]))}function pl(r){return!!(r!=null&&r.due)}function l3(r){return!!r&&r.wrongCount>0&&r.due===null}function Ol(r,i,u){return r.filter(l=>{var f;return(((f=i[l.id])==null?void 0:f.due)??"9999")<=u}).sort((l,f)=>i[l.id].due.localeCompare(i[f.id].due))}const I0=[{name:"회계원리",short:"회계원리",exam:1},{name:"공동주택시설개론",short:"시설개론",exam:1},{name:"민법",short:"민법",exam:1},{name:"주택관리관계법규",short:"관계법규",exam:2},{name:"공동주택관리실무",short:"관리실무",exam:2}],ut=40,Re=60,qs=10;function a0(r){return He(r.reference).subject.replace(/\(.*\)$/,"")}function vs(r,i){var l;const u=new Map(I0.map(f=>[f.name,{answered:0,right:0}]));for(const f of r){const h=((l=i[f.id])==null?void 0:l.last)??null,y=u.get(a0(f));!y||f.type==="ox"||h===null||(y.answered+=1,h&&(y.right+=1))}return I0.map(f=>{const{answered:h,right:y}=u.get(f.name);return{...f,answered:h,score:h<qs?null:Math.round(y/h*100)}})}const P0={1:[{name:"1교시",subjects:["회계원리","공동주택시설개론"],minutes:100},{name:"2교시",subjects:["민법"],minutes:50}],2:[{name:"1교시",subjects:["주택관리관계법규","공동주택관리실무"],minutes:100}]},Pr=r=>`${r.year}년 ${r.exam}차`,gs=(r,i)=>Number(r.no)-Number(i.no);function Sl(r,i,u){return r.filter(l=>l.type!=="ox"&&l.year===i&&a0(l)===u).sort(gs)}function Gf(r,i,u){return P0[i.exam][u].subjects.flatMap(l=>Sl(r,i.year,l)).sort(gs)}function u3(r,i){const u=I0.filter(l=>l.exam===i);return[...new Set(r.filter(l=>l.type!=="ox").map(l=>l.year))].filter(l=>u.every(f=>Sl(r,l,f.name).length>0)).sort((l,f)=>f.localeCompare(l))}const nr=2.5,x3={2:[0,1,nr],3:[0,.5,1.5,nr]};function f3(r,i){var u;if(r.type==="short-answer"&&Array.isArray(i)){const l=gl(r.answer),f=l.filter((h,y)=>Aa(i[y]??"",h,r.question)).length;return((u=x3[l.length])==null?void 0:u[f])??(f===l.length?nr:0)}return oo(r,i??null)?nr:0}const s3=5;function Os(r,i){const u=[],l=new Map,f=I0.filter(h=>h.exam===i.exam).map(h=>{const y=Sl(r,i.year,h.name);let q=0;for(const d of y){const g=i.answers[d.id];q+=f3(d,g);const{unit:E}=He(d.reference),O=`${h.name}|${E}`,T=l.get(O)??{subject:h.name,unit:E,total:0,wrong:0};T.total+=1,oo(d,g??null)||(T.wrong+=1,u.push(d)),l.set(O,T)}return{...h,score:y.length?Math.round(q/(y.length*nr)*1e3)/10:0,unanswered:y.filter(d=>!W0(i.answers[d.id])).length}});return{subjects:f,average:f.reduce((h,y)=>h+y.score,0)/f.length,wrong:u,weakUnits:[...l.values()].filter(h=>h.unit&&h.wrong>=2).sort((h,y)=>y.wrong-h.wrong||y.wrong/y.total-h.wrong/h.total).slice(0,s3)}}const Ir=r=>String(Math.floor(r*10+1e-6)/10);function Ss(r,{subjects:i,average:u}){const l=i.filter(h=>h.score<ut);if(l.length>0)return{passed:!1,title:`${l.map(h=>h.short).join(", ")} 과락이에요`,detail:`평균 ${Ir(u)}점${u>=Re?"이지만,":"."} 한 과목이라도 ${ut}점이 안 되면 불합격이에요`};if(u>=Re-1e-6)return{passed:!0,title:r===1?"합격이에요":`합격 기준 ${Re}점을 넘었어요`,detail:`평균 ${Ir(u)}점${r===2?". 2차는 선발 인원 안에 들어야 해서 높을수록 안전해요":`, 합격선은 ${Re}점`}`};const f=Math.ceil((Re-u)*i.length/nr-1e-6);return{passed:!1,title:f>5?`합격선까지 평균 ${Math.ceil(Re-u)}점 모자라요`:`${f===1?"한 ":f}문제만 더 맞혔으면 합격${r===1?"이에요":"선이에요"}`,detail:`평균 ${Ir(u)}점, 합격선은 ${Re}점${r===2?". 기준을 넘은 사람이 선발 인원보다 적으면 40점 이상도 합격할 수 있어요":""}`}}const Qf=20,p3=10,y3=20;function Xs(r,i){const u=[...r];for(let l=u.length-1;l>0;l--){const f=Math.floor(Math.random()*(l+1));[u[l],u[f]]=[u[f],u[l]]}return u.slice(0,i)}function h3(r,i,u){const l=f=>{var h;return((h=i[f.id])==null?void 0:h.last)??null};return[null,!1,!0].flatMap(f=>Xs(r.filter(h=>l(h)===f),u)).slice(0,u)}function ba(r,i,u,l){const f=[],h=(D,B,$)=>{$.length>0&&f.push({title:D,description:B,ids:$.map(en=>en.id)})},y=new Set(I0.filter(D=>D.exam!==l).map(D=>D.name)),q=Ol(r,i,u).filter(D=>!y.has(a0(D)));h("오답 다시 풀기",q.length>Qf?`복습할 ${q.length}문제 중 먼저 볼 문제`:"오늘 복습할 때가 된 문제",q.slice(0,Qf));const d=vs(r,i).filter(D=>D.exam===l).sort((D,B)=>(D.score??-1)-(B.score??-1)||D.answered-B.answered),g=new Set(q.map(D=>D.id)),E=D=>h3(r.filter(B=>B.type!=="ox"&&a0(B)===D&&!g.has(B.id)),i,p3),O=D=>D===null?"아직 덜 푼 과목":`예상 ${D}점, 점수를 올릴 과목`;h(d[0].name,O(d[0].score),E(d[0].name));const T=D=>r.filter(B=>B.type==="ox"&&a0(B)===D),C=d.find(D=>T(D.name).length>0);return C?h(`${C.name} O/X`,"짧게 훑는 문제",Xs(T(C.name),y3)):h(d[1].name,O(d[1].score),E(d[1].name)),{date:u,exam:l,tasks:f,done:[]}}function m3(r,i){const u=new Map(i.map(f=>[f.id,f])),l=new Set(r.done);return r.tasks.flatMap(f=>f.ids).filter(f=>!l.has(f)).flatMap(f=>u.get(f)??[])}function d3(r){return Math.max(1,Math.round(r.reduce((i,u)=>i+(u.type==="ox"?1/3:1.25),0)))}const q3=`# 2023년 제26회 주택관리사보 1차 1교시 A형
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
`,v3=`- year: "2023"
  no: "1"
  type: choice
  question: 관습법과 사실인 관습에 관한 설명으로 옳은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙 - 법원·관습법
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
  reference: 민법 | 총칙 - 권리의 종류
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
  reference: 민법 | 총칙 - 권리능력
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
  reference: 민법 | 총칙 - 행위능력·미성년자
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
  reference: 민법 | 총칙 - 행위능력·후견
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
  reference: 민법 | 총칙 - 부재자·실종선고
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
  reference: 민법 | 총칙 - 물건·종물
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
  reference: 민법 | 총칙 - 물건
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
  reference: 민법 | 총칙 - 법인 설립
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
  reference: 민법 | 총칙 - 대리·복대리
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
  reference: 민법 | 총칙 - 법인 아닌 사단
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
  reference: 민법 | 총칙 - 법인 해산·청산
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
  reference: 민법 | 물권법 - 소유권 취득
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
  reference: 민법 | 총칙 - 법률행위 무효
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
  reference: 민법 | 총칙 - 법률행위 무효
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
  reference: 민법 | 총칙 - 통정허위표시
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
  reference: 민법 | 총칙 - 의사표시·착오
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
  reference: 민법 | 총칙 - 의사표시·사기·강박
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
  reference: 민법 | 총칙 - 의사표시·효력발생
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
  reference: 민법 | 총칙 - 대리·표현대리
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
  reference: 민법 | 총칙 - 대리·무권대리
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
  reference: 민법 | 총칙 - 무효와 취소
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
  reference: 민법 | 총칙 - 조건·기한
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
  reference: 민법 | 총칙 - 소멸시효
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
  reference: 민법 | 물권법 - 물권변동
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
  reference: 민법 | 물권법 - 등기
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
  reference: 민법 | 물권법 - 점유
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
  reference: 민법 | 물권법 - 취득시효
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
  reference: 민법 | 물권법 - 공유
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
  reference: 민법 | 물권법 - 지상권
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
  reference: 민법 | 물권법 - 유치권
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
  reference: 민법 | 물권법 - 저당권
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
  reference: 민법 | 물권법 - 저당권·근저당권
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
  reference: 민법 | 채권법 - 채권양도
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
  reference: 민법 | 채권법 - 보증채무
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
  reference: 민법 | 채권법 - 계약해제·해지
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
  reference: 민법 | 채권법 - 매매·담보책임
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
  reference: 민법 | 채권법 - 도급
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
  reference: 민법 | 채권법 - 부당이득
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
  reference: 민법 | 채권법 - 불법행위
  options:
    - text: ㄱ
    - text: ㄱ, ㄷ
    - text: ㄱ, ㄹ
      correct: true
    - text: ㄴ, ㄷ
    - text: ㄴ, ㄹ
`,g3=`# ─── 주택관리관계법규 (객관식) ──────────────────────────────────────

- year: "2023"
  no: "1"
  type: choice
  question: 주택법령상 주택건설공사에 대한 감리자에 관한 설명으로 옳지 않은 것은?
  reference: 주택관리관계법규(객관식) - 주택법
  explanation: |
    위반 사항은 14일이 아니라 7일 이내에 사업계획승인권자에게 보고한다(주택법 제44조제3항). ②계약 내용 통보와 공사감리비 안내는 시행규칙 제18조의2제1항. ③위반 묵인 시 감리자 교체와 1년 범위의 지정 제한은 법 제43조제3항. ④품질시험 확인은 법 제44조제1항제3호. ⑤공사 지연 대책의 검토는 시행령 제49조제1항제5호.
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
  explanation: |
    시험 당시 기준은 30㎡ 이상이면 침실을 "세 개 이하"로, 각각의 면적을 "7㎡ 이상"으로 하는 것이었다. ④는 "두 개 이하, 7㎡ 미만"이라 틀렸다(당시 주택법 시행령 제10조제1항제1호). ①②③⑤는 모두 당시 요건이다.
    ※ 법 개정: 지금은 이름이 "아파트형 주택"이고, 욕실·부엌 설치와 지하층 세대 금지만 요건으로 남아 있다. 면적과 침실 수 요건은 없어졌다.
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
  explanation: |
    표준업무대행계약서는 국토교통부장관이 공정거래위원회 위원장과 협의해 작성·보급하는 것이므로 대행 업무가 아니다(주택법 제11조의2제6항). ②③④는 같은 조 제2항제1호~제3호의 대행 업무이고, ⑤는 제2항제6호에 따라 국토교통부령으로 정한 대행 업무이다.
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
  explanation: |
    네 가지 모두 신고를 수리할 수 없는 사유이다(주택법 제11조의3제5항). ㄱ은 전부가 아니라 일부만 중복돼도 해당하고, ㄴ은 이미 수립된 계획뿐 아니라 수립 예정인 계획도 포함한다. ㄷ은 신고내용이 법령에 위반되는 경우, ㄹ은 신고한 내용이 사실과 다른 경우이다.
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
  explanation: |
    동을 리모델링할 때는 그 동의 구분소유자 및 의결권의 각 75% 이상이 동의해야 한다(주택법 시행령 별표 4). 50%는 단지 전체를 리모델링할 때 "각 동별"로 필요한 비율이며, 이때 단지 전체로는 각 75% 이상이 필요하다. ①은 법 제76조제2항·제3항. ③은 법 제76조제5항. ④관리주체가 하려면 입주자 "전체"의 동의를 받는다(별표 4).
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
  explanation: |
    자치관리기구의 대표자는 입주자대표회의 회장이 아니라 공동주택의 관리사무소장이다(공동주택관리법 제6조제1항). 입주자대표회의 구성원은 자치관리기구의 직원을 겸할 수도 없다(시행령 제4조제5항). ①은 시행령 제3조제2호. ③500세대 이상 단위의 구분관리는 법 제8조제1항. ⑤는 법 제5조제1항.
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
  explanation: |
    담보책임 종료확인서는 담보책임기간이 만료되기 전에 작성해서는 안 된다(공동주택관리법 시행령 제39조제5항). 전유부분은 사업주체와 입주자가 공동으로 작성한다. ①은 법 제37조제2항. ②는 시행령 제38조제2항제2호. ③만료 30일 전까지 서면 통보는 시행령 제39조제1항. ⑤전유부분은 인도한 날부터 기산한다(법 제36조제3항제1호).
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
  explanation: |
    관리규약의 제정·개정은 "승인"이 아니라 "신고" 사항이다(공동주택관리법 제19조제1항). 회장은 개정된 날부터 30일 이내에 시장·군수·구청장에게 신고서를 낸다(시행령 제21조). ①②는 시행령 제20조제2항·제4항. ③은 법 제18조제4항. ④는 시행령 제19조제2항제3호.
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
  explanation: |
    고의 또는 중대한 과실로 재산상 손해를 입힌 경우는 자격을 취소하거나 1년 이내로 정지시킬 "수 있는" 사유이다(공동주택관리법 제69조제1항제5호). 반드시 취소해야 하는 사유는 제1호~제4호와 제7호, 곧 부정한 자격 취득, 관리업무 관련 금고 이상의 형, 이중 취업, 정지기간 중 업무 수행, 명의·자격증 대여이다.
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
  explanation: |
    회계감사의 감사인은 관리주체가 아니라 입주자대표회의가 선정한다(공동주택관리법 제26조제4항). 관리주체는 감사를 받는 쪽이다. ①은 시행령 제32조제2항. ②는 시행령 제33조제1항제5호. ③은 법 제32조제1항. ④회계연도 종료 후 2개월 이내 제출은 시행령 제26조제3항.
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
  explanation: |
    안전영향평가 결과는 건축위원회의 심의를 거쳐 확정한다(건축법 제13조의2제3항). 지방의회의 동의나 시·도지사의 확정은 규정에 없다. ①②는 같은 조 제1항, ④는 제4항, ⑤는 제6항.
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
  explanation: |
    연면적 200㎡ 미만이고 층수가 3층 미만인 건축물의 대수선은 건축사가 아니라도 설계할 수 있다(건축법 제23조제1항제2호). ⑤는 200㎡이고 4층이라 해당하지 않는다. ①②③증축·개축·재축은 바닥면적 합계가 85㎡ "미만"이어야 하므로 85㎡인 ①도 제외된다(같은 항 제1호).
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
  explanation: |
    야외흡연실 용도의 가설건축물은 연면적이 50㎡ "이하"여야 신고 대상이다(건축법 시행령 제15조제5항제15호). ①은 제13호. ②경비용은 10㎡ 이하(제6호). ③은 제7호. ⑤농업용 비닐하우스는 100㎡ 이상(제9호).
  options:
    - text: 유원지에서 한시적인 문화행사를 목적으로 천막을 설치하는 것
    - text: 조립식 구조로 된 경비용으로 쓰는 가설건축물로서 연면적이 10제곱미터 이하인 것
    - text: 조립식 경량구조로 된 외벽이 없는 임시 자동차 차고
    - text: 야외흡연실 용도로 쓰는 가설건축물로서 연면적이 75제곱미터 이상인 것
      correct: true
    - text: 도시지역 중 주거지역에 설치하는 농업용 비닐하우스로서 연면적이 100제곱미터 이상인 것

- year: "2023"
  no: "14"
  type: choice
  question: 건축법령상 피난과 소화를 위해 관람실 또는 집회실로부터의 출구를 건축물에 설치해야 하는 시설이 아닌 것은?
  reference: 주택관리관계법규(객관식) - 건축법
  explanation: |
    문화 및 집회시설 중 전시장과 동·식물원은 관람실 등으로부터의 출구 설치 대상에서 제외된다(건축법 시행령 제38조제2호). 대상은 종교시설, 위락시설, 장례시설, 전시장 등을 제외한 문화 및 집회시설, 그리고 바닥면적 합계 300㎡ 이상인 제2종 근린생활시설 중 공연장·종교집회장이다.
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
  explanation: |
    판매시설용지 등 영리 목적으로 사용될 토지는 수의계약이 아니라 경쟁입찰로 공급해야 한다(공공주택 특별법 시행령 제24조제3항제1호). ①은 법 제27조제1항. ③일부지역 준공검사는 법 제31조제4항. ④국민주택 건설용지를 조성원가 이하로 공급할 수 있다는 것은 법 제32조제3항.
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
  explanation: |
    동별 대표자가 되려면 1년이 아니라 6개월 이상 계속 거주한 임차인이어야 하고, 최초로 구성하는 경우에는 이 요건이 없다(민간임대주택법 시행령 제42조제7항). ②는 같은 조 제8항, ③은 제9항. ④⑤특별수선충당금은 시장·군수·구청장과 공동 명의로 예치하고, 사용하려면 미리 협의한다(시행령 제43조제4항·제5항).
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
  explanation: |
    ㄱ은 시설물안전법 시행령 제8조제1항 단서, ㄴ은 시행령 별표 3에 따라 옳다. ㄷ은 틀렸다. 하도급은 총 도급금액의 100분의 50 이하의 범위에서, 전문기술이 필요한 경우 등에 분야별로 한 차례만 할 수 있다(법 제27조제1항). 100분의 60이 아니다.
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
  explanation: |
    소방활동에 종사한 사람은 시·도지사로부터 비용을 받을 수 있지만, 화재가 발생한 소방대상물의 "관계인"(소유자·관리자·점유자)은 받을 수 없다(소방기본법 제24조제3항제1호). ①은 법 제16조의2와 시행규칙의 방송제작·촬영 지원활동. ③은 법 제27조제2항. ④는 법 제19조제2항. ⑤는 법 제23조제2항.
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
  explanation: |
    주택용소방시설 설치 대상은 단독주택과 공동주택이지만, 공동주택 중 아파트와 기숙사는 제외된다(소방시설법 제10조제1항). 연립주택과 다세대주택은 공동주택이고, 다중주택과 다가구주택은 단독주택이므로 모두 설치해야 한다.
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
  explanation: |
    ①은 승강기 안전관리법 시행령 제27조제1항 그대로이다. ②가입 사실은 30일이 아니라 14일 이내에 입력하게 한다(시행령 제27조제4항). ③자체점검은 월 1회 이상(법 제31조제1항). ④안전검사는 정기검사·수시검사·정밀안전검사이고, 연기는 행정안전부장관이 한다(법 제32조). ⑤불합격한 날부터 4개월 이내에 다시 받는다(시행규칙 제56조).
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
  explanation: |
    구역전기사업자는 발전기 고장, 정기점검, 보수 등으로 부족한 전력을 전력시장에서 거래할 수 있다(전기사업법 시행령 제19조제4항제2호). ①전력계통에 연결되지 않은 도서지역은 전력시장 거래 의무의 예외이다(같은 조 제1항제1호). ②태양광으로 생산해 쓰고 남은 전력은 거래할 수 있다(제2항제1호). ③우선구매 대상은 2만kW 이하(제5항). ⑤소규모전력중개사업자는 전력시장에서 거래하여야 한다(법 제31조제6항).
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
  explanation: |
    결의취소의 소는 결의 사실을 안 날부터 6개월 이내, 결의한 날부터 1년 이내에 제기할 수 있다(집합건물법 제42조의2). 90일이 아니다. ①규약의 설정·변경·폐지는 구분소유자와 의결권의 각 4분의 3 이상(제29조제1항). ②는 제30조제1항. ③은 제36조제1항. ④는 제35조.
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
  explanation: |
    ㄴ은 도시정비법 제52조제1항제11호, ㄹ은 같은 항 제5호의 사업시행계획서 기재사항이다. ㄱ(종전 토지·건축물 명세)은 법 제74조제1항제5호, ㄷ(현금청산 방법)은 시행령 제62조제1호에 따른 "관리처분계획"의 내용이다. 분양과 청산에 관한 사항은 관리처분계획으로 구분해 두면 된다.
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
  explanation: |
    네 가지 모두 재정비촉진사업이다(도시재정비법 제2조제2호). ㄱㄴ은 가목, ㄷ은 마목, ㄹ은 바목이다. 이 밖에 주거환경개선사업, 가로주택정비사업, 소규모재개발사업, 도시개발사업, 혁신지구재생사업, 도심 공공주택 복합사업도 포함된다.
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
  explanation: |
    주택법 제48조의3제1항. 품질점검단은 입주예정자의 사전방문을 실시한 뒤, 사용검사를 신청하기 전에 품질을 점검한다. 순서는 사전방문 → 품질점검 → 사용검사이다. 설치·운영 주체는 시·도지사이며, 조례로 정하는 바에 따라 대도시 시장에게 위임할 수 있다.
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
  explanation: |
    주택법 제2조제12호. 별개의 주택단지로 보는 기준은 일반도로가 폭 20m 이상, 도시계획예정도로가 폭 8m 이상이다. 철도·고속도로·자동차전용도로로 분리된 토지는 폭과 관계없이 별개의 단지로 본다. 두 숫자를 서로 바꿔 쓰지 않도록 주의한다.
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
  explanation: |
    주택법 제11조제2항. 주택을 마련하기 위한 조합의 설립인가에는 토지 사용권원 80% 이상과 토지 소유권 15% 이상이 모두 필요하다. 조합원을 모집하기 위한 신고 단계의 요건인 사용권원 50% 이상(제11조의3제1항)과 구분한다.
  answer: "ㄱ: 소유권"

- year: "2023"
  no: "52"
  type: short-answer
  question: |
    공동주택관리법 제14조(입주자대표회의의 구성 등) 제9항 규정의 일부이다. ( )에
    들어갈 아라비아 숫자와 용어를 쓰시오.

    ( ㄱ )세대 이상인 공동주택의 관리주체는 ( ㄴ )(으)로 정하는 범위·방법 및
    절차 등에 따라 회의록을 입주자등에게 공개하여야 하며, ( ㄱ )세대 미만인
    공동주택의 관리주체는 ( ㄴ )(으)로 정하는 바에 따라 회의록을 공개할 수 있다.
  reference: 주택관리관계법규(주관식) - 공동주택관리법
  explanation: |
    공동주택관리법 제14조제9항. 300세대 이상이면 회의록을 공개"하여야" 하고, 300세대 미만이면 공개할 "수 있다". 두 경우 모두 구체적인 내용은 관리규약으로 정한다.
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
  explanation: |
    시험 당시 공동주택관리법 제26조제2항이다. 300세대 미만인 의무관리대상은 입주자등의 10분의 1 이상이 연서하여 요구하거나 입주자대표회의가 의결하여 요구한 때에만 회계감사를 받았다.
    ※ 법 개정: 이 조항은 삭제됐다. 지금은 의무관리대상이면 세대수와 관계없이 매년 1회 이상 받는 것이 원칙이다. 받지 않으려면 그 연도에 300세대 이상은 입주자등 3분의 2 이상, 300세대 미만은 과반수의 서면동의가 필요하다(제26조제1항).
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
  explanation: |
    공동주택관리법 시행령 제70조. 500세대를 기준으로 미만이면 3천만원, 이상이면 5천만원을 보장해야 한다. 보장 방법은 보증보험 가입, 공제 가입, 공탁 가운데 하나이다.
  answer: "ㄱ: 500"

- year: "2023"
  no: "55"
  type: short-answer
  question: |
    건축법 시행령 제2조(정의) 규정의 일부이다. ( )에 들어갈 용어를 쓰시오.

    "발코니"란 건축물의 내부와 외부를 연결하는 ( ㄱ )(으)로서 전망이나 휴식 등의
    목적으로 건축물 ( ㄴ )에 접하여 부가적(附加的)으로 설치되는 공간을 말한다.
  reference: 주택관리관계법규(주관식) - 건축법
  explanation: |
    건축법 시행령 제2조의 발코니 정의이다. 핵심은 건축물 내부와 외부를 연결하는 "완충공간"이고 "외벽"에 접하여 "부가적으로" 설치된다는 점이다.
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
  explanation: |
    건축법 제50조제1항. 대상 건축물은 주요구조부와 지붕을 내화구조로 해야 한다. 막구조 등은 주요구조부만 내화구조로 할 수 있다.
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
  explanation: |
    건축법 제58조. 대지 안의 공지는 건축선과 인접 대지경계선으로부터 6m 이내의 범위에서, 대통령령에 따라 지방자치단체의 조례로 정하는 거리 이상을 띄우는 것이다.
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
  explanation: |
    공공주택 특별법 제6조의2제1항. 주택지구를 해제할 때 난개발이 우려되는 지역을 10년의 범위에서 특별관리지역으로 지정할 수 있다. 지정권자는 국토교통부장관이다.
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
  explanation: |
    민간임대주택법 제5조의5. 청약 철회는 가입 계약체결일부터 30일 이내, 모집주체의 가입비등 반환 요청은 철회 의사가 도달한 날부터 7일 이내이다. 주택법상 주택조합도 30일과 7일로 숫자가 같지만, 철회 기간을 "가입비등을 예치한 날"부터 센다(주택법 제11조의6).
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
  explanation: |
    시설물안전법 제7조제2호마목. 제2종시설물인 건축물은 16층 이상 또는 연면적 3만㎡ 이상이다. 둘 중 하나만 충족해도 해당한다.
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
  explanation: |
    화재예방법 제2조의 정의이다. 지정권자는 시·도지사이고, 화재발생 우려가 크거나 피해가 클 것으로 예상되는 지역을 "화재예방강화지구"로 지정·관리한다.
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
  explanation: |
    승강기 안전관리법 제28조제2항. 설치검사를 받지 않았거나 불합격한 승강기를 운행하게 하거나 운행해서는 안 되는 사람은 제조·수입업자와 관리주체이다. 설치검사 이후에 받는 정기·수시·정밀안전검사(제32조)는 관리주체가 받는다.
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
  explanation: |
    전기사업법 제16조제2항. 기본공급약관은 장관의 인가를 받아야 하고, 장관은 인가하기 전에 전기위원회의 심의를 거친다.
    ※ 법 개정: 인가권자는 2025년 10월부터 산업통상자원부장관이 아니라 기후에너지환경부장관이다. 정답은 그대로 전기위원회이다.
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
  explanation: |
    도시정비법 제61조. 임시거주 조치는 주거환경개선사업과 재개발사업에서 철거되는 주택의 소유자 또는 세입자를 대상으로 하며, 재건축사업은 들어 있지 않다. 임시거주시설의 철거와 원상회복은 공사를 완료한 날부터 30일 이내이다.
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
`,O3=`# 민법 OX 문제집 (주택관리사 시험 대비 - 2023년 제26회 기출 기반)

- year: "민법OX23"
  no: "1-1"
  type: ox
  question: 물권은 관습법에 의하여 창설될 수 없다.
  reference: 민법 | 총칙 - 법원·관습법
  correct: false
  explanation: |
    물권법정주의(민법 제185조)의 원칙상 물권은 법률 또는 관습법에 의해서만 창설될 수 있다.
    즉, 관습법에 의한 물권 창설이 인정된다. 분묘기지권, 관습상 법정지상권 등이 대표적 예이다.
    따라서 "창설될 수 없다"는 표현은 틀렸다.
    (2023년 제26회 1번 1번 선지 - 오답)

- year: "민법OX23"
  no: "1-2"
  type: ox
  question: 사실인 관습은 법령에 저촉되지 않는 한 법칙으로서의 효력을 갖는다.
  reference: 민법 | 총칙 - 법원·관습법
  correct: false
  explanation: |
    법칙(법규범)으로서의 효력을 갖는 것은 관습법이다.
    사실인 관습은 사회의 법적 확신을 얻지 못한 것으로, 법령에 저촉되지 않더라도
    법칙으로서의 효력은 없고, 당사자의 의사를 보충하는 기능(의사해석 기준)에 그친다.
    (2023년 제26회 1번 2번 선지 - 오답)

- year: "민법OX23"
  no: "1-3"
  type: ox
  question: 사실인 관습은 당사자의 주장·증명이 없더라도 법원이 직권으로 확정하여야 한다.
  reference: 민법 | 총칙 - 법원·관습법
  correct: false
  explanation: |
    법원이 직권으로 확정하여야 하는 것은 관습법이다.
    사실인 관습은 법규범이 아닌 사실에 불과하므로, 이를 원용하려는 당사자가
    직접 주장하고 증명하여야 한다.
    (2023년 제26회 1번 3번 선지 - 오답)

- year: "민법OX23"
  no: "1-4"
  type: ox
  question: 관습법이 사회질서의 변화로 인하여 적용 시점의 전체 법질서에 반하게 되면 법적 규범으로서의 효력이 부정된다.
  reference: 민법 | 총칙 - 법원·관습법
  correct: true
  explanation: |
    관습법은 사회의 거듭된 관행이 법적 확신을 얻어 성립한 것이나,
    그 내용이 사회질서의 변화로 인하여 적용 시점의 전체 법질서에 반하게 되면
    더 이상 법적 규범으로서의 효력이 인정되지 않는다(대법원 판례).
    (2023년 제26회 1번 4번 선지 - 정답)

- year: "민법OX23"
  no: "1-5"
  type: ox
  question: 사실인 관습은 사회생활규범이 사회의 법적 확신에 의하여 법적 규범으로 승인된 것을 말한다.
  reference: 민법 | 총칙 - 법원·관습법
  correct: false
  explanation: |
    해당 설명은 관습법에 대한 정의이다.
    사실인 관습은 사회에서 반복적으로 행해지는 관행이지만, 아직 사회의 법적 확신을
    얻지 못하여 법적 규범으로 승인되지 않은 것을 말한다.
    법적 확신을 얻어 법적 규범으로 승인되면 그때 관습법이 된다.
    (2023년 제26회 1번 5번 선지 - 오답)

- year: "민법OX23"
  no: "13-ㄱ"
  type: ox
  question: 유실물을 습득하여 적법하게 소유권을 취득한 경우는 권리의 원시취득에 해당한다.
  reference: 민법 | 물권법 - 소유권 취득
  correct: true
  explanation: |
    원시취득이란 타인의 권리에 기초하지 않고 독립하여 새로 권리를 취득하는 것이다.
    유실물 습득에 의한 소유권 취득(민법 제253조)은 전 소유자의 권리와 무관하게
    법률 규정에 의해 직접 소유권을 취득하는 것이므로 원시취득에 해당한다.
    (2023년 제26회 13번 ㄱ - 원시취득 O)

- year: "민법OX23"
  no: "13-ㄴ"
  type: ox
  question: 금원을 대여하면서 채무자 소유의 건물에 저당권을 설정 받은 경우는 권리의 원시취득에 해당한다.
  reference: 민법 | 물권법 - 소유권 취득
  correct: false
  explanation: |
    저당권 설정은 채무자(소유자)가 이미 가진 소유권에 기초하여 저당권이라는 담보물권을
    설정해 주는 것이므로 승계취득(설정취득)에 해당한다.
    원시취득이 아니라, 타인의 권리를 기반으로 새로운 권리를 취득하는 승계취득이다.
    (2023년 제26회 13번 ㄴ - 원시취득 X)

- year: "민법OX23"
  no: "13-ㄷ"
  type: ox
  question: 점유취득시효가 완성되어 점유자 명의로 소유권이전등기가 마쳐진 경우는 권리의 원시취득에 해당한다.
  reference: 민법 | 물권법 - 소유권 취득
  correct: true
  explanation: |
    판례는 취득시효에 의한 소유권 취득을 원시취득으로 본다.
    시효완성 당시 소유자의 하자나 제한(압류, 가처분 등)이 시효취득자에게 승계되지 않으며,
    전 소유자의 권리에 기초하지 않고 시효라는 법률 요건에 의해 독립적으로 소유권을 취득한다.
    (2023년 제26회 13번 ㄷ - 원시취득 O)

- year: "민법OX23"
  no: "2-1"
  type: ox
  question: 매매예약완결권의 법적 성질은 청구권이다.
  reference: 민법 | 총칙 - 권리의 종류
  correct: false
  explanation: |
    매매예약완결권은 형성권이다. 예약완결권자의 일방적 의사표시만으로
    본계약의 효력이 발생하므로 형성권에 해당한다.
    (2023년 제26회 2번 1번 선지 - 오답)

- year: "민법OX23"
  no: "2-2"
  type: ox
  question: 주된 권리가 시효로 소멸하면 종된 권리도 소멸한다.
  reference: 민법 | 총칙 - 권리의 종류
  correct: true
  explanation: |
    종된 권리는 주된 권리에 부종하므로, 주된 권리가 소멸시효로 소멸하면
    종된 권리(이자채권, 보증채무 등)도 함께 소멸한다(민법 제183조).
    (2023년 제26회 2번 2번 선지 - 정답)

- year: "민법OX23"
  no: "2-3"
  type: ox
  question: 채권자취소소권은 권리자의 의사표시만으로 그 효과가 발생한다.
  reference: 민법 | 총칙 - 권리의 종류
  correct: false
  explanation: |
    채권자취소소권은 반드시 법원에 소를 제기하는 방법으로 행사해야 하며(재판상 행사),
    단순한 의사표시만으로는 그 효과가 발생하지 않는다.
    (2023년 제26회 2번 3번 선지 - 오답)

- year: "민법OX23"
  no: "2-4"
  type: ox
  question: 연기적 항변권의 행사는 상대방의 청구권을 소멸시킨다.
  reference: 민법 | 총칙 - 권리의 종류
  correct: false
  explanation: |
    연기적 항변권은 상대방의 청구권 행사를 일시적으로 저지할 뿐이며,
    청구권 자체를 소멸시키지는 않는다. 청구권을 소멸시키는 것은 멸각적 항변권이다.
    (2023년 제26회 2번 4번 선지 - 오답)

- year: "민법OX23"
  no: "2-5"
  type: ox
  question: 임대인의 임대차계약 해지권은 행사상 일신전속권이다.
  reference: 민법 | 총칙 - 권리의 종류
  correct: false
  explanation: |
    임대인의 해지권은 행사상 일신전속권이 아니므로 대리행사가 가능하다.
    행사상 일신전속권은 권리자 본인만 직접 행사할 수 있는 권리를 말한다.
    (2023년 제26회 2번 5번 선지 - 오답)

- year: "민법OX23"
  no: "3-1"
  type: ox
  question: 태아는 법정대리인에 의한 수증행위를 할 수 있다.
  reference: 민법 | 총칙 - 권리능력
  correct: false
  explanation: |
    태아는 원칙적으로 권리능력이 없으므로 법정대리인이 대리할 수 없다.
    태아의 권리능력은 살아서 출생한 경우에 한해 소급하여 인정되는 것이며,
    출생 전에는 법정대리인이 태아를 위해 법률행위를 할 수 없다.
    (2023년 제26회 3번 1번 선지 - 오답)

- year: "민법OX23"
  no: "3-2"
  type: ox
  question: 실종선고가 있더라도 당사자가 생존하는 한 권리능력이 상실되는 것은 아니다.
  reference: 민법 | 총칙 - 권리능력
  correct: true
  explanation: |
    실종선고는 사망을 법적으로 추정하는 효과가 있지만, 당사자가 실제로 생존한다면
    권리능력 자체는 소멸하지 않는다. 실종선고가 취소되면 소급하여 효력을 잃는다(민법 제29조).
    (2023년 제26회 3번 2번 선지 - 정답)

- year: "민법OX23"
  no: "3-3"
  type: ox
  question: 인정사망 후 그에 대한 반증만으로 사망의 추정력이 상실되는 것은 아니다.
  reference: 민법 | 총칙 - 권리능력
  correct: false
  explanation: |
    인정사망은 법원의 선고 없이 관공서가 사망을 보고하면 가족관계등록부에 기재되는 것으로,
    법률상 추정이 아닌 사실상 추정이므로 반증만으로도 추정력이 깨질 수 있다.
    실종선고와 달리 취소 절차 없이 반증으로 번복 가능하다.
    (2023년 제26회 3번 3번 선지 - 오답)

- year: "민법OX23"
  no: "3-4"
  type: ox
  question: 출생 후 그 사실이 가족관계등록부에 기재되어야 권리능력이 인정된다.
  reference: 민법 | 총칙 - 권리능력
  correct: false
  explanation: |
    권리능력은 출생 사실 자체에 의해 취득되며(민법 제3조),
    가족관계등록부 기재는 행정적 절차에 불과하여 권리능력 취득과 무관하다.
    (2023년 제26회 3번 4번 선지 - 오답)

- year: "민법OX23"
  no: "3-5"
  type: ox
  question: 2인 이상이 동일한 위난으로 사망한 경우에는 동시에 사망한 것으로 간주된다.
  reference: 민법 | 총칙 - 권리능력
  correct: false
  explanation: |
    민법 제30조는 "동시에 사망한 것으로 추정한다"고 규정한다.
    간주(의제)가 아닌 추정이므로 반증에 의해 번복될 수 있다.
    (2023년 제26회 3번 5번 선지 - 오답)

- year: "민법OX23"
  no: "4-1"
  type: ox
  question: 17세인 甲이 법정대리인 乙의 동의 없이 丙으로부터 자전거를 구입한 경우, 甲이 성년자가 되더라도 丙은 甲에게 계약의 추인 여부에 대한 확답을 촉구할 수 없다.
  reference: 민법 | 총칙 - 행위능력·미성년자
  correct: false
  explanation: |
    상대방 丙은 추인 여부의 확답을 촉구할 권리가 있으며(민법 제15조),
    甲이 성년자가 된 후에는 직접 甲에게 추인 여부의 확답을 촉구할 수 있다.
    (2023년 제26회 4번 1번 선지 - 오답)

- year: "민법OX23"
  no: "4-2"
  type: ox
  question: 17세인 甲이 법정대리인 乙의 동의 없이 丙으로부터 자전거를 구입한 경우, 甲은 乙의 동의 없이는 자신이 미성년자임을 이유로 계약을 취소할 수 없다.
  reference: 민법 | 총칙 - 행위능력·미성년자
  correct: false
  explanation: |
    미성년자 본인도 단독으로 취소권을 행사할 수 있다(민법 제140조).
    취소는 법정대리인의 동의 없이도 가능하며, 이는 미성년자 보호를 위한 규정이다.
    (2023년 제26회 4번 2번 선지 - 오답)

- year: "민법OX23"
  no: "4-3"
  type: ox
  question: 17세인 甲이 법정대리인 乙의 동의 없이 丙으로부터 자전거를 구입한 경우, 乙은 甲이 미성년자인 동안에는 계약을 추인할 수 없다.
  reference: 민법 | 총칙 - 행위능력·미성년자
  correct: false
  explanation: |
    법정대리인 乙은 甲이 미성년자인 동안에도 취소할 수 있는 행위를 추인할 수 있다(민법 제143조).
    추인권자에는 법정대리인이 포함되므로, 미성년 기간 중에도 추인 가능하다.
    (2023년 제26회 4번 3번 선지 - 오답)

- year: "민법OX23"
  no: "4-4"
  type: ox
  question: 17세인 甲이 법정대리인 乙의 동의 없이 丙으로부터 자전거를 구입한 경우, 丙이 계약체결 당시 甲이 미성년자임을 알았다면 丙은 乙에게 추인 여부의 확답을 촉구할 수 없다.
  reference: 민법 | 총칙 - 행위능력·미성년자
  correct: false
  explanation: |
    상대방 丙은 미성년자임을 알았는지 여부와 무관하게 법정대리인 乙에게
    추인 여부의 확답을 촉구할 수 있다(민법 제15조). 선의·악의를 불문한다.
    (2023년 제26회 4번 4번 선지 - 오답)

- year: "민법OX23"
  no: "4-5"
  type: ox
  question: 17세인 甲이 법정대리인 乙의 동의 없이 丙으로부터 자전거를 구입한 경우, 丙이 계약체결 당시 甲이 미성년자임을 몰랐다면 丙은 추인이 있기 전에 甲에게 철회의 의사표시를 할 수 있다.
  reference: 민법 | 총칙 - 행위능력·미성년자
  correct: true
  explanation: |
    상대방이 계약 당시 미성년자임을 알지 못한 선의인 경우, 추인이 있기 전에
    의사표시를 철회할 수 있다(민법 제16조). 다만 철회는 미성년자 본인에게도 가능하다.
    (2023년 제26회 4번 5번 선지 - 정답)

- year: "민법OX23"
  no: "5-1"
  type: ox
  question: 특정후견의 심판이 있으면 피특정후견인의 행위능력이 제한된다.
  reference: 민법 | 총칙 - 행위능력·후견
  correct: false
  explanation: |
    특정후견은 일시적·특정사무에 대한 후원을 위한 것으로, 심판만으로는
    피특정후견인의 행위능력이 제한되지 않는다(민법 제959조의9).
    행위능력 제한은 성년후견·한정후견에 해당하는 내용이다.
    (2023년 제26회 5번 1번 선지 - 오답)

- year: "민법OX23"
  no: "5-2"
  type: ox
  question: 피성년후견인이 법정대리인의 동의서를 위조하여 주택 매매계약을 체결한 경우, 성년후견인은 이를 취소할 수 있다.
  reference: 민법 | 총칙 - 행위능력·후견
  correct: true
  explanation: |
    피성년후견인의 법률행위는 원칙적으로 취소할 수 있다(민법 제10조).
    동의서를 위조한 경우에도 사술을 쓴 것으로 볼 수 없어 취소권이 배제되지 않는다(판례).
    (2023년 제26회 5번 2번 선지 - 정답)

- year: "민법OX23"
  no: "5-3"
  type: ox
  question: 가정법원은 피한정후견인에 대하여 한정후견의 종료 심판 없이 성년후견개시의 심판을 할 수 있다.
  reference: 민법 | 총칙 - 행위능력·후견
  correct: false
  explanation: |
    가정법원이 한정후견인에 대해 성년후견개시의 심판을 할 때에는
    한정후견종료의 심판을 함께 하여야 한다(민법 제14조의3).
    (2023년 제26회 5번 3번 선지 - 오답)

- year: "민법OX23"
  no: "5-4"
  type: ox
  question: 의사능력이 없는 자는 성년후견개시의 심판 없이도 피성년후견인이 된다.
  reference: 민법 | 총칙 - 행위능력·후견
  correct: false
  explanation: |
    피성년후견인은 반드시 가정법원의 성년후견개시 심판에 의해서만 될 수 있다(민법 제9조).
    의사능력이 없더라도 심판 없이는 피성년후견인이 되지 않는다.
    (2023년 제26회 5번 4번 선지 - 오답)

- year: "민법OX23"
  no: "5-5"
  type: ox
  question: 피한정후견인이 동의를 요하는 법률행위를 동의 없이 하였더라도 그 후 한정후견심판이 종료되었다면 그 법률행위는 취소할 수 없다.
  reference: 민법 | 총칙 - 행위능력·후견
  correct: false
  explanation: |
    취소권은 한정후견이 종료된 후에도 행사할 수 있다. 취소권 행사 기간은
    추인할 수 있는 날로부터 3년, 법률행위를 한 날로부터 10년이다(민법 제146조).
    (2023년 제26회 5번 5번 선지 - 오답)

- year: "민법OX23"
  no: "6-1"
  type: ox
  question: 법원은 부재자의 재산관리인에 대하여 부재자의 재산으로 보수를 지급할 수 있다.
  reference: 민법 | 총칙 - 부재자·실종선고
  correct: true
  explanation: |
    법원은 재산관리인의 청구에 의하여 부재자의 재산으로 상당한 보수를 지급할 수 있다
    (민법 제26조). 이는 임의규정이므로 법원의 재량에 속한다.
    (2023년 제26회 6번 1번 선지 - 옳은 것)

- year: "민법OX23"
  no: "6-2"
  type: ox
  question: 법원이 선임한 부재자 재산관리인은 언제든지 사임할 수 있다.
  reference: 민법 | 총칙 - 부재자·실종선고
  correct: true
  explanation: |
    법원이 선임한 재산관리인은 법원의 허가를 받아 사임할 수 있다.
    이는 부재자 보호를 위한 공적 역할이므로, 법원의 허가 없이 임의로 사임하는 것은 불가하나,
    문제 선지는 원칙적으로 사임 가능함을 인정하는 취지이다.
    (2023년 제26회 6번 2번 선지 - 옳은 것)

- year: "민법OX23"
  no: "6-3"
  type: ox
  question: 법원이 선임한 재산관리인이 부재자의 사망을 확인하였다면, 선임결정이 취소되지 않아도 재산관리인은 권한을 행사할 수 없다.
  reference: 민법 | 총칙 - 부재자·실종선고
  correct: false
  explanation: |
    법원이 선임한 재산관리인은 선임결정이 취소되기 전까지는 권한이 유효하다(판례).
    부재자의 사망이 확인되더라도 선임결정이 취소되지 않은 이상 권한을 행사할 수 있다.
    (2023년 제26회 6번 3번 선지 - 정답: 옳지 않은 것)

- year: "민법OX23"
  no: "6-4"
  type: ox
  question: 재산관리인을 둔 부재자의 생사가 분명하지 않은 경우, 법원은 재산관리인의 청구에 의하여 재산관리인을 개임할 수 있다.
  reference: 민법 | 총칙 - 부재자·실종선고
  correct: true
  explanation: |
    법원은 직권 또는 이해관계인이나 검사의 청구로 재산관리인을 개임할 수 있다(민법 제23조).
    재산관리인 자신의 청구에 의해서도 개임이 가능하다.
    (2023년 제26회 6번 4번 선지 - 옳은 것)

- year: "민법OX23"
  no: "6-5"
  type: ox
  question: 법원이 선임한 재산관리인이 법원의 허가 없이 부재자 소유 부동산을 매각한 후 법원의 허가를 얻어 소유권이전등기를 마쳤다면 그 매각행위는 추인된 것으로 본다.
  reference: 민법 | 총칙 - 부재자·실종선고
  correct: true
  explanation: |
    사후에 법원의 허가를 받아 등기까지 마친 경우, 판례는 이를 추인으로 보아
    매각행위가 유효하다고 본다. 처분행위 자체는 무권한이었어도 추인으로 소급하여 유효해진다.
    (2023년 제26회 6번 5번 선지 - 옳은 것)

- year: "민법OX23"
  no: "7-1"
  type: ox
  question: 부동산은 종물이 될 수 있다.
  reference: 민법 | 총칙 - 물건·종물
  correct: true
  explanation: |
    종물은 동산에 한정되지 않으므로 부동산도 종물이 될 수 있다(민법 제100조).
    단, 주물과 종물은 동일한 소유자에게 속하여야 한다.
    (2023년 제26회 7번 1번 선지 - 옳은 것)

- year: "민법OX23"
  no: "7-2"
  type: ox
  question: 주물을 처분하면서 특약으로 종물을 제외할 수 있다.
  reference: 민법 | 총칙 - 물건·종물
  correct: true
  explanation: |
    민법 제100조 제2항("종물은 주물의 처분에 따른다")은 임의규정이므로,
    당사자 사이의 특약으로 종물을 주물의 처분에서 제외할 수 있다.
    (2023년 제26회 7번 2번 선지 - 옳은 것)

- year: "민법OX23"
  no: "7-3"
  type: ox
  question: 주물에 저당권이 설정된 경우, 특별한 사정이 없는 한 저당권의 효력은 그 설정 후의 종물에도 미친다.
  reference: 민법 | 총칙 - 물건·종물
  correct: true
  explanation: |
    저당권의 효력은 저당부동산의 부합물과 종물에 미치며(민법 제358조),
    저당권 설정 당시의 종물뿐 아니라 그 후에 부가된 종물에도 효력이 미친다(판례).
    (2023년 제26회 7번 3번 선지 - 옳은 것)

- year: "민법OX23"
  no: "7-4"
  type: ox
  question: 점유에 의하여 주물을 시효취득하면 종물을 점유하지 않아도 그 효력이 종물에 미친다.
  reference: 민법 | 총칙 - 물건·종물
  correct: false
  explanation: |
    취득시효에 의한 주물 취득의 효력이 당연히 종물에 미치지는 않는다.
    종물에 대해서도 별도의 점유 또는 취득 요건을 갖추어야 한다(판례).
    (2023년 제26회 7번 4번 선지 - 정답: 옳지 않은 것)

- year: "민법OX23"
  no: "7-5"
  type: ox
  question: 주유소건물의 소유자가 설치한 주유기는 주유소건물의 종물이다.
  reference: 민법 | 총칙 - 물건·종물
  correct: true
  explanation: |
    주유기는 주유소건물의 상용(常用)에 이바지하기 위해 설치된 것으로,
    주유소건물의 종물에 해당한다(판례).
    (2023년 제26회 7번 5번 선지 - 옳은 것)

- year: "민법OX23"
  no: "8-1"
  type: ox
  question: 물건의 용법에 의하여 수취하는 산출물은 천연과실이다.
  reference: 민법 | 총칙 - 물건
  correct: true
  explanation: |
    천연과실이란 물건의 용법에 의하여 수취하는 산출물을 말한다(민법 제101조 제1항).
    예) 과수원의 과실, 암소의 송아지 등.
    (2023년 제26회 8번 1번 선지 - 옳은 것)

- year: "민법OX23"
  no: "8-2"
  type: ox
  question: 다른 물건과 구별되고 특정되어 있는 집합동산에 대하여 양도담보권을 설정할 수 있다.
  reference: 민법 | 총칙 - 물건
  correct: true
  explanation: |
    집합동산도 특정이 가능하다면 양도담보의 목적물이 될 수 있다(판례).
    창고 내의 상품 전체 등 구별·특정이 가능하면 집합동산 양도담보가 인정된다.
    (2023년 제26회 8번 2번 선지 - 옳은 것)

- year: "민법OX23"
  no: "8-3"
  type: ox
  question: 1필의 토지의 일부에 대하여 분필절차 없이도 독립하여 시효로 그 소유권을 취득할 수 있다.
  reference: 민법 | 총칙 - 물건
  correct: false
  explanation: |
    1필의 토지의 일부는 분필절차 없이는 독립한 소유권 취득의 대상이 될 수 없다(판례).
    토지의 일부에 대한 취득시효를 주장하려면 분필하여 별도 필지로 만들어야 한다.
    (2023년 제26회 8번 3번 선지 - 정답: 옳지 않은 것)

- year: "민법OX23"
  no: "8-4"
  type: ox
  question: 미분리 천연과실은 명인방법에 의해 소유권의 객체가 될 수 있다.
  reference: 민법 | 총칙 - 물건
  correct: true
  explanation: |
    수목의 과실, 농작물 등 미분리 천연과실은 토지와 별도로 명인방법을 갖추면
    독립한 소유권의 객체가 될 수 있다(판례).
    (2023년 제26회 8번 4번 선지 - 옳은 것)

- year: "민법OX23"
  no: "8-5"
  type: ox
  question: 최소한 기둥과 지붕 그리고 주벽이 이루어지면 사회통념상 독립된 부동산으로서 건물로 인정될 수 있다.
  reference: 민법 | 총칙 - 물건
  correct: true
  explanation: |
    판례는 기둥·지붕·주벽이 갖추어진 경우 사회통념상 건물로서의 독립성을 인정한다.
    건물의 완성 여부는 등기가 아닌 사회통념에 따라 판단한다.
    (2023년 제26회 8번 5번 선지 - 옳은 것)

- year: "민법OX23"
  no: "9-1"
  type: ox
  question: 법인은 법률의 규정에 의하지 않으면 성립하지 못한다.
  reference: 민법 | 총칙 - 법인 설립
  correct: true
  explanation: |
    민법 제31조는 "법인은 법률의 규정에 의하지 않고는 성립하지 못한다"고 규정하여
    법인법정주의를 선언한다.
    (2023년 제26회 9번 1번 선지 - 옳은 것)

- year: "민법OX23"
  no: "9-2"
  type: ox
  question: 사단법인 설립행위는 2인 이상의 설립자가 정관을 작성하여 기명날인하여야 하는 요식행위이다.
  reference: 민법 | 총칙 - 법인 설립
  correct: true
  explanation: |
    민법 제40조에 의해 사단법인을 설립하려면 2인 이상이 정관을 작성하고
    기명날인하여야 하는 요식행위이다.
    (2023년 제26회 9번 2번 선지 - 옳은 것)

- year: "민법OX23"
  no: "9-3"
  type: ox
  question: 사단법인의 정관변경은 총사원 3분의 2 이상의 동의가 있으면 주무관청의 허가가 없더라도 그 효력이 생긴다.
  reference: 민법 | 총칙 - 법인 설립
  correct: false
  explanation: |
    사단법인의 정관변경은 총사원 3분의 2 이상의 동의 외에 주무관청의 허가도 받아야
    효력이 생긴다(민법 제42조). 주무관청 허가는 효력요건이다.
    (2023년 제26회 9번 3번 선지 - 정답: 옳지 않은 것)

- year: "민법OX23"
  no: "9-4"
  type: ox
  question: 법인의 설립등기는 특별한 사정이 없는 한 주된 사무소 소재지에서 하여야 한다.
  reference: 민법 | 총칙 - 법인 설립
  correct: true
  explanation: |
    법인은 그 주된 사무소의 소재지에서 설립등기를 함으로써 성립한다(민법 제33조).
    (2023년 제26회 9번 4번 선지 - 옳은 것)

- year: "민법OX23"
  no: "9-5"
  type: ox
  question: 사단법인 사원들이 정관의 규범적 의미와 다른 해석을 사원총회 결의로 표명하였더라도 그 결의에 의한 해석은 사단법인의 사원을 구속하는 효력이 없다.
  reference: 민법 | 총칙 - 법인 설립
  correct: true
  explanation: |
    정관은 법규범적 성질을 가지므로 사원총회 결의로 그 해석을 달리 정할 수 없다(판례).
    정관 변경은 정해진 절차에 따라야 하며, 결의로 정관의 해석을 바꾸는 것은 허용되지 않는다.
    (2023년 제26회 9번 5번 선지 - 옳은 것)

- year: "민법OX23"
  no: "10-1"
  type: ox
  question: 甲의 임의대리인 乙이 甲의 승낙을 얻어 복대리인 丙을 선임한 경우, 丙은 乙의 대리인이 아니라 甲의 대리인이다.
  reference: 민법 | 총칙 - 대리·복대리
  correct: true
  explanation: |
    복대리인은 대리인(乙)의 대리인이 아니라 본인(甲)의 대리인이다(민법 제123조).
    복대리인은 본인의 이름으로 법률행위를 한다.
    (2023년 제26회 10번 1번 선지 - 정답)

- year: "민법OX23"
  no: "10-2"
  type: ox
  question: 甲의 임의대리인 乙이 甲의 승낙을 얻어 복대리인 丙을 선임한 경우, 乙의 대리권은 丙의 선임으로 소멸한다.
  reference: 민법 | 총칙 - 대리·복대리
  correct: false
  explanation: |
    복대리인을 선임하더라도 대리인(乙)의 대리권은 소멸하지 않는다(민법 제123조).
    乙은 여전히 甲의 대리인으로서 권한을 행사할 수 있다.
    (2023년 제26회 10번 2번 선지 - 오답)

- year: "민법OX23"
  no: "10-3"
  type: ox
  question: 甲의 임의대리인 乙이 甲의 승낙을 얻어 복대리인 丙을 선임한 경우, 丙의 대리권은 특별한 사정이 없는 한 乙이 사망하더라도 소멸하지 않는다.
  reference: 민법 | 총칙 - 대리·복대리
  correct: false
  explanation: |
    복대리인의 대리권은 대리인(乙)의 대리권에 기초하므로, 乙이 사망하면
    乙의 대리권이 소멸하고 이에 따라 丙의 복대리권도 소멸한다.
    (2023년 제26회 10번 3번 선지 - 오답)

- year: "민법OX23"
  no: "10-4"
  type: ox
  question: 甲의 임의대리인 乙이 甲의 승낙을 얻어 복대리인 丙을 선임한 경우, 丙은 甲의 지명이나 승낙 기타 부득이한 사유가 없더라도 복대리인을 선임할 수 있다.
  reference: 민법 | 총칙 - 대리·복대리
  correct: false
  explanation: |
    임의대리인이 선임한 복대리인(丙)은 본인의 지명이나 승낙, 부득이한 사유가 없는 한
    재복대리인을 선임할 수 없다(민법 제123조 유추).
    (2023년 제26회 10번 4번 선지 - 오답)

- year: "민법OX23"
  no: "10-5"
  type: ox
  question: 甲의 지명에 따라 복대리인 丙을 선임한 경우, 乙은 甲에게 그 부적임을 알고 통지나 해임을 하지 않더라도 책임이 없다.
  reference: 민법 | 총칙 - 대리·복대리
  correct: false
  explanation: |
    본인(甲)의 지명에 따라 복대리인을 선임한 경우, 대리인(乙)은 그 부적임 또는
    불성실함을 알고도 본인에게 통지하거나 해임하지 않으면 책임을 진다(민법 제121조 제2항).
    (2023년 제26회 10번 5번 선지 - 오답)

- year: "민법OX23"
  no: "11-1"
  type: ox
  question: 법인 아닌 사단이 타인 간의 금전채무를 보증하는 행위는 총유물의 관리·처분행위에 해당한다.
  reference: 민법 | 총칙 - 법인 아닌 사단
  correct: false
  explanation: |
    판례는 법인 아닌 사단이 타인 간의 금전채무를 보증하는 행위는 총유물의
    관리·처분행위가 아니라 단순한 채무부담행위로 본다.
    따라서 총유물 처분에 필요한 사원총회 결의가 요구되지 않는다.
    (2023년 제26회 11번 1번 선지 - 정답: 옳지 않은 것)

- year: "민법OX23"
  no: "11-2"
  type: ox
  question: 고유한 의미의 종중의 경우에는 종중원이 종중을 임의로 탈퇴할 수 없다.
  reference: 민법 | 총칙 - 법인 아닌 사단
  correct: true
  explanation: |
    고유한 의미의 종중은 공동선조의 후손으로 자연적으로 구성되는 단체이므로
    구성원이 임의로 탈퇴할 수 없다(판례). 탈퇴 자유가 있는 일반 법인 아닌 사단과 구별된다.
    (2023년 제26회 11번 2번 선지 - 옳은 것)

- year: "민법OX23"
  no: "11-3"
  type: ox
  question: 법인 아닌 사단의 사원이 집합체로서 물건을 소유할 때에는 총유로 한다.
  reference: 민법 | 총칙 - 법인 아닌 사단
  correct: true
  explanation: |
    민법 제275조에 의하면 법인 아닌 사단의 사원이 집합체로서 물건을 소유하는 경우
    총유에 관한 규정을 준용한다.
    (2023년 제26회 11번 3번 선지 - 옳은 것)

- year: "민법OX23"
  no: "11-4"
  type: ox
  question: 법인 아닌 사단의 구성원 개인은 특별한 사정이 없는 한 총유재산의 보존을 위한 소를 단독으로 제기할 수 없다.
  reference: 민법 | 총칙 - 법인 아닌 사단
  correct: true
  explanation: |
    총유재산에 관한 소송은 사단 명의로 제기하거나 구성원 전원이 당사자가 되어야 하며,
    구성원 개인이 단독으로 보존행위로서 소를 제기할 수 없다(판례).
    (2023년 제26회 11번 4번 선지 - 옳은 것)

- year: "민법OX23"
  no: "11-5"
  type: ox
  question: 이사의 대표권 제한에 관한 민법 제60조는 법인 아닌 사단에 유추적용될 수 없다.
  reference: 민법 | 총칙 - 법인 아닌 사단
  correct: true
  explanation: |
    판례는 민법 제60조(이사의 대표권 제한의 대항요건)는 법인에 관한 규정으로
    법인 아닌 사단에는 유추적용되지 않는다고 본다.
    (2023년 제26회 11번 5번 선지 - 옳은 것)

- year: "민법OX23"
  no: "12-1"
  type: ox
  question: 재단법인의 목적 달성은 해산사유가 될 수 없다.
  reference: 민법 | 총칙 - 법인 해산·청산
  correct: false
  explanation: |
    재단법인도 목적의 달성 또는 달성 불능은 해산사유가 된다(민법 제77조).
    사단법인과 마찬가지로 목적 달성이 해산사유에 포함된다.
    (2023년 제26회 12번 1번 선지 - 오답)

- year: "민법OX23"
  no: "12-2"
  type: ox
  question: 청산절차에 관한 규정에 반하는 잔여재산의 처분행위는 특별한 사정이 없는 한 무효이다.
  reference: 민법 | 총칙 - 법인 해산·청산
  correct: true
  explanation: |
    청산절차 규정(민법 제87조 등)은 강행규정이므로, 이에 반하는 잔여재산 처분행위는
    무효이다(판례).
    (2023년 제26회 12번 2번 선지 - 정답)

- year: "민법OX23"
  no: "12-3"
  type: ox
  question: 청산 중인 법인은 변제기에 이르지 않은 채권에 대하여 변제할 수 없다.
  reference: 민법 | 총칙 - 법인 해산·청산
  correct: false
  explanation: |
    청산 중인 법인은 변제기에 이르지 아니한 채권에 대하여도 변제할 수 있다(민법 제89조).
    청산의 신속한 종결을 위해 기한 전 변제가 허용된다.
    (2023년 제26회 12번 3번 선지 - 오답)

- year: "민법OX23"
  no: "12-4"
  type: ox
  question: 재단법인의 해산사유는 정관의 필요적 기재사항이다.
  reference: 민법 | 총칙 - 법인 해산·청산
  correct: false
  explanation: |
    재단법인 정관의 필요적 기재사항은 목적, 명칭, 사무소, 자산, 이사의 임면 방법
    등이며(민법 제43조), 해산사유는 포함되지 않는다.
    (2023년 제26회 12번 4번 선지 - 오답)

- year: "민법OX23"
  no: "12-5"
  type: ox
  question: 법인의 청산사무가 종결되지 않았더라도 청산종결등기가 마쳐지면 법인은 소멸한다.
  reference: 민법 | 총칙 - 법인 해산·청산
  correct: false
  explanation: |
    청산종결등기는 청산의 종결을 공시하는 것으로, 실제 청산사무가 종결되지 않았다면
    법인은 청산 목적의 범위 내에서 여전히 존속한다(판례).
    등기가 아닌 청산사무의 실질적 종결로 법인이 소멸한다.
    (2023년 제26회 12번 5번 선지 - 오답)

- year: "민법OX23"
  no: "14-1"
  type: ox
  question: 형사사건에서 변호사가 성공보수금을 약정한 경우는 사회질서에 반하는 법률행위에 해당한다.
  reference: 민법 | 총칙 - 법률행위 무효
  correct: true
  explanation: |
    판례(대법원 2015다200111 전원합의체)는 형사사건에서 변호사의 성공보수 약정은
    사법제도의 공정성과 국민의 신뢰를 해치므로 사회질서에 반하는 법률행위로 무효라고 본다.
    (2023년 제26회 14번 1번 선지 - 사회질서 위반 O)

- year: "민법OX23"
  no: "14-2"
  type: ox
  question: 변호사 아닌 자가 승소를 조건으로 소송의뢰인으로부터 소송물 일부를 양도받기로 약정한 경우는 사회질서에 반하는 법률행위에 해당한다.
  reference: 민법 | 총칙 - 법률행위 무효
  correct: true
  explanation: |
    변호사 아닌 자가 소송을 통해 이익을 취하는 약정은 사법 질서를 해치는 행위로
    사회질서에 반하는 법률행위에 해당한다(판례).
    (2023년 제26회 14번 2번 선지 - 사회질서 위반 O)

- year: "민법OX23"
  no: "14-3"
  type: ox
  question: 처음부터 오로지 보험사고를 가장하여 보험금을 취득할 목적으로 생명보험계약을 체결한 경우는 사회질서에 반하는 법률행위에 해당한다.
  reference: 민법 | 총칙 - 법률행위 무효
  correct: true
  explanation: |
    보험사기를 목적으로 체결한 보험계약은 사회질서에 반하여 무효이다(판례).
    선량한 풍속 기타 사회질서에 위반한 사항을 내용으로 하는 법률행위는 무효이다(민법 제103조).
    (2023년 제26회 14번 3번 선지 - 사회질서 위반 O)

- year: "민법OX23"
  no: "14-4"
  type: ox
  question: 증인이 사실을 증언하는 조건으로 소송 일방 당사자로부터 통상적으로 용인될 수 있는 수준을 넘어서는 대가를 지급받기로 약정한 경우는 사회질서에 반하는 법률행위에 해당한다.
  reference: 민법 | 총칙 - 법률행위 무효
  correct: true
  explanation: |
    증인이 증언의 대가로 과도한 금원을 받는 약정은 사법 절차의 공정성을 해치므로
    사회질서에 반하는 법률행위에 해당한다(판례).
    (2023년 제26회 14번 4번 선지 - 사회질서 위반 O)

- year: "민법OX23"
  no: "14-5"
  type: ox
  question: 양도소득세 일부를 회피할 목적으로 계약서에 실제 거래 가액보다 낮은 금액을 기재하여 매매계약을 체결한 경우는 사회질서에 반하는 법률행위에 해당한다.
  reference: 민법 | 총칙 - 법률행위 무효
  correct: false
  explanation: |
    판례는 양도소득세 일부를 회피할 목적의 이중계약서 작성이 조세 포탈에 해당하더라도
    그것만으로 사회질서에 반하는 법률행위로서 매매계약이 무효가 되지는 않는다고 본다.
    (2023년 제26회 14번 5번 선지 - 정답: 사회질서 위반 X)

- year: "민법OX23"
  no: "15-1"
  type: ox
  question: 무상계약에는 불공정한 법률행위에 관한 민법 제104조가 적용되지 않는다.
  reference: 민법 | 총칙 - 법률행위 무효
  correct: true
  explanation: |
    민법 제104조의 불공정한 법률행위는 급부와 반대급부 사이의 불균형을 전제로 하므로,
    반대급부가 없는 무상계약에는 적용되지 않는다(판례).
    (2023년 제26회 15번 1번 선지 - 옳은 것)

- year: "민법OX23"
  no: "15-2"
  type: ox
  question: 대가관계를 상정할 수 있는 한 단독행위의 경우에도 민법 제104조가 적용될 수 있다.
  reference: 민법 | 총칙 - 법률행위 무효
  correct: true
  explanation: |
    민법 제104조는 계약뿐 아니라 대가관계가 있는 단독행위에도 적용될 수 있다(판례).
    급부와 반대급부의 불균형이 존재하는 법률행위라면 그 형식에 제한이 없다.
    (2023년 제26회 15번 2번 선지 - 옳은 것)

- year: "민법OX23"
  no: "15-3"
  type: ox
  question: 경매절차에서 경매부동산의 매각대금이 시가에 비해 현저히 저렴한 경우에는 민법 제104조가 적용될 수 있다.
  reference: 민법 | 총칙 - 법률행위 무효
  correct: false
  explanation: |
    경매는 법원의 강제집행 절차로서 당사자의 자유로운 의사에 의한 거래가 아니므로,
    민법 제104조의 불공정한 법률행위 규정이 적용되지 않는다(판례).
    (2023년 제26회 15번 3번 선지 - 정답: 옳지 않은 것)

- year: "민법OX23"
  no: "15-4"
  type: ox
  question: 불공정한 법률행위에서 궁박, 경솔, 무경험은 법률행위 당시를 기준으로 판단하여야 한다.
  reference: 민법 | 총칙 - 법률행위 무효
  correct: true
  explanation: |
    민법 제104조의 요건인 궁박·경솔·무경험은 법률행위가 이루어진 시점을 기준으로 판단한다.
    사후에 상황이 변화하더라도 계약 당시를 기준으로 한다.
    (2023년 제26회 15번 4번 선지 - 옳은 것)

- year: "민법OX23"
  no: "15-5"
  type: ox
  question: 불공정한 법률행위는 추인에 의해서도 유효로 될 수 없다.
  reference: 민법 | 총칙 - 법률행위 무효
  correct: true
  explanation: |
    민법 제104조에 의한 무효는 절대적 무효로서, 취소할 수 있는 법률행위와 달리
    추인에 의해서도 유효로 할 수 없다(판례).
    (2023년 제26회 15번 5번 선지 - 옳은 것)

- year: "민법OX23"
  no: "16-1"
  type: ox
  question: 채권의 가장양수인으로부터 추심을 위하여 채권을 양수한 자는 통정허위표시에 기초한 새로운 법률상 이해관계를 맺은 제3자에 해당한다.
  reference: 민법 | 총칙 - 통정허위표시
  correct: false
  explanation: |
    판례는 채권의 가장양수인으로부터 추심을 위해 채권을 양수한 자는 독립적인
    새로운 이해관계를 맺은 것이 아니므로 민법 제108조 제2항의 제3자에 해당하지 않는다고 본다.
    (2023년 제26회 16번 1번 선지 - 정답: 제3자 X)

- year: "민법OX23"
  no: "16-2"
  type: ox
  question: 가장의 근저당설정계약이 유효하다고 믿고 그 피담보채권을 가압류한 자는 통정허위표시의 제3자에 해당한다.
  reference: 민법 | 총칙 - 통정허위표시
  correct: true
  explanation: |
    허위표시를 기초로 새로운 법률상 이해관계를 맺은 자는 제3자에 해당하고(민법 제108조 제2항),
    피담보채권을 가압류한 자는 독립적인 이해관계를 새로 형성한 제3자이다(판례).
    (2023년 제26회 16번 2번 선지 - 제3자 O)

- year: "민법OX23"
  no: "16-3"
  type: ox
  question: 허위표시인 전세권설정계약에 기하여 등기까지 마친 전세권에 관하여 저당권을 취득한 자는 통정허위표시의 제3자에 해당한다.
  reference: 민법 | 총칙 - 통정허위표시
  correct: true
  explanation: |
    허위의 전세권을 기초로 저당권을 취득한 자는 법률상 이해관계를 새로 형성한 자이므로
    민법 제108조 제2항의 제3자에 해당한다(판례).
    (2023년 제26회 16번 3번 선지 - 제3자 O)

- year: "민법OX23"
  no: "16-4"
  type: ox
  question: 가장매매의 매수인으로부터 매매예약에 기하여 소유권이전청구권 보전을 위한 가등기권을 취득한 자는 통정허위표시의 제3자에 해당한다.
  reference: 민법 | 총칙 - 통정허위표시
  correct: true
  explanation: |
    가장매수인으로부터 가등기를 취득한 자는 새로운 법률상 이해관계를 맺은 제3자에 해당한다(판례).
    (2023년 제26회 16번 4번 선지 - 제3자 O)

- year: "민법OX23"
  no: "16-5"
  type: ox
  question: 임대차보증금 반환채권을 가장 양수한 자의 채권자가 그 채권에 대하여 압류 및 추심명령을 받은 경우, 그 채권자는 통정허위표시의 제3자에 해당한다.
  reference: 민법 | 총칙 - 통정허위표시
  correct: true
  explanation: |
    가장양수인의 채권자가 그 채권에 대해 압류 및 추심명령을 받으면 독립적인 이해관계가
    발생하므로, 민법 제108조 제2항의 제3자에 해당한다(판례).
    (2023년 제26회 16번 5번 선지 - 제3자 O)

- year: "민법OX23"
  no: "17-1"
  type: ox
  question: 매도인이 매매계약을 적법하게 해제한 경우, 매수인은 착오를 이유로 그 계약을 취소할 수 없다.
  reference: 민법 | 총칙 - 의사표시·착오
  correct: false
  explanation: |
    계약이 해제되더라도 취소권은 별도로 존재하므로, 매도인이 계약을 해제한 후에도
    매수인은 착오를 이유로 취소권을 행사할 수 있다(판례).
    (2023년 제26회 17번 1번 선지 - 정답: 옳지 않은 것)

- year: "민법OX23"
  no: "17-2"
  type: ox
  question: 착오로 인하여 표의자가 경제적인 불이익을 입은 것이 아니라면 이를 법률행위 내용의 중요부분의 착오라고 할 수 없다.
  reference: 민법 | 총칙 - 의사표시·착오
  correct: true
  explanation: |
    중요부분의 착오는 표의자가 그로 인해 경제적 불이익을 입은 경우에 인정된다(판례).
    단순한 주관적 불만족이 아닌, 객관적·경제적 불이익이 있어야 중요부분 착오로 볼 수 있다.
    (2023년 제26회 17번 2번 선지 - 옳은 것)

- year: "민법OX23"
  no: "17-3"
  type: ox
  question: 상대방이 표의자의 착오를 알면서 이를 이용한 경우, 표의자는 자신에게 중대한 과실이 있더라도 그 의사표시를 취소할 수 있다.
  reference: 민법 | 총칙 - 의사표시·착오
  correct: true
  explanation: |
    상대방이 표의자의 착오를 알면서 이용한 경우에는 표의자의 중대한 과실이 있더라도
    취소권이 배제되지 않는다(민법 제109조 단서 반대해석, 판례).
    (2023년 제26회 17번 3번 선지 - 옳은 것)

- year: "민법OX23"
  no: "17-4"
  type: ox
  question: 출연재산이 재단법인의 기본재산인지 여부는 착오에 의한 출연행위의 취소에 영향을 주지 않는다.
  reference: 민법 | 총칙 - 의사표시·착오
  correct: true
  explanation: |
    착오에 의한 취소 요건을 갖추면 출연재산의 성격(기본재산 여부)과 무관하게
    취소할 수 있다(판례). 재단법인의 기본재산이라도 취소의 장애가 되지 않는다.
    (2023년 제26회 17번 4번 선지 - 옳은 것)

- year: "민법OX23"
  no: "17-5"
  type: ox
  question: 표의자에게 중대한 과실이 있는지 여부에 관한 증명책임은 그 의사표시를 취소하지 않으려는 상대방에게 있다.
  reference: 민법 | 총칙 - 의사표시·착오
  correct: true
  explanation: |
    착오에 의한 취소의 요건 중 '중대한 과실 없음'은 취소를 저지하려는 상대방이
    표의자의 중대한 과실을 증명하여야 한다(판례).
    (2023년 제26회 17번 5번 선지 - 옳은 것)

- year: "민법OX23"
  no: "18-1"
  type: ox
  question: 매매계약의 일방 당사자가 목적물의 시가를 묵비하여 상대방에게 고지하지 않은 것은 특별한 사정이 없는 한 기망행위에 해당하지 않는다.
  reference: 민법 | 총칙 - 의사표시·사기·강박
  correct: true
  explanation: |
    시가에 관한 정보를 고지하지 않은 것은 원칙적으로 기망행위가 아니다(판례).
    다만 신의칙상 고지의무가 있는 특별한 사정이 있는 경우에는 예외가 인정된다.
    (2023년 제26회 18번 1번 선지 - 옳은 것)

- year: "민법OX23"
  no: "18-2"
  type: ox
  question: 상대방의 피용자는 제3자에 의한 사기에 관한 민법 제110조 제2항에서 정한 제3자에 해당하지 않는다.
  reference: 민법 | 총칙 - 의사표시·사기·강박
  correct: false
  explanation: |
    판례는 상대방의 피용자도 상대방과 동일시할 수 없는 독립적인 지위를 가질 경우
    민법 제110조 제2항의 '제3자'에 해당할 수 있다고 본다.
    (2023년 제26회 18번 2번 선지 - 정답: 옳지 않은 것)

- year: "민법OX23"
  no: "18-3"
  type: ox
  question: 제3자의 사기로 체결한 계약에서 그 사기행위 자체가 불법행위를 구성하는 경우, 피해자가 제3자에게 불법행위 손해배상을 청구하기 위하여 그 계약을 취소할 필요는 없다.
  reference: 민법 | 총칙 - 의사표시·사기·강박
  correct: true
  explanation: |
    불법행위에 의한 손해배상청구는 계약의 취소와 별개의 권리이므로,
    계약을 취소하지 않고도 제3자에게 불법행위 책임을 물을 수 있다(판례).
    (2023년 제26회 18번 3번 선지 - 옳은 것)

- year: "민법OX23"
  no: "18-4"
  type: ox
  question: 타인의 기망행위에 의해 동기의 착오가 발생한 경우에는 사기와 착오의 경합이 인정될 수 있다.
  reference: 민법 | 총칙 - 의사표시·사기·강박
  correct: true
  explanation: |
    타인의 기망으로 동기에 착오가 생긴 경우 사기에 의한 취소(민법 제110조)와
    착오에 의한 취소(민법 제109조)가 경합하여 성립할 수 있다(판례).
    (2023년 제26회 18번 4번 선지 - 옳은 것)

- year: "민법OX23"
  no: "18-5"
  type: ox
  question: 강박에 의한 의사표시가 취소된 동시에 불법행위의 성립요건을 갖춘 경우, 취소로 인한 부당이득반환청구권과 불법행위로 인한 손해배상청구권은 경합하여 병존한다.
  reference: 민법 | 총칙 - 의사표시·사기·강박
  correct: true
  explanation: |
    취소에 따른 부당이득반환청구권과 불법행위에 기한 손해배상청구권은 별개의 권리로서
    경합하여 병존하므로 피해자는 선택적으로 행사할 수 있다(판례).
    (2023년 제26회 18번 5번 선지 - 옳은 것)

- year: "민법OX23"
  no: "19-1"
  type: ox
  question: 격지자 간의 계약은 승낙의 통지가 도달한 때 성립한다.
  reference: 민법 | 총칙 - 의사표시·효력발생
  correct: false
  explanation: |
    격지자 간의 계약은 승낙의 통지를 발송한 때 성립한다(발신주의, 민법 제531조).
    도달주의가 아닌 발신주의가 적용된다는 점에 주의해야 한다.
    (2023년 제26회 19번 1번 선지 - 오답)

- year: "민법OX23"
  no: "19-2"
  type: ox
  question: 사원총회의 소집은 특별한 사정이 없는 한 1주간 전에 그 통지가 도달하여야 한다.
  reference: 민법 | 총칙 - 의사표시·효력발생
  correct: false
  explanation: |
    민법 제71조는 사원총회 소집 통지를 1주간 전에 '발송'하면 된다고 규정한다.
    도달이 아닌 발신이 기준이므로, "도달하여야 한다"는 표현은 틀렸다.
    (2023년 제26회 19번 2번 선지 - 오답)

- year: "민법OX23"
  no: "19-3"
  type: ox
  question: 표의자가 의사표시를 발신한 후 사망하더라도 그 의사표시의 효력에는 영향을 미치지 아니한다.
  reference: 민법 | 총칙 - 의사표시·효력발생
  correct: true
  explanation: |
    의사표시의 효력은 도달 시에 발생하며, 발신 후 표의자가 사망하거나 행위능력을
    상실하더라도 의사표시의 효력에는 영향이 없다(민법 제111조 제2항).
    (2023년 제26회 19번 3번 선지 - 정답)

- year: "민법OX23"
  no: "19-4"
  type: ox
  question: 의사표시를 보통우편으로 발송한 경우, 그 우편이 반송되지 않는 한 의사표시는 도달된 것으로 추정된다.
  reference: 민법 | 총칙 - 의사표시·효력발생
  correct: false
  explanation: |
    판례는 보통우편으로 발송한 경우 반송되지 않았다는 사실만으로 도달이 추정되지 않는다고 본다.
    내용증명우편 등 특수우편의 경우에는 도달 추정이 인정될 수 있다.
    (2023년 제26회 19번 4번 선지 - 오답)

- year: "민법OX23"
  no: "19-5"
  type: ox
  question: 의사표시가 상대방에게 도달한 후에도 상대방이 이를 알기 전이라면 특별한 사정이 없는 한 그 의사표시를 철회할 수 있다.
  reference: 민법 | 총칙 - 의사표시·효력발생
  correct: false
  explanation: |
    의사표시는 상대방에게 도달한 때 효력이 발생하므로(민법 제111조), 도달 후에는
    상대방이 내용을 알았는지 여부와 무관하게 원칙적으로 철회할 수 없다.
    (2023년 제26회 19번 5번 선지 - 오답)

- year: "민법OX23"
  no: "20-1"
  type: ox
  question: 사회통념상 대리권을 추단할 수 있는 직함이나 명칭 등의 사용을 승낙한 경우라도 특별한 사정이 없는 한 대리권 수여의 표시가 있는 것으로 볼 수는 없다.
  reference: 민법 | 총칙 - 대리·표현대리
  correct: false
  explanation: |
    판례는 대리권을 추단할 수 있는 명칭 사용을 승낙한 경우 대리권 수여의 표시로 볼 수 있다고 한다.
    이는 민법 제125조(대리권 수여 표시에 의한 표현대리)의 적용 근거가 된다.
    (2023년 제26회 20번 1번 선지 - 오답)

- year: "민법OX23"
  no: "20-2"
  type: ox
  question: 복대리인의 권한은 권한을 넘은 표현대리의 기본대리권이 될 수 없다.
  reference: 민법 | 총칙 - 대리·표현대리
  correct: false
  explanation: |
    복대리인의 권한도 민법 제126조의 권한을 넘은 표현대리에서 기본대리권이 될 수 있다(판례).
    기본대리권의 범위에 대한 제한은 없으므로 복대리인의 권한도 포함된다.
    (2023년 제26회 20번 2번 선지 - 오답)

- year: "민법OX23"
  no: "20-3"
  type: ox
  question: 대리행위가 강행법규에 반하여 무효인 경우에도 표현대리가 성립할 수 있다.
  reference: 민법 | 총칙 - 대리·표현대리
  correct: false
  explanation: |
    표현대리가 성립하려면 대리행위 자체가 유효하여야 한다. 강행법규 위반으로 무효인
    법률행위에는 표현대리가 성립할 수 없다(판례).
    (2023년 제26회 20번 3번 선지 - 오답)

- year: "민법OX23"
  no: "20-4"
  type: ox
  question: 유권대리에 관한 주장에는 표현대리의 주장이 포함되어 있다고 볼 수 있다.
  reference: 민법 | 총칙 - 대리·표현대리
  correct: false
  explanation: |
    유권대리 주장과 표현대리 주장은 별개이므로, 유권대리를 주장하는 것이 표현대리
    주장을 포함하지 않는다(판례). 표현대리는 별도로 주장·증명하여야 한다.
    (2023년 제26회 20번 4번 선지 - 오답)

- year: "민법OX23"
  no: "20-5"
  type: ox
  question: 표현대리가 성립하는 경우에는 상대방에게 과실이 있더라도 과실상계의 법리를 유추적용하여 본인의 책임을 경감할 수 없다.
  reference: 민법 | 총칙 - 대리·표현대리
  correct: true
  explanation: |
    표현대리는 상대방 보호를 위한 제도이므로, 상대방에게 과실이 있더라도
    과실상계를 유추적용하여 본인의 책임을 감경할 수 없다(판례).
    (2023년 제26회 20번 5번 선지 - 정답)

- year: "민법OX23"
  no: "21-1"
  type: ox
  question: 甲의 무권대리인 乙이 丙과 매매계약을 체결한 경우(표현대리 미성립), 매매계약은 甲이 추인하지 않는 한 甲에 대하여 효력이 없다.
  reference: 민법 | 총칙 - 대리·무권대리
  correct: true
  explanation: |
    무권대리행위는 본인(甲)이 추인하지 않는 한 본인에게 효력이 없다(민법 제130조).
    추인이 있으면 계약 시로 소급하여 효력이 발생한다.
    (2023년 제26회 21번 1번 선지 - 옳은 것)

- year: "민법OX23"
  no: "21-2"
  type: ox
  question: 甲의 무권대리인 乙이 丙과 매매계약을 체결한 경우, 甲이 乙에게 추인의 의사표시를 하였으나 丙이 그 사실을 알지 못한 경우 丙은 매매계약을 철회할 수 있다.
  reference: 민법 | 총칙 - 대리·무권대리
  correct: true
  explanation: |
    추인은 상대방(丙)에게 하지 않으면 상대방에게 대항할 수 없다(민법 제132조).
    따라서 丙이 추인 사실을 알지 못한 경우 丙은 여전히 계약을 철회할 수 있다.
    (2023년 제26회 21번 2번 선지 - 옳은 것)

- year: "민법OX23"
  no: "21-3"
  type: ox
  question: 甲을 단독 상속한 무권대리인 乙이 丙에게 추인거절권을 행사하는 것은 신의칙에 반하여 허용될 수 없다.
  reference: 민법 | 총칙 - 대리·무권대리
  correct: true
  explanation: |
    무권대리인이 본인을 상속한 경우, 자신의 무권대리행위에 대해 추인을 거절하는 것은
    신의칙에 반하므로 허용되지 않는다(판례).
    (2023년 제26회 21번 3번 선지 - 옳은 것)

- year: "민법OX23"
  no: "21-4"
  type: ox
  question: 甲의 무권대리인 乙의 무권대리행위가 제3자의 위법행위로 야기된 경우, 乙은 과실이 없으므로 丙에게 무권대리행위로 인한 책임을 지지 않는다.
  reference: 민법 | 총칙 - 대리·무권대리
  correct: false
  explanation: |
    민법 제135조의 무권대리인의 상대방에 대한 책임은 무과실책임이다(판례).
    乙의 무권대리행위가 제3자의 위법행위로 야기되었더라도 乙은 丙에게 책임을 진다.
    (2023년 제26회 21번 4번 선지 - 정답: 옳지 않은 것)

- year: "민법OX23"
  no: "21-5"
  type: ox
  question: 丙이 무권대리인 乙에게 가지는 계약의 이행 또는 손해배상청구권의 소멸시효는 丙이 이를 선택할 수 있는 때부터 진행한다.
  reference: 민법 | 총칙 - 대리·무권대리
  correct: true
  explanation: |
    소멸시효는 권리를 행사할 수 있는 때부터 진행한다(민법 제166조).
    丙이 이행 또는 손해배상 중 선택할 수 있는 시점부터 소멸시효가 기산된다(판례).
    (2023년 제26회 21번 5번 선지 - 옳은 것)

- year: "민법OX23"
  no: "22-1"
  type: ox
  question: 취소할 수 있는 법률행위를 취소한 경우, 무효행위 추인의 요건을 갖추면 이를 다시 추인할 수 있다.
  reference: 민법 | 총칙 - 무효와 취소
  correct: true
  explanation: |
    취소된 법률행위는 무효가 되므로(민법 제141조), 이후 무효행위의 추인 요건을 갖추면
    추인하여 유효로 만들 수 있다(민법 제139조 유추, 판례).
    (2023년 제26회 22번 1번 선지 - 옳은 것)

- year: "민법OX23"
  no: "22-2"
  type: ox
  question: 토지거래허가구역 내 토지에 대한 매매계약이 처음부터 허가를 배제하는 내용의 계약일 경우, 그 계약은 확정적 무효이다.
  reference: 민법 | 총칙 - 무효와 취소
  correct: true
  explanation: |
    토지거래허가를 처음부터 배제하기로 한 계약은 허가를 받을 여지가 없으므로
    확정적 무효이다(판례). 단순히 허가 전 계약은 유동적 무효이나, 허가 배제 약정은 확정적 무효.
    (2023년 제26회 22번 2번 선지 - 옳은 것)

- year: "민법OX23"
  no: "22-3"
  type: ox
  question: 집합채권의 양도가 양도금지특약을 위반하여 무효인 경우, 채무자는 일부 개별 채권을 특정하여 추인할 수 없다.
  reference: 민법 | 총칙 - 무효와 취소
  correct: false
  explanation: |
    판례는 집합채권 양도가 무효인 경우에도 채무자는 일부 개별 채권을 특정하여
    추인할 수 있다고 본다. 추인은 무효행위의 전부뿐 아니라 일부에 대해서도 가능하다.
    (2023년 제26회 22번 3번 선지 - 정답: 옳지 않은 것)

- year: "민법OX23"
  no: "22-4"
  type: ox
  question: 무권리자의 처분행위에 대한 권리자의 추인의 의사표시는 무권리자나 그 상대방 어느 쪽에 하여도 무방하다.
  reference: 민법 | 총칙 - 무효와 취소
  correct: true
  explanation: |
    추인의 의사표시는 무권리자 또는 그 상대방 어느 쪽에 하여도 효력이 있다(판례).
    (2023년 제26회 22번 4번 선지 - 옳은 것)

- year: "민법OX23"
  no: "22-5"
  type: ox
  question: 취소할 수 있는 법률행위의 추인은 추인권자가 그 행위가 취소할 수 있는 것임을 알고 하여야 한다.
  reference: 민법 | 총칙 - 무효와 취소
  correct: true
  explanation: |
    취소할 수 있는 법률행위의 추인은 취소 원인이 종료된 후에 취소할 수 있음을 알고
    하여야 효력이 있다(민법 제143조).
    (2023년 제26회 22번 5번 선지 - 옳은 것)

- year: "민법OX23"
  no: "23-1"
  type: ox
  question: 조건은 의사표시의 일반원칙에 따라 조건의사와 그 표시가 필요하다.
  reference: 민법 | 총칙 - 조건·기한
  correct: true
  explanation: |
    조건은 법률행위의 부관으로서, 의사표시의 일반원칙에 따라 조건을 붙이려는 의사와
    그 표시가 모두 필요하다(판례).
    (2023년 제26회 23번 1번 선지 - 옳은 것)

- year: "민법OX23"
  no: "23-2"
  type: ox
  question: 법률행위가 정지조건부 법률행위에 해당한다는 사실은 그 법률효과의 발생을 다루려는 자에게 증명책임이 있다.
  reference: 민법 | 총칙 - 조건·기한
  correct: true
  explanation: |
    정지조건의 존재를 주장하여 법률효과의 발생을 다투는 자(통상 조건의 미성취를 주장하는 자)가
    조건의 존재를 증명해야 한다(판례).
    (2023년 제26회 23번 2번 선지 - 옳은 것)

- year: "민법OX23"
  no: "23-3"
  type: ox
  question: 당사자 사이에 기한이익 상실의 특약이 있는 경우, 특별한 사정이 없는 한 이는 형성권적 기한이익 상실의 특약으로 추정된다.
  reference: 민법 | 총칙 - 조건·기한
  correct: true
  explanation: |
    기한이익 상실 특약은 당연 상실 특약(정지조건부)과 형성권적 상실 특약(해제조건부)으로
    나뉘는데, 특별한 사정이 없으면 형성권적 상실 특약으로 추정한다(판례).
    (2023년 제26회 23번 3번 선지 - 옳은 것)

- year: "민법OX23"
  no: "23-4"
  type: ox
  question: 보증채무에서 주채무자의 기한이익의 포기는 보증인에게 효력이 미치지 아니한다.
  reference: 민법 | 총칙 - 조건·기한
  correct: true
  explanation: |
    기한이익 포기는 이를 포기하는 자에게만 효력이 있고 보증인에게는 미치지 않는다.
    주채무자가 기한이익을 포기하여 기한이 도래하더라도 보증인은 그 기한의 이익을 주장할 수 있다.
    (2023년 제26회 23번 4번 선지 - 옳은 것)

- year: "민법OX23"
  no: "23-5"
  type: ox
  question: 조건의 성취로 불이익을 받을 당사자가 신의칙에 반하여 조건의 성취를 방해한 경우, 그 행위가 있었던 시점에 조건은 성취된 것으로 의제된다.
  reference: 민법 | 총칙 - 조건·기한
  correct: false
  explanation: |
    조건 성취를 방해한 경우 상대방은 조건이 성취된 것으로 주장할 수 있으나(민법 제150조),
    성취 의제 시점은 방해행위가 없었더라면 성취되었을 때이지, 방해행위 당시가 아니다(판례).
    (2023년 제26회 23번 5번 선지 - 정답: 옳지 않은 것)

- year: "민법OX23"
  no: "24-ㄱ"
  type: ox
  question: 소유권에 기한 물권적 청구권은 소멸시효에 걸리지 않는다.
  reference: 민법 | 총칙 - 소멸시효
  correct: true
  explanation: |
    소유권은 소멸시효에 걸리지 않으며(민법 제162조), 이에 기초한 물권적 청구권도
    소유권이 존속하는 한 독립하여 소멸시효에 걸리지 않는다(판례).
    (2023년 제26회 24번 ㄱ - 옳은 것 O)

- year: "민법OX23"
  no: "24-ㄴ"
  type: ox
  question: 하자담보책임에 기한 토지 매수인의 손해배상청구권은 제척기간에 걸리므로 소멸시효의 적용이 배제된다.
  reference: 민법 | 총칙 - 소멸시효
  correct: false
  explanation: |
    판례는 하자담보책임에 기한 손해배상청구권에 대해 제척기간(민법 제582조)과 별도로
    소멸시효가 함께 적용된다고 본다. 제척기간이 있어도 소멸시효 적용이 배제되지 않는다.
    (2023년 제26회 24번 ㄴ - 옳은 것 X)

- year: "민법OX23"
  no: "24-ㄷ"
  type: ox
  question: 사실상 권리의 존재나 권리행사 가능성을 알지 못하였다는 사유는 특별한 사정이 없는 한 소멸시효의 진행을 방해하지 않는다.
  reference: 민법 | 총칙 - 소멸시효
  correct: true
  explanation: |
    소멸시효는 권리를 행사할 수 있는 때부터 진행하며(민법 제166조),
    권리자가 주관적으로 권리의 존재나 행사 가능성을 모르더라도 시효 진행에 영향이 없다(판례).
    (2023년 제26회 24번 ㄷ - 옳은 것 O)

- year: "민법OX23"
  no: "25-1"
  type: ox
  question: 별도의 공시방법을 갖추면 토지 위에 식재된 입목을 그 토지와 독립하여 거래의 객체로 할 수 있다.
  reference: 민법 | 물권법 - 물권변동
  correct: true
  explanation: |
    수목은 토지의 구성부분이지만, 명인방법 또는 입목법에 의한 등기를 갖추면
    토지와 별도로 독립한 물권의 객체가 될 수 있다(입목에 관한 법률, 판례).
    (2023년 제26회 25번 1번 선지 - 옳은 것)

- year: "민법OX23"
  no: "25-2"
  type: ox
  question: 지역권은 20년간 행사하지 않으면 시효로 소멸한다.
  reference: 민법 | 물권법 - 물권변동
  correct: true
  explanation: |
    지역권은 20년간 행사하지 않으면 소멸시효가 완성된다(민법 제291조, 제162조).
    소유권 외의 재산권은 20년의 소멸시효가 적용된다.
    (2023년 제26회 25번 2번 선지 - 옳은 것)

- year: "민법OX23"
  no: "25-3"
  type: ox
  question: 취득시효에 의한 소유권취득의 효력은 점유를 개시한 때로 소급한다.
  reference: 민법 | 물권법 - 물권변동
  correct: true
  explanation: |
    취득시효 완성에 의한 소유권 취득의 효력은 점유를 개시한 시점으로 소급한다(민법 제247조).
    따라서 그 기간 중 발생한 제한물권 등은 시효취득자에게 대항할 수 없게 된다.
    (2023년 제26회 25번 3번 선지 - 옳은 것)

- year: "민법OX23"
  no: "25-4"
  type: ox
  question: 부동산 공유자가 자기 지분을 포기한 경우, 그 지분은 이전등기 없이도 다른 공유자에게 각 지분의 비율로 귀속된다.
  reference: 민법 | 물권법 - 물권변동
  correct: false
  explanation: |
    공유지분의 포기는 부동산 물권변동이므로 등기하여야 효력이 생긴다(민법 제186조, 판례).
    지분 포기만으로는 당연히 다른 공유자에게 귀속되지 않고, 이전등기가 필요하다.
    (2023년 제26회 25번 4번 선지 - 정답: 옳지 않은 것)

- year: "민법OX23"
  no: "25-5"
  type: ox
  question: 공유물분할의 조정절차에서 협의에 의하여 조정조서가 작성되더라도 그 즉시 공유관계가 소멸하지는 않는다.
  reference: 민법 | 물권법 - 물권변동
  correct: true
  explanation: |
    조정조서 작성만으로는 물권변동이 발생하지 않으며, 실제로 분할등기 등을 마쳐야
    공유관계가 소멸한다(판례).
    (2023년 제26회 25번 5번 선지 - 옳은 것)

- year: "민법OX23"
  no: "26-1"
  type: ox
  question: 등기는 물권의 효력발생요건이자 효력존속요건에 해당한다.
  reference: 민법 | 물권법 - 등기
  correct: false
  explanation: |
    등기는 물권 변동의 효력발생요건이지만, 효력존속요건은 아니다.
    등기가 말소되더라도 물권 자체가 당연히 소멸하지는 않는다(판례).
    (2023년 제26회 26번 1번 선지 - 오답)

- year: "민법OX23"
  no: "26-2"
  type: ox
  question: 동일인 명의로 소유권보존등기가 중복으로 된 경우에는 특별한 사정이 없는 한 후행 등기가 무효이다.
  reference: 민법 | 물권법 - 등기
  correct: true
  explanation: |
    동일 부동산에 동일인 명의로 보존등기가 중복된 경우, 선행 등기가 유효하고
    후행 등기는 무효이다(판례).
    (2023년 제26회 26번 2번 선지 - 정답)

- year: "민법OX23"
  no: "26-3"
  type: ox
  question: 매도인이 매수인에게 소유권이전등기를 마친 후 합의해제에 따른 매도인의 등기말소청구권의 법적 성질은 채권적 청구권이다.
  reference: 민법 | 물권법 - 등기
  correct: false
  explanation: |
    합의해제 후 매도인의 등기말소청구권은 소유권에 기한 물권적 청구권이다(판례).
    합의해제로 소유권이 복귀하므로 물권적 청구권의 성질을 가진다.
    (2023년 제26회 26번 3번 선지 - 오답)

- year: "민법OX23"
  no: "26-4"
  type: ox
  question: 소유자의 대리인으로부터 토지를 적법하게 매수하였더라도 소유권이전등기가 위조된 서류에 의하여 마쳐졌다면 그 등기는 무효이다.
  reference: 민법 | 물권법 - 등기
  correct: false
  explanation: |
    실체적 권리관계에 부합하는 등기는 비록 절차가 위법하더라도 유효하다(판례).
    적법하게 매수하여 이전등기를 받을 권리가 있는 자의 등기는 무효가 아니다.
    (2023년 제26회 26번 4번 선지 - 오답)

- year: "민법OX23"
  no: "26-5"
  type: ox
  question: 무효등기의 유용에 관한 합의는 반드시 명시적으로 이루어져야 한다.
  reference: 민법 | 물권법 - 등기
  correct: false
  explanation: |
    무효등기의 유용에 관한 합의는 명시적뿐 아니라 묵시적으로도 이루어질 수 있다(판례).
    (2023년 제26회 26번 5번 선지 - 오답)

- year: "민법OX23"
  no: "27-1"
  type: ox
  question: 건물에 대하여 유치권을 행사하는 자는 건물의 부지를 점유하는 자에 해당하지 않는다.
  reference: 민법 | 물권법 - 점유
  correct: true
  explanation: |
    건물에 대한 유치권을 행사하는 자는 건물을 점유할 뿐이며, 그 건물의 부지(토지)에 대한
    점유자로는 볼 수 없다(판례).
    (2023년 제26회 27번 1번 선지 - 옳은 것)

- year: "민법OX23"
  no: "27-2"
  type: ox
  question: 미등기건물을 양수하여 사실상의 처분권을 가진 자는 토지소유자에 대하여 건물부지의 점유·사용에 따른 부당이득반환의무를 진다.
  reference: 민법 | 물권법 - 점유
  correct: true
  explanation: |
    미등기건물의 사실상 처분권자는 건물을 통해 부지를 점유·사용하므로,
    토지소유자에게 부당이득반환의무를 진다(판례).
    (2023년 제26회 27번 2번 선지 - 옳은 것)

- year: "민법OX23"
  no: "27-3"
  type: ox
  question: 간접점유가 인정되기 위해서는 직접점유자와 간접점유자 사이에 점유매개관계가 존재하여야 한다.
  reference: 민법 | 물권법 - 점유
  correct: true
  explanation: |
    간접점유는 임대차, 사용대차, 기타 법률관계에 의한 점유매개관계를 전제로 한다(민법 제194조).
    점유매개관계 없이는 간접점유가 인정되지 않는다.
    (2023년 제26회 27번 3번 선지 - 옳은 것)

- year: "민법OX23"
  no: "27-4"
  type: ox
  question: 계약명의신탁약정에 따라 명의수탁자 명의로 등기된 부동산을 명의신탁자가 점유하는 경우, 특별한 사정이 없는 한 명의신탁자의 점유는 타주점유에 해당한다.
  reference: 민법 | 물권법 - 점유
  correct: true
  explanation: |
    명의신탁자는 수탁자 소유로 등기된 부동산을 자신의 소유라는 의사로 점유하지 않으므로
    타주점유에 해당한다(판례).
    (2023년 제26회 27번 4번 선지 - 옳은 것)

- year: "민법OX23"
  no: "27-5"
  type: ox
  question: 선의의 타주점유자는 자신에게 책임있는 사유로 점유물이 멸실되더라도 현존이익의 범위에서만 손해배상책임을 진다.
  reference: 민법 | 물권법 - 점유
  correct: false
  explanation: |
    현존이익의 범위에서만 배상하면 되는 것은 선의의 자주점유자이다(민법 제202조).
    타주점유자(악의 점유자에 준하는 경우)는 전손해를 배상해야 한다.
    (2023년 제26회 27번 5번 선지 - 정답: 옳지 않은 것)

- year: "민법OX23"
  no: "28-1"
  type: ox
  question: 부동산에 대한 압류 또는 가압류는 취득시효의 중단사유에 해당하지 않는다.
  reference: 민법 | 물권법 - 취득시효
  correct: true
  explanation: |
    취득시효의 중단사유는 점유의 상실이며, 압류·가압류는 점유를 빼앗는 것이 아니므로
    취득시효의 중단사유가 되지 않는다(판례).
    (2023년 제26회 28번 1번 선지 - 옳은 것)

- year: "민법OX23"
  no: "28-2"
  type: ox
  question: 취득시효기간 중 계속해서 등기명의자가 동일한 경우, 점유개시 후 임의의 시점을 시효기간의 기산점으로 삼을 수 있다.
  reference: 민법 | 물권법 - 취득시효
  correct: true
  explanation: |
    등기명의자가 변동 없이 동일한 경우, 시효이익을 주장하는 자는 점유 기간 중
    임의의 시점을 기산점으로 선택하여 20년 시효완성을 주장할 수 있다(판례).
    (2023년 제26회 28번 2번 선지 - 옳은 것)

- year: "민법OX23"
  no: "28-3"
  type: ox
  question: 시효완성자는 시효완성 당시의 진정한 소유자에 대하여 채권적 등기청구권을 가진다.
  reference: 민법 | 물권법 - 취득시효
  correct: true
  explanation: |
    취득시효 완성자의 소유권이전등기청구권은 채권적 청구권이다(판례).
    물권적 청구권이 아닌 채권적 청구권으로서 10년의 소멸시효에 걸린다.
    (2023년 제26회 28번 3번 선지 - 옳은 것)

- year: "민법OX23"
  no: "28-4"
  type: ox
  question: 시효완성 후 그에 따른 소유권이전등기 전에 소유자가 부동산을 처분하면 시효완성자에 대하여 채무불이행책임을 진다.
  reference: 민법 | 물권법 - 취득시효
  correct: false
  explanation: |
    시효완성 후 등기 전에 소유자가 제3자에게 처분한 경우, 소유자는 시효완성자에 대해
    불법행위책임을 질 수 있으나 채무불이행책임을 지지는 않는다(판례).
    채권적 청구권에 기한 채무불이행이 아닌 불법행위의 문제이다.
    (2023년 제26회 28번 4번 선지 - 정답: 옳지 않은 것)

- year: "민법OX23"
  no: "28-5"
  type: ox
  question: 시효완성자가 소유자에게 등기이전을 청구하더라도 특별한 사정이 없는 한 부동산의 점유로 인한 부당이득반환의무를 지지 않는다.
  reference: 민법 | 물권법 - 취득시효
  correct: true
  explanation: |
    취득시효 완성 후에도 등기 전에는 소유권이 이전되지 않았지만, 시효완성자의 점유는
    적법한 권원에 기초한 것이므로 부당이득반환의무를 지지 않는다(판례).
    (2023년 제26회 28번 5번 선지 - 옳은 것)

- year: "민법OX23"
  no: "29-1"
  type: ox
  question: 공유자 1인이 무단으로 공유물을 임대하고 보증금을 수령한 경우, 다른 공유자에게 지분비율에 상응하는 보증금액을 부당이득으로 반환하여야 한다.
  reference: 민법 | 물권법 - 공유
  correct: false
  explanation: |
    임대차보증금은 임차인의 채무이행 보장을 위한 것으로, 보증금 자체를 다른 공유자에게
    부당이득으로 반환할 의무는 없다. 차임 상당액의 부당이득이 문제가 된다(판례).
    (2023년 제26회 29번 1번 선지 - 오답)

- year: "민법OX23"
  no: "29-2"
  type: ox
  question: 공유자들이 공유물의 무단점유자에게 가지는 차임 상당의 부당이득반환채권은 특별한 사정이 없는 한 불가분채권에 해당한다.
  reference: 민법 | 물권법 - 공유
  correct: false
  explanation: |
    공유자들의 부당이득반환채권은 각 공유자의 지분에 따른 가분채권이다(판례).
    불가분채권이 아니므로 각 공유자는 자신의 지분 비율만큼만 청구할 수 있다.
    (2023년 제26회 29번 2번 선지 - 오답)

- year: "민법OX23"
  no: "29-3"
  type: ox
  question: 공유물의 소수지분권자가 협의 없이 공유물 일부를 독점 사용하는 경우, 다른 소수지분권자는 보존행위로서 공유물의 인도를 청구할 수 있다.
  reference: 민법 | 물권법 - 공유
  correct: false
  explanation: |
    소수지분권자의 무단 단독 사용에 대해 다른 소수지분권자는 공유물 인도를
    청구할 수 없다(판례). 공유물 인도청구는 과반수 이상의 지분을 가진 자가 할 수 있다.
    (2023년 제26회 29번 3번 선지 - 오답)

- year: "민법OX23"
  no: "29-4"
  type: ox
  question: 구분소유적 공유관계의 성립을 주장하는 자는 구분소유 약정의 대상이 되는 해당 토지의 위치를 증명하면 족하고, 그 면적까지 증명할 필요는 없다.
  reference: 민법 | 물권법 - 공유
  correct: false
  explanation: |
    구분소유적 공유관계의 성립을 주장하는 자는 특정 부분의 위치와 면적을 모두
    증명하여야 한다(판례).
    (2023년 제26회 29번 4번 선지 - 오답)

- year: "민법OX23"
  no: "29-5"
  type: ox
  question: 공유물분할청구의 소가 제기된 경우, 법원은 청구권자가 요구한 분할방법에 구애받지 않고 공유자의 지분 비율에 따라 합리적으로 분할하면 된다.
  reference: 민법 | 물권법 - 공유
  correct: true
  explanation: |
    법원은 공유물분할청구 소송에서 당사자가 주장하는 방법에 구애받지 않고
    합리적인 분할 방법을 재량으로 결정할 수 있다(판례).
    (2023년 제26회 29번 5번 선지 - 정답)

- year: "민법OX23"
  no: "30-1"
  type: ox
  question: 지상권의 설정계약은 처분행위이므로 처분권한이 없는 자는 지상권 설정계약을 체결할 수 없다.
  reference: 민법 | 물권법 - 지상권
  correct: false
  explanation: |
    지상권 설정계약은 채권계약이므로 처분행위가 아니다. 처분권한이 없는 자도
    지상권 설정계약(채권계약)을 체결할 수 있으나, 실제 지상권 설정등기는 처분권한이 필요하다.
    (2023년 제26회 30번 1번 선지 - 정답: 옳지 않은 것)

- year: "민법OX23"
  no: "30-2"
  type: ox
  question: 분묘기지권을 시효로 취득한 자는 토지소유자가 지료를 청구한 날로부터 지료지급의무가 있다.
  reference: 민법 | 물권법 - 지상권
  correct: true
  explanation: |
    시효취득에 의한 분묘기지권자는 무상으로 토지를 사용하는 것이 원칙이나,
    토지소유자가 지료를 청구하면 그 청구한 날로부터 지료를 지급할 의무가 있다(판례).
    (2023년 제26회 30번 2번 선지 - 옳은 것)

- year: "민법OX23"
  no: "30-3"
  type: ox
  question: 토지와 건물을 함께 매도하였으나 토지에 대해서만 소유권이전등기가 이루어진 경우, 매도인인 건물소유자를 위한 관습법상 법정지상권은 인정되지 않는다.
  reference: 민법 | 물권법 - 지상권
  correct: true
  explanation: |
    매도인이 토지와 건물을 함께 처분하였으나 토지 등기만 이전된 경우,
    매도인 자신이 건물 소유를 위해 법정지상권을 취득한다고 볼 수 없다(판례).
    (2023년 제26회 30번 3번 선지 - 옳은 것)

- year: "민법OX23"
  no: "30-4"
  type: ox
  question: 동일한 소유에 속하는 토지와 건물이 매매로 소유자를 달리하게 된 경우, 건물 소유를 위해 토지에 임대차계약을 체결하였다면 관습법상 법정지상권은 인정되지 않는다.
  reference: 민법 | 물권법 - 지상권
  correct: true
  explanation: |
    당사자가 지상권 대신 임대차 등 다른 법률관계를 선택한 경우, 별도로 법정지상권을
    인정할 필요가 없으므로 관습법상 법정지상권은 성립하지 않는다(판례).
    (2023년 제26회 30번 4번 선지 - 옳은 것)

- year: "민법OX23"
  no: "30-5"
  type: ox
  question: 나대지에 저당권을 설정하면서 담보가치 유지를 위해 무상의 지상권이 설정된 경우, 피담보채권이 시효로 소멸하면 지상권도 소멸한다.
  reference: 민법 | 물권법 - 지상권
  correct: true
  explanation: |
    담보 목적으로 설정된 지상권은 피담보채권의 소멸시효 완성으로 저당권이 소멸하면
    그 지상권도 함께 소멸한다(판례). 부종성에 의해 주된 권리(저당권)와 운명을 같이 한다.
    (2023년 제26회 30번 5번 선지 - 옳은 것)

- year: "민법OX23"
  no: "31-1"
  type: ox
  question: 유치권은 약정담보물권이므로 당사자의 약정으로 그 성립을 배제할 수 있다.
  reference: 민법 | 물권법 - 유치권
  correct: false
  explanation: |
    유치권은 법정담보물권이다(민법 제320조). 법률 요건을 갖추면 당연히 성립하지만,
    사전에 당사자 약정으로 유치권의 성립 자체를 미리 배제하는 것은 가능하다.
    그러나 "약정담보물권"이라는 표현 자체가 틀렸다.
    (2023년 제26회 31번 1번 선지 - 정답: 옳지 않은 것)

- year: "민법OX23"
  no: "31-2"
  type: ox
  question: 유치권의 불가분성은 그 목적물이 분할가능하거나 수개의 물건인 경우에도 적용된다.
  reference: 민법 | 물권법 - 유치권
  correct: true
  explanation: |
    유치권은 채권 전부의 변제를 받을 때까지 목적물 전부에 대해 행사할 수 있는
    불가분성이 있으며(민법 제321조), 목적물이 분할가능하거나 수개이더라도 마찬가지이다.
    (2023년 제26회 31번 2번 선지 - 옳은 것)

- year: "민법OX23"
  no: "31-3"
  type: ox
  question: 유치물의 소유자는 채무자가 아니더라도 상당한 담보를 제공하고 유치권의 소멸을 청구할 수 있다.
  reference: 민법 | 물권법 - 유치권
  correct: true
  explanation: |
    민법 제327조에 의해 채무자뿐 아니라 유치물의 소유자도 상당한 담보를 제공하고
    유치권 소멸을 청구할 수 있다.
    (2023년 제26회 31번 3번 선지 - 옳은 것)

- year: "민법OX23"
  no: "31-4"
  type: ox
  question: 신축건물의 소유권이 수급인에게 인정되는 경우, 그 공사대금의 지급을 담보하기 위한 유치권은 성립하지 않는다.
  reference: 민법 | 물권법 - 유치권
  correct: true
  explanation: |
    유치권은 타인의 물건을 점유하는 경우에 성립한다(민법 제320조).
    수급인이 건물 소유자이면 자신의 물건을 점유하는 것이므로 유치권이 성립할 수 없다(판례).
    (2023년 제26회 31번 4번 선지 - 옳은 것)

- year: "민법OX23"
  no: "31-5"
  type: ox
  question: 부동산 매도인은 매수인의 매매대금 지급을 담보하기 위하여 매매목적물에 대해 유치권을 행사할 수 없다.
  reference: 민법 | 물권법 - 유치권
  correct: true
  explanation: |
    유치권이 성립하려면 채권이 목적물에 관하여 생긴 것이어야 한다(민법 제320조).
    매매대금채권은 목적물 자체에 관하여 생긴 채권이 아니므로 유치권이 인정되지 않는다(판례).
    (2023년 제26회 31번 5번 선지 - 옳은 것)

- year: "민법OX23"
  no: "32-1"
  type: ox
  question: 광업권은 저당권의 객체가 될 수 있다.
  reference: 민법 | 물권법 - 저당권
  correct: true
  explanation: |
    광업권은 광업법에 의해 저당권의 목적이 될 수 있다(광업법 제12조).
    (2023년 제26회 32번 1번 선지 - 저당권 객체 O)

- year: "민법OX23"
  no: "32-2"
  type: ox
  question: 지상권은 저당권의 객체가 될 수 있다.
  reference: 민법 | 물권법 - 저당권
  correct: true
  explanation: |
    지상권은 부동산의 일종으로 취급되어 저당권의 객체가 될 수 있다(민법 제371조).
    (2023년 제26회 32번 2번 선지 - 저당권 객체 O)

- year: "민법OX23"
  no: "32-3"
  type: ox
  question: 지역권은 저당권의 객체가 될 수 있다.
  reference: 민법 | 물권법 - 저당권
  correct: false
  explanation: |
    지역권은 요역지의 편익을 위해 존재하는 권리로서 요역지와 분리하여 양도하거나
    다른 권리의 목적으로 할 수 없으므로(민법 제292조), 저당권의 객체가 될 수 없다.
    (2023년 제26회 32번 3번 선지 - 정답: 저당권 객체 X)

- year: "민법OX23"
  no: "32-4"
  type: ox
  question: 전세권은 저당권의 객체가 될 수 있다.
  reference: 민법 | 물권법 - 저당권
  correct: true
  explanation: |
    전세권은 저당권의 목적이 될 수 있다(민법 제371조).
    전세권에 저당권을 설정하면 전세금반환채권에 대한 담보적 기능을 한다.
    (2023년 제26회 32번 4번 선지 - 저당권 객체 O)

- year: "민법OX23"
  no: "32-5"
  type: ox
  question: 등기된 입목은 저당권의 객체가 될 수 있다.
  reference: 민법 | 물권법 - 저당권
  correct: true
  explanation: |
    입목에 관한 법률에 의해 등기된 입목은 토지와 독립한 부동산으로 취급되며,
    저당권의 목적이 될 수 있다(입목에 관한 법률 제3조).
    (2023년 제26회 32번 5번 선지 - 저당권 객체 O)

- year: "민법OX23"
  no: "33-1"
  type: ox
  question: 근저당권 설정 후 피담보채권 확정 전에 채무자를 추가하는 경우, 특별한 사정이 없는 한 이해관계인의 승낙을 받아야 한다.
  reference: 민법 | 물권법 - 저당권·근저당권
  correct: false
  explanation: |
    피담보채권 확정 전에는 당사자 합의만으로 채무자를 변경·추가할 수 있으며,
    이해관계인의 승낙은 불필요하다(판례).
    (2023년 제26회 33번 1번 선지 - 오답)

- year: "민법OX23"
  no: "33-2"
  type: ox
  question: 저당권으로 담보된 채권에 질권을 설정하였다면 특별한 사정이 없는 한 저당권은 질권의 목적이 될 수 없다.
  reference: 민법 | 물권법 - 저당권·근저당권
  correct: false
  explanation: |
    채권에 질권을 설정한 경우, 그 채권을 담보하는 저당권도 질권의 효력이 미친다(민법 제348조).
    저당권도 채권(피담보채권)과 함께 질권의 목적이 된다.
    (2023년 제26회 33번 2번 선지 - 오답)

- year: "민법OX23"
  no: "33-3"
  type: ox
  question: 무담보채권에 질권이 설정된 이후 그 채권을 담보하기 위하여 저당권이 설정되었다면 특별한 사정이 없는 한 저당권은 질권의 목적이 될 수 없다.
  reference: 민법 | 물권법 - 저당권·근저당권
  correct: false
  explanation: |
    질권 설정 후에 피담보채권을 위한 저당권이 설정된 경우, 그 저당권도 질권의 효력에 포함된다(판례).
    질권의 효력은 사후에 취득된 담보물권에도 미친다.
    (2023년 제26회 33번 3번 선지 - 오답)

- year: "민법OX23"
  no: "33-4"
  type: ox
  question: 저당부동산의 제3취득자는 저당권설정자의 의사에 반하여 피담보채무를 변제하고 저당권의 소멸을 청구할 수 없다.
  reference: 민법 | 물권법 - 저당권·근저당권
  correct: false
  explanation: |
    제3취득자는 저당권설정자의 의사와 무관하게 피담보채무를 변제하고 저당권 소멸을
    청구할 수 있다(민법 제364조). 이는 제3취득자 보호를 위한 규정이다.
    (2023년 제26회 33번 4번 선지 - 오답)

- year: "민법OX23"
  no: "33-5"
  type: ox
  question: 저당권설정자로부터 저당토지에 대해 용익권을 설정받은 자가 지상에 건물을 신축한 후 저당권설정자가 그 건물의 소유권을 취득한 경우, 저당권자는 토지와 건물에 대해 일괄경매를 청구할 수 있다.
  reference: 민법 | 물권법 - 저당권·근저당권
  correct: true
  explanation: |
    민법 제365조의 일괄경매청구권은 저당권설정자가 건물을 소유하는 경우에 인정되며,
    용익권자가 건물을 신축 후 저당권설정자에게 소유권이 귀속된 경우에도 적용된다(판례).
    (2023년 제26회 33번 5번 선지 - 정답)

- year: "민법OX23"
  no: "34-ㄱ"
  type: ox
  question: 甲이 乙에 대한 매매대금채권을 丙에게 양도한 경우, 丙이 甲의 대리인으로서 채권양도 통지에 관한 위임을 받았더라도 丙에 의한 양도통지는 효력이 없다.
  reference: 민법 | 채권법 - 채권양도
  correct: false
  explanation: |
    채권양도의 통지는 양도인(甲)이 직접 하거나 양도인을 대리하여 행할 수 있다.
    양수인(丙)이 양도인의 대리인으로서 위임을 받은 경우 丙에 의한 통지는 유효하다(판례).
    (2023년 제26회 34번 ㄱ - 정답: 옳지 않은 것)

- year: "민법OX23"
  no: "34-ㄴ"
  type: ox
  question: 甲이 乙과의 양도금지특약에 반하여 채권을 양도하였는데, 丙이 그 특약을 경과실로 알지 못하였다면 丙은 乙을 상대로 양수금의 지급을 청구할 수 있다.
  reference: 민법 | 채권법 - 채권양도
  correct: true
  explanation: |
    양도금지특약에 위반한 양도는 무효이지만, 양수인이 선의(경과실 포함)인 경우 양수인은
    보호된다(민법 제449조 제2항 단서, 판례). 경과실로 알지 못한 경우 선의로 취급한다.
    (2023년 제26회 34번 ㄴ - 옳은 것)

- year: "민법OX23"
  no: "34-ㄷ"
  type: ox
  question: 乙이 채권양도에 관하여 이의를 보류하지 않고 승낙하였으나 그 전에 상계적상에 있는 채권을 가지고 있었다면, 이러한 사정을 알고 있었던 丙의 양수금 청구에 대해 乙은 상계로 대항할 수 있다.
  reference: 민법 | 채권법 - 채권양도
  correct: true
  explanation: |
    이의 없는 승낙으로 채무자는 양도인에 대한 항변을 양수인에게 대항하지 못하는 것이 원칙이나,
    양수인(丙)이 양도 전 상계 사유를 알고 있었던 경우에는 예외적으로 상계로 대항할 수 있다(판례).
    (2023년 제26회 34번 ㄷ - 옳은 것)

- year: "민법OX23"
  no: "35-1"
  type: ox
  question: 장래의 채무에 대한 보증계약은 효력이 없다.
  reference: 민법 | 채권법 - 보증채무
  correct: false
  explanation: |
    장래에 발생할 채무에 대한 보증도 유효하다(판례). 근보증이 대표적인 예이다.
    보증의 대상이 현재의 채무이어야 한다는 제한은 없다.
    (2023년 제26회 35번 1번 선지 - 오답)

- year: "민법OX23"
  no: "35-2"
  type: ox
  question: 주채무자에 대한 시효의 중단은 보증인에 대하여 그 효력이 없다.
  reference: 민법 | 채권법 - 보증채무
  correct: false
  explanation: |
    주채무자에 대한 시효중단은 보증인에 대해서도 효력이 있다(민법 제440조).
    보증채무의 부종성에 의해 주채무의 시효중단 효과가 보증인에게도 미친다.
    (2023년 제26회 35번 2번 선지 - 오답)

- year: "민법OX23"
  no: "35-3"
  type: ox
  question: 보증인은 그 보증채무에 관한 위약금 기타 손해배상액을 예정할 수 없다.
  reference: 민법 | 채권법 - 보증채무
  correct: false
  explanation: |
    보증인도 보증채무에 관하여 위약금이나 손해배상액을 예정할 수 있다(민법 제430조).
    다만 그 금액이 주채무의 위약금보다 무거울 수 없다.
    (2023년 제26회 35번 3번 선지 - 오답)

- year: "민법OX23"
  no: "35-4"
  type: ox
  question: 보증인의 보증의사를 표시하기 위한 기명날인은 보증인이 직접 하여야 하고 타인이 대행하는 방법으로 할 수 없다.
  reference: 민법 | 채권법 - 보증채무
  correct: false
  explanation: |
    보증의 기명날인도 대리인이 대행할 수 있다(판례).
    보증의사의 표시 방식에 관한 규정이 직접 행사만을 요구하지는 않는다.
    (2023년 제26회 35번 4번 선지 - 오답)

- year: "민법OX23"
  no: "35-5"
  type: ox
  question: 채무자의 부탁으로 보증인이 된 자의 구상권은 면책된 날 이후의 법정이자 및 피할 수 없는 비용 기타 손해배상을 포함한다.
  reference: 민법 | 채권법 - 보증채무
  correct: true
  explanation: |
    민법 제441조에 의해 위탁받은 보증인의 구상권은 출재액 외에 면책일 이후의
    법정이자 및 피할 수 없는 비용 기타 손해배상을 포함한다.
    (2023년 제26회 35번 5번 선지 - 정답)

- year: "민법OX23"
  no: "36-1"
  type: ox
  question: 해지의 의사표시는 도달되더라도 철회할 수 있으나 해제의 의사표시는 철회할 수 없다.
  reference: 민법 | 채권법 - 계약해제·해지
  correct: false
  explanation: |
    해지의 의사표시도 일단 상대방에게 도달하면 철회할 수 없다(민법 제543조 준용).
    해제와 해지 모두 도달 후에는 철회가 허용되지 않는다.
    (2023년 제26회 36번 1번 선지 - 오답)

- year: "민법OX23"
  no: "36-2"
  type: ox
  question: 채무불이행을 원인으로 계약을 해제하면 그와 별도로 손해배상을 청구하지 못한다.
  reference: 민법 | 채권법 - 계약해제·해지
  correct: false
  explanation: |
    민법 제551조에 의해 해제 후에도 손해배상을 청구할 수 있다.
    계약 해제와 손해배상청구는 양립할 수 있다.
    (2023년 제26회 36번 2번 선지 - 오답)

- year: "민법OX23"
  no: "36-3"
  type: ox
  question: 당사자의 일방이 2인인 경우, 특별한 사정이 없는 한 그 중 1인의 해제권이 소멸하더라도 다른 당사자의 해제권은 소멸하지 않는다.
  reference: 민법 | 채권법 - 계약해제·해지
  correct: false
  explanation: |
    당사자 일방이 수인인 경우 해제권은 전원에 대해 행사하여야 하며,
    그 중 1인의 해제권이 소멸하면 다른 자의 해제권도 소멸한다(민법 제547조).
    (2023년 제26회 36번 3번 선지 - 오답)

- year: "민법OX23"
  no: "36-4"
  type: ox
  question: 당사자 사이에 별도의 약정이 없는 한 합의해지로 인하여 반환할 금전에는 그 받은 날로부터의 이자를 더하여 지급할 의무가 없다.
  reference: 민법 | 채권법 - 계약해제·해지
  correct: true
  explanation: |
    합의해지(약정해지)는 당사자 간의 새로운 계약으로 법정해제와 달리 민법 제548조의
    원상회복 규정이 당연 적용되지 않는다. 이자 반환 의무는 별도 약정이 있어야 발생한다(판례).
    (2023년 제26회 36번 4번 선지 - 정답)

- year: "민법OX23"
  no: "36-5"
  type: ox
  question: 소유권이전등기의무의 이행불능을 이유로 매매계약을 해제하기 위해서는 그와 동시이행관계에 있는 잔대금지급의무의 이행제공이 필요하다.
  reference: 민법 | 채권법 - 계약해제·해지
  correct: false
  explanation: |
    이행불능의 경우 채권자는 별도의 이행 제공 없이 계약을 해제할 수 있다(판례).
    이행제공이 필요한 것은 이행지체의 경우이며, 이행불능은 이미 이행이 불가능하므로
    이행제공을 요구하는 것이 무의미하다.
    (2023년 제26회 36번 5번 선지 - 오답)

- year: "민법OX23"
  no: "37-ㄱ"
  type: ox
  question: 변제기에 이르지 않은 채권의 매도인이 채무자의 자력을 담보한 경우, 변제기의 자력을 담보한 것으로 추정한다.
  reference: 민법 | 채권법 - 매매·담보책임
  correct: true
  explanation: |
    민법 제579조 제2항은 변제기가 도래하지 않은 채권에 대해 자력담보를 한 경우
    변제기의 자력을 담보한 것으로 추정한다고 규정한다.
    (2023년 제26회 37번 ㄱ - 옳은 것 O)

- year: "민법OX23"
  no: "37-ㄴ"
  type: ox
  question: 매매 목적 부동산에 설정된 저당권 행사로 매수인이 소유권을 취득할 수 없는 경우, 저당권 설정 사실에 관하여 악의의 매수인은 그 입은 손해의 배상을 청구할 수 없다.
  reference: 민법 | 채권법 - 매매·담보책임
  correct: false
  explanation: |
    저당권에 의한 권리 상실의 담보책임(민법 제576조)은 악의의 매수인도 청구할 수 있다.
    저당권 설정 사실을 알았더라도 담보책임에 기한 손해배상 청구가 가능하다(판례).
    (2023년 제26회 37번 ㄴ - 옳은 것 X)

- year: "민법OX23"
  no: "37-ㄷ"
  type: ox
  question: 매매 목적이 된 권리가 타인에게 속하여 매도인이 이전할 수 없는 때에는 매수인이 계약 당시 그 사실을 알았더라도 손해배상을 청구할 수 있다.
  reference: 민법 | 채권법 - 매매·담보책임
  correct: false
  explanation: |
    타인 권리 매매에서 매수인이 계약 당시 그 권리가 매도인에게 속하지 않음을 안 경우(악의),
    계약 해제는 가능하나 손해배상은 청구할 수 없다(민법 제570조 단서).
    (2023년 제26회 37번 ㄷ - 옳은 것 X)

- year: "민법OX23"
  no: "38-1"
  type: ox
  question: 목적물의 인도를 요하지 않는 경우, 보수는 수급인이 일을 완성한 후 지체없이 지급하여야 한다.
  reference: 민법 | 채권법 - 도급
  correct: true
  explanation: |
    민법 제665조에 의해 보수는 완성된 목적물의 인도와 동시에 지급하여야 하며,
    인도를 요하지 않는 경우에는 일을 완성한 후 지체없이 지급하여야 한다.
    (2023년 제26회 38번 1번 선지 - 옳은 것)

- year: "민법OX23"
  no: "38-2"
  type: ox
  question: 하자보수에 관한 담보책임이 없음을 약정한 경우에는 수급인이 하자에 관하여 알고서 고지하지 아니한 사실에 대하여 담보책임이 없다.
  reference: 민법 | 채권법 - 도급
  correct: false
  explanation: |
    민법 제672조에 의해 담보책임 면제 특약이 있더라도 수급인이 알면서 고지하지 않은
    사실에 대해서는 담보책임을 면할 수 없다.
    (2023년 제26회 38번 2번 선지 - 정답: 옳지 않은 것)

- year: "민법OX23"
  no: "38-3"
  type: ox
  question: 수급인이 일을 완성하기 전에는 도급인은 손해를 배상하고 계약을 해제할 수 있다.
  reference: 민법 | 채권법 - 도급
  correct: true
  explanation: |
    민법 제673조에 의해 도급인은 수급인이 일을 완성하기 전이라면 언제든지
    손해를 배상하고 계약을 해제할 수 있다.
    (2023년 제26회 38번 3번 선지 - 옳은 것)

- year: "민법OX23"
  no: "38-4"
  type: ox
  question: 완성된 목적물의 하자가 중요하지 않은 경우, 그 보수에 과다한 비용을 요할 때에는 하자의 보수를 청구할 수 없다.
  reference: 민법 | 채권법 - 도급
  correct: true
  explanation: |
    민법 제667조 제1항 단서에 의해 하자가 중요하지 않고 보수에 과다한 비용이 드는
    경우에는 하자보수 청구가 허용되지 않는다.
    (2023년 제26회 38번 4번 선지 - 옳은 것)

- year: "민법OX23"
  no: "38-5"
  type: ox
  question: 부동산공사의 수급인은 보수에 관한 채권을 담보하기 위하여 그 부동산을 목적으로 한 저당권설정청구권을 갖는다.
  reference: 민법 | 채권법 - 도급
  correct: true
  explanation: |
    민법 제666조에 의해 부동산공사의 수급인은 보수채권을 담보하기 위해
    그 부동산에 대한 저당권설정을 청구할 수 있다.
    (2023년 제26회 38번 5번 선지 - 옳은 것)

- year: "민법OX23"
  no: "39-1"
  type: ox
  question: 채무자가 채무 없음을 알고 변제한 때에는 원칙적으로 그 반환을 청구하지 못한다.
  reference: 민법 | 채권법 - 부당이득
  correct: true
  explanation: |
    민법 제742조(비채변제)에 의해 채무 없음을 알면서 변제한 경우 반환을 청구하지 못한다.
    (2023년 제26회 39번 1번 선지 - 옳은 것)

- year: "민법OX23"
  no: "39-2"
  type: ox
  question: 채무자가 변제기에 있지 아니한 채무를 변제한 때에는 특별한 사정이 없는 한 그 반환을 청구하지 못한다.
  reference: 민법 | 채권법 - 부당이득
  correct: true
  explanation: |
    민법 제743조에 의해 변제기 전에 변제한 경우에는 그 반환을 청구하지 못한다.
    다만 채무자가 착오로 변제기 전임을 알지 못하고 변제한 경우에는 예외이다.
    (2023년 제26회 39번 2번 선지 - 옳은 것)

- year: "민법OX23"
  no: "39-3"
  type: ox
  question: 악의의 수익자는 그 받은 이익에 이자를 붙여 반환하고 손해가 있으면 이를 배상하여야 한다.
  reference: 민법 | 채권법 - 부당이득
  correct: true
  explanation: |
    민법 제748조 제2항에 의해 악의의 수익자는 이익 전부에 이자를 붙여 반환하고
    손해가 있으면 추가로 배상하여야 한다.
    (2023년 제26회 39번 3번 선지 - 옳은 것)

- year: "민법OX23"
  no: "39-4"
  type: ox
  question: 수익자가 이익을 받은 후 법률상 원인 없음을 안 때에는 이익을 받은 때부터 악의의 수익자로서 이익반환의 책임이 있다.
  reference: 민법 | 채권법 - 부당이득
  correct: false
  explanation: |
    악의의 수익자로서의 책임은 법률상 원인 없음을 '안 때'부터 발생한다(민법 제748조).
    이익을 받은 때부터가 아니라, 알게 된 시점부터 악의의 수익자로 취급된다.
    (2023년 제26회 39번 4번 선지 - 정답: 옳지 않은 것)

- year: "민법OX23"
  no: "39-5"
  type: ox
  question: 불법의 원인으로 인하여 재산을 급여하거나 노무를 제공한 경우, 특별한 사정이 없는 한 그 이익의 반환을 청구하지 못한다.
  reference: 민법 | 채권법 - 부당이득
  correct: true
  explanation: |
    민법 제746조(불법원인급여)에 의해 불법 원인으로 급부한 자는 반환을 청구하지 못한다.
    다만 불법 원인이 수익자에게만 있는 경우에는 예외이다.
    (2023년 제26회 39번 5번 선지 - 옳은 것)

- year: "민법OX23"
  no: "40-ㄱ"
  type: ox
  question: 甲(고의)과 乙(과실)의 공동불법행위로 丙에게 1억 원 손해가 발생하고 甲이 丙의 부주의를 이용한 경우, 甲의 손해배상액을 산정할 때 丙의 과실을 참작하여야 한다.
  reference: 민법 | 채권법 - 불법행위
  correct: false
  explanation: |
    판례는 가해자가 피해자의 부주의를 이용하여 고의로 불법행위를 저지른 경우,
    피해자의 과실을 들어 과실상계를 할 수 없다고 본다.
    따라서 甲의 손해배상액 산정에서 丙의 과실은 참작되지 않는다.
    (2023년 제26회 40번 ㄱ - 정답: 옳지 않은 것)

- year: "민법OX23"
  no: "40-ㄴ"
  type: ox
  question: 甲(고의)과 乙(과실)의 공동불법행위로 丙에게 1억 원 손해가 발생한 경우, 乙의 손해배상액을 산정할 때 丙의 과실을 참작하여야 한다.
  reference: 민법 | 채권법 - 불법행위
  correct: true
  explanation: |
    乙은 과실에 의한 공동불법행위자이므로, 피해자 丙의 과실(50%)을 참작하여
    과실상계를 적용할 수 있다. 乙의 손해배상액 = 1억 × (1 - 0.5) = 5,000만 원.
    (2023년 제26회 40번 ㄴ - 옳은 것)

- year: "민법OX23"
  no: "40-ㄷ"
  type: ox
  question: 甲(고의)과 乙(과실)의 공동불법행위로 丙에게 1억 원 손해가 발생하고 甲이 3,000만 원을 변제한 경우, 甲의 丙에 대한 잔존 손해배상채무는 7,000만 원이다.
  reference: 민법 | 채권법 - 불법행위
  correct: true
  explanation: |
    甲에 대해서는 丙의 과실(10%)이 참작되지 않으므로(고의 이용) 甲의 배상액은 1억 원 전액.
    甲이 3,000만 원 변제 후 잔존채무 = 1억 - 3,000만 = 7,000만 원.
    (2023년 제26회 40번 ㄷ - 옳은 것)

- year: "민법OX23"
  no: "40-ㄹ"
  type: ox
  question: 甲(고의)과 乙(과실)의 공동불법행위로 丙에게 1억 원 손해가 발생하고 甲이 3,000만 원을 변제한 경우, 乙의 丙에 대한 잔존 손해배상채무는 2,000만 원이다.
  reference: 민법 | 채권법 - 불법행위
  correct: false
  explanation: |
    乙의 손해배상액은 丙의 과실(50%) 상계 후 5,000만 원이다.
    甲의 3,000만 원 변제는 공동불법행위의 연대채무에서 절대적 효력이 있으나,
    乙의 책임 범위(5,000만)는 甲의 변제와 무관하게 유지된다.
    따라서 乙의 잔존채무는 5,000만 원이지 2,000만 원이 아니다.
    (2023년 제26회 40번 ㄹ - 정답: 옳지 않은 것)
`,S3=`# 공동주택시설개론 OX 문제집 (주택관리사 시험 대비 - 2023년 제26회 기출 기반)

- year: "시설OX23"
  no: "41-1"
  type: ox
  question: 고정하중은 기계설비 하중을 포함하지 않는다.
  reference: 공동주택시설개론 | 구조역학
  correct: false
  explanation: |
    고정하중(사하중)에는 구조체 자중뿐 아니라 기계설비 하중도 포함된다.
    (2023년 제26회 41번 1번 선지 - 오답)

- year: "시설OX23"
  no: "41-2"
  type: ox
  question: 외력이 작용하는 구조부재 단면에 발생하는 단위면적당 힘의 크기를 응력도라 한다.
  reference: 공동주택시설개론 | 구조역학
  correct: true
  explanation: |
    응력도(stress intensity)는 부재 단면에 발생하는 단위면적당 내력(힘)의 크기이다.
    (2023년 제26회 41번 2번 선지 - 정답)

- year: "시설OX23"
  no: "41-3"
  type: ox
  question: 외력을 받아 변형한 물체가 그 외력을 제거하면 본래의 모양으로 되돌아가는 성질을 소성이라고 한다.
  reference: 공동주택시설개론 | 구조역학
  correct: false
  explanation: |
    외력 제거 후 원래 형태로 돌아가는 성질은 탄성(elasticity)이다.
    소성(plasticity)은 외력 제거 후에도 변형이 남는 성질이다.
    (2023년 제26회 41번 3번 선지 - 오답)

- year: "시설OX23"
  no: "41-4"
  type: ox
  question: 등분포 활하중은 저감해서 사용하면 안 된다.
  reference: 공동주택시설개론 | 구조역학
  correct: false
  explanation: |
    등분포 활하중은 구조기준에 따라 부재 영향면적이 클 경우 저감하여 사용할 수 있다.
    (2023년 제26회 41번 4번 선지 - 오답)

- year: "시설OX23"
  no: "41-5"
  type: ox
  question: 지진하중 계산을 위해 사용하는 밑면전단력은 구조물유효무게에 반비례한다.
  reference: 공동주택시설개론 | 구조역학
  correct: false
  explanation: |
    밑면전단력(V = Cs × W)은 구조물유효무게(W)에 비례한다.
    (2023년 제26회 41번 5번 선지 - 오답)

- year: "시설OX23"
  no: "42-1"
  type: ox
  question: 역타(top down) 공법은 흙의 휴식각을 고려하여 별도의 흙막이를 설치하지 않는 터파기 공법이다.
  reference: 공동주택시설개론 | 토공사
  correct: false
  explanation: |
    역타 공법은 지하 구조물을 위에서 아래로 시공하는 공법으로 흙막이가 필요하다.
    (2023년 제26회 42번 1번 선지 - 오답)

- year: "시설OX23"
  no: "42-2"
  type: ox
  question: 어스앵커(earth anchor) 공법은 흙의 휴식각을 고려하여 별도의 흙막이를 설치하지 않는 터파기 공법이다.
  reference: 공동주택시설개론 | 토공사
  correct: false
  explanation: |
    어스앵커 공법은 흙막이벽을 앵커로 지지하는 공법으로, 흙막이가 필요하다.
    (2023년 제26회 42번 2번 선지 - 오답)

- year: "시설OX23"
  no: "42-3"
  type: ox
  question: 오픈 컷(open cut) 공법은 흙의 휴식각을 고려하여 별도의 흙막이를 설치하지 않는 터파기 공법이다.
  reference: 공동주택시설개론 | 토공사
  correct: true
  explanation: |
    오픈 컷 공법은 흙의 자연경사면(휴식각)을 이용하여 사면을 형성하며 굴착하므로
    별도의 흙막이 설치가 필요 없다.
    (2023년 제26회 42번 3번 선지 - 정답)

- year: "시설OX23"
  no: "42-4"
  type: ox
  question: 아일랜드(island) 공법은 흙의 휴식각을 고려하여 별도의 흙막이를 설치하지 않는 터파기 공법이다.
  reference: 공동주택시설개론 | 토공사
  correct: false
  explanation: |
    아일랜드 공법은 중앙부를 먼저 굴착·구조물 시공 후 주변부를 굴착하는 공법으로 흙막이가 필요하다.
    (2023년 제26회 42번 4번 선지 - 오답)

- year: "시설OX23"
  no: "42-5"
  type: ox
  question: 트랜치 컷(trench cut) 공법은 흙의 휴식각을 고려하여 별도의 흙막이를 설치하지 않는 터파기 공법이다.
  reference: 공동주택시설개론 | 토공사
  correct: false
  explanation: |
    트랜치 컷 공법은 주변부 도랑을 먼저 굴착하는 공법으로 흙막이가 필요하다.
    (2023년 제26회 42번 5번 선지 - 오답)

- year: "시설OX23"
  no: "43-1"
  type: ox
  question: 철근콘크리트 보에서 늑근은 단부보다 중앙부에 많이 배근한다.
  reference: 공동주택시설개론 | 철근콘크리트구조
  correct: false
  explanation: |
    늑근(전단철근)은 전단력이 큰 단부에 집중 배근하며, 중앙부에는 상대적으로 적게 배근한다.
    (2023년 제26회 43번 1번 선지 - 오답)

- year: "시설OX23"
  no: "43-2"
  type: ox
  question: 철근콘크리트 보에서 전단 균열은 사인장 균열 형태로 나타난다.
  reference: 공동주택시설개론 | 철근콘크리트구조
  correct: true
  explanation: |
    전단력에 의한 균열은 45° 방향의 사인장(대각선) 균열 형태로 발생한다.
    (2023년 제26회 43번 2번 선지 - 정답)

- year: "시설OX23"
  no: "43-3"
  type: ox
  question: 양단 고정단 보의 단부 주근은 상부에 배근한다.
  reference: 공동주택시설개론 | 철근콘크리트구조
  correct: true
  explanation: |
    양단 고정보의 단부에는 부(負)모멘트가 발생하므로 상부에 인장철근(주근)을 배근한다.
    (2023년 제26회 43번 3번 선지 - 정답)

- year: "시설OX23"
  no: "43-4"
  type: ox
  question: 철근콘크리트 보에서 주근은 휨균열 발생을 억제하기 위해 배근한다.
  reference: 공동주택시설개론 | 철근콘크리트구조
  correct: true
  explanation: |
    주근(인장철근)은 휨모멘트에 의한 인장력을 부담하여 휨균열을 억제한다.
    (2023년 제26회 43번 4번 선지 - 정답)

- year: "시설OX23"
  no: "43-5"
  type: ox
  question: 철근콘크리트 보에서 휨균열은 보 중앙부에서 수직에 가까운 형태로 발생한다.
  reference: 공동주택시설개론 | 철근콘크리트구조
  correct: true
  explanation: |
    단순보 중앙부는 휨모멘트가 최대이며, 이로 인한 휨균열은 보 하부에서 수직 방향으로 발생한다.
    (2023년 제26회 43번 5번 선지 - 정답)

- year: "시설OX23"
  no: "44-1"
  type: ox
  question: 전단철근이 배근된 보의 피복두께는 보 표면에서 주근 표면까지의 거리이다.
  reference: 공동주택시설개론 | 철근콘크리트구조
  correct: false
  explanation: |
    전단철근(늑근)이 배근된 경우 피복두께는 보 표면에서 전단철근(늑근) 표면까지의 거리이다.
    (2023년 제26회 44번 1번 선지 - 오답)

- year: "시설OX23"
  no: "44-2"
  type: ox
  question: SD400 철근은 항복강도 400 N/mm²인 원형철근이다.
  reference: 공동주택시설개론 | 철근콘크리트구조
  correct: false
  explanation: |
    SD는 Deformed(이형)를 뜻하며, SD400은 항복강도 400 N/mm² 이상의 이형철근이다. 원형철근은 SR 계열이다.
    (2023년 제26회 44번 2번 선지 - 오답)

- year: "시설OX23"
  no: "44-3"
  type: ox
  question: 나선기둥의 주근은 최소 4개로 한다.
  reference: 공동주택시설개론 | 철근콘크리트구조
  correct: false
  explanation: |
    나선기둥의 주근은 최소 6개 이상으로 배근해야 한다. 최소 4개는 띠기둥 기준이다.
    (2023년 제26회 44번 3번 선지 - 오답)

- year: "시설OX23"
  no: "44-4"
  type: ox
  question: 1방향 슬래브의 배력철근은 단변방향으로 배근한다.
  reference: 공동주택시설개론 | 철근콘크리트구조
  correct: false
  explanation: |
    1방향 슬래브에서 주근은 단변방향, 배력철근은 장변방향으로 배근한다.
    (2023년 제26회 44번 4번 선지 - 오답)

- year: "시설OX23"
  no: "44-5"
  type: ox
  question: 슬래브에서 주근은 배력철근보다 바깥쪽(하부)에 배근한다.
  reference: 공동주택시설개론 | 철근콘크리트구조
  correct: true
  explanation: |
    슬래브에서 단변방향 주근이 장변방향 배력철근보다 바깥쪽(하부)에 위치하여 유효깊이가 더 크다.
    (2023년 제26회 44번 5번 선지 - 정답)

- year: "시설OX23"
  no: "45-1"
  type: ox
  question: 커버플레이트(cover plate)는 휨모멘트에 저항한다.
  reference: 공동주택시설개론 | 철골구조
  correct: true
  explanation: |
    커버플레이트는 플랜지 외면에 덧붙여 단면 증대로 휨모멘트 저항력을 높인다.
    (2023년 제26회 45번 1번 선지 - 정답)

- year: "시설OX23"
  no: "45-2"
  type: ox
  question: 스티프너(stiffener)는 웨브(web)의 좌굴을 방지한다.
  reference: 공동주택시설개론 | 철골구조
  correct: true
  explanation: |
    스티프너는 웨브에 수직으로 설치하여 전단 또는 집중하중에 의한 웨브 좌굴을 방지한다.
    (2023년 제26회 45번 2번 선지 - 정답)

- year: "시설OX23"
  no: "45-3"
  type: ox
  question: 스터드 볼트(stud bolt)는 힘 연결 철물이다.
  reference: 공동주택시설개론 | 철골구조
  correct: false
  explanation: |
    스터드 볼트는 철골-콘크리트 합성구조에서 수평 전단력을 전달하는 전단연결재(shear connector)이다.
    (2023년 제26회 45번 3번 선지 - 오답)

- year: "시설OX23"
  no: "45-4"
  type: ox
  question: 플랜지(flange)는 휨모멘트에 저항한다.
  reference: 공동주택시설개론 | 철골구조
  correct: true
  explanation: |
    H형강에서 플랜지는 인장·압축력을 부담하여 휨모멘트에 저항하는 부위이다.
    (2023년 제26회 45번 4번 선지 - 정답)

- year: "시설OX23"
  no: "45-5"
  type: ox
  question: 크레이터(crater)는 용접결함이다.
  reference: 공동주택시설개론 | 철골구조
  correct: true
  explanation: |
    크레이터는 용접 비드 끝에 생기는 오목한 분화구 형태의 용접결함이다.
    (2023년 제26회 45번 5번 선지 - 정답)

- year: "시설OX23"
  no: "46-가"
  type: ox
  question: 콘크리트의 압축강도는 철근과 콘크리트의 부착력에 영향을 주는 요인이다.
  reference: 공동주택시설개론 | 철근콘크리트구조
  correct: true
  explanation: |
    콘크리트 압축강도가 높을수록 부착강도도 증가한다.
    (2023년 제26회 46번 가 항목 - 정답에 포함)

- year: "시설OX23"
  no: "46-나"
  type: ox
  question: 철근의 피복두께는 철근과 콘크리트의 부착력에 영향을 주는 요인이다.
  reference: 공동주택시설개론 | 철근콘크리트구조
  correct: true
  explanation: |
    피복두께가 충분해야 콘크리트의 쪼갬 파괴 없이 부착력을 발휘할 수 있다.
    (2023년 제26회 46번 나 항목 - 정답에 포함)

- year: "시설OX23"
  no: "46-다"
  type: ox
  question: 철근의 항복강도는 철근과 콘크리트의 부착력에 영향을 주는 요인이다.
  reference: 공동주택시설개론 | 철근콘크리트구조
  correct: false
  explanation: |
    부착력은 콘크리트 강도, 피복두께, 철근 표면 상태, 철근 직경 등에 영향을 받는다.
    철근의 항복강도는 부착력에 직접적인 영향을 주지 않는다.
    (2023년 제26회 46번 다 항목 - 정답에 미포함)

- year: "시설OX23"
  no: "46-라"
  type: ox
  question: 철근 표면의 상태는 철근과 콘크리트의 부착력에 영향을 주는 요인이다.
  reference: 공동주택시설개론 | 철근콘크리트구조
  correct: true
  explanation: |
    이형철근의 리브·마디 등 표면 형상은 부착력에 큰 영향을 미친다.
    (2023년 제26회 46번 라 항목 - 정답에 포함)

- year: "시설OX23"
  no: "47-1"
  type: ox
  question: 조적조는 벽돌 등의 재료를 쌓는 구조로 벽식에 적합한 습식구조이다.
  reference: 공동주택시설개론 | 건축구조
  correct: true
  explanation: |
    조적조는 모르타르를 사용하는 습식공법으로, 벽식 구조에 적합하다.
    (2023년 제26회 47번 1번 선지 - 정답)

- year: "시설OX23"
  no: "47-2"
  type: ox
  question: 철근콘크리트 라멘구조는 일체식 구조로 습식구조이다.
  reference: 공동주택시설개론 | 건축구조
  correct: true
  explanation: |
    RC 라멘구조는 콘크리트를 타설하는 습식공법이며, 기둥·보·슬래브가 일체로 거동한다.
    (2023년 제26회 47번 2번 선지 - 정답)

- year: "시설OX23"
  no: "47-3"
  type: ox
  question: 트러스는 부재에 전단력이 작용하는 건식구조이다.
  reference: 공동주택시설개론 | 건축구조
  correct: false
  explanation: |
    트러스 부재는 이론적으로 축력(인장·압축)만 작용하며 전단력과 휨모멘트는 발생하지 않는다.
    (2023년 제26회 47번 3번 선지 - 오답)

- year: "시설OX23"
  no: "47-4"
  type: ox
  question: 플랫슬래브는 보가 없는 바닥판 구조이며 습식구조이다.
  reference: 공동주택시설개론 | 건축구조
  correct: true
  explanation: |
    플랫슬래브는 보 없이 슬래브가 기둥에 직접 지지되는 구조이며 콘크리트 습식 공법이다.
    (2023년 제26회 47번 4번 선지 - 정답)

- year: "시설OX23"
  no: "47-5"
  type: ox
  question: 현수구조는 케이블에 인장력이 작용하는 건식구조이다.
  reference: 공동주택시설개론 | 건축구조
  correct: true
  explanation: |
    현수구조는 고강도 케이블이 인장력으로 하중을 지지하는 건식 구조 형식이다.
    (2023년 제26회 47번 5번 선지 - 정답)

- year: "시설OX23"
  no: "48-1"
  type: ox
  question: 건축 적산에서 할증률은 관재, 각재, 붉은벽돌, 유리의 순으로 작아진다.
  reference: 공동주택시설개론 | 건축적산
  correct: true
  explanation: |
    할증률은 관재(3%) > 각재(5%보다 낮음) > 붉은벽돌 > 유리 순으로 작아진다는 기준이 있다.
    (2023년 제26회 48번 1번 선지 - 정답)

- year: "시설OX23"
  no: "48-2"
  type: ox
  question: 본사 및 현장의 여비, 교통비, 통신비는 모두 일반관리비에 포함된다.
  reference: 공동주택시설개론 | 건축적산
  correct: false
  explanation: |
    현장에서 발생하는 여비·교통비·통신비는 현장관리비(경비)에 해당하며,
    본사 관련 비용만 일반관리비에 포함된다.
    (2023년 제26회 48번 2번 선지 - 오답)

- year: "시설OX23"
  no: "48-3"
  type: ox
  question: 이윤은 공사원가 중 노무비, 경비, 일반관리비 합계액의 15%를 초과 계상할 수 없다.
  reference: 공동주택시설개론 | 건축적산
  correct: true
  explanation: |
    공사 이윤의 상한은 (노무비 + 경비 + 일반관리비) 합계의 15%로 제한된다.
    (2023년 제26회 48번 3번 선지 - 정답)

- year: "시설OX23"
  no: "48-4"
  type: ox
  question: 10m² 이하의 소단위 건축공사에서는 최대 50%까지 품을 할증할 수 있다.
  reference: 공동주택시설개론 | 건축적산
  correct: true
  explanation: |
    소단위 공사(10m² 이하)에 대해서는 최대 50% 범위 내에서 품 할증이 인정된다.
    (2023년 제26회 48번 4번 선지 - 정답)

- year: "시설OX23"
  no: "48-5"
  type: ox
  question: 품셈이란 공사의 기본단위에 소요되는 재료, 노무 등의 수량으로 단가와는 무관하다.
  reference: 공동주택시설개론 | 건축적산
  correct: true
  explanation: |
    품셈은 단위 공사에 투입되는 재료·노무·장비의 수량(품) 기준이며, 단가(가격)와는 별개이다.
    (2023년 제26회 48번 5번 선지 - 정답)

- year: "시설OX23"
  no: "49-1"
  type: ox
  question: 벽량이란 내력벽 길이의 합을 그 층의 바닥면적으로 나눈 값으로 150mm/m² 미만이어야 한다.
  reference: 공동주택시설개론 | 조적공사
  correct: false
  explanation: |
    벽량은 내력벽 길이 합 / 바닥면적으로, 일반적으로 150mm/m² 이상이어야 한다.
    (2023년 제26회 49번 1번 선지 - 오답)

- year: "시설OX23"
  no: "49-2"
  type: ox
  question: 공간쌓기에서 주 벽체는 정한 바가 없을 경우 안벽으로 한다.
  reference: 공동주택시설개론 | 조적공사
  correct: false
  explanation: |
    공간쌓기에서 별도 지정이 없으면 주 벽체는 바깥벽(외벽)으로 한다.
    (2023년 제26회 49번 2번 선지 - 오답)

- year: "시설OX23"
  no: "49-3"
  type: ox
  question: 점토 및 콘크리트 벽돌은 압축강도, 흡수율, 소성도의 품질기준을 모두 만족하여야 한다.
  reference: 공동주택시설개론 | 조적공사
  correct: false
  explanation: |
    소성도는 점토벽돌의 품질기준이며, 콘크리트 벽돌에는 소성도 기준이 적용되지 않는다.
    (2023년 제26회 49번 3번 선지 - 오답)

- year: "시설OX23"
  no: "49-4"
  type: ox
  question: 거친 아치쌓기란 벽돌을 쐐기 모양으로 다듬어 만든 아치로 줄눈은 아치의 중심에 모이게 하여야 한다.
  reference: 공동주택시설개론 | 조적공사
  correct: false
  explanation: |
    벽돌을 쐐기 모양으로 다듬어 줄눈이 아치 중심에 모이게 하는 것은 정밀 아치쌓기이다.
    거친 아치쌓기는 보통 벽돌을 그대로 사용하고 줄눈 두께로 조정한다.
    (2023년 제26회 49번 4번 선지 - 오답)

- year: "시설OX23"
  no: "49-5"
  type: ox
  question: 미식쌓기는 다섯 켜 길이쌓기 후 그 위 한 켜 마구리쌓기를 하는 방식이다.
  reference: 공동주택시설개론 | 조적공사
  correct: true
  explanation: |
    미식쌓기(American bond)는 5켜(또는 6켜) 길이쌓기 후 1켜 마구리쌓기를 반복한다.
    (2023년 제26회 49번 5번 선지 - 정답)

- year: "시설OX23"
  no: "50-1"
  type: ox
  question: 미장재료에는 진흙질이나 석회질의 기경성 재료와 석고질과 시멘트질의 수경성 재료가 있다.
  reference: 공동주택시설개론 | 미장공사
  correct: true
  explanation: |
    기경성(공기 중 경화): 진흙·석회·돌로마이트 등. 수경성(물과 반응 경화): 시멘트·석고 등.
    (2023년 제26회 50번 1번 선지 - 정답)

- year: "시설OX23"
  no: "50-2"
  type: ox
  question: 석고플라스터는 시멘트, 소석회, 돌로마이트플라스터 등과 혼합하여 사용하면 안 된다.
  reference: 공동주택시설개론 | 미장공사
  correct: true
  explanation: |
    석고플라스터는 다른 미장재료와 혼합 시 팽창·균열 등 품질 문제가 발생하므로 단독 사용이 원칙이다.
    (2023년 제26회 50번 2번 선지 - 정답)

- year: "시설OX23"
  no: "50-3"
  type: ox
  question: 스터코(stucco) 바름이란 소석회에 대리석가루 등을 섞어 홈손 바름 성형이 가능한 외벽용 미장마감이다.
  reference: 공동주택시설개론 | 미장공사
  correct: true
  explanation: |
    스터코는 소석회 기반에 대리석 분말 등을 혼합한 외벽 장식 미장재로 다양한 형태 표현이 가능하다.
    (2023년 제26회 50번 3번 선지 - 정답)

- year: "시설OX23"
  no: "50-4"
  type: ox
  question: 덧먹임이란 작업면의 종석이 빠져나간 자리를 메우기 위해 반죽한 것을 작업면에 발라 채우는 작업이다.
  reference: 공동주택시설개론 | 미장공사
  correct: false
  explanation: |
    덧먹임은 기존 미장층이 손상되거나 균열된 부위를 모르타르로 보수하는 작업이다.
    종석 채움은 테라조 공사의 눈먹임(grouting) 작업에 가깝다.
    (2023년 제26회 50번 4번 선지 - 오답)

- year: "시설OX23"
  no: "50-5"
  type: ox
  question: 단열 모르타르는 외단열이 내단열보다 효과적이다.
  reference: 공동주택시설개론 | 미장공사
  correct: true
  explanation: |
    외단열은 구조체 전체를 감싸 열교(cold bridge)를 차단하므로 내단열보다 단열 효과가 우수하다.
    (2023년 제26회 50번 5번 선지 - 정답)

- year: "시설OX23"
  no: "51-1"
  type: ox
  question: 타일공사에서 치장줄눈은 타일 부착 3시간 정도 경과 후 줄눈파기를 실시한다.
  reference: 공동주택시설개론 | 타일공사
  correct: true
  explanation: |
    타일 부착 후 줄눈 모르타르가 어느 정도 경화되기 전(약 3시간 이내)에 줄눈파기를 실시한다.
    (2023년 제26회 51번 1번 선지 - 정답)

- year: "시설OX23"
  no: "51-2"
  type: ox
  question: 타일붙임용 모르타르의 배합비는 용적비로 계산한다.
  reference: 공동주택시설개론 | 타일공사
  correct: true
  explanation: |
    타일 붙임 모르타르의 배합비는 일반적으로 용적비(부피비)로 표시한다.
    (2023년 제26회 51번 2번 선지 - 정답)

- year: "시설OX23"
  no: "51-3"
  type: ox
  question: 타일 제품의 흡수성이 높은 순서는 토기질, 도기질, 석기질, 자기질의 순이다.
  reference: 공동주택시설개론 | 타일공사
  correct: true
  explanation: |
    흡수율: 토기질(20%↑) > 도기질(22% 이하) > 석기질(5% 이하) > 자기질(1% 이하) 순이다.
    (2023년 제26회 51번 3번 선지 - 정답)

- year: "시설OX23"
  no: "51-4"
  type: ox
  question: 타일붙이기는 벽타일, 바닥타일의 순서로 실시한다.
  reference: 공동주택시설개론 | 타일공사
  correct: true
  explanation: |
    타일 시공 순서는 벽타일 먼저 시공 후 바닥타일을 시공하는 것이 원칙이다.
    (2023년 제26회 51번 4번 선지 - 정답)

- year: "시설OX23"
  no: "51-5"
  type: ox
  question: 모르타르로 부착하는 타일공법의 부착시간(open time)은 모두 동일하게 관리한다.
  reference: 공동주택시설개론 | 타일공사
  correct: false
  explanation: |
    부착시간(open time)은 타일 종류, 기온, 습도, 시공환경에 따라 달라지므로 동일하게 관리할 수 없다.
    (2023년 제26회 51번 5번 선지 - 오답)

- year: "시설OX23"
  no: "52-1"
  type: ox
  question: 단면증가는 도료의 사용목적이다.
  reference: 공동주택시설개론 | 도장공사
  correct: false
  explanation: |
    도료의 사용목적은 방청, 방수, 내화, 광택, 미관 등이다. 단면증가는 도료의 목적이 아니다.
    (2023년 제26회 52번 1번 선지 - 오답)

- year: "시설OX23"
  no: "52-2"
  type: ox
  question: 내화는 도료의 사용목적이다.
  reference: 공동주택시설개론 | 도장공사
  correct: true
  explanation: |
    내화도료(팽창형 도료)는 화재 시 발포·팽창하여 기재를 열로부터 보호한다.
    (2023년 제26회 52번 2번 선지 - 정답)

- year: "시설OX23"
  no: "52-3"
  type: ox
  question: 방수는 도료의 사용목적이다.
  reference: 공동주택시설개론 | 도장공사
  correct: true
  explanation: |
    방수도료는 표면에 도막을 형성하여 수분 침투를 차단하는 방수 기능을 한다.
    (2023년 제26회 52번 3번 선지 - 정답)

- year: "시설OX23"
  no: "52-4"
  type: ox
  question: 방청은 도료의 사용목적이다.
  reference: 공동주택시설개론 | 도장공사
  correct: true
  explanation: |
    방청도료는 금속 표면의 산화·부식을 방지하는 대표적인 도료 용도이다.
    (2023년 제26회 52번 4번 선지 - 정답)

- year: "시설OX23"
  no: "52-5"
  type: ox
  question: 광택은 도료의 사용목적이다.
  reference: 공동주택시설개론 | 도장공사
  correct: true
  explanation: |
    도료는 미관·광택 부여를 목적으로 사용되며, 광택도는 도료의 주요 성능 지표 중 하나이다.
    (2023년 제26회 52번 5번 선지 - 정답)

- year: "시설OX23"
  no: "53-1"
  type: ox
  question: 공간쌓기는 치장을 목적으로 벽면에 구멍을 규칙적으로 만들어 쌓는 벽돌 쌓기 방법이다.
  reference: 공동주택시설개론 | 조적공사
  correct: false
  explanation: |
    공간쌓기는 단열·방습을 위해 벽돌 사이에 공간을 두어 이중벽을 구성하는 방법이다.
    (2023년 제26회 53번 1번 선지 - 오답)

- year: "시설OX23"
  no: "53-2"
  type: ox
  question: 영롱쌓기는 치장을 목적으로 벽면에 구멍을 규칙적으로 만들어 쌓는 벽돌 쌓기 방법이다.
  reference: 공동주택시설개론 | 조적공사
  correct: true
  explanation: |
    영롱쌓기는 벽돌 사이에 규칙적인 구멍(개구부)을 만들어 장식적 효과와 통풍을 목적으로 한다.
    (2023년 제26회 53번 2번 선지 - 정답)

- year: "시설OX23"
  no: "53-3"
  type: ox
  question: 내화쌓기는 치장을 목적으로 벽면에 구멍을 규칙적으로 만들어 쌓는 벽돌 쌓기 방법이다.
  reference: 공동주택시설개론 | 조적공사
  correct: false
  explanation: |
    내화쌓기는 내화벽돌을 사용하여 고온에 견디도록 쌓는 방법으로 장식 목적이 아니다.
    (2023년 제26회 53번 3번 선지 - 오답)

- year: "시설OX23"
  no: "53-4"
  type: ox
  question: 불식쌓기는 치장을 목적으로 벽면에 구멍을 규칙적으로 만들어 쌓는 벽돌 쌓기 방법이다.
  reference: 공동주택시설개론 | 조적공사
  correct: false
  explanation: |
    불식쌓기(프랑스식)는 매 켜에 길이쌓기와 마구리쌓기를 교대로 배열하는 방법이다.
    (2023년 제26회 53번 4번 선지 - 오답)

- year: "시설OX23"
  no: "53-5"
  type: ox
  question: 영식쌓기는 치장을 목적으로 벽면에 구멍을 규칙적으로 만들어 쌓는 벽돌 쌓기 방법이다.
  reference: 공동주택시설개론 | 조적공사
  correct: false
  explanation: |
    영식쌓기(영국식)는 한 켜는 길이쌓기, 다음 켜는 마구리쌓기를 교대로 하는 방법이다.
    (2023년 제26회 53번 5번 선지 - 오답)

- year: "시설OX23"
  no: "54-1"
  type: ox
  question: 바닥크기 11.2m×6.4m, 타일크기 150×150mm, 줄눈 10mm, 2개소 조건에서 타일의 정미수량은 2,600매이다.
  reference: 공동주택시설개론 | 타일 적산
  correct: false
  explanation: |
    1매 배치 크기=(150+10)×(150+10)=0.0256m², 면적=11.2×6.4=71.68m²
    1개소 수량=71.68/0.0256=2,800매, 2개소=5,600매
    (2023년 제26회 54번 1번 선지 - 오답)

- year: "시설OX23"
  no: "54-2"
  type: ox
  question: 바닥크기 11.2m×6.4m, 타일크기 150×150mm, 줄눈 10mm, 2개소 조건에서 타일의 정미수량은 2,800매이다.
  reference: 공동주택시설개론 | 타일 적산
  correct: false
  explanation: |
    2,800매는 1개소의 수량이다. 2개소 전체 정미수량은 5,600매이다.
    (2023년 제26회 54번 2번 선지 - 오답)

- year: "시설OX23"
  no: "54-3"
  type: ox
  question: 바닥크기 11.2m×6.4m, 타일크기 150×150mm, 줄눈 10mm, 2개소 조건에서 타일의 정미수량은 5,200매이다.
  reference: 공동주택시설개론 | 타일 적산
  correct: false
  explanation: |
    정미수량은 5,600매이다. 5,200매는 줄눈간격을 잘못 적용했을 때 나오는 오답이다.
    (2023년 제26회 54번 3번 선지 - 오답)

- year: "시설OX23"
  no: "54-4"
  type: ox
  question: 바닥크기 11.2m×6.4m, 타일크기 150×150mm, 줄눈 10mm, 2개소 조건에서 타일의 정미수량은 5,600매이다.
  reference: 공동주택시설개론 | 타일 적산
  correct: true
  explanation: |
    1매 배치=(0.16×0.16)=0.0256m², 1개소=71.68/0.0256=2,800매, 2개소=5,600매
    (2023년 제26회 54번 4번 선지 - 정답)

- year: "시설OX23"
  no: "54-5"
  type: ox
  question: 바닥크기 11.2m×6.4m, 타일크기 150×150mm, 줄눈 10mm, 2개소 조건에서 타일의 정미수량은 6,800매이다.
  reference: 공동주택시설개론 | 타일 적산
  correct: false
  explanation: |
    정미수량은 5,600매이다. 6,800매는 배치 크기를 잘못 계산했을 때 나오는 오답이다.
    (2023년 제26회 54번 5번 선지 - 오답)

- year: "시설OX23"
  no: "55-1"
  type: ox
  question: 화재발생 시 지정된 시간 동안 철골 부재의 내력을 유지하기 위하여 내화피복을 실시한다.
  reference: 공동주택시설개론 | 내화피복
  correct: true
  explanation: |
    내화피복의 목적은 화재 시 철골 부재가 고온에서 강도 저하로 붕괴되지 않도록 일정 시간 보호하는 것이다.
    (2023년 제26회 55번 1번 선지 - 정답)

- year: "시설OX23"
  no: "55-2"
  type: ox
  question: 철골조 내화피복에서 성형판 붙임공법은 작업능률이 우수하나 재료 파손의 우려가 있다.
  reference: 공동주택시설개론 | 내화피복
  correct: true
  explanation: |
    성형판(보드) 붙임공법은 공장 제품을 현장에서 부착하여 능률이 좋으나, 충격에 의한 파손 우려가 있다.
    (2023년 제26회 55번 2번 선지 - 정답)

- year: "시설OX23"
  no: "55-3"
  type: ox
  question: 철골조 내화피복에서 뿜칠공법은 복잡한 형상에도 시공이 가능하며 균일한 피복두께의 확보가 용이하다.
  reference: 공동주택시설개론 | 내화피복
  correct: false
  explanation: |
    뿜칠공법은 복잡한 형상에 시공 가능하지만, 균일한 피복두께 확보가 어렵다는 단점이 있다.
    (2023년 제26회 55번 3번 선지 - 오답)

- year: "시설OX23"
  no: "55-4"
  type: ox
  question: 철골조 내화피복에서 타설공법은 거푸집을 설치하여 철골부재에 콘크리트 등을 타설하는 공법이다.
  reference: 공동주택시설개론 | 내화피복
  correct: true
  explanation: |
    타설공법은 거푸집으로 형틀을 만들고 내화 콘크리트 등을 타설하여 철골을 피복하는 방법이다.
    (2023년 제26회 55번 4번 선지 - 정답)

- year: "시설OX23"
  no: "55-5"
  type: ox
  question: 철골조 내화피복에서 미장공법은 시공면적 5m² 당 1개소 단위로 핀 등을 이용하여 두께를 확인한다.
  reference: 공동주택시설개론 | 내화피복
  correct: true
  explanation: |
    미장 내화피복 시 두께 관리를 위해 5m²당 1개소 이상 측정핀으로 두께를 확인한다.
    (2023년 제26회 55번 5번 선지 - 정답)

- year: "시설OX23"
  no: "56-1"
  type: ox
  question: 피봇 힌지(pivot hinge)는 문을 자동으로 닫히게 하는 경첩으로 중량의 자재문에 사용한다.
  reference: 공동주택시설개론 | 창호공사
  correct: false
  explanation: |
    피봇 힌지는 문 상하부에 설치하는 회전축 경첩으로 중량문에 사용하지만, 자동 닫힘 기능은 없다.
    자동 닫힘은 도어클로저(door check)의 기능이다.
    (2023년 제26회 56번 1번 선지 - 오답)

- year: "시설OX23"
  no: "56-2"
  type: ox
  question: 알루미늄 창호는 콘크리트나 모르타르에 직접적인 접촉을 피하는 것이 좋다.
  reference: 공동주택시설개론 | 창호공사
  correct: true
  explanation: |
    알루미늄은 알칼리성인 콘크리트·모르타르와 접촉 시 부식(이종금속 부식)이 발생하므로 절연 처리가 필요하다.
    (2023년 제26회 56번 2번 선지 - 정답)

- year: "시설OX23"
  no: "56-3"
  type: ox
  question: 도어스톱(door stop)은 벽 또는 문을 파손으로부터 보호하기 위하여 사용한다.
  reference: 공동주택시설개론 | 창호공사
  correct: true
  explanation: |
    도어스톱은 문이 과도하게 열릴 때 벽·바닥·문 손잡이 등을 충격으로부터 보호하는 장치이다.
    (2023년 제26회 56번 3번 선지 - 정답)

- year: "시설OX23"
  no: "56-4"
  type: ox
  question: 크레센트(crescent)는 미서기창과 오르내리창의 잠금장치이다.
  reference: 공동주택시설개론 | 창호공사
  correct: true
  explanation: |
    크레센트는 반달 모양의 잠금쇠로, 미서기창(슬라이딩)과 오르내리창에 사용되는 잠금장치이다.
    (2023년 제26회 56번 4번 선지 - 정답)

- year: "시설OX23"
  no: "56-5"
  type: ox
  question: 도어체크(door check)는 문짝과 문 위틀에 설치하여 자동으로 문을 닫히게 하는 장치이다.
  reference: 공동주택시설개론 | 창호공사
  correct: true
  explanation: |
    도어체크(도어클로저)는 유압을 이용하여 열린 문을 자동으로 천천히 닫히게 하는 장치이다.
    (2023년 제26회 56번 5번 선지 - 정답)

- year: "시설OX23"
  no: "57-1"
  type: ox
  question: 강화유리는 판유리를 연화점 이상으로 열처리 한 후 급랭한 것이다.
  reference: 공동주택시설개론 | 유리공사
  correct: true
  explanation: |
    강화유리는 판유리를 연화점(약 650℃) 이상으로 가열 후 급랭하여 표면에 압축응력을 형성한 것이다.
    (2023년 제26회 57번 1번 선지 - 정답)

- year: "시설OX23"
  no: "57-2"
  type: ox
  question: 복층유리는 단열, 보온, 방음, 결로 방지 효과가 우수하다.
  reference: 공동주택시설개론 | 유리공사
  correct: true
  explanation: |
    복층유리는 2장 이상의 유리 사이에 건조 공기층을 두어 단열·방음·결로 방지 성능이 뛰어나다.
    (2023년 제26회 57번 2번 선지 - 정답)

- year: "시설OX23"
  no: "57-3"
  type: ox
  question: 로이(Low-E)유리는 열적외선을 반사하는 은소재 도막을 코팅하여 단열효과를 극대화 한 것이다.
  reference: 공동주택시설개론 | 유리공사
  correct: true
  explanation: |
    Low-E 유리는 은(Ag) 계열 박막을 코팅하여 장파 적외선(열)을 반사하고 가시광선은 투과시킨다.
    (2023년 제26회 57번 3번 선지 - 정답)

- year: "시설OX23"
  no: "57-4"
  type: ox
  question: 접합유리는 유리사이에 접합필름을 삽입하여 파손 시 유리 파편의 비산을 방지한다.
  reference: 공동주택시설개론 | 유리공사
  correct: true
  explanation: |
    접합유리는 PVB 필름 등을 유리 사이에 삽입하여 파손 시 파편이 필름에 부착되어 비산을 방지한다.
    (2023년 제26회 57번 4번 선지 - 정답)

- year: "시설OX23"
  no: "57-5"
  type: ox
  question: 열선반사유리는 소량의 금속산화물을 첨가하여 적외선이 잘 투과되지 않는 성질을 갖는다.
  reference: 공동주택시설개론 | 유리공사
  correct: false
  explanation: |
    금속산화물을 유리 원료에 첨가하여 만드는 것은 열선흡수유리이다.
    열선반사유리는 유리 표면에 금속 산화물을 코팅(스퍼터링)하여 일사를 반사시킨다.
    (2023년 제26회 57번 5번 선지 - 오답)

- year: "시설OX23"
  no: "58-1"
  type: ox
  question: 기상조건은 방수층의 품질 및 성능에 큰 영향을 미치지 않는다.
  reference: 공동주택시설개론 | 방수공사
  correct: false
  explanation: |
    온도·습도·강우 등 기상조건은 방수재료의 경화·접착·품질에 직접적인 영향을 미친다.
    (2023년 제26회 58번 1번 선지 - 오답)

- year: "시설OX23"
  no: "58-2"
  type: ox
  question: 안방수 공법은 수압이 크고 긴 지하실 방수공사에 적합하다.
  reference: 공동주택시설개론 | 방수공사
  correct: false
  explanation: |
    수압이 크고 깊은 지하 방수에는 수압에 저항하는 바깥방수(외방수)가 적합하다.
    안방수는 수압이 작은 경우나 보수 목적에 주로 쓰인다.
    (2023년 제26회 58번 2번 선지 - 오답)

- year: "시설OX23"
  no: "58-3"
  type: ox
  question: 도막 방수공법은 이음매가 있어 일체성이 좋지 않다.
  reference: 공동주택시설개론 | 방수공사
  correct: false
  explanation: |
    도막 방수는 액상 재료를 바탕면에 도포하여 연속된 방수막을 형성하므로 이음매가 없어 일체성이 우수하다.
    (2023년 제26회 58번 3번 선지 - 오답)

- year: "시설OX23"
  no: "58-4"
  type: ox
  question: 아스팔트 프라이머는 방수층과 바탕면의 부착력을 증대시키는 역할을 한다.
  reference: 공동주택시설개론 | 방수공사
  correct: true
  explanation: |
    아스팔트 프라이머는 바탕면에 먼저 도포하여 아스팔트 방수층의 부착력을 향상시키는 프라이머이다.
    (2023년 제26회 58번 4번 선지 - 정답)

- year: "시설OX23"
  no: "58-5"
  type: ox
  question: 아스팔트 방수는 보호누름이 필요하지 않다.
  reference: 공동주택시설개론 | 방수공사
  correct: false
  explanation: |
    아스팔트 방수층은 자외선·충격에 취약하므로 콘크리트 보호누름이 반드시 필요하다.
    (2023년 제26회 58번 5번 선지 - 오답)

- year: "시설OX23"
  no: "59-1"
  type: ox
  question: 아스팔트 방수와 비교하여 시멘트 액체방수는 방수층의 신축성이 작다.
  reference: 공동주택시설개론 | 방수공사
  correct: true
  explanation: |
    시멘트 액체방수는 무기질 재료 특성상 신축성이 작아 균열이 발생하기 쉽다.
    (2023년 제26회 59번 1번 선지 - 정답)

- year: "시설OX23"
  no: "59-2"
  type: ox
  question: 아스팔트 방수와 비교하여 시멘트 액체방수는 결합부의 발견이 어렵다.
  reference: 공동주택시설개론 | 방수공사
  correct: false
  explanation: |
    시멘트 액체방수는 이음매가 없어 방수 결함(핀홀 등) 발견이 비교적 쉽다.
    결합부 발견이 어려운 것은 시트계 아스팔트 방수의 특징이다.
    (2023년 제26회 59번 2번 선지 - 오답)

- year: "시설OX23"
  no: "59-3"
  type: ox
  question: 아스팔트 방수와 비교하여 시멘트 액체방수는 공사비가 비교적 저렴하다.
  reference: 공동주택시설개론 | 방수공사
  correct: true
  explanation: |
    시멘트 액체방수는 재료비와 시공이 간단하여 아스팔트 방수에 비해 공사비가 저렴하다.
    (2023년 제26회 59번 3번 선지 - 정답)

- year: "시설OX23"
  no: "59-4"
  type: ox
  question: 아스팔트 방수와 비교하여 시멘트 액체방수는 시공에 소요되는 시간이 짧다.
  reference: 공동주택시설개론 | 방수공사
  correct: true
  explanation: |
    시멘트 액체방수는 도포 후 경화 시간이 짧아 공기 단축에 유리하다.
    (2023년 제26회 59번 4번 선지 - 정답)

- year: "시설OX23"
  no: "59-5"
  type: ox
  question: 아스팔트 방수와 비교하여 시멘트 액체방수는 균열의 발생빈도가 높다.
  reference: 공동주택시설개론 | 방수공사
  correct: true
  explanation: |
    시멘트 액체방수는 신축성이 낮아 구조체 균열 발생 시 방수층도 함께 균열될 가능성이 높다.
    (2023년 제26회 59번 5번 선지 - 정답)

- year: "시설OX23"
  no: "60-1"
  type: ox
  question: 콘크리트 벽돌 쌓기의 하루 쌓기 높이는 1.2m(18켜 정도)를 표준으로 하고 최대 1.5m(22켜 정도) 이하로 한다.
  reference: 공동주택시설개론 | 조적공사
  correct: true
  explanation: |
    콘크리트(시멘트) 벽돌 조적의 하루 쌓기 높이 기준: 표준 1.2m(18켜), 최대 1.5m(22켜).
    (2023년 제26회 60번 1번 선지 - 정답)

- year: "시설OX23"
  no: "60-2"
  type: ox
  question: 표준형 콘크리트 벽돌 크기는 210mm × 100mm × 60mm이다.
  reference: 공동주택시설개론 | 조적공사
  correct: false
  explanation: |
    표준형 벽돌(점토·콘크리트 공통) 크기는 190mm × 90mm × 57mm이다.
    (2023년 제26회 60번 2번 선지 - 오답)

- year: "시설OX23"
  no: "60-3"
  type: ox
  question: 내력 조적벽은 통줄눈으로 시공한다.
  reference: 공동주택시설개론 | 조적공사
  correct: false
  explanation: |
    내력벽은 통줄눈(수직 줄눈이 연속됨)을 피하고 막힌 줄눈(엇갈림)으로 시공하여 구조적 강도를 확보해야 한다.
    (2023년 제26회 60번 3번 선지 - 오답)

- year: "시설OX23"
  no: "60-4"
  type: ox
  question: 치장줄눈 파기는 줄눈 모르타르가 경화한 후 실시한다.
  reference: 공동주택시설개론 | 조적공사
  correct: false
  explanation: |
    치장줄눈 파기는 줄눈 모르타르가 완전히 경화되기 전(반경화 상태)에 실시해야 작업이 용이하다.
    (2023년 제26회 60번 4번 선지 - 오답)

- year: "시설OX23"
  no: "60-5"
  type: ox
  question: 콘크리트 벽돌 쌓기에서 줄눈의 표준 너비는 15mm로 한다.
  reference: 공동주택시설개론 | 조적공사
  correct: false
  explanation: |
    벽돌 줄눈의 표준 너비는 10mm이다.
    (2023년 제26회 60번 5번 선지 - 오답)

- year: "시설OX23"
  no: "61-1"
  type: ox
  question: 고가수조방식은 건물 내 모든 층의 위생기구에서 급수압력이 동일하다.
  reference: 공동주택시설개론 | 급수설비
  correct: false
  explanation: |
    고가수조방식은 수조와 각 층 위생기구의 높이 차이로 급수하므로, 층이 낮을수록 압력이 높다.
    (2023년 제26회 61번 1번 선지 - 오답)

- year: "시설OX23"
  no: "61-2"
  type: ox
  question: 펌프직송방식은 단수 시에도 지수조에 남은 양만큼 급수가 가능하다.
  reference: 공동주택시설개론 | 급수설비
  correct: true
  explanation: |
    펌프직송방식은 지하 저수조(지수조)에서 펌프로 직접 가압 공급하므로, 단수 시 저수조 잔수만큼 급수된다.
    (2023년 제26회 61번 2번 선지 - 정답)

- year: "시설OX23"
  no: "61-3"
  type: ox
  question: 펌프직송방식은 급수설비로 인한 옥상층의 하중을 고려할 필요가 없다.
  reference: 공동주택시설개론 | 급수설비
  correct: true
  explanation: |
    펌프직송방식은 옥상 고가수조가 없으므로 옥상층 추가 하중(수조 자중+물 무게)을 고려하지 않아도 된다.
    (2023년 제26회 61번 3번 선지 - 정답)

- year: "시설OX23"
  no: "61-4"
  type: ox
  question: 고가수조방식은 타 급수방식에 비해 수질오염 가능성이 높다.
  reference: 공동주택시설개론 | 급수설비
  correct: true
  explanation: |
    고가수조는 옥외에 노출되어 조류·먼지·이물질 등에 의한 수질오염 가능성이 상대적으로 높다.
    (2023년 제26회 61번 4번 선지 - 정답)

- year: "시설OX23"
  no: "61-5"
  type: ox
  question: 수도직결방식은 수도 본관의 압력에 따라 급수압이 변한다.
  reference: 공동주택시설개론 | 급수설비
  correct: true
  explanation: |
    수도직결방식은 별도의 가압 없이 본관 수압에 의존하므로 본관 압력 변동이 급수압에 직접 영향을 미친다.
    (2023년 제26회 61번 5번 선지 - 정답)

- year: "시설OX23"
  no: "62-1"
  type: ox
  question: 흡입양정을 크게 할수록 공동현상(cavitation) 방지에 유리하다.
  reference: 공동주택시설개론 | 급수설비
  correct: false
  explanation: |
    흡입양정이 클수록 펌프 흡입 측 압력이 낮아져 공동현상이 발생하기 쉽다. 방지를 위해 흡입양정을 작게 해야 한다.
    (2023년 제26회 62번 1번 선지 - 오답)

- year: "시설OX23"
  no: "62-2"
  type: ox
  question: 펌프의 실양정은 흡입양정, 토출양정, 배관 손실수두의 합이다.
  reference: 공동주택시설개론 | 급수설비
  correct: false
  explanation: |
    실양정 = 흡입양정 + 토출양정. 배관 손실수두까지 포함한 것은 전양정(total head)이다.
    (2023년 제26회 62번 2번 선지 - 오답)

- year: "시설OX23"
  no: "62-3"
  type: ox
  question: 서징현상(surging)을 방지하기 위해 관로에 있는 불필요한 잔류 공기를 제거한다.
  reference: 공동주택시설개론 | 급수설비
  correct: true
  explanation: |
    관로 내 공기가 남아있으면 펌프 맥동(서징)을 유발할 수 있으므로 에어밴트 등으로 공기를 제거한다.
    (2023년 제26회 62번 3번 선지 - 정답)

- year: "시설OX23"
  no: "62-4"
  type: ox
  question: 펌프의 전양정은 펌프의 회전수에 반비례한다.
  reference: 공동주택시설개론 | 급수설비
  correct: false
  explanation: |
    펌프 상사법칙에 의해 전양정은 회전수의 제곱에 비례한다(H∝N²).
    (2023년 제26회 62번 4번 선지 - 오답)

- year: "시설OX23"
  no: "62-5"
  type: ox
  question: 펌프의 회전수를 2배로 하면 펌프의 축동력은 4배가 된다.
  reference: 공동주택시설개론 | 급수설비
  correct: false
  explanation: |
    펌프 상사법칙에서 축동력은 회전수의 세제곱에 비례한다(P∝N³). 2배 회전수 → 8배 축동력.
    (2023년 제26회 62번 5번 선지 - 오답)

- year: "시설OX23"
  no: "63-가"
  type: ox
  question: 순수한 물은 1기압 하에서 4℃일 때 밀도가 가장 작다.
  reference: 공동주택시설개론 | 건축설비 기초
  correct: false
  explanation: |
    순수한 물은 4℃에서 밀도가 최대(1,000 kg/m³)이며, 온도가 높아지거나 낮아질수록 밀도가 작아진다.
    (2023년 제26회 63번 가 항목 - 정답에 미포함)

- year: "시설OX23"
  no: "63-나"
  type: ox
  question: 정지해 있는 물에서 임의의 점의 압력은 모든 방향으로 같고 수면으로부터 깊이에 비례한다.
  reference: 공동주택시설개론 | 건축설비 기초
  correct: true
  explanation: |
    파스칼의 원리: 정지 유체의 압력은 모든 방향으로 동일하며, 정수압은 깊이(수두)에 비례한다.
    (2023년 제26회 63번 나 항목 - 정답에 포함)

- year: "시설OX23"
  no: "63-다"
  type: ox
  question: 배관에 흐르는 물의 마찰손실수두는 관의 길이와 마찰계수에 비례하고 유속의 제곱에 비례한다.
  reference: 공동주택시설개론 | 건축설비 기초
  correct: true
  explanation: |
    다르시-바이스바흐 공식: h_f = f(L/D)(v²/2g). 마찰계수(f), 관 길이(L), 유속 제곱(v²)에 비례한다.
    (2023년 제26회 63번 다 항목 - 정답에 포함)

- year: "시설OX23"
  no: "63-라"
  type: ox
  question: 관경이 달라지는 수평관 속에서 물이 정상 흐름을 할 때, 관경이 클수록 유속이 느려진다.
  reference: 공동주택시설개론 | 건축설비 기초
  correct: true
  explanation: |
    연속방정식(Q = A·v): 유량이 일정할 때 단면적이 크면(관경이 크면) 유속은 작아진다.
    (2023년 제26회 63번 라 항목 - 정답에 포함)

- year: "시설OX23"
  no: "64-1"
  type: ox
  question: 수조의 급수 유입구와 유출구 사이의 거리는 가능한 한 짧게 하여 정체에 의한 오염이 발생하지 않도록 한다.
  reference: 공동주택시설개론 | 급수설비
  correct: false
  explanation: |
    유입구와 유출구를 가능한 한 멀리 배치하여 수조 내 물이 골고루 순환되도록 해야 정체를 방지할 수 있다.
    (2023년 제26회 64번 1번 선지 - 오답)

- year: "시설OX23"
  no: "64-2"
  type: ox
  question: 크로스 커넥션이 발생하지 않도록 급수배관을 한다.
  reference: 공동주택시설개론 | 급수설비
  correct: true
  explanation: |
    크로스 커넥션(상수도와 오염 배관의 연결)은 역류에 의한 수질오염을 유발하므로 반드시 차단해야 한다.
    (2023년 제26회 64번 2번 선지 - 정답)

- year: "시설OX23"
  no: "64-3"
  type: ox
  question: 수조 및 배관류와 같은 자재는 내식성 재료를 사용한다.
  reference: 공동주택시설개론 | 급수설비
  correct: true
  explanation: |
    내식성 재료 사용으로 배관·수조 부식에 따른 금속 이온 용출 등의 수질오염을 방지한다.
    (2023년 제26회 64번 3번 선지 - 정답)

- year: "시설OX23"
  no: "64-4"
  type: ox
  question: 건축물의 땅밑에 지수조를 설치하는 경우에는 분뇨·쓰레기 등의 유해물질로부터 5m 이상 띄워서 설치한다.
  reference: 공동주택시설개론 | 급수설비
  correct: true
  explanation: |
    음용수 저수조는 오염원(분뇨처리시설, 쓰레기 등)으로부터 수평거리 5m 이상 이격하도록 규정되어 있다.
    (2023년 제26회 64번 4번 선지 - 정답)

- year: "시설OX23"
  no: "64-5"
  type: ox
  question: 일시적인 부압으로 역류가 발생하지 않도록 세면기에는 토수구 공간을 둔다.
  reference: 공동주택시설개론 | 급수설비
  correct: true
  explanation: |
    토수구 공간(air gap)은 역사이펀 작용에 의한 오수 역류를 방지하는 가장 확실한 방법이다.
    (2023년 제26회 64번 5번 선지 - 정답)

- year: "시설OX23"
  no: "65-1"
  type: ox
  question: 열관류율을 0.25에서 0.16 W/m²·K로 낮추기 위해 추가해야 할 단열재(열전도율 0.04 W/m·K)의 최소 두께는 25mm이다.
  reference: 공동주택시설개론 | 단열설비
  correct: false
  explanation: |
    추가 열저항=1/0.16-1/0.25=2.25 m²·K/W, 두께=2.25×0.04=0.09m=90mm
    (2023년 제26회 65번 1번 선지 - 오답)

- year: "시설OX23"
  no: "65-2"
  type: ox
  question: 열관류율을 0.25에서 0.16 W/m²·K로 낮추기 위해 추가해야 할 단열재(열전도율 0.04 W/m·K)의 최소 두께는 30mm이다.
  reference: 공동주택시설개론 | 단열설비
  correct: false
  explanation: |
    추가 열저항=2.25 m²·K/W, 두께=2.25×0.04=90mm. 30mm는 오답이다.
    (2023년 제26회 65번 2번 선지 - 오답)

- year: "시설OX23"
  no: "65-3"
  type: ox
  question: 열관류율을 0.25에서 0.16 W/m²·K로 낮추기 위해 추가해야 할 단열재(열전도율 0.04 W/m·K)의 최소 두께는 60mm이다.
  reference: 공동주택시설개론 | 단열설비
  correct: false
  explanation: |
    추가 열저항=2.25 m²·K/W, 두께=2.25×0.04=90mm. 60mm는 오답이다.
    (2023년 제26회 65번 3번 선지 - 오답)

- year: "시설OX23"
  no: "65-4"
  type: ox
  question: 열관류율을 0.25에서 0.16 W/m²·K로 낮추기 위해 추가해야 할 단열재(열전도율 0.04 W/m·K)의 최소 두께는 90mm이다.
  reference: 공동주택시설개론 | 단열설비
  correct: true
  explanation: |
    추가 열저항=1/0.16-1/0.25=6.25-4.0=2.25 m²·K/W
    두께=2.25×0.04=0.09m=90mm
    (2023년 제26회 65번 4번 선지 - 정답)

- year: "시설OX23"
  no: "65-5"
  type: ox
  question: 열관류율을 0.25에서 0.16 W/m²·K로 낮추기 위해 추가해야 할 단열재(열전도율 0.04 W/m·K)의 최소 두께는 120mm이다.
  reference: 공동주택시설개론 | 단열설비
  correct: false
  explanation: |
    추가 열저항=2.25 m²·K/W, 두께=2.25×0.04=90mm. 120mm는 과다 산출된 오답이다.
    (2023년 제26회 65번 5번 선지 - 오답)

- year: "시설OX23"
  no: "66-1"
  type: ox
  question: 스위블 조인트는 배관의 신축에 대응하기 위해 설치하는 이음쇠이다.
  reference: 공동주택시설개론 | 배관설비
  correct: true
  explanation: |
    스위블 조인트는 나사 회전을 이용하여 배관의 열팽창·수축에 대응하는 신축 이음쇠이다.
    (2023년 제26회 66번 1번 선지 - 정답)

- year: "시설OX23"
  no: "66-2"
  type: ox
  question: 컨트롤 조인트는 배관의 신축에 대응하기 위해 설치하는 이음쇠이다.
  reference: 공동주택시설개론 | 배관설비
  correct: false
  explanation: |
    컨트롤 조인트는 콘크리트 구조물의 균열 제어를 위한 줄눈이며, 배관 신축 이음쇠가 아니다.
    (2023년 제26회 66번 2번 선지 - 오답)

- year: "시설OX23"
  no: "66-3"
  type: ox
  question: 신축곡관은 배관의 신축에 대응하기 위해 설치하는 이음쇠이다.
  reference: 공동주택시설개론 | 배관설비
  correct: true
  explanation: |
    신축곡관(expansion loop)은 배관을 U자 또는 Ω자로 구부려 열팽창을 흡수하는 신축 이음이다.
    (2023년 제26회 66번 3번 선지 - 정답)

- year: "시설OX23"
  no: "66-4"
  type: ox
  question: 슬리브형 조인트는 배관의 신축에 대응하기 위해 설치하는 이음쇠이다.
  reference: 공동주택시설개론 | 배관설비
  correct: true
  explanation: |
    슬리브형(sleeve type) 신축 이음은 내관이 외관 속으로 슬라이딩하며 배관 신축을 흡수한다.
    (2023년 제26회 66번 4번 선지 - 정답)

- year: "시설OX23"
  no: "66-5"
  type: ox
  question: 벨로즈형 조인트는 배관의 신축에 대응하기 위해 설치하는 이음쇠이다.
  reference: 공동주택시설개론 | 배관설비
  correct: true
  explanation: |
    벨로즈형(bellows type) 신축 이음은 주름관(벨로즈)의 신축으로 배관의 열변형을 흡수한다.
    (2023년 제26회 66번 5번 선지 - 정답)

- year: "시설OX23"
  no: "67-1"
  type: ox
  question: 증기난방에서 기계환수식은 응축수 탱크에 모인 물을 응축수 펌프로 보일러에 공급하는 방법이다.
  reference: 공동주택시설개론 | 난방설비
  correct: true
  explanation: |
    기계환수식은 응축수를 탱크에 모은 후 펌프로 보일러에 강제 순환시키는 방식이다.
    (2023년 제26회 67번 1번 선지 - 정답)

- year: "시설OX23"
  no: "67-2"
  type: ox
  question: 증기트랩의 기계식 트랩은 플로트트랩을 포함한다.
  reference: 공동주택시설개론 | 난방설비
  correct: true
  explanation: |
    기계식 트랩은 부력(플로트)을 이용하여 작동하며, 플로트트랩과 버킷트랩이 대표적이다.
    (2023년 제26회 67번 2번 선지 - 정답)

- year: "시설OX23"
  no: "67-3"
  type: ox
  question: 증기배관에서 건식환수배관방식은 환수관이 보일러 수면보다 위에 위치한다.
  reference: 공동주택시설개론 | 난방설비
  correct: true
  explanation: |
    건식환수식은 환수관이 보일러 수면보다 높은 위치에 있어 배관 내 증기·공기가 함께 흐른다.
    (2023년 제26회 67번 3번 선지 - 정답)

- year: "시설OX23"
  no: "67-4"
  type: ox
  question: 관경결정법에서 마찰저항에 의한 압력손실은 유체밀도에 비례한다.
  reference: 공동주택시설개론 | 난방설비
  correct: true
  explanation: |
    배관 마찰손실 압력은 유체 밀도에 비례한다(다르시-바이스바흐 방정식 기반).
    (2023년 제26회 67번 4번 선지 - 정답)

- year: "시설OX23"
  no: "67-5"
  type: ox
  question: 동일 방열량에 대하여 바닥복사난방은 대류난방보다 실의 평균온도가 높기 때문에 손실열량이 많다.
  reference: 공동주택시설개론 | 난방설비
  correct: false
  explanation: |
    바닥복사난방은 낮은 복사면 온도로도 쾌적감을 달성하므로 실 평균온도가 대류난방보다 낮아 손실열량이 적다.
    (2023년 제26회 67번 5번 선지 - 오답)

- year: "시설OX23"
  no: "68-1"
  type: ox
  question: 방열기 밸브는 증기 또는 온수에 사용된다.
  reference: 공동주택시설개론 | 난방설비 부속기기
  correct: true
  explanation: |
    방열기 밸브는 방열기 입구에 설치하여 증기·온수 유량을 조절하는 밸브이다.
    (2023년 제26회 68번 1번 선지 - 정답)

- year: "시설OX23"
  no: "68-2"
  type: ox
  question: 공기빼기 밸브는 증기 또는 온수에 사용된다.
  reference: 공동주택시설개론 | 난방설비 부속기기
  correct: true
  explanation: |
    공기빼기 밸브(에어밴트)는 배관·방열기 내 공기를 자동 또는 수동으로 배출한다.
    (2023년 제26회 68번 2번 선지 - 정답)

- year: "시설OX23"
  no: "68-3"
  type: ox
  question: 리턴콕(return cock)은 온수의 유량을 조절하는 밸브이다.
  reference: 공동주택시설개론 | 난방설비 부속기기
  correct: true
  explanation: |
    리턴콕은 방열기 환수 측에 설치하여 온수 유량을 조절하고 방열기 분리 시 차단 역할을 한다.
    (2023년 제26회 68번 3번 선지 - 정답)

- year: "시설OX23"
  no: "68-4"
  type: ox
  question: 2중 서비스 밸브는 방열기 밸브와 열동트랩을 조합한 구조이다.
  reference: 공동주택시설개론 | 난방설비 부속기기
  correct: true
  explanation: |
    2중 서비스 밸브는 방열기 밸브와 증기트랩(열동식)이 일체화된 구조이다.
    (2023년 제26회 68번 4번 선지 - 정답)

- year: "시설OX23"
  no: "68-5"
  type: ox
  question: 버킷트랩은 증기와 응축수의 온도 및 엔탈피 차이를 이용하여 응축수를 배출하는 방식이다.
  reference: 공동주택시설개론 | 난방설비 부속기기
  correct: false
  explanation: |
    버킷트랩은 응축수의 부력(float 원리)을 이용한 기계식 트랩이다.
    온도·엔탈피 차이를 이용하는 것은 바이메탈·벨로즈 방식의 열동트랩이다.
    (2023년 제26회 68번 5번 선지 - 오답)

- year: "시설OX23"
  no: "69-가"
  type: ox
  question: 보일러 정격출력은 난방부하, 급탕부하, 예열부하의 합이다.
  reference: 공동주택시설개론 | 보일러설비
  correct: false
  explanation: |
    보일러 정격출력 = 난방부하 + 급탕부하 + 배관부하. 예열부하가 아닌 배관부하가 포함된다.
    (2023년 제26회 69번 가 항목 - 정답에 미포함)

- year: "시설OX23"
  no: "69-나"
  type: ox
  question: 보일러 1마력은 1시간에 100℃의 물 15.65kg을 증기로 증발시킬 수 있는 능력을 말한다.
  reference: 공동주택시설개론 | 보일러설비
  correct: true
  explanation: |
    보일러 마력(BHP) 정의: 1시간에 100℃ 물 15.65kg을 증기로 증발시키는 능력 (= 약 8.44 kW).
    (2023년 제26회 69번 나 항목 - 정답에 포함)

- year: "시설OX23"
  no: "69-다"
  type: ox
  question: 저위발열량은 연소직전 상변화에 포함되는 증발잠열을 포함한 열량을 말한다.
  reference: 공동주택시설개론 | 보일러설비
  correct: false
  explanation: |
    증발잠열을 포함한 것은 고위발열량(총발열량)이다.
    저위발열량(진발열량)은 연소 시 발생하는 수증기의 잠열을 제외한 열량이다.
    (2023년 제26회 69번 다 항목 - 정답에 미포함)

- year: "시설OX23"
  no: "69-라"
  type: ox
  question: 이코노마이저(economizer)는 에너지 절약을 위하여 배열에서 회수된 열을 급수 예열에 이용하는 장치이다.
  reference: 공동주택시설개론 | 보일러설비
  correct: true
  explanation: |
    이코노마이저는 보일러 배기가스의 폐열을 회수하여 급수를 예열함으로써 연료를 절약하는 장치이다.
    (2023년 제26회 69번 라 항목 - 정답에 포함)

- year: "시설OX23"
  no: "70-1"
  type: ox
  question: 이산화탄소소화설비는 소방시설법상 소화활동설비에 해당한다.
  reference: 공동주택시설개론 | 소방시설법
  correct: false
  explanation: |
    이산화탄소소화설비는 소화설비에 해당한다. 소화활동설비는 제연·연결송수관·연결살수·비상콘센트·무선통신보조 등이다.
    (2023년 제26회 70번 1번 선지 - 오답)

- year: "시설OX23"
  no: "70-2"
  type: ox
  question: 비상방송설비는 소방시설법상 소화활동설비에 해당한다.
  reference: 공동주택시설개론 | 소방시설법
  correct: false
  explanation: |
    비상방송설비는 경보설비에 해당한다.
    (2023년 제26회 70번 2번 선지 - 오답)

- year: "시설OX23"
  no: "70-3"
  type: ox
  question: 상수도소화용수설비는 소방시설법상 소화활동설비에 해당한다.
  reference: 공동주택시설개론 | 소방시설법
  correct: false
  explanation: |
    상수도소화용수설비는 소화용수설비에 해당한다.
    (2023년 제26회 70번 3번 선지 - 오답)

- year: "시설OX23"
  no: "70-4"
  type: ox
  question: 자동식사이렌설비는 소방시설법상 소화활동설비에 해당한다.
  reference: 공동주택시설개론 | 소방시설법
  correct: false
  explanation: |
    자동식사이렌설비는 경보설비에 해당한다.
    (2023년 제26회 70번 4번 선지 - 오답)

- year: "시설OX23"
  no: "70-5"
  type: ox
  question: 무선통신보조설비는 소방시설법상 소화활동설비에 해당한다.
  reference: 공동주택시설개론 | 소방시설법
  correct: true
  explanation: |
    무선통신보조설비는 소화활동설비에 해당하며, 소방대원의 무선통신을 지원하기 위해 설치한다.
    (2023년 제26회 70번 5번 선지 - 정답)

- year: "시설OX23"
  no: "71-1"
  type: ox
  question: 충압펌프란 배관 내 압력손실에 따른 주펌프의 빈번한 기동을 방지하기 위하여 충압 역할을 하는 펌프를 말한다.
  reference: 공동주택시설개론 | 소방설비
  correct: true
  explanation: |
    충압펌프(보조펌프)는 평상시 배관 압력을 유지하여 소화 주펌프의 불필요한 기동을 방지한다.
    (2023년 제26회 71번 1번 선지 - 정답)

- year: "시설OX23"
  no: "71-2"
  type: ox
  question: 건식스프링클러헤드란 물과 오리피스가 분리되어 동파를 방지할 수 있는 스프링클러헤드를 말한다.
  reference: 공동주택시설개론 | 소방설비
  correct: true
  explanation: |
    건식 헤드는 물이 헤드 오리피스까지 차 있지 않아 동파 우려 장소에 적합하다.
    (2023년 제26회 71번 2번 선지 - 정답)

- year: "시설OX23"
  no: "71-3"
  type: ox
  question: 유수검지장치란 유수현상을 자동적으로 검지하여 신호 또는 경보를 발하는 장치를 말한다.
  reference: 공동주택시설개론 | 소방설비
  correct: true
  explanation: |
    유수검지장치(알람밸브)는 스프링클러 헤드 개방 시 물 흐름을 감지하여 경보를 발신한다.
    (2023년 제26회 71번 3번 선지 - 정답)

- year: "시설OX23"
  no: "71-4"
  type: ox
  question: 가지배관이란 스프링클러 헤드가 설치되어 있는 배관을 말한다.
  reference: 공동주택시설개론 | 소방설비
  correct: true
  explanation: |
    가지배관은 교차배관에서 분기되어 스프링클러 헤드가 직접 설치되는 배관이다.
    (2023년 제26회 71번 4번 선지 - 정답)

- year: "시설OX23"
  no: "71-5"
  type: ox
  question: 체절운전이란 펌프의 성능시험을 목적으로 펌프 토출측의 개폐밸브를 개방한 상태에서 펌프를 운전하는 것을 말한다.
  reference: 공동주택시설개론 | 소방설비
  correct: false
  explanation: |
    체절운전은 토출측 개폐밸브를 완전히 폐쇄(차단)한 상태에서 펌프를 운전하는 성능시험 방법이다.
    (2023년 제26회 71번 5번 선지 - 오답)

- year: "시설OX23"
  no: "72-1"
  type: ox
  question: 수도법령상 일반 수도꼭지의 최대토수유량 절수기준은 공급수압 98kPa에서 1분당 6리터 이하이다.
  reference: 공동주택시설개론 | 수도법 절수설비
  correct: true
  explanation: |
    수도꼭지(일반) 절수기준: 98kPa에서 최대토수유량 6L/분 이하.
    (2023년 제26회 72번 정답 ㄱ=6)

- year: "시설OX23"
  no: "72-2"
  type: ox
  question: 수도법령상 공중용 화장실에 설치하는 수도꼭지의 최대토수유량 절수기준은 1분당 5리터 이하이다.
  reference: 공동주택시설개론 | 수도법 절수설비
  correct: true
  explanation: |
    공중용 화장실 수도꼭지의 절수 최대토수유량 기준은 5L/분 이하로, 일반(6L)보다 엄격하다.
    (2023년 제26회 72번 정답 ㄴ=5)

- year: "시설OX23"
  no: "72-3"
  type: ox
  question: 수도법령상 샤워용 수도꼭지의 최대토수유량 절수기준은 1분당 7.5리터 이하이다.
  reference: 공동주택시설개론 | 수도법 절수설비
  correct: true
  explanation: |
    샤워용 수도꼭지의 절수 최대토수유량 기준은 7.5L/분 이하이다.
    (2023년 제26회 72번 정답 ㄷ=7.5)

- year: "시설OX23"
  no: "72-4"
  type: ox
  question: 수도법령상 일반 수도꼭지의 최대토수유량 절수기준은 공급수압 98kPa에서 1분당 5리터 이하이다.
  reference: 공동주택시설개론 | 수도법 절수설비
  correct: false
  explanation: |
    일반 수도꼭지 기준은 6L/분 이하이다. 5L/분은 공중용 화장실 기준이다.
    (2023년 제26회 72번 오답 선지)

- year: "시설OX23"
  no: "72-5"
  type: ox
  question: 수도법령상 샤워용 수도꼭지의 최대토수유량 절수기준은 1분당 8.5리터 이하이다.
  reference: 공동주택시설개론 | 수도법 절수설비
  correct: false
  explanation: |
    샤워용 기준은 7.5L/분 이하이다. 8.5L/분은 오답이다.
    (2023년 제26회 72번 오답 선지)

- year: "시설OX23"
  no: "73-1"
  type: ox
  question: 외부에 개방되는 통기관의 말단은 인접건물의 문, 개폐 창문과 인접하지 않아야 한다.
  reference: 공동주택시설개론 | 배수·통기설비
  correct: true
  explanation: |
    통기관 말단에서 나오는 하수가스가 건물 내부로 유입되지 않도록 개구부와 이격해야 한다.
    (2023년 제26회 73번 1번 선지 - 정답)

- year: "시설OX23"
  no: "73-2"
  type: ox
  question: 결합통기관은 배수수직관과 통기수직관을 연결하는 통기관이다.
  reference: 공동주택시설개론 | 배수·통기설비
  correct: true
  explanation: |
    결합통기관(yoke vent)은 고층 건물에서 배수 수직관과 통기 수직관을 일정 층마다 연결하여 압력을 균형 있게 유지한다.
    (2023년 제26회 73번 2번 선지 - 정답)

- year: "시설OX23"
  no: "73-3"
  type: ox
  question: 각개통기관의 수직올림위치는 동수구배선보다 아래에 위치시켜 흐름이 원활하도록 하여야 한다.
  reference: 공동주택시설개론 | 배수·통기설비
  correct: false
  explanation: |
    각개통기관의 수직올림 위치는 동수구배선(최고 수면선)보다 위에 위치시켜야 오수가 통기관으로 역류하지 않는다.
    (2023년 제26회 73번 3번 선지 - 오답)

- year: "시설OX23"
  no: "73-4"
  type: ox
  question: 통기수직관은 빗물수직관과 연결해서는 안 된다.
  reference: 공동주택시설개론 | 배수·통기설비
  correct: true
  explanation: |
    통기수직관과 빗물수직관을 연결하면 하수가스가 빗물 계통으로 유입될 수 있으므로 분리해야 한다.
    (2023년 제26회 73번 4번 선지 - 정답)

- year: "시설OX23"
  no: "73-5"
  type: ox
  question: 각개통기방식은 기구의 넘침면보다 15cm 정도 위에서 통기수평지관과 접속시킨다.
  reference: 공동주택시설개론 | 배수·통기설비
  correct: true
  explanation: |
    각개통기관은 위생기구 넘침선(overflow line)보다 15cm 이상 높은 위치에서 통기 수평지관에 접속한다.
    (2023년 제26회 73번 5번 선지 - 정답)

- year: "시설OX23"
  no: "74-1"
  type: ox
  question: 무인택배함의 설치수량은 소형주택의 경우 세대수의 약 15~20% 정도 설치할 것을 권장한다.
  reference: 공동주택시설개론 | 지능형 홈네트워크
  correct: false
  explanation: |
    무인택배함 권장 설치 수량은 소형주택 기준 세대수의 약 20~25% 수준이다.
    (2023년 제26회 74번 1번 선지 - 오답)

- year: "시설OX23"
  no: "74-2"
  type: ox
  question: 단지네트워크장비는 집중구내통신실 또는 통신배관실에 설치하여야 한다.
  reference: 공동주택시설개론 | 지능형 홈네트워크
  correct: true
  explanation: |
    지능형 홈네트워크 설비 기준에 따라 단지네트워크장비는 집중구내통신실 또는 통신배관실에 설치한다.
    (2023년 제26회 74번 2번 선지 - 정답)

- year: "시설OX23"
  no: "74-3"
  type: ox
  question: 홈네트워크 사용기기의 예비부품은 내구연한을 고려하고, 3% 이상 5년간 확보할 것을 권장한다.
  reference: 공동주택시설개론 | 지능형 홈네트워크
  correct: false
  explanation: |
    홈네트워크 사용기기 예비부품 권장 기준은 5% 이상 10년간 확보이다.
    (2023년 제26회 74번 3번 선지 - 오답)

- year: "시설OX23"
  no: "74-4"
  type: ox
  question: 전자출입시스템의 접지단자는 프레임 외부에 설치하여야 한다.
  reference: 공동주택시설개론 | 지능형 홈네트워크
  correct: false
  explanation: |
    전자출입시스템의 접지단자는 프레임 내부에 설치하여야 한다.
    (2023년 제26회 74번 4번 선지 - 오답)

- year: "시설OX23"
  no: "74-5"
  type: ox
  question: 차수관 또는 차수막을 설치하지 아니한 경우, 통신배관실은 외부의 먼지·물 등이 들어오지 않도록 30mm 이상의 문턱을 설치하여야 한다.
  reference: 공동주택시설개론 | 지능형 홈네트워크
  correct: false
  explanation: |
    차수관·차수막 미설치 시 통신배관실 문턱 기준은 50mm 이상이다.
    (2023년 제26회 74번 5번 선지 - 오답)

- year: "시설OX23"
  no: "75-가"
  type: ox
  question: 무인택배시스템은 지능형 홈네트워크 설비 기준상 홈네트워크 사용기기에 해당한다.
  reference: 공동주택시설개론 | 지능형 홈네트워크
  correct: true
  explanation: |
    무인택배시스템은 홈네트워크 사용기기(세대 외부 기기)에 해당한다.
    (2023년 제26회 75번 가 항목 - 정답에 포함)

- year: "시설OX23"
  no: "75-나"
  type: ox
  question: 홈게이트웨이는 지능형 홈네트워크 설비 기준상 홈네트워크 사용기기에 해당한다.
  reference: 공동주택시설개론 | 지능형 홈네트워크
  correct: false
  explanation: |
    홈게이트웨이는 홈네트워크 장비(세대 내 네트워크 제어 장치)에 해당하며, 사용기기가 아니다.
    (2023년 제26회 75번 나 항목 - 정답에 미포함)

- year: "시설OX23"
  no: "75-다"
  type: ox
  question: 차량출입시스템은 지능형 홈네트워크 설비 기준상 홈네트워크 사용기기에 해당한다.
  reference: 공동주택시설개론 | 지능형 홈네트워크
  correct: true
  explanation: |
    차량출입시스템은 홈네트워크 사용기기에 해당한다.
    (2023년 제26회 75번 다 항목 - 정답에 포함)

- year: "시설OX23"
  no: "75-라"
  type: ox
  question: 감지기는 지능형 홈네트워크 설비 기준상 홈네트워크 사용기기에 해당한다.
  reference: 공동주택시설개론 | 지능형 홈네트워크
  correct: true
  explanation: |
    감지기(화재·가스 등)는 홈네트워크 사용기기에 해당한다.
    (2023년 제26회 75번 라 항목 - 정답에 포함)

- year: "시설OX23"
  no: "75-마"
  type: ox
  question: 세대단말기는 지능형 홈네트워크 설비 기준상 홈네트워크 사용기기에 해당한다.
  reference: 공동주택시설개론 | 지능형 홈네트워크
  correct: false
  explanation: |
    세대단말기는 홈네트워크 장비에 해당하며, 사용기기가 아니다.
    (2023년 제26회 75번 마 항목 - 정답에 미포함)

- year: "시설OX23"
  no: "75-바"
  type: ox
  question: 원격검침시스템은 지능형 홈네트워크 설비 기준상 홈네트워크 사용기기에 해당한다.
  reference: 공동주택시설개론 | 지능형 홈네트워크
  correct: true
  explanation: |
    원격검침시스템은 홈네트워크 사용기기에 해당한다.
    (2023년 제26회 75번 바 항목 - 정답에 포함)

- year: "시설OX23"
  no: "76-1"
  type: ox
  question: 체크 밸브는 배관 내 유체의 역류를 방지하기 위하여 설치하는 배관부속이다.
  reference: 공동주택시설개론 | 배관설비
  correct: true
  explanation: |
    체크 밸브(역지 밸브)는 유체를 한 방향으로만 흐르게 하여 역류를 방지한다.
    (2023년 제26회 76번 1번 선지 - 정답)

- year: "시설OX23"
  no: "76-2"
  type: ox
  question: 게이트 밸브는 배관 내 유체의 역류를 방지하기 위하여 설치하는 배관부속이다.
  reference: 공동주택시설개론 | 배관설비
  correct: false
  explanation: |
    게이트 밸브(슬루스 밸브)는 유체의 단속(개폐)에 사용하며, 역류 방지 기능은 없다.
    (2023년 제26회 76번 2번 선지 - 오답)

- year: "시설OX23"
  no: "76-3"
  type: ox
  question: 스트레이너는 배관 내 유체의 역류를 방지하기 위하여 설치하는 배관부속이다.
  reference: 공동주택시설개론 | 배관설비
  correct: false
  explanation: |
    스트레이너는 배관 내 이물질을 걸러내는 여과기이며, 역류 방지 기능은 없다.
    (2023년 제26회 76번 3번 선지 - 오답)

- year: "시설OX23"
  no: "76-4"
  type: ox
  question: 글로브 밸브는 배관 내 유체의 역류를 방지하기 위하여 설치하는 배관부속이다.
  reference: 공동주택시설개론 | 배관설비
  correct: false
  explanation: |
    글로브 밸브는 유량 조절에 사용하며, 역류 방지 기능은 없다.
    (2023년 제26회 76번 4번 선지 - 오답)

- year: "시설OX23"
  no: "76-5"
  type: ox
  question: 감압 밸브는 배관 내 유체의 역류를 방지하기 위하여 설치하는 배관부속이다.
  reference: 공동주택시설개론 | 배관설비
  correct: false
  explanation: |
    감압 밸브는 배관 압력을 일정 수준으로 낮추는 기기이며, 역류 방지 기능은 없다.
    (2023년 제26회 76번 5번 선지 - 오답)

- year: "시설OX23"
  no: "77-1"
  type: ox
  question: 공동주택 단위세대 전용면적이 60m² 이하인 경우, 단위세대 전기 부하용량은 3.0kW로 한다.
  reference: 공동주택시설개론 | 전기설비
  correct: true
  explanation: |
    전용면적 60m² 이하 세대의 표준 전기 부하용량은 3.0kW이다.
    (2023년 제26회 77번 1번 선지 - 정답)

- year: "시설OX23"
  no: "77-2"
  type: ox
  question: 부하율이 작을수록 전기설비가 효율적으로 사용되고 있음을 나타낸다.
  reference: 공동주택시설개론 | 전기설비
  correct: false
  explanation: |
    부하율 = 평균전력 / 최대전력 × 100%. 부하율이 클수록 설비가 균일하게 활용되어 효율적이다.
    (2023년 제26회 77번 2번 선지 - 오답)

- year: "시설OX23"
  no: "77-3"
  type: ox
  question: 역률개선용 콘덴서는 역률을 개선하기 위하여 변압기 또는 전동기 등에 병렬로 설치하는 커패시터를 말한다.
  reference: 공동주택시설개론 | 전기설비
  correct: true
  explanation: |
    역률개선용 콘덴서(진상콘덴서)는 부하와 병렬 접속하여 지상 무효전력을 보상하고 역률을 개선한다.
    (2023년 제26회 77번 3번 선지 - 정답)

- year: "시설OX23"
  no: "77-4"
  type: ox
  question: 수용률이라 함은 부하설비 용량 합계에 대한 최대 수용전력의 백분율을 말한다.
  reference: 공동주택시설개론 | 전기설비
  correct: true
  explanation: |
    수용률(%) = 최대 수용전력 / 설비용량 합계 × 100. 실제 사용 최대치의 비율을 나타낸다.
    (2023년 제26회 77번 4번 선지 - 정답)

- year: "시설OX23"
  no: "77-5"
  type: ox
  question: 부등률은 합성 최대수요전력을 구하는 계수로서 부하종별 최대수요전력이 생기는 시간차에 의한 값이다.
  reference: 공동주택시설개론 | 전기설비
  correct: true
  explanation: |
    부등률 = 각 부하별 최대전력 합계 / 합성 최대전력. 값이 클수록 최대전력 발생 시간이 분산됨을 의미한다.
    (2023년 제26회 77번 5번 선지 - 정답)

- year: "시설OX23"
  no: "78-1"
  type: ox
  question: 전자제동 장치는 엘리베이터 안전장치 중 카 부문에 설치된다.
  reference: 공동주택시설개론 | 승강기설비
  correct: false
  explanation: |
    전자제동 장치(전자 브레이크)는 기계실의 권상기(전동기)에 설치된다.
    (2023년 제26회 78번 1번 선지 - 오답)

- year: "시설OX23"
  no: "78-2"
  type: ox
  question: 리밋 스위치는 엘리베이터 안전장치 중 카 부문에 설치된다.
  reference: 공동주택시설개론 | 승강기설비
  correct: false
  explanation: |
    리밋 스위치(종점 스위치)는 승강로 상·하부에 설치되어 카의 최상·최하층 과주행을 방지한다.
    (2023년 제26회 78번 2번 선지 - 오답)

- year: "시설OX23"
  no: "78-3"
  type: ox
  question: 조속기는 엘리베이터 안전장치 중 카 부문에 설치된다.
  reference: 공동주택시설개론 | 승강기설비
  correct: false
  explanation: |
    조속기(governor)는 기계실에 설치되며, 카 과속 시 비상정지 장치를 작동시키는 신호를 보낸다.
    (2023년 제26회 78번 3번 선지 - 오답)

- year: "시설OX23"
  no: "78-4"
  type: ox
  question: 비상정지 장치는 엘리베이터 안전장치 중 카 부문에 설치된다.
  reference: 공동주택시설개론 | 승강기설비
  correct: true
  explanation: |
    비상정지 장치(안전장치, safety gear)는 카 하부에 설치되어 카 과속 시 가이드레일을 파악해 정지시킨다.
    (2023년 제26회 78번 4번 선지 - 정답)

- year: "시설OX23"
  no: "78-5"
  type: ox
  question: 종점정지 스위치는 엘리베이터 안전장치 중 카 부문에 설치된다.
  reference: 공동주택시설개론 | 승강기설비
  correct: false
  explanation: |
    종점정지 스위치는 승강로의 최상·최하부에 설치되어 리밋 스위치와 함께 과주행을 방지한다.
    (2023년 제26회 78번 5번 선지 - 오답)

- year: "시설OX23"
  no: "79-1"
  type: ox
  question: 조명률 0.5→0.6 개선 시 줄일 수 있는 조명기구의 개수는 3개이다. (바닥 100m², 조도 480lx, 광속 4,000lm, 보수율 0.8)
  reference: 공동주택시설개론 | 조명설비
  correct: false
  explanation: |
    N1(η=0.5)=(480×100)/(4,000×0.5×0.8)=30개, N2(η=0.6)=25개, 차이=5개
    (2023년 제26회 79번 1번 선지 - 오답)

- year: "시설OX23"
  no: "79-2"
  type: ox
  question: 조명률 0.5→0.6 개선 시 줄일 수 있는 조명기구의 개수는 5개이다. (바닥 100m², 조도 480lx, 광속 4,000lm, 보수율 0.8)
  reference: 공동주택시설개론 | 조명설비
  correct: true
  explanation: |
    N1(η=0.5)=480×100/(4,000×0.5×0.8)=30개
    N2(η=0.6)=480×100/(4,000×0.6×0.8)=25개, 절감=5개
    (2023년 제26회 79번 2번 선지 - 정답)

- year: "시설OX23"
  no: "79-3"
  type: ox
  question: 조명률 0.5→0.6 개선 시 줄일 수 있는 조명기구의 개수는 7개이다. (바닥 100m², 조도 480lx, 광속 4,000lm, 보수율 0.8)
  reference: 공동주택시설개론 | 조명설비
  correct: false
  explanation: |
    정확한 절감 개수는 5개이다. 7개는 오답이다.
    (2023년 제26회 79번 3번 선지 - 오답)

- year: "시설OX23"
  no: "79-4"
  type: ox
  question: 조명률 0.5→0.6 개선 시 줄일 수 있는 조명기구의 개수는 8개이다. (바닥 100m², 조도 480lx, 광속 4,000lm, 보수율 0.8)
  reference: 공동주택시설개론 | 조명설비
  correct: false
  explanation: |
    정확한 절감 개수는 5개이다. 8개는 오답이다.
    (2023년 제26회 79번 4번 선지 - 오답)

- year: "시설OX23"
  no: "79-5"
  type: ox
  question: 조명률 0.5→0.6 개선 시 줄일 수 있는 조명기구의 개수는 10개이다. (바닥 100m², 조도 480lx, 광속 4,000lm, 보수율 0.8)
  reference: 공동주택시설개론 | 조명설비
  correct: false
  explanation: |
    정확한 절감 개수는 5개이다. 10개는 오답이다.
    (2023년 제26회 79번 5번 선지 - 오답)

- year: "시설OX23"
  no: "80-1"
  type: ox
  question: 실선(———————)은 전기 배선 기호 중 지중매설 배선을 나타낸다.
  reference: 공동주택시설개론 | 전기설비 배선기호
  correct: false
  explanation: |
    실선은 일반 노출 배선 또는 천장 은폐 배선을 나타낸다.
    (2023년 제26회 80번 1번 선지 - 오답)

- year: "시설OX23"
  no: "80-2"
  type: ox
  question: 점선(···············)은 전기 배선 기호 중 지중매설 배선을 나타낸다.
  reference: 공동주택시설개론 | 전기설비 배선기호
  correct: false
  explanation: |
    점선은 바닥 은폐 배선을 나타낸다.
    (2023년 제26회 80번 2번 선지 - 오답)

- year: "시설OX23"
  no: "80-3"
  type: ox
  question: 파선(- - - - -)은 전기 배선 기호 중 지중매설 배선을 나타낸다.
  reference: 공동주택시설개론 | 전기설비 배선기호
  correct: false
  explanation: |
    파선은 벽 은폐 배선을 나타낸다.
    (2023년 제26회 80번 3번 선지 - 오답)

- year: "시설OX23"
  no: "80-4"
  type: ox
  question: 1점쇄선(-·-·-·-)은 전기 배선 기호 중 지중매설 배선을 나타낸다.
  reference: 공동주택시설개론 | 전기설비 배선기호
  correct: true
  explanation: |
    1점쇄선(-·-·-)은 지중매설 배선을 나타내는 전기 배선 기호이다.
    (2023년 제26회 80번 4번 선지 - 정답)

- year: "시설OX23"
  no: "80-5"
  type: ox
  question: 2점쇄선(-··-··-)은 전기 배선 기호 중 지중매설 배선을 나타낸다.
  reference: 공동주택시설개론 | 전기설비 배선기호
  correct: false
  explanation: |
    2점쇄선은 지중매설 배선 기호가 아니다.
    (2023년 제26회 80번 5번 선지 - 오답)
`,X3=`# 2024년 제27회 주택관리사보 1차 1교시 (회계원리 Q1-40, 공동주택시설개론 Q41-80)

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
`,b3=`# 2024년 제27회 주택관리사보 1차 2교시 (민법 Q1-40)

- year: "2024"
  no: "1"
  type: choice
  question: |
    민법의 법원(法源)에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙 - 법원·관습법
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
  reference: 민법 | 총칙 - 권리의 종류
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
  reference: 민법 | 총칙 - 신의성실 원칙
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
  reference: 민법 | 총칙 - 권리능력·의사능력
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
  reference: 민법 | 총칙 - 부재자·실종선고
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
  reference: 민법 | 총칙 - 행위능력·후견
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
  reference: 민법 | 총칙 - 법인 설립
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
  reference: 민법 | 총칙 - 법인 해산·청산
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
  reference: 민법 | 총칙 - 법인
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
  reference: 민법 | 총칙 - 법인 아닌 사단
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
  reference: 민법 | 총칙 - 물건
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
  reference: 민법 | 총칙 - 물건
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
  reference: 민법 | 총칙 - 법률행위 무효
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
  reference: 민법 | 총칙 - 대리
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
  reference: 민법 | 총칙 - 법률행위 무효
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
  reference: 민법 | 총칙 - 대리·표현대리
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
  reference: 민법 | 총칙 - 무효와 취소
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
  reference: 민법 | 총칙 - 통정허위표시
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
  reference: 민법 | 총칙 - 의사표시·착오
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
  reference: 민법 | 총칙 - 의사표시·사기·강박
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
  reference: 민법 | 총칙 - 조건·기한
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
  reference: 민법 | 총칙 - 소멸시효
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
  reference: 민법 | 총칙 - 소멸시효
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
  reference: 민법 | 총칙 - 소멸시효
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
  reference: 민법 | 물권법 - 등기·가등기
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
  reference: 민법 | 물권법 - 점유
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
  reference: 민법 | 물권법 - 소유권·물권적 청구권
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
  reference: 민법 | 물권법 - 공유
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
  reference: 민법 | 물권법 - 지상권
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
  reference: 민법 | 물권법 - 전세권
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
  reference: 민법 | 물권법 - 유치권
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
  reference: 민법 | 물권법 - 저당권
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
  reference: 민법 | 채권법 - 매매·예약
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
  reference: 민법 | 채권법 - 채무불이행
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
  reference: 민법 | 채권법 - 다수당사자 채권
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
  reference: 민법 | 채권법 - 임대차·전대차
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
  reference: 민법 | 채권법 - 도급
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
  reference: 민법 | 채권법 - 계약해제·해지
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
  reference: 민법 | 채권법 - 부당이득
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
  reference: 민법 | 채권법 - 불법행위
  options:
    - text: 乙, 丙, 丁이 甲에 대한 손해배상채무를 면하려면 스스로 고의나 과실이 없다는 것을 증명해야 한다.
    - text: 과실비율이 50%인 乙이 甲에게 300만원을 배상한 경우, 乙은 丙과 丁에게 구상권을 행사할 수 없다.
    - text: 乙, 丙, 丁의 과실비율이 동일한 경우, 丙은 甲에게 100만원의 손해배상채무만을 부담한다.
    - text: 甲이 丁의 친권자 A의 丁에 대한 감독의무 위반과 甲의 손해 사이에 상당인과관계를 증명하면, 甲은 A에 대해 일반불법행위에 따른 손해배상책임을 물을 수 있다.
      correct: true
    - text: 甲의 부주의를 이용하여 乙, 丙, 丁이 고의로 기계를 고장 낸 경우, 甲의 부주의를 이유로 한 과실상계가 적용된다.
`,A3=`# 2024년 제27회 주택관리사보 2차시험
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
  explanation: |
    어린이놀이터, 유치원, 경로당은 주택법 제2조제14호가목의 복리시설이다. 다중생활시설은 제2종 근린생활시설이지만 복리시설에서 제외된다(시행령 제7조제2호). 총포판매소, 장의사, 단란주점, 안마시술소도 함께 제외된다. 주차장은 주택에 딸린 "부대시설"이다(법 제2조제13호).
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
  explanation: |
    ④는 "기간시설"의 정의이다(주택법 제2조제16호). "간선시설"은 도로·상하수도·전기시설 등 주택단지 안의 기간시설을 단지 밖의 같은 종류의 기간시설에 연결시키는 시설을 말한다(제17호). ⑤는 제22호의 건강친화형 주택, ②는 제20호의 도시형 생활주택 정의 그대로이다.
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
  explanation: |
    서면으로 철회하면 서면을 발송한 "날"에 효력이 발생한다(주택법 제11조의6제3항). 발송한 다음 날이 아니다. ②예치한 날부터 30일 이내 철회는 같은 조 제2항, ④도달한 날부터 7일 이내 반환 요청은 제4항이다. 이어서 예치기관의 장은 요청일부터 10일 이내에 반환한다(제5항).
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
  explanation: |
    등록사업자의 등록이 말소되어도 이미 발행한 주택상환사채의 효력에는 영향이 없다(주택법 제82조). ①은 법 제80조제1항. ②국토교통부장관의 승인은 법 제80조제2항. ④최근 3년간의 연평균 주택건설 호수 이내는 시행령 제84조제2항. ⑤는 시행령 제85조제3항.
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
  explanation: |
    모두 감리자의 업무이다. ㄱㄴ은 주택법 제44조제1항제1호·제2호, ㄷㄹ은 시행령 제49조제1항제5호·제3호이다. 이 밖에 품질시험 여부, 마감자재의 동일성, 하수급인의 시공자격, 설계변경의 적정성도 확인한다.
  options:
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
  explanation: |
    사용자인 동별 대표자는 원칙적으로 회장이 될 수 없다. 다만 입주자인 동별 대표자 중 회장 후보자가 없고 선출 전에 전체 입주자 과반수의 서면동의를 얻으면 될 수 있다(공동주택관리법 제14조제7항). ①은 법 제14조제1항. ③은 시행령 제12조제1항. ④는 시행령 제15조제2항. ⑤는 시행령 제14조제1항·제2항제3호.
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
  explanation: |
    ③은 공동주택관리법 제19조제1항 단서이다. ①지위를 승계한 사람에게도 효력이 있다(법 제18조제4항). ②준칙은 사업주체가 아니라 시·도지사가 정한다(법 제18조제1항). ⑤서면이 아니라 전자적 방법을 우선 이용하도록 노력해야 한다(법 제22조제2항). ④층간소음의 범위와 기준은 행정안전부가 아니라 환경 담당 부처와의 공동부령으로 정한다(법 제20조제5항, 현행은 국토교통부와 기후에너지환경부).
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
  explanation: |
    관리비와 구분하여 징수하는 비용은 장기수선충당금과 안전진단 실시비용 두 가지이다(공동주택관리법 시행령 제23조제2항). 승강기유지비, 수선유지비에 포함되는 냉방·난방시설의 청소비, 위탁관리수수료는 모두 관리비 비목이다(같은 조 제1항).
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
  explanation: |
    안전관리계획 대상인 연탄가스배출기에서 "세대별로 설치된 것"은 제외된다(공동주택관리법 시행령 제33조제1항제7호). ①은 시행령 제31조제7항. ②는 시행규칙 제7조제2항. ④는 시행령 제31조제2항.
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
  explanation: |
    전유부분의 담보책임기간은 입주자(공공임대주택은 임차인)에게 "인도한 날"부터 기산한다. 사용검사일이나 사용승인일부터 기산하는 것은 공용부분이다(공동주택관리법 제36조제3항). ①은 법 제36조제1항제4호. ②내력구조부 10년은 시행령 제36조제1항제1호. ③마감공사 2년은 시행령 별표 4. ⑤는 시행령 제38조제4항.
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
  explanation: |
    시험 당시 1개 동의 바닥면적 합계가 660㎡ 이하이고 4개 층 이하인 주택은 "다세대주택"이었고, 연립주택은 660㎡를 초과해야 했다. ①은 건축법 시행령 별표 1 제28호, ③은 제16호, ④는 제4호이다.
    ※ 법 개정: 2026년 11월 12일부터 기준이 바뀌었다. 연립주택은 1천㎡ 이상, 다세대주택은 1천㎡ 미만(각 4개 층 이하)이고, 다가구주택은 4개 층 이하이면서 1천㎡ 미만이다. 그래서 지금은 ⑤도 옳지 않은 설명이다. 새 기준은 시행 후 건축허가 신청이나 건축신고를 하는 경우부터 적용된다.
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
  explanation: |
    컨테이너 간이창고는 "공장의 용도로만 사용되는 건축물의 대지"에 설치하고 이동이 쉬운 것만 건축법 적용이 제외된다(건축법 제3조제1항제4호). ⑤는 공장 용도가 아닌 건축물의 대지이므로 건축법이 적용된다. ①은 같은 항 제3호, ②③은 제2호, ④는 제1호.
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
  explanation: |
    첨탑은 높이 4m를 넘어야 신고 대상이므로 3m는 해당하지 않는다(건축법 시행령 제118조제1항제3호). 나머지는 기준을 넘는다. ②주거지역 통신용 철탑 6m 초과, ③태양에너지 발전설비 5m 초과, ④굴뚝 6m 초과, ⑤고가수조 8m 초과. 옹벽·담장은 2m 초과이다.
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
  explanation: |
    문화 및 집회시설 중 전시장과 동·식물원은 바깥쪽으로의 출구 설치 대상에서 제외된다(건축법 시행령 제39조제1항제2호). ②는 같은 항 제10호, ③은 제7호, ④는 제8호, ⑤는 제1호이다. 판매시설, 종교시설, 위락시설, 장례시설, 국가·지방자치단체의 청사도 대상이다.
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
  explanation: |
    ㄴ수면 위 건축물은 건축법 제55조~제57조 등을, ㄷ사용승인 후 15년 이상 되어 리모델링이 필요한 건축물은 제55조·제56조 등을 완화할 수 있어 용적률(제56조)이 포함된다(시행령 제6조제1항제1호·제6호). ㄱ초고층 건축물과 ㄹ경사지의 계단식 공동주택은 건폐율(제55조)만 완화 대상이다(같은 항 제5호).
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
  explanation: |
    국가·지방자치단체, 한국토지주택공사, 지방공사 등이 출자·설립한 법인은 총지분의 100분의 50을 "초과"해 출자한 경우에만 공공주택사업자가 될 수 있다(공공주택 특별법 제4조제1항제5호). ②는 40%이고 주택사업을 목적으로 설립된 지방공사도 아니다. ①③④⑤는 시행령 제6조제1항에 열거된 공공기관이다.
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
  explanation: |
    보증수수료는 6개월이 아니라 1년 단위로 재산정하여 분할납부할 수 있다(민간임대주택법 제49조제5항). ①은 같은 조 제1항제2호, ②는 제7항제1호, ③은 제4항, ⑤는 제6항. 보증수수료는 임대사업자가 75%, 임차인이 25%를 부담한다(시행령 제40조제1호).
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
  explanation: |
    ④는 시설물안전법 시행령 별표 3의 내용이다. ①D·E등급의 정기안전점검은 해빙기·우기·동절기 전 각각 1회 이상이다. ②최초 정밀안전점검은 준공일부터 3년 이내, 건축물은 4년 이내이다. ③D·E등급 제3종시설물의 최초 정밀안전점검은 1년 이내이다. ⑤공사 중이라 사용되지 않는 시설물은 국토교통부장관과 협의한다.
    ※ 현행 별표는 ④를 "실시를 완료한 달이 속한 반기"로 표현한다.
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
  explanation: |
    ⑤는 화재예방법 시행령 제25조제3항이다. ①보조자를 두는 아파트는 300세대 이상이다(별표 5). ②특급의 선임인원은 1명 이상이다(별표 4). ③아파트는 지하층을 "제외"하고 50층 이상이거나 높이 200m 이상이어야 특급이다(별표 4). ④소방안전관리대상물에서 화기 취급의 감독은 관계인이 아니라 소방안전관리자의 업무이다(법 제24조제5항).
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
  explanation: |
    자체점검 결과는 15일이 아니라 자체점검 실시일부터 10일 이내에 승강기안전종합정보망에 입력해야 한다(승강기 안전관리법 제31조제1항, 시행령 제29조제3항). 입력 의무는 관리주체에게 있고, 점검자는 양호·주의관찰·긴급수리로 구분해 관리주체에 통보한다(시행령 제29조제2항). ①은 시행규칙 제46조. ②는 법 제29조제1항. ③은 법 제30조제1항. ④는 시행령 제27조제3항제1호.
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
  explanation: |
    충전요금은 표시판, 인터넷 홈페이지, 이동통신단말장치의 애플리케이션 등으로 표시할 수 있다(전기사업법 시행령 제61조의4제1항). ①전기신사업이므로 허가가 아니라 등록 대상이다(법 제7조의2). ③재생에너지로 생산한 전력은 요건을 갖추면 전력시장을 거치지 않고 거래할 수 있다(시행령 제19조제1항). ④약관은 인가가 아니라 신고할 수 있는 사항이다(법 제16조의2). ⑤전기판매사업에서 전기자동차충전사업은 제외된다(법 제2조제9호).
    ※ 현행 담당 장관은 기후에너지환경부장관이다.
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
  explanation: |
    공용부분의 변경은 구분소유자의 3분의 2 이상 및 의결권의 3분의 2 이상의 결의로 결정한다(집합건물법 제15조제1항). 전원 동의가 아니다. 지나치게 많은 비용이 들지 않는 개량이면 통상의 집회결의(각 과반수)로 충분하다. ②는 제3조제2항. ③은 제13조제2항. ④는 제12조제1항과 제10조제2항 단서. ⑤는 제16조제1항 단서·제3항.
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
  explanation: |
    여럿이 공유하면 각각이 아니라 그 여럿을 "대표하는 1인"을 토지등소유자로 산정한다(도시정비법 시행령 제33조제1항제2호가목). ②는 같은 호 나목, ③은 다목, ④는 같은 항 제3호, ⑤는 제5호이다.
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
  explanation: |
    도시개발사업의 토지등소유자는 재정비촉진구역에 있는 "토지"의 소유자와 그 지상권자이며, 건축물의 소유자는 들어 있지 않다(도시재정비법 제2조제8호다목). ①은 제2조제1호. ②는 제2조제2호라목. ④는 제6조제4항. ⑤는 제7조제5항.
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
  explanation: |
    주택법 제11조의3제1항. 조합원 모집 신고에는 대지의 50% 이상에 대한 토지 사용권원이 필요하다. 이후 조합설립인가 단계에서는 사용권원 80% 이상과 소유권 15% 이상이 필요하다(제11조제2항).
  answer: "ㄱ: 50"

- year: "2024"
  no: "50"
  type: short-answer
  question: |
    주택법 시행규칙 제18조의2(공사감리비의 예치 및 지급 등) 규정의 일부이다. ( )에 들어갈 아라비아 숫자를 쓰시오.
    ② 사업주체는 해당 공사감리비를 계약에서 정한 지급예정일 ( ㄱ )일 전까지 사업계획승인권자에게 예치하여야 한다.
    ③ 감리자는 계약에서 정한 공사감리비 지급예정일 ( ㄴ )일 전까지 사업계획승인권자에게 공사감리비 지급을 요청해야 하며, 사업계획승인권자는 제18조제4항에 따른 감리업무 수행 상황을 확인한 후 공사감리비를 지급해야 한다.
  reference: 주택관리관계법규(주관식) - 주택법
  explanation: |
    주택법 시행규칙 제18조의2제2항·제3항. 사업주체의 예치는 지급예정일 14일 전까지, 감리자의 지급 요청은 7일 전까지이다. 돈을 먼저 맡겨 두고(14일) 그다음에 지급을 요청한다(7일)고 기억하면 된다.
  answer: "ㄱ: 14, ㄴ: 7"

- year: "2024"
  no: "51"
  type: short-answer
  question: |
    주택법 제62조(사용검사 후 매도청구 등) 규정의 일부이다. ( )에 들어갈 아라비아 숫자를 쓰시오.
    ② 주택의 소유자들은 대표자를 선정하여 제1항에 따른 매도청구에 관한 소송을 제기할 수 있다. 이 경우 대표자는 주택의 소유자 전체의 ( ㄱ )분의 ( ㄴ ) 이상의 동의를 받아 선정한다.
    ④ 제1항에 따라 매도청구를 하려는 경우에는 해당 토지의 면적이 주택단지 전체 대지 면적의 ( ㄷ )퍼센트 미만이어야 한다.
  reference: 주택관리관계법규(주관식) - 주택법
  explanation: |
    주택법 제62조제2항·제4항. 대표자 선정에는 주택 소유자 전체의 4분의 3 이상의 동의가 필요하고, 해당 토지의 면적은 단지 전체 대지 면적의 5% 미만이어야 한다. 매도청구의 의사표시는 실소유자가 소유권을 회복한 날부터 2년 이내에 송달되어야 한다(제5항).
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
  explanation: |
    공동주택관리법 제69조제1항. 자격정지는 1년 이내의 기간으로 한다. 관리업무와 관련해 금고 이상의 형을 선고받은 경우(제2호)와 자격정지기간에 관리업무를 수행한 경우(제4호)는 반드시 취소해야 하는 사유이다.
  answer: "ㄱ: 1, ㄴ: 금고, ㄷ: 자격정지"

- year: "2024"
  no: "53"
  type: short-answer
  question: |
    공동주택관리법 시행령 제31조(장기수선충당금의 적립 등) 제3항 규정이다. ( )에 들어갈 용어와 아라비아 숫자를 쓰시오.
    장기수선충당금은 다음의 계산식에 따라 산정한다.
    월간 세대별 장기수선충당금 = [장기수선계획기간 중의 수선비총액 ÷ (( ㄱ ) × ( ㄴ ) × 계획기간(년))] × 세대당 주택공급면적
  reference: 주택관리관계법규(주관식) - 공동주택관리법
  explanation: |
    공동주택관리법 시행령 제31조제3항. 수선비총액을 총공급면적과 총 개월 수(12 × 계획기간)로 나누면 1㎡당 월 금액이 되고, 여기에 세대당 주택공급면적을 곱한다. 12는 1년의 개월 수이다.
  answer: "ㄱ: 총공급면적, ㄴ: 12"

- year: "2024"
  no: "54"
  type: short-answer
  question: |
    공동주택관리법 시행령 제45조(하자보수보증금의 반환) 제1항 규정의 일부이다. ( )에 들어갈 아라비아 숫자를 쓰시오.
    입주자대표회의는 사업주체가 예치한 하자보수보증금을 다음 각 호의 구분에 따라 순차적으로 사업주체에게 반환하여야 한다.
    3. 사용검사일부터 5년이 경과된 때: 하자보수보증금의 100분의 ( ㄱ )
  reference: 주택관리관계법규(주관식) - 공동주택관리법
  explanation: |
    공동주택관리법 시행령 제45조제1항. 하자보수보증금은 사용검사일부터 2년이 경과하면 15%, 3년 40%, 5년 25%, 10년 20%를 차례로 반환한다. 네 비율을 합하면 100%이다.
  answer: "ㄱ: 25"

- year: "2024"
  no: "55"
  type: short-answer
  question: |
    건축법 제80조(이행강제금)와 건축법 시행령 제115조의3(이행강제금의 탄력적 운영)의 규정에 따를 때, 허가를 받지 아니하고 건축된 건축물에 부과하는 이행강제금의 산정방식이다. ( )에 들어갈 용어와 아라비아 숫자를 쓰시오. (단, 특례 및 조례는 고려하지 않음)
    「지방세법」에 따라 해당 건축물에 적용되는 1제곱미터의 시가표준액의 100분의 50에 해당하는 금액에 ( ㄱ )(을)를 곱한 금액 이하의 범위에서 100분의 ( ㄴ )을 곱한 금액
  reference: 주택관리관계법규(주관식) - 건축법
  explanation: |
    건축법 제80조제1항제1호와 시행령 제115조의3제1항. 1㎡ 시가표준액의 50%에 위반면적을 곱하고 위반 유형별 비율을 다시 곱한다. 비율은 무허가 100%, 용적률 초과 90%, 건폐율 초과 80%, 무신고 70%이다.
  answer: "ㄱ: 위반면적, ㄴ: 100"

- year: "2024"
  no: "56"
  type: short-answer
  question: |
    건축법 제2조(정의) 규정의 일부이다. ( )에 들어갈 용어를 쓰시오.
    "( ㄱ )구조물"이란 건축물의 안전·기능·환경 등을 향상시키기 위하여 건축물에 추가적으로 설치하는 환기시설물 등 대통령령으로 정하는 구조물을 말한다.
  reference: 주택관리관계법규(주관식) - 건축법
  explanation: |
    건축법 제2조의 "부속구조물" 정의이다. 건축물의 안전·기능·환경 등을 향상시키기 위해 추가적으로 설치하는 환기시설물 등을 말한다.
  answer: "ㄱ: 부속"

- year: "2024"
  no: "57"
  type: short-answer
  question: |
    공공주택 특별법 제50조의3(공공임대주택의 우선 분양전환 등) 제2항 규정이다. ( )에 들어갈 아라비아 숫자를 쓰시오.
    공공주택사업자는 공공건설임대주택의 임대의무기간이 지난 후 해당 주택의 임차인에게 제1항에 따른 우선 분양전환 자격, 우선 분양전환 가격 등 우선 분양전환에 관한 사항을 통보하여야 한다. 이 경우 우선 분양전환 자격이 있다고 통보받은 임차인이 우선 분양전환에 응하려는 경우에는 그 통보를 받은 후 ( ㄱ )개월(임대의무기간이 10년인 공공건설임대주택의 경우에는 12개월을 말한다) 이내에 우선 분양전환 계약을 하여야 한다.
  reference: 주택관리관계법규(주관식) - 공공주택 특별법
  explanation: |
    공공주택 특별법 제50조의3제2항. 우선 분양전환 통보를 받은 임차인은 6개월 이내에 계약해야 한다. 임대의무기간이 10년인 공공건설임대주택은 12개월이다.
  answer: "ㄱ: 6"

- year: "2024"
  no: "58"
  type: short-answer
  question: |
    민간임대주택 특별법 제22조(촉진지구의 지정) 제1항 규정의 일부이다. ( )에 들어갈 아라비아 숫자를 쓰시오.
    시·도지사는 공공지원민간임대주택이 원활하게 공급될 수 있도록 공공지원민간임대주택 공급촉진지구(이하 "촉진지구"라 한다)를 지정할 수 있다. 이 경우 촉진지구는 다음 각 호의 요건을 모두 갖추어야 한다.
    1. 촉진지구에서 건설·공급되는 전체 주택 호수의 ( ㄱ )퍼센트 이상이 공공지원민간임대주택으로 건설·공급될 것
  reference: 주택관리관계법규(주관식) - 민간임대주택에 관한 특별법
  explanation: |
    민간임대주택법 제22조제1항제1호. 촉진지구로 지정하려면 전체 주택 호수의 50% 이상이 공공지원민간임대주택으로 건설·공급되어야 한다. 지정권자는 원칙적으로 시·도지사이다.
  answer: "ㄱ: 50"

- year: "2024"
  no: "59"
  type: short-answer
  question: |
    시설물의 안전 및 유지관리에 관한 특별법 시행령 제11조(긴급안전점검의 실시 등) 규정의 일부이다. ( )에 들어갈 용어와 아라비아 숫자를 쓰시오.
    ① 국토교통부장관 및 관계 행정기관의 장은 법 제13조제2항에 따라 긴급안전점검을 실시할 때는 미리 긴급안전점검 대상 시설물의 ( ㄱ )에게 긴급안전점검의 목적·날짜 및 대상 등을 서면으로 통지하여야 한다.
    ② 국토교통부장관 또는 관계 행정기관의 장은 법 제13조제6항에 따라 긴급안전점검을 종료한 날부터 ( ㄴ )일 이내에 그 결과를 해당 ( ㄱ )에게 서면으로 통보하여야 한다.
  reference: 주택관리관계법규(주관식) - 시설물의 안전 및 유지관리에 관한 특별법
  explanation: |
    시설물안전법 시행령 제11조. 긴급안전점검의 사전 통지와 결과 통보는 모두 관리주체에게 서면으로 한다. 결과 통보는 점검을 종료한 날부터 15일 이내이다.
  answer: "ㄱ: 관리주체, ㄴ: 15"

- year: "2024"
  no: "60"
  type: short-answer
  question: |
    소방기본법 제7조(소방의 날 제정과 운영 등) 제1항 규정이다. ( )에 들어갈 아라비아 숫자를 쓰시오.
    국민의 안전의식과 화재에 대한 경각심을 높이고 안전문화를 정착시키기 위하여 매년 ( ㄱ )월 ( ㄴ )일을 소방의 날로 정하여 기념행사를 한다.
  reference: 주택관리관계법규(주관식) - 소방기본법
  explanation: |
    소방기본법 제7조제1항. 소방의 날은 매년 11월 9일이다. 화재 신고 번호 119와 연결해 기억하면 된다.
  answer: "ㄱ: 11, ㄴ: 9"

- year: "2024"
  no: "61"
  type: short-answer
  question: |
    소방시설 설치 및 관리에 관한 법률 제2조(정의) 규정의 일부이다. ( )에 들어갈 용어를 쓰시오.
    "( ㄱ )"(이)란 건축물 등의 규모·용도 및 수용인원 등을 고려하여 소방시설을 설치하여야 하는 소방대상물로서 대통령령으로 정하는 것을 말한다.
  reference: 주택관리관계법규(주관식) - 소방시설 설치 및 관리에 관한 법률
  explanation: |
    소방시설법 제2조의 정의이다. 소방시설을 "설치하여야 하는" 소방대상물로서 대통령령으로 정하는 것이 특정소방대상물이다. 규모·용도·수용인원 등을 고려한다는 점이 단서이다.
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
  explanation: |
    승강기 안전관리법 제33조. 승강기안전인증을 면제받은 승강기는 "안전검사"를 면제할 수 있고, 정밀안전검사를 받았거나 받아야 하는 승강기는 해당 연도의 "정기검사"를 면제할 수 있다. 안전검사는 정기·수시·정밀안전검사를 모두 아우르는 말이다.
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
  explanation: |
    전기사업법 시행규칙 제2조. 개폐소는 발전소 상호간, 변전소 상호간, 발전소와 변전소 간의 전압 5만V 이상 송전선로를 연결하거나 차단하는 전기설비이다.
  answer: "ㄱ: 개폐소, ㄴ: 5"

- year: "2024"
  no: "64"
  type: short-answer
  question: |
    도시 및 주거환경정비법 제38조(조합의 법인격 등) 규정의 일부이다. ( )에 들어갈 아라비아 숫자와 용어를 쓰시오.
    ② 조합은 조합설립인가를 받은 날부터 ( ㄱ )일 이내에 주된 사무소의 소재지에서 대통령령으로 정하는 사항을 등기하는 때에 성립한다.
    ③ 조합은 명칭에 "( ㄴ )"(이)라는 문자를 사용하여야 한다.
  reference: 주택관리관계법규(주관식) - 도시 및 주거환경정비법
  explanation: |
    도시정비법 제38조. 조합은 설립인가를 받은 날부터 30일 이내에 주된 사무소의 소재지에서 등기하는 때에 성립한다. 인가만으로는 성립하지 않는다. 명칭에는 "정비사업조합"이라는 문자를 사용해야 한다.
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
`,_3=`# 민법 OX 문제집 (주택관리사 시험 대비 - 2024년 제27회 기출 기반)

- year: "민법OX24"
  no: "1-1"
  type: ox
  question: 일반적으로 승인된 국제법규가 민사에 관한 것이면 민법의 법원이 될 수 있다.
  reference: 민법 | 총칙 - 법원·관습법
  correct: true
  explanation: |
    헌법 제6조 제1항에 의해 일반적으로 승인된 국제법규는 국내법과 같은 효력을 가지므로,
    민사에 관한 내용이라면 민법의 법원(法源)이 될 수 있다.
    (2024년 제27회 1번 1번 선지 - 정답)

- year: "민법OX24"
  no: "1-2"
  type: ox
  question: 민사에 관한 대통령의 긴급재정명령은 민법의 법원이 될 수 없다.
  reference: 민법 | 총칙 - 법원·관습법
  correct: false
  explanation: |
    헌법 제76조에 따른 대통령의 긴급재정경제명령은 법률과 같은 효력을 가지므로,
    민사에 관한 것이라면 민법의 법원이 될 수 있다. "될 수 없다"는 진술은 틀렸다.
    (2024년 제27회 1번 2번 선지 - 오답)

- year: "민법OX24"
  no: "1-3"
  type: ox
  question: 법원(法院)은 관습법에 관한 당사자의 주장이 없어도 직권으로 이를 확정할 수 있다.
  reference: 민법 | 총칙 - 법원·관습법
  correct: true
  explanation: |
    관습법은 법규범이므로 법원은 직권으로 조사·확정할 수 있다(판례).
    사실인 관습과 달리 관습법은 당사자의 주장·증명 없이도 법원이 직권으로 적용한다.
    (2024년 제27회 1번 3번 선지 - 정답)

- year: "민법OX24"
  no: "1-4"
  type: ox
  question: 법원(法院)은 관습법이 헌법에 위반되는지 여부를 판단할 수 있다.
  reference: 민법 | 총칙 - 법원·관습법
  correct: true
  explanation: |
    법원은 관습법이 헌법에 위반되는지 여부를 심사할 수 있다(대법원 전원합의체 판례).
    관습법도 법규범인 이상 헌법의 통제를 받으며, 법원이 그 위헌성을 판단할 수 있다.
    (2024년 제27회 1번 4번 선지 - 정답)

- year: "민법OX24"
  no: "1-5"
  type: ox
  question: 사실인 관습은 사적자치가 인정되는 분야에서 법률행위 해석기준이 될 수 있다.
  reference: 민법 | 총칙 - 법원·관습법
  correct: true
  explanation: |
    사실인 관습은 법적 확신 없이 사회에서 통용되는 관행으로, 법률행위의 해석기준으로 기능할 수 있다(민법 제106조).
    특히 임의규정과 다른 내용이라도 사적자치가 허용되는 영역에서 당사자 의사 보충에 사용된다.
    (2024년 제27회 1번 5번 선지 - 정답)

- year: "민법OX24"
  no: "2-1"
  type: ox
  question: 계약의 해제권은 형성권이다.
  reference: 민법 | 총칙 - 권리의 종류
  correct: true
  explanation: |
    형성권이란 일방의 의사표시만으로 법률관계를 변동시키는 권리이다.
    계약의 해제권(민법 제543조)은 일방적 의사표시로 계약을 소급 소멸시키므로 형성권에 해당한다.
    (2024년 제27회 2번 1번 선지 - 정답)

- year: "민법OX24"
  no: "2-2"
  type: ox
  question: 법률행위의 취소권은 형성권이다.
  reference: 민법 | 총칙 - 권리의 종류
  correct: true
  explanation: |
    취소권(민법 제140조)은 취소권자의 일방적 의사표시만으로 법률행위를 소급하여 무효로 만드는 권리이므로 형성권이다.
    (2024년 제27회 2번 2번 선지 - 정답)

- year: "민법OX24"
  no: "2-3"
  type: ox
  question: 점유자의 유익비상환청구권은 형성권이다.
  reference: 민법 | 총칙 - 권리의 종류
  correct: false
  explanation: |
    유익비상환청구권(민법 제203조 제2항)은 상대방에게 이행을 청구하는 청구권이며, 형성권이 아니다.
    형성권은 일방의 의사표시만으로 효과가 발생하나, 유익비상환청구권은 상대방의 이행이 필요하다.
    (2024년 제27회 2번 3번 선지 - 오답)

- year: "민법OX24"
  no: "2-4"
  type: ox
  question: 매매의 일방예약완결권은 형성권이다.
  reference: 민법 | 총칙 - 권리의 종류
  correct: true
  explanation: |
    예약완결권(민법 제564조)은 예약권리자가 완결의 의사표시를 함으로써 매매계약을 성립시키는 형성권이다.
    (2024년 제27회 2번 4번 선지 - 정답)

- year: "민법OX24"
  no: "2-5"
  type: ox
  question: 토지임차인의 지상물매수청구권은 형성권이다.
  reference: 민법 | 총칙 - 권리의 종류
  correct: true
  explanation: |
    지상물매수청구권(민법 제643조)은 임차인이 일방적 의사표시로 임대인에 대해 매수를 강제할 수 있는 형성권이다.
    (2024년 제27회 2번 5번 선지 - 정답)

- year: "민법OX24"
  no: "3-1"
  type: ox
  question: 권리의 행사와 의무의 이행은 신의에 좇아 성실히 하여야 한다.
  reference: 민법 | 총칙 - 신의성실 원칙
  correct: true
  explanation: |
    민법 제2조 제1항에서 명시적으로 규정한 신의성실의 원칙이다.
    이는 민법의 기본원리로서 모든 권리행사와 의무이행에 적용된다.
    (2024년 제27회 3번 1번 선지 - 정답)

- year: "민법OX24"
  no: "3-2"
  type: ox
  question: 권리를 남용한 경우 그 권리는 언제나 소멸한다.
  reference: 민법 | 총칙 - 신의성실 원칙
  correct: false
  explanation: |
    민법 제2조 제2항은 권리남용을 허용하지 않는다고 규정하나, 권리남용 시 권리가 '언제나 소멸'하는 것은 아니다.
    권리남용의 효과는 그 행사의 효력이 부정되는 것이며, 권리 자체가 소멸하지는 않는다.
    (2024년 제27회 3번 2번 선지 - 오답)

- year: "민법OX24"
  no: "3-3"
  type: ox
  question: 신의성실의 원칙에 반하는지의 여부는 법원이 직권으로 판단할 수 없다.
  reference: 민법 | 총칙 - 신의성실 원칙
  correct: false
  explanation: |
    신의성실의 원칙은 강행규정적 성격을 가지므로, 법원은 당사자의 주장이 없어도 직권으로 판단할 수 있다(판례).
    (2024년 제27회 3번 3번 선지 - 오답)

- year: "민법OX24"
  no: "3-4"
  type: ox
  question: 신의성실의 원칙은 사법관계에만 적용되고, 공법관계에는 적용될 여지가 없다.
  reference: 민법 | 총칙 - 신의성실 원칙
  correct: false
  explanation: |
    신의성실의 원칙은 사법관계뿐만 아니라 공법관계에도 적용된다(판례).
    조세법률관계, 행정관계 등 공법관계에서도 신의칙 위반이 문제될 수 있다.
    (2024년 제27회 3번 4번 선지 - 오답)

- year: "민법OX24"
  no: "3-5"
  type: ox
  question: 사정변경의 원칙에서 사정은 계약의 기초가 된 일방당사자의 주관적 사정을 의미한다.
  reference: 민법 | 총칙 - 신의성실 원칙
  correct: false
  explanation: |
    사정변경의 원칙에서 말하는 '사정'은 계약의 기초가 된 객관적 사정을 의미하며,
    당사자 일방의 주관적 사정은 이에 해당하지 않는다(대법원 판례).
    (2024년 제27회 3번 5번 선지 - 오답)

- year: "민법OX24"
  no: "4-1"
  type: ox
  question: 법원은 인정사망이나 실종선고에 의하지 않고 경험칙에 의거하여 사람의 사망사실을 인정할 수 없다.
  reference: 민법 | 총칙 - 권리능력·의사능력
  correct: false
  explanation: |
    법원은 인정사망·실종선고에 의하지 않더라도, 구체적인 사건에서 경험칙에 따라 사망 사실을 인정할 수 있다(판례).
    사망의 인정은 다양한 방법으로 가능하며, 특정 절차만으로 한정되지 않는다.
    (2024년 제27회 4번 1번 선지 - 오답)

- year: "민법OX24"
  no: "4-2"
  type: ox
  question: 의사능력의 유무는 구체적인 법률행위와 관련하여 개별적으로 판단되어야 한다.
  reference: 민법 | 총칙 - 권리능력·의사능력
  correct: true
  explanation: |
    의사능력은 개인의 정신적 능력과 법률행위의 성질·내용에 따라 달라지므로,
    구체적인 법률행위와 관련하여 개별적으로 판단해야 한다(대법원 판례).
    (2024년 제27회 4번 2번 선지 - 정답)

- year: "민법OX24"
  no: "4-3"
  type: ox
  question: 의사무능력을 이유로 법률행위의 무효를 주장하는 자는 의사무능력에 대하여 증명책임을 부담한다.
  reference: 민법 | 총칙 - 권리능력·의사능력
  correct: true
  explanation: |
    의사무능력을 이유로 무효를 주장하는 자가 그 무능력 사실을 증명해야 한다(판례).
    의사능력의 결여는 예외적 상태이므로 이를 주장하는 측에서 증명책임을 부담한다.
    (2024년 제27회 4번 3번 선지 - 정답)

- year: "민법OX24"
  no: "4-4"
  type: ox
  question: 의사무능력을 이유로 법률행위가 무효로 된 경우, 의사무능력자는 그 행위로 인해 받은 이익이 현존하는 한도에서 상환할 책임이 있다.
  reference: 민법 | 총칙 - 권리능력·의사능력
  correct: true
  explanation: |
    의사무능력자의 법률행위가 무효인 경우, 무능력자는 현존이익의 한도 내에서 반환책임을 진다(민법 제141조 유추).
    미성년자 등 제한능력자 규정과 마찬가지로 의사무능력자도 현존이익만 반환하면 된다.
    (2024년 제27회 4번 4번 선지 - 정답)

- year: "민법OX24"
  no: "4-5"
  type: ox
  question: 태아가 불법행위로 인해 사산된 경우, 태아는 가해자에 대하여 자신의 생명침해로 인한 손해배상을 청구할 수 없다.
  reference: 민법 | 총칙 - 권리능력·의사능력
  correct: true
  explanation: |
    태아가 사산된 경우 권리능력이 소급하여 발생하지 않으므로, 태아 자신의 손해배상청구권은 인정되지 않는다(판례).
    민법 제762조는 태아가 생존하는 경우에만 불법행위에 관하여 이미 출생한 것으로 본다.
    (2024년 제27회 4번 5번 선지 - 정답)

- year: "민법OX24"
  no: "5-1"
  type: ox
  question: 법원이 선임한 부재자 재산관리인은 법정대리인이다.
  reference: 민법 | 총칙 - 부재자·실종선고
  correct: true
  explanation: |
    법원이 선임한 부재자 재산관리인은 법원의 명에 의해 부재자를 위해 권한을 행사하는 법정대리인에 해당한다(민법 제25조).
    (2024년 제27회 5번 1번 선지 - 정답)

- year: "민법OX24"
  no: "5-2"
  type: ox
  question: 부재자는 성질상 자연인에 한하고 법인은 해당하지 않는다.
  reference: 민법 | 총칙 - 부재자·실종선고
  correct: true
  explanation: |
    부재자란 종래의 주소나 거소를 떠나 용이하게 돌아올 수 없는 자를 말하며,
    이는 자연인에 관한 개념이다. 법인은 이사 등 대표기관이 있으므로 부재자 개념이 적용되지 않는다.
    (2024년 제27회 5번 2번 선지 - 정답)

- year: "민법OX24"
  no: "5-3"
  type: ox
  question: 법원이 선임한 재산관리인의 권한초과행위에 대한 법원의 허가는 사후적으로 그 행위를 추인하는 방법으로는 할 수 없다.
  reference: 민법 | 총칙 - 부재자·실종선고
  correct: false
  explanation: |
    법원은 재산관리인의 권한을 초과한 행위에 대해 사후적으로 허가(추인)하는 방법으로도 유효하게 할 수 있다(판례).
    민법은 사전허가를 원칙으로 하나, 판례는 사후적 추인도 가능하다고 본다.
    (2024년 제27회 5번 3번 선지 - 오답)

- year: "민법OX24"
  no: "5-4"
  type: ox
  question: 재산관리인을 정한 부재자의 생사가 분명하지 아니한 경우, 그 재산관리인이 권한을 넘는 행위를 할 때에는 법원의 허가를 얻어야 한다.
  reference: 민법 | 총칙 - 부재자·실종선고
  correct: true
  explanation: |
    민법 제25조에 따라, 법원이 선임한 재산관리인이 권한을 초과하는 행위를 하려면 법원의 허가가 필요하다.
    이는 부재자의 재산을 보호하기 위한 규정이다.
    (2024년 제27회 5번 4번 선지 - 정답)

- year: "민법OX24"
  no: "5-5"
  type: ox
  question: 법원의 부재자 재산관리인 선임 결정이 취소된 경우, 그 취소의 효력은 장래에 향하여서만 생긴다.
  reference: 민법 | 총칙 - 부재자·실종선고
  correct: true
  explanation: |
    재산관리인 선임결정의 취소는 형성적 재판으로서 장래효만 가지며, 소급하여 효력이 없어지지 않는다(판례).
    (2024년 제27회 5번 5번 선지 - 정답)

- year: "민법OX24"
  no: "6-1"
  type: ox
  question: 가정법원은 성년후견 개시의 심판을 할 때 본인의 의사를 고려하여야 한다.
  reference: 민법 | 총칙 - 행위능력·후견
  correct: true
  explanation: |
    민법 제9조 제2항에 따라 가정법원은 성년후견 개시의 심판을 할 때 본인의 의사를 고려하여야 한다.
    (2024년 제27회 6번 1번 선지 - 정답)

- year: "민법OX24"
  no: "6-2"
  type: ox
  question: 가정법원은 성년후견 개시의 청구가 있더라도 필요하다면 한정후견을 개시할 수 있다.
  reference: 민법 | 총칙 - 행위능력·후견
  correct: true
  explanation: |
    민법 제9조 제3항에 따라, 성년후견 개시 청구가 있더라도 법원이 한정후견이 더 적절하다고 판단하면 한정후견을 개시할 수 있다.
    (2024년 제27회 6번 2번 선지 - 정답)

- year: "민법OX24"
  no: "6-3"
  type: ox
  question: 가정법원은 피한정후견인이 한정후견인의 동의를 받아야 하는 행위의 범위를 정할 수 있다.
  reference: 민법 | 총칙 - 행위능력·후견
  correct: true
  explanation: |
    민법 제13조 제1항에 따라, 가정법원은 피한정후견인이 한정후견인의 동의를 받아야 하는 행위의 범위를 정한다.
    (2024년 제27회 6번 3번 선지 - 정답)

- year: "민법OX24"
  no: "6-4"
  type: ox
  question: 가정법원은 특정후견의 심판을 하는 경우에는 특정후견의 기간 또는 사무의 범위를 정하여야 한다.
  reference: 민법 | 총칙 - 행위능력·후견
  correct: true
  explanation: |
    민법 제14조의2 제2항에 따라, 특정후견 심판 시 법원은 특정후견의 기간 또는 사무의 범위를 정하여야 한다.
    (2024년 제27회 6번 4번 선지 - 정답)

- year: "민법OX24"
  no: "6-5"
  type: ox
  question: 가정법원은 본인의 의사에 반하더라도 특정사무에 관한 후원의 필요가 있으면 특정후견 심판을 할 수 있다.
  reference: 민법 | 총칙 - 행위능력·후견
  correct: false
  explanation: |
    민법 제14조의2 제1항에 따라, 특정후견은 본인의 의사에 반하여 할 수 없다.
    특정후견은 본인의 의사를 존중하는 제도로, 본인이 반대하면 심판을 할 수 없다.
    (2024년 제27회 6번 5번 선지 - 오답)

- year: "민법OX24"
  no: "7-1"
  type: ox
  question: 목적은 민법상 비영리사단법인 정관의 필요적 기재사항이다.
  reference: 민법 | 총칙 - 법인 설립
  correct: true
  explanation: |
    민법 제40조는 사단법인 정관의 필요적 기재사항으로 목적, 명칭, 사무소 소재지, 자산, 이사 임면 방법,
    사원자격 득실, 존립시기·해산사유(정한 경우)를 열거한다. 목적은 필수 기재사항이다.
    (2024년 제27회 7번 1번 선지 - 정답)

- year: "민법OX24"
  no: "7-2"
  type: ox
  question: 명칭은 민법상 비영리사단법인 정관의 필요적 기재사항이다.
  reference: 민법 | 총칙 - 법인 설립
  correct: true
  explanation: |
    민법 제40조에 따라 명칭은 사단법인 정관의 필요적 기재사항이다.
    (2024년 제27회 7번 2번 선지 - 정답)

- year: "민법OX24"
  no: "7-3"
  type: ox
  question: 사무소의 소재지는 민법상 비영리사단법인 정관의 필요적 기재사항이다.
  reference: 민법 | 총칙 - 법인 설립
  correct: true
  explanation: |
    민법 제40조에 따라 사무소 소재지는 사단법인 정관의 필요적 기재사항이다.
    (2024년 제27회 7번 3번 선지 - 정답)

- year: "민법OX24"
  no: "7-4"
  type: ox
  question: 사원자격의 득실에 관한 규정은 민법상 비영리사단법인 정관의 필요적 기재사항이다.
  reference: 민법 | 총칙 - 법인 설립
  correct: true
  explanation: |
    민법 제40조에 따라 사원자격의 득실에 관한 규정은 사단법인 정관의 필요적 기재사항이다.
    (2024년 제27회 7번 4번 선지 - 정답)

- year: "민법OX24"
  no: "7-5"
  type: ox
  question: 이사회의 구성에 관한 규정은 민법상 비영리사단법인 정관의 필요적 기재사항이다.
  reference: 민법 | 총칙 - 법인 설립
  correct: false
  explanation: |
    민법 제40조의 필요적 기재사항에는 이사의 임면에 관한 규정이 포함되나, '이사회의 구성'은 포함되지 않는다.
    이사회 구성은 임의적 기재사항에 해당한다.
    (2024년 제27회 7번 5번 선지 - 오답)

- year: "민법OX24"
  no: "8-1"
  type: ox
  question: 재단법인은 사원이 없게 되거나 총회의 결의로도 해산한다.
  reference: 민법 | 총칙 - 법인 해산·청산
  correct: false
  explanation: |
    재단법인에는 사원이 없으므로 '사원이 없게 되어' 해산한다는 규정은 사단법인에만 적용된다(민법 제77조).
    재단법인의 해산사유는 목적 달성 불능, 파산 등이며, 총회 결의에 의한 해산은 해당하지 않는다.
    (2024년 제27회 8번 1번 선지 - 오답)

- year: "민법OX24"
  no: "8-2"
  type: ox
  question: 해산한 법인의 재산은 정관으로 지정한 자에게 귀속하고, 정관에 정함이 없으면 출연자에게 귀속한다.
  reference: 민법 | 총칙 - 법인 해산·청산
  correct: false
  explanation: |
    민법 제80조에 따르면, 정관에 정함이 없으면 이사 또는 청산인이 주무관청의 허가를 얻어 귀속권리자를 지정하고,
    그래도 정할 수 없으면 국고에 귀속한다. '출연자에게 귀속'한다는 것은 틀렸다.
    (2024년 제27회 8번 2번 선지 - 오답)

- year: "민법OX24"
  no: "8-3"
  type: ox
  question: 해산한 법인은 청산의 목적범위 내에서만 권리가 있고 의무를 부담한다.
  reference: 민법 | 총칙 - 법인 해산·청산
  correct: true
  explanation: |
    민법 제81조에 따라, 해산한 법인은 청산의 목적 범위 내에서만 권리가 있고 의무를 부담한다.
    청산 중인 법인은 완전한 법인격이 있으나 그 활동 범위가 청산 목적으로 제한된다.
    (2024년 제27회 8번 3번 선지 - 정답)

- year: "민법OX24"
  no: "8-4"
  type: ox
  question: 청산인은 현존사무의 종결, 채권의 추심 및 채무의 변제, 잔여재산의 인도만 할 수 있다.
  reference: 민법 | 총칙 - 법인 해산·청산
  correct: false
  explanation: |
    민법 제87조에 따른 청산인의 직무는 현존사무의 종결, 채권의 추심 및 채무의 변제, 잔여재산의 인도이나,
    이 외에도 법인을 대표하는 포괄적 권한이 있어 청산에 필요한 행위를 할 수 있다.
    (2024년 제27회 8번 4번 선지 - 오답)

- year: "민법OX24"
  no: "8-5"
  type: ox
  question: 청산인은 알고 있는 채권자에게 채권신고를 최고하여야 하고, 최고를 받은 그 채권자가 채권신고를 하지 않으면 청산으로부터 제외하여야 한다.
  reference: 민법 | 총칙 - 법인 해산·청산
  correct: false
  explanation: |
    민법 제89조에 따라, 알고 있는 채권자는 최고와 무관하게 청산에서 제외될 수 없다.
    청산인은 알고 있는 채권자에게 개별 통지를 해야 하며, 신고하지 않더라도 이를 청산에서 제외하지 못한다.
    (2024년 제27회 8번 5번 선지 - 오답)

- year: "민법OX24"
  no: "9-1"
  type: ox
  question: 법인은 법률의 규정에 의함이 아니면 성립하지 못한다.
  reference: 민법 | 총칙 - 법인
  correct: true
  explanation: |
    민법 제31조의 법인법정주의에 따라, 법인은 법률의 규정에 의해서만 성립할 수 있다.
    (2024년 제27회 9번 1번 선지 - 정답)

- year: "민법OX24"
  no: "9-2"
  type: ox
  question: 감사의 임면에 관한 규정은 정관의 필요적 기재사항이므로 감사의 성명과 주소는 법인의 등기사항이다.
  reference: 민법 | 총칙 - 법인
  correct: false
  explanation: |
    민법 제40조의 필요적 기재사항에는 '이사의 임면에 관한 규정'이 포함되지만, 감사 임면은 임의적 기재사항이다.
    또한 등기사항(민법 제49조)은 이사의 성명·주소이며, 감사의 성명·주소는 등기사항이 아니다.
    (2024년 제27회 9번 2번 선지 - 오답)

- year: "민법OX24"
  no: "9-3"
  type: ox
  question: 법인과 이사의 이익이 상반하는 사항에 관하여는 그 이사는 대표권이 없다.
  reference: 민법 | 총칙 - 법인
  correct: true
  explanation: |
    민법 제64조에 따라, 법인과 이사의 이익이 상반하는 사항에 관하여 그 이사는 대표권이 없으며, 이 경우 감사가 대표한다.
    (2024년 제27회 9번 3번 선지 - 정답)

- year: "민법OX24"
  no: "9-4"
  type: ox
  question: 사단법인의 사원의 지위는 정관에 별도의 정함이 있으면 상속될 수 있다.
  reference: 민법 | 총칙 - 법인
  correct: true
  explanation: |
    사원권은 원칙적으로 일신전속적이어서 상속되지 않으나, 정관에 특별한 규정이 있으면 상속이 가능하다(판례).
    (2024년 제27회 9번 4번 선지 - 정답)

- year: "민법OX24"
  no: "9-5"
  type: ox
  question: 재단법인의 목적을 달성할 수 없는 경우, 설립자는 주무관청의 허가를 얻어 설립의 취지를 참작하여 그 목적에 관한 정관규정을 변경할 수 있다.
  reference: 민법 | 총칙 - 법인
  correct: true
  explanation: |
    민법 제46조에 따라, 재단법인의 목적 달성이 불가능한 경우 설립자는 주무관청의 허가를 얻어 정관을 변경할 수 있다.
    (2024년 제27회 9번 5번 선지 - 정답)

- year: "민법OX24"
  no: "10-ㄱ"
  type: ox
  question: 총유물에 관한 보존행위는 특별한 사정이 없는 한 법인 아닌 사단의 사원 각자가 할 수 있다.
  reference: 민법 | 총칙 - 법인 아닌 사단
  correct: false
  explanation: |
    총유물의 보존행위는 사원 총회의 결의에 의하거나 정관에서 정한 방법으로 해야 하며(민법 제276조),
    사원 각자가 단독으로 보존행위를 할 수 없다는 것이 판례의 입장이다.
    (2024년 제27회 10번 ㄱ 선지 - 오답)

- year: "민법OX24"
  no: "10-ㄴ"
  type: ox
  question: 법인 아닌 재단은 법인격이 인정되지 않지만, 대표자 또는 관리인이 있는 경우에는 민사소송의 당사자능력은 인정된다.
  reference: 민법 | 총칙 - 법인 아닌 사단
  correct: true
  explanation: |
    민사소송법 제52조에 따라, 법인 아닌 사단이나 재단도 대표자 또는 관리인이 있으면 당사자능력이 인정된다.
    법인격과 당사자능력은 별개의 개념이다.
    (2024년 제27회 10번 ㄴ 선지 - 정답)

- year: "민법OX24"
  no: "10-ㄷ"
  type: ox
  question: 공동주택의 입주자대표회의는 동별 세대수에 비례하여 선출되는 동별 대표자를 구성원으로 하는 법인 아닌 사단에 해당한다.
  reference: 민법 | 총칙 - 법인 아닌 사단
  correct: true
  explanation: |
    입주자대표회의는 공동주택관리법에 따라 구성되는 법인 아닌 사단으로,
    동별 대표자를 구성원으로 하며 구성원 변경과 무관하게 단체 동일성이 유지된다(판례).
    (2024년 제27회 10번 ㄷ 선지 - 정답)

- year: "민법OX24"
  no: "10-ㄹ"
  type: ox
  question: 민법은 법인 아닌 재단의 재산 소유를 단독소유로 규정하고 있으므로, 법인 아닌 재단 자체의 명의로 부동산등기를 할 수 있다.
  reference: 민법 | 총칙 - 법인 아닌 사단
  correct: false
  explanation: |
    민법은 법인 아닌 재단의 재산에 관하여 명시적 규정을 두고 있지 않으며,
    법인 아닌 재단은 법인격이 없어 자체 명의로 부동산등기를 할 수 없다(부동산등기법 제26조 반대해석).
    (2024년 제27회 10번 ㄹ 선지 - 오답)

- year: "민법OX24"
  no: "11-1"
  type: ox
  question: 건물은 토지와 별개의 독립한 동산이며, 이는 민법이 명문으로 규정하고 있다.
  reference: 민법 | 총칙 - 물건
  correct: false
  explanation: |
    건물은 토지와 별개의 독립한 부동산이지 동산이 아니다(민법 제99조 제1항).
    또한 건물과 토지가 별개의 부동산이라는 점은 민법의 명문 규정이 아니라 해석에 의한 것이다.
    (2024년 제27회 11번 1번 선지 - 오답)

- year: "민법OX24"
  no: "11-2"
  type: ox
  question: 지하에 매장되어 있는 미채굴 광물인 금(金)에는 토지의 소유권이 미치지 않는다.
  reference: 민법 | 총칙 - 물건
  correct: true
  explanation: |
    광업법에 따라 지하에 매장된 미채굴 광물에는 토지소유권이 미치지 않고 광업권의 객체가 된다(광업법 제3조).
    (2024년 제27회 11번 2번 선지 - 정답)

- year: "민법OX24"
  no: "11-3"
  type: ox
  question: 토지에 식재된 「입목에 관한 법률」상의 입목은 토지와 별개의 동산이다.
  reference: 민법 | 총칙 - 물건
  correct: false
  explanation: |
    입목에 관한 법률에 따라 등기된 입목은 토지와 별개의 독립한 '부동산'으로 취급된다(입목에 관한 법률 제2조).
    동산이 아니라 부동산이다.
    (2024년 제27회 11번 3번 선지 - 오답)

- year: "민법OX24"
  no: "11-4"
  type: ox
  question: 지하수의 일종인 온천수는 토지와 별개의 부동산이다.
  reference: 민법 | 총칙 - 물건
  correct: false
  explanation: |
    온천수는 토지에 부합되어 토지의 일부를 구성하며, 토지와 별개의 독립한 부동산으로 볼 수 없다(판례).
    (2024년 제27회 11번 4번 선지 - 오답)

- year: "민법OX24"
  no: "11-5"
  type: ox
  question: 토지는 질권의 객체가 될 수 있다.
  reference: 민법 | 총칙 - 물건
  correct: false
  explanation: |
    질권은 동산과 재산권을 목적으로 하며(민법 제329조, 제345조), 부동산인 토지는 질권의 객체가 될 수 없다.
    부동산에는 저당권을 설정한다.
    (2024년 제27회 11번 5번 선지 - 오답)

- year: "민법OX24"
  no: "12-1"
  type: ox
  question: 권리의 객체는 물건에 한정된다.
  reference: 민법 | 총칙 - 물건
  correct: false
  explanation: |
    권리의 객체는 물건에 한정되지 않으며, 권리(준물권), 사람의 행위(채권의 목적), 무형의 이익 등도 권리의 객체가 될 수 있다.
    (2024년 제27회 12번 1번 선지 - 오답)

- year: "민법OX24"
  no: "12-2"
  type: ox
  question: 사람은 재산권의 객체가 될 수 없으나, 사람의 일정한 행위는 재산권의 객체가 될 수 있다.
  reference: 민법 | 총칙 - 물건
  correct: true
  explanation: |
    사람 자체는 권리의 객체가 될 수 없으나, 사람의 노무·행위는 채권의 목적(객체)이 될 수 있다(민법 제373조 등).
    (2024년 제27회 12번 2번 선지 - 정답)

- year: "민법OX24"
  no: "12-3"
  type: ox
  question: 분묘에 안치되어 있는 선조의 유체·유골은 그 제사주재자에게 승계된다.
  reference: 민법 | 총칙 - 물건
  correct: true
  explanation: |
    판례는 분묘에 안치된 선조의 유체·유골을 제사주재자에게 승계되는 유체물로 보고 있다(대법원 판례).
    (2024년 제27회 12번 3번 선지 - 정답)

- year: "민법OX24"
  no: "12-4"
  type: ox
  question: 반려동물은 민법 규정의 해석상 물건에 해당한다.
  reference: 민법 | 총칙 - 물건
  correct: true
  explanation: |
    현행 민법상 물건이란 유체물과 관리할 수 있는 자연력을 말하며(민법 제98조), 반려동물도 유체물로서 물건에 해당한다.
    (2024년 제27회 12번 4번 선지 - 정답)

- year: "민법OX24"
  no: "12-5"
  type: ox
  question: 자연력도 물건이 될 수 있으나, 배타적 지배를 할 수 있는 등 관리할 수 있어야 한다.
  reference: 민법 | 총칙 - 물건
  correct: true
  explanation: |
    민법 제98조에 따라 관리할 수 있는 자연력도 물건이다. 전기, 열에너지 등이 대표적 예이다.
    관리 가능성이 있어야 물건으로 인정된다.
    (2024년 제27회 12번 5번 선지 - 정답)

- year: "민법OX24"
  no: "13-ㄱ"
  type: ox
  question: 양도소득세 회피·투기 목적으로 자신 앞으로 소유권이전등기를 하지 않고 미등기인 채로 매매계약을 체결한 경우는 사회질서에 반하는 법률행위에 해당한다.
  reference: 민법 | 총칙 - 법률행위 무효
  correct: false
  explanation: |
    판례는 단순히 양도소득세 회피 목적의 미등기 전매가 반사회적 법률행위라고 보지 않는다.
    세금 일부를 회피하는 행위가 반드시 민법 제103조의 반사회질서 법률행위에 해당하지는 않는다.
    (2024년 제27회 13번 ㄱ 선지 - 오답)

- year: "민법OX24"
  no: "13-ㄴ"
  type: ox
  question: 보험계약자가 다수의 보험계약을 통하여 보험금을 부정취득할 목적으로 보험계약을 체결한 경우는 사회질서에 반하는 법률행위에 해당한다.
  reference: 민법 | 총칙 - 법률행위 무효
  correct: true
  explanation: |
    보험금을 부정취득할 목적으로 다수의 보험계약을 체결하는 것은 선량한 풍속 기타 사회질서에 반하여 무효이다(판례).
    (2024년 제27회 13번 ㄴ 선지 - 정답)

- year: "민법OX24"
  no: "13-ㄷ"
  type: ox
  question: 전통사찰 주지직을 거액의 금품 대가로 양도·양수하는 약정이 있음을 알고도 방조한 상태에서 한 종교법인의 주지임명행위는 사회질서에 반하는 법률행위에 해당한다.
  reference: 민법 | 총칙 - 법률행위 무효
  correct: false
  explanation: |
    판례는 주지직 양도·양수 약정 자체는 반사회적이나, 그 방조 하에 이루어진 임명행위 자체가 반드시
    민법 제103조의 반사회질서 법률행위에 해당한다고 보기 어렵다는 입장이다.
    (2024년 제27회 13번 ㄷ 선지 - 오답)

- year: "민법OX24"
  no: "14-1"
  type: ox
  question: 민법상 조합은 법인격이 없으므로 조합대리의 경우에는 반드시 조합원 전원의 성명을 표시하여 대리행위를 하여야 한다.
  reference: 민법 | 총칙 - 대리
  correct: false
  explanation: |
    조합 대리 시 반드시 조합원 전원의 성명을 표시할 필요는 없다. 조합의 업무집행자가 조합을 위한 것임을
    표시하고 조합 명칭 또는 대표조합원 명의로 대리행위를 할 수 있다(판례).
    (2024년 제27회 14번 1번 선지 - 오답)

- year: "민법OX24"
  no: "14-2"
  type: ox
  question: 매매계약을 체결할 대리권을 수여받은 대리인이 상대방으로부터 매매대금을 지급받은 경우, 특별한 사정이 없는 한 이를 본인에게 전달하지 않더라도 상대방의 대금지급의무는 소멸한다.
  reference: 민법 | 총칙 - 대리
  correct: true
  explanation: |
    대리인이 대금을 수령할 권한이 있는 경우, 대리인에게 지급하면 본인에게 지급한 것과 같은 효과가 발생한다.
    매매계약 체결 대리권에 대금 수령 권한이 포함되므로, 상대방의 지급의무는 소멸한다(판례).
    (2024년 제27회 14번 2번 선지 - 정답)

- year: "민법OX24"
  no: "14-3"
  type: ox
  question: 임의대리의 경우, 대리권 수여의 원인이 된 법률관계가 기간만료로 종료되었다면 원칙적으로 그 시점에 대리권도 소멸한다.
  reference: 민법 | 총칙 - 대리
  correct: true
  explanation: |
    임의대리권은 수권행위의 기초가 된 법률관계(위임 등)가 종료되면 소멸하는 것이 원칙이다(민법 제128조).
    (2024년 제27회 14번 3번 선지 - 정답)

- year: "민법OX24"
  no: "14-4"
  type: ox
  question: 매매계약의 체결과 이행에 관하여 포괄적으로 대리권을 수여받은 대리인은 특별한 사정이 없는 한 상대방에 대하여 약정된 매매대금지급기일을 연기하여 줄 권한도 가진다.
  reference: 민법 | 총칙 - 대리
  correct: true
  explanation: |
    매매계약의 체결과 이행에 관한 포괄적 대리권에는 대금지급기일 연기와 같은 계약의 이행에 부수하는 권한도 포함된다(판례).
    (2024년 제27회 14번 4번 선지 - 정답)

- year: "민법OX24"
  no: "14-5"
  type: ox
  question: 대여금의 영수권한만을 위임받은 대리인이 그 대여금 채무의 일부를 면제하기 위하여는 본인의 특별수권이 필요하다.
  reference: 민법 | 총칙 - 대리
  correct: true
  explanation: |
    영수(수령) 권한만을 수여받은 대리인은 채무를 면제할 권한을 갖지 않으며, 면제를 하려면 본인의 별도 수권이 필요하다(판례).
    (2024년 제27회 14번 5번 선지 - 정답)

- year: "민법OX24"
  no: "15-ㄱ"
  type: ox
  question: 공경매에 있어서도 불공정한 법률행위에 관한 민법 제104조가 적용된다.
  reference: 민법 | 총칙 - 법률행위 무효
  correct: false
  explanation: |
    공경매(강제경매·임의경매)는 법원의 감독 하에 이루어지는 공적 절차이므로,
    민법 제104조의 불공정한 법률행위 규정은 적용되지 않는다(판례).
    (2024년 제27회 15번 ㄱ 선지 - 오답)

- year: "민법OX24"
  no: "15-ㄴ"
  type: ox
  question: 급부와 반대급부가 현저히 균형을 잃은 법률행위는 궁박, 경솔 또는 무경험으로 인해 이루어진 것으로 추정된다.
  reference: 민법 | 총칙 - 법률행위 무효
  correct: false
  explanation: |
    민법 제104조의 불공정한 법률행위가 성립하려면 급부 불균형 외에 궁박·경솔·무경험도 별도로 증명해야 한다.
    급부 불균형이 있다고 하여 궁박 등이 추정되지는 않는다(판례).
    (2024년 제27회 15번 ㄴ 선지 - 오답)

- year: "민법OX24"
  no: "15-ㄷ"
  type: ox
  question: 대리인이 한 법률행위에 관하여 불공정한 법률행위가 문제되는 경우에 무경험은 대리인을 기준으로 판단하여야 한다.
  reference: 민법 | 총칙 - 법률행위 무효
  correct: true
  explanation: |
    불공정한 법률행위에서 궁박은 본인(피대리인)을 기준으로 하지만, 경솔과 무경험은 대리인을 기준으로 판단한다(판례).
    (2024년 제27회 15번 ㄷ 선지 - 정답)

- year: "민법OX24"
  no: "15-ㄹ"
  type: ox
  question: 대물변제예약의 경우, 대차의 목적물가격과 대물변제의 목적물가격이 불균형한지 여부는 원칙적으로 대물변제 예약 당시를 표준으로 결정한다.
  reference: 민법 | 총칙 - 법률행위 무효
  correct: false
  explanation: |
    대물변제예약의 불균형 여부는 예약 당시가 아니라 '대물변제 이행 시점'을 기준으로 판단한다(판례).
    (2024년 제27회 15번 ㄹ 선지 - 오답)

- year: "민법OX24"
  no: "16-ㄱ"
  type: ox
  question: 표현대리가 성립하여 본인이 이행책임을 지는 경우, 상대방에게 과실이 있더라도 과실상계의 법리가 유추적용되지 않는다.
  reference: 민법 | 총칙 - 대리·표현대리
  correct: true
  explanation: |
    표현대리가 성립하는 경우 본인은 전적으로 이행책임을 지며, 상대방에게 과실이 있더라도 과실상계는 적용되지 않는다(판례).
    (2024년 제27회 16번 ㄱ 선지 - 정답)

- year: "민법OX24"
  no: "16-ㄴ"
  type: ox
  question: 권한을 넘는 표현대리 규정은 법정대리의 경우에도 적용된다.
  reference: 민법 | 총칙 - 대리·표현대리
  correct: true
  explanation: |
    민법 제126조의 권한을 넘는 표현대리는 임의대리뿐만 아니라 법정대리에도 유추 적용된다(판례).
    (2024년 제27회 16번 ㄴ 선지 - 정답)

- year: "민법OX24"
  no: "16-ㄷ"
  type: ox
  question: 대리인의 권한을 넘는 행위가 범죄를 구성하는 경우에는 권한을 넘는 표현대리의 법리는 적용될 여지가 없다.
  reference: 민법 | 총칙 - 대리·표현대리
  correct: false
  explanation: |
    대리행위가 범죄를 구성하더라도 상대방이 선의·무과실인 경우 표현대리가 성립할 수 있다(판례).
    범죄 구성 여부와 표현대리 성립 여부는 별개의 문제이다.
    (2024년 제27회 16번 ㄷ 선지 - 오답)

- year: "민법OX24"
  no: "17-1"
  type: ox
  question: 경개는 취소할 수 있는 법률행위의 법정추인 사유에 해당한다.
  reference: 민법 | 총칙 - 무효와 취소
  correct: true
  explanation: |
    민법 제145조에 따라 이의를 보류하지 않은 경개는 법정추인 사유에 해당한다.
    (2024년 제27회 17번 1번 선지 - 정답)

- year: "민법OX24"
  no: "17-2"
  type: ox
  question: 담보의 제공은 취소할 수 있는 법률행위의 법정추인 사유에 해당한다.
  reference: 민법 | 총칙 - 무효와 취소
  correct: true
  explanation: |
    민법 제145조에 따라 이의를 보류하지 않은 담보의 제공은 법정추인 사유에 해당한다.
    (2024년 제27회 17번 2번 선지 - 정답)

- year: "민법OX24"
  no: "17-3"
  type: ox
  question: 계약의 해제는 취소할 수 있는 법률행위의 법정추인 사유에 해당한다.
  reference: 민법 | 총칙 - 무효와 취소
  correct: false
  explanation: |
    민법 제145조의 법정추인 사유는 전부·일부 이행, 이행 청구, 경개, 담보 제공, 취소할 수 있는 행위로 취득한 권리의 양도, 강제집행이다.
    '계약의 해제'는 법정추인 사유에 해당하지 않는다.
    (2024년 제27회 17번 3번 선지 - 오답)

- year: "민법OX24"
  no: "17-4"
  type: ox
  question: 전부나 일부의 이행은 취소할 수 있는 법률행위의 법정추인 사유에 해당한다.
  reference: 민법 | 총칙 - 무효와 취소
  correct: true
  explanation: |
    민법 제145조 제1호에 따라 전부 또는 일부의 이행은 법정추인 사유이다.
    (2024년 제27회 17번 4번 선지 - 정답)

- year: "민법OX24"
  no: "17-5"
  type: ox
  question: 취소할 수 있는 법률행위로 취득한 권리의 양도는 법정추인 사유에 해당한다.
  reference: 민법 | 총칙 - 무효와 취소
  correct: true
  explanation: |
    민법 제145조 제5호에 따라 취소할 수 있는 행위로 취득한 권리의 전부·일부 양도는 법정추인 사유이다.
    (2024년 제27회 17번 5번 선지 - 정답)

- year: "민법OX24"
  no: "18-ㄱ"
  type: ox
  question: 가장소비대차에서 대주의 계약상 지위를 이전받은 자는 통정허위표시에 기초하여 새로운 법률상 이해관계를 맺은 제3자에 해당한다.
  reference: 민법 | 총칙 - 통정허위표시
  correct: false
  explanation: |
    계약상 지위를 이전받은 자는 기존 계약관계의 당사자 지위를 승계한 것에 불과하여 민법 제108조 제2항의 제3자에 해당하지 않는다(판례).
    제3자는 허위표시에 기초하여 새로운 이해관계를 맺은 자여야 한다.
    (2024년 제27회 18번 ㄱ 선지 - 오답)

- year: "민법OX24"
  no: "18-ㄴ"
  type: ox
  question: 가장채권을 보유하고 있는 자가 파산선고를 받은 경우의 파산관재인은 통정허위표시에 기초하여 새로운 법률상 이해관계를 맺은 제3자에 해당한다.
  reference: 민법 | 총칙 - 통정허위표시
  correct: true
  explanation: |
    파산관재인은 채권자 전체의 이익을 위해 채무자의 재산을 관리하는 지위로, 통정허위표시의 제3자에 해당한다(판례).
    파산관재인은 파산채권자들을 위해 새로운 법률상 이해관계를 가진다.
    (2024년 제27회 18번 ㄴ 선지 - 정답)

- year: "민법OX24"
  no: "18-ㄷ"
  type: ox
  question: 가장전세권설정계약에 의하여 형성된 법률관계로 생긴 전세금반환채권을 가압류한 채권자는 통정허위표시에 기초하여 새로운 법률상 이해관계를 맺은 제3자에 해당한다.
  reference: 민법 | 총칙 - 통정허위표시
  correct: true
  explanation: |
    가장 전세권을 기초로 생긴 전세금반환채권을 가압류한 채권자는 그 허위표시에 기초한 새로운 법률관계를 맺은 자로서 제3자에 해당한다(판례).
    (2024년 제27회 18번 ㄷ 선지 - 정답)

- year: "민법OX24"
  no: "19-1"
  type: ox
  question: 甲이 乙 소유의 X토지를 매수한 후, 甲이 乙에 의하여 유발된 동기의 착오로 매매계약을 체결한 경우 甲은 계약 체결 당시 그 동기를 표시한 경우에 한하여 그 계약을 취소할 수 있다.
  reference: 민법 | 총칙 - 의사표시·착오
  correct: false
  explanation: |
    상대방이 유발한 동기의 착오는 동기가 표시되지 않더라도 취소할 수 있다(판례).
    상대방이 착오를 유발한 경우에는 표시 여부와 무관하게 취소가 허용된다.
    (2024년 제27회 19번 1번 선지 - 오답)

- year: "민법OX24"
  no: "19-2"
  type: ox
  question: 甲이 乙 소유의 X토지를 매수한 후, 甲이 착오를 이유로 매매계약을 취소하려는 경우 乙이 이를 저지하려면 甲의 중대한 과실을 증명하여야 한다.
  reference: 민법 | 총칙 - 의사표시·착오
  correct: true
  explanation: |
    민법 제109조에 따라 착오로 인한 취소는 표의자의 중대한 과실이 없어야 하며,
    취소를 저지하려는 상대방이 표의자의 중대한 과실을 증명해야 한다(판례).
    (2024년 제27회 19번 2번 선지 - 정답)

- year: "민법OX24"
  no: "19-3"
  type: ox
  question: 甲이 乙 소유의 X토지를 매수한 경우, X의 시가에 대한 甲의 착오는 특별한 사정이 없는 한 법률행위의 중요부분에 대한 착오에 해당한다.
  reference: 민법 | 총칙 - 의사표시·착오
  correct: false
  explanation: |
    목적물의 시가에 대한 착오는 동기의 착오에 해당하고, 특별한 사정이 없는 한 법률행위 내용의 중요부분의 착오라고 볼 수 없다(판례).
    (2024년 제27회 19번 3번 선지 - 오답)

- year: "민법OX24"
  no: "19-4"
  type: ox
  question: 甲이 乙 소유의 X토지를 매수한 후, 乙이 甲의 중도금 지급채무 불이행을 이유로 매매계약을 적법하게 해제한 경우 甲은 그 계약내용에 착오가 있었더라도 이를 이유로 취소권을 행사할 여지가 없다.
  reference: 민법 | 총칙 - 의사표시·착오
  correct: false
  explanation: |
    상대방의 해제로 계약이 소멸하더라도, 원래 취소원인이 있었다면 착오 취소권을 행사할 수 있다(판례).
    해제와 취소는 별개의 제도이므로, 해제가 있었다고 하여 취소권이 소멸하는 것은 아니다.
    (2024년 제27회 19번 4번 선지 - 오답)

- year: "민법OX24"
  no: "19-5"
  type: ox
  question: 법률행위 내용의 중요부분의 착오가 되기 위해서는 특별한 사정이 없는 한 착오에 빠진 甲이 그로 인하여 경제적 불이익을 입어야 한다.
  reference: 민법 | 총칙 - 의사표시·착오
  correct: false
  explanation: |
    중요부분의 착오 여부는 표의자가 착오 없었으면 그 의사표시를 하지 않았을 것인가에 의해 판단하며,
    반드시 경제적 불이익이 있어야 하는 것은 아니다(판례).
    (2024년 제27회 19번 5번 선지 - 오답)

- year: "민법OX24"
  no: "20-1"
  type: ox
  question: 교환계약의 당사자가 자기 소유 목적물의 시가를 묵비한 것은 특별한 사정이 없는 한 기망행위가 아니다.
  reference: 민법 | 총칙 - 의사표시·사기·강박
  correct: true
  explanation: |
    시가 고지의무는 원칙적으로 없으므로, 시가를 묵비하는 것만으로는 기망행위가 되지 않는다(판례).
    고지의무가 인정되는 특별한 사정이 있는 경우에만 예외가 인정된다.
    (2024년 제27회 20번 1번 선지 - 정답)

- year: "민법OX24"
  no: "20-2"
  type: ox
  question: 매수인의 대리인이 매도인을 기망하여 매매계약을 체결한 경우, 매수인이 그 대리인의 기망사실을 알 수 없었더라도 매도인은 사기를 이유로 의사표시를 취소할 수 있다.
  reference: 민법 | 총칙 - 의사표시·사기·강박
  correct: true
  explanation: |
    대리인의 기망행위는 본인인 매수인의 행위로 귀속되므로, 민법 제110조 제1항에 따라 매도인은 취소할 수 있다.
    본인의 선의·악의와 무관하게 대리인의 기망은 본인의 기망으로 취급된다.
    (2024년 제27회 20번 2번 선지 - 정답)

- year: "민법OX24"
  no: "20-3"
  type: ox
  question: 양수인의 사기로 의사표시를 한 부동산 양도인이 제3자에 대하여 사기에 의한 의사표시의 취소를 주장하는 경우, 제3자는 특별한 사정이 없는 한 자신의 선의를 증명해야 한다.
  reference: 민법 | 총칙 - 의사표시·사기·강박
  correct: false
  explanation: |
    민법 제110조 제3항의 제3자 보호에서, 선의의 제3자가 보호받기 위해 스스로 선의를 증명할 필요가 없다.
    취소권자(양도인)가 제3자의 악의를 증명해야 취소로 대항할 수 있다(판례).
    (2024년 제27회 20번 3번 선지 - 오답)

- year: "민법OX24"
  no: "20-4"
  type: ox
  question: 매매계약에 있어서 사기에 기한 취소권과 매도인의 담보책임이 경합하는 경우, 매도인으로부터 기망당한 매수인은 사기를 이유로 의사표시를 취소할 수 있다.
  reference: 민법 | 총칙 - 의사표시·사기·강박
  correct: true
  explanation: |
    사기로 인한 취소권과 담보책임은 경합하여 병존하므로, 매수인은 사기를 이유로 취소권을 행사할 수 있다(판례).
    (2024년 제27회 20번 4번 선지 - 정답)

- year: "민법OX24"
  no: "20-5"
  type: ox
  question: 강박에 의하여 의사결정의 자유가 완전히 박탈된 상태에서 이루어진 의사표시는 무효이다.
  reference: 민법 | 총칙 - 의사표시·사기·강박
  correct: true
  explanation: |
    강박으로 의사결정의 자유가 완전히 박탈된 경우에는 의사표시 자체가 없는 것으로 무효이다(판례).
    단순히 자유가 제한된 경우는 취소할 수 있는 데 그치나, 완전한 자유 박탈은 무효이다.
    (2024년 제27회 20번 5번 선지 - 정답)

- year: "민법OX24"
  no: "21-1"
  type: ox
  question: 정지조건 있는 법률행위는 특별한 사정이 없는 한 그 조건이 성취한 때로부터 그 효력이 생긴다.
  reference: 민법 | 총칙 - 조건·기한
  correct: true
  explanation: |
    민법 제147조 제1항에 따라 정지조건 있는 법률행위는 조건 성취 시에 효력이 발생한다.
    (2024년 제27회 21번 1번 선지 - 정답)

- year: "민법OX24"
  no: "21-2"
  type: ox
  question: 해제조건 있는 법률행위는 특별한 사정이 없는 한 그 조건이 성취한 때로부터 그 효력을 잃는다.
  reference: 민법 | 총칙 - 조건·기한
  correct: true
  explanation: |
    민법 제147조 제2항에 따라 해제조건 있는 법률행위는 조건 성취 시 효력을 잃는다.
    (2024년 제27회 21번 2번 선지 - 정답)

- year: "민법OX24"
  no: "21-3"
  type: ox
  question: 법률행위의 조건이 선량한 풍속 기타 사회질서에 위반한 것인 때에는 그 법률행위는 무효로 한다.
  reference: 민법 | 총칙 - 조건·기한
  correct: true
  explanation: |
    민법 제151조 제1항에 따라 불법조건이 붙은 법률행위는 전부 무효이다.
    (2024년 제27회 21번 3번 선지 - 정답)

- year: "민법OX24"
  no: "21-4"
  type: ox
  question: 시기(始期) 있는 법률행위는 그 기한이 도래한 때로부터 그 효력이 소멸한다.
  reference: 민법 | 총칙 - 조건·기한
  correct: false
  explanation: |
    민법 제152조 제1항에 따라 시기(始期) 있는 법률행위는 기한이 도래한 때로부터 효력이 '발생'한다.
    효력이 소멸하는 것은 종기(終期)가 도래할 때이다.
    (2024년 제27회 21번 4번 선지 - 오답)

- year: "민법OX24"
  no: "21-5"
  type: ox
  question: 기한의 이익은 이를 포기할 수 있지만, 상대방의 이익을 해하지 못한다.
  reference: 민법 | 총칙 - 조건·기한
  correct: true
  explanation: |
    민법 제153조 제2항에 따라 기한의 이익은 포기할 수 있으나, 상대방의 이익을 해칠 수 없다.
    예를 들어 이자부 금전채무에서 채무자가 기한의 이익을 포기하여 즉시 변제할 때에는 그때까지의 이자를 지급해야 한다.
    (2024년 제27회 21번 5번 선지 - 정답)

- year: "민법OX24"
  no: "22-1"
  type: ox
  question: 채권 및 소유권은 10년간 행사하지 아니하면 소멸시효가 완성한다.
  reference: 민법 | 총칙 - 소멸시효
  correct: false
  explanation: |
    채권의 소멸시효는 10년이지만(민법 제162조 제1항), 소유권은 소멸시효의 대상이 아니다.
    소유권은 영구적 권리이므로 시효로 소멸하지 않는다.
    (2024년 제27회 22번 1번 선지 - 오답)

- year: "민법OX24"
  no: "22-2"
  type: ox
  question: 지역권은 20년간 행사하지 아니하면 소멸시효가 완성한다.
  reference: 민법 | 총칙 - 소멸시효
  correct: true
  explanation: |
    민법 제162조 제2항에 따라 채권 및 소유권 이외의 재산권(지역권 포함)은 20년간 행사하지 않으면 소멸시효가 완성한다.
    (2024년 제27회 22번 2번 선지 - 정답)

- year: "민법OX24"
  no: "22-3"
  type: ox
  question: 금전채무의 이행지체로 인하여 발생하는 지연손해금은 3년의 단기소멸시효가 적용되지 않는다.
  reference: 민법 | 총칙 - 소멸시효
  correct: true
  explanation: |
    지연손해금은 주채무에 종속하여 주채무의 소멸시효와 같은 기간(10년)이 적용되며, 민법 제163조의 3년 단기시효에 해당하지 않는다(판례).
    (2024년 제27회 22번 3번 선지 - 정답)

- year: "민법OX24"
  no: "22-4"
  type: ox
  question: 이자채권이라도 1년 이내의 정기로 지급하기로 한 것이 아니면 3년의 단기소멸시효가 적용되지 않는다.
  reference: 민법 | 총칙 - 소멸시효
  correct: true
  explanation: |
    민법 제163조 제1호는 '1년 이내의 기간으로 정한 금전 또는 물건의 지급을 목적으로 한 채권'에 3년 시효를 규정한다.
    1년을 초과하는 기간으로 지급하는 이자채권은 이에 해당하지 않는다.
    (2024년 제27회 22번 4번 선지 - 정답)

- year: "민법OX24"
  no: "22-5"
  type: ox
  question: 상행위로 인하여 발생한 상품 판매 대금채권은 3년의 단기소멸시효가 적용된다.
  reference: 민법 | 총칙 - 소멸시효
  correct: true
  explanation: |
    상법 제64조에 따라 상행위로 인한 채권은 5년의 소멸시효가 적용되나, 민법 제163조 제6호의 상인이 판매한 상품의 대가는 3년의 단기시효가 적용된다.
    (2024년 제27회 22번 5번 선지 - 정답)

- year: "민법OX24"
  no: "23-1"
  type: ox
  question: 채권자의 승소 확정판결은 추가적인 조치가 없더라도 소멸시효 중단의 효력이 발생한다.
  reference: 민법 | 총칙 - 소멸시효
  correct: true
  explanation: |
    확정판결은 그 자체로 소멸시효 중단의 효력이 있으며, 판결 확정 시점부터 새로 10년의 시효가 진행된다(민법 제178조 제2항).
    (2024년 제27회 23번 1번 선지 - 정답)

- year: "민법OX24"
  no: "23-2"
  type: ox
  question: 최고는 추가적인 조치가 없더라도 소멸시효 중단의 효력이 발생한다.
  reference: 민법 | 총칙 - 소멸시효
  correct: false
  explanation: |
    최고(催告)는 6개월 내에 재판상 청구, 압류 등의 조치를 취해야 시효중단의 효력이 발생한다(민법 제174조).
    추가 조치 없이는 최고만으로 확정적 시효중단 효력이 생기지 않는다.
    (2024년 제27회 23번 2번 선지 - 오답)

- year: "민법OX24"
  no: "23-3"
  type: ox
  question: 재산명시명령의 송달은 추가적인 조치가 없더라도 소멸시효 중단의 효력이 발생한다.
  reference: 민법 | 총칙 - 소멸시효
  correct: false
  explanation: |
    재산명시명령의 송달은 민법상 소멸시효 중단사유(제168조)에 해당하지 않는다.
    시효중단 효력이 발생하지 않으므로 추가조치가 필요하다.
    (2024년 제27회 23번 3번 선지 - 오답)

- year: "민법OX24"
  no: "23-4"
  type: ox
  question: 이행청구 의사가 표명된 소송고지는 추가적인 조치가 없더라도 소멸시효 중단의 효력이 발생한다.
  reference: 민법 | 총칙 - 소멸시효
  correct: false
  explanation: |
    소송고지는 최고로 볼 수 있으나, 6개월 내에 재판상 청구 등의 후속 조치를 취해야 확정적 중단효력이 발생한다(판례).
    (2024년 제27회 23번 4번 선지 - 오답)

- year: "민법OX24"
  no: "23-5"
  type: ox
  question: 내용증명우편에 의한 이행청구는 추가적인 조치가 없더라도 소멸시효 중단의 효력이 발생한다.
  reference: 민법 | 총칙 - 소멸시효
  correct: false
  explanation: |
    내용증명우편에 의한 이행청구는 최고에 해당하므로, 6개월 내에 재판상 청구 등을 해야만 시효중단의 효력이 확정된다(민법 제174조).
    (2024년 제27회 23번 5번 선지 - 오답)

- year: "민법OX24"
  no: "24-1"
  type: ox
  question: 소멸시효 중단사유인 채무의 승인은 의사표시에 해당한다.
  reference: 민법 | 총칙 - 소멸시효
  correct: false
  explanation: |
    채무의 승인은 관념의 통지(준법률행위)에 해당하며, 의사표시가 아니다(판례).
    따라서 처분능력이나 처분권한이 없어도 시효중단 효력 있는 승인이 가능하다.
    (2024년 제27회 24번 1번 선지 - 오답)

- year: "민법OX24"
  no: "24-2"
  type: ox
  question: 시효중단의 효력 있는 승인에는 상대방의 권리에 관한 처분의 능력이나 권한이 있음을 요하지 아니한다.
  reference: 민법 | 총칙 - 소멸시효
  correct: true
  explanation: |
    민법 제177조에 따라 시효중단을 위한 채무 승인에는 처분 능력·권한이 필요하지 않다.
    채무의 승인은 관념의 통지로서 처분행위가 아니기 때문이다.
    (2024년 제27회 24번 2번 선지 - 정답)

- year: "민법OX24"
  no: "24-3"
  type: ox
  question: 소멸시효 이익의 포기사유인 채무의 묵시적 승인은 관념의 통지에 해당한다.
  reference: 민법 | 총칙 - 소멸시효
  correct: false
  explanation: |
    시효완성 후의 채무 승인(시효이익 포기)은 시효이익을 포기하겠다는 의사표시에 해당한다는 것이 판례의 입장이다.
    시효완성 전 중단을 위한 승인은 관념의 통지이나, 시효완성 후 이익 포기는 의사표시이다.
    (2024년 제27회 24번 3번 선지 - 오답)

- year: "민법OX24"
  no: "24-4"
  type: ox
  question: 시효완성 전에 채무의 일부를 변제한 경우에는 그 수액에 관하여 다툼이 없는 한 채무승인의 효력이 있어 채무 전부에 관하여 소멸시효 이익 포기의 효력이 발생한다.
  reference: 민법 | 총칙 - 소멸시효
  correct: false
  explanation: |
    시효완성 전 일부 변제는 시효중단(채무 승인) 사유에 해당하지만, 이는 시효이익 포기가 아니라 시효중단이다.
    시효이익 포기는 시효완성 후에만 가능하다(민법 제184조 제1항 반대해석).
    (2024년 제27회 24번 4번 선지 - 오답)

- year: "민법OX24"
  no: "24-5"
  type: ox
  question: 채무자가 담보 목적의 가등기를 설정하여 주는 것은 채무의 승인에 해당하므로, 그 가등기가 계속되고 있는 동안 그 피담보채권에 대한 소멸시효는 진행하지 않는다.
  reference: 민법 | 총칙 - 소멸시효
  correct: false
  explanation: |
    담보 목적의 가등기 설정은 채무 승인으로 볼 수 있어 그 시점에 시효가 중단되지만,
    가등기가 계속되는 동안 시효가 진행하지 않는다는 것은 틀렸다. 중단 후 다시 시효는 진행된다(판례).
    (2024년 제27회 24번 5번 선지 - 오답)

- year: "민법OX24"
  no: "25-1"
  type: ox
  question: 소유권이전등기청구권 보전을 위한 가등기가 있는 경우, 소유권이전등기를 청구할 어떤 법률관계가 있다고 추정된다.
  reference: 민법 | 물권법 - 등기·가등기
  correct: false
  explanation: |
    가등기는 순위 보전의 효력만 있을 뿐이고, 가등기가 있다는 사실만으로 소유권이전등기를 청구할 법률관계가 존재한다고 추정되지는 않는다(판례).
    (2024년 제27회 25번 1번 선지 - 오답)

- year: "민법OX24"
  no: "25-2"
  type: ox
  question: 가등기된 소유권이전등기청구권은 타인에게 양도될 수 없다.
  reference: 민법 | 물권법 - 등기·가등기
  correct: false
  explanation: |
    가등기된 소유권이전등기청구권은 양도할 수 있으며, 그 양도와 함께 가등기상의 권리도 이전된다(판례).
    (2024년 제27회 25번 2번 선지 - 오답)

- year: "민법OX24"
  no: "25-3"
  type: ox
  question: 가등기에 기하여 본등기가 마쳐진 경우, 본등기에 의한 물권변동의 효력은 가등기한 때로 소급하여 발생한다.
  reference: 민법 | 물권법 - 등기·가등기
  correct: false
  explanation: |
    가등기에 기한 본등기가 마쳐진 경우, 물권변동의 효력은 본등기 시에 발생한다.
    다만 가등기의 순위 보전 효력에 의해 가등기 후에 마쳐진 등기는 본등기보다 후순위가 된다(부동산등기법 제91조).
    (2024년 제27회 25번 3번 선지 - 오답)

- year: "민법OX24"
  no: "25-4"
  type: ox
  question: 가등기 후에 제3자에게 소유권이전등기가 이루어진 경우, 가등기권리자는 가등기 당시의 소유명의인이 아니라 현재의 소유명의인에게 본등기를 청구하여야 한다.
  reference: 민법 | 물권법 - 등기·가등기
  correct: false
  explanation: |
    가등기권리자는 현재의 소유명의인에게 본등기를 청구할 수 있다는 점은 맞으나,
    "반드시 현재 명의인에게만" 청구해야 한다고 단정할 수 없는 상황이 있을 수 있어 선지가 지나치게 단정적이다.
    (2024년 제27회 25번 4번 선지 - 오답)

- year: "민법OX24"
  no: "25-5"
  type: ox
  question: 가등기권리자는 가등기에 기하여 무효인 중복된 소유권보존등기의 말소를 구할 수 없다.
  reference: 민법 | 물권법 - 등기·가등기
  correct: true
  explanation: |
    가등기는 순위 보전의 효력만 있을 뿐이고, 등기말소를 청구할 수 있는 권리를 부여하지 않는다(판례).
    가등기권리자는 아직 본등기를 경료하지 않았으므로 물권을 취득하지 못하여 말소청구권이 없다.
    (2024년 제27회 25번 5번 선지 - 정답)

- year: "민법OX24"
  no: "26-1"
  type: ox
  question: 자주점유는 소유자와 동일한 지배를 하려는 의사를 가지고 하는 점유를 의미한다.
  reference: 민법 | 물권법 - 점유
  correct: true
  explanation: |
    자주점유란 소유의 의사를 가지고 하는 점유로서(민법 제197조), 소유자와 동일한 지배를 하려는 의사에 기반한 점유를 말한다.
    (2024년 제27회 26번 1번 선지 - 정답)

- year: "민법OX24"
  no: "26-2"
  type: ox
  question: 매매계약이 무효가 되는 사정이 있음을 알지 못하고 부동산을 매수한 자의 점유는 후일 그 매매가 무효로 되면 그 점유의 성질이 타주점유로 변한다.
  reference: 민법 | 물권법 - 점유
  correct: false
  explanation: |
    점유의 성질(자주점유·타주점유)은 점유를 개시할 당시의 권원의 성질에 의해 결정되며,
    이후 매매가 무효로 밝혀진다고 하여 자주점유가 타주점유로 변하지 않는다(판례).
    (2024년 제27회 26번 2번 선지 - 오답)

- year: "민법OX24"
  no: "26-3"
  type: ox
  question: 동산의 무주물선점에 의한 소유권취득은 자주점유인 경우에 인정된다.
  reference: 민법 | 물권법 - 점유
  correct: true
  explanation: |
    민법 제252조에 따라 무주의 동산을 소유의 의사(자주점유)로 점유한 자는 그 소유권을 취득한다.
    (2024년 제27회 26번 3번 선지 - 정답)

- year: "민법OX24"
  no: "26-4"
  type: ox
  question: 무허가 건물 부지가 타인의 소유라는 사정을 알면서 그 건물만을 매수한 경우, 특별한 사정이 없는 한 매수인의 그 부지에 대한 자주점유는 인정되지 않는다.
  reference: 민법 | 물권법 - 점유
  correct: true
  explanation: |
    타인 소유의 토지임을 알면서 건물만 매수한 경우, 그 부지에 대한 점유는 소유의 의사 없는 타주점유에 해당한다(판례).
    (2024년 제27회 26번 4번 선지 - 정답)

- year: "민법OX24"
  no: "26-5"
  type: ox
  question: 타주점유자가 자신의 명의로 소유권이전등기를 마친 것만으로는 점유시킨 자에 대하여 소유의 의사를 표시한 것으로 인정되지 않으므로 자주점유로 전환되었다고 볼 수 없다.
  reference: 민법 | 물권법 - 점유
  correct: true
  explanation: |
    타주점유에서 자주점유로 전환되려면 소유의 의사를 외부에 표시하는 행위가 있어야 하며,
    단순히 등기를 마치는 것만으로는 자주점유로의 전환을 인정할 수 없다(판례).
    (2024년 제27회 26번 5번 선지 - 정답)

- year: "민법OX24"
  no: "27-1"
  type: ox
  question: 지상권을 설정한 토지소유자는 그 토지에 대한 불법점유자에 대하여 물권적 청구권을 행사할 수 없다.
  reference: 민법 | 물권법 - 소유권·물권적 청구권
  correct: false
  explanation: |
    지상권을 설정한 토지소유자도 불법점유자에 대해 소유권에 기한 물권적 청구권을 행사할 수 있다(판례).
    지상권을 설정했다고 하여 소유자가 소유권에 기한 물권적 청구권을 완전히 상실하지는 않는다.
    (2024년 제27회 27번 1번 선지 - 오답)

- year: "민법OX24"
  no: "27-2"
  type: ox
  question: 점유를 상실하여 현실적으로 점유하고 있지 아니한 불법점유자에 대하여 소유자는 그 소유물의 인도를 청구할 수 있다.
  reference: 민법 | 물권법 - 소유권·물권적 청구권
  correct: false
  explanation: |
    소유물반환청구권(민법 제213조)은 현재 점유하고 있는 자를 상대로 청구할 수 있으며,
    이미 점유를 상실한 불법점유자에게는 원칙적으로 인도를 청구할 수 없다(판례).
    (2024년 제27회 27번 2번 선지 - 오답)

- year: "민법OX24"
  no: "27-3"
  type: ox
  question: 소유권을 상실한 전(前)소유자가 그 물건의 양수인에게 인도의무를 부담하는 경우, 제3자인 불법점유자에 대하여 소유권에 기한 물권적 청구권을 행사할 수 있다.
  reference: 민법 | 물권법 - 소유권·물권적 청구권
  correct: false
  explanation: |
    소유권을 상실한 자는 소유권에 기한 물권적 청구권을 행사할 수 없다.
    물권적 청구권은 소유권이 있는 자만이 행사할 수 있으며, 소유권 상실과 동시에 소멸한다(판례).
    (2024년 제27회 27번 3번 선지 - 오답)

- year: "민법OX24"
  no: "27-4"
  type: ox
  question: 소유자는 소유권을 현실적으로 방해하지 않고 그 방해를 할 염려있는 행위를 하는 자에 대하여도 그 예방을 청구할 수 있다.
  reference: 민법 | 물권법 - 소유권·물권적 청구권
  correct: true
  explanation: |
    민법 제214조에 따라 소유자는 소유권의 방해 예방을 청구할 수 있다.
    현실적 방해가 없어도 방해의 염려가 있으면 예방청구가 가능하다.
    (2024년 제27회 27번 4번 선지 - 정답)

- year: "민법OX24"
  no: "27-5"
  type: ox
  question: 지역권자는 지역권의 행사를 방해하는 자에게 승역지의 반환청구를 할 수 있다.
  reference: 민법 | 물권법 - 소유권·물권적 청구권
  correct: false
  explanation: |
    지역권자는 승역지 자체를 점유하는 권리가 없으므로, 승역지의 반환을 청구할 수 없다.
    지역권에 기한 물권적 청구권은 방해제거·방해예방청구에 한정된다(판례).
    (2024년 제27회 27번 5번 선지 - 오답)

- year: "민법OX24"
  no: "28-1"
  type: ox
  question: 공유자는 그 지분권을 다른 공유자의 동의없이 담보로 제공할 수 있다.
  reference: 민법 | 물권법 - 공유
  correct: true
  explanation: |
    공유자는 자신의 지분을 독자적으로 처분·담보제공할 수 있으며, 다른 공유자의 동의가 필요하지 않다(민법 제263조).
    (2024년 제27회 28번 1번 선지 - 정답)

- year: "민법OX24"
  no: "28-2"
  type: ox
  question: 공유자 중 1인이 다른 공유자의 동의없이 그 공유 토지의 특정부분을 매도하여 타인 명의로 소유권이전등기가 마쳐졌다면 그 등기는 전부무효이다.
  reference: 민법 | 물권법 - 공유
  correct: false
  explanation: |
    공유자 중 1인이 다른 공유자의 동의 없이 공유물의 특정부분을 매도한 경우, 그 등기는 처분권한 있는 지분(처분한 공유자의 지분) 범위에서 유효하고 초과 부분만 무효이다(판례).
    전부 무효가 아니라 일부 유효이다.
    (2024년 제27회 28번 2번 선지 - 오답)

- year: "민법OX24"
  no: "28-3"
  type: ox
  question: 공유자가 1년 이상 그 지분비율에 따른 공유물의 관리비용 등의 의무이행을 지체한 경우, 다른 공유자는 상당한 가액으로 그 지분을 매수할 수 있다.
  reference: 민법 | 물권법 - 공유
  correct: true
  explanation: |
    민법 제266조 제2항에 따라, 공유자가 1년 이상 관리비용 등 의무이행을 지체하면 다른 공유자가 상당 가액으로 그 지분을 매수할 수 있다.
    (2024년 제27회 28번 3번 선지 - 정답)

- year: "민법OX24"
  no: "28-4"
  type: ox
  question: 공유물의 소수지분권자가 다른 공유자와 협의없이 공유물의 일부를 독점적으로 점유·사용하고 있는 경우, 다른 소수지분권자는 공유물의 보존행위로서 공유물의 인도를 청구할 수 없다.
  reference: 민법 | 물권법 - 공유
  correct: true
  explanation: |
    소수지분권자는 다른 소수지분권자의 무단 독점점유에 대하여 공유물의 인도를 청구하는 것은 보존행위가 아니라 관리행위에 해당하여 허용되지 않는다(대법원 전원합의체 판례).
    (2024년 제27회 28번 4번 선지 - 정답)

- year: "민법OX24"
  no: "28-5"
  type: ox
  question: 공유자들이 공유물의 무단점유자에게 가지는 차임상당의 부당이득반환채권은 특별한 사정이 없는 한 가분채권에 해당한다.
  reference: 민법 | 물권법 - 공유
  correct: true
  explanation: |
    공유물 무단점유자에 대한 차임상당 부당이득반환채권은 각 공유자가 자신의 지분 비율에 따라 독립적으로 청구할 수 있는 가분채권이다(판례).
    (2024년 제27회 28번 5번 선지 - 정답)

- year: "민법OX24"
  no: "29-ㄱ"
  type: ox
  question: 지상물과 지상권의 분리처분은 지상권과 관련하여 인정된다.
  reference: 민법 | 물권법 - 지상권
  correct: true
  explanation: |
    지상권자는 지상권을 지상물과 분리하여 처분할 수 있다(민법 제282조). 지상물과 지상권의 분리처분이 인정된다.
    (2024년 제27회 29번 ㄱ 선지 - 정답)

- year: "민법OX24"
  no: "29-ㄴ"
  type: ox
  question: 지료 없는 지상권은 지상권과 관련하여 인정된다.
  reference: 민법 | 물권법 - 지상권
  correct: true
  explanation: |
    지상권은 지료의 지급 없이도 성립할 수 있다(민법 제279조). 지료는 지상권의 필수 요소가 아니므로 무상의 지상권도 인정된다.
    (2024년 제27회 29번 ㄴ 선지 - 정답)

- year: "민법OX24"
  no: "29-ㄷ"
  type: ox
  question: 지상권의 법정갱신은 지상권과 관련하여 인정된다.
  reference: 민법 | 물권법 - 지상권
  correct: false
  explanation: |
    민법은 지상권에 대하여 법정갱신(자동갱신) 규정을 두고 있지 않다. 임대차에는 묵시의 갱신(제639조)이 있으나 지상권에는 해당하지 않는다.
    (2024년 제27회 29번 ㄷ 선지 - 오답)

- year: "민법OX24"
  no: "29-ㄹ"
  type: ox
  question: 수목의 소유를 위한 구분지상권은 지상권과 관련하여 인정된다.
  reference: 민법 | 물권법 - 지상권
  correct: false
  explanation: |
    구분지상권(민법 제289조의2)은 지하 또는 지상의 공간 일부에 대해 설정하는 것으로,
    수목의 소유를 목적으로 하는 경우에는 구분지상권이 아닌 일반지상권을 설정해야 한다.
    구분지상권의 목적은 공작물(건물, 터널 등)이다.
    (2024년 제27회 29번 ㄹ 선지 - 오답)

- year: "민법OX24"
  no: "30-1"
  type: ox
  question: 전세목적물의 인도는 전세권의 성립요건이다.
  reference: 민법 | 물권법 - 전세권
  correct: false
  explanation: |
    전세권은 등기에 의해 성립하며(민법 제303조, 제186조), 전세목적물의 인도는 성립요건이 아니다.
    (2024년 제27회 30번 1번 선지 - 오답)

- year: "민법OX24"
  no: "30-2"
  type: ox
  question: 존속기간의 만료로 토지전세계약이 종료되면 그 계약을 원인으로 한 전세권설정등기 절차의 이행청구권은 소멸한다.
  reference: 민법 | 물권법 - 전세권
  correct: true
  explanation: |
    전세계약이 기간 만료로 종료되면 더 이상 전세권설정등기를 청구할 법적 근거가 없으므로 그 이행청구권은 소멸한다(판례).
    (2024년 제27회 30번 2번 선지 - 정답)

- year: "민법OX24"
  no: "30-3"
  type: ox
  question: 전세권이 존속하는 동안 전세권을 존속시키로 하면서 전세금반환채권만을 전세권과 분리하여 확정적으로 양도하는 것은 허용된다.
  reference: 민법 | 물권법 - 전세권
  correct: false
  explanation: |
    전세금반환채권은 전세권과 분리하여 양도할 수 없다. 전세권이 존속하는 동안 전세금반환채권만을 분리·양도하는 것은 허용되지 않는다(판례).
    (2024년 제27회 30번 3번 선지 - 오답)

- year: "민법OX24"
  no: "30-4"
  type: ox
  question: 전세권이 존속하는 동안 목적물의 소유권이 이전되는 경우, 전세권자와 구 소유자 간의 전세권 관계가 신 소유자에게 이전되는 것은 아니다.
  reference: 민법 | 물권법 - 전세권
  correct: false
  explanation: |
    전세권이 설정된 후 목적물 소유권이 이전되면, 전세권 관계는 신 소유자에게 포괄적으로 이전된다.
    전세권은 물권이므로 소유권 변동에 따라 신 소유자가 전세권 의무를 승계한다(판례).
    (2024년 제27회 30번 4번 선지 - 오답)

- year: "민법OX24"
  no: "30-5"
  type: ox
  question: 전세금은 현실적으로 수수되어야 하므로 임차보증금채권으로 전세금 지급에 갈음할 수 없다.
  reference: 민법 | 물권법 - 전세권
  correct: false
  explanation: |
    전세금은 반드시 현금으로 수수될 필요가 없으며, 임차보증금 반환채권으로 전세금 지급에 갈음할 수 있다(판례).
    (2024년 제27회 30번 5번 선지 - 오답)

- year: "민법OX24"
  no: "31-1"
  type: ox
  question: 甲 소유 X주택의 공사수급인 乙이 유치권을 행사하는 경우, 乙이 X에 계속 거주하며 사용하는 것은 특별한 사정이 없는 한 적법하다.
  reference: 민법 | 물권법 - 유치권
  correct: true
  explanation: |
    공사대금채권으로 유치권을 행사하는 자가 유치물인 주택에 거주하며 사용하는 것은
    특별한 사정이 없는 한 유치물의 보존에 필요한 사용에 해당하여 적법하다(대법원 2009다40684 판결).
    (2024년 제27회 31번 1번 선지 - 정답)

- year: "민법OX24"
  no: "31-2"
  type: ox
  question: 甲 소유 X주택의 공사수급인 乙이 유치권을 행사하는 경우, 乙은 X에 관하여 경매를 신청할 수 있으나 매각대금으로부터 우선변제를 받을 수는 없다.
  reference: 민법 | 물권법 - 유치권
  correct: true
  explanation: |
    유치권자는 경매를 신청하여 환가할 수 있으나(민사집행법 제274조), 우선변제권은 없으며
    다른 채권자와 동일한 순위에서 배당을 받는다. 유치권은 우선변제권 없는 담보물권이다.
    (2024년 제27회 31번 2번 선지 - 정답)

- year: "민법OX24"
  no: "31-3"
  type: ox
  question: 甲 소유 X주택의 공사수급인 乙이 유치권을 행사하는 경우, 甲의 X에 관한 소유물반환청구의 소에 대하여 乙이 유치권의 항변을 하는 경우 법원은 상환이행판결을 한다.
  reference: 민법 | 물권법 - 유치권
  correct: true
  explanation: |
    유치권 항변이 인정되면 법원은 피담보채권의 변제와 상환으로 목적물을 인도하라는 상환이행판결(동시이행판결)을 한다(민법 제320조, 판례).
    (2024년 제27회 31번 3번 선지 - 정답)

- year: "민법OX24"
  no: "31-4"
  type: ox
  question: 甲 소유 X주택의 공사수급인 乙이 유치권을 행사하다가 X의 점유를 침탈당한 경우, 1년 내에 점유회수의 소를 제기하여 승소하면 점유를 회복하지 않더라도 유치권은 회복된다.
  reference: 민법 | 물권법 - 유치권
  correct: false
  explanation: |
    유치권의 점유요건은 계속적 점유이므로, 점유를 현실적으로 회복해야 유치권이 회복된다.
    판결만으로 점유가 회복된 것이 아니므로, 실제로 점유를 회복하기 전까지 유치권도 회복되지 않는다(판례).
    (2024년 제27회 31번 4번 선지 - 오답)

- year: "민법OX24"
  no: "31-5"
  type: ox
  question: 甲 소유 X주택의 공사수급인 乙이 유치권을 행사하다가 X의 점유를 침탈당한 경우, 점유침탈자에 대한 유치권 소멸을 원인으로 한 손해배상청구권은 점유를 침탈당한 날부터 1년 내에 행사할 것을 요하지 않는다.
  reference: 민법 | 물권법 - 유치권
  correct: true
  explanation: |
    1년의 단기 제척기간은 점유회수의 소(민법 제204조)에만 적용되며,
    손해배상청구권은 일반 소멸시효(3년 또는 10년)의 적용을 받는다(판례).
    (2024년 제27회 31번 5번 선지 - 정답)

- year: "민법OX24"
  no: "32-1"
  type: ox
  question: 등기된 금액을 초과하는 원본은 저당권의 효력이 미치는 피담보채권의 범위에 속한다.
  reference: 민법 | 물권법 - 저당권
  correct: false
  explanation: |
    민법 제358조에 따라 저당권은 등기된 원본 범위 내에서만 효력이 미치므로, 등기된 금액을 초과하는 원본에는 저당권의 효력이 미치지 않는다.
    (2024년 제27회 32번 1번 선지 - 오답)

- year: "민법OX24"
  no: "32-2"
  type: ox
  question: 저당물의 보존비용은 저당권의 효력이 미치는 피담보채권의 범위에 속한다.
  reference: 민법 | 물권법 - 저당권
  correct: false
  explanation: |
    저당물의 보존비용은 민법 제360조의 피담보채권 범위(원본·이자·위약금·채무불이행으로 인한 손해배상·저당권 실행비용)에 포함되지 않는다.
    (2024년 제27회 32번 2번 선지 - 오답)

- year: "민법OX24"
  no: "32-3"
  type: ox
  question: 저당물의 하자로 인한 손해배상은 저당권의 효력이 미치는 피담보채권의 범위에 속한다.
  reference: 민법 | 물권법 - 저당권
  correct: false
  explanation: |
    민법 제360조의 피담보채권 범위에 저당물의 하자로 인한 손해배상은 포함되지 않는다.
    저당권의 피담보채권은 원본·이자·위약금·채무불이행 손해배상·실행비용이다.
    (2024년 제27회 32번 3번 선지 - 오답)

- year: "민법OX24"
  no: "32-4"
  type: ox
  question: 등기된 손해배상예정액은 저당권의 효력이 미치는 피담보채권의 범위에 속한다.
  reference: 민법 | 물권법 - 저당권
  correct: true
  explanation: |
    민법 제360조에 따라 위약금(손해배상예정액 포함)이 등기된 경우 피담보채권의 범위에 속한다.
    이해관계 있는 제3자가 있으므로 등기된 금액의 범위 내에서 효력이 미친다.
    (2024년 제27회 32번 4번 선지 - 정답)

- year: "민법OX24"
  no: "32-5"
  type: ox
  question: 원본의 이행기일 경과 후 1년분을 넘는 지연배상은 저당권의 효력이 미치는 피담보채권의 범위에 속한다.
  reference: 민법 | 물권법 - 저당권
  correct: false
  explanation: |
    민법 제360조 단서에 따라 이해관계 있는 제3자가 있는 경우, 지연배상은 원본의 이행기일 경과 후 1년분을 한도로 피담보채권 범위에 포함된다.
    1년분을 넘는 지연배상은 저당권의 효력이 미치지 않는다.
    (2024년 제27회 32번 5번 선지 - 오답)

- year: "민법OX24"
  no: "33-1"
  type: ox
  question: 매매의 일방예약은 예약완결권자가 매매를 완결할 의사를 표시하는 때에 매매의 효력이 생긴다.
  reference: 민법 | 채권법 - 매매·예약
  correct: true
  explanation: |
    민법 제564조에 따라 매매의 일방예약에서 예약완결권자가 완결의 의사를 표시하면 그 때 매매계약이 성립한다.
    (2024년 제27회 33번 1번 선지 - 정답)

- year: "민법OX24"
  no: "33-2"
  type: ox
  question: 예약목적물인 부동산을 인도받은 경우, 예약완결권은 제척기간의 경과로 인하여 소멸하지 않는다.
  reference: 민법 | 채권법 - 매매·예약
  correct: false
  explanation: |
    예약완결권은 형성권으로서 10년의 제척기간이 적용되며, 목적물을 인도받았다고 하여 제척기간이 정지되거나 배제되지는 않는다(판례).
    (2024년 제27회 33번 2번 선지 - 오답)

- year: "민법OX24"
  no: "33-3"
  type: ox
  question: 예약완결권을 재판상 행사하는 경우, 그 의사표시가 담긴 소장 부본이 제척기간 내에 상대방에게 송달되면 적법하게 예약완결권을 행사하였다고 볼 수 있다.
  reference: 민법 | 채권법 - 매매·예약
  correct: true
  explanation: |
    재판상 예약완결권 행사는 소장 부본이 상대방에게 송달된 때 의사표시가 도달하므로, 제척기간 내 송달이 이루어지면 적법한 행사이다(판례).
    (2024년 제27회 33번 3번 선지 - 정답)

- year: "민법OX24"
  no: "33-4"
  type: ox
  question: 매매예약 완결의 의사표시 전에 목적물이 멸실된 경우, 매매예약 완결의 의사표시를 하여도 매매의 효력은 발생하지 않는다.
  reference: 민법 | 채권법 - 매매·예약
  correct: true
  explanation: |
    예약완결 전에 목적물이 멸실되면 매매계약의 목적물이 존재하지 않아 완결의 의사표시를 하더라도 매매의 효력이 발생하지 않는다(판례).
    (2024년 제27회 33번 4번 선지 - 정답)

- year: "민법OX24"
  no: "33-5"
  type: ox
  question: 예약완결권의 제척기간 도과 여부는 법원이 직권으로 조사하여 재판에 고려하여야 한다.
  reference: 민법 | 채권법 - 매매·예약
  correct: true
  explanation: |
    제척기간은 소멸시효와 달리 당사자의 항변 없이도 법원이 직권으로 조사하여 적용하여야 한다(판례).
    (2024년 제27회 33번 5번 선지 - 정답)

- year: "민법OX24"
  no: "34-1"
  type: ox
  question: 채무자는 귀책사유가 없으면 민법 제390조의 채무불이행에 따른 손해배상책임을 지지 않는다.
  reference: 민법 | 채권법 - 채무불이행
  correct: true
  explanation: |
    민법 제390조에 따라 채무불이행 손해배상은 채무자의 귀책사유(고의·과실)가 있어야 하며, 귀책사유 없는 채무불이행은 손해배상책임이 없다.
    (2024년 제27회 34번 1번 선지 - 정답)

- year: "민법OX24"
  no: "34-2"
  type: ox
  question: 채무자의 법정대리인이 채무자를 위하여 채무를 이행하는 경우, 법정대리인의 고의나 과실은 채무자의 고의나 과실로 본다.
  reference: 민법 | 채권법 - 채무불이행
  correct: true
  explanation: |
    민법 제391조에 따라 이행보조자(법정대리인 포함)의 고의·과실은 채무자의 고의·과실로 귀속된다.
    (2024년 제27회 34번 2번 선지 - 정답)

- year: "민법OX24"
  no: "34-3"
  type: ox
  question: 채무이행의 불확정한 기한이 있는 경우에는 채무자는 기한이 도래함을 안 때로부터 지체책임이 있다.
  reference: 민법 | 채권법 - 채무불이행
  correct: true
  explanation: |
    민법 제387조 제2항에 따라 불확정 기한이 있는 채무에서 채무자는 기한 도래를 안 때부터 이행지체 책임을 진다.
    (2024년 제27회 34번 3번 선지 - 정답)

- year: "민법OX24"
  no: "34-4"
  type: ox
  question: 특별한 사정으로 인한 손해는 채무자가 그 사정을 알았거나 알 수 있었을 때에 한하여 배상의 책임이 있다.
  reference: 민법 | 채권법 - 채무불이행
  correct: true
  explanation: |
    민법 제393조 제2항에 따라 특별손해는 채무자가 그 특별한 사정을 알았거나 알 수 있었을 때에 한하여 배상책임이 있다.
    (2024년 제27회 34번 4번 선지 - 정답)

- year: "민법OX24"
  no: "34-5"
  type: ox
  question: 채무가 채무자의 법률행위를 목적으로 한 경우, 채무자가 이를 이행하지 않으면 채권자는 채무자의 비용으로 제3자에게 이를 하게 할 것을 법원에 청구할 수 있다.
  reference: 민법 | 채권법 - 채무불이행
  correct: false
  explanation: |
    민법 제389조 제2항에 따라 법률행위를 목적으로 한 채무는 채무자의 의사에 따른 행위가 필요하므로,
    제3자가 대신 이행할 수 없다. 채권자는 손해배상을 청구하거나 직접 강제집행을 할 수 있을 뿐이다.
    (2024년 제27회 34번 5번 선지 - 오답)

- year: "민법OX24"
  no: "35-1"
  type: ox
  question: 건물을 공동으로 상속한 상속인들의 건물철거의무는 불가분채무에 해당한다.
  reference: 민법 | 채권법 - 다수당사자 채권
  correct: true
  explanation: |
    건물철거의무는 성질상 분할이 불가능한 불가분채무이므로, 공동상속인 전원이 공동으로 이행해야 한다(판례).
    (2024년 제27회 35번 1번 선지 - 정답)

- year: "민법OX24"
  no: "35-2"
  type: ox
  question: 자동차를 공유하는 매도인들의 매수인에 대한 자동차인도의무는 불가분채무에 해당한다.
  reference: 민법 | 채권법 - 다수당사자 채권
  correct: true
  explanation: |
    자동차 인도는 성질상 분리하여 이행할 수 없는 불가분채무이다(판례).
    (2024년 제27회 35번 2번 선지 - 정답)

- year: "민법OX24"
  no: "35-3"
  type: ox
  question: 임대목적물을 공유하고 있는 공동임대인의 보증금반환채무는 불가분채무에 해당한다.
  reference: 민법 | 채권법 - 다수당사자 채권
  correct: true
  explanation: |
    공동임대인의 보증금반환채무는 금전채무이지만 임대목적물 공유에서 비롯된 하나의 채무로서 불가분채무에 해당한다(판례).
    (2024년 제27회 35번 3번 선지 - 정답)

- year: "민법OX24"
  no: "35-4"
  type: ox
  question: 공동임차인의 임대인에 대한 임차물반환의무는 불가분채무에 해당한다.
  reference: 민법 | 채권법 - 다수당사자 채권
  correct: false
  explanation: |
    공동임차인의 임차물반환의무는 가분채무로, 각 임차인이 지분에 따라 분할하여 이행하면 된다(판례).
    공동임대인의 보증금반환채무와 달리 공동임차인의 임차물반환의무는 불가분채무가 아니다.
    (2024년 제27회 35번 4번 선지 - 오답)

- year: "민법OX24"
  no: "35-5"
  type: ox
  question: 공유 토지에 수목이 부합되어 이익을 얻은 토지공유자들의 제3자에 대한 부당이득반환채무는 불가분채무에 해당한다.
  reference: 민법 | 채권법 - 다수당사자 채권
  correct: true
  explanation: |
    공유 토지에 수목이 부합하여 공유자들이 이익을 얻은 경우, 그 부당이득반환채무는 공유관계에서 비롯된 불가분채무이다(판례).
    (2024년 제27회 35번 5번 선지 - 정답)

- year: "민법OX24"
  no: "36-1"
  type: ox
  question: 전차인은 전대차계약으로 전대인에 대하여 부담하는 의무 이상으로 임대인에게 의무를 지지 않고, 동시에 임대차계약으로 임차인이 임대인에 대하여 부담하는 의무 이상으로도 의무를 지지 않는다.
  reference: 민법 | 채권법 - 임대차·전대차
  correct: true
  explanation: |
    민법 제630조 제1항에 따라, 전차인은 이중 제한을 받는다: ① 전대차 의무 이상, ② 임대차 의무 이상으로 임대인에게 의무를 지지 않는다.
    (2024년 제27회 36번 1번 선지 - 정답)

- year: "민법OX24"
  no: "36-2"
  type: ox
  question: 전차인은 전대차의 차임지급시기 이후 전대인에게 차임을 지급한 것으로 임대인에게 대항할 수 있다.
  reference: 민법 | 채권법 - 임대차·전대차
  correct: true
  explanation: |
    민법 제630조 제2항에 따라, 전차인이 전대차의 차임지급시기 이후에 전대인에게 차임을 지급한 경우에는 임대인에게 대항할 수 없다. 이 선지는 "이후에 지급한 것"으로 대항할 수 있다고 하므로 옳다.
    (2024년 제27회 36번 2번 선지 - 정답)

- year: "민법OX24"
  no: "36-3"
  type: ox
  question: 전차인이 전대차의 차임지급시기 이전에 전대인에게 차임을 지급한 경우, 임대인의 차임청구 전에 그 차임지급시기가 도래한 때에는 임대인에게 대항할 수 있다.
  reference: 민법 | 채권법 - 임대차·전대차
  correct: true
  explanation: |
    민법 제630조 제2항에 따라, 전대차 지급시기 이전의 선납이라도 임대인의 차임청구 이전에 그 지급시기가 도래하면 임대인에게 대항할 수 있다.
    (2024년 제27회 36번 3번 선지 - 정답)

- year: "민법OX24"
  no: "36-4"
  type: ox
  question: 건물전차인은 임대차 및 전대차의 기간이 동시에 만료되고 건물이 현존하는 경우, 특별한 사정이 없는 한 임대인에 대하여 이전 전대차와 동일한 조건으로 임대할 것을 청구할 수 있다.
  reference: 민법 | 채권법 - 임대차·전대차
  correct: false
  explanation: |
    민법 제643조의 지상물매수청구권은 토지 임차인에게 인정되며, 건물전차인이 임대인에게 임대차 갱신을 청구하는 규정은 없다.
    건물전차인은 임대인과 직접 계약관계가 없으므로 임대인에게 임대를 청구할 수 없다(판례).
    (2024년 제27회 36번 4번 선지 - 오답)

- year: "민법OX24"
  no: "36-5"
  type: ox
  question: 임대차계약이 해지의 통고로 인하여 종료된 경우, 임대인은 전차인에 대하여 그 사유를 통지하지 아니하면 해지로써 전차인에게 대항하지 못한다.
  reference: 민법 | 채권법 - 임대차·전대차
  correct: true
  explanation: |
    민법 제638조에 따라, 임대차가 해지통고로 종료되는 경우 임대인은 전차인에게 그 사유를 통지하지 않으면 해지로써 전차인에게 대항하지 못한다.
    (2024년 제27회 36번 5번 선지 - 정답)

- year: "민법OX24"
  no: "37-1"
  type: ox
  question: 공사도급계약의 경우, 특별한 사정이 없는 한 수급인은 제3자를 사용하여 일을 완성할 수 있다.
  reference: 민법 | 채권법 - 도급
  correct: true
  explanation: |
    도급계약에서 수급인은 도급인의 동의가 없어도 제3자(하도급업자)에게 일을 맡겨 완성할 수 있다(민법 제657조 반대해석, 판례).
    (2024년 제27회 37번 1번 선지 - 정답)

- year: "민법OX24"
  no: "37-2"
  type: ox
  question: 수급인이 완공기한 내에 공사를 완성하지 못한 채 완공기한을 넘겨 도급계약이 해제된 경우, 그 지체상금의 발생 시기는 완공기한 다음 날이다.
  reference: 민법 | 채권법 - 도급
  correct: true
  explanation: |
    지체상금은 약정된 완공기한을 도과한 날부터 발생하므로, 완공기한 다음 날부터 지체상금이 산정된다(판례).
    (2024년 제27회 37번 2번 선지 - 정답)

- year: "민법OX24"
  no: "37-3"
  type: ox
  question: 도급인이 파산선고를 받은 때에는 파산관재인은 도급계약을 해제할 수 있다.
  reference: 민법 | 채권법 - 도급
  correct: true
  explanation: |
    민법 제674조에 따라 도급인이 파산선고를 받으면 수급인 또는 파산관재인은 계약을 해제할 수 있다.
    (2024년 제27회 37번 3번 선지 - 정답)

- year: "민법OX24"
  no: "37-4"
  type: ox
  question: 보수 일부를 선급하기로 하는 특약이 있는 경우, 도급인이 선급금 지급을 지체한 기간만큼은 수급인이 지급하여야 하는 지체상금의 발생기간에서 공제된다.
  reference: 민법 | 채권법 - 도급
  correct: true
  explanation: |
    도급인이 선급금 지급의무를 지체한 경우, 이로 인해 공사가 지연된 기간은 수급인의 지체상금 산정에서 공제된다(판례).
    (2024년 제27회 37번 4번 선지 - 정답)

- year: "민법OX24"
  no: "37-5"
  type: ox
  question: 하자확대손해로 인한 수급인의 손해배상채무와 도급인의 공사대금채무는 동시이행 관계가 인정되지 않는다.
  reference: 민법 | 채권법 - 도급
  correct: false
  explanation: |
    하자확대손해에 대한 수급인의 손해배상채무와 도급인의 공사대금채무는 동일한 계약에서 발생한 것으로 동시이행관계가 인정된다(판례).
    (2024년 제27회 37번 5번 선지 - 오답)

- year: "민법OX24"
  no: "38-1"
  type: ox
  question: 매도인의 소유권이전등기의무가 매수인의 귀책사유에 의해 이행불능이 된 경우, 매수인은 이를 이유로 계약을 해제할 수 있다.
  reference: 민법 | 채권법 - 계약해제·해지
  correct: false
  explanation: |
    자신의 귀책사유로 상대방의 이행불능을 초래한 경우, 그 당사자는 이를 이유로 계약을 해제할 수 없다(판례).
    채무자가 채권자의 귀책사유로 이행이 불능하게 된 경우, 채권자(매수인)는 해제권을 행사할 수 없다.
    (2024년 제27회 38번 1번 선지 - 오답)

- year: "민법OX24"
  no: "38-2"
  type: ox
  question: 부수적 채무의 불이행을 이유로 계약을 해제하기 위해서는 그로 인하여 계약의 목적을 달성할 수 없거나 특별한 약정이 있어야 한다.
  reference: 민법 | 채권법 - 계약해제·해지
  correct: true
  explanation: |
    부수적 채무(주된 급부의무에 부수하는 의무) 위반만으로는 원칙적으로 해제권이 발생하지 않으며,
    계약목적 달성 불능이나 특약이 있는 경우에만 해제할 수 있다(판례).
    (2024년 제27회 38번 2번 선지 - 정답)

- year: "민법OX24"
  no: "38-3"
  type: ox
  question: 소제기로써 계약해제권을 행사한 후 나중에 그 소송을 취하한 때에도 그 행사의 효력에는 영향이 없다.
  reference: 민법 | 채권법 - 계약해제·해지
  correct: true
  explanation: |
    해제권 행사의 의사표시가 담긴 소장이 상대방에게 송달된 때에 해제의 효력이 발생하며,
    이후 소를 취하하더라도 이미 발생한 해제의 효력에는 영향이 없다(판례).
    (2024년 제27회 38번 3번 선지 - 정답)

- year: "민법OX24"
  no: "38-4"
  type: ox
  question: 당사자의 일방 또는 쌍방이 수인인 경우, 해제권이 당사자 1인에 대하여 소멸한 때에는 다른 당사자에 대하여도 소멸한다.
  reference: 민법 | 채권법 - 계약해제·해지
  correct: true
  explanation: |
    민법 제547조 제2항에 따라 해제권의 불가분성 원칙이 적용되어, 해제권이 일부 당사자에 대하여 소멸하면 전원에 대하여 소멸한다.
    (2024년 제27회 38번 4번 선지 - 정답)

- year: "민법OX24"
  no: "38-5"
  type: ox
  question: 일방 당사자의 계약위반을 이유로 계약이 해제된 경우, 계약을 위반한 당사자도 당해 계약이 상대방의 해제로 소멸되었음을 들어 그 이행을 거절할 수 있다.
  reference: 민법 | 채권법 - 계약해제·해지
  correct: true
  explanation: |
    계약이 해제되면 소급하여 소멸하므로(민법 제548조), 위반 당사자도 해제로 인한 계약 소멸을 주장하여 이행을 거절할 수 있다(판례).
    (2024년 제27회 38번 5번 선지 - 정답)

- year: "민법OX24"
  no: "39-1"
  type: ox
  question: 불법도박채무에 대하여 양도담보의 명목으로 소유권이전등기를 해주는 것은 불법원인급여에 해당하지 않는다.
  reference: 민법 | 채권법 - 부당이득
  correct: false
  explanation: |
    불법도박채무의 담보로 소유권이전등기를 해주는 것은 불법원인에 의한 급여에 해당하므로,
    원칙적으로 반환을 청구할 수 없다(민법 제746조, 판례).
    (2024년 제27회 39번 1번 선지 - 오답)

- year: "민법OX24"
  no: "39-2"
  type: ox
  question: 부당이득반환채무는 이행의 기한이 없는 채무로서 이행청구 후 상당한 기간이 경과하면 지체책임이 있다.
  reference: 민법 | 채권법 - 부당이득
  correct: false
  explanation: |
    부당이득반환채무는 기한 없는 채무로서 채권자의 이행청구를 받은 즉시 지체에 빠진다(민법 제387조 제2항, 판례).
    '상당한 기간이 경과하면'이 아니라 '이행청구를 받은 때'부터 지체책임이 발생한다.
    (2024년 제27회 39번 2번 선지 - 오답)

- year: "민법OX24"
  no: "39-3"
  type: ox
  question: 수익자가 부당이득을 얻기 위하여 비용을 지출한 경우, 그 비용은 수익자가 반환하여야 할 이득의 범위에서 공제되지 않는다.
  reference: 민법 | 채권법 - 부당이득
  correct: false
  explanation: |
    수익자가 이익을 얻기 위해 지출한 비용은 이득 산정 시 공제될 수 있다. 반환해야 할 이득은 순이익을 기준으로 하므로, 비용을 공제하는 것이 원칙이다(판례).
    (2024년 제27회 39번 3번 선지 - 오답)

- year: "민법OX24"
  no: "39-4"
  type: ox
  question: 채무없는 자가 착오로 인하여 변제한 경우에 그 변제가 도의관념에 적합한 때에도 그 반환을 청구할 수 있다.
  reference: 민법 | 채권법 - 부당이득
  correct: false
  explanation: |
    민법 제744조에 따라 채무 없는 자가 착오로 변제한 경우에도, 그 변제가 도의관념에 적합한 때에는 반환을 청구하지 못한다.
    (2024년 제27회 39번 4번 선지 - 오답)

- year: "민법OX24"
  no: "39-5"
  type: ox
  question: 불법원인급여가 인정되어 부당이득반환청구가 불가능한 경우, 특별한 사정이 없는 한 그 불법의 원인에 가공한 상대방에게 불법행위에 의한 손해배상청구권도 행사할 수 없다.
  reference: 민법 | 채권법 - 부당이득
  correct: true
  explanation: |
    불법원인급여(민법 제746조)의 경우 부당이득반환청구가 배제되며, 이를 우회하여 불법행위 손해배상으로 실질적으로 반환을 구하는 것도 허용되지 않는다(판례).
    (2024년 제27회 39번 5번 선지 - 정답)

- year: "민법OX24"
  no: "40-1"
  type: ox
  question: 책임능력 있는 17세 乙·丙·丁이 공동으로 甲 소유 X창고의 기계를 고장 내어 甲에게 300만원의 손해가 발생한 경우, 乙·丙·丁이 손해배상채무를 면하려면 스스로 고의나 과실이 없다는 것을 증명해야 한다.
  reference: 민법 | 채권법 - 불법행위
  correct: false
  explanation: |
    불법행위 손해배상에서 고의·과실의 증명책임은 피해자(甲)에게 있는 것이 원칙이다(민법 제750조).
    가해자가 스스로 무과실을 증명해야 하는 것은 사용자책임 등 특별한 경우에 한한다.
    (2024년 제27회 40번 1번 선지 - 오답)

- year: "민법OX24"
  no: "40-2"
  type: ox
  question: 책임능력 있는 17세 乙·丙·丁이 공동으로 甲 소유 X창고의 기계를 고장 낸 경우, 과실비율이 50%인 乙이 甲에게 300만원을 배상한 경우 乙은 丙과 丁에게 구상권을 행사할 수 없다.
  reference: 민법 | 채권법 - 불법행위
  correct: false
  explanation: |
    공동불법행위자 중 1인이 피해자에게 전액을 배상한 경우, 다른 공동불법행위자에게 과실비율에 따른 구상권을 행사할 수 있다(민법 제425조 유추, 판례).
    (2024년 제27회 40번 2번 선지 - 오답)

- year: "민법OX24"
  no: "40-3"
  type: ox
  question: 책임능력 있는 17세 乙·丙·丁이 공동으로 甲 소유 X창고의 기계를 고장 낸 경우, 乙·丙·丁의 과실비율이 동일한 경우 丙은 甲에게 100만원의 손해배상채무만을 부담한다.
  reference: 민법 | 채권법 - 불법행위
  correct: false
  explanation: |
    공동불법행위자는 부진정연대채무를 부담하므로(민법 제760조), 丙은 甲에게 손해 전액인 300만원의 배상책임을 진다.
    내부적으로는 과실비율에 따라 구상하는 것이고, 피해자에 대한 외부적 책임은 전액이다.
    (2024년 제27회 40번 3번 선지 - 오답)

- year: "민법OX24"
  no: "40-4"
  type: ox
  question: 책임능력 있는 17세 乙·丙·丁이 공동으로 甲 소유 X창고의 기계를 고장 낸 경우, 甲이 丁의 친권자 A의 丁에 대한 감독의무 위반과 甲의 손해 사이에 상당인과관계를 증명하면 甲은 A에 대해 일반불법행위에 따른 손해배상책임을 물을 수 있다.
  reference: 민법 | 채권법 - 불법행위
  correct: true
  explanation: |
    책임능력 있는 미성년자의 감독의무자는 민법 제755조 책임은 지지 않으나, 감독의무 위반과 손해 사이의 상당인과관계가 증명되면 민법 제750조의 일반불법행위책임이 성립할 수 있다(판례).
    (2024년 제27회 40번 4번 선지 - 정답)

- year: "민법OX24"
  no: "40-5"
  type: ox
  question: 책임능력 있는 17세 乙·丙·丁이 甲의 부주의를 이용하여 고의로 X창고의 기계를 고장 낸 경우, 甲의 부주의를 이유로 한 과실상계가 적용된다.
  reference: 민법 | 채권법 - 불법행위
  correct: false
  explanation: |
    가해자가 피해자의 부주의를 이용하여 고의로 손해를 가한 경우에는 과실상계를 주장할 수 없다(판례).
    고의 불법행위자가 자신이 악용한 피해자의 과실을 들어 책임을 감경받는 것은 신의칙에 반한다.
    (2024년 제27회 40번 5번 선지 - 오답)
`,E3=`- year: "2025"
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
`,T3=`- year: "2025"
  no: "1"
  type: choice
  question: |
    민법의 법원(法源)에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙 - 법원·관습법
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
  reference: 민법 | 총칙 - 권리의 종류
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
  reference: 민법 | 총칙 - 신의성실 원칙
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
  reference: 민법 | 총칙 - 권리능력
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
  reference: 민법 | 총칙 - 행위능력·미성년자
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
  reference: 민법 | 총칙 - 부재자·실종선고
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
  reference: 민법 | 총칙 - 법인 설립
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
  reference: 민법 | 총칙 - 법인 기관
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
  reference: 민법 | 총칙 - 법인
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
  reference: 민법 | 총칙 - 법인 아닌 사단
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
  reference: 민법 | 총칙 - 물건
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
  reference: 민법 | 총칙 - 법률행위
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
  reference: 민법 | 총칙 - 법률행위 무효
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
  reference: 민법 | 총칙 - 통정허위표시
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
  reference: 민법 | 총칙 - 법률행위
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
  reference: 민법 | 총칙 - 의사표시·착오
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
  reference: 민법 | 총칙 - 의사표시·효력발생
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
  reference: 민법 | 총칙 - 대리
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
  reference: 민법 | 총칙 - 대리·무권대리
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
  reference: 민법 | 총칙 - 무효와 취소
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
  reference: 민법 | 총칙 - 무효와 취소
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
  reference: 민법 | 총칙 - 조건·기한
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
  reference: 민법 | 총칙 - 소멸시효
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
  reference: 민법 | 총칙 - 소멸시효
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
  reference: 민법 | 물권법 - 등기·가등기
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
  reference: 민법 | 물권법 - 점유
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
  reference: 민법 | 물권법 - 소유권·물권적 청구권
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
  reference: 민법 | 물권법 - 공유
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
  reference: 민법 | 물권법 - 상린관계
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
  reference: 민법 | 물권법 - 전세권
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
  reference: 민법 | 물권법 - 유치권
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
  reference: 민법 | 물권법 - 저당권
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
  reference: 민법 | 채권법 - 변제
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
  reference: 민법 | 채권법 - 보증채무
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
  reference: 민법 | 채권법 - 계약해제·해지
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
  reference: 민법 | 채권법 - 매매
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
  reference: 민법 | 채권법 - 임대차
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
  reference: 민법 | 채권법 - 위임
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
  reference: 민법 | 채권법 - 부당이득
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
  reference: 민법 | 채권법 - 불법행위
  explanation: |
    A회사는 甲의 사용자이지만, 사고는 퇴근 후 개인 용무 중에 발생한 것으로 사무집행 관련성이 없다. 따라서 A는 사용자책임을 지지 않는다(민법 제756조). 퇴근 후 개인적 행위는 사무집행 범위를 벗어난다.
  options:
    - text: 甲은 丙의 사망에 대하여 불법행위책임을 진다.
    - text: 丙의 사망으로 인한 손해발생과 乙의 감독의무 위반이 상당인과관계가 있으면 乙은 일반불법행위 책임을 진다.
    - text: A는 甲과 연대하여 丙에게 사용자책임을 진다.
      correct: true
    - text: 丙의 배우자는 재산상의 손해가 없어도 甲에 대하여 위자료를 청구할 수 있다.
    - text: 위 사고와 관련하여 丙에게 과실이 있는 경우, 특별한 사정이 없는 한 과실상계에 관한 민법의 규정이 적용된다.
`,j3=`- year: "2025"
  no: "1"
  type: choice
  question: |
    주택법령상 리모델링에 관한 설명으로 옳은 것은?
  reference: 주택관리관계법규(객관식) - 주택법
  explanation: |
    50세대 이상으로 세대수가 증가하는 리모델링을 허가하려는 경우 기반시설의 영향이나 도시·군관리계획과의 부합 여부 등에 대하여 「국토의 계획 및 이용에 관한 법률」에 따라 설치된 시·군·구도시계획위원회의 심의를 거쳐야 한다. ①공동주택 리모델링 허가는 시장·군수·구청장이 한다. ②동의 철회는 허가신청서 제출 전까지. ④입주자대표회의가 하려면 입주자 과반수가 아니라 주택단지 소유자 전원의 동의가 필요하다(주택법 시행령 별표 4). ⑤관리주체가 하려면 입주자 3분의 2가 아니라 입주자 전체의 동의가 필요하다(같은 별표).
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
    토지임대부 분양주택 입주자의 거주의무기간은 5년이다(주택법 시행령 제60조의2제1항제4호).
    ① 거주의무자에서 상속받은 자는 제외된다(주택법 제57조의2제1항).
    ③ 거주의무를 이행하지 않으면 양도할 수 없고, 양도에는 매매뿐 아니라 증여도 포함된다. 상속만 제외된다(같은 조 제2항).
    ④ 60일이 아니라 최초 입주가능일부터 90일까지이다(시행령 제60조의2제2항제1호다목).
    ⑤ 서류 제출을 요구할 수 있는 자는 국토교통부장관 또는 지방자치단체의 장이다. 행정안전부장관이 아니다(법 제57조의3제1항).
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
    입주자저축취급기관의 장은 입주자저축정보를 제공한 사실을 명의인에게 통보하지 아니할 수 있다. 다만, 명의인이 요구할 때에는 통보하여야 한다(주택법 제56조제7항). 따라서 언제나 통보하여야 한다는 ⑤가 옳지 않다.
    ① 주택법 제56조제2항, ② 같은 조 제3항, ③ 같은 조 제4항, ④ 주택법 시행령 제58조의3의 내용으로 옳다.
    ※ 법 개정: ④의 협의 상대는 현재 재정경제부장관이다(시행령 2025. 12. 30. 개정).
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
    투기과열지구는 국토교통부장관 또는 시·도지사가 주거정책심의위원회의 심의를 거쳐 지정한다(주택법 제63조제1항).
    ② 전매제한을 위반한 전매는 벌칙 대상이다. 3년 이하의 징역 또는 3천만원 이하의 벌금에 처하고, 이익의 3배가 3천만원을 넘으면 그 금액까지 벌금이 올라간다(법 제101조제2호).
    ③ 시·도 단위가 아니라 시·군·구 또는 읍·면·동의 지역 단위로 지정한다(법 제63조제1항).
    ④ 20퍼센트가 아니라 30퍼센트 이상 감소한 곳이다(시행령 제72조의2제1항제2호가목).
    ⑤ 수도권은 3년, 수도권 외의 지역은 1년이다(시행령 별표 3).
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
    공동관리는 시장·군수·구청장이 아니라 입주자대표회의가 정한다. 입주자대표회의는 관리에 필요하다고 인정하면 인접한 공동주택단지와 공동으로 관리하게 할 수 있고(공동주택관리법 제8조제1항), 이때 단지별로 입주자등 과반수의 서면동의를 받아야 한다(같은 조 제2항).
    ② 시행령 제4조제5항, ③ 시행령 제3조제2호, ④ 시행령 제3조제1호, ⑤ 법 제8조제1항의 내용으로 옳다.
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
    개인이 내는 서류는 보증보험 가입증명서가 아니라 자산평가서와 그 증명서류이다(공동주택관리법 시행규칙 제28조제2항제2호).
    첨부서류: 납입자본금에 관한 증명서류(법인) 또는 자산평가서와 그 증명서류(개인), 장비보유현황 및 그 증명서류, 기술자의 기술자격 및 주택관리사의 자격에 관한 증명서 사본, 사무실 확보를 증명하는 서류.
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
    주요구조부의 해체 없이 주계단·피난계단 또는 특별피난계단을 수선하는 것은 신고 대상인 대수선이다. 신고를 하면 건축허가를 받은 것으로 본다(건축법 제14조제1항제4호, 시행령 제11조제2항제6호).
    ① 착공신고를 하는 때에 제출하는 것은 맞지만, 높이 기준이 10미터가 아니라 13미터 이상이다(시행령 제32조제2항제3호).
    ② 1.5미터가 아니라 1.2미터 이상이다(시행령 제40조제1항).
    ③ 연면적 1천 제곱미터 이상인 건축물은 방화벽으로 구획하되 각 구획의 바닥면적 합계가 1천 제곱미터 미만이어야 한다. 그러나 주요구조부가 내화구조이거나 불연재료인 건축물은 이 의무에서 제외된다(시행령 제57조제1항).
    ④ 발코니의 경계벽에 피난구를 설치한 경우에는 대피공간을 설치하지 않을 수 있다(시행령 제46조제5항제2호).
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
    ㄱ(틀림): 승강기는 6층 이상이면서 연면적이 2천제곱미터 이상인 건축물에 설치하여야 한다. 두 요건을 모두 갖추어야 하는데, 7층이지만 연면적이 1천8백제곱미터이므로 의무가 없다(건축법 제64조제1항).
    ㄴ(옳음): 30층 이상이면 고층건축물이므로(법 제2조제1항제19호) 승용승강기 중 1대 이상을 피난용승강기로 설치하여야 한다(법 제64조제3항).
    ㄷ(틀림): 각 층으로부터 피난층까지 이르는 승강로를 단일구조로 연결하여 설치하여야 한다(시행령 제91조제2호).
    ㄹ(옳음): 승강기탑은 바닥면적에 산입하지 않는다(시행령 제119조제1항제3호라목).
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
    지분적립형 분양주택의 거주의무는 소유권보존등기와 동시에 부기등기하여야 한다(공공주택 특별법 제49조의5제10항).
    ① 3년이 아니라 1년 이내에는 증액하지 못한다(법 제49조제2항).
    ② 2개월이 아니라 3개월 이상 연속하여 연체한 경우이다(시행령 제47조제1항제2호).
    ③ 임대의무기간이 10년 이하이면 전대가 허용될 수 있다. 다만, 세대구성원 1인이 아니라 모두가, 6개월이 아니라 1년 이상 국외에 머무르거나 국외로 이주하는 경우여야 한다(시행령 제48조제1항제1호다목).
    ⑤ 2개월이 아니라 3개월 이내에 입주할 수 없는 경우이다(시행령 제47조제3항제4호).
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
    100세대 이상의 공동주택을 임대하는 임대사업자가 임대차기간 등 임대차계약에 관한 사항을 변경하여 신고하는 경우에는 변경예정일 1개월 전까지 신고하여야 한다(민간임대주택에 관한 특별법 제46조제2항). 변경한 날부터 3개월 이내는 그 밖의 임대사업자에게 적용되는 일반 기준이다(같은 조 제1항).
    ① 법 제42조제2항, ③ 법 제42조제1항제2호, ④ 법 제47조제1항, ⑤ 법 제52조제1항 단서와 시행령 제42조제2항의 내용으로 옳다.
    ※ 법 개정: 2027. 3. 9.부터는 1개월 전까지 신고하는 것이 현저히 곤란한 경우로서 대통령령으로 정하는 사유가 있으면 변경한 날부터 15일 이내에 신고할 수 있다.
  options:
    - text: 공공지원민간임대주택의 임차인은 거짓이나 그 밖의 부정한 방법으로 공공지원민간임대주택을 공급받아서는 아니 된다.
    - text: 100세대 이상의 공동주택을 임대하는 임대사업자는 임대차기간을 변경한 날부터 3개월 이내에 시장·군수·구청장에게 변경신고를 하여야 한다.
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
    국토교통부장관은 소규모 취약시설의 관리자, 소유자 또는 관계 행정기관의 장이 요청하는 경우 안전점검 등을 실시할 수 있다(시설물안전법 제19조제1항). 실시하여야 한다가 아니라 할 수 있다는 재량 규정이므로 ③이 옳지 않다.
    ① 시행령 제8조제1항 단서, ② 법 제26조제3항제1호(시험 당시에는 시행령 제10조), ④ 법 제11조제2항, ⑤ 법 제23조제1항의 내용으로 옳다.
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
    관리단집회는 구분소유자 전원이 동의하면 소집절차를 거치지 아니하고 소집할 수 있다(집합건물법 제35조).
    ① 종료되기 2개월 전이 아니라 매년 회계연도 종료 후 3개월 이내에 정기 관리단집회를 소집하여야 한다(제32조).
    ② 관리인이 없으면 구분소유자의 5분의 1 이상이 소집할 수 있고, 이 정수는 규약으로 감경할 수 있다(제33조제4항).
    ③ 1주일 전 통지 기간은 규약으로 달리 정할 수 있다(제34조제1항).
    ⑤ 점유자는 목적사항에 관하여 이해관계가 있으면 집회에 출석하여 의견을 진술할 수 있다(제40조제1항).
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
    지정을 고시한 날부터 2년이 되는 날까지 재정비촉진계획이 결정되지 아니하면, 그 2년이 되는 날의 다음 날에 지정의 효력이 상실된다. 시·도지사 또는 대도시 시장은 이 기간을 1년의 범위에서 연장할 수 있다(도시재정비법 제7조제1항).
    ① 법 제6조제3항, ② 법 제2조제1호, ④ 법 제11조제3항, ⑤ 법 제6조제4항의 내용으로 옳다.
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
    정기검사의 검사기간은 검사주기 도래일 전후 각각 30일 이내이다(승강기 안전관리법 시행규칙 제54조제4항).
    ② 15일이 아니라 30일 이내에, 시장·군수·구청장이 아니라 행정안전부장관에게 통보하여야 한다(법 제29조제3항). 통보서는 한국승강기안전공단에 제출한다(시행규칙 제50조).
    ③ 설치인가를 받는 것이 아니라, 설치를 끝낸 날부터 10일 이내에 한국승강기안전공단에 설치신고를 하여야 한다(시행규칙 제46조제1항).
    ④ 검사주기는 2년 이하로 하되, 승강기의 종류 및 사용 연수 등을 고려하여 승강기별로 다르게 할 수 있다(법 제32조제1항제1호).
    ⑤ 재산피해는 2천만원이 아니라 사고당 1천만원 이상이다(시행령 제27조제3항제4호). 사망은 1인당 8천만원 이상이다(같은 항 제1호).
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
    ㄱ(옳음): 전기요금을 산정하기 위하여 행정안전부장관 또는 지방자치단체의 장에게 주민등록전산정보자료를 요청할 수 있다(전기사업법 제17조의2제1항, 시행령 제7조의4제1호).
    ㄴ(옳음): 설비용량 2만킬로와트 이하인 발전사업자가 생산한 전력은 우선적으로 구매할 수 있다(법 제31조제4항제1호, 시행령 제19조제5항).
    ㄷ(틀림): 보완공급약관은 전기위원회의 허가가 아니라 주무부장관의 인가를 받아야 한다(법 제16조의3제3항). 전기위원회는 인가 전에 심의를 한다(같은 조 제4항, 제16조제2항).
    ※ 법 개정: 인가권자는 시험 당시 산업통상자원부장관이었으나, 2025. 10. 1.부터 기후에너지환경부장관이다.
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
    조합장은 선임일부터 준공인가가 아니라 관리처분계획인가를 받을 때까지 해당 정비구역에서 거주하여야 한다. 영업을 하는 자는 거주 대신 영업을 하면 된다(도시정비법 제41조제1항).
    ① 법 제43조제1항제3호, ③ 시행령 제44조제4항제1호, ④ 법 제44조제3항의 내용으로 옳다.
    ② 조합장이 아닌 조합임원은 대의원이 될 수 없으므로 감사도 대의원이 될 수 없다(법 제46조제3항).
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
    하나의 소방용품에 성능인증 사항이 두 가지 이상 결합된 경우에는 해당 성능인증 시험을 모두 실시하고 하나의 성능인증을 할 수 있다(소방시설법 제40조제6항). 시험을 모두 실시한다는 부분은 맞고, 하나의 성능인증을 할 수 없다는 부분이 틀리다.
    ① 시행령 별표 3 제2호나목, ③ 법 제37조제3항, ④ 시행령 제19조, ⑤ 법 제42조제2항의 내용으로 옳다.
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
  explanation: |
    주택법 제2조제18호. 공구는 하나의 주택단지를 둘 이상으로 나눈 구역으로, 착공신고와 사용검사를 별도로 수행할 수 있다. 사업의 시작(착공신고)과 끝(사용검사)을 공구별로 따로 한다고 이해하면 된다.
  answer: "ㄱ: 주택단지, ㄴ: 사용검사"

- year: "2025"
  no: "50"
  type: short-answer
  question: |
    주택법 시행령 제86조(주택상환사채의 상환 등) 제1항 규정이다. ( )에 들어갈 아라비아 숫자를 쓰시오.

    주택상환사채의 상환기간은 ( ㄱ )년을 초과할 수 없다.
  reference: 주택관리관계법규(주관식) - 주택법 시행령
  explanation: |
    주택법 시행령 제86조제1항. 주택상환사채의 상환기간은 3년을 초과할 수 없다. 이 기간은 사채 발행일부터 주택의 공급계약체결일까지로 계산한다(제2항).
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
  explanation: |
    주택법 제75조제2항. 리모델링 지원센터는 리모델링주택조합 설립 지원, 설계자 및 시공자 선정 지원, 권리변동계획 수립 지원을 한다. 조합 설립 → 업체 선정 → 권리 정리의 사업 순서로 기억하면 된다. 설치 주체는 시장·군수·구청장이다.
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
  explanation: |
    공동주택관리법 제7조제1항. 위탁관리를 정하면 입주자대표회의가 주택관리업자를 선정한다. 입찰의 종류와 참가자격 제한 등을 정하는 것은 경쟁입찰이고, 계약상대자와 계약 조건을 정하는 것은 수의계약이다. 어느 쪽이든 중요사항은 전체 입주자등 과반수의 동의를 얻어야 한다.
  answer: "ㄱ: 주택관리업자, ㄴ: 경쟁, ㄷ: 수의"

- year: "2025"
  no: "53"
  type: short-answer
  question: |
    공동주택관리법 시행령 제21조의3(층간소음관리위원회 구성원의 교육) 제2항 규정이다. ( )에 들어갈 아라비아 숫자를 쓰시오.

    층간소음관리위원회의 구성원은 매년 ( ㄱ )시간의 층간소음예방등교육을 이수해야 한다.
  reference: 주택관리관계법규(주관식) - 공동주택관리법 시행령
  explanation: |
    공동주택관리법 시행령 제21조의3제2항. 층간소음관리위원회의 구성원은 매년 4시간의 층간소음예방등교육을 이수해야 한다.
  answer: "ㄱ: 4"

- year: "2025"
  no: "54"
  type: short-answer
  question: |
    공동주택관리법 시행령 제26조(관리비등의 사업계획 및 예산안 수립 등) 제1항 규정이다. ( )에 들어갈 아라비아 숫자와 용어를 쓰시오.

    의무관리대상 공동주택의 관리주체는 다음 회계연도에 관한 관리비등의 사업계획 및 예산안을 매 회계연도 개시 ( ㄱ )개월 전까지 ( ㄴ )에 제출하여 승인을 받아야 하며, 승인사항에 변경이 있는 때에는 변경승인을 받아야 한다.
  reference: 주택관리관계법규(주관식) - 공동주택관리법 시행령
  explanation: |
    공동주택관리법 시행령 제26조제1항. 사업계획 및 예산안은 매 회계연도 개시 1개월 전까지 입주자대표회의의 승인을 받는다. 사업실적서 및 결산서는 회계연도 종료 후 2개월 이내에 제출한다(같은 조 제3항). "시작 전 1개월, 끝난 후 2개월"로 구분한다.
  answer: "ㄱ: 1, ㄴ: 입주자대표회의"

- year: "2025"
  no: "55"
  type: short-answer
  question: |
    건축법 제51조(방화지구 안의 건축물) 규정의 일부이다. ( )에 들어갈 용어와 아라비아 숫자를 쓰시오.

    ① 「국토의 계획 및 이용에 관한 법률」 제37조제1항제3호에 따른 방화지구 안에서는 건축물의 주요구조부와 지붕·외벽을 ( ㄱ )구조로 하여야 한다. 다만, 대통령령으로 정하는 경우에는 그러하지 아니한다.
    ② 방화지구 안의 공작물로서 간판, 광고탑, 그 밖에 대통령령으로 정하는 공작물 중 건축물의 지붕 위에 설치하는 공작물이나 높이 ( ㄴ )미터 이상의 공작물은 주요부를 불연(不燃)재료로 하여야 한다.
  reference: 주택관리관계법규(주관식) - 건축법
  explanation: |
    건축법 제51조. 방화지구 안의 건축물은 주요구조부와 지붕·외벽을 내화구조로 해야 한다. 간판·광고탑 등의 공작물은 지붕 위에 설치하거나 높이가 3m 이상이면 주요부를 불연재료로 해야 한다. 건축물은 "내화구조", 공작물은 "불연재료"이다.
  answer: "ㄱ: 내화, ㄴ: 3"

- year: "2025"
  no: "56"
  type: short-answer
  question: |
    건축법 시행령 제34조(직통계단의 설치) 제4항 규정이다. ( )에 들어갈 아라비아 숫자를 쓰시오.

    준초고층 건축물에는 피난층 또는 지상으로 통하는 직통계단과 직접 연결되는 피난안전구역을 해당 건축물 전체 층수의 ( ㄱ )분의 1에 해당하는 층으로부터 상하 ( ㄴ )개층 이내에 1개소 이상 설치하여야 한다. 다만, 국토교통부령으로 정하는 기준에 따라 피난층 또는 지상으로 통하는 직통계단을 설치하는 경우에는 그러하지 아니한다.
  reference: 주택관리관계법규(주관식) - 건축법 시행령
  explanation: |
    건축법 시행령 제34조제4항. 준초고층 건축물의 피난안전구역은 전체 층수의 2분의 1에 해당하는 층으로부터 상하 5개층 이내에 1개소 이상 설치한다. 건물 중간쯤에 한 곳을 둔다고 이해하면 된다.
  answer: "ㄱ: 2, ㄴ: 5"

- year: "2025"
  no: "57"
  type: short-answer
  question: |
    건축법 시행령 제119조(면적 등의 산정방법) 제1항 규정의 일부이다. ( )에 들어갈 용어를 쓰시오.

    법 제84조에 따라 건축물의 면적·높이 및 층수 등은 다음 각 호의 방법에 따라 산정한다.
    6. ( ㄱ ) 높이: 지표면으로부터 건축물의 지붕틀 또는 이와 비슷한 수평재를 지지하는 벽·깔도리 또는 기둥의 상단까지의 높이로 한다.
  reference: 주택관리관계법규(주관식) - 건축법 시행령
  explanation: |
    건축법 시행령 제119조제1항제6호. 처마높이는 지표면으로부터 지붕틀이나 이와 비슷한 수평재를 지지하는 벽·깔도리 또는 기둥의 상단까지의 높이이다. "깔도리"와 "지붕틀"이 나오면 처마높이이다.
  answer: "ㄱ: 처마"

- year: "2025"
  no: "58"
  type: short-answer
  question: |
    공공주택 특별법 제2조(정의) 규정의 일부이다. ( )에 들어갈 아라비아 숫자를 쓰시오.

    "공공주택지구"란 공공주택의 공급을 위하여 공공주택이 전체주택 중 100분의 ( ㄱ ) 이상이 되고, 제6조제1항에 따라 지정·고시하는 지구를 말한다.
  reference: 주택관리관계법규(주관식) - 공공주택 특별법
  explanation: |
    공공주택 특별법 제2조. 공공주택지구는 공공주택이 전체주택 중 100분의 50 이상이 되는 지구로서 제6조제1항에 따라 지정·고시한다. "이상"이므로 정확히 50%여도 된다.
  answer: "ㄱ: 50"

- year: "2025"
  no: "59"
  type: short-answer
  question: |
    민간임대주택에 관한 특별법 제50조(준주택의 용도제한) 제1항 규정이다. ( )에 들어갈 용어를 쓰시오.

    민간임대주택으로 등록한 준주택은 ( ㄱ )이(가) 아닌 용도로 사용할 수 없다.
  reference: 주택관리관계법규(주관식) - 민간임대주택법
  explanation: |
    민간임대주택법 제50조제1항. 민간임대주택으로 등록한 준주택(오피스텔 등)은 주거용이 아닌 용도로 사용할 수 없다.
  answer: "ㄱ: 주거용"

- year: "2025"
  no: "60"
  type: short-answer
  question: |
    시설물의 안전 및 유지관리에 관한 특별법 제56조(비용의 부담) 규정이다. ( )에 들어갈 용어를 쓰시오.

    안전점검등과 성능평가에 드는 비용은 ( ㄱ )이(가) 부담한다. 다만, 하자담보책임기간 내에 ( ㄴ )이(가) 책임져야 할 사유로 정밀안전진단을 실시하여야 하는 경우 그에 드는 비용은 ( ㄴ )이(가) 부담한다.
  reference: 주택관리관계법규(주관식) - 시설물안전법
  explanation: |
    시설물안전법 제56조. 안전점검등과 성능평가의 비용은 관리주체가 부담하는 것이 원칙이다. 다만 하자담보책임기간 내에 시공자가 책임져야 할 사유로 정밀안전진단을 하는 경우에는 시공자가 부담한다.
  answer: "ㄱ: 관리주체, ㄴ: 시공자"

- year: "2025"
  no: "61"
  type: short-answer
  question: |
    화재의 예방 및 안전관리에 관한 법률 제2조(정의) 규정의 일부이다. ( )에 들어갈 용어를 쓰시오.

    "( ㄱ )"이란 화재가 발생할 경우 사회·경제적으로 피해 규모가 클 것으로 예상되는 소방대상물에 대하여 화재위험요인을 조사하고 그 위험성을 평가하여 개선대책을 수립하는 것을 말한다.
  reference: 주택관리관계법규(주관식) - 화재예방법
  explanation: |
    화재예방법 제2조의 정의이다. "화재위험요인 조사 → 위험성 평가 → 개선대책 수립"으로 이어지는 절차를 화재예방안전진단이라고 한다. 피해 규모가 클 것으로 예상되는 소방대상물이 대상이다.
  answer: "ㄱ: 화재예방안전진단"

- year: "2025"
  no: "62"
  type: short-answer
  question: |
    승강기 안전관리법 제31조(승강기의 자체점검) 제1항 규정의 일부이다. ( )에 들어갈 아라비아 숫자와 용어를 쓰시오.

    관리주체는 승강기의 안전에 관한 자체점검을 월 ( ㄱ )회 이상 하고, 그 결과를 대통령령으로 정하는 기간 이내에 제73조에 따른 ( ㄴ )에 입력하여야 한다.
  reference: 주택관리관계법규(주관식) - 승강기안전관리법
  explanation: |
    승강기 안전관리법 제31조제1항. 관리주체는 자체점검을 월 1회 이상 하고 결과를 승강기안전종합정보망에 입력한다. 입력 기한은 자체점검 실시일부터 10일이다(시행령 제29조제3항).
  answer: "ㄱ: 1, ㄴ: 승강기안전종합정보망"

- year: "2025"
  no: "63"
  type: short-answer
  question: |
    전기사업법 제2조(정의) 규정의 일부이다. ( )에 들어갈 용어를 쓰시오.

    12의2. "( ㄱ )"이란 전기자동차충전사업, 소규모전력중개사업, 재생에너지전기공급사업, 통합발전소사업, 재생에너지전기저장판매사업 및 송전제약발생지역전기공급사업을 말한다.
    15. "( ㄴ ) 공급"이란 전기사용자가 언제 어디서나 적정한 요금으로 전기를 사용할 수 있도록 전기를 공급하는 것을 말한다.
  reference: 주택관리관계법규(주관식) - 전기사업법
  explanation: |
    전기사업법 제2조. 전기신사업은 전기자동차충전사업 등 여섯 가지 사업을 묶은 말로, 허가가 아니라 등록 대상이다(제7조의2). 보편적 공급은 언제 어디서나 적정한 요금으로 전기를 쓸 수 있도록 공급하는 것이다.
  answer: "ㄱ: 전기신사업, ㄴ: 보편적"

- year: "2025"
  no: "64"
  type: short-answer
  question: |
    도시 및 주거환경정비법 시행령 제40조(조합임원의 수) 규정이다. ( )에 들어갈 아라비아 숫자를 쓰시오.

    법 제41조제1항에 따라 조합에 두는 이사의 수는 ( ㄱ )명 이상으로 하고, 감사의 수는 1명 이상 3명 이하로 한다. 다만, 토지등소유자의 수가 ( ㄴ )인을 초과하는 경우에는 이사의 수를 5명 이상으로 한다.
  reference: 주택관리관계법규(주관식) - 도시및주거환경정비법 시행령
  explanation: |
    도시정비법 시행령 제40조. 이사는 3명 이상, 감사는 1명 이상 3명 이하를 둔다. 토지등소유자가 100인을 초과하면 이사를 5명 이상 두어야 한다.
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
`,N3=`# 민법 OX 문제집 (주택관리사 시험 대비 - 2025년 제28회 기출 기반)

- year: "민법OX25"
  no: "1-1"
  type: ox
  question: 헌법에 의하여 체결·공포된 조약이 민사에 관한 것이면 민법의 법원(法源)이 될 수 있다.
  reference: 민법 | 총칙 - 법원·관습법
  correct: true
  explanation: |
    헌법 제6조 제1항에 따라 헌법에 의해 체결·공포된 조약은 국내법과 같은 효력을 가지므로 민사에 관한 조약은 민법의 법원이 된다.
    (2025년 제28회 1번 1번 선지 - 정답)

- year: "민법OX25"
  no: "1-2"
  type: ox
  question: 대법원이 제정한 부동산등기규칙은 민법의 법원이 될 수 있다.
  reference: 민법 | 총칙 - 법원·관습법
  correct: true
  explanation: |
    대법원규칙은 법령의 위임에 따른 명령으로 법원성이 인정된다. 민사에 관한 대법원규칙은 민법의 법원이 될 수 있다.
    (2025년 제28회 1번 2번 선지 - 정답)

- year: "민법OX25"
  no: "1-3"
  type: ox
  question: 관습법은 당사자의 주장·증명이 없으면 법원(法院)이 직권으로 이를 확정할 수 없다.
  reference: 민법 | 총칙 - 법원·관습법
  correct: false
  explanation: |
    관습법은 법규범이므로 법원은 당사자의 주장·증명이 없더라도 직권으로 그 존재와 내용을 확정할 수 있다(대법원 판례). 사실인 관습과 달리 직권 조사 대상이다.
    (2025년 제28회 1번 3번 선지 - 오답)

- year: "민법OX25"
  no: "1-4"
  type: ox
  question: 종중 구성원의 자격을 성년남자만으로 제한하는 종래의 관습법은 법적 효력을 상실하였다.
  reference: 민법 | 총칙 - 법원·관습법
  correct: true
  explanation: |
    대법원 전원합의체(2005다1827)는 성년남자만으로 종중 구성원을 제한하는 관습법이 헌법의 양성평등 원칙에 반하여 효력을 상실하였다고 판시하였다.
    (2025년 제28회 1번 4번 선지 - 정답)

- year: "민법OX25"
  no: "1-5"
  type: ox
  question: 민사에 관하여 법률에 규정이 없으면 관습법에 의하고 관습법이 없으면 조리에 의한다.
  reference: 민법 | 총칙 - 법원·관습법
  correct: true
  explanation: |
    민법 제1조의 내용으로, 민사 법원의 적용 순서는 법률 → 관습법 → 조리이다.
    (2025년 제28회 1번 5번 선지 - 정답)

- year: "민법OX25"
  no: "2-1"
  type: ox
  question: 점유권은 절대권이다.
  reference: 민법 | 총칙 - 권리의 종류
  correct: true
  explanation: |
    점유권은 모든 사람에게 주장할 수 있는 절대권(대세권)에 해당한다.
    (2025년 제28회 2번 1번 선지 - 정답)

- year: "민법OX25"
  no: "2-2"
  type: ox
  question: 저당권은 지배권이다.
  reference: 민법 | 총칙 - 권리의 종류
  correct: true
  explanation: |
    저당권은 목적물을 직접 지배하여 이익을 얻는 지배권(물권)에 해당한다.
    (2025년 제28회 2번 2번 선지 - 정답)

- year: "민법OX25"
  no: "2-3"
  type: ox
  question: 지상권자의 지상물매수청구권은 형성권이다.
  reference: 민법 | 총칙 - 권리의 종류
  correct: true
  explanation: |
    지상물매수청구권은 일방적 의사표시만으로 매매의 효과를 발생시키는 형성권이다(민법 제283조).
    (2025년 제28회 2번 3번 선지 - 정답)

- year: "민법OX25"
  no: "2-4"
  type: ox
  question: 매매에서의 일방예약완결권은 형성권이다.
  reference: 민법 | 총칙 - 권리의 종류
  correct: true
  explanation: |
    매매예약완결권은 일방적 의사표시로 본계약(매매)을 성립시키는 형성권이다(민법 제564조).
    (2025년 제28회 2번 4번 선지 - 정답)

- year: "민법OX25"
  no: "2-5"
  type: ox
  question: 상속회복청구권은 형성권이다.
  reference: 민법 | 총칙 - 권리의 종류
  correct: false
  explanation: |
    상속회복청구권은 진정 상속인이 참칭상속인에게 상속재산의 반환을 구하는 청구권(소권)이지, 일방적 의사표시로 법률관계를 변동시키는 형성권이 아니다.
    (2025년 제28회 2번 5번 선지 - 오답)

- year: "민법OX25"
  no: "3-1"
  type: ox
  question: 신의칙 위반은 당사자의 주장이 없더라도 법원이 직권으로 판단할 수 있다.
  reference: 민법 | 총칙 - 신의성실 원칙
  correct: true
  explanation: |
    신의칙은 강행규정적 성격을 가지므로 당사자의 주장이 없더라도 법원이 직권으로 판단할 수 있다(판례).
    (2025년 제28회 3번 1번 선지 - 정답)

- year: "민법OX25"
  no: "3-2"
  type: ox
  question: 법령에 위반되어 무효임을 알면서 법률행위를 한 자가 강행법규 위반을 이유로 그 무효를 주장하는 것은 특별한 사정이 없는 한 신의칙에 반한다.
  reference: 민법 | 총칙 - 신의성실 원칙
  correct: false
  explanation: |
    강행법규는 공익 보호를 위한 것이므로, 위반자 스스로 무효를 주장하더라도 이는 신의칙에 반하지 않는다(대법원 판례). 강행법규 위반의 무효 주장을 막으면 오히려 공익 보호 취지에 반한다.
    (2025년 제28회 3번 2번 선지 - 오답)

- year: "민법OX25"
  no: "3-3"
  type: ox
  question: 인지청구권은 포기가 허용되지 않으므로 실효의 법리가 적용될 여지가 없다.
  reference: 민법 | 총칙 - 신의성실 원칙
  correct: true
  explanation: |
    인지청구권은 신분권적 성질을 가져 포기가 허용되지 않고, 이와 밀접한 실효의 법리도 적용될 여지가 없다(판례).
    (2025년 제28회 3번 3번 선지 - 정답)

- year: "민법OX25"
  no: "3-4"
  type: ox
  question: 아파트 분양자는 아파트단지 인근에 공동묘지가 조성되어 있는 사실을 수분양자에게 고지할 신의칙상 의무를 부담한다.
  reference: 민법 | 총칙 - 신의성실 원칙
  correct: true
  explanation: |
    분양자는 수분양자의 의사결정에 중요한 영향을 미칠 수 있는 사항(공동묘지 인접 등)을 신의칙상 고지할 의무가 있다(판례).
    (2025년 제28회 3번 4번 선지 - 정답)

- year: "민법OX25"
  no: "3-5"
  type: ox
  question: 사용자는 근로계약에 수반되는 신의칙상의 부수적 의무로서 근로자의 안전에 대한 보호의무를 부담한다.
  reference: 민법 | 총칙 - 신의성실 원칙
  correct: true
  explanation: |
    사용자는 신의칙상 근로자의 생명·신체·건강을 보호할 안전배려의무(보호의무)를 부담한다(판례).
    (2025년 제28회 3번 5번 선지 - 정답)

- year: "민법OX25"
  no: "4-1"
  type: ox
  question: 법인은 유증을 받을 수 있는 능력이 없다.
  reference: 민법 | 총칙 - 권리능력
  correct: false
  explanation: |
    법인도 권리능력이 있으므로 유증을 받을 수 있다(민법 제1000조, 법인은 상속인이 될 수 없으나 유증의 수증자는 될 수 있다).
    (2025년 제28회 4번 1번 선지 - 오답)

- year: "민법OX25"
  no: "4-2"
  type: ox
  question: 청산법인의 권리능력은 청산의 목적범위 내로 제한되지 않는다.
  reference: 민법 | 총칙 - 권리능력
  correct: false
  explanation: |
    청산법인의 권리능력은 청산의 목적 범위 내로 제한된다(민법 제81조). 해산 후에는 청산 목적 범위를 넘는 행위를 할 수 없다.
    (2025년 제28회 4번 2번 선지 - 오답)

- year: "민법OX25"
  no: "4-3"
  type: ox
  question: 태아는 채무불이행으로 인한 손해배상청구권에 관하여 이미 출생한 것으로 본다.
  reference: 민법 | 총칙 - 권리능력
  correct: false
  explanation: |
    태아의 권리능력 특례는 불법행위 손해배상(민법 제762조), 상속(제1000조), 유증(제1064조), 대습상속(제1001조)에 인정되나, 채무불이행 손해배상청구권에는 적용되지 않는다.
    (2025년 제28회 4번 3번 선지 - 오답)

- year: "민법OX25"
  no: "4-4"
  type: ox
  question: 태아는 대습상속에 관하여 이미 출생한 것으로 본다.
  reference: 민법 | 총칙 - 권리능력
  correct: true
  explanation: |
    민법 제1001조에 따라 태아는 대습상속에 관하여 이미 출생한 것으로 간주된다.
    (2025년 제28회 4번 4번 선지 - 정답)

- year: "민법OX25"
  no: "4-5"
  type: ox
  question: 사람의 권리능력은 당사자의 합의에 의하여 제한할 수 있다.
  reference: 민법 | 총칙 - 권리능력
  correct: false
  explanation: |
    권리능력은 출생으로 취득하고(민법 제3조) 사망으로 소멸하는 것으로, 당사자의 합의로 제한하거나 박탈할 수 없다.
    (2025년 제28회 4번 5번 선지 - 오답)

- year: "민법OX25"
  no: "5-1"
  type: ox
  question: 미성년자가 혼인을 한 때에는 성년자로 본다.
  reference: 민법 | 총칙 - 행위능력·미성년자
  correct: true
  explanation: |
    민법 제826조의2에 따라 미성년자가 혼인하면 성년에 달한 것으로 본다(성년의제).
    (2025년 제28회 5번 1번 선지 - 정답)

- year: "민법OX25"
  no: "5-2"
  type: ox
  question: 미성년자가 타인의 대리인으로서 대리행위를 하기 위해서는 법정대리인의 승낙을 얻어야 한다.
  reference: 민법 | 총칙 - 행위능력·미성년자
  correct: false
  explanation: |
    민법 제117조에 따라 대리인은 행위능력자임을 요하지 않는다. 미성년자도 대리인이 될 수 있으며, 법정대리인의 승낙 없이도 대리행위를 할 수 있다.
    (2025년 제28회 5번 2번 선지 - 오답)

- year: "민법OX25"
  no: "5-3"
  type: ox
  question: 가정법원은 취소할 수 없는 피성년후견인의 법률행위의 범위를 정할 수 있다.
  reference: 민법 | 총칙 - 행위능력·미성년자
  correct: true
  explanation: |
    민법 제10조 제2항에 따라 가정법원은 성년후견 개시 심판 시 취소할 수 없는 피성년후견인의 법률행위 범위를 정할 수 있다.
    (2025년 제28회 5번 3번 선지 - 정답)

- year: "민법OX25"
  no: "5-4"
  type: ox
  question: 가정법원은 피한정후견인이 한정후견인의 동의를 받아야 하는 행위의 범위를 정할 수 있다.
  reference: 민법 | 총칙 - 행위능력·미성년자
  correct: true
  explanation: |
    민법 제13조 제1항에 따라 가정법원은 피한정후견인이 한정후견인의 동의를 받아야 할 행위의 범위를 정한다.
    (2025년 제28회 5번 4번 선지 - 정답)

- year: "민법OX25"
  no: "5-5"
  type: ox
  question: 성년후견 개시의 청구가 있더라도, 가정법원은 필요하다면 한정후견을 개시할 수 있다.
  reference: 민법 | 총칙 - 행위능력·미성년자
  correct: true
  explanation: |
    민법 제9조 제2항에 따라 가정법원은 성년후견 개시의 심판 청구가 있더라도 필요하다고 인정하면 한정후견 개시의 심판을 할 수 있다.
    (2025년 제28회 5번 5번 선지 - 정답)

- year: "민법OX25"
  no: "6-1"
  type: ox
  question: 배우자 乙과 누나 丙이 있는 X부동산 소유자 甲이 2020. 1. 1. 항공기 추락으로 생사불명이 된 경우, 乙은 2025. 1. 1.이 경과하지 않으면 법원에 실종선고를 청구할 수 없다.
  reference: 민법 | 총칙 - 부재자·실종선고
  correct: false
  explanation: |
    항공기 추락은 특별실종(민법 제27조 제2항)에 해당하여 실종기간이 1년이다. 위난 종료 시(2020. 1. 1.)로부터 1년이 경과한 2021. 1. 1. 이후 실종선고 청구가 가능하다.
    (2025년 제28회 6번 1번 선지 - 오답)

- year: "민법OX25"
  no: "6-2"
  type: ox
  question: 배우자 乙과 누나 丙이 있는 X부동산 소유자 甲이 항공기 추락으로 생사불명이 된 경우, 乙이 실종선고를 청구하지 않을 경우 丙은 상속에 관한 이해관계인으로서 법원에 실종선고를 청구할 수 있다.
  reference: 민법 | 총칙 - 부재자·실종선고
  correct: false
  explanation: |
    丙은 甲의 누나(형제자매, 4순위 상속인)이다. 배우자 乙이 있으면 乙이 1~2순위 상속인과 함께 또는 단독으로 상속하게 되므로, 丙은 상속에 관한 이해관계인에 해당하지 않아 실종선고를 청구할 수 없다.
    (2025년 제28회 6번 2번 선지 - 오답)

- year: "민법OX25"
  no: "6-3"
  type: ox
  question: 배우자 乙과 누나 丙이 있는 X부동산 소유자 甲이 항공기 추락으로 생사불명이 된 경우, 이해관계인인 乙과 丙이 있으므로 검사는 법원에 실종선고를 청구할 수 없다.
  reference: 민법 | 총칙 - 부재자·실종선고
  correct: false
  explanation: |
    민법 제27조 제1항에 따라 실종선고는 이해관계인 또는 검사가 청구할 수 있다. 이해관계인의 존재와 무관하게 검사도 항상 청구할 수 있다.
    (2025년 제28회 6번 3번 선지 - 오답)

- year: "민법OX25"
  no: "6-4"
  type: ox
  question: 배우자 乙과 누나 丙이 있는 X부동산 소유자 甲이 항공기 추락으로 생사불명이 된 경우, 실종선고의 청구를 받은 가정법원은 6개월 이상 공시최고를 하여야 하며, 그 기간 내에 甲의 생사 여부에 관한 신고가 없는 때에는 실종을 선고하여야 한다.
  reference: 민법 | 총칙 - 부재자·실종선고
  correct: true
  explanation: |
    민법 제28조에 따라 법원은 실종선고 청구를 받으면 6개월 이상의 기간을 정해 공시최고를 하고, 그 기간 내에 생사 신고가 없으면 실종선고를 하여야 한다.
    (2025년 제28회 6번 4번 선지 - 정답)

- year: "민법OX25"
  no: "6-5"
  type: ox
  question: 배우자 乙과 누나 丙이 있는 X부동산 소유자 甲이 2020. 1. 1. 항공기 추락으로 생사불명이 된 경우, 법원이 실종을 선고하면 甲은 2020. 1. 1.에 사망한 것으로 본다.
  reference: 민법 | 총칙 - 부재자·실종선고
  correct: false
  explanation: |
    특별실종의 경우 위난이 종료한 때(2020. 1. 1.)로부터 1년이 지난 때, 즉 2021. 1. 1.에 사망한 것으로 본다(민법 제28조). 위난 발생 시점이 아니다.
    (2025년 제28회 6번 5번 선지 - 오답)

- year: "민법OX25"
  no: "7-1"
  type: ox
  question: 법인설립등기는 법인의 대항요건이다.
  reference: 민법 | 총칙 - 법인 설립
  correct: false
  explanation: |
    법인설립등기는 법인의 성립요건이지 대항요건이 아니다(민법 제33조). 등기하지 않으면 법인 자체가 성립하지 않는다.
    (2025년 제28회 7번 1번 선지 - 오답)

- year: "민법OX25"
  no: "7-2"
  type: ox
  question: 종교사업을 목적으로 하는 사단은 주무관청의 인가를 얻어 이를 법인으로 할 수 있다.
  reference: 민법 | 총칙 - 법인 설립
  correct: false
  explanation: |
    민법 제32조에 따라 비영리법인은 주무관청의 '허가'를 받아 설립한다. '인가'가 아닌 '허가'이다.
    (2025년 제28회 7번 2번 선지 - 오답)

- year: "민법OX25"
  no: "7-3"
  type: ox
  question: 이사의 대표권의 제한은 정관에 기재하지 않더라도 그 효력이 있다.
  reference: 민법 | 총칙 - 법인 설립
  correct: false
  explanation: |
    민법 제41조에 따라 이사의 대표권 제한은 정관에 기재하여야 효력이 있다. 정관 기재가 없으면 선의의 제3자에게 대항할 수 없다.
    (2025년 제28회 7번 3번 선지 - 오답)

- year: "민법OX25"
  no: "7-4"
  type: ox
  question: 영리를 목적으로 하는 재단은 상사회사설립의 조건에 좇아 법인으로 할 수 있으며, 그러한 법인에는 상사회사에 관한 규정을 준용한다.
  reference: 민법 | 총칙 - 법인 설립
  correct: false
  explanation: |
    민법 제39조는 영리를 목적으로 하는 사단(영리사단법인)에 대한 규정이다. 영리재단법인은 민법상 인정되지 않는다.
    (2025년 제28회 7번 4번 선지 - 오답)

- year: "민법OX25"
  no: "7-5"
  type: ox
  question: 사단법인의 설립을 위한 정관에는 자산에 관한 규정이 반드시 기재되어 있어야 한다.
  reference: 민법 | 총칙 - 법인 설립
  correct: true
  explanation: |
    민법 제40조에 따라 사단법인 정관의 필요적 기재사항에는 자산에 관한 규정이 포함된다. 기재가 없으면 정관이 무효이다.
    (2025년 제28회 7번 5번 선지 - 정답)

- year: "민법OX25"
  no: "8-1"
  type: ox
  question: 이사의 수와 임기에는 제한이 없으므로 정관에서 임의로 정할 수 있다.
  reference: 민법 | 총칙 - 법인 기관
  correct: true
  explanation: |
    민법은 이사의 수와 임기에 관하여 특별한 제한을 두지 않으므로 정관으로 임의로 정할 수 있다.
    (2025년 제28회 8번 1번 선지 - 정답)

- year: "민법OX25"
  no: "8-2"
  type: ox
  question: 이사의 성명과 주소는 등기사항이다.
  reference: 민법 | 총칙 - 법인 기관
  correct: true
  explanation: |
    민법 제49조 제2항에 따라 이사의 성명과 주소는 법인 등기사항에 해당한다.
    (2025년 제28회 8번 2번 선지 - 정답)

- year: "민법OX25"
  no: "8-3"
  type: ox
  question: 사단법인의 이사는 매년 1회 이상 통상총회를 소집하여야 한다.
  reference: 민법 | 총칙 - 법인 기관
  correct: true
  explanation: |
    민법 제69조에 따라 사단법인의 이사는 매년 1회 이상 통상총회를 소집하여야 한다.
    (2025년 제28회 8번 3번 선지 - 정답)

- year: "민법OX25"
  no: "8-4"
  type: ox
  question: 사단법인의 재산상황에 관하여 부정한 것이 있음을 발견한 경우, 이를 총회 또는 주무관청에 보고하는 일은 감사의 직무에 해당한다.
  reference: 민법 | 총칙 - 법인 기관
  correct: true
  explanation: |
    민법 제67조 제3호에 따라 법인의 재산상황 또는 업무에 부정한 사실이 있음을 발견하면 총회 또는 주무관청에 보고하는 것은 감사의 직무이다.
    (2025년 제28회 8번 4번 선지 - 정답)

- year: "민법OX25"
  no: "8-5"
  type: ox
  question: 법인과 이사의 이익이 상반하는 경우, 법원은 이해관계인의 청구에 의하여 임시이사를 선임하여야 한다.
  reference: 민법 | 총칙 - 법인 기관
  correct: false
  explanation: |
    민법 제64조에 따라 법인과 이사의 이익이 상반하는 사항에 관하여는 이사의 대표권이 없으며, 법원은 이해관계인의 청구에 의하여 '특별대리인'을 선임한다. '임시이사'가 아니다.
    (2025년 제28회 8번 5번 선지 - 오답)

- year: "민법OX25"
  no: "9-1"
  type: ox
  question: 사단법인 정관의 법적 성질은 자치법규이다.
  reference: 민법 | 총칙 - 법인
  correct: true
  explanation: |
    사단법인의 정관은 사원들이 자율적으로 제정한 자치법규로서의 성질을 가진다(판례).
    (2025년 제28회 9번 1번 선지 - 정답)

- year: "민법OX25"
  no: "9-2"
  type: ox
  question: 법인의 해산 및 청산은 법원이 검사·감독한다.
  reference: 민법 | 총칙 - 법인
  correct: true
  explanation: |
    민법 제95조에 따라 법인의 해산 및 청산은 법원이 검사·감독한다.
    (2025년 제28회 9번 2번 선지 - 정답)

- year: "민법OX25"
  no: "9-3"
  type: ox
  question: 재단법인이 부동산을 기본재산으로 새로이 편입시키는 행위는 주무관청의 허가를 얻어야 유효하다.
  reference: 민법 | 총칙 - 법인
  correct: true
  explanation: |
    재단법인의 기본재산 변경(편입 포함)은 정관 변경에 해당하므로 주무관청의 허가를 받아야 유효하다(민법 제45조, 판례).
    (2025년 제28회 9번 3번 선지 - 정답)

- year: "민법OX25"
  no: "9-4"
  type: ox
  question: 사단법인은 총 사원 4분의 3 이상의 동의가 없으면 해산을 결의하지 못하고, 이는 정관에 다른 규정이 있더라도 마찬가지이다.
  reference: 민법 | 총칙 - 법인
  correct: false
  explanation: |
    민법 제78조는 해산결의에 총 사원 4분의 3 이상의 동의가 필요하다고 규정하나, "정관에 다른 규정이 없으면"이라는 전제 하에 적용된다. 정관으로 달리 규정할 수 있다.
    (2025년 제28회 9번 4번 선지 - 오답)

- year: "민법OX25"
  no: "9-5"
  type: ox
  question: 재단법인의 존립시기나 해산사유는 정관의 필요적 기재사항이 아니다.
  reference: 민법 | 총칙 - 법인
  correct: true
  explanation: |
    민법 제43조에 따른 재단법인 정관의 필요적 기재사항에 존립시기나 해산사유는 포함되지 않는다. 임의적 기재사항이다.
    (2025년 제28회 9번 5번 선지 - 정답)

- year: "민법OX25"
  no: "10-ㄱ"
  type: ox
  question: 비법인 사단에 대표자가 있으면 그 사단의 이름으로 민사소송의 당사자가 될 수 있다.
  reference: 민법 | 총칙 - 법인 아닌 사단
  correct: true
  explanation: |
    민사소송법 제52조에 따라 비법인 사단은 대표자가 있으면 그 사단의 이름으로 당사자가 될 수 있다.
    (2025년 제28회 10번 ㄱ - 정답)

- year: "민법OX25"
  no: "10-ㄴ"
  type: ox
  question: 비법인 사단의 대표자가 그 사단이 타인 간의 금전채무를 보증한다는 내용의 계약을 체결하면서 사원총회의 결의를 거치지 않았더라도 특별한 사정이 없는 한 그 계약은 유효하다.
  reference: 민법 | 총칙 - 법인 아닌 사단
  correct: true
  explanation: |
    비법인 사단의 대표자가 보증계약을 체결할 때 사원총회 결의를 거치지 않았더라도 거래 상대방 보호를 위해 그 계약은 원칙적으로 유효하다(판례).
    (2025년 제28회 10번 ㄴ - 정답)

- year: "민법OX25"
  no: "10-ㄷ"
  type: ox
  question: 비법인 사단의 채권자가 채권자대위권에 기하여 비법인 사단의 총유재산에 대한 권리를 대위행사하는 경우에는 사원총회의 결의 등 비법인 사단의 내부적 의사결정 과정을 거쳐야 한다.
  reference: 민법 | 총칙 - 법인 아닌 사단
  correct: false
  explanation: |
    채권자가 채권자대위권을 행사할 때에는 비법인 사단의 내부적 의사결정(사원총회 결의 등)을 거칠 필요가 없다(판례). 채권자는 채무자의 권리를 직접 행사하는 것이다.
    (2025년 제28회 10번 ㄷ - 오답)

- year: "민법OX25"
  no: "11-1"
  type: ox
  question: 1필의 토지의 일부에 대해서는 지역권을 설정할 수 없다.
  reference: 민법 | 총칙 - 물건
  correct: false
  explanation: |
    지역권은 1필의 토지 일부에도 설정할 수 있다(민법 제291조). 지역권의 목적인 요역지와 승역지는 1필의 토지 전부일 필요가 없다.
    (2025년 제28회 11번 1번 선지 - 오답)

- year: "민법OX25"
  no: "11-2"
  type: ox
  question: 「입목에 관한 법률」에 의해 소유권보존등기를 한 수목의 집단이더라도 토지와 분리하여 저당권의 목적이 될 수 없다.
  reference: 민법 | 총칙 - 물건
  correct: false
  explanation: |
    입목법에 의해 소유권보존등기를 한 수목의 집단(입목)은 토지와 분리하여 독립된 부동산으로 거래되며, 저당권의 목적이 될 수 있다(입목에 관한 법률 제3조).
    (2025년 제28회 11번 2번 선지 - 오답)

- year: "민법OX25"
  no: "11-3"
  type: ox
  question: 온천에 관한 권리는 관습상의 물권에 해당한다.
  reference: 민법 | 총칙 - 물건
  correct: false
  explanation: |
    온천권은 관습상의 물권으로 인정되지 않는다(대법원 판례). 온천은 토지의 구성부분으로 토지 소유권에 포함될 뿐이다.
    (2025년 제28회 11번 3번 선지 - 오답)

- year: "민법OX25"
  no: "11-4"
  type: ox
  question: 등기부상 1동의 건물로 등기되어 있는 것의 일부에 대하여는 구분등기를 하지 않으면 전세권을 설정할 수 없다.
  reference: 민법 | 총칙 - 물건
  correct: false
  explanation: |
    1동의 건물 일부에도 구분등기 없이 전세권을 설정할 수 있다(민법 제303조). 전세권 설정에 구분등기가 필수 요건은 아니다.
    (2025년 제28회 11번 4번 선지 - 오답)

- year: "민법OX25"
  no: "11-5"
  type: ox
  question: 구분건물이 물리적으로 완성되기 전이라도 건축허가 신청 등을 통하여 장래 신축되는 건물을 구분건물로 하겠다는 구분의사가 객관적으로 표시되면 구분행위의 존재를 인정할 수 있다.
  reference: 민법 | 총칙 - 물건
  correct: true
  explanation: |
    구분행위는 물리적 완성 이전이라도 구분의사가 건축허가 신청 등을 통해 객관적으로 표시되면 인정할 수 있다(대법원 판례).
    (2025년 제28회 11번 5번 선지 - 정답)

- year: "민법OX25"
  no: "12-1"
  type: ox
  question: 채권양도는 준물권행위에 해당한다.
  reference: 민법 | 총칙 - 법률행위
  correct: true
  explanation: |
    준물권행위란 물권 이외의 재산권(채권 등)을 직접 변동시키는 법률행위이다. 채권양도는 채권을 이전시키는 준물권행위에 해당한다.
    (2025년 제28회 12번 1번 선지 - 정답)

- year: "민법OX25"
  no: "12-2"
  type: ox
  question: 유실물 습득은 준물권행위에 해당한다.
  reference: 민법 | 총칙 - 법률행위
  correct: false
  explanation: |
    유실물 습득은 의사를 요소로 하지 않는 사실행위이다. 준물권행위가 아니다.
    (2025년 제28회 12번 2번 선지 - 오답)

- year: "민법OX25"
  no: "12-3"
  type: ox
  question: 부담부증여는 준물권행위에 해당한다.
  reference: 민법 | 총칙 - 법률행위
  correct: false
  explanation: |
    부담부증여는 채무의 이행을 부담으로 하는 증여계약으로, 채권행위(계약)이다. 준물권행위가 아니다.
    (2025년 제28회 12번 3번 선지 - 오답)

- year: "민법OX25"
  no: "12-4"
  type: ox
  question: 지상권설정행위는 준물권행위에 해당한다.
  reference: 민법 | 총칙 - 법률행위
  correct: false
  explanation: |
    지상권설정행위는 물권(지상권)을 직접 발생시키는 물권행위이다. 준물권행위가 아니다.
    (2025년 제28회 12번 4번 선지 - 오답)

- year: "민법OX25"
  no: "12-5"
  type: ox
  question: 매매에 의한 소유권이전행위는 준물권행위에 해당한다.
  reference: 민법 | 총칙 - 법률행위
  correct: false
  explanation: |
    소유권이전행위(이전등기)는 물권(소유권)을 직접 이전시키는 물권행위이다. 준물권행위가 아니다.
    (2025년 제28회 12번 5번 선지 - 오답)

- year: "민법OX25"
  no: "13-ㄱ"
  type: ox
  question: 강제집행을 면할 목적으로 허위의 근저당권을 설정하는 행위는 반사회질서의 법률행위(민법 제103조)에 해당한다.
  reference: 민법 | 총칙 - 법률행위 무효
  correct: false
  explanation: |
    허위의 근저당권 설정행위는 통정허위표시(민법 제108조)로서 무효이나, 반사회질서 법률행위(민법 제103조)에는 해당하지 않는다(판례).
    (2025년 제28회 13번 ㄱ - 오답)

- year: "민법OX25"
  no: "13-ㄴ"
  type: ox
  question: 이미 매도된 부동산임을 알고 있는 자가 매도인의 배임행위에 적극 가담하여 매도인과 체결한 저당권설정계약은 반사회질서의 법률행위(민법 제103조)에 해당한다.
  reference: 민법 | 총칙 - 법률행위 무효
  correct: true
  explanation: |
    이중매매에서 제2매수인이 매도인의 배임행위에 적극 가담한 경우, 그 법률행위는 반사회질서로 무효이다(대법원 판례). 저당권설정계약도 마찬가지이다.
    (2025년 제28회 13번 ㄴ - 정답)

- year: "민법OX25"
  no: "13-ㄷ"
  type: ox
  question: 산모가 우연한 사고로 인해 발생할 수 있는 태아의 상해에 대비하기 위하여 자신을 보험수익자로, 태아를 피보험자로 하여 체결한 상해보험계약은 반사회질서의 법률행위(민법 제103조)에 해당한다.
  reference: 민법 | 총칙 - 법률행위 무효
  correct: false
  explanation: |
    태아를 위한 상해보험계약은 정당한 보험 목적으로 체결된 것이므로 반사회질서 법률행위에 해당하지 않는다(판례).
    (2025년 제28회 13번 ㄷ - 오답)

- year: "민법OX25"
  no: "14-1"
  type: ox
  question: 당사자가 통정하여 증여를 매매로 가장한 경우, 당사자가 내면적으로 의욕한 증여 계약은 유효하다.
  reference: 민법 | 총칙 - 통정허위표시
  correct: true
  explanation: |
    통정허위표시로 가장된 법률행위(매매)는 무효이나, 가장행위 안에 숨어 있는 은닉행위(증여)는 그 요건을 갖추면 유효하다(민법 제108조 제1항).
    (2025년 제28회 14번 1번 선지 - 정답)

- year: "민법OX25"
  no: "14-2"
  type: ox
  question: 통정허위표시로서 무효인 법률행위에 따른 법률효과를 침해하는 것처럼 보이는 채무 불이행이 있어도 손해배상을 청구할 수 없다.
  reference: 민법 | 총칙 - 통정허위표시
  correct: true
  explanation: |
    통정허위표시는 무효이므로 법률효과가 발생하지 않는다. 따라서 그에 따른 채무 불이행도 있을 수 없어 손해배상을 청구할 수 없다.
    (2025년 제28회 14번 2번 선지 - 정답)

- year: "민법OX25"
  no: "14-3"
  type: ox
  question: 통정허위표시에서 제3자가 악의이더라도 전득자가 선의이면 그 전득자에 대하여 통정허위표시의 무효를 주장할 수 없다.
  reference: 민법 | 총칙 - 통정허위표시
  correct: true
  explanation: |
    민법 제108조 제2항의 제3자 보호는 선의의 전득자에게도 적용된다. 중간의 제3자가 악의이더라도 전득자가 선의이면 무효를 주장할 수 없다(판례).
    (2025년 제28회 14번 3번 선지 - 정답)

- year: "민법OX25"
  no: "14-4"
  type: ox
  question: 파산채무자가 상대방과 통정허위표시를 통하여 가장채권을 보유하고 있다가 파산이 선고된 경우, 파산관재인은 민법 제108조 제2항의 제3자에 해당하지 않는다.
  reference: 민법 | 총칙 - 통정허위표시
  correct: false
  explanation: |
    파산관재인은 채권자 전체의 이익을 위해 행동하는 지위에 있어 민법 제108조 제2항의 제3자에 해당한다(판례). 선의의 파산관재인에게는 통정허위표시의 무효를 주장할 수 없다.
    (2025년 제28회 14번 4번 선지 - 오답)

- year: "민법OX25"
  no: "14-5"
  type: ox
  question: 채무자의 법률행위가 통정허위표시로 무효인 경우에도 채권자취소권의 대상이 될 수 있다.
  reference: 민법 | 총칙 - 통정허위표시
  correct: true
  explanation: |
    통정허위표시로 무효인 법률행위도 채권자취소권(민법 제406조)의 대상이 될 수 있다. 무효라도 채무자의 책임재산이 감소한 것처럼 외관이 형성되면 취소 가능하다(판례).
    (2025년 제28회 14번 5번 선지 - 정답)

- year: "민법OX25"
  no: "15-1"
  type: ox
  question: "'매매계약에서 쌍방이 X토지를 목적물로 삼았으나 착오로 계약서에 Y토지로 표시하였더라도 X토지에 관한 의사합치가 있는 이상 X토지에 관하여 계약이 성립한다'는 것은 예문해석에 해당하는 법률행위 해석 방법이다."
  reference: 민법 | 총칙 - 법률행위
  correct: false
  explanation: |
    예문해석이란 계약서에 인쇄된 정형적 문구가 특정 사안에 적용되지 않는 경우를 해석하는 방법이다. 이 사례는 당사자의 진의를 탐구하는 자연적 해석이다.
    (2025년 제28회 15번 1번 선지 - 오답)

- year: "민법OX25"
  no: "15-2"
  type: ox
  question: "'매매계약에서 쌍방이 X토지를 목적물로 삼았으나 착오로 계약서에 Y토지로 표시하였더라도 X토지에 관한 의사합치가 있는 이상 X토지에 관하여 계약이 성립한다'는 것은 자연적 해석에 해당하는 법률행위 해석 방법이다."
  reference: 민법 | 총칙 - 법률행위
  correct: true
  explanation: |
    자연적 해석(주관적 해석)이란 표시된 문언보다 당사자 쌍방의 진의(내심의 의사)를 탐구하여 법률행위 내용을 확정하는 방법이다. 이 사례가 이에 해당한다.
    (2025년 제28회 15번 2번 선지 - 정답)

- year: "민법OX25"
  no: "15-3"
  type: ox
  question: "'매매계약에서 쌍방이 X토지를 목적물로 삼았으나 착오로 계약서에 Y토지로 표시하였더라도 X토지에 관한 의사합치가 있는 이상 X토지에 관하여 계약이 성립한다'는 것은 보충적 해석에 해당하는 법률행위 해석 방법이다."
  reference: 민법 | 총칙 - 법률행위
  correct: false
  explanation: |
    보충적 해석이란 당사자가 예상하지 못한 흠결을 신의칙 등으로 보충하는 방법이다. 이 사례는 당사자의 진의를 탐구하는 자연적 해석이다.
    (2025년 제28회 15번 3번 선지 - 오답)

- year: "민법OX25"
  no: "15-4"
  type: ox
  question: "'매매계약에서 쌍방이 X토지를 목적물로 삼았으나 착오로 계약서에 Y토지로 표시하였더라도 X토지에 관한 의사합치가 있는 이상 X토지에 관하여 계약이 성립한다'는 것은 규범적 해석에 해당하는 법률행위 해석 방법이다."
  reference: 민법 | 총칙 - 법률행위
  correct: false
  explanation: |
    규범적 해석이란 표시의 객관적 의미를 거래관념·신의칙 등에 따라 해석하는 방법이다. 이 사례는 자연적 해석이다.
    (2025년 제28회 15번 4번 선지 - 오답)

- year: "민법OX25"
  no: "15-5"
  type: ox
  question: "'매매계약에서 쌍방이 X토지를 목적물로 삼았으나 착오로 계약서에 Y토지로 표시하였더라도 X토지에 관한 의사합치가 있는 이상 X토지에 관하여 계약이 성립한다'는 것은 확장해석에 해당하는 법률행위 해석 방법이다."
  reference: 민법 | 총칙 - 법률행위
  correct: false
  explanation: |
    확장해석이란 문언의 의미를 통상적 범위보다 넓게 해석하는 방법이다. 이 사례는 자연적 해석이다.
    (2025년 제28회 15번 5번 선지 - 오답)

- year: "민법OX25"
  no: "16-1"
  type: ox
  question: 착오에 의한 의사표시에서, 상대방이 표의자의 착오를 알면서 이를 이용한 경우 표의자는 자신에게 중대한 과실이 있더라도 그 의사표시를 취소할 수 있다.
  reference: 민법 | 총칙 - 의사표시·착오
  correct: true
  explanation: |
    상대방이 표의자의 착오를 알고 이용한 경우에는 표의자 측의 중대한 과실에도 불구하고 취소할 수 있다(민법 제109조 제1항 단서의 반대해석, 판례).
    (2025년 제28회 16번 1번 선지 - 정답)

- year: "민법OX25"
  no: "16-2"
  type: ox
  question: 물상보증인이 근저당권설정계약을 체결하는 경우, 채무자의 동일성에 관한 착오는 중요부분의 착오에 해당한다.
  reference: 민법 | 총칙 - 의사표시·착오
  correct: true
  explanation: |
    물상보증인에게 채무자가 누구인지는 담보 제공 여부를 결정하는 핵심 사항이므로, 채무자의 동일성에 관한 착오는 법률행위 내용의 중요부분의 착오에 해당한다(판례).
    (2025년 제28회 16번 2번 선지 - 정답)

- year: "민법OX25"
  no: "16-3"
  type: ox
  question: 매도인이 매매계약을 적법하게 해제하였더라도, 매수인은 계약해제의 효과로 발생하는 불이익을 면하기 위하여 착오를 원인으로 그 계약을 취소할 수 있다.
  reference: 민법 | 총칙 - 의사표시·착오
  correct: true
  explanation: |
    해제와 취소는 각각 독립된 법적 효과를 가지며 동시에 주장할 수 있다. 매도인이 해제하더라도 매수인은 착오를 이유로 취소할 수 있다(판례).
    (2025년 제28회 16번 3번 선지 - 정답)

- year: "민법OX25"
  no: "16-4"
  type: ox
  question: 매매계약 내용의 중요부분에 착오가 있는 경우, 중과실 없는 매수인은 매도인의 하자담보책임이 성립하는지와 상관없이 착오를 이유로 그 매매계약을 취소할 수 있다.
  reference: 민법 | 총칙 - 의사표시·착오
  correct: true
  explanation: |
    착오 취소권과 하자담보책임은 경합하며, 중과실 없는 표의자는 하자담보책임 성립 여부와 무관하게 착오를 이유로 취소할 수 있다(판례).
    (2025년 제28회 16번 4번 선지 - 정답)

- year: "민법OX25"
  no: "16-5"
  type: ox
  question: 동기의 착오가 법률행위 내용의 중요부분의 착오에 해당함을 이유로 표의자가 법률행위를 취소하려면 당사자들 사이에 별도로 그 동기를 의사표시의 내용으로 삼기로 하는 합의가 있어야만 한다.
  reference: 민법 | 총칙 - 의사표시·착오
  correct: false
  explanation: |
    동기의 착오가 중요부분의 착오가 되려면 그 동기가 상대방에게 표시되었으면 충분하고, 별도로 동기를 의사표시의 내용으로 삼기로 하는 합의까지 필요한 것은 아니다(판례).
    (2025년 제28회 16번 5번 선지 - 오답)

- year: "민법OX25"
  no: "17-1"
  type: ox
  question: 표의자가 의사표시를 발송한 후 제한능력자가 되어도 그 의사표시의 효력에 영향을 미치지 아니한다.
  reference: 민법 | 총칙 - 의사표시·효력발생
  correct: true
  explanation: |
    민법 제111조 제2항에 따라 의사표시자가 발송 후 제한능력자가 되더라도 이미 발송된 의사표시의 효력에는 영향이 없다.
    (2025년 제28회 17번 1번 선지 - 정답)

- year: "민법OX25"
  no: "17-2"
  type: ox
  question: 표의자가 과실 없이 상대방을 알지 못하는 경우에는 의사표시는 민사소송법 공시송달의 규정에 의하여 송달할 수 있다.
  reference: 민법 | 총칙 - 의사표시·효력발생
  correct: true
  explanation: |
    민법 제113조에 따라 표의자가 과실 없이 상대방을 알지 못하는 경우 민사소송법의 공시송달 규정에 의하여 의사표시를 송달할 수 있다.
    (2025년 제28회 17번 2번 선지 - 정답)

- year: "민법OX25"
  no: "17-3"
  type: ox
  question: 상대방이 있는 의사표시는 특별한 사정이 없는 한 상대방에게 도달한 때에 그 효력이 생긴다.
  reference: 민법 | 총칙 - 의사표시·효력발생
  correct: true
  explanation: |
    민법 제111조 제1항에 따라 상대방이 있는 의사표시는 상대방에게 도달한 때 효력이 발생한다(도달주의).
    (2025년 제28회 17번 3번 선지 - 정답)

- year: "민법OX25"
  no: "17-4"
  type: ox
  question: 의사표시가 상대방에게 도달한 것으로 인정되기 위해서는 상대방이 그 의사표시의 내용을 알아야 한다.
  reference: 민법 | 총칙 - 의사표시·효력발생
  correct: false
  explanation: |
    도달이란 상대방이 의사표시 내용을 현실적으로 알 필요는 없고, 사회통념상 상대방이 그 내용을 알 수 있는 상태에 놓이면 충분하다(판례).
    (2025년 제28회 17번 4번 선지 - 오답)

- year: "민법OX25"
  no: "17-5"
  type: ox
  question: 의사표시의 상대방이 제한능력자로서 의사표시를 받았으나 법정대리인이 그 사실을 알지 못한 경우, 의사표시자는 그 의사표시로써 대항할 수 없다.
  reference: 민법 | 총칙 - 의사표시·효력발생
  correct: true
  explanation: |
    민법 제112조에 따라 의사표시의 상대방이 제한능력자인 경우 법정대리인이 도달 사실을 안 때에 비로소 효력이 발생한다. 법정대리인이 알지 못하면 대항할 수 없다.
    (2025년 제28회 17번 5번 선지 - 정답)

- year: "민법OX25"
  no: "18-1"
  type: ox
  question: 복대리인은 그 권한 내에서 자신을 선임한 대리인을 대리한다.
  reference: 민법 | 총칙 - 대리
  correct: false
  explanation: |
    복대리인은 대리인의 대리인이 아니라 본인의 대리인이다(민법 제123조). 복대리인은 본인을 위하여 대리행위를 한다.
    (2025년 제28회 18번 1번 선지 - 오답)

- year: "민법OX25"
  no: "18-2"
  type: ox
  question: 권한을 정하지 아니한 임의대리인은 대리의 목적인 물건의 성질이 변하지 않는 범위에서 그 물건을 개량할 수 있다.
  reference: 민법 | 총칙 - 대리
  correct: true
  explanation: |
    민법 제118조에 따라 권한을 정하지 않은 대리인은 관리행위와 목적물의 성질을 변하지 않는 범위에서 이용·개량하는 행위를 할 수 있다.
    (2025년 제28회 18번 2번 선지 - 정답)

- year: "민법OX25"
  no: "18-3"
  type: ox
  question: 피한정후견인은 임의대리인이 될 수 있다.
  reference: 민법 | 총칙 - 대리
  correct: true
  explanation: |
    민법 제117조에 따라 대리인은 행위능력자임을 요하지 않는다. 피한정후견인도 임의대리인이 될 수 있다.
    (2025년 제28회 18번 3번 선지 - 정답)

- year: "민법OX25"
  no: "18-4"
  type: ox
  question: 임의대리인은 본인의 승낙이 있거나 부득이한 사유있는 때가 아니면 복대리인을 선임하지 못한다.
  reference: 민법 | 총칙 - 대리
  correct: true
  explanation: |
    민법 제120조에 따라 임의대리인은 본인의 승낙이 있거나 부득이한 사유가 있는 때에 한하여 복대리인을 선임할 수 있다.
    (2025년 제28회 18번 4번 선지 - 정답)

- year: "민법OX25"
  no: "18-5"
  type: ox
  question: 대리인이 수인인 경우, 특별한 사정이 없는 한 각자가 본인을 대리한다.
  reference: 민법 | 총칙 - 대리
  correct: true
  explanation: |
    민법 제119조에 따라 대리인이 수인인 경우 특별한 규정이 없으면 각자가 본인을 대리한다(각자대리의 원칙).
    (2025년 제28회 18번 5번 선지 - 정답)

- year: "민법OX25"
  no: "19-1"
  type: ox
  question: 무권대리인 乙이 甲을 대리하여 甲 소유의 X토지를 丙에게 매도하는 계약을 체결한 경우, 丙이 계약 당시에 乙에게 대리권이 없음을 알았다면 丙은 계약을 철회할 수 있다.
  reference: 민법 | 총칙 - 대리·무권대리
  correct: false
  explanation: |
    민법 제134조에 따라 상대방의 철회권은 계약 당시에 대리권 없음을 몰랐던 선의의 상대방에게만 인정된다. 악의의 丙은 철회할 수 없다.
    (2025년 제28회 19번 1번 선지 - 오답)

- year: "민법OX25"
  no: "19-2"
  type: ox
  question: 무권대리인 乙이 甲을 대리하여 X토지를 丙에게 매도한 경우, 甲이 乙에게 계약을 추인하였더라도 丙이 계약 당시에 무권대리 사실을 알지 못하였다면 丙은 그 추인 사실을 알 때까지 계약을 철회할 수 있다.
  reference: 민법 | 총칙 - 대리·무권대리
  correct: true
  explanation: |
    민법 제134조에 따라 선의의 상대방 丙은 甲이 추인하기 전뿐만 아니라, 추인 사실을 알기 전까지도 계약을 철회할 수 있다.
    (2025년 제28회 19번 2번 선지 - 정답)

- year: "민법OX25"
  no: "19-3"
  type: ox
  question: 무권대리인 乙이 甲을 대리하여 X토지를 丙에게 매도한 경우, 甲이 추인하지 않으면 계약 당시에 무권대리 사실을 알았던 丙은 乙에게 손해배상을 청구할 수 있다.
  reference: 민법 | 총칙 - 대리·무권대리
  correct: false
  explanation: |
    민법 제135조에 따라 무권대리인의 이행 또는 손해배상 책임은 계약 당시 대리권 없음을 몰랐던 선의의 상대방에게만 인정된다. 악의의 丙은 손해배상을 청구할 수 없다.
    (2025년 제28회 19번 3번 선지 - 오답)

- year: "민법OX25"
  no: "19-4"
  type: ox
  question: 무권대리인 乙이 甲을 대리하여 X토지를 丙에게 매도한 경우, 대리행위 당시에 乙이 제한능력자라면 甲으로부터 추인받지 못한 丙은 乙에게 계약의 이행을 청구할 수 있다.
  reference: 민법 | 총칙 - 대리·무권대리
  correct: false
  explanation: |
    민법 제135조 제2항에 따라 무권대리인이 제한능력자인 경우에는 이행 또는 손해배상 책임을 지지 않는다. 丙은 乙에게 이행을 청구할 수 없다.
    (2025년 제28회 19번 4번 선지 - 오답)

- year: "민법OX25"
  no: "19-5"
  type: ox
  question: 무권대리인 乙이 甲을 대리하여 X토지를 丙에게 매도한 경우, 乙이 甲을 단독 상속하면 乙은 특별한 사정이 없는 한 본인의 지위에서 추인거절권을 행사할 수 있다.
  reference: 민법 | 총칙 - 대리·무권대리
  correct: false
  explanation: |
    무권대리인이 본인을 상속한 경우, 본인의 지위에서 추인을 거절하는 것은 신의칙에 반하므로 허용되지 않는다(판례). 乙은 추인거절권을 행사할 수 없다.
    (2025년 제28회 19번 5번 선지 - 오답)

- year: "민법OX25"
  no: "20-1"
  type: ox
  question: 법률행위의 일부분이 무효인 경우, 특별한 사정이 없는 한 그 전부를 무효로 한다.
  reference: 민법 | 총칙 - 무효와 취소
  correct: true
  explanation: |
    민법 제137조에 따라 법률행위의 일부분이 무효인 때에는 그 전부를 무효로 한다. 다만 그 무효 부분이 없더라도 법률행위를 하였을 것이라고 인정될 때에는 나머지 부분은 유효하다.
    (2025년 제28회 20번 1번 선지 - 정답)

- year: "민법OX25"
  no: "20-2"
  type: ox
  question: 토지거래허가구역 내 토지에 대한 매매계약은 당사자 쌍방이 허가신청협력의무의 이행거절 의사를 상대방에게 명백히 표시한 경우에는 확정적으로 무효가 된다.
  reference: 민법 | 총칙 - 무효와 취소
  correct: true
  explanation: |
    토지거래허가구역 내 매매계약은 허가 전까지 유동적 무효 상태이나, 당사자 쌍방이 허가신청협력의무의 이행거절 의사를 명백히 표시하면 확정적 무효가 된다(판례).
    (2025년 제28회 20번 2번 선지 - 정답)

- year: "민법OX25"
  no: "20-3"
  type: ox
  question: 무효인 가등기를 유효한 등기로 전용하기로 약정한 경우, 그 가등기는 특별한 사정이 없는 한 등기 시로 소급하여 유효한 등기로 된다.
  reference: 민법 | 총칙 - 무효와 취소
  correct: false
  explanation: |
    무효인 가등기를 유효한 등기로 전용하기로 약정하면, 그 가등기는 특별한 사정이 없는 한 전용 약정 시부터 유효한 등기로 된다. 등기 시로 소급하여 효력이 생기는 것이 아니다(판례).
    (2025년 제28회 20번 3번 선지 - 오답)

- year: "민법OX25"
  no: "20-4"
  type: ox
  question: 비진의 의사표시의 무효는 선의의 제3자에게 대항할 수 없다.
  reference: 민법 | 총칙 - 무효와 취소
  correct: true
  explanation: |
    민법 제107조 제1항 단서에 따라 비진의 의사표시의 무효는 선의의 제3자에게 대항하지 못한다.
    (2025년 제28회 20번 4번 선지 - 정답)

- year: "민법OX25"
  no: "20-5"
  type: ox
  question: 불공정한 법률행위로서 무효인 법률행위는 추인에 의하여 유효로 될 수 없다.
  reference: 민법 | 총칙 - 무효와 취소
  correct: true
  explanation: |
    민법 제104조의 불공정한 법률행위는 절대적 무효로, 추인에 의해 유효로 될 수 없다(판례).
    (2025년 제28회 20번 5번 선지 - 정답)

- year: "민법OX25"
  no: "21-1"
  type: ox
  question: 추인할 수 있는 날로부터 3년이 경과하였지만 법률행위를 한 날로부터 10년이 경과하지 않았다면, 취소권자는 그 법률행위를 취소할 수 있다.
  reference: 민법 | 총칙 - 무효와 취소
  correct: false
  explanation: |
    민법 제146조에 따라 취소권은 추인할 수 있는 날로부터 3년, 또는 법률행위를 한 날로부터 10년 중 어느 하나라도 경과하면 소멸한다. 3년이 경과하면 10년이 남아있더라도 취소할 수 없다.
    (2025년 제28회 21번 1번 선지 - 오답)

- year: "민법OX25"
  no: "21-2"
  type: ox
  question: 제한능력을 이유로 법률행위가 취소된 경우, 제한능력자는 그 행위로 인하여 받은 이익이 현존하는 한도에서 상환할 책임이 있다.
  reference: 민법 | 총칙 - 무효와 취소
  correct: true
  explanation: |
    민법 제141조 단서에 따라 취소된 경우 제한능력자는 현존이익의 범위 내에서만 반환할 책임을 진다.
    (2025년 제28회 21번 2번 선지 - 정답)

- year: "민법OX25"
  no: "21-3"
  type: ox
  question: 제한능력을 이유로 취소할 수 있는 법률행위를 한 미성년자가 행위능력자가 된 후 이의를 보류함이 없이 그 법률행위에 따라 이행한 때에는 추인한 것으로 본다.
  reference: 민법 | 총칙 - 무효와 취소
  correct: true
  explanation: |
    민법 제145조에 따라 취소권자가 이의를 보류하지 않고 법률행위를 이행하면 법정추인이 된다.
    (2025년 제28회 21번 3번 선지 - 정답)

- year: "민법OX25"
  no: "21-4"
  type: ox
  question: 취소할 수 있는 법률행위를 추인한 취소권자는 특별한 사정이 없는 한 그 법률행위를 다시 취소할 수 없다.
  reference: 민법 | 총칙 - 무효와 취소
  correct: true
  explanation: |
    추인은 취소권의 포기이므로, 일단 추인하면 더 이상 취소할 수 없다(민법 제143조).
    (2025년 제28회 21번 4번 선지 - 정답)

- year: "민법OX25"
  no: "21-5"
  type: ox
  question: 취소할 수 있는 법률행위의 상대방이 확정된 경우, 그 취소는 특별한 사정이 없는 한 그 상대방에 대한 의사표시로 하여야 한다.
  reference: 민법 | 총칙 - 무효와 취소
  correct: true
  explanation: |
    민법 제142조에 따라 상대방이 확정된 경우 취소의 의사표시는 상대방에게 하여야 한다.
    (2025년 제28회 21번 5번 선지 - 정답)

- year: "민법OX25"
  no: "22-1"
  type: ox
  question: 조건의 성취가 미정한 권리도 일반규정에 의하여 담보로 할 수 있다.
  reference: 민법 | 총칙 - 조건·기한
  correct: true
  explanation: |
    민법 제149조에 따라 조건부 권리는 일반 규정에 의하여 처분·상속·보존·담보로 할 수 있다.
    (2025년 제28회 22번 1번 선지 - 정답)

- year: "민법OX25"
  no: "22-2"
  type: ox
  question: 조건부 법률행위에 있어 조건의 내용 자체가 불법적인 것이어서 무효인 경우, 그 법률행위 전부가 무효로 된다.
  reference: 민법 | 총칙 - 조건·기한
  correct: true
  explanation: |
    불법조건이 붙은 법률행위는 조건뿐 아니라 법률행위 전부가 무효가 된다(민법 제151조 제1항).
    (2025년 제28회 22번 2번 선지 - 정답)

- year: "민법OX25"
  no: "22-3"
  type: ox
  question: 조건이 법률행위의 당시에 이미 성취할 수 없는 것인 경우, 그 조건이 해제조건이면 그 법률행위는 무효로 한다.
  reference: 민법 | 총칙 - 조건·기한
  correct: false
  explanation: |
    민법 제151조 제2항에 따라 불능해제조건은 법률행위를 무효로 만드는 것이 아니라 조건 없는 법률행위(확정적 유효)로 된다. 불능정지조건이 붙은 경우가 무효이다.
    (2025년 제28회 22번 3번 선지 - 오답)

- year: "민법OX25"
  no: "22-4"
  type: ox
  question: 기한이익 상실의 특약은 특별한 사정이 없는 한 형성권적 기한이익 상실의 특약으로 추정한다.
  reference: 민법 | 총칙 - 조건·기한
  correct: true
  explanation: |
    기한이익 상실 특약은 형성권적(채권자의 의사표시에 의해 상실) 특약으로 추정하며, 자동적 상실 특약이 아니다(판례).
    (2025년 제28회 22번 4번 선지 - 정답)

- year: "민법OX25"
  no: "22-5"
  type: ox
  question: 기한의 이익은 포기할 수 있지만, 특별한 사정이 없는 한 상대방의 이익을 해하지 못한다.
  reference: 민법 | 총칙 - 조건·기한
  correct: true
  explanation: |
    민법 제153조 제2항에 따라 기한의 이익은 포기할 수 있으나, 그 포기로 상대방의 이익을 해하지 못한다.
    (2025년 제28회 22번 5번 선지 - 정답)

- year: "민법OX25"
  no: "23-1"
  type: ox
  question: 매수인이 목적 부동산을 인도받아 계속 점유하는 경우에는 그 부동산에 관한 소유권이전등기청구권의 소멸시효가 진행하지 않는다.
  reference: 민법 | 총칙 - 소멸시효
  correct: true
  explanation: |
    매수인이 부동산을 인도받아 점유하고 있는 경우, 소유권이전등기청구권은 사실상 행사 불필요 상태가 아니므로 시효가 진행하지 않는다(판례).
    (2025년 제28회 23번 1번 선지 - 정답)

- year: "민법OX25"
  no: "23-2"
  type: ox
  question: 건물이 완공되기 전에는 건물에 관한 소유권이전등기청구권의 시효가 진행하지 않는다.
  reference: 민법 | 총칙 - 소멸시효
  correct: true
  explanation: |
    건물이 완공되지 않으면 소유권이전등기를 할 수 없어 청구권을 행사할 수 없으므로, 그 기간 동안은 소멸시효가 진행하지 않는다.
    (2025년 제28회 23번 2번 선지 - 정답)

- year: "민법OX25"
  no: "23-3"
  type: ox
  question: 가압류에 의한 시효중단의 효력은 가압류의 집행보전의 효력이 존속하는 동안 계속된다.
  reference: 민법 | 총칙 - 소멸시효
  correct: true
  explanation: |
    가압류에 의한 시효중단의 효력은 가압류의 집행보전 효력이 존속하는 동안 계속된다(판례).
    (2025년 제28회 23번 3번 선지 - 정답)

- year: "민법OX25"
  no: "23-4"
  type: ox
  question: 소멸시효의 진행이 개시되기 전에 채무자가 승인한 경우, 그 승인에 따라 채권의 소멸시효는 중단된다.
  reference: 민법 | 총칙 - 소멸시효
  correct: false
  explanation: |
    시효중단 사유로서의 승인은 시효가 이미 진행 중인 경우에만 효력이 있다(판례). 시효 개시 전의 승인은 시효 중단 효력이 없다.
    (2025년 제28회 23번 4번 선지 - 오답)

- year: "민법OX25"
  no: "23-5"
  type: ox
  question: 지급명령에서 확정된 채권은 특별한 사정이 없는 한 단기의 소멸시효에 해당하는 것이라도 그 소멸시효는 10년으로 한다.
  reference: 민법 | 총칙 - 소멸시효
  correct: true
  explanation: |
    민법 제165조 제2항에 따라 판결 기타 확정된 채권의 소멸시효는 단기시효에 해당하는 것이라도 10년으로 한다. 지급명령도 이에 해당한다.
    (2025년 제28회 23번 5번 선지 - 정답)

- year: "민법OX25"
  no: "24-1"
  type: ox
  question: 소유권이전등기청구권의 소멸시효기간이 지난 사실을 알고 있는 등기의무자가 소유권이전등기를 해 주기로 약정한 경우, 특별한 사정이 없는 한 이는 시효이익의 포기로 보아야 한다.
  reference: 민법 | 총칙 - 소멸시효
  correct: true
  explanation: |
    시효 완성 후 채무자가 시효 완성 사실을 알면서 의무 이행을 약정하면 시효이익의 포기로 본다(판례).
    (2025년 제28회 24번 1번 선지 - 정답)

- year: "민법OX25"
  no: "24-2"
  type: ox
  question: 소멸시효가 완성된 채권이 그 완성 전에 상계할 수 있었던 것이면 그 채권자는 상계할 수 있다.
  reference: 민법 | 총칙 - 소멸시효
  correct: true
  explanation: |
    민법 제495조에 따라 소멸시효 완성 채권도 시효 완성 전에 상계할 수 있는 상태였다면 시효 완성 후에도 상계할 수 있다.
    (2025년 제28회 24번 2번 선지 - 정답)

- year: "민법OX25"
  no: "24-3"
  type: ox
  question: 후순위 담보권자는 선순위 담보권의 피담보채권의 시효소멸로 직접 이익을 받는 자에 해당하기 때문에 그 피담보채권의 소멸시효 완성을 주장할 수 있다.
  reference: 민법 | 총칙 - 소멸시효
  correct: false
  explanation: |
    후순위 담보권자는 선순위 담보권의 소멸로 간접적으로 이익을 받을 뿐, 직접 이익을 받는 자가 아니므로 소멸시효 완성을 원용할 수 없다(판례).
    (2025년 제28회 24번 3번 선지 - 오답)

- year: "민법OX25"
  no: "24-4"
  type: ox
  question: 시효완성의 이익을 받을 당사자 또는 그 대리인이 아닌 제3자가 시효완성의 이익을 포기한 경우, 그 포기는 시효완성의 이익을 받을 자에게 효력이 없다.
  reference: 민법 | 총칙 - 소멸시효
  correct: true
  explanation: |
    시효이익의 포기는 당사자 또는 그 대리인만이 할 수 있으며, 제3자의 포기는 시효이익을 받을 자에게 효력이 없다.
    (2025년 제28회 24번 4번 선지 - 정답)

- year: "민법OX25"
  no: "24-5"
  type: ox
  question: 소멸시효 이익의 포기는 가분채무 일부에 대하여도 가능하다.
  reference: 민법 | 총칙 - 소멸시효
  correct: true
  explanation: |
    시효이익의 포기는 채무 전부에 대하여 할 수도 있고, 가분채무의 일부에 대하여도 가능하다(판례).
    (2025년 제28회 24번 5번 선지 - 정답)

- year: "민법OX25"
  no: "25-1"
  type: ox
  question: 물권에 관한 등기가 원인 없이 말소된 경우에 그 물권의 효력에는 아무런 영향을 미치지 않는다.
  reference: 민법 | 물권법 - 등기·가등기
  correct: true
  explanation: |
    원인 없이 말소된 등기는 그 물권의 존재 자체에는 영향을 주지 않는다. 물권은 실체관계에 의해 존재하며, 부당한 말소등기는 회복등기로 치유할 수 있다.
    (2025년 제28회 25번 1번 선지 - 정답)

- year: "민법OX25"
  no: "25-2"
  type: ox
  question: 소유권이전등기명의자는 그 전(前)소유자에 대하여 적법한 등기원인에 의해 소유권을 취득한 것으로 추정된다.
  reference: 민법 | 물권법 - 등기·가등기
  correct: true
  explanation: |
    등기에는 추정력이 있어 소유권이전등기명의자는 적법한 원인에 의해 소유권을 취득한 것으로 추정된다(판례).
    (2025년 제28회 25번 2번 선지 - 정답)

- year: "민법OX25"
  no: "25-3"
  type: ox
  question: 사망자 명의로 신청하여 이루어진 소유권이전등기는 특별한 사정이 없는 한 원인무효의 등기이다.
  reference: 민법 | 물권법 - 등기·가등기
  correct: true
  explanation: |
    사망자는 권리능력이 없으므로 사망자 명의로 신청된 등기는 원인무효이다(판례).
    (2025년 제28회 25번 3번 선지 - 정답)

- year: "민법OX25"
  no: "25-4"
  type: ox
  question: 등기한 토지임차권은 제3자에게 대항할 수 있다.
  reference: 민법 | 물권법 - 등기·가등기
  correct: true
  explanation: |
    민법 제621조 제2항에 따라 임차인이 임대인의 협력으로 임차권을 등기하면 그 등기 후부터 제3자에게 대항할 수 있다.
    (2025년 제28회 25번 4번 선지 - 정답)

- year: "민법OX25"
  no: "25-5"
  type: ox
  question: 소유권이전청구권 보전을 위한 가등기가 있으면 소유권이전등기를 청구할 어떤 법률관계가 있다고 추정된다.
  reference: 민법 | 물권법 - 등기·가등기
  correct: false
  explanation: |
    가등기는 본등기의 순위 보전 효력만 있으며, 가등기가 있다는 사실만으로 소유권이전을 청구할 법률관계가 있다고 추정되지는 않는다(판례).
    (2025년 제28회 25번 5번 선지 - 오답)

- year: "민법OX25"
  no: "26-1"
  type: ox
  question: 부동산에 관한 자주점유의 추정은 국가가 점유하는 경우에도 적용된다.
  reference: 민법 | 물권법 - 점유
  correct: true
  explanation: |
    자주점유의 추정(민법 제197조)은 국가가 점유하는 경우에도 적용된다(판례).
    (2025년 제28회 26번 1번 선지 - 정답)

- year: "민법OX25"
  no: "26-2"
  type: ox
  question: 타인의 물건을 관리하기 위하여 한 점유는 점유권원의 성질상 자주점유이다.
  reference: 민법 | 물권법 - 점유
  correct: false
  explanation: |
    관리 목적의 점유는 소유의 의사가 없는 타주점유이다(판례). 자주점유는 소유자와 동일한 지배를 사실상 행사하려는 의사를 가진 점유를 말한다.
    (2025년 제28회 26번 2번 선지 - 오답)

- year: "민법OX25"
  no: "26-3"
  type: ox
  question: 공유자 1인이 공유부동산 전부를 점유하고 있더라도 특별한 사정이 없는 한 다른 공유자의 지분비율의 범위 내에서는 타주점유이다.
  reference: 민법 | 물권법 - 점유
  correct: true
  explanation: |
    공유자가 공유부동산 전부를 점유하는 경우, 자신의 지분 범위에서는 자주점유이나 다른 공유자의 지분 범위에서는 타주점유이다(판례).
    (2025년 제28회 26번 3번 선지 - 정답)

- year: "민법OX25"
  no: "26-4"
  type: ox
  question: 타주점유자가 그 명의로 소유권보존등기를 경료한 것만으로는 타주점유가 자주점유로 전환되지 않는다.
  reference: 민법 | 물권법 - 점유
  correct: true
  explanation: |
    타주점유가 자주점유로 전환되려면 점유자가 소유자에게 소유권 주장을 하는 등 새로운 권원이 있거나, 성질을 변경하는 사정이 있어야 한다. 단순한 소유권보존등기 경료만으로는 전환되지 않는다(판례).
    (2025년 제28회 26번 4번 선지 - 정답)

- year: "민법OX25"
  no: "26-5"
  type: ox
  question: 자주점유는 소유자와 동일한 지배를 사실상 행사하려는 의사를 가지고 하는 점유이다.
  reference: 민법 | 물권법 - 점유
  correct: true
  explanation: |
    자주점유는 소유의 의사(animus domini), 즉 소유자와 동일한 지배를 사실상 행사하려는 의사로 하는 점유를 말한다.
    (2025년 제28회 26번 5번 선지 - 정답)

- year: "민법OX25"
  no: "27-1"
  type: ox
  question: 소유권이전등기를 마치지 않은 매수인은 직접 소유권에 기한 방해제거청구를 할 수 없다.
  reference: 민법 | 물권법 - 소유권·물권적 청구권
  correct: true
  explanation: |
    소유권에 기한 물권적 청구권은 소유권자만 행사할 수 있다. 등기를 마치지 않은 매수인은 아직 소유권을 취득하지 못하므로 방해제거청구를 할 수 없다.
    (2025년 제28회 27번 1번 선지 - 정답)

- year: "민법OX25"
  no: "27-2"
  type: ox
  question: 소유권에 기한 물권적 청구권은 소멸시효의 대상이 되지 않는다.
  reference: 민법 | 물권법 - 소유권·물권적 청구권
  correct: true
  explanation: |
    소유권에 기한 물권적 청구권은 소유권이 존재하는 한 함께 존속하며, 소멸시효에 걸리지 않는다(판례).
    (2025년 제28회 27번 2번 선지 - 정답)

- year: "민법OX25"
  no: "27-3"
  type: ox
  question: 건물소유자가 건물의 소유를 통해 타인 소유의 토지 전부를 불법점유하고 있는 경우, 그 토지소유자는 특별한 사정이 없는 한 건물소유자에게 건물철거를 청구할 수 있다.
  reference: 민법 | 물권법 - 소유권·물권적 청구권
  correct: true
  explanation: |
    건물이 토지를 불법점유하는 경우 토지소유자는 건물 철거 청구와 토지 인도 청구를 할 수 있다. 건물이 적법한 권원 없이 타인 토지를 점유하면 철거 대상이 된다.
    (2025년 제28회 27번 3번 선지 - 정답)

- year: "민법OX25"
  no: "27-4"
  type: ox
  question: 불법점유자가 물건을 다른 사람에게 인도하여 현실적으로 점유를 하고 있지 않더라도 소유자는 그 불법점유자를 상대로 소유물의 인도청구를 할 수 있다.
  reference: 민법 | 물권법 - 소유권·물권적 청구권
  correct: false
  explanation: |
    소유물반환청구(인도청구)는 현재 점유하고 있는 자를 상대로 하여야 한다. 불법점유자가 이미 제3자에게 인도하여 점유를 상실하였다면 그 불법점유자를 상대로 인도청구를 할 수 없다(판례).
    (2025년 제28회 27번 4번 선지 - 오답)

- year: "민법OX25"
  no: "27-5"
  type: ox
  question: 소유권에 기한 방해배제청구는 현재 계속되고 있는 방해의 원인을 제거하는 것을 내용으로 해야 한다.
  reference: 민법 | 물권법 - 소유권·물권적 청구권
  correct: true
  explanation: |
    방해배제청구권은 현재 계속 중인 방해를 제거하는 것을 내용으로 한다. 과거에 종료된 방해는 방해배제청구가 아닌 손해배상청구의 대상이 된다.
    (2025년 제28회 27번 5번 선지 - 정답)

- year: "민법OX25"
  no: "28-ㄱ"
  type: ox
  question: 공유자의 지분은 특별한 사정이 없는 한 균등한 것으로 추정한다.
  reference: 민법 | 물권법 - 공유
  correct: true
  explanation: |
    민법 제262조 제2항에 따라 공유자의 지분은 균등한 것으로 추정한다.
    (2025년 제28회 28번 ㄱ - 정답)

- year: "민법OX25"
  no: "28-ㄴ"
  type: ox
  question: 부동산 공유자의 공유지분 포기에 따른 등기는 해당 지분에 관하여 다른 공유자 앞으로 소유권이전등기를 하는 형태가 되어야 한다.
  reference: 민법 | 물권법 - 공유
  correct: true
  explanation: |
    공유지분 포기는 다른 공유자들에게 귀속되며, 등기는 이전등기 형태로 이루어져야 한다(판례).
    (2025년 제28회 28번 ㄴ - 정답)

- year: "민법OX25"
  no: "28-ㄷ"
  type: ox
  question: 공유물을 단독으로 점유하고 있는 소수지분권자는 공유물관리를 위한 과반수지분권자의 공유물 인도청구를 공유물의 사용수익권으로 거부할 수 없다.
  reference: 민법 | 물권법 - 공유
  correct: true
  explanation: |
    과반수지분권자의 관리행위 결정에 따른 공유물 인도청구에 대해 소수지분권자는 사용수익권을 이유로 거부할 수 없다(판례).
    (2025년 제28회 28번 ㄷ - 정답)

- year: "민법OX25"
  no: "29-ㄱ"
  type: ox
  question: 토지 주변의 소음이 사회통념상 수인한도를 넘지 않은 경우에도 그 토지소유자는 소유권에 기하여 소음피해의 제거를 청구할 수 있다.
  reference: 민법 | 물권법 - 상린관계
  correct: false
  explanation: |
    소음 등 생활방해에 대한 소유권에 기한 방해제거청구는 그 방해가 수인한도를 초과하는 경우에만 허용된다(판례). 수인한도 이내의 소음은 청구할 수 없다.
    (2025년 제28회 29번 ㄱ - 오답)

- year: "민법OX25"
  no: "29-ㄴ"
  type: ox
  question: 토지소유자가 부담하는 자연유수의 승수의무(承水義務)에는 적극적으로 그 자연유수의 소통을 유지할 의무가 포함된다.
  reference: 민법 | 물권법 - 상린관계
  correct: false
  explanation: |
    자연유수의 승수의무(민법 제221조)는 자연적으로 흘러오는 물을 소극적으로 수인하는 의무이며, 적극적으로 유수의 소통을 유지할 의무까지 포함하지는 않는다(판례).
    (2025년 제28회 29번 ㄴ - 오답)

- year: "민법OX25"
  no: "29-ㄷ"
  type: ox
  question: 경계에 설치된 담이 상린자의 공유인 경우, 상린자는 공유를 이유로 공유물 분할을 청구하지 못한다.
  reference: 민법 | 물권법 - 상린관계
  correct: true
  explanation: |
    민법 제239조에 따라 경계 표시(담 등)가 상린자의 공유인 경우 공유물 분할을 청구하지 못한다. 이는 경계의 공동 유지를 위한 특칙이다.
    (2025년 제28회 29번 ㄷ - 정답)

- year: "민법OX25"
  no: "29-ㄹ"
  type: ox
  question: 분할로 인하여 공로에 통하지 못하는 토지가 있는 때에는 그 토지소유자는 공로에 출입하기 위하여 다른 분할자의 토지를 보상 없이 통행할 수 있다.
  reference: 민법 | 물권법 - 상린관계
  correct: true
  explanation: |
    민법 제220조에 따라 토지의 분할로 인해 공로에 통하지 못하게 된 토지소유자는 다른 분할자의 토지를 보상 없이 통행할 수 있다.
    (2025년 제28회 29번 ㄹ - 정답)

- year: "민법OX25"
  no: "30-1"
  type: ox
  question: 전세권자는 목적물의 현상을 유지하고 그 통상의 관리에 속한 수선을 하여야 한다.
  reference: 민법 | 물권법 - 전세권
  correct: true
  explanation: |
    민법 제309조에 따라 전세권자는 목적물의 현상을 유지하고 통상의 관리에 속한 수선을 하여야 한다.
    (2025년 제28회 30번 1번 선지 - 정답)

- year: "민법OX25"
  no: "30-2"
  type: ox
  question: 전세권자는 특별한 사정이 없는 한 전세권설정자의 동의 없이 전세권을 타인에게 양도할 수 없다.
  reference: 민법 | 물권법 - 전세권
  correct: false
  explanation: |
    민법 제306조에 따라 전세권자는 전세권설정자의 동의 없이도 전세권을 타인에게 양도하거나 담보로 제공할 수 있다. 전세권은 물권이므로 원칙적으로 자유롭게 처분할 수 있다.
    (2025년 제28회 30번 2번 선지 - 오답)

- year: "민법OX25"
  no: "30-3"
  type: ox
  question: 전세목적물의 인도는 전세권의 성립요건이 아니다.
  reference: 민법 | 물권법 - 전세권
  correct: true
  explanation: |
    전세권은 설정계약과 등기로 성립한다. 목적물의 인도는 전세권의 성립요건이 아니다(판례).
    (2025년 제28회 30번 3번 선지 - 정답)

- year: "민법OX25"
  no: "30-4"
  type: ox
  question: 전세목적물에 대한 사용·수익 권능을 배제하고 채권담보만을 위해 설정한 전세권설정등기는 무효이다.
  reference: 민법 | 물권법 - 전세권
  correct: true
  explanation: |
    전세권은 사용·수익과 우선변제라는 두 가지 기능을 가진다. 사용·수익 권능을 완전히 배제하고 담보만을 위해 설정한 전세권설정등기는 전세권의 본질에 반하여 무효이다(판례).
    (2025년 제28회 30번 4번 선지 - 정답)

- year: "민법OX25"
  no: "30-5"
  type: ox
  question: 전세권이 갱신 없이 그 존속기간이 만료되면 전세권의 용익물권적 권능은 전세권설정등기의 말소 없이도 당연히 소멸한다.
  reference: 민법 | 물권법 - 전세권
  correct: true
  explanation: |
    전세권의 존속기간이 만료되면 용익물권적 권능은 등기 말소 없이도 당연히 소멸하나, 담보물권적 권능(경매청구권, 우선변제권)은 잔존한다(판례).
    (2025년 제28회 30번 5번 선지 - 정답)

- year: "민법OX25"
  no: "31-1"
  type: ox
  question: 유치권 배제 특약에는 조건을 붙일 수 없다.
  reference: 민법 | 물권법 - 유치권
  correct: false
  explanation: |
    유치권 배제 특약은 당사자 자치에 의해 가능하며, 그 특약에 조건을 붙이는 것도 허용된다(판례).
    (2025년 제28회 31번 1번 선지 - 오답)

- year: "민법OX25"
  no: "31-2"
  type: ox
  question: 채무자의 직접점유를 통한 채권자의 간접점유는 유치권의 요건으로서의 점유에 해당하지 않는다.
  reference: 민법 | 물권법 - 유치권
  correct: true
  explanation: |
    유치권의 점유 요건은 직접점유여야 하며, 채무자가 직접 점유하고 채권자가 간접점유하는 경우 유치권이 성립하지 않는다(판례).
    (2025년 제28회 31번 2번 선지 - 정답)

- year: "민법OX25"
  no: "31-3"
  type: ox
  question: 유치권자는 피담보채권을 변제받기 위하여 유치물을 경매할 수 있다.
  reference: 민법 | 물권법 - 유치권
  correct: true
  explanation: |
    민법 제322조에 따라 유치권자는 채권의 변제를 받기 위하여 유치물을 경매할 수 있다.
    (2025년 제28회 31번 3번 선지 - 정답)

- year: "민법OX25"
  no: "31-4"
  type: ox
  question: 채무자는 상당한 담보를 제공하고 유치권의 소멸을 청구할 수 있다.
  reference: 민법 | 물권법 - 유치권
  correct: true
  explanation: |
    민법 제327조에 따라 채무자는 상당한 담보를 제공하고 유치권의 소멸을 청구할 수 있다.
    (2025년 제28회 31번 4번 선지 - 정답)

- year: "민법OX25"
  no: "31-5"
  type: ox
  question: 유치권의 행사는 피담보채권의 소멸시효의 진행에 영향을 미치지 아니한다.
  reference: 민법 | 물권법 - 유치권
  correct: true
  explanation: |
    민법 제326조에 따라 유치권의 행사는 피담보채권의 소멸시효 진행에 영향을 미치지 않는다.
    (2025년 제28회 31번 5번 선지 - 정답)

- year: "민법OX25"
  no: "32-1"
  type: ox
  question: 건물에 대한 저당권의 효력은 특별한 사정이 없는 한 그 건물에 종된 권리인 건물의 소유를 목적으로 하는 지상권에도 미친다.
  reference: 민법 | 물권법 - 저당권
  correct: true
  explanation: |
    저당권의 효력은 저당물의 종물뿐 아니라 종된 권리에도 미친다. 건물의 소유를 목적으로 하는 지상권은 건물에 종된 권리이므로 건물 저당권의 효력이 미친다(판례).
    (2025년 제28회 32번 1번 선지 - 정답)

- year: "민법OX25"
  no: "32-2"
  type: ox
  question: 저당권은 피담보채권과 분리하여 타인에게 양도할 수 없다.
  reference: 민법 | 물권법 - 저당권
  correct: true
  explanation: |
    민법 제361조에 따라 저당권은 피담보채권과 분리하여 타인에게 양도하거나 다른 채권의 담보로 할 수 없다(부종성).
    (2025년 제28회 32번 2번 선지 - 정답)

- year: "민법OX25"
  no: "32-3"
  type: ox
  question: 저당권자는 피담보채권의 변제를 받기 위하여 저당물의 경매를 청구할 수 있다.
  reference: 민법 | 물권법 - 저당권
  correct: true
  explanation: |
    민법 제363조 제1항에 따라 저당권자는 채권의 변제를 받기 위하여 저당물의 경매를 청구할 수 있다.
    (2025년 제28회 32번 3번 선지 - 정답)

- year: "민법OX25"
  no: "32-4"
  type: ox
  question: 저당물의 소유권을 취득한 제3자는 그 저당물의 경매에서 경매인이 될 수 없다.
  reference: 민법 | 물권법 - 저당권
  correct: false
  explanation: |
    민법 제363조 제2항에 따라 저당물의 소유권을 취득한 제3취득자도 그 저당물의 경매에서 경매인(매수인)이 될 수 있다.
    (2025년 제28회 32번 4번 선지 - 오답)

- year: "민법OX25"
  no: "32-5"
  type: ox
  question: 저당권으로 담보한 채권이 시효의 완성으로 소멸한 때에는 저당권도 소멸한다.
  reference: 민법 | 물권법 - 저당권
  correct: true
  explanation: |
    저당권은 피담보채권의 존재를 전제로 하는 부종성이 있으므로(민법 제369조), 피담보채권이 시효 완성으로 소멸하면 저당권도 소멸한다.
    (2025년 제28회 32번 5번 선지 - 정답)

- year: "민법OX25"
  no: "33-1"
  type: ox
  question: 특정물의 인도는 특별한 사정이 없는 한 채권자의 현주소에서 하여야 한다.
  reference: 민법 | 채권법 - 변제
  correct: false
  explanation: |
    민법 제467조 제1항에 따라 특정물의 인도는 채무자의 현주소에서 한다(채무자 이행지 원칙). 채권자의 현주소가 아니다.
    (2025년 제28회 33번 1번 선지 - 오답)

- year: "민법OX25"
  no: "33-2"
  type: ox
  question: 변제는 채무자에게 이익이 되므로, 이해관계 없는 제3자라도 채무자의 의사에 반하여 변제할 수 있다.
  reference: 민법 | 채권법 - 변제
  correct: false
  explanation: |
    민법 제469조에 따라 이해관계 없는 제3자는 채무자의 의사에 반하여 변제할 수 없다. 채무자가 반대하는 경우 제3자의 변제는 허용되지 않는다.
    (2025년 제28회 33번 2번 선지 - 오답)

- year: "민법OX25"
  no: "33-3"
  type: ox
  question: 변제할 정당한 이익이 있는 자는 채권자의 승낙을 얻어야만 변제로 채권자를 대위할 수 있다.
  reference: 민법 | 채권법 - 변제
  correct: false
  explanation: |
    민법 제481조에 따라 변제할 정당한 이익이 있는 자는 변제로 당연히 채권자를 대위한다(법정대위). 채권자의 승낙이 필요 없다.
    (2025년 제28회 33번 3번 선지 - 오답)

- year: "민법OX25"
  no: "33-4"
  type: ox
  question: 채권의 준점유자에 대한 변제는 변제자가 선의이며 과실 없는 때에 한하여 효력이 있다.
  reference: 민법 | 채권법 - 변제
  correct: true
  explanation: |
    민법 제470조에 따라 채권의 준점유자에 대한 변제는 변제자가 선의이며 과실 없는 경우에 한하여 효력이 있다.
    (2025년 제28회 33번 4번 선지 - 정답)

- year: "민법OX25"
  no: "33-5"
  type: ox
  question: 변제충당은 원본, 이자, 비용의 순서에 의한다.
  reference: 민법 | 채권법 - 변제
  correct: false
  explanation: |
    민법 제479조에 따라 변제충당의 순서는 비용 → 이자 → 원본 순이다. 원본이 가장 나중이다.
    (2025년 제28회 33번 5번 선지 - 오답)

- year: "민법OX25"
  no: "34-ㄱ"
  type: ox
  question: 보증인의 보증채무는 주채무의 위약금이나 손해배상을 포함하지 않는다.
  reference: 민법 | 채권법 - 보증채무
  correct: false
  explanation: |
    민법 제429조 제1항에 따라 보증채무는 주채무의 이자, 위약금, 손해배상 기타 주채무에 종속한 채무를 포함한다.
    (2025년 제28회 34번 ㄱ - 오답)

- year: "민법OX25"
  no: "34-ㄴ"
  type: ox
  question: 주채무자의 항변포기는 보증인에게 효력이 없다.
  reference: 민법 | 채권법 - 보증채무
  correct: true
  explanation: |
    민법 제433조 제2항에 따라 주채무자의 항변포기는 보증인에게 효력이 없다. 보증인은 독립적으로 항변권을 행사할 수 있다.
    (2025년 제28회 34번 ㄴ - 정답)

- year: "민법OX25"
  no: "34-ㄷ"
  type: ox
  question: 보증인은 주채무자의 채권에 의한 상계로 채권자에게 대항할 수 있다.
  reference: 민법 | 채권법 - 보증채무
  correct: true
  explanation: |
    민법 제434조에 따라 보증인은 주채무자의 채권에 의한 상계로 채권자에게 대항할 수 있다.
    (2025년 제28회 34번 ㄷ - 정답)

- year: "민법OX25"
  no: "34-ㄹ"
  type: ox
  question: 주채무자에 대한 시효의 중단은 보증인에 대하여 효력이 없다.
  reference: 민법 | 채권법 - 보증채무
  correct: false
  explanation: |
    민법 제440조에 따라 주채무자에 대한 시효의 중단은 보증인에 대하여도 효력이 있다.
    (2025년 제28회 34번 ㄹ - 오답)

- year: "민법OX25"
  no: "35-1"
  type: ox
  question: 계약해제에서 정기행위의 경우, 채권자는 이행의 최고 없이 계약을 해제할 수 있다.
  reference: 민법 | 채권법 - 계약해제·해지
  correct: true
  explanation: |
    민법 제545조에 따라 정기행위(일정한 시일 또는 기간 내에 이행하지 않으면 계약 목적을 달성할 수 없는 경우)에서는 이행의 최고 없이 계약을 해제할 수 있다.
    (2025년 제28회 35번 1번 선지 - 정답)

- year: "민법OX25"
  no: "35-2"
  type: ox
  question: 이행지체로 인한 계약해제에서 확정기한부 채무의 경우, 채무자는 이행청구를 받은 때부터 지체책임을 지게 된다.
  reference: 민법 | 채권법 - 계약해제·해지
  correct: false
  explanation: |
    민법 제387조 제1항에 따라 확정기한부 채무에서 채무자는 기한이 도래한 때부터 지체책임을 진다. 이행청구를 받은 때가 아니다.
    (2025년 제28회 35번 2번 선지 - 오답)

- year: "민법OX25"
  no: "35-3"
  type: ox
  question: 이행지체로 인한 계약해제에서 채권자는 채무자에게 도달한 계약해제의 의사표시를 철회할 수 있다.
  reference: 민법 | 채권법 - 계약해제·해지
  correct: false
  explanation: |
    해제의 의사표시는 상대방에게 도달한 후에는 철회할 수 없다(민법 제543조 제2항). 도달 이후 철회는 허용되지 않는다.
    (2025년 제28회 35번 3번 선지 - 오답)

- year: "민법OX25"
  no: "35-4"
  type: ox
  question: 이행지체로 인한 계약해제로 채권자가 받은 금전을 반환해야 할 경우, 채권자는 그 원금만 반환하면 족하다.
  reference: 민법 | 채권법 - 계약해제·해지
  correct: false
  explanation: |
    민법 제548조 제2항에 따라 반환할 금전에는 받은 날부터 이자를 가산하여야 한다. 원금만 반환하면 되는 것이 아니다.
    (2025년 제28회 35번 4번 선지 - 오답)

- year: "민법OX25"
  no: "35-5"
  type: ox
  question: 이행지체로 인해 채권자가 매매계약을 해제하면 그 계약은 장래에 향하여 효력을 잃는다.
  reference: 민법 | 채권법 - 계약해제·해지
  correct: false
  explanation: |
    계약해제는 소급효가 있어 계약은 처음부터 없었던 것으로 된다(민법 제548조). 장래에 향하여만 효력을 잃는 것은 해지의 효과이다.
    (2025년 제28회 35번 5번 선지 - 오답)

- year: "민법OX25"
  no: "36-1"
  type: ox
  question: 매매목적물에 하자가 있다는 사실을 과실로 알지 못한 매수인은 매도인에 대하여 하자담보책임을 물을 수 있다.
  reference: 민법 | 채권법 - 매매
  correct: false
  explanation: |
    민법 제580조 제1항에 따라 하자담보책임은 매수인이 선의·무과실인 경우에만 인정된다. 과실로 하자를 알지 못한 매수인은 담보책임을 물을 수 없다.
    (2025년 제28회 36번 1번 선지 - 오답)

- year: "민법OX25"
  no: "36-2"
  type: ox
  question: 매매계약에 관한 비용은 당사자 쌍방이 균분하여 부담한다.
  reference: 민법 | 채권법 - 매매
  correct: true
  explanation: |
    민법 제587조에 따라 매매계약에 관한 비용은 당사자 쌍방이 균분하여 부담한다.
    (2025년 제28회 36번 2번 선지 - 정답)

- year: "민법OX25"
  no: "36-3"
  type: ox
  question: 매매목적물의 인도와 동시에 대금을 지급할 경우에는 그 인도장소에서 이를 지급하여야 한다.
  reference: 민법 | 채권법 - 매매
  correct: true
  explanation: |
    민법 제586조에 따라 매매목적물의 인도와 동시에 대금을 지급할 경우에는 그 인도장소에서 지급하여야 한다.
    (2025년 제28회 36번 3번 선지 - 정답)

- year: "민법OX25"
  no: "36-4"
  type: ox
  question: 매매의 목적이 된 권리가 타인에게 속한 경우에는 매도인은 그 권리를 취득하여 매수인에게 이전하여야 한다.
  reference: 민법 | 채권법 - 매매
  correct: true
  explanation: |
    민법 제569조에 따라 타인의 권리 매매에서 매도인은 그 권리를 취득하여 매수인에게 이전할 의무가 있다.
    (2025년 제28회 36번 4번 선지 - 정답)

- year: "민법OX25"
  no: "36-5"
  type: ox
  question: 매매의 당사자 일방에 대한 의무이행의 기한이 있는 때에는 상대방의 의무이행에 대하여도 동일한 기한이 있는 것으로 추정한다.
  reference: 민법 | 채권법 - 매매
  correct: true
  explanation: |
    민법 제585조에 따라 매매에서 당사자 일방의 의무에 기한이 있으면 상대방의 의무도 동일한 기한이 있는 것으로 추정한다.
    (2025년 제28회 36번 5번 선지 - 정답)

- year: "민법OX25"
  no: "37-1"
  type: ox
  question: 건물의 소유를 목적으로 한 토지임차인은 토지소유자인 임대인에게 비용상환청구권을 행사할 수 있다.
  reference: 민법 | 채권법 - 임대차
  correct: true
  explanation: |
    민법 제626조에 따라 임차인은 임대인에게 유익비·필요비의 상환을 청구할 수 있다. 토지임차인도 이를 행사할 수 있다.
    (2025년 제28회 37번 1번 선지 - 정답)

- year: "민법OX25"
  no: "37-2"
  type: ox
  question: 건물의 소유를 목적으로 한 토지임차인은 토지소유자인 임대인에게 차임감액청구권을 행사할 수 있다.
  reference: 민법 | 채권법 - 임대차
  correct: true
  explanation: |
    민법 제627조에 따라 임차물의 일부가 임차인의 과실 없이 멸실된 경우 임차인은 차임 감액을 청구할 수 있다. 토지임차인도 행사할 수 있다.
    (2025년 제28회 37번 2번 선지 - 정답)

- year: "민법OX25"
  no: "37-3"
  type: ox
  question: 건물의 소유를 목적으로 한 토지임차인은 토지소유자인 임대인에게 부속물매수청구권을 행사할 수 있다.
  reference: 민법 | 채권법 - 임대차
  correct: false
  explanation: |
    부속물매수청구권(민법 제646조)은 건물 임차인이 임대인에게 행사하는 권리이다. 토지임차인이 토지소유자에게 행사할 수 있는 권리가 아니다.
    (2025년 제28회 37번 3번 선지 - 오답)

- year: "민법OX25"
  no: "37-4"
  type: ox
  question: 건물의 소유를 목적으로 한 토지임차인은 토지소유자인 임대인에게 계약갱신청구권을 행사할 수 있다.
  reference: 민법 | 채권법 - 임대차
  correct: true
  explanation: |
    민법 제643조에 따라 건물 기타 공작물의 소유를 목적으로 한 토지임차인은 계약갱신청구권을 행사할 수 있다.
    (2025년 제28회 37번 4번 선지 - 정답)

- year: "민법OX25"
  no: "37-5"
  type: ox
  question: 건물의 소유를 목적으로 한 토지임차인은 토지소유자인 임대인에게 건물매수청구권을 행사할 수 있다.
  reference: 민법 | 채권법 - 임대차
  correct: true
  explanation: |
    민법 제643조에 따라 건물 소유 목적 토지임차인은 임대차 종료 시 임대인에게 건물의 매수를 청구할 수 있다.
    (2025년 제28회 37번 5번 선지 - 정답)

- year: "민법OX25"
  no: "38-1"
  type: ox
  question: 위임에서 위임인은 수임인에 대하여 보수를 지급하여야 함이 원칙이다.
  reference: 민법 | 채권법 - 위임
  correct: false
  explanation: |
    민법 제686조에 따라 위임은 원칙적으로 무상이다. 보수 지급은 특약이 있는 경우에만 인정된다.
    (2025년 제28회 38번 1번 선지 - 오답)

- year: "민법OX25"
  no: "38-2"
  type: ox
  question: 위임사무의 처리에 비용을 요하는 때에는 위임인은 수임인의 청구에 의하여 이를 선급하여야 한다.
  reference: 민법 | 채권법 - 위임
  correct: true
  explanation: |
    민법 제687조에 따라 위임사무 처리에 비용이 필요한 때에는 위임인은 수임인의 청구에 의하여 그 비용을 선급하여야 한다.
    (2025년 제28회 38번 2번 선지 - 정답)

- year: "민법OX25"
  no: "38-3"
  type: ox
  question: 수임인은 자기재산과 동일한 주의로 위임사무를 처리하여야 한다.
  reference: 민법 | 채권법 - 위임
  correct: false
  explanation: |
    민법 제681조에 따라 수임인은 위임의 취지에 따라 선량한 관리자의 주의로 사무를 처리하여야 한다. 자기재산과 동일한 주의(경감된 주의)가 아니다.
    (2025년 제28회 38번 3번 선지 - 오답)

- year: "민법OX25"
  no: "38-4"
  type: ox
  question: 위임인의 승낙이나 부득이한 사유가 없더라도 수임인은 제3자로 하여금 자기에 갈음하여 위임사무를 처리하게 할 수 있다.
  reference: 민법 | 채권법 - 위임
  correct: false
  explanation: |
    민법 제682조에 따라 수임인은 위임인의 승낙이 있거나 부득이한 사유가 있는 때에 한하여 복임할 수 있다.
    (2025년 제28회 38번 4번 선지 - 오답)

- year: "민법OX25"
  no: "38-5"
  type: ox
  question: 수임인은 위임인의 불리한 시기에 위임계약을 해지하지 못한다.
  reference: 민법 | 채권법 - 위임
  correct: false
  explanation: |
    민법 제689조에 따라 수임인은 부득이한 사유가 있으면 위임인에게 불리한 시기에도 해지할 수 있다. 다만 그로 인한 손해는 배상하여야 한다.
    (2025년 제28회 38번 5번 선지 - 오답)

- year: "민법OX25"
  no: "39-ㄱ"
  type: ox
  question: 甲, 乙, 丙이 X건물을 각 1/4, 1/2, 1/4씩 공유하고 있고, 甲이 다른 공유자의 동의 없이 丁에게 창호공사를 도급하여 丁이 완공하였으나 공사대금을 받지 못한 경우, 丁은 乙과 丙에 대하여 부당이득반환을 청구할 수 있다.
  reference: 민법 | 채권법 - 부당이득
  correct: false
  explanation: |
    丁은 甲과 도급계약을 체결한 것이므로 乙·丙과는 직접적인 법률관계가 없다. 丁의 급부는 甲에 대한 것이므로 乙·丙에게 직접 부당이득반환을 청구할 수 없다(판례).
    (2025년 제28회 39번 ㄱ - 오답)

- year: "민법OX25"
  no: "39-ㄴ"
  type: ox
  question: 甲, 乙, 丙이 X건물을 각 1/4, 1/2, 1/4씩 공유하고 있고, 甲이 다른 공유자의 동의 없이 丁에게 창호공사를 도급하여 丁이 완공하였으나 공사대금을 받지 못한 경우, 丁은 乙과 丙에 대하여 점유자와 회복자의 관계에 기한 유익비상환을 청구할 수 있다.
  reference: 민법 | 채권법 - 부당이득
  correct: false
  explanation: |
    丁은 乙·丙의 점유자가 아니며, 乙·丙은 丁의 회복자도 아니다. 점유자와 회복자의 관계가 성립하지 않으므로 유익비상환 청구를 할 수 없다.
    (2025년 제28회 39번 ㄴ - 오답)

- year: "민법OX25"
  no: "39-ㄷ"
  type: ox
  question: 甲, 乙, 丙이 X건물을 각 1/4, 1/2, 1/4씩 공유하고 있고, 甲이 다른 공유자의 동의 없이 丁에게 창호공사를 도급하여 丁이 완공하였으나 공사대금을 받지 못한 경우, 乙과 丙은 각자의 지분에 상응하여 도급계약에 따른 공사대금을 丁에게 지급하여야 한다.
  reference: 민법 | 채권법 - 부당이득
  correct: false
  explanation: |
    乙과 丙은 도급계약의 당사자가 아니다. 계약의 효력은 당사자 사이에서만 발생하므로 乙·丙은 도급계약에 따른 공사대금 지급의무가 없다.
    (2025년 제28회 39번 ㄷ - 오답)

- year: "민법OX25"
  no: "40-1"
  type: ox
  question: A회사 직원인 책임능력 있는 미성년자 甲이 퇴근 후 아버지 乙의 오토바이를 몰래 타고 신호위반으로 丙을 사망하게 한 경우, 甲은 丙의 사망에 대하여 불법행위책임을 진다.
  reference: 민법 | 채권법 - 불법행위
  correct: true
  explanation: |
    甲은 책임능력이 있는 미성년자이므로 민법 제750조에 따라 불법행위책임을 진다. 책임능력 있는 미성년자는 직접 불법행위자로서 손해배상책임을 부담한다.
    (2025년 제28회 40번 1번 선지 - 정답)

- year: "민법OX25"
  no: "40-2"
  type: ox
  question: A회사 직원인 책임능력 있는 미성년자 甲이 퇴근 후 아버지 乙의 오토바이를 몰래 타고 신호위반으로 丙을 사망하게 한 경우, 丙의 사망으로 인한 손해발생과 乙의 감독의무 위반이 상당인과관계가 있으면 乙은 일반불법행위 책임을 진다.
  reference: 민법 | 채권법 - 불법행위
  correct: true
  explanation: |
    乙은 甲의 법정감독의무자(친권자)로서, 민법 제755조에 따른 감독자책임 외에도 자신의 감독의무 위반과 손해 사이에 상당인과관계가 있으면 민법 제750조의 일반불법행위책임을 진다(판례).
    (2025년 제28회 40번 2번 선지 - 정답)

- year: "민법OX25"
  no: "40-3"
  type: ox
  question: A회사 직원인 책임능력 있는 미성년자 甲이 퇴근 후 아버지 乙의 오토바이를 몰래 타고 신호위반으로 丙을 사망하게 한 경우, A는 甲과 연대하여 丙에게 사용자책임을 진다.
  reference: 민법 | 채권법 - 불법행위
  correct: false
  explanation: |
    민법 제756조의 사용자책임은 피용자가 그 사무집행에 관하여 제3자에게 손해를 가한 경우에 인정된다. 甲의 사고는 퇴근 후 개인 용무 중 발생한 것으로 사무집행과 관련이 없으므로 A는 사용자책임을 지지 않는다.
    (2025년 제28회 40번 3번 선지 - 오답)

- year: "민법OX25"
  no: "40-4"
  type: ox
  question: A회사 직원인 책임능력 있는 미성년자 甲이 퇴근 후 아버지 乙의 오토바이를 몰래 타고 신호위반으로 丙을 사망하게 한 경우, 丙의 배우자는 재산상의 손해가 없어도 甲에 대하여 위자료를 청구할 수 있다.
  reference: 민법 | 채권법 - 불법행위
  correct: true
  explanation: |
    민법 제752조에 따라 타인의 생명을 침해한 자에 대하여 피해자의 직계존속, 직계비속 및 배우자는 재산상 손해 없이도 위자료를 청구할 수 있다.
    (2025년 제28회 40번 4번 선지 - 정답)

- year: "민법OX25"
  no: "40-5"
  type: ox
  question: A회사 직원인 책임능력 있는 미성년자 甲이 퇴근 후 아버지 乙의 오토바이를 몰래 타고 신호위반으로 丙을 사망하게 한 경우, 위 사고와 관련하여 丙에게 과실이 있다면 특별한 사정이 없는 한 과실상계에 관한 민법의 규정이 적용된다.
  reference: 민법 | 채권법 - 불법행위
  correct: true
  explanation: |
    불법행위로 인한 손해배상에서 피해자에게 과실이 있으면 민법 제763조(제396조 준용)에 따라 과실상계를 할 수 있다.
    (2025년 제28회 40번 5번 선지 - 정답)
`,C3=`- year: "2026"
  no: "1"
  type: choice
  question: |
    재무보고를 위한 개념체계에 관한 설명으로 옳지 않은 것은?
  reference: 회계원리 | K-IFRS 개념체계 측정기준
  explanation: |
    ⑤ 사용가치와 이행가치는 시장참여자의 가정이 아니라 기업 특유의 가정을 반영한다. 시장참여자의 가정을 반영하는 것은 공정가치다.
    ①~④는 개념체계의 내용과 같다.
  options:
    - text: 일반목적재무보고서는 주요 이용자의 공통된 정보수요에 초점을 맞추고는 있지만, 특정 일부 집단에게 가장 유용한 추가 정보를 포함할 수 있다.
    - text: 발생주의 회계는 현금주의 회계보다 기업의 과거 및 미래 성과를 평가하는 데 더 나은 정보를 제공한다.
    - text: 특정 회계정보를 통하여 얻을 수 있는 효익은 그 정보를 제공하고 사용하는 데 발생하는 원가를 정당화할 수 있어야 한다.
    - text: 인식은 재무제표 요소 중 하나의 정의를 충족하는 항목을 재무보고서에 포함하기 위하여 포착하는 과정이다.
    - text: 자산의 사용가치와 부채의 이행가치는 기업 특유의 가정보다는 시장참여자의 가정을 반영한다.
      correct: true

- year: "2026"
  no: "2"
  type: choice
  question: |
    (주)한국은 20×1년 10월 1일 화재보험에 가입하고, 향후 1년간 보험료 ₩1,200을 현금으로 지급하면서 전액 비용으로 회계처리하였다. 기말수정분개를 하지 않을 경우, (주)한국의 20×1년 재무제표에 미치는 영향은? (단, 보험료는 월할 계산한다.)
  reference: 회계원리 | 회계처리 계정과목
  explanation: |
    20×1년에 지난 기간은 10~12월, 3개월이다.
    20×1년 비용: ₩1,200 × 3/12 = ₩300
    기말 선급보험료(자산): ₩1,200 - ₩300 = ₩900
    전액을 비용으로 처리했으므로 자산은 ₩900 과소계상, 비용은 ₩900 과대계상된다. 당기순이익은 ₩900 과소계상이다.
  options:
    - text: 기말자산 ₩900 과소계상
      correct: true
    - text: 기말자산 ₩300 과소계상
    - text: 기말자산 ₩1,200 과대계상
    - text: 당기순이익 ₩300 과대계상
    - text: 당기순이익 ₩900 과대계상

- year: "2026"
  no: "3"
  type: choice
  question: |
    (주)한국의 20×1년 초 자본금은 ₩200,000이고 이익잉여금은 ₩100,000이다. 20×1년 중 발생한 거래는 다음과 같다. 20×1년 말 재무상태표상 자본 총계는?

    ○ 유상증자를 통하여 ₩100,000의 출자를 받았다.
    ○ 주거래은행으로부터 ₩30,000을 차입하였다.
    ○ 현금배당 ₩10,000을 결의하고 지급하였다.
    ○ 원가 ₩15,000의 재고자산을 ₩17,000에 판매하고 대금은 나중에 받기로 하였다.
    ○ 토지를 ₩50,000의 현금을 지급하고 취득하였다.
  reference: 회계원리 | 재무상태표
  explanation: |
    기초자본: ₩200,000 + ₩100,000 = ₩300,000
    유상증자 +₩100,000, 현금배당 -₩10,000, 상품매매이익 +₩2,000(₩17,000 - ₩15,000)
    차입과 토지의 현금 취득은 자본을 바꾸지 않는다.
    기말자본: ₩300,000 + ₩100,000 - ₩10,000 + ₩2,000 = ₩392,000
  options:
    - text: ₩342,000
    - text: ₩392,000
      correct: true
    - text: ₩402,000
    - text: ₩422,000
    - text: ₩430,000

- year: "2026"
  no: "4"
  type: choice
  question: |
    다음 중 회계상 거래에 해당하는 것을 모두 고른 것은?

    ㄱ. 연봉 ₩50,000,000의 신입 사원 채용계약을 체결하였다.
    ㄴ. 원가 ₩100,000의 상품을 ₩130,000에 신용판매하였다.
    ㄷ. 연구소 신축계약을 체결하였다.
    ㄹ. 화재가 발생하여 보관 중이던 재고자산이 모두 소실되었다.
    ㅁ. 거래은행으로부터 ₩3,000,000을 차입하였다.
  reference: 회계원리 | 회계처리 계정과목
  explanation: |
    회계상 거래는 자산·부채·자본의 변동을 일으키고 금액을 신뢰성 있게 측정할 수 있어야 한다.
    ㄴ(신용판매), ㄹ(화재 소실), ㅁ(차입)은 거래에 해당한다.
    ㄱ, ㄷ은 계약만 체결한 것이어서 아직 자산·부채의 변동이 없다.
  options:
    - text: ㄱ, ㄴ, ㄷ
    - text: ㄱ, ㄴ, ㅁ
    - text: ㄴ, ㄷ, ㄹ
    - text: ㄴ, ㄹ, ㅁ
      correct: true
    - text: ㄷ, ㄹ, ㅁ

- year: "2026"
  no: "5"
  type: choice
  question: |
    유용한 재무정보의 질적 특성에 관한 설명으로 옳지 않은 것은?
  reference: 회계원리 | K-IFRS 개념체계 질적특성
  explanation: |
    ⑤ 검증가능성은 합리적이고 독립적인 서로 다른 관찰자가 어떤 서술이 표현충실성을 갖는다는 데 합의에 이를 수 있다는 뜻이다. 반드시 완전히 의견이 일치해야 하는 것은 아니다.
  options:
    - text: 재무정보의 예측가치, 확인가치는 근본적 질적 특성을 구성한다.
    - text: 재무정보는 다른 기업에 대한 유사한 정보 및 해당 기업에 대한 다른 기간의 유사한 정보와 비교될 수 있다면 더욱 유용하다.
    - text: 재무보고서는 사업활동과 경제활동에 대해 합리적인 지식이 있고, 정보를 검토하고 분석하는 이용자들을 위해 작성된다.
    - text: 법적 형식과 경제적 실질이 다른 경우 실질에 따르는 실질 우선의 원칙을 적용하면 재무정보의 표현충실성을 달성할 수 있다.
    - text: 합리적이고 독립적인 서로 다른 관찰자의 의견이 완전히 일치되지 않는 정보는 합의에 이를 수 있는 경우라도 검증가능성은 없다.
      correct: true

- year: "2026"
  no: "6"
  type: choice
  question: |
    감사의견에 관한 설명으로 옳은 것은?
  reference: 회계원리 | 회계감사
  explanation: |
    ① 왜곡표시가 중요하면서 동시에 전반적이면 부적정의견을 표명한다.
    ② 적정의견은 합리적 확신이지 부정·오류가 전혀 없다는 보장이 아니다.
    ③ 독립성이 훼손되면 한정의견을 낼 문제가 아니라 감사 자체를 수행할 수 없다.
    ④ 적정의견이 아니면 변형의견의 근거를 감사보고서에 포함해야 한다.
    ⑤ 감사증거를 얻지 못한 경우 그 영향이 중요하면 한정의견, 중요하고 전반적이면 의견거절이다.
  options:
    - text: 부적정의견은 재무제표에 포함되어 있는 왜곡표시가 중요하며 동시에 전반적임을 의미한다.
      correct: true
    - text: 적정의견이 표시된 재무제표는 회사의 재무제표에 부정이나 오류가 없음을 보장한다.
    - text: 감사인의 독립성에 문제가 있지만 그 정도가 미미할 경우 한정의견을 표명할 수 있다.
    - text: 적정의견이 아닌 감사의견을 표명하는 경우 그 사유가 중요하지 않으면 변형된 감사의견의 근거를 감사보고서에 포함하지 않을 수 있다.
    - text: 충분하고 적합한 감사증거를 입수할 수 없으면 한정의견을 표명해야 한다.

- year: "2026"
  no: "7"
  type: choice
  question: |
    (주)한국의 20×1년 회계자료가 다음과 같을 때, 기말재고자산은?

    ○ 기초재고자산 ₩4,000
    ○ 총매출액 ₩39,000
    ○ 총매입액 ₩30,000
    ○ 매출환입 ₩1,000
    ○ 매입에누리 ₩1,500
    ○ 매출할인 ₩2,000
    ○ 매입할인 ₩1,000
    ○ 매출총이익률 20%
  reference: 회계원리 | K-IFRS 1002 재고자산
  explanation: |
    순매출액: ₩39,000 - ₩1,000 - ₩2,000 = ₩36,000
    매출원가: ₩36,000 × (1 - 20%) = ₩28,800
    순매입액: ₩30,000 - ₩1,500 - ₩1,000 = ₩27,500
    기말재고: ₩4,000 + ₩27,500 - ₩28,800 = ₩2,700
  options:
    - text: ₩1,500
    - text: ₩2,100
    - text: ₩2,700
      correct: true
    - text: ₩2,800
    - text: ₩3,400

- year: "2026"
  no: "8"
  type: choice
  question: |
    다음 중 당기손익에 해당하는 것을 모두 고른 것은?

    ㄱ. 최초 인식된 재평가잉여금
    ㄴ. 무형자산의 상각비
    ㄷ. 확정급여제도의 재측정요소
    ㄹ. 원가모형을 적용하는 유형자산의 손상차손환입
  reference: 회계원리 | K-IFRS 1001 재무제표 표시
  explanation: |
    ㄴ 무형자산상각비와 ㄹ 원가모형 유형자산의 손상차손환입은 당기손익이다.
    ㄱ 최초 인식된 재평가잉여금과 ㄷ 확정급여제도의 재측정요소는 기타포괄손익이다.
  options:
    - text: ㄱ, ㄷ
    - text: ㄱ, ㄹ
    - text: ㄴ, ㄷ
    - text: ㄴ, ㄹ
      correct: true
    - text: ㄷ, ㄹ

- year: "2026"
  no: "9"
  type: choice
  question: |
    다음 자료를 이용하여 계산한 총포괄이익과 당기순이익은?

    ○ 기초자산 ₩6,000
    ○ 기초부채 ₩3,500
    ○ 유상증자 ₩600
    ○ 기말자산 ₩7,000
    ○ 기말부채 ₩3,200
    ○ 기타포괄이익 ₩70
  reference: 회계원리 | K-IFRS 1001 재무제표 구성
  explanation: |
    기초자본: ₩6,000 - ₩3,500 = ₩2,500
    기말자본: ₩7,000 - ₩3,200 = ₩3,800
    총포괄이익: ₩3,800 - ₩2,500 - ₩600(유상증자) = ₩700
    당기순이익: ₩700 - ₩70(기타포괄이익) = ₩630
  options:
    - text: 총포괄이익 ₩600, 당기순이익 ₩700
    - text: 총포괄이익 ₩700, 당기순이익 ₩630
      correct: true
    - text: 총포괄이익 ₩700, 당기순이익 ₩700
    - text: 총포괄이익 ₩770, 당기순이익 ₩630
    - text: 총포괄이익 ₩770, 당기순이익 ₩700

- year: "2026"
  no: "10"
  type: choice
  question: |
    (주)한국은 20×1년 초 사업을 개시하여 도소매업을 영위하고 있다. (주)한국은 재고자산감모손실 중 20%는 비정상감모손실(기타비용)로 처리하며, 정상감모손실과 평가손실은 매출원가에 포함한다. (주)한국의 20×1년 재고자산 자료가 다음과 같을 때, 20×1년도 매출원가는?

    ○ 당기매입액: ₩10,000
    ○ 기말장부수량: 15개(단위당 원가 ₩100)
    ○ 기말실제수량: 10개(단위당 순실현가능가치 ₩90)
  reference: 회계원리 | K-IFRS 1002 재고자산
  explanation: |
    기말재고(평가 후): 10개 × ₩90 = ₩900
    감모손실: (15개 - 10개) × ₩100 = ₩500, 이 중 비정상감모 20% = ₩100(기타비용)
    매출원가: ₩10,000 - ₩900 - ₩100 = ₩9,000
    정상감모손실 ₩400과 평가손실 10개 × ₩10 = ₩100은 매출원가에 포함되어 있다.
  options:
    - text: ₩8,500
    - text: ₩8,900
    - text: ₩9,000
      correct: true
    - text: ₩9,100
    - text: ₩10,000

- year: "2026"
  no: "11"
  type: choice
  question: |
    (주)한국의 20×1년 재고자산 관련 자료는 다음과 같다. (주)한국이 장부기록방법으로는 계속기록법, 단위원가결정 방법으로는 가중평균법을 적용할 때, 20×1년도 매출원가는? (단, 재고자산감모손실과 재고자산평가손실은 없다.)

    | 일자 | 적요 | 수량(단위) | 단위당 원가 | 단위당 판매가격 |
    |---|---|---|---|---|
    | 1월 1일 | 기초재고 | 400 | ₩80 |  |
    | 6월 1일 | 매출 | 200 |  | ₩110 |
    | 8월 1일 | 매입 | 300 | ₩100 |  |
    | 12월 1일 | 매출 | 300 |  | ₩120 |
  reference: 회계원리 | K-IFRS 1002 재고자산 원가배분
  explanation: |
    계속기록법에서 가중평균법을 적용하면 이동평균법이다.
    6월 1일 매출원가: 200단위 × ₩80 = ₩16,000
    8월 1일 평균단가: (200단위 × ₩80 + 300단위 × ₩100) ÷ 500단위 = ₩92
    12월 1일 매출원가: 300단위 × ₩92 = ₩27,600
    합계: ₩16,000 + ₩27,600 = ₩43,600
  options:
    - text: ₩42,000
    - text: ₩43,600
      correct: true
    - text: ₩44,200
    - text: ₩45,000
    - text: ₩46,000

- year: "2026"
  no: "12"
  type: choice
  question: |
    제조업을 영위하는 (주)한국의 20×1년 말 재고자산 관련 실사 자료가 다음과 같을 때, 20×1년 재무상태표에 보고할 기말재고자산은? (단, 제시된 금액은 모두 원가이며, 재고자산감모손실과 재고자산평가손실은 없다.)

    ○ 판매를 위하여 창고에 보관 중인 제품: ₩600 (저당권이 아직 실행되지 않은 주거래은행의 차입금에 대한 담보제공 제품 ₩30이 포함됨)
    ○ 생산과정 중에 있는 재공품: ₩150
    ○ 생산에 사용하기 위하여 창고에 보관 중인 원재료: ₩80
    ○ FOB선적지인도조건으로 판매하여 현재 운송 중인 제품: ₩90
    ○ 위탁판매계약을 하고 수탁자에게 보낸 제품 중 기말 현재 판매되지 않은 제품: ₩40
  reference: 회계원리 | K-IFRS 1002 재고자산 범위
  explanation: |
    제품 ₩600(담보로 제공한 ₩30도 저당권이 실행되기 전에는 회사의 재고) + 재공품 ₩150 + 원재료 ₩80 + 미판매 위탁품 ₩40 = ₩870
    FOB 선적지인도조건으로 판매한 운송 중 제품 ₩90은 선적할 때 소유권이 이전되므로 제외한다.
  options:
    - text: ₩790
    - text: ₩840
    - text: ₩870
      correct: true
    - text: ₩900
    - text: ₩960

- year: "2026"
  no: "13"
  type: choice
  question: |
    재고자산의 측정에 관한 설명으로 옳지 않은 것은?
  reference: 회계원리 | K-IFRS 1002 재고자산 원가배분
  explanation: |
    ① 상호 교환될 수 없는 항목과 특정 프로젝트별로 생산·분리되는 재화 또는 용역의 원가는 개별법으로 결정한다. 선입선출법과 가중평균법은 그 밖의 재고자산에 적용한다.
  options:
    - text: 통상적으로 상호 교환될 수 없는 재고자산항목의 원가와 특정 프로젝트별로 생산되고 분리되는 재화 또는 용역의 원가는 선입선출법이나 가중평균법을 사용하여 결정한다.
      correct: true
    - text: 재고자산의 취득원가는 매입원가, 전환원가 및 재고자산을 현재의 장소에 현재의 상태로 이르게 하는 데 발생한 기타 원가 모두를 포함한다.
    - text: 재고자산은 취득원가와 순실현가능가치 중 낮은 금액으로 측정한다.
    - text: 소매재고법에서 재고자산의 원가는 재고자산의 판매가격을 적절한 총이익률을 반영하여 환원하는 방법으로 결정한다.
    - text: 후속 생산단계에 투입하기 전에 보관이 필요한 경우 이외의 보관원가와 판매원가는 재고자산의 취득원가에 포함할 수 없으며, 발생기간의 비용으로 인식한다.

- year: "2026"
  no: "14"
  type: choice
  question: |
    (주)한국은 20×1년 7월 1일에 상환의무가 없는 정부보조금 ₩500을 수령하여 기계장치(원가모형, 내용연수 5년, 잔존가치 ₩0, 정액법 월할 상각)를 ₩2,000에 취득하였다. (주)한국이 정부보조금을 자산의 장부금액에서 차감하는 방법으로 회계처리 할 때, 20×3년 말 재무상태표에 표시될 기계장치의 장부금액은?
  reference: 회계원리 | K-IFRS 1016 유형자산
  explanation: |
    정부보조금을 차감한 취득금액: ₩2,000 - ₩500 = ₩1,500
    연간 감가상각비: ₩1,500 ÷ 5년 = ₩300
    20×1년 7월 1일부터 20×3년 말까지 2.5년의 누적상각: ₩300 × 2.5 = ₩750
    장부금액: ₩1,500 - ₩750 = ₩750
  options:
    - text: ₩250
    - text: ₩500
    - text: ₩750
      correct: true
    - text: ₩1,000
    - text: ₩1,050

- year: "2026"
  no: "15"
  type: choice
  question: |
    (주)한국은 20×1년 초 토지(유형자산)를 ₩1,000에 취득하여 재평가모형을 적용하고 있다. 동 토지의 공정가치는 다음과 같다.

    | 구분 | 20×1년 말 | 20×2년 말 | 20×3년 말 |
    |---|---|---|---|
    | 공정가치 | ₩1,100 | ₩900 | ₩1,200 |

    (주)한국이 매년 말 재평가모형을 적용할 경우, 20×3년도 당기순이익에 미치는 영향은?
  reference: 회계원리 | K-IFRS 1016 유형자산
  explanation: |
    20×1년 말: +₩100 → 재평가잉여금(기타포괄이익)
    20×2년 말: -₩200 → 재평가잉여금 ₩100을 먼저 없애고 나머지 ₩100은 당기손실
    20×3년 말: +₩300 → 전에 당기손실로 인식한 ₩100까지 당기이익, 나머지 ₩200은 재평가잉여금
    따라서 20×3년 당기순이익은 ₩100 증가한다.
  options:
    - text: ₩300 감소
    - text: ₩100 감소
    - text: 영향 없음
    - text: ₩100 증가
      correct: true
    - text: ₩300 증가

- year: "2026"
  no: "16"
  type: choice
  question: |
    (주)한국은 20×1년 초 토지와 토지상에 정착되어 있는 건물을 일괄하여 ₩90,000에 취득하였다. 취득일 현재 토지와 건물의 상대적 공정가치는 2 : 1 이다. (주)한국이 일괄취득 후 건물을 계속 사용하는 경우 건물의 취득원가(A)와 (주)한국이 철거비 ₩10,000을 투입하여 건물을 즉시 철거하는 경우 토지의 취득원가(B)는?
  reference: 회계원리 | K-IFRS 1016 유형자산 취득원가
  explanation: |
    (A) 건물을 계속 사용하면 공정가치 비율로 나눈다. ₩90,000 × 1/3 = ₩30,000
    (B) 건물을 즉시 철거하면 일괄취득가격과 철거비 전액이 토지원가다. ₩90,000 + ₩10,000 = ₩100,000
  options:
    - text: (A) ₩30,000, (B) ₩80,000
    - text: (A) ₩30,000, (B) ₩100,000
      correct: true
    - text: (A) ₩60,000, (B) ₩40,000
    - text: (A) ₩60,000, (B) ₩100,000
    - text: (A) ₩80,000, (B) ₩80,000

- year: "2026"
  no: "17"
  type: choice
  question: |
    유형자산의 회계처리에 관한 설명으로 옳지 않은 것은?
  reference: 회계원리 | K-IFRS 1016 유형자산
  explanation: |
    ⑤ 손상된 유형자산에 대해 제3자에게서 받는 보상금은 실제로 수취한 시점이 아니라 수취할 권리가 발생하는 시점에 당기손익으로 반영한다.
  options:
    - text: 유형자산의 잔존가치와 내용연수는 적어도 매 회계연도말에 재검토한다.
    - text: 유형자산의 제거로 인하여 발생하는 손익은 순매각금액과 장부금액의 차이로 결정한다.
    - text: 유형자산을 다른 비화폐성자산과 교환하여 취득하는 경우, 교환거래에 상업적 실질이 결여되었다면 취득한 유형자산의 원가를 제공한 자산의 장부금액으로 측정한다.
    - text: 생산용식물은 유형자산으로 회계처리하지만, 생산용식물에서 자라는 생산물은 생물자산으로 회계처리한다.
    - text: 손상된 유형자산에 대해 제3자로부터 보상금을 받는 경우, 이 보상금은 수취한 시점에 당기손익으로 반영한다.
      correct: true

- year: "2026"
  no: "18"
  type: choice
  question: |
    (주)한국은 20×1년 초 영업에 사용할 목적의 차량운반구와 임대수익 목적의 건물을 각각 취득하였다. 차량운반구에 대해서는 재평가모형을, 건물에 대해서는 공정가치모형을 적용하고 있다. 차량운반구의 취득원가는 ₩200,000, 건물의 취득원가는 ₩100,000이다. 감가상각을 적용할 경우 두 자산 모두 내용연수 5년, 잔존가치 ₩0, 정액법을 사용한다. 20×1년 말 차량운반구의 공정가치는 ₩170,000, 건물의 공정가치는 ₩120,000이다. 차량운반구 및 건물과 관련된 회계처리가 (주)한국의 20×1년도 당기순이익에 미치는 영향은?
  reference: 회계원리 | K-IFRS 1040 투자부동산
  explanation: |
    차량운반구(재평가모형): 감가상각비 ₩200,000 ÷ 5년 = ₩40,000(당기비용). 장부금액 ₩160,000이 공정가치 ₩170,000이 되면서 생긴 ₩10,000은 기타포괄이익이다.
    건물(투자부동산 공정가치모형): 감가상각하지 않고 평가이익 ₩20,000을 당기손익에 반영한다.
    당기순이익 영향: -₩40,000 + ₩20,000 = ₩20,000 감소
  options:
    - text: ₩40,000 증가
    - text: ₩50,000 증가
    - text: ₩20,000 감소
      correct: true
    - text: ₩40,000 감소
    - text: ₩60,000 감소

- year: "2026"
  no: "19"
  type: choice
  question: |
    다음 중 금융자산에 해당하는 것을 모두 고른 것은?

    ㄱ. 다른 기업의 지분상품
    ㄴ. 매출채권
    ㄷ. 당기법인세자산
    ㄹ. 선급비용
  reference: 회계원리 | K-IFRS 1032 금융상품
  explanation: |
    ㄱ 다른 기업의 지분상품과 ㄴ 매출채권은 금융자산이다.
    ㄷ 당기법인세자산은 계약이 아니라 법률에 따라 생긴 것이고, ㄹ 선급비용은 현금이 아닌 재화나 용역을 받을 권리이므로 금융자산이 아니다.
  options:
    - text: ㄱ, ㄴ
      correct: true
    - text: ㄱ, ㄷ
    - text: ㄴ, ㄷ
    - text: ㄴ, ㄹ
    - text: ㄷ, ㄹ

- year: "2026"
  no: "20"
  type: choice
  question: |
    (주)한국은 20×1년 초 액면금액 ₩1,000인 상품권 10매를 1매당 현금 ₩800에 최초 발행하였다. 고객은 액면금액의 60% 이상을 사용하면 잔액을 현금으로 반환받을 수 있다. (주)한국은 20×1년 말까지 회수된 상품권 8매에 대해 상품인도와 함께 ₩600을 현금으로 반환하였다. (주)한국이 동 상품권과 관련하여 20×1년도에 인식할 수익은?
  reference: 회계원리 | K-IFRS 1115 수익인식
  explanation: |
    상품권은 발행할 때가 아니라 회수하고 상품을 인도할 때 수익을 인식한다.
    회수된 상품권의 발행금액: 8매 × ₩800 = ₩6,400
    수익: ₩6,400 - 현금 반환액 ₩600 = ₩5,800
  options:
    - text: ₩5,800
      correct: true
    - text: ₩6,400
    - text: ₩7,000
    - text: ₩8,000
    - text: ₩10,000

- year: "2026"
  no: "21"
  type: choice
  question: |
    (주)한국은 20×1년 1월 1일 (주)대한이 발행한 사채(액면금액 ₩10,000, 표시이자율 연 12%, 매년 말 이자지급, 만기 3년)를 공정가치로 취득하고 상각후원가 측정 금융자산으로 분류하였다. 취득당시 유효이자율은 연 10%이다. 동 금융자산과 관련하여 (주)한국이 20×2년도에 인식할 이자수익과 20×3년 1월 1일 금융자산 장부금액은? (단, 사채발행일과 취득일은 동일하며, 단수차이가 발생할 경우 가장 근사치를 선택한다.)

    | 기간 | 단일금액 ₩1의 현재가치 | | 정상연금 ₩1의 현재가치 | |
    |---|---|---|---|---|
    | | 10% | 12% | 10% | 12% |
    | 3 | 0.7513 | 0.7118 | 2.4869 | 2.4018 |
  reference: 회계원리 | K-IFRS 1109 금융자산
  explanation: |
    취득원가: ₩10,000 × 0.7513 + ₩1,200 × 2.4869 = ₩10,497
    20×1년 말: ₩10,497 × 1.1 - ₩1,200 = ₩10,347
    20×2년 이자수익: ₩10,347 × 10% = ₩1,035
    20×2년 말(20×3년 1월 1일): ₩10,347 + ₩1,035 - ₩1,200 = ₩10,182
  options:
    - text: 이자수익 ₩952, 장부금액 ₩10,347
    - text: 이자수익 ₩1,035, 장부금액 ₩10,182
      correct: true
    - text: 이자수익 ₩1,050, 장부금액 ₩10,347
    - text: 이자수익 ₩1,142, 장부금액 ₩10,182
    - text: 이자수익 ₩1,159, 장부금액 ₩10,347

- year: "2026"
  no: "22"
  type: choice
  question: |
    (주)한국은 20×1년 중 주식A(매수금액 ₩1,000, 수수료 ₩100 별도지급)와 주식B(매수금액 ₩1,000, 수수료 ₩100 별도지급)를 취득하고, 주식A는 당기손익-공정가치 측정 금융자산으로 분류하고 주식B는 기타포괄손익-공정가치 측정 금융자산으로 분류하였다. (주)한국은 20×1년 중 주식A를 전부 매도(수수료 ₩100 차감한 현금 ₩900 수취)하였으며, 주식B와 관련하여 ₩100의 현금배당금을 수취하였다. 20×1년 말 현재 (주)한국은 주식B를 보유하고 있으며, 공정가치는 ₩1,000이다. (주)한국의 20×1년도 주식A 및 주식B와 관련된 회계처리가 당기순이익에 미치는 영향은?
  reference: 회계원리 | K-IFRS 1109 금융자산
  explanation: |
    주식A(당기손익-공정가치): 취득수수료 ₩100은 당기비용, 처분손실은 ₩1,000 - ₩900 = ₩100 → ₩200 감소
    주식B(기타포괄손익-공정가치): 취득수수료는 취득원가에 넣고 평가손익은 기타포괄손익이다. 배당금수익 ₩100만 당기손익 → ₩100 증가
    합계: ₩100 감소
  options:
    - text: ₩200 감소
    - text: ₩100 감소
      correct: true
    - text: 영향 없음
    - text: ₩100 증가
    - text: ₩200 증가

- year: "2026"
  no: "23"
  type: choice
  question: |
    (주)한국의 20×1년 중 발생한 거래 및 20×1년 말 손상차손 추정과 관련된 자료는 다음과 같다. (주)한국의 20×1년도 포괄손익계산서상 매출채권에 대한 손상차손이 ₩15,000일 때, 20×1년 초 매출채권에 대한 손실충당금은?

    ○ 6월 1일: 당기 외상매출한 매출채권 ₩8,500이 회수불능으로 확정되어 제거되었다.
    ○ 7월 1일: 전기에 손실충당금으로 손상처리한 매출채권 ₩1,000이 회수되었다.
    ○ 12월 31일: 기말 매출채권 전체에 대한 기대신용손실액은 ₩10,000이다.
  reference: 회계원리 | K-IFRS 1109 금융자산 손상
  explanation: |
    기초 손실충당금을 x라 하면
    x - ₩8,500(회수불능 확정) + ₩1,000(상각채권 회수) + ₩15,000(손상차손) = ₩10,000
    x = ₩2,500
  options:
    - text: ₩1,000
    - text: ₩1,500
    - text: ₩2,000
    - text: ₩2,500
      correct: true
    - text: ₩3,000

- year: "2026"
  no: "24"
  type: choice
  question: |
    (주)한국은 20×1년 1월 1일 사채(액면금액 ₩1,000,000, 표시이자율 연 10%, 매년 말 이자지급, 만기 3년)를 발행하였다. 사채의 발행 당시 유효이자율이 연 12%인 경우, (주)한국이 동 사채를 만기까지 보유 시 보유기간 동안 인식할 이자비용 총액은? (단, 단수차이가 발생할 경우 가장 근사치를 선택한다.)

    | 기간 | 단일금액 ₩1의 현재가치 | | 정상연금 ₩1의 현재가치 | |
    |---|---|---|---|---|
    | | 10% | 12% | 10% | 12% |
    | 3 | 0.7513 | 0.7118 | 2.4869 | 2.4018 |
  reference: 회계원리 | K-IFRS 1032 사채
  explanation: |
    발행금액: ₩1,000,000 × 0.7118 + ₩100,000 × 2.4018 = ₩951,980
    할인발행차금: ₩1,000,000 - ₩951,980 = ₩48,020
    총이자비용: 표시이자 ₩100,000 × 3년 + 할인발행차금 ₩48,020 = ₩348,020
  options:
    - text: ₩251,980
    - text: ₩300,000
    - text: ₩311,980
    - text: ₩348,020
      correct: true
    - text: ₩360,000

- year: "2026"
  no: "25"
  type: choice
  question: |
    충당부채, 우발부채, 우발자산에 관한 설명으로 옳은 것은?
  reference: 회계원리 | K-IFRS 1037 충당부채
  explanation: |
    ⑤ 우발부채로 처리했더라도 유출가능성이 높아져 인식조건을 갖추면 그 변화가 생긴 기간에 충당부채로 인식한다.
    ① 화폐의 시간가치 영향이 중요하면 현재가치로 평가한다.
    ② 우발자산은 경제적 효익의 유입가능성이 높은 경우에 주석으로 공시한다.
    ③ 자원의 유출가능성이 높아야 충당부채로 인식한다.
    ④ 미래의 예상 영업손실은 충당부채의 정의를 충족하지 못한다.
  options:
    - text: 화폐의 시간가치 영향이 중요한 경우에도 충당부채는 의무를 이행하기 위하여 예상되는 지출액의 현재가치로 평가하지 아니한다.
    - text: 경제적 효익의 유입가능성이 높지 않은 우발자산은 그 특성과 추정금액을 주석으로 공시한다.
    - text: 재무상태표일 현재 존재하는 의무이면 그 의무이행을 위한 자원의 유출가능성이 높지 않은 경우에도 충당부채로 인식한다.
    - text: 미래에 발생할 것으로 예상되는 영업손실은 충당부채의 정의를 충족하므로 재무상태표에 충당부채로 인식한다.
    - text: 과거에 우발부채로 처리하였더라도 이후 충당부채의 인식조건을 충족한다면 그러한 가능성의 변화가 생긴 기간의 재무상태표에 충당부채로 인식한다.
      correct: true

- year: "2026"
  no: "26"
  type: choice
  question: |
    (주)한국의 유동비율이 150%라고 할 때, 다음 자료를 이용하여 계산한 당좌비율과 부채비율은? (단, 부채비율은 총부채와 자기자본을 이용하여 구하며, 유동자산은 당좌자산과 재고자산만으로 구성되어 있다.)

    ○ 재고자산 ₩25,000
    ○ 비유동자산 ₩175,000
    ○ 유동부채 ₩50,000
    ○ 자기자본 ₩100,000
  reference: 회계원리 | 재무비율분석
  explanation: |
    유동자산: ₩50,000 × 150% = ₩75,000
    당좌자산: ₩75,000 - ₩25,000 = ₩50,000 → 당좌비율 ₩50,000 ÷ ₩50,000 = 100%
    총자산: ₩75,000 + ₩175,000 = ₩250,000, 총부채: ₩250,000 - ₩100,000 = ₩150,000
    부채비율: ₩150,000 ÷ ₩100,000 = 150%
  options:
    - text: 당좌비율 50%, 부채비율 60%
    - text: 당좌비율 50%, 부채비율 150%
    - text: 당좌비율 75%, 부채비율 60%
    - text: 당좌비율 100%, 부채비율 100%
    - text: 당좌비율 100%, 부채비율 150%
      correct: true

- year: "2026"
  no: "27"
  type: choice
  question: |
    (주)한국은 회사 설립 시 보통주(액면금액 ₩5,000) 10주를 주당 ₩6,000에 현금발행하였다. 동 주식 발행 시 신주발행비 ₩3,000을 현금으로 지급한 경우 자본잉여금은?
  reference: 회계원리 | 재무상태표
  explanation: |
    자본잉여금(주식발행초과금): (₩6,000 - ₩5,000) × 10주 - 신주발행비 ₩3,000 = ₩7,000
    신주발행비는 비용이 아니라 발행금액에서 차감한다.
  options:
    - text: ₩7,000
      correct: true
    - text: ₩8,000
    - text: ₩9,000
    - text: ₩10,000
    - text: ₩13,000

- year: "2026"
  no: "28"
  type: choice
  question: |
    (주)한국은 20×1년 초부터 3년간 용역을 제공하기로 하고 총 계약금액 ₩20,000의 계약을 수주하였다. 용역제공과 관련된 자료는 다음과 같다.

    | 구분 | 20×1년 | 20×2년 | 20×3년 |
    |---|---|---|---|
    | 당기발생계약원가 | ₩5,250 | ₩7,350 | ₩5,400 |
    | 추가소요예정원가 | ₩12,250 | ₩5,400 | - |

    20×1년도와 20×2년도에 (주)한국이 인식할 용역계약이익은? (단, 진행률에 의해 계약수익을 인식하며, 진행률은 총추정계약원가 대비 누적발생계약원가로 산정한다.)
  reference: 회계원리 | K-IFRS 1115 수익인식
  explanation: |
    20×1년 진행률: ₩5,250 ÷ (₩5,250 + ₩12,250) = 30%
    20×1년 이익: (₩20,000 - ₩17,500) × 30% = ₩750
    20×2년 누적진행률: ₩12,600 ÷ (₩12,600 + ₩5,400) = 70%
    20×2년 이익: (₩20,000 - ₩18,000) × 70% - ₩750 = ₩650
  options:
    - text: 20×1년도 ₩600, 20×2년도 ₩600
    - text: 20×1년도 ₩650, 20×2년도 ₩600
    - text: 20×1년도 ₩650, 20×2년도 ₩650
    - text: 20×1년도 ₩750, 20×2년도 ₩650
      correct: true
    - text: 20×1년도 ₩750, 20×2년도 ₩700

- year: "2026"
  no: "29"
  type: choice
  question: |
    (주)한국은 20×1년 초 건물(취득원가 ₩1,000,000, 내용연수 5년, 잔존가치 ₩100,000, 정액법 상각)을 취득하여 원가모형을 적용하고 있다. 20×2년 초 (주)한국은 동 건물에 대한 대규모 수선으로 ₩480,000을 지출하여 잔여 내용연수가 4년 연장되었다고 추정하였다. (주)한국이 20×3년 초부터 감가상각방법을 연수합계법으로 변경하기로 한 경우, 20×3년도 감가상각비는? (단, 회계변경은 정당성이 있다.)
  reference: 회계원리 | K-IFRS 1016 유형자산
  explanation: |
    20×1년 말 장부금액: ₩1,000,000 - ₩900,000 ÷ 5 = ₩820,000
    20×2년 초 수선 후: ₩820,000 + ₩480,000 = ₩1,300,000, 잔여 내용연수 4년 + 4년 = 8년
    20×2년 감가상각비: (₩1,300,000 - ₩100,000) ÷ 8 = ₩150,000 → 기말 장부금액 ₩1,150,000
    20×3년(연수합계법, 잔여 7년): (₩1,150,000 - ₩100,000) × 7/28 = ₩262,500
  options:
    - text: ₩240,000
    - text: ₩262,500
      correct: true
    - text: ₩287,500
    - text: ₩300,000
    - text: ₩307,500

- year: "2026"
  no: "30"
  type: choice
  question: |
    자본의 차감 항목이 아닌 것은?
  reference: 회계원리 | 재무상태표
  explanation: |
    ⑤ 미교부주식배당금은 주식배당을 결의하고 아직 주식을 발행하지 않은 금액으로, 자본에 더하는 항목이다.
    주식할인발행차금, 감자차손, 자기주식, 자기주식처분손실은 모두 자본에서 차감한다.
  options:
    - text: 주식할인발행차금
    - text: 감자차손
    - text: 자기주식
    - text: 자기주식처분손실
    - text: 미교부주식배당금
      correct: true

- year: "2026"
  no: "31"
  type: choice
  question: |
    (주)한국의 20×1년도 포괄손익계산서상 이자수익은 ₩100,000이다. 20×1년 재무상태표상 기초미수이자 ₩10,000, 기말미수이자 ₩20,000, 기초선수이자 ₩8,000, 기말선수이자가 ₩6,000인 경우, (주)한국의 20×1년 이자수익에 따른 현금유입액은?
  reference: 회계원리 | K-IFRS 1007 현금흐름표
  explanation: |
    이자수익 ₩100,000 - 미수이자 증가 ₩10,000 - 선수이자 감소 ₩2,000 = ₩88,000
  options:
    - text: ₩88,000
      correct: true
    - text: ₩90,000
    - text: ₩92,000
    - text: ₩108,000
    - text: ₩112,000

- year: "2026"
  no: "32"
  type: choice
  question: |
    (주)한국의 20×1년 매출채권의 기초잔액은 ₩35,000이고 기말잔액은 ₩55,000이다. 매출채권회전율이 6회인 경우, (주)한국의 20×1년도 매출액은? (단, 매출채권회전율은 매출액과 평균매출채권을 이용하여 구하고, 매출채권의 손상차손은 없다.)
  reference: 회계원리 | 재무비율분석
  explanation: |
    평균매출채권: (₩35,000 + ₩55,000) ÷ 2 = ₩45,000
    매출액: ₩45,000 × 6회 = ₩270,000
  options:
    - text: ₩210,000
    - text: ₩250,000
    - text: ₩270,000
      correct: true
    - text: ₩300,000
    - text: ₩330,000

- year: "2026"
  no: "33"
  type: choice
  question: |
    (주)한국의 당기 생산활동 관련 자료가 다음과 같을 때, 당기 발생 직접재료원가는?

    ○ 직접노무원가 발생액: 전환원가의 40%
    ○ 당기총제조원가: ₩120,000
    ○ 제조간접원가 발생액: 당기총제조원가의 40%
    ○ 당기제품제조원가: ₩100,000
  reference: 회계원리 | 원가계산
  explanation: |
    제조간접원가: ₩120,000 × 40% = ₩48,000
    직접노무원가가 전환원가의 40%이므로 제조간접원가는 전환원가의 60%다. 전환원가: ₩48,000 ÷ 60% = ₩80,000
    직접재료원가: ₩120,000 - ₩80,000 = ₩40,000
  options:
    - text: ₩20,000
    - text: ₩24,000
    - text: ₩32,000
    - text: ₩40,000
      correct: true
    - text: ₩48,000

- year: "2026"
  no: "34"
  type: choice
  question: |
    당기에 영업을 시작한 (주)한국은 1,000단위의 제품을 생산하였으며, 제조 및 판매 관련 자료는 다음과 같다.

    ○ 단위당 판매가격 ₩1,200
    ○ 총고정제조간접원가 ₩50,000
    ○ 단위당 변동제조원가 ₩850
    ○ 총고정판매관리비 ₩20,000
    ○ 단위당 변동판매관리비 ₩100

    전부원가계산에 의한 영업이익이 변동원가계산에 의한 영업이익보다 ₩20,000이 더 많은 경우, (주)한국의 당기 매출액은? (단, 기말재공품은 없다.)
  reference: 회계원리 | 전부원가 vs 변동원가
  explanation: |
    단위당 고정제조간접원가: ₩50,000 ÷ 1,000단위 = ₩50
    이익 차이 ₩20,000은 기말재고에 남은 고정제조간접원가다. 기말재고: ₩20,000 ÷ ₩50 = 400단위
    판매량: 1,000 - 400 = 600단위, 매출액: 600단위 × ₩1,200 = ₩720,000
  options:
    - text: ₩240,000
    - text: ₩360,000
    - text: ₩480,000
    - text: ₩600,000
    - text: ₩720,000
      correct: true

- year: "2026"
  no: "35"
  type: choice
  question: |
    부문별 원가계산에서 보조부문 상호간에 용역을 수수하는 경우, 보조부문원가를 제조부문에 배분하는 방법에 관한 설명으로 옳지 않은 것은?
  reference: 회계원리 | 부문별 원가계산
  explanation: |
    ① 단계배분법은 보조부문의 배분순서를 어떻게 정하느냐에 따라 배분 결과가 달라진다. 배분순서와 관계없는 것은 직접배분법과 상호배분법이다.
  options:
    - text: 단계배분법은 보조부문 상호간의 용역수수관계를 일부만 고려하여 보조부문원가를 단계적으로 배분하는 방법으로, 보조부문원가의 배분순서에 관계없이 원가배분 후 결과가 동일하다.
      correct: true
    - text: 보조부문 상호간의 용역수수관계를 고려하는 정도에 따라 단계배분법, 상호배분법, 직접배분법 등으로 구분된다.
    - text: 직접배분법은 보조부문 상호간의 용역수수관계를 전혀 고려하지 않고 보조부문원가를 제조부문에만 배분하는 방법이다.
    - text: 상호배분법은 보조부문 상호간의 용역수수관계를 완전히 고려하여 보조부문원가를 배분하는 방법으로, 이론적으로 가장 타당하다.
    - text: 단계배분법에서 가장 먼저 배분되는 보조부문원가는 해당 보조부문이 타 부문에 제공한 용역비율에 따라 적절한 원가배분이 이루어진다.

- year: "2026"
  no: "36"
  type: choice
  question: |
    (주)한국은 당기에 영업을 시작하였으며 표준원가계산제도를 채택하고 있다. 당기 직접노무원가 관련 자료는 다음과 같다.

    ○ 표준직접노무시간: 단위당 2시간
    ○ 능률차이: ₩30,000(불리)
    ○ 직접노무원가 표준임률: 시간당 ₩100
    ○ 임률차이: ₩38,000(유리)

    당기 직접노무원가 실제 발생액이 ₩342,000일 경우, 실제 제품생산량은? (단, 기말재공품은 없다.)
  reference: 회계원리 | 표준원가계산 차이분석
  explanation: |
    실제시간 × 표준임률: ₩342,000 + ₩38,000(유리한 임률차이) = ₩380,000
    표준시간 × 표준임률: ₩380,000 - ₩30,000(불리한 능률차이) = ₩350,000
    표준시간: ₩350,000 ÷ ₩100 = 3,500시간
    실제 생산량: 3,500시간 ÷ 2시간 = 1,750단위
  options:
    - text: 1,520단위
    - text: 1,670단위
    - text: 1,750단위
      correct: true
    - text: 1,860단위
    - text: 2,050단위

- year: "2026"
  no: "37"
  type: choice
  question: |
    (주)한국은 가중평균법에 의한 종합원가계산제도를 채택하고 있다. 직접재료는 공정 초에 전량 투입되고 전환원가는 공정 전반에 걸쳐 균등하게 발생한다. 당기 직접재료원가와 전환원가에 대한 완성품환산량은 각각 10,000단위와 8,500단위이다. 완성품수량이 8,000단위일 경우, 기말재공품의 전환원가 완성도는?
  reference: 회계원리 | 종합원가계산
  explanation: |
    재료는 공정 초에 투입되므로 기말재공품 수량: 10,000 - 8,000 = 2,000단위
    기말재공품의 전환원가 환산량: 8,500 - 8,000 = 500단위
    완성도: 500 ÷ 2,000 = 25%
  options:
    - text: 10%
    - text: 15%
    - text: 25%
      correct: true
    - text: 30%
    - text: 40%

- year: "2026"
  no: "38"
  type: choice
  question: |
    (주)한국의 20×1년도 매출액과 고정비는 각각 ₩1,000,000과 ₩320,000이며 공헌이익률은 40%이다. 20×2년도의 고정비와 공헌이익률은 20×1년도와 동일하다. (주)한국의 20×2년도 매출액이 20×1년도에 비해 30% 증가할 경우, 20×2년도 영업이익은?
  reference: 회계원리 | CVP 분석
  explanation: |
    20×2년 매출액: ₩1,000,000 × 1.3 = ₩1,300,000
    공헌이익: ₩1,300,000 × 40% = ₩520,000
    영업이익: ₩520,000 - ₩320,000 = ₩200,000
  options:
    - text: ₩104,000
    - text: ₩112,000
    - text: ₩120,000
    - text: ₩150,000
    - text: ₩200,000
      correct: true

- year: "2026"
  no: "39"
  type: choice
  question: |
    (주)한국은 결합공정을 통하여 제품 A, B, C를 생산하며 분리점에서의 상대적 판매가치에 의해 결합원가를 배분한다. (주)한국은 모든 제품을 추가가공없이 판매하여 왔으나, 현재 각 제품에 대하여 추가가공 여부를 고려하고 있다. 당기 생산활동 관련 자료와 추가가공시 발생할 것으로 예상되는 추가가공원가 및 추가가공 후 판매가치는 다음과 같다.

    | 구분 | 결합원가 | 분리점에서 판매가치 | 추가가공원가 | 추가가공 후 판매가치 |
    |---|---|---|---|---|
    | 제품 A | ₩48,000 | ? | ₩7,000 | ₩64,000 |
    | 제품 B | ? | ₩30,000 | ₩3,000 | ₩36,000 |
    | 제품 C | ? | ? | ₩10,000 | ₩80,000 |
    | 합계 | ₩120,000 | ₩150,000 | ₩20,000 | ₩180,000 |

    (주)한국이 추가가공시 유리한 제품만을 추가가공하기로 결정할 경우, 달성가능한 최대 증분이익은? (단, 모든 공정에서 공손 및 감손은 발생하지 않으며, 재공품은 없다.)
  reference: 회계원리 | 추가가공 의사결정
  explanation: |
    결합원가 배분비율은 ₩120,000 ÷ ₩150,000 = 80%이므로 분리점 판매가치는 A ₩48,000 ÷ 80% = ₩60,000, B ₩30,000, C ₩150,000 - ₩90,000 = ₩60,000이다.
    증분이익(추가가공 후 판매가치 - 분리점 판매가치 - 추가가공원가)
    A: ₩64,000 - ₩60,000 - ₩7,000 = -₩3,000(가공하지 않음)
    B: ₩36,000 - ₩30,000 - ₩3,000 = ₩3,000
    C: ₩80,000 - ₩60,000 - ₩10,000 = ₩10,000
    최대 증분이익: ₩3,000 + ₩10,000 = ₩13,000
  options:
    - text: ₩3,000
    - text: ₩7,000
    - text: ₩10,000
    - text: ₩13,000
      correct: true
    - text: ₩30,000

- year: "2026"
  no: "40"
  type: choice
  question: |
    상품매매업을 영위하는 (주)한국은 상품매입원가의 25%를 이익으로 가산하여 판매가격을 책정하고 있다. 당기 분기별 매출액예산은 다음과 같다.

    | 구분 | 1분기 | 2분기 | 3분기 | 4분기 |
    |---|---|---|---|---|
    | 매출액예산 | ₩360,000 | ₩450,000 | ₩390,000 | ₩470,000 |

    (주)한국이 분기말 상품재고로 그 다음 분기 매출원가의 30%를 보유하는 정책을 실시할 경우, 2분기 상품구입예산은?
  reference: 회계원리 | 예산편성
  explanation: |
    매출원가 = 매출액 ÷ 1.25 → 2분기 ₩360,000, 3분기 ₩312,000
    기초재고: ₩360,000 × 30% = ₩108,000, 기말재고: ₩312,000 × 30% = ₩93,600
    2분기 구입예산: ₩360,000 + ₩93,600 - ₩108,000 = ₩345,600
  options:
    - text: ₩252,000
    - text: ₩312,000
    - text: ₩345,600
      correct: true
    - text: ₩374,400
    - text: ₩432,000

- year: "2026"
  no: "41"
  type: choice
  question: |
    지진력의 25 % 이상을 부담하는 연성모멘트골조가 전단벽이나 가새골조와 조합되어 있는 구조방식은?
  reference: 공동주택시설개론 | 구조형식
  explanation: |
    이중골조방식은 연성모멘트골조가 지진력의 25% 이상을 부담하면서 전단벽이나 가새골조와 조합되어 있는 구조방식이다.
    전단벽-골조상호작용방식은 전단벽과 골조가 강성에 따라 횡력을 나누어 저항하는 방식이다.
  options:
    - text: 중간모멘트골조방식
    - text: 이중골조방식
      correct: true
    - text: 중심가새골조방식
    - text: 전단벽-골조상호작용방식
    - text: 특수모멘트골조방식

- year: "2026"
  no: "42"
  type: choice
  question: |
    건축물의 하중에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 구조역학
  explanation: |
    ⑤ 밑면전단력은 지진응답계수 × 유효건물중량이므로 지진응답계수가 클수록 밑면전단력도 커진다.
  options:
    - text: 고정하중은 구조물의 존치기간 중 지속적으로 작용하는 연직하중이다.
    - text: 활하중은 점유·사용에 의하여 발생할 것으로 예상되는 최대의 하중이어야 한다.
    - text: 설하중은 쌓인 눈의 중량에 의하여 건축구조물에 작용하는 하중이다.
    - text: 활하중 저감계수는 영향면적에 따른 저감효과를 고려하기 위해 활하중에 곱하는 계수이다.
    - text: 지진응답계수가 클수록 밑면전단력은 감소한다.
      correct: true

- year: "2026"
  no: "43"
  type: choice
  question: |
    기초에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 기초
  explanation: |
    ③ 겨울에 땅이 얼어 부풀어 오르는 피해(동상)를 막기 위해 기초판은 그 지역의 동결선 아래에 설치한다.
  options:
    - text: 기초는 기초판과 지정을 합하여 말한다.
    - text: 동일 지반인 경우 부동침하를 방지하기 위하여 이질지정은 피한다.
    - text: 기초판은 지역에 상관없이 동결선 위에 설치한다.
      correct: true
    - text: 하나의 기초판에 두개의 기둥을 설치한 것은 복합기초이다.
    - text: 말뚝은 기능상 마찰말뚝, 지지말뚝, 다짐말뚝 등으로 구분된다.

- year: "2026"
  no: "44"
  type: choice
  question: |
    지반개량공법에 해당하지 않는 것은?
  reference: 공동주택시설개론 | 지반
  explanation: |
    ⑤ 아일랜드 공법은 가운데 부분을 먼저 파서 기초와 구조물을 만든 뒤 주변부를 파는 터파기 공법이다.
    바이브로 플로테이션과 모래다짐 말뚝은 다짐, 약액주입은 고결, 샌드 드레인은 탈수에 의한 지반개량공법이다.
  options:
    - text: 바이브로 플로테이션 공법
    - text: 모래다짐 말뚝 공법
    - text: 약액주입 공법
    - text: 샌드 드레인 공법
    - text: 아일랜드 공법
      correct: true

- year: "2026"
  no: "45"
  type: choice
  question: |
    철근콘크리트구조에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 철근콘크리트
  explanation: |
    ⑤ 플랫 플레이트는 보뿐 아니라 지판과 주두도 없이 슬래브가 기둥에 직접 하중을 전달하는 구조다. 지판이나 주두를 두는 것은 플랫 슬래브다.
  options:
    - text: 콘크리트 공시체의 일축압축시험으로 압축강도와 탄성계수를 구할 수 있다.
    - text: 2방향 슬래브에서 중간대는 2개의 주열대 사이에 구획된 설계대이다.
    - text: 기둥의 띠철근은 주철근의 위치를 고정하고 콘크리트의 횡방향 벌어짐을 구속하여 준다.
    - text: 브래킷은 기둥에서 돌출된 형태로 하중을 지지하는 짧은 캔틸레버보이다.
    - text: 플랫 플레이트는 보없이 지판과 주두를 설치하여 기둥으로 하중이 전달되는 구조이다.
      correct: true

- year: "2026"
  no: "46"
  type: choice
  question: |
    철근콘크리트구조에서 철근배근에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 철근콘크리트
  explanation: |
    ⑤ 주철근의 90° 표준갈고리는 구부린 끝에서 철근공칭지름의 12배 이상 더 연장해야 한다.
  options:
    - text: 복근직사각형보에서 압축철근은 보의 연성을 증진시키고 장기처짐을 감소시켜 준다.
    - text: 보에 발생하는 사인장균열을 방지하기 위해 스터럽을 배근한다.
    - text: 기둥의 나선철근 순간격은 25 mm 이상, 75 mm 이하이어야 한다.
    - text: 슬래브에서 휨철근이 1방향으로만 배치되는 경우, 이 휨철근에 직각방향으로 수축·온도철근을 배치하여야 한다.
    - text: 주철근의 90° 표준갈고리는 구부린 끝에서 철근공칭지름의 5배 이상 더 연장되어야 한다.
      correct: true

- year: "2026"
  no: "47"
  type: choice
  question: |
    철근의 정착 및 이음에 관한 설명으로 옳은 것은?
  reference: 공동주택시설개론 | 철근콘크리트
  explanation: |
    ④ 압축을 받는 철근은 갈고리가 정착에 유효하지 않은 것으로 본다.
    ① 콘크리트 강도가 클수록 정착길이는 짧아진다.
    ② 정착길이는 철근의 설계기준항복강도에 비례한다.
    ③ 기계적이음은 설계기준항복강도의 125% 이상을 발휘해야 한다.
    ⑤ B급 겹침이음길이는 정착길이의 1.3배다(A급이 1.0배).
  options:
    - text: 콘크리트 설계기준압축강도가 클수록 인장 이형철근의 정착길이는 증가한다.
    - text: 압축 이형철근의 정착길이는 철근의 설계기준항복강도에 반비례한다.
    - text: 기계적이음은 철근의 설계기준항복강도의 100 % 이상을 발휘할 수 있어야 한다.
    - text: 갈고리는 압축을 받는 경우 철근정착에 유효하지 않은 것으로 보아야 한다.
      correct: true
    - text: 인장 이형철근의 경우 B급의 겹침이음길이는 정착길이의 1.0배로 한다.

- year: "2026"
  no: "48"
  type: choice
  question: |
    강재에 관한 설명으로 옳은 것은?
  reference: 공동주택시설개론 | 철골구조
  explanation: |
    ① H-높이 × 플랜지 폭 × 웨브 두께 × 플랜지 두께 순서이므로 플랜지 폭 200 mm, 웨브 두께 11 mm다.
    ② 구조용 강재의 탄성계수는 210,000 MPa다.
    ③ SM355의 숫자가 항복강도이므로 판두께 16 mm 이하에서 355 MPa다.
    ④ SM은 용접구조용 압연강재이고, 일반구조용 압연강재는 SS다.
    ⑤ 끝의 A는 충격흡수에너지 등급을 나타낸다.
  options:
    - text: H-600 × 200 × 11 × 17에서 플랜지 폭은 200 mm이고, 웨브 두께는 11 mm이다.
      correct: true
    - text: 건축물에 사용하는 구조용 강재의 탄성계수는 150,000 MPa이다.
    - text: 판두께 16 mm 이하인 SM355의 항복강도는 345 MPa이다.
    - text: SM은 일반구조용 압연강재를 의미한다.
    - text: SM275A에서 A는 제품의 형상이나 용도 및 강종을 나타낸다.

- year: "2026"
  no: "49"
  type: choice
  question: |
    용접 및 고장력볼트 접합에 관한 설명으로 옳은 것을 모두 고른 것은?

    ㄱ. 필릿용접의 유효길이는 필릿용접의 총길이에서 용접치수의 3배를 공제한 값으로 한다.
    ㄴ. 그루브용접 및 필릿용접의 유효면적은 용접의 유효길이에 유효목두께를 곱한 것으로 한다.
    ㄷ. 고장력볼트의 설계볼트장력은 표준볼트장력에 10 %를 할증한 값이다.
    ㄹ. 완전용입된 그루브용접의 유효목두께는 접합판 중 얇은쪽 판두께로 한다.
  reference: 공동주택시설개론 | 철골구조
  explanation: |
    ㄴ 유효면적은 유효길이 × 유효목두께이고, ㄹ 완전용입 그루브용접의 유효목두께는 얇은 쪽 판두께다.
    ㄱ 필릿용접의 유효길이는 총길이에서 용접치수의 2배를 뺀 값이다.
    ㄷ 반대로 설명했다. 표준볼트장력이 설계볼트장력에 10%를 할증한 값이다.
  options:
    - text: ㄱ, ㄴ
    - text: ㄱ, ㄷ
    - text: ㄴ, ㄹ
      correct: true
    - text: ㄷ, ㄹ
    - text: ㄴ, ㄷ, ㄹ

- year: "2026"
  no: "50"
  type: choice
  question: |
    벽돌쌓기에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 조적공사
  explanation: |
    ② 벽돌의 하루 쌓기 높이는 1.2 m를 표준으로 하고 최대 1.5 m 이하로 한다.
  options:
    - text: 내력벽의 세로줄눈은 통줄눈이 되지 않도록 한다.
    - text: 벽돌의 하루 쌓기 높이는 1.5 m를 표준으로 하고 최대 2.0 m 이하로 한다.
      correct: true
    - text: 줄눈의 너비는 도면 및 시방서에서 정한 바가 없는 경우 10 mm를 표준으로 한다.
    - text: 인방보는 창문 등의 개구부 위에 설치한다.
    - text: 내화벽돌 쌓기 시 내화벽돌은 물축이기는 하지 않고 사용한다.

- year: "2026"
  no: "51"
  type: choice
  question: |
    미장공사에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 미장공사
  explanation: |
    ① 라스먹임의 바름두께는 시멘트 모르타르 바름두께에 포함하지 않는다.
  options:
    - text: 시멘트 모르타르 바름의 바름두께는 라스먹임의 바름두께를 포함한다.
      correct: true
    - text: 테라조 바름 재료는 초벌바름이나 정벌바름 모두 된비빔으로 혼합한다.
    - text: 재료의 배합은 원칙적으로 바탕에 가까운 바름층일수록 부배합으로 한다.
    - text: 재료의 비빔 시 액체상태의 혼화재료 등은 미리 물과 섞어둔다.
    - text: 단열 모르타르 바름의 바름두께는 별도의 시방이 없는 한 1회에 10 mm 이하로 한다.

- year: "2026"
  no: "52"
  type: choice
  question: |
    벽타일 붙임공법에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 타일공사
  explanation: |
    ⑤ 압착붙이기의 붙임 모르타르 두께는 타일 두께의 1/2 이상으로 하고 5~7 mm를 표준으로 한다. 10 mm는 너무 두껍다.
  options:
    - text: 모자이크 타일의 줄눈고치기는 타일을 붙인 후 15분 이내로 실시한다.
    - text: 외벽에 떠붙임공법으로 시공하는 경우 백화가 발생하기 쉽다.
    - text: 개량압착붙이기 시 바탕면 붙임 모르타르의 1회 바름 면적은 1.5 m² 이하로 한다.
    - text: 접착붙이기 시 붙임 바탕면을 겨울에는 2주 이상 건조시킨다.
    - text: 압착붙이기 공법의 붙임 모르타르 두께는 타일 두께의 1/2 이상으로 하고, 10 mm를 표준으로 한다.
      correct: true

- year: "2026"
  no: "53"
  type: choice
  question: |
    창호철물에 관한 설명으로 옳은 것은?
  reference: 공동주택시설개론 | 창호공사
  explanation: |
    ② 크레센트는 오르내리창이나 미서기창의 잠금장치다.
    ① 레버토리힌지는 저절로 닫히되 완전히 닫히지 않고 조금 열린 상태로 남는다.
    ③ 개폐속도를 조절하는 것은 도어클로저(도어체크)다. 나이트래치는 밖에서는 열쇠, 안에서는 손잡이로 여는 자물쇠다.
    ④ 피봇힌지는 무거운 문에 사용한다.
    ⑤ 도어스톱은 열린 문이 벽에 부딪치지 않게 받쳐 주는 철물이다.
  options:
    - text: 레버토리힌지(Lavatory Hinge)는 자유정첩(경첩)의 일종으로 문이 저절로 완전히 닫혀진다.
    - text: 크레센트(Crescent)는 오르내리창이나 미서기창의 잠금장치이다.
      correct: true
    - text: 나이트래치(Night Latch)는 피스톤 장치가 있어 문의 개폐속도를 조절할 수 있다.
    - text: 피봇힌지(Pivot Hinge)는 경량문에 사용한다.
    - text: 도어스톱(Door Stop)은 여닫이문이 자동으로 조용히 닫히게 하는 철물이다.

- year: "2026"
  no: "54"
  type: choice
  question: |
    유리에 관한 설명으로 옳은 것은?
  reference: 공동주택시설개론 | 유리공사
  explanation: |
    ① 배강도 유리는 플로트판 유리의 2배 이상의 내풍압·열깨짐 강도를 가진다.
    ② 금속망을 넣은 것은 망입유리다.
    ③ 로이유리는 가시광선은 통과시키고 열선(적외선)은 반사하는 저방사유리다.
    ④ 강화유리는 연화점 가까이 높은 온도로 가열한 뒤 급랭한다.
    ⑤ 표면에 금속산화물 막을 입힌 것은 열선반사유리다. 열선흡수유리는 유리 원료에 금속 성분을 넣는다.
  options:
    - text: 배강도 유리는 반강화유리라고도 하며, 내풍압, 열깨짐 강도가 동일한 두께의 플로트판 유리의 2배 이상의 성능을 가진다.
      correct: true
    - text: 유리블록은 유리의 내부면에 철, 알루미늄의 망을 넣어 성형한 유리이다.
    - text: 로이유리는 가시광선의 투과율을 낮춘 유리로 저방사유리로도 불리운다.
    - text: 강화유리는 판유리를 연화점 이하에서 가공하여 서서히 냉각시킨 것으로써 표면의 압축응력이 강하다.
    - text: 열선흡수유리는 판유리의 표면에 금속산화물의 얇은 막을 코팅하여 반사막을 입힌 유리이다.

- year: "2026"
  no: "55"
  type: choice
  question: |
    지하구조물의 누수균열 보수에 사용되는 재료의 요구성능과 이에 관한 설명이 올바르게 연결된 것을 모두 고른 것은?

    ㄱ. 투수저항 성능 - 주변의 수압 및 수량 변화에 의해 투수·흡습되지 않고 장기적으로 안전성을 확보하는 성능
    ㄴ. 습윤면 부착 성능 - 누수균열 보수용 재료가 젖어 있는 균열 바탕체 표면에서 주입 시공한 이후에도 장기적으로 안전한 부착성(습윤면 접착 또는 점착)을 유지하는 성능
    ㄷ. 균열 거동 대응 성능 - 균열의 거동 시 파괴되거나 찢어지지 않고, 장기적으로 유연하게 대응하는 성능
    ㄹ. 수중 유실 저항 성능 - 지하수 등에 용해되거나, 유실되어 수질의 안전성에 영향을 미치지 않는 성능
  reference: 공동주택시설개론 | 방수공사
  explanation: |
    ㄱ, ㄴ, ㄷ은 성능과 설명이 맞게 연결되어 있다.
    ㄹ 수중 유실 저항 성능은 흐르는 지하수에 보수재료가 씻겨 나가지 않고 그대로 남는 성능이다. 수질의 안전성에 관한 설명은 여기에 맞지 않는다.
  options:
    - text: ㄱ, ㄴ
    - text: ㄷ, ㄹ
    - text: ㄱ, ㄴ, ㄷ
      correct: true
    - text: ㄴ, ㄷ, ㄹ
    - text: ㄱ, ㄴ, ㄷ, ㄹ

- year: "2026"
  no: "56"
  type: choice
  question: |
    아스팔트계 방습공사에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 방수공사
  explanation: |
    ④ 바탕면에 거품이 생길 경우에는 가열 아스팔트를 사용하지 않는다. 24시간 양생한 후에 반복하는 것은 첫 번째 방습도포층에 관한 기준이다.
  options:
    - text: 수직 방습공사의 밑부분이 수평과 만나는 곳에 경사끼움 스트립을 설치한다.
    - text: 수직 방습공사는 벽을 따라 지표면부터 기초의 윗부분까지 연장한다.
    - text: 벽이 서로 만나는 부분이나 기초에서는 300 mm 정도 방습면을 연장하여야 하지만 공사가 완공되었을 때 외부로 나타나는 부분까지 연장해서는 안 된다.
    - text: 가열 아스팔트 방습공사의 경우 바탕면에 거품이 생길 경우에는 24시간 동안 양생한 후에 반복 시공하여야 한다.
      correct: true
    - text: 냉각 아스팔트 방습공사의 경우 외부 표면에는 피치나 아스팔트 방습제 중의 어느 하나를 사용한다.

- year: "2026"
  no: "57"
  type: choice
  question: |
    콘크리트, 벽돌 등의 면에 띠장, 문틀 등의 부재를 고정하기 위해 사용하는 철물은?
  reference: 공동주택시설개론 | 창호공사
  explanation: |
    ④ 익스팬션 볼트는 콘크리트나 벽돌에 구멍을 뚫어 넣고 조이면 끝이 벌어져 고정되는 철물이다.
    ① 코펜하겐 리브는 음향·장식용 목재, ② 도어홀더는 열린 문을 잡아 두는 철물, ③ 멀리온은 창의 수직 보강재, ⑤ 세팅블록은 유리를 받치는 고임재다.
  options:
    - text: 코펜하겐 리브(Copenhagen Rib)
    - text: 도어홀더(Door Holder)
    - text: 멀리온(Mullion)
    - text: 익스팬션 볼트(Expansion Bolt)
      correct: true
    - text: 세팅블록(Setting Block)

- year: "2026"
  no: "58"
  type: choice
  question: |
    지붕 및 홈통공사에 관한 설명으로 옳은 것은?
  reference: 공동주택시설개론 | 지붕공사
  explanation: |
    ③ 물매는 수평거리 10 cm에 대한 수직높이다. 45°(10 cm)보다 가파른 것이 된물매이므로 60°는 된물매다.
    ① 지붕재료는 열전도율이 작아야 한다.
    ② 지붕 위의 작은 지붕은 솟을지붕이다. 맨사드지붕은 위쪽은 완만하고 아래쪽은 가파른 2단 경사 지붕이다.
    ④ 동판은 알칼리와 암모니아에 약하다.
    ⑤ 선홈통은 벽면에서 30 mm 이상 띄워 설치한다.
  options:
    - text: 지붕재료는 열전도율이 크고, 습도에 의한 신축이 작아야 한다.
    - text: 맨사드지붕이란 지붕위에 작은 지붕을 설치하여 채광, 통풍을 위해 만든 지붕이다.
    - text: 지붕물매란 수평거리 10 cm에 대한 수직높이를 의미하며, 경사 60° 의 물매는 된물매이다.
      correct: true
    - text: 동판은 알칼리에 강하고 수명이 길어 화장실이나 암모니아 가스가 발생하는 곳에 유용하게 사용된다.
    - text: 선홈통은 최장 길이 3,000 mm 이하로 제작·설치하되, 벽면에 이격없이 밀착하여 설치한다.

- year: "2026"
  no: "59"
  type: choice
  question: |
    소요수량 산출 시 재료의 할증률이 가장 큰 것은?
  reference: 공동주택시설개론 | 건축적산
  explanation: |
    할증률: 기와 5%, 콘크리트블록 4%, 도기질타일·자기질타일 3%, 유리 1%
  options:
    - text: 도기질타일
    - text: 기와
      correct: true
    - text: 자기질타일
    - text: 유리
    - text: 콘크리트블록

- year: "2026"
  no: "60"
  type: choice
  question: |
    시멘트 벽돌(표준형 190 × 90 × 57 mm)을 사용하여 1.5 B 두께로 벽체를 쌓을 때 필요한 벽돌의 소요량은? (단, 줄눈: 10 mm, 벽체: 가로 10 m × 세로 4 m, 창문(개구부): 가로 5 m × 세로 2 m이다.)
  reference: 공동주택시설개론 | 건축적산
  explanation: |
    벽 면적: 10 m × 4 m - 5 m × 2 m = 30 m²
    1.5 B 정미량: 224매/m² × 30 m² = 6,720매
    시멘트 벽돌의 할증률 5%를 더한 소요량: 6,720매 × 1.05 = 7,056매
  options:
    - text: 6,720매
    - text: 6,922매
    - text: 6,989매
    - text: 7,056매
      correct: true
    - text: 7,123매

- year: "2026"
  no: "61"
  type: choice
  question: |
    건축설비의 열(heat), 일(work), 에너지(energy)에 관한 내용으로 옳은 것을 모두 고른 것은?

    ㄱ. 물질의 상변화에 사용되는 열을 잠열이라고 한다.
    ㄴ. 열은 일로, 일은 열로 변환시킬 수 있다.
    ㄷ. 열은 저온물체에서 고온물체로 자연적으로 이동한다.
    ㄹ. 열용량은 물체의 온도를 1 ℃ 올리는데 필요한 열량이다.
  reference: 공동주택시설개론 | 열역학
  explanation: |
    ㄱ, ㄴ, ㄹ이 옳다.
    ㄷ 열은 고온물체에서 저온물체로 자연적으로 이동한다(열역학 제2법칙).
  options:
    - text: ㄱ, ㄴ
    - text: ㄴ, ㄷ
    - text: ㄷ, ㄹ
    - text: ㄱ, ㄴ, ㄹ
      correct: true
    - text: ㄱ, ㄷ, ㄹ

- year: "2026"
  no: "62"
  type: choice
  question: |
    건축설비의 기초사항으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 급수설비
  explanation: |
    ④ 단위 체적당 질량은 밀도다. 비중량은 단위 체적당 중량이다.
  options:
    - text: 물은 온도에 따라 부피가 변하므로 밀도도 함께 변한다.
    - text: 관경이 달라지는 수평관 속에서 물이 정상 흐름을 할 때, 관경이 작을수록 정압이 작아진다.
    - text: 흐르지 않는 물의 압력은 수면으로부터의 깊이에 비례한다.
    - text: 유체의 단위 체적당 질량을 비중량이라고 한다.
      correct: true
    - text: 흐르지 않는 물에서 동일 수평면 상에 있는 임의의 점의 압력은 동일하다.

- year: "2026"
  no: "63"
  type: choice
  question: |
    급수설비의 수질오염방지 대책으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 급수설비
  explanation: |
    ① 먹는물용 수조에 다른 용도의 물을 공급하면 오염될 수 있으므로 다른 용도의 배관과 연결하지 않는다.
  options:
    - text: 먹는물용 수조에는 다른 용도의 물을 공급하여 수량확보와 오염방지를 한다.
      correct: true
    - text: 먹는물용 수조와 배관은 내식성 재료를 사용한다.
    - text: 먹는물용 수조의 넘침관(오버플로관)에는 철망을 씌워 벌레 등의 침입을 막는다.
    - text: 세면기에는 토수구 공간을 두어 역류가 발생하지 않도록 한다.
    - text: 대변기의 세정 밸브에는 진공방지기를 설치하여 역사이펀작용을 방지한다.

- year: "2026"
  no: "64"
  type: choice
  question: |
    급수설비에 관한 내용으로 옳은 것은?
  reference: 공동주택시설개론 | 급수설비
  explanation: |
    ③ 고층건물은 저층부의 수압이 지나치게 커지므로 급수계통을 나누는 조닝을 한다.
    ① 양수량은 회전수에 비례하므로 4배로 늘리려면 회전수도 4배가 되어야 한다.
    ② 위생기구가 많을수록 동시사용률은 작아진다.
    ④ 공동현상을 막으려면 펌프의 흡입양정을 낮춘다. 되도록 수조의 수위보다 낮은 곳에 설치한다.
    ⑤ 스케일을 줄이려면 보급수의 경도를 낮춘다.
  options:
    - text: 급수펌프의 양수량을 4배로 증가시키기 위해 회전수를 2배로 증가시킨다.
    - text: 위생기구의 개수가 많을수록 동시사용률은 큰 값을 적용한다.
    - text: 고층건물에서는 저층부의 과대 수압 방지를 위해 급수계통의 조닝을 한다.
      correct: true
    - text: 펌프를 수조의 수위보다 최대한 높게 설치하여 펌프의 공동현상(cavitation)을 방지한다.
    - text: 배관이나 보일러 내면의 스케일 발생을 줄이기 위해 보급수의 경도를 높인다.

- year: "2026"
  no: "65"
  type: choice
  question: |
    급탕설비에 관한 내용으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 급탕설비
  explanation: |
    ① 간접가열식은 가열코일을 거쳐 물을 데우므로 직접가열식보다 열효율이 낮다. 대규모 급탕에 적당하다는 부분은 맞다.
  options:
    - text: 간접가열식 급탕이 직접가열식 급탕보다 열효율이 좋아 대규모 급탕에 적당하다.
      correct: true
    - text: 급탕 계통 내 전체 수량에 대한 팽창량을 기준으로 팽창탱크의 용량을 산정한다.
    - text: 간접가열식 급탕은 직접가열식 급탕에 비해 저압의 보일러를 사용할 수 있다.
    - text: 배관의 신축을 흡수하기 위해 벨로즈형 이음, 슬리브형 이음 등을 설치한다.
    - text: 수전을 열었을 때 온수가 바로 나오도록 급탕배관을 복관식으로 설치한다.

- year: "2026"
  no: "66"
  type: choice
  question: |
    배수설비에 관한 내용으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 배수설비
  explanation: |
    ① 트랩을 이중으로 설치하면 트랩 사이에 공기가 갇혀 배수 흐름을 방해하므로 이중트랩은 금지된다.
  options:
    - text: 하수 가스, 냄새의 역류를 방지하기 위하여 이중으로 트랩을 설치한다.
      correct: true
    - text: 트랩에서 사이펀 작용을 방지하기 위하여 통기관을 설치한다.
    - text: 청소구는 건물 배수관과 부지 하수관이 접속하는 곳에 설치한다.
    - text: 배수수직관 내의 압력변동을 방지하기 위해 배수수직관과 통기수직관을 연결하는 통기관은 결합통기관이다.
    - text: 배수수직관은 배수가 흐르는 방향으로 관경을 축소하지 않는다.

- year: "2026"
  no: "67"
  type: choice
  question: |
    위생설비에 관한 내용으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 위생설비
  explanation: |
    ⑤ 위생기구는 흡수성이 작고 표면이 매끄러워야 오염되지 않는다.
  options:
    - text: 위생설비의 유닛화는 방수처리 및 양생 작업 경감 등의 장점이 있다.
    - text: 세정밸브식 대변기의 급수관 관경은 25 mm 이상으로 한다.
    - text: 대변기의 로탱크 방식은 하이탱크 방식에 비해 소음이 작다.
    - text: 대변기의 세정 방식에는 세출식, 세락식, 사이펀식 등이 있다.
    - text: 위생기구의 조건으로는 흡수성이 크고, 표면이 매끄러워야 한다.
      correct: true

- year: "2026"
  no: "68"
  type: choice
  question: |
    동일한 관경의 배관을 직선으로 이음을 할 때 사용하는 배관 부속품으로 옳은 것을 모두 고른 것은?

    ㄱ. 플랜지
    ㄴ. 부싱
    ㄷ. 유니언
    ㄹ. 소켓
    ㅁ. 플러그
  reference: 공동주택시설개론 | 배관설비
  explanation: |
    플랜지, 유니언, 소켓은 같은 관경의 관을 직선으로 잇는 부속품이다.
    ㄴ 부싱은 관경이 다를 때, ㅁ 플러그는 배관의 끝을 막을 때 사용한다.
  options:
    - text: ㄱ, ㄴ, ㄹ
    - text: ㄱ, ㄷ, ㄹ
      correct: true
    - text: ㄱ, ㄷ, ㅁ
    - text: ㄴ, ㄷ, ㅁ
    - text: ㄴ, ㄹ, ㅁ

- year: "2026"
  no: "69"
  type: choice
  question: |
    공동주택의 화재안전기술기준상 소방시설에 관한 설명으로 옳은 것은?
  reference: 공동주택시설개론 | 소방설비
  explanation: |
    ③ 갓복도식 공동주택에는 피난기구를 설치하지 않을 수 있다(NFTC 608).
    ① 거실에는 조기반응형 스프링클러헤드를 설치한다.
    ② 출입구가 없는 층에 설치하지 않을 수 있는 것은 발신기다.
    ④ 방수구는 쌍구형이 원칙이지만 아파트등의 용도로 사용되는 층에는 단구형으로 설치할 수 있다.
    ⑤ 수평거리는 2.6 m 이하로 해야 한다.
  options:
    - text: 거실에 설치하는 스프링클러설비는 표준반응형 스프링클러헤드를 설치해야 한다.
    - text: 복층형 구조인 경우에는 출입구가 없는 층에 자동화재탐지설비의 감지기를 설치하지 아니할 수 있다.
    - text: 갓복도식 공동주택에는 피난기구를 설치하지 않을 수 있다.
      correct: true
    - text: 아파트등의 용도로 사용되는 층의 연결송수관설비 방수구는 쌍구형으로만 설치한다.
    - text: 아파트등의 세대 내 스프링클러헤드를 설치하는 천장·반자·천장과 반자사이·덕트·선반등의 각 부분으로부터 하나의 스프링클러헤드까지의 수평거리는 3.6 m 이하로 해야 한다.

- year: "2026"
  no: "70"
  type: choice
  question: |
    소방시설 설치 및 관리에 관한 법령상 경보설비에 해당하지 않는 것은?
  reference: 공동주택시설개론 | 소방설비
  explanation: |
    ③ 무선통신보조설비는 소화활동설비다.
    화재알림설비, 통합감시시설, 자동화재탐지설비, 자동화재속보설비는 경보설비다.
  options:
    - text: 화재알림설비
    - text: 통합감시시설
    - text: 무선통신보조설비
      correct: true
    - text: 자동화재탐지설비
    - text: 자동화재속보설비

- year: "2026"
  no: "71"
  type: choice
  question: |
    옥외소화전이 3개 설치되어 있는 경우, 옥외소화전설비 수원의 최소 저수량(m³)은?
  reference: 공동주택시설개론 | 소방설비
  explanation: |
    옥외소화전설비의 수원 = 설치개수(2개 이상이면 2개) × 7 m³
    3개가 설치되어 있어도 2개로 계산하므로 2 × 7 = 14.0 m³ 이상이다.
  options:
    - text: "2.6"
    - text: "5.2"
    - text: "7.0"
    - text: "7.8"
    - text: "14.0"
      correct: true

- year: "2026"
  no: "72"
  type: choice
  question: |
    도시가스사업법령상 가스사용시설에 대한 기준으로 옳은 것은?
  reference: 공동주택시설개론 | 가스설비
  explanation: |
    ③ 입상관의 밸브는 바닥으로부터 1.6 m 이상 2 m 이내에 설치한다. 보호 상자에 설치하면 예외다.
    ① 지하 매설깊이는 0.6 m 이상이다.
    ② 가스계량기와 화기 사이는 2 m 이상이다.
    ④ 가스계량기와 전기개폐기 사이는 60 cm 이상이다.
    ⑤ 호칭지름 13 mm 이상 33 mm 미만의 배관은 2 m마다 고정장치를 설치한다.
  options:
    - text: 배관을 지하에 매설하는 경우에는 지면으로부터 0.5 m 이상의 거리를 유지할 것
    - text: 가스계량기와 화기(그 시설 안에서 사용하는 자체화기는 제외한다) 사이에 유지하여야 하는 거리는 1 m 이상으로 할 것
    - text: 입상관의 밸브는 바닥으로부터 1.6 m 이상 2m 이내에 설치할 것. 다만, 보호 상자에 설치하는 경우에는 그러하지 아니하다.
      correct: true
    - text: 가스계량기와 전기개폐기와의 거리는 30 cm 이상의 거리를 유지할 것
    - text: 배관은 움직이지 않도록 고정 부착하는 조치를 하되 그 호칭지름이 13 mm 이상 33 mm 미만의 것에는 3 m마다 고정 장치를 설치할 것

- year: "2026"
  no: "73"
  type: choice
  question: |
    난방기기에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 난방설비
  explanation: |
    ② 고위발열량은 연료가 탈 때 생기는 수증기의 증발잠열을 포함한 발열량이다. 이 잠열을 뺀 것이 저위발열량이다.
  options:
    - text: 동일한 증기량을 생산하는 보일러의 경우 150 ℃의 증기를 생산하는 보일러의 환산증발량은 120 ℃의 증기를 생산하는 보일러의 환산증발량보다 크다.
    - text: 보일러의 고위발열량은 연료 연소 시 발생하는 수증기의 현열을 포함한 것이다.
      correct: true
    - text: 보일러의 상용출력은 정격출력에서 예열부하를 뺀 것이다.
    - text: 열매체가 온수인 방열기의 표준방열량은 온수온도 80 ℃, 실내온도 18.5 ℃를 기준으로 한다.
    - text: 열매체가 증기인 방열기의 표준방열량은 증기온도 102 ℃, 실내온도 18.5 ℃를 기준으로 한다.

- year: "2026"
  no: "74"
  type: choice
  question: |
    난방방식에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 난방설비
  explanation: |
    ⑤ 역환수방식은 각 방열기까지의 배관길이를 비슷하게 맞추려고 환수관을 더 길게 설치하므로 직접환수방식보다 배관 설치비용이 많이 든다.
  options:
    - text: 증기난방은 온수난방에 비해 부하변동에 따른 방열량 조절이 어렵다.
    - text: 대류난방은 복사난방에 비해 실내 상하온도차가 크다.
    - text: 온수난방은 온수의 용적 증감에 대비하기 위해 팽창탱크를 설치한다.
    - text: 온풍난방은 바닥복사난방에 비해 신속한 난방이 가능하다.
    - text: 온수난방에서 역환수방식은 직접환수방식에 비해 배관 설치비용이 절감된다.
      correct: true

- year: "2026"
  no: "75"
  type: choice
  question: |
    난방설비의 부속기기 및 이음에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 난방설비
  explanation: |
    ③ 열동트랩(벨로즈트랩)은 증기와 응축수의 온도 차이를 이용한다. 부력을 이용하는 것은 버킷트랩과 플로트트랩이다.
  options:
    - text: 리턴콕은 온수의 유량을 조절한다.
    - text: 방열기밸브는 온수 또는 증기의 유량을 조절한다.
    - text: 열동트랩은 증기와 응축수의 부력 차이를 이용하여 응축수를 통과시킨다.
      correct: true
    - text: 공기빼기밸브는 증기난방용과 온수난방용이 있다.
    - text: 스위블이음(swivel joint)은 배관의 신축을 흡수한다.

- year: "2026"
  no: "76"
  type: choice
  question: |
    조명설비에 관한 내용으로 옳은 것을 모두 고른 것은?

    ㄱ. 광속은 빛의 세기이며, 단위는 칸델라(cd)를 사용한다.
    ㄴ. 코브조명은 간접조명을 이용하는 건축화조명의 일종이다.
    ㄷ. 조명률은 작업면에 도달하는 광속을 광원의 총광속으로 나눈 것이다.
    ㄹ. 연색지수 Ra가 0에 가까울수록 태양광 아래에서 보이는 색을 재현할 수 있다.
  reference: 공동주택시설개론 | 전기설비
  explanation: |
    ㄴ, ㄷ이 옳다.
    ㄱ 광속의 단위는 루멘(lm)이다. 칸델라(cd)는 빛의 세기인 광도의 단위다.
    ㄹ 연색지수 Ra가 100에 가까울수록 태양광 아래에서 보이는 색에 가깝다.
  options:
    - text: ㄱ, ㄴ
    - text: ㄴ, ㄷ
      correct: true
    - text: ㄷ, ㄹ
    - text: ㄱ, ㄴ, ㄹ
    - text: ㄱ, ㄷ, ㄹ

- year: "2026"
  no: "77"
  type: choice
  question: |
    전기설비에 관한 내용으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 전기설비
  explanation: |
    ④ 나뭇가지식은 하나의 간선에 여러 분전반을 연결하므로 사고가 나면 영향 범위가 넓다. 사고 범위를 좁힐 수 있는 것은 분전반마다 간선을 따로 두는 평행식이다.
  options:
    - text: 전기설비기술기준에서 저압은 직류는 1.5kV 이하, 교류는 1kV 이하인 것으로 규정하고 있다.
    - text: 간선에서 사용하는 저압의 교류 배전방식에는 단상 2선식, 단상 3선식, 3상 3선식, 3상 4선식이 있다.
    - text: 수용률은 부하설비 용량 합계에 대한 최대 수용전력의 백분율을 말한다.
    - text: 간선의 배선방식에는 평행식, 나뭇가지식, 병용식이 있으며, 나뭇가지식은 평행식에 비해 사고 발생 시 사고 범위를 좁힐 수 있는 장점이 있다.
      correct: true
    - text: 배선공사 방법에는 금속관 공사, 가요 전선관 공사, 버스 덕트 공사, 플로어 덕트 공사 등이 있다.

- year: "2026"
  no: "78"
  type: choice
  question: |
    엘리베이터를 구성하는 장치에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 승강기설비
  explanation: |
    ⑤ 세이프티 슈는 카 문 끝에 설치되어 사람이나 물건이 닿으면 문이 다시 열리게 하는 장치다. 설정된 속도를 넘을 때 카를 멈추게 하는 것은 조속기와 비상정지장치다.
  options:
    - text: 권상기(traction machine)는 전동기축의 회전력을 로프차에 전달하는 장치이다.
    - text: 리미트 스위치(limit switch)는 카가 최상층이나 최하층에서 정상위치를 벗어나 초과 운행하는 것을 방지하여 주는 장치이다.
    - text: 리타이어링 캠(retiring cam)은 카 문과 승강장 문을 동시에 개폐시키는 장치이다.
    - text: 완충기(buffer)는 스프링 또는 유체 등을 이용하여 카, 균형추 또는 평형추의 충격을 흡수하기 위한 장치이다.
    - text: 세이프티 슈(safety shoe)는 카가 미리 설정된 속도에 도달할 때 안전하게 정지시키도록 하는 장치이다.
      correct: true

- year: "2026"
  no: "79"
  type: choice
  question: |
    지능형 홈네트워크 설비 설치 및 기술기준에 관한 내용으로 옳은 것은?
  reference: 공동주택시설개론 | 홈네트워크
  explanation: |
    ② 통신배관실의 출입문은 폭 0.7미터, 높이 1.8미터 이상이어야 한다.
    ① 중형주택 이상은 세대수의 15~20%, 소형주택은 약 10~15%를 권장한다.
    ③ LNG는 공기보다 가벼워 천장 쪽에, LPG는 무거워 바닥 쪽에 설치한다.
    ④ 문턱은 50밀리미터 이상이다.
    ⑤ 예비부품은 5% 이상 5년간 확보할 것을 권장한다.
  options:
    - text: 중형주택 이상에서 무인택배함의 설치수량은 세대수의 10 ~ 15 % 정도 설치할 것을 권장한다.
    - text: 통신배관실의 출입문은 폭 0.7미터, 높이 1.8미터 이상(문틀의 내측치수)이어야 하며, 잠금장치를 설치하고, 관계자외 출입통제 표시를 부착하여야 한다.
      correct: true
    - text: 가스감지기는 LPG인 경우에는 천장 쪽에, LNG인 경우에는 바닥 쪽에 설치하여야 한다.
    - text: 통신배관실은 외부의 청소 등에 의한 먼지, 물 등이 들어오지 않도록 30밀리미터 이상의 문턱을 설치하여야 한다. 다만 차수판 또는 차수막을 설치하는 때에는 그러하지 아니하다.
    - text: 홈네트워크 사용기기의 예비부품은 내구연한을 고려하고, 3 % 이상 3년간 확보할 것을 권장한다.

- year: "2026"
  no: "80"
  type: choice
  question: |
    지능형 홈네트워크 설비 설치 및 기술기준에서 정하고 있는 용어에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택시설개론 | 홈네트워크
  explanation: |
    ① 단지망은 집중구내통신실에서 세대까지를 연결하는 망이다.
  options:
    - text: 홈네트워크망에서 단지망은 통신배관실(TPS실)에서 세대까지를 연결하는 망이다.
      correct: true
    - text: 감지기는 화재, 가스누설, 주거침입 등 세대 내의 상황을 감지하는데 필요한 기기이다.
    - text: 세대단말기는 세대 및 공용부의 다양한 설비의 기능 및 성능을 제어하고 확인할 수 있는 기기로 사용자인터페이스를 제공하는 장치이다.
    - text: 원격제어기기는 주택내부 및 외부에서 가스, 조명, 전기 및 난방, 출입 등을 원격으로 제어할 수 있는 기기이다.
    - text: 원격검침시스템은 주택내부 및 외부에서 전력, 가스, 난방, 온수, 수도 등의 사용량 정보를 원격으로 검침하는 시스템이다.
`,z3=`- year: "2026"
  no: "1"
  type: choice
  question: |
    관습법과 사실인 관습에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙 - 법원·관습법
  explanation: |
    ④ 관습법은 사회의 법적 확신으로 뒷받침되고 전체 법질서에 부합해야 한다. 적용 시점의 전체 법질서에 부합하지 않게 되면 법적 규범으로서의 효력이 부정된다.
    ① 관습법은 법원이 직권으로 확정하고, 사실인 관습은 원칙적으로 주장하는 당사자가 증명한다.
  options:
    - text: 법원은 당사자의 주장·증명 없이 직권으로 관습법의 존재를 확정할 수 있다.
    - text: 미등기 무허가건물의 취득자에게는 소유권에 준하는 관습상의 물권이 인정되지 않는다.
    - text: 사실인 관습은 법령으로서의 효력이 없는 단순한 관행으로서 법률행위 당사자의 의사를 보충함에 그친다.
    - text: 관습법이 그 적용 시점에서의 전체 법질서에 부합하지 않더라도 그 법적 규범으로서의 효력이 부정되지는 않는다.
      correct: true
    - text: 사실인 관습은 사적 자치가 인정되는 분야의 제정법이 임의규정일 경우에 법률행위의 해석기준이 되므로 이를 재판의 자료로 삼을 수 있다.

- year: "2026"
  no: "2"
  type: choice
  question: |
    법원의 판결이 있어야 효과가 발생하는 형성권인 것은?
  reference: 민법 | 총칙 - 권리의 종류
  explanation: |
    ③ 채권자취소권은 반드시 소를 제기하는 방법으로 행사해야 하고 판결로 효과가 생긴다(민법 제406조).
    상계권, 계약해제권, 동의권, 예약완결권은 상대방에 대한 의사표시만으로 효과가 생긴다.
  options:
    - text: 상계권
    - text: 계약해제권
    - text: 채권자취소권
      correct: true
    - text: 법률행위에 대한 동의권
    - text: 매매의 일방예약 완결권

- year: "2026"
  no: "3"
  type: choice
  question: |
    권리능력에 관한 설명으로 옳은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙 - 권리능력
  explanation: |
    ④ 태아는 손해배상청구권에 관하여 이미 출생한 것으로 본다(제762조). 아버지의 생명침해로 인한 자신의 위자료청구권도 포함된다.
    ① 출생신고가 아니라 출생한 때부터 권리능력을 가진다(제3조).
    ② 동물은 권리능력이 없어 위자료청구권의 주체가 될 수 없다.
    ③ 동시에 사망한 것으로 추정한다(제30조).
    ⑤ 인정사망은 사망을 추정하는 효과만 있어 반대 증거로 번복할 수 있다.
  options:
    - text: 자연인은 출생신고 시부터 권리능력을 취득한다.
    - text: 반려동물은 위자료청구권의 귀속주체가 될 수 있다.
    - text: 2인 이상이 동일한 위난으로 사망한 경우에는 동시에 사망한 것으로 본다.
    - text: 태아는 부(父)의 생명침해로 인한 위자료청구권에 관하여 이미 출생한 것으로 본다.
      correct: true
    - text: 인정사망 후에는 반대 증거가 제출되더라도 그 효력이 소멸하지 않는다.

- year: "2026"
  no: "4"
  type: choice
  question: |
    제한능력자에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙 - 행위능력·후견
  explanation: |
    ④ 특정후견은 본인의 의사에 반하여 할 수 없다(제14조의2 제2항).
    ① 부담부증여는 권리만을 얻는 행위가 아니므로 법정대리인의 동의가 필요하다.
  options:
    - text: 미성년자는 법정대리인의 동의 없이 부담부증여계약을 체결할 수 없다.
    - text: 미성년자가 법률행위를 할 때 요구되는 법정대리인의 동의는 묵시적으로도 가능하다.
    - text: 가정법원은 피한정후견인이 한정후견인의 동의를 받아야 하는 행위의 범위를 정할 수 있다.
    - text: 가정법원은 정신적 제약으로 인하여 일시적 후원이 필요한 사람에 대하여는 본인의 의사에 반하여 특정후견심판을 할 수 있다.
      correct: true
    - text: 가정법원은 피성년후견인에 대하여 한정후견개시의 심판을 할 때에는 종전의 성년후견의 종료 심판을 하여야 한다.

- year: "2026"
  no: "5"
  type: choice
  question: |
    부재자의 재산관리에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙 - 부재자·실종선고
  explanation: |
    ② 부재자가 스스로 재산처분권까지 위임한 재산관리인은 그 재산을 처분할 때 법원의 허가가 필요 없다. 허가가 필요한 것은 법원이 선임한 재산관리인이 권한을 넘는 행위를 하는 경우다(제25조).
  options:
    - text: 법원이 선임한 재산관리인은 법원의 허가없이 보존행위인 부동산 소유권이전등기 말소등기절차의 이행을 청구할 수 있다.
    - text: 부재자로부터 재산처분권을 위임받은 재산관리인이 그 재산을 처분하기 위해서는 특별한 사정이 없는 한 법원의 허가가 필요하다.
      correct: true
    - text: 법원은 그 선임한 재산관리인에 대하여 부재자의 재산으로 상당한 보수를 지급할 수 있다.
    - text: 법원이 선임한 재산관리인이 그 선임결정 취소 전에 한 권한 내의 행위는 부재자에 대한 실종선고기간 만료 후에 이루어졌더라도 유효하다.
    - text: 재산관리인의 처분행위에 대한 법원의 허가는 과거의 처분행위를 추인하는 방법으로도 할 수 있다.

- year: "2026"
  no: "6"
  type: choice
  question: |
    물건에 관한 설명으로 옳은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙 - 물건
  explanation: |
    ⑤ 지적공부에 1필지로 등록된 토지의 소유권 범위는 특별한 사정이 없는 한 지적공부상의 경계로 정해진다.
    ① 국립공원 입장료는 수익자 부담의 성격이며 토지의 사용대가인 법정과실이 아니다.
    ② 명인방법을 갖춘 수목의 집단은 독립한 물건으로 거래되므로 양도담보권을 설정할 수 있다.
    ③ 일시사용을 위한 가설건축물은 토지의 정착물로 볼 수 없다.
    ④ 건물의 개수는 공부상 등록만이 아니라 사회통념, 이용 상황과 소유자의 의사 같은 주관적 사정도 참작하여 정한다.
  options:
    - text: 국립공원의 입장료는 토지의 사용대가로서 법정과실에 해당한다.
    - text: 명인방법을 갖춘 수목의 집단에 대하여는 양도담보권을 설정할 수 없다.
    - text: 일시사용을 위한 가설건축물은 일반적으로 토지의 정착물로 볼 수 있다.
    - text: 건물의 개수는 공부상의 등록에 의해 결정되고, 소유자의 주관적 사정을 참작하여 결정되는 것은 아니다.
    - text: 특정 토지가 지적공부에 1필의 토지로 등록되었다면 특별한 사정이 없는 한 그 소유권의 범위는 현실의 경계에 관계없이 지적공부상의 경계에 의해 확정된다.
      correct: true

- year: "2026"
  no: "7"
  type: choice
  question: |
    주물과 종물에 관한 설명으로 옳은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙 - 물건·종물
  explanation: |
    ⑤ 원본채권이 양도되어도 이미 변제기에 도달한 이자채권은 독립한 채권이므로 의사표시가 없으면 함께 양도되지 않는다.
    ① 종물은 주물 자체의 효용에 이바지해야 하고, 주물 소유자의 사용에만 쓰이는 물건은 종물이 아니다.
    ② 권리 상호간에도 유추적용된다.
    ③ 제100조 제2항은 임의규정이므로 특약으로 종물만 따로 처분할 수 있다.
    ④ 저당권의 효력은 종물에도 미친다(제358조).
  options:
    - text: 주물 자체의 효용과 직접 관계가 없는 물건이라도 주물 소유자의 사용에 공여되면 종물이다.
    - text: 주물·종물에 관한 민법상 법리는 물건 상호간에만 적용되고 권리 상호간에는 유추적용되지 않는다.
    - text: 당사자의 특약으로 종물만을 별도로 처분할 수는 없다.
    - text: 주물에 설정된 저당권의 효력은 원칙적으로 종물에 미치지 않는다.
    - text: 원본채권이 양도된 경우, 이미 변제기에 도달한 이자채권은 별도의 의사표시가 없는 한 당연히 함께 양도되지는 않는다.
      correct: true

- year: "2026"
  no: "8"
  type: choice
  question: |
    권리에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙 - 권리의 종류
  explanation: |
    ② 최고·검색의 항변권은 청구권의 행사를 일시적으로 막는 연기적 항변권이다. 영구적으로 막는 항변권에는 소멸시효 완성의 항변 등이 있다.
  options:
    - text: 인격권의 침해에 대하여는 예방적 구제수단으로서 금지청구권이 인정될 수 있다.
    - text: 보증인의 최고·검색의 항변권은 청구권의 행사를 영구적으로 저지할 수 있는 항변권에 해당한다.
      correct: true
    - text: 주된 권리가 시효로 소멸하면 특별한 사정이 없는 한 종된 권리도 소멸한다.
    - text: 부양청구권은 일신전속권에 해당한다.
    - text: 토지임차인의 지상물매수청구권은 형성권에 해당한다.

- year: "2026"
  no: "9"
  type: choice
  question: |
    민법상 법인에 관한 설명으로 옳은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙 - 법인
  explanation: |
    ⑤ 저당권을 설정하는 것만으로는 정관의 기재사항이 바뀌지 않으므로 원칙적으로 주무관청의 허가가 필요 없다.
    ① 재단법인은 비영리법인으로만 설립할 수 있다.
    ② 법인은 주된 사무소의 소재지에서 설립등기를 함으로써 성립한다(제33조).
    ③ 재단법인 설립행위는 일정한 재산을 출연하고 정관을 작성하는 요식행위다(제43조).
    ④ 자산에 관한 규정은 사단법인 정관의 필요적 기재사항이다(제40조).
  options:
    - text: 재단법인은 영리법인으로 설립할 수 있다.
    - text: 사단법인은 정관이 작성된 때로부터 성립한다.
    - text: 재단법인의 설립행위는 법률행위이므로 특별한 방식이 요구되지 않는다.
    - text: 사단법인의 정관에는 자산에 관한 규정을 기재하지 않아도 된다.
    - text: 재단법인의 기본재산에 관한 저당권 설정행위는 특별한 사정이 없는 한 주무관청의 허가를 얻을 필요가 없다.
      correct: true

- year: "2026"
  no: "10"
  type: choice
  question: |
    민법상 법인의 기관에 관한 설명으로 옳은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙 - 법인 기관
  explanation: |
    ① 법인은 이사를 두어야 한다(제57조).
    ② 이익이 상반하면 특별대리인을 선임한다(제64조).
    ③ 이사의 사임은 주무관청의 허가를 받을 필요가 없다.
    ④ 대표권의 제한은 등기하지 않으면 제3자에게 대항하지 못한다(제60조).
    ⑤ 결원으로 손해가 생길 염려가 있으면 이해관계인이나 검사의 청구에 의하여 임시이사를 선임한다(제63조).
  options:
    - text: 법인에는 반드시 이사를 두어야 한다.
      correct: true
    - text: 법인과 이사의 이익이 상반하는 경우, 임시이사를 선임하여야 한다.
    - text: 이사는 주무관청의 허가가 없으면 사임할 수 없다.
    - text: 이사의 대표권에 대한 제한은 이를 등기하지 않더라도 제3자에 대하여 대항할 수 있다.
    - text: 이사의 결원으로 인하여 손해가 발생할 염려가 있는 경우, 법원은 직권으로 특별대리인을 선임할 수 있다.

- year: "2026"
  no: "11"
  type: choice
  question: |
    비법인사단 A의 대표자 甲의 행위에 관한 설명으로 옳은 것을 모두 고른 것은? (다툼이 있으면 판례에 따름)

    ㄱ. A의 총유물에 관한 채무에 대해 甲이 소멸시효 중단사유로서 그 채무를 승인하는 것은 총유물의 관리·처분행위에 해당하지 않는다.
    ㄴ. 甲이 대표자로서의 모든 권한을 포괄적으로 乙에게 위임하여 乙이 A를 대표하여 대행행위를 한 경우, 그 대행행위의 효력은 원칙적으로 A에게 미치지 않는다.
    ㄷ. 甲의 직무수행상 고의의 불법행위로 손해를 입은 丙에 대하여 민법 제35조가 유추적용되어 A가 손해배상책임을 지는 경우, 丙에게 과실이 있었더라도 과실상계의 법리를 적용할 수는 없다.
  reference: 민법 | 총칙 - 법인 아닌 사단
  explanation: |
    ㄱ 채무의 승인은 총유물 자체의 관리·처분행위가 아니다.
    ㄴ 대표자는 특정한 행위의 대리만 맡길 수 있고 포괄적으로 위임할 수 없으므로, 포괄 위임을 받은 사람의 대행행위는 비법인사단에 효력이 미치지 않는다.
    ㄷ 피해자에게 과실이 있으면 비법인사단의 배상액을 정할 때에도 과실상계를 할 수 있다.
  options:
    - text: ㄱ
    - text: ㄴ
    - text: ㄱ, ㄴ
      correct: true
    - text: ㄴ, ㄷ
    - text: ㄱ, ㄴ, ㄷ

- year: "2026"
  no: "12"
  type: choice
  question: |
    민법상 법인의 정관에 관한 설명으로 옳은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙 - 법인
  explanation: |
    ③ 정관은 자치법규의 성질을 가지므로 규범적인 의미와 다른 해석을 사원총회 결의로 표명했더라도 법원은 구속되지 않는다.
    ① 사단법인의 정관변경은 주무관청의 허가를 얻어야 효력이 있다(제42조 제2항).
    ② 재단법인의 정관변경도 허가가 필요하다(제45조 제3항).
    ④ 기본재산을 새로 편입하는 것도 정관변경이다.
    ⑤ 임의적 기재사항도 정관에 적힌 이상 변경 절차를 거쳐야 한다.
  options:
    - text: 사단법인의 정관변경은 총사원 3분의 2 이상의 동의가 있으면 주무관청의 허가를 얻지 않아도 그 효력이 있다.
    - text: 정관에서 정한 변경방법을 따른 재단법인의 정관변경은 주무관청의 허가를 얻지 않아도 그 효력이 있다.
    - text: 사원총회의 결의를 통하여 정관의 규범적인 의미 내용과 다른 해석이 표명된 경우, 그 해석은 법원을 구속하는 효력이 없다.
      correct: true
    - text: 재단법인의 기본재산을 새로이 편입하는 경우에는 정관변경을 필요로 하지 않는다.
    - text: 정관의 임의적 기재사항은 정관에 기재되더라도 정관의 변경 절차 없이 변경할 수 있다.

- year: "2026"
  no: "13"
  type: choice
  question: |
    현존하는 권리의 변동을 직접적으로 일으키는 법률행위로서 ‘처분행위’에 해당하지 않는 것은?
  reference: 민법 | 총칙 - 법률행위
  explanation: |
    ① 매매계약은 재산권 이전과 대금 지급의 의무를 생기게 하는 의무부담행위다.
    채권양도와 채무면제는 준물권행위, 지상권의 설정은 물권행위이고, 취소권의 행사도 현존하는 권리관계를 직접 변동시킨다.
  options:
    - text: 매매계약
      correct: true
    - text: 채권양도
    - text: 채무면제
    - text: 취소권의 행사
    - text: 지상권의 설정

- year: "2026"
  no: "14"
  type: choice
  question: |
    불공정한 법률행위에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙 - 법률행위 무효
  explanation: |
    ① 불공정한 법률행위는 절대적 무효이므로 추인할 수 없고, 취소할 수 있는 행위에 관한 법정추인도 적용되지 않는다.
    ③ 무효행위의 전환은 인정될 수 있다.
    ④ 대리행위에서 경솔과 무경험은 대리인, 궁박은 본인을 기준으로 판단한다.
  options:
    - text: 불공정한 법률행위에는 법정추인에 관한 법리가 적용될 수 있다.
      correct: true
    - text: 급부와 반대급부 사이에 현저한 불균형이 있다고 하여 피해자의 궁박·경솔·무경험이 추정되는 것은 아니다.
    - text: 불공정한 법률행위에는 무효행위의 전환에 관한 법리가 적용될 수 있다.
    - text: 대리인에 의한 법률행위의 경우, 경솔과 무경험은 대리인을 기준으로 판단하여야 한다.
    - text: 매매계약이 불공정한 법률행위에 해당하는지는 계약체결 당시를 기준으로 판단하여야 한다.

- year: "2026"
  no: "15"
  type: choice
  question: |
    진의 아닌 의사표시에 관한 설명으로 옳은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙 - 의사표시·진의 아닌 의사표시
  explanation: |
    ① 대리인이 자기나 제3자의 이익을 위하여 대리권을 남용하고 상대방이 그 사정을 알았거나 알 수 있었다면 제107조 제1항 단서가 유추적용될 수 있다.
    ② 강박에 의한 것이라도 증여할 의사가 있었다면 진의 아닌 의사표시가 아니다.
    ③ 원칙은 유효이고, 상대방이 진의 아님을 알았거나 알 수 있었으면 무효다.
    ④ 대리인을 기준으로 판단한다(제116조 제1항).
    ⑤ 상대방 있는 단독행위에도 적용된다.
  options:
    - text: 대리권 남용의 경우에도 특별한 사정이 없는 한 진의 아닌 의사표시에 관한 규정이 유추적용될 수 있다.
      correct: true
    - text: 강박에 의하여 증여를 한 경우, 증여의 의사가 있더라도 그 증여는 진의 아닌 의사표시에 해당한다.
    - text: 진의 아닌 의사표시는 원칙적으로 무효이나 상대방이 표의자의 진의 아님을 알 수 있었을 때에는 유효하다.
    - text: 대리인에 의한 법률행위의 경우, 진의 아닌 의사표시인지는 원칙적으로 본인을 기준으로 판단하여야 한다.
    - text: 진의 아닌 의사표시에 관한 규정은 상대방 있는 단독행위에는 적용되지 않는다.

- year: "2026"
  no: "16"
  type: choice
  question: |
    甲은 자신의 乙에 대한 대여금 채무의 이행을 회피하기 위하여 그가 유일하게 소유하고 있는 재산인 X부동산에 관하여 丙과 통정하여 허위로 丙명의의 저당권을 설정하였다. 이에 관한 설명으로 옳은 것을 모두 고른 것은? (다툼이 있으면 판례에 따름)

    ㄱ. 甲과 丙 사이의 저당권설정행위는 반사회질서의 법률행위에 해당한다.
    ㄴ. 甲과 丙 사이의 저당권설정행위는 채권자취소권 행사의 대상이 될 수 있다.
    ㄷ. 丙 명의의 저당권이 실행되어 丁이 X의 소유권을 취득하고 이전등기를 마친 경우, 丁은 통정허위표시에 기초하여 새로운 법률상 이해관계를 맺은 제3자에 해당한다.
  reference: 민법 | 총칙 - 통정허위표시
  explanation: |
    ㄴ 통정허위표시로 무효인 행위도 채권자취소권의 대상이 될 수 있다.
    ㄷ 허위의 저당권이 실행된 경매에서 소유권을 취득한 사람은 제108조 제2항의 제3자에 해당한다.
    ㄱ 강제집행을 피할 목적으로 허위의 저당권을 설정한 것만으로는 반사회질서의 법률행위가 아니다.
  options:
    - text: ㄱ
    - text: ㄷ
    - text: ㄱ, ㄴ
    - text: ㄴ, ㄷ
      correct: true
    - text: ㄱ, ㄴ, ㄷ

- year: "2026"
  no: "17"
  type: choice
  question: |
    사기·강박에 의한 의사표시에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙 - 의사표시·사기·강박
  explanation: |
    ③ 강박이 되려면 불법적으로 해악을 고지하여 공포를 느끼게 해야 한다. 해악의 고지 없이 각서에 서명·날인하라고 강력히 요구한 것만으로는 강박이 아니다.
  options:
    - text: 사기에 의한 매매계약의 취소는 상대방 있는 단독행위이다.
    - text: 강박에 의하여 의사결정의 자유가 완전히 박탈된 상태에서 이루어진 의사표시는 무효이다.
    - text: 어떤 해악의 고지가 없이 단지 각서에 서명·날인할 것을 강력히 요구한 것만으로도 강박에 해당한다.
      correct: true
    - text: 사기에 의한 의사표시에서 상대방에 대한 고지의무가 없다면 침묵과 같은 부작위는 의사결정의 불법적인 간섭이 아니다.
    - text: 기망행위가 불법행위를 구성하는 경우, 사기에 의한 의사표시를 취소하지 않더라도 불법행위에 따른 손해배상을 청구할 수 있다.

- year: "2026"
  no: "18"
  type: choice
  question: |
    대리에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙 - 대리
  explanation: |
    ⑤ 채권양도의 통지는 양도인이 해야 하지만, 양수인이 양도인의 위임을 받아 대리인으로서 한 통지도 효력이 있다.
  options:
    - text: 임의대리인은 본인의 승낙이 있거나 부득이한 사유있는 때가 아니면 복대리인을 선임하지 못한다.
    - text: 채무자의 법정대리인이 채무자를 위하여 채무를 이행하는 경우, 법정대리인의 고의나 과실은 채무자의 고의나 과실로 본다.
    - text: 매매계약의 체결과 이행에 관하여 포괄적으로 대리권을 수여받은 대리인은 특별한 사정이 없는 한 상대방에 대하여 약정된 매매대금지급기일을 연기하여 줄 권한도 가진다.
    - text: 재산을 관리하는 후견인에 대한 제한능력자의 권리는 그가 능력자가 되거나 후임 법정대리인이 취임한 때부터 6개월 내에는 소멸시효가 완성되지 않는다.
    - text: 채권양도의 통지는 양도인이 해야 하므로 양수인이 양도인의 대리인으로서 채권양도의 통지에 관한 위임을 받았더라도 양수인에 의한 양도통지는 효력이 없다.
      correct: true

- year: "2026"
  no: "19"
  type: choice
  question: |
    甲은 乙 소유의 X토지에 관하여 乙을 대리하여 丙과 매매계약을 체결하였으나, 甲에게는 대리권이 없고 표현대리가 성립하지 않았다. 이에 관한 설명으로 옳은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙 - 대리·무권대리
  explanation: |
    ④ 丙의 철회가 효력이 없다고 다투려면 丙이 악의였다는 사실을 본인 乙이 증명해야 한다.
    ① 최고권은 악의의 상대방에게도 인정된다(제131조).
    ② 추인은 무권대리행위가 있음을 알고 해야 한다.
    ③ 철회권은 선의의 상대방에게만 인정되고 본인이나 대리인에게 행사한다(제134조).
    ⑤ 추인을 대리인에게 한 경우 상대방이 그 사실을 알지 못하면 상대방에게 대항하지 못한다(제132조).
  options:
    - text: 계약 체결 당시 甲의 무권대리에 대하여 악의인 丙은 乙에 대하여 추인 여부의 확답을 최고할 수 없다.
    - text: 甲의 무권대리행위가 있음을 乙이 알지 못한 상태에서 이루어진 乙의 甲에 대한 추인은 효력이 있다.
    - text: 계약 체결 당시 甲의 무권대리에 대하여 악의인 丙은 甲에 대하여 계약을 철회할 수 있다.
    - text: 丙이 乙을 상대로 계약을 철회할 때 甲에게 대리권이 없음에 대하여 丙이 악의라는 사실은 乙이 증명해야 한다.
      correct: true
    - text: 乙이 甲에 대하여 무권대리행위를 추인한 경우에는 丙이 그 추인 사실을 알지 못하더라도 乙은 丙에게 추인의 효과를 주장할 수 있다.

- year: "2026"
  no: "20"
  type: choice
  question: |
    법률행위의 무효에 관한 설명으로 옳은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙 - 법률행위 무효
  explanation: |
    ② 무효인 법률행위에서는 채무가 생기지 않으므로 채무불이행으로 인한 손해배상도 청구할 수 없다.
    ① 강행법규 위반으로 무효인 행위에는 표현대리가 적용되지 않는다.
    ③ 강행법규 위반을 이유로 무효를 주장하는 것은 특별한 사정이 없는 한 신의칙에 반하지 않는다.
    ④ 사용·수익 권능을 배제하고 채권담보만을 위하여 설정한 전세권은 물권법정주의에 반하여 무효다.
    ⑤ 처분한 공유자의 지분 범위에서는 유효한 등기다.
  options:
    - text: 대리행위가 강행법규에 위반하여 무효인 경우에도 표현대리가 성립할 수 있다.
    - text: 통정허위표시로서 무효인 법률행위에서는 그 무효인 법률행위에 따른 법률효과를 침해하는 것처럼 보이는 채무불이행이 있어도 그에 따른 손해배상을 청구할 수 없다.
      correct: true
    - text: 법령에 위반되어 무효임을 알면서 법률행위를 한 자가 강행법규 위반을 이유로 그 무효를 주장하는 것은 특별한 사정이 없는 한 신의칙에 반한다.
    - text: 전세목적물에 대한 사용·수익 권능을 배제하고 채권담보만을 위해 설정한 전세권설정등기도 유효하다.
    - text: 공유자 중 1인이 다른 공유자의 동의없이 공유 토지를 매도하여 타인 명의로 소유권이전등기가 마쳐졌다면 그 등기는 전부 무효이다.

- year: "2026"
  no: "21"
  type: choice
  question: |
    의사표시의 효력발생에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙 - 의사표시·효력발생
  explanation: |
    ① 통지를 발송한 뒤 사망하거나 제한능력자가 되어도 의사표시의 효력에는 영향이 없다(제111조 제2항).
    ② 제113조, ③ 제528조 제1항, ④ 제533조의 내용이다.
  options:
    - text: 의사표시자가 그 통지를 발송한 후 도달 전에 사망하면 그 의사표시는 효력을 잃는다.
      correct: true
    - text: 표의자가 과실없이 상대방 또는 그 소재를 알 수 없는 경우에는 의사표시의 공시송달을 할 수 있다.
    - text: 승낙의 기간을 정한 계약의 청약은 특별한 사정이 없는 한 청약자가 그 기간 내에 승낙의 통지를 받지 못한 때에는 그 효력을 잃는다.
    - text: 당사자 사이에 동일한 내용의 청약이 상호교차된 경우에는 두 청약이 상대방에게 도달한 때에 계약이 성립한다.
    - text: 내용증명 우편물이 발송되고 달리 반송되지 아니하였다면 특별한 사정이 없는 한 그 무렵에 송달된 것으로 보아야 한다.

- year: "2026"
  no: "22"
  type: choice
  question: |
    조건부 법률행위에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙 - 조건·기한
  explanation: |
    ③ 조건을 붙이려는 의사는 외부에 표시되어야 한다. 표시되지 않으면 법률행위의 동기일 뿐 조건이 아니다.
    ① 상계의 의사표시에는 조건이나 기한을 붙이지 못한다(제493조 제1항).
  options:
    - text: 상계의 의사표시에는 특별한 사정이 없는 한 조건을 붙이지 못한다.
    - text: 조건의 성취가 미정한 권리도 일반규정에 의하여 담보로 할 수 있다.
    - text: 조건은 법률행위의 부관이므로 조건을 붙이고자 하는 의사가 외부에 표시되지 않더라도 조건이 된다.
      correct: true
    - text: 법률행위가 정지조건부 법률행위에 해당한다는 사실은 그 법률효과의 발생을 다투려는 자에게 증명책임이 있다.
    - text: 조건의 내용 자체가 불법적인 것이어서 무효인 경우, 특별한 사정이 없는 한 조건부 법률행위 전부가 무효로 된다.

- year: "2026"
  no: "23"
  type: choice
  question: |
    소멸시효의 기산점에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙 - 소멸시효
  explanation: |
    ④ 부당이득반환채권은 기한의 정함이 없는 채권으로, 성립과 동시에 행사할 수 있으므로 성립한 때부터 소멸시효가 진행한다. 이행을 청구받은 때는 이행지체가 되는 시점이다.
  options:
    - text: 선택채권은 선택권을 행사할 수 있을 때부터 소멸시효가 진행한다.
    - text: 정지조건부권리는 조건이 성취되지 않은 동안은 소멸시효가 진행하지 않는다.
    - text: 채무불이행으로 인한 손해배상청구권의 소멸시효는 특별한 사정이 없는 한 채무를 불이행한 때부터 진행한다.
    - text: 부당이득반환채무는 기한의 정함이 없는 채무로서 채권자가 이행을 청구한 때 변제기가 도래하므로 이때부터 소멸시효가 진행한다.
      correct: true
    - text: 확정기한부채무의 기한이 도래한 후 당사자가 기한을 유예하기로 합의한 경우, 소멸시효는 변경된 이행기가 도래한 때부터 다시 진행한다.

- year: "2026"
  no: "24"
  type: choice
  question: |
    3년의 단기소멸시효에 걸리지 않는 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 총칙 - 소멸시효
  explanation: |
    ③ 지연손해금은 이자가 아니라 손해배상금이므로 3년의 단기소멸시효(제163조 제1호)가 적용되지 않는다.
    ① 공사대금채권, ② 매월 지급하는 관리비채권, ④ 상인이 판매한 상품의 대가, ⑤ 공사대금채권을 담보하기 위한 저당권설정청구권은 3년이다.
  options:
    - text: 도급받은 공사의 공사대금채권
    - text: 매월 지급하는 아파트 관리비채권
    - text: 금전채무의 이행지체로 발생한 3개월 분의 지연손해금채권
      correct: true
    - text: 상인이 판매한 상품의 대가채권
    - text: 공사대금채권을 담보하기 위한 수급인의 저당권설정청구권

- year: "2026"
  no: "25"
  type: choice
  question: |
    물권적 청구권에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 물권법 - 소유권·물권적 청구권
  explanation: |
    ④ 저당권은 목적물을 점유하는 권리가 아니므로 저당권자가 자신에게 반환하라고 청구할 수는 없다. 원래의 설치 장소로 되돌려 놓을 것을 청구할 수 있다.
    ① 미등기건물의 매수인은 매도인을 대위하여 청구할 수 있을 뿐이다.
  options:
    - text: 미등기건물의 매수인은 등기를 하지 않는 한 그 건물의 불법점유자에 대해 직접 소유권에 기한 반환청구권을 행사할 수 없다.
    - text: 소유권에 기한 방해배제청구권에서 방해란 현재에도 지속되고 있는 침해를 의미한다.
    - text: 지상권을 설정한 토지소유자는 불법점유자에 대하여 물권적 청구권을 행사할 수 있다.
    - text: 저당권자는 저당목적물에서 임의로 분리·반출된 물건을 자신에게 반환할 것을 청구할 수 있다.
      correct: true
    - text: 민법 제205조 제2항이 정한 점유물방해제거청구권의 행사를 위한 ‘1년의 제척기간’은 출소기간이다.

- year: "2026"
  no: "26"
  type: choice
  question: |
    甲은 그 소유의 X건물을 乙에게 매도하고, 乙은 소유권이전등기를 받기 전에 丙과 X에 관하여 매매계약을 체결하였다. 이에 관한 설명으로 옳지 않은 것을 모두 고른 것은? (다툼이 있으면 판례에 따름)

    ㄱ. 甲·乙·丙 사이에 중간생략등기의 합의가 있는 경우, 甲의 乙에 대한 등기의무는 소멸한다.
    ㄴ. 甲·乙·丙 사이에 중간생략등기의 합의가 없더라도, 丙은 乙을 대위하여 甲을 상대로 직접 자신에게 소유권이전등기를 할 것을 청구할 수 있다.
    ㄷ. 乙이 甲에게 갖는 소유권이전등기청구권을 丙에게 양도한 경우, 乙의 甲에 대한 그 등기청구권의 양도 통지만으로도 丙은 甲에게 대항할 수 있다.
  reference: 민법 | 물권법 - 등기
  explanation: |
    모두 옳지 않다.
    ㄱ 중간생략등기의 합의가 있어도 甲의 乙에 대한 등기의무는 소멸하지 않는다.
    ㄴ 합의가 없으면 丙은 乙을 대위하여 甲에게 乙 앞으로 등기를 이전하라고 청구할 수 있을 뿐이다.
    ㄷ 매매로 인한 소유권이전등기청구권의 양도는 양도 통지만으로 대항할 수 없고 甲의 동의나 승낙이 있어야 한다.
  options:
    - text: ㄴ
    - text: ㄱ, ㄴ
    - text: ㄱ, ㄷ
    - text: ㄴ, ㄷ
    - text: ㄱ, ㄴ, ㄷ
      correct: true

- year: "2026"
  no: "27"
  type: choice
  question: |
    부동산의 점유취득시효에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 물권법 - 취득시효
  explanation: |
    ③ 가압류는 점유상태를 깨뜨리는 것이 아니므로 취득시효의 중단사유가 되지 않는다.
    ④ 시효완성 후 행정재산이 되면 시효취득의 대상이 될 수 없어 이전등기를 청구할 수 없다.
  options:
    - text: 1필 토지의 일부분에 대한 시효취득도 인정될 수 있다.
    - text: 성명불상자의 소유물에 대하여도 시효취득이 인정된다.
    - text: 취득시효 목적물이 가압류되면 취득시효의 진행은 중단된다.
      correct: true
    - text: 국유재산 중 일반재산이 시효완성 후 행정재산이 된 경우, 시효완성을 원인으로 한 소유권이전등기를 청구할 수 없다.
    - text: 시효이익의 포기는 특별한 사정이 없는 한 취득시효완성 당시의 진정한 소유자에 대하여 하여야 한다.

- year: "2026"
  no: "28"
  type: choice
  question: |
    지상권에 관한 설명으로 옳은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 물권법 - 지상권
  explanation: |
    ④ 토지를 사용할 권리를 가진 제3자가 있으면 그 권리자의 승낙이 있어야 구분지상권을 설정할 수 있다(제289조의2 제2항).
    ① 갱신청구권은 형성권이 아니라 청구권이다. 형성권은 갱신이 거절된 때의 지상물매수청구권이다(제283조).
    ② 건물이 멸실되어도 지상권은 존속한다.
    ③ 지상권이 저당권의 목적이면 혼동으로 소멸하지 않는다(제191조 제1항 단서).
    ⑤ 30년은 최단기간이고 최장기간의 제한은 없다(제280조).
  options:
    - text: 지상권자의 지상권갱신청구권은 형성권이다.
    - text: 기존건물의 소유를 목적으로 설정된 지상권은 그 건물이 멸실되면 소멸한다.
    - text: 지상권에 저당권을 설정해 준 지상권자가 지상권의 목적인 토지를 매수하면 지상권은 혼동으로 소멸한다.
    - text: 임차권이 설정된 토지의 소유자는 그 임차권자의 승낙없이 그 토지 위에 구분지상권을 설정할 수 없다.
      correct: true
    - text: 석조 건물의 소유를 목적으로 하는 지상권의 존속기간은 최장 30년으로 제한된다.

- year: "2026"
  no: "29"
  type: choice
  question: |
    지역권에 관한 설명으로 옳지 않은 것은?
  reference: 민법 | 물권법 - 지역권
  explanation: |
    ② 토지공유자 1인은 자기 지분에 관하여 지역권을 소멸시키지 못한다(제293조 제1항).
    ① 제292조 제2항, ③ 제297조 제2항, ④ 제294조, ⑤ 제295조 제1항의 내용이다.
  options:
    - text: 지역권은 요역지와 분리하여 양도하거나 다른 권리의 목적으로 할 수 없다.
    - text: 요역지의 공유자 1인은 지분에 관하여 그 토지를 위한 지역권을 소멸시킬 수 있다.
      correct: true
    - text: 동일한 승역지에 수개의 용수지역권이 설정될 수 있다.
    - text: 지역권은 계속되고 표현된 것에 한하여 시효취득할 수 있다.
    - text: 공유자의 1인이 지역권을 취득한 때에는 다른 공유자도 이를 취득한다.

- year: "2026"
  no: "30"
  type: choice
  question: |
    전세권에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 물권법 - 전세권
  explanation: |
    ② 건물전세권의 법정갱신은 법률의 규정에 의한 물권변동이므로 등기하지 않아도 제3자에게 대항할 수 있다(제312조 제4항, 제187조).
    ③ 제309조, ④ 제313조의 내용이다.
  options:
    - text: 전세권의 존속기간이 시작되기 전에 마친 전세권설정등기는 특별한 사정이 없는 한 유효한 것으로 추정된다.
    - text: 건물전세권이 법정갱신된 경우, 전세권자는 이를 등기해야 제3자에게 대항할 수 있다.
      correct: true
    - text: 전세권자는 목적물의 현상을 유지하고 통상의 관리에 필요한 수선을 하여야 한다.
    - text: 전세권의 존속기간을 약정하지 아니한 경우, 각 당사자는 언제든지 상대방에게 전세권의 소멸을 통고할 수 있다.
    - text: 전세권설정자의 목적물의 인도는 전세권의 성립요건이 아니다.

- year: "2026"
  no: "31"
  type: choice
  question: |
    민법상 유치권에 관한 설명으로 옳은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 물권법 - 유치권
  explanation: |
    ① 유치권자는 채권의 변제를 받기 위하여 유치물을 경매할 수 있다(제322조 제1항).
    ② 승낙 없는 임대로는 소유자에게 대항할 수 없다.
    ③ 임대차보증금반환채권은 건물에 관하여 생긴 채권이 아니다.
    ④ 유치권 배제특약은 유효하므로 유치권이 성립하지 않는다.
    ⑤ 점유가 불법행위로 시작되었으면 유치권이 성립하지 않는다(제320조 제2항).
  options:
    - text: 유치권자는 피담보채권을 변제받기 위하여 유치물을 경매할 수 있다.
      correct: true
    - text: 유치권자가 소유자의 승낙없이 유치물을 임대한 경우, 임차인의 점유는 소유자에게 대항할 수 있는 권원에 기한 점유에 해당한다.
    - text: 임대차보증금반환채권은 임차건물에 관하여 생긴 채권이므로 이를 피담보채권으로 하는 유치권이 성립할 수 있다.
    - text: 유치권 배제특약이 있더라도 다른 법정요건이 모두 충족되면 유치권이 성립한다.
    - text: 채권자의 점유가 불법행위로 인한 경우에도 유치권이 성립한다.

- year: "2026"
  no: "32"
  type: choice
  question: |
    저당권에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 물권법 - 저당권
  explanation: |
    ⑤ 저당권설정자인 종전 소유자도 저당권설정계약의 당사자로서 피담보채권의 소멸을 이유로 말소를 청구할 수 있다.
    ① 제361조, ③ 제360조 단서의 내용이다.
  options:
    - text: 저당권은 그 담보한 채권과 분리하여 타인에게 양도하지 못한다.
    - text: 특별한 사정이 없는 한 장래에 발생할 특정의 조건부 채권을 담보하기 위하여도 저당권을 설정할 수 있다.
    - text: 채무불이행으로 인한 지연배상에 대해서는 원본의 이행기일을 경과한 후의 1년분에 한하여 저당권의 효력이 미친다.
    - text: 건물에 대한 저당권의 효력은 특별한 사정이 없는 한 건물의 소유를 목적으로 하는 지상권에도 미친다.
    - text: 저당권이 설정된 후 그 부동산의 소유권이 제3자에게 이전된 경우, 저당권설정자인 종전 소유자는 피담보채권의 소멸을 이유로 저당권설정등기의 말소를 청구할 수 없다.
      correct: true

- year: "2026"
  no: "33"
  type: choice
  question: |
    甲은 그 소유의 특정물 X의 소유권을 乙에게 이전해 줄 채무를 부담하고 있다. 이에 관한 설명으로 옳은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 채권법 - 채무불이행
  explanation: |
    ④ 강제경매 절차가 진행 중이라는 사정만으로는 이행할 수 없게 되었다고 볼 수 없다.
    ① 乙은 특정물 X의 인도를 청구할 수 있을 뿐 현금으로 바꾸어 달라고 할 수 없다.
    ② 특정물채무이므로 같은 종류의 다른 물건으로 이행할 수 없다.
    ③ 甲의 책임 없는 사유로 이행불능이 되면 소유권이전청구권은 소멸한다.
    ⑤ 丁에게 귀책사유가 없으므로 乙은 손해배상을 청구할 수 없다.
  options:
    - text: 乙은 甲에게 X 대신 현금으로 지급할 것을 요구할 수 있다.
    - text: 甲은 乙에게 X 대신 동일한 종류의 물건을 인도하고 채무를 면할 수 있다.
    - text: X가 화재로 소실된 경우, 甲이 귀책사유 없음을 증명해도 乙의 X에 관한 甲에 대한 소유권이전청구권은 소멸하지 않는다.
    - text: 甲의 채권자 丙이 X에 대한 강제경매를 신청하여 그 절차가 진행 중인 경우, 그 사유만으로는 甲의 채무가 이행불능으로 되지 않는다.
      correct: true
    - text: X를 보관하던 甲의 친구 丁이 X를 귀책사유 없이 잃어버린 경우, 乙은 丁에게 손해배상을 청구할 수 있다.

- year: "2026"
  no: "34"
  type: choice
  question: |
    변제에 관한 설명으로 옳은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 채권법 - 변제
  explanation: |
    ① 영수증 소지자에 대한 변제는 변제자가 권한 없음을 알았거나 알 수 있었으면 효력이 없다(제471조).
    ② 변제의 제공만으로는 채권이 소멸하지 않고 채무불이행의 책임을 면할 뿐이다(제461조).
    ③ 이행인수인도 변제할 정당한 이익이 있다.
    ④ 변제와 동시이행관계에 있는 것은 영수증의 교부이고, 채권증서는 변제한 뒤에 반환을 청구할 수 있다.
    ⑤ 제463조는 변제한 채무자의 반환청구를 제한하는 규정이다. 물건의 소유자는 반환을 청구할 수 있다.
  options:
    - text: 영수증 소지자에게 변제 수령권한이 없음을 변제자가 알면서도 변제한 경우에는 변제로서의 효력이 없다.
      correct: true
    - text: 채무자가 변제의 제공을 하면 특별한 사정이 없는 한 채권은 소멸한다.
    - text: 이행인수인은 변제할 정당한 이익이 있는 자에 해당하지 않는다.
    - text: 지명채권증서의 반환과 변제는 동시이행관계에 있다.
    - text: 채무자가 채무의 변제로 타인의 물건을 채권자에게 인도한 경우, 그 물건의 소유자는 채권자에게 그 물건의 반환을 청구하지 못한다.

- year: "2026"
  no: "35"
  type: choice
  question: |
    계약해제에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 채권법 - 계약해제·해지
  explanation: |
    ② 합의해제는 당사자의 합의에 따른 것이므로 법정해제에 관한 민법 제543조 이하의 규정이 원칙적으로 적용되지 않는다.
  options:
    - text: 본래의 채권이 시효로 소멸한 경우, 채권자는 시효완성 전의 그 채권에 대한 채무불이행을 이유로 계약을 해제할 수 없다.
    - text: 계약의 해제에 관한 민법 제543조 이하의 규정은 원칙적으로 합의해제에도 적용된다.
      correct: true
    - text: 토지거래허가구역 내의 토지매매계약이 유동적 무효인 경우, 일방당사자가 허가절차에 협력할 의무를 이행하지 않아도 상대방은 계약을 해제할 수 없다.
    - text: 매수인이 부수적 약정을 위반한 경우, 특별한 사정이 없는 한 매도인은 이를 이유로 계약을 해제할 수 없다.
    - text: 소제기로써 계약해제권을 행사한 후 그 소송을 취하한 경우, 해제권 행사의 효력에는 영향이 없다.

- year: "2026"
  no: "36"
  type: choice
  question: |
    甲은 乙과 乙의 X토지에 관하여 매매대금을 1억 원으로 하는 매매예약을 하면서, 甲만이 예약완결권을 가지고 이를 계약체결일부터 1년 동안 행사할 수 있도록 합의하였다. 이에 관한 설명으로 옳은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 채권법 - 매매·예약
  explanation: |
    ② 예약완결권은 가등기할 수 있다.
    ① 한쪽만 예약완결권을 가지는 것은 일방예약이다. 편무예약은 한쪽이 상대방의 청약을 승낙할 의무를 지는 예약이다.
    ③ 예약완결권은 의사표시만으로 행사하며 대금을 제공할 필요가 없다.
    ④ 1년은 제척기간이므로 X를 점유하고 있어도 기간이 지나면 소멸한다.
    ⑤ 예약완결권도 채권자대위권의 목적이 될 수 있다.
  options:
    - text: 甲과 乙의 예약은 편무예약이다.
    - text: 甲의 예약완결권은 가등기의 대상이 된다.
      correct: true
    - text: 甲이 예약완결권을 행사하려면 乙에게 1억 원을 제공하여야 한다.
    - text: 甲이 X를 이미 인도받아 점유하고 있으면 약정한 1년의 기간이 지나도 예약완결권은 소멸하지 않는다.
    - text: 甲의 예약완결권은 채권자대위권의 목적이 될 수 없다.

- year: "2026"
  no: "37"
  type: choice
  question: |
    甲은 그 소유의 X창고를 乙에게 임대해 주었고, 乙은 甲의 동의를 얻어 丙에게 X를 전대해 주었다. 이에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 채권법 - 임대차·전대차
  explanation: |
    ② 통지가 필요한 것은 임대차가 해지의 통고로 종료된 경우다(제638조). 차임연체로 해지한 경우에는 전차인에게 통지하지 않아도 대항할 수 있다.
    ① 제631조, ③ 제647조의 내용이다.
  options:
    - text: 甲과 乙의 합의로 임대차계약이 종료되어도 丙의 전차인으로서의 권리는 소멸하지 않는다.
    - text: 乙의 차임연체로 甲이 임대차계약을 해지한 경우, 甲이 이를 丙에게 통지하지 않으면 그 해지로써 丙에게 대항할 수 없다.
      correct: true
    - text: 乙과 丙의 전대차가 종료된 경우, 丙은 甲의 동의를 얻어 乙로부터 매수한 부속물의 매수를 甲에게 청구할 수 있다.
    - text: 임대차와 전대차가 모두 종료된 경우, 丙은 X를 甲에게 직접 인도하면 乙에 대한 인도의무를 면한다.
    - text: 丙이 甲에게 직접 부담하는 의무는 甲과 乙의 임대차상의 의무와 乙과 丙의 전대차상의 의무 중 작은 것을 한도로 한다.

- year: "2026"
  no: "38"
  type: choice
  question: |
    도급에 관한 설명으로 옳지 않은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 채권법 - 도급
  explanation: |
    ⑤ 도급인이 공사대금을 지급하기 어려운 현저한 사유가 있으면 수급인은 불안의 항변(제536조 제2항)으로 공사 완공의무의 이행을 거절할 수 있다.
    ② 제674조 제1항의 내용이다.
  options:
    - text: 수급인이 미리 계약을 이행하지 아니할 의사를 표시한 경우, 도급인은 최고 없이 그 계약을 해제할 수 있다.
    - text: 도급인이 파산선고를 받은 때에는 파산관재인은 도급계약을 해제할 수 있다.
    - text: 도급인의 하자보수에 갈음한 손해배상청구권은 하자가 발생하여 보수가 필요하게 된 시점에서 성립한다.
    - text: 하자확대손해로 인한 수급인의 손해배상채무와 도급인의 공사대금채무는 동시이행관계에 있다.
    - text: 도급인이 공사대금을 지급하기 곤란한 현저한 사유가 있더라도 수급인은 그 사유를 이유로 공사 완공의무를 거절할 수 없다.
      correct: true

- year: "2026"
  no: "39"
  type: choice
  question: |
    부당이득의 반환에 관한 설명으로 옳은 것은? (다툼이 있으면 판례에 따름)
  reference: 민법 | 채권법 - 부당이득
  explanation: |
    ③ 토지소유자가 독점적·배타적 사용수익권을 포기하고 공중의 이용에 제공했다면 그로 인한 손해가 없으므로 점유자에게 부당이득반환을 청구할 수 없다.
    ① 도의관념에 적합한 비채변제는 반환을 청구하지 못한다(제744조).
    ② 채무 없음을 알고 변제했으면 반환을 청구하지 못한다(제742조).
    ④ 무효인 명의신탁약정에 따른 등기라는 이유만으로 불법원인급여가 되지는 않는다.
    ⑤ 도박채무를 위하여 양도담보 명목으로 한 소유권이전등기는 불법원인급여에 해당한다.
  options:
    - text: 채무없는 자가 착오로 변제한 경우, 그 변제가 도의관념에 적합한 때에도 반환을 청구할 수 있다.
    - text: 변제자가 채무없음을 알고 이를 변제한 때에는 그 반환을 청구할 수 있다.
    - text: 토지소유자가 독점적·배타적 사용수익권을 포기하여 공중(公衆)의 이용에 제공한 경우, 토지의 점유자를 상대로 부당이득반환을 청구할 수 없다.
      correct: true
    - text: 무효인 명의신탁약정에 의해 명의수탁자 명의의 등기가 마쳐진 경우, 이는 불법원인급여에 해당한다.
    - text: 도박채무에 대하여 양도담보의 명목으로 소유권이전등기를 해주는 것은 불법원인급여에 해당하지 않는다.

- year: "2026"
  no: "40"
  type: choice
  question: |
    甲은 집 근처 골목에서 乙, 丙, 丁으로부터 폭행을 당하여 100만 원의 손해를 입었다. 이때, 乙은 망을 보는 역할을 하였고, 丙과 丁이 주도적으로 폭행을 하였다. 이에 관한 설명으로 옳은 것을 모두 고른 것은? (다툼이 있으면 판례에 따름)

    ㄱ. 甲은 乙에게 100만 원의 손해배상을 청구할 수 있다.
    ㄴ. 乙이 12세의 미성년자인 경우, 乙의 학교선생님은 법정감독의무자로서 감독자책임을 진다.
    ㄷ. 丁이 甲에게 100만 원을 지급한 때에는 그 지급 시부터 乙과 丙에 대한 구상권의 소멸시효가 기산한다.
  reference: 민법 | 채권법 - 불법행위
  explanation: |
    ㄱ 망을 본 乙도 공동불법행위자이므로 손해 전부를 연대하여 배상한다(제760조).
    ㄷ 공동불법행위자의 구상권은 현실로 배상금을 지급한 때 발생하고 그때부터 소멸시효가 진행한다.
    ㄴ 법정감독의무자는 친권자 등이고, 학교 교사는 법정감독의무자에 갈음하여 감독하는 대리감독자다(제755조 제2항).
  options:
    - text: ㄱ
    - text: ㄴ
    - text: ㄱ, ㄷ
      correct: true
    - text: ㄴ, ㄷ
    - text: ㄱ, ㄴ, ㄷ
`,M3=`- year: "2026"
  no: "1"
  type: choice
  question: |
    주택법령상 간선시설에 관한 설명으로 옳은 것은? (단, 사업주체가 주택건설사업계획 또는 대지조성사업계획에 포함하여 설치하려는 경우가 아님을 전제로 함)
  reference: 주택관리관계법규(객관식) - 주택법
  explanation: |
    ⑤ 특별한 사유로 사용검사일까지 설치를 완료하지 못하면 사업주체가 자기부담으로 설치하고 설치의무자에게 비용의 상환을 요구할 수 있다(주택법 제28조 제7항).
    ① 도로 및 상하수도시설의 설치의무자는 지방자치단체다. 국가는 우체통을 설치한다.
    ② 단독주택은 100호 이상이다.
    ③ 주차장은 간선시설이 아니다.
    ④ 리모델링은 늘어나는 세대수가 100세대 이상인 경우다(시행령 제39조 제1항).
  options:
    - text: 도로 및 상하수도시설을 설치해야 하는 경우 설치의무자는 국가이다.
    - text: 단독주택 50호 이상의 주택건설사업을 시행하는 경우 간선시설을 설치해야 한다.
    - text: 간선시설이란 도로·상하수도·주차장·가스시설·통신시설·지역난방시설을 말한다.
    - text: 늘어나는 세대수가 50세대 이상인 공동주택 리모델링을 하는 경우 간선시설을 설치해야 한다.
    - text: 간선시설 설치의무자가 「주택법」이 정한 기간까지 간선시설의 설치를 완료하지 못할 특별한 사유가 있는 경우 사업주체가 그 간선시설을 자기부담으로 설치하고 간선시설 설치의무자에게 그 비용의 상환을 요구할 수 있다.
      correct: true

- year: "2026"
  no: "2"
  type: choice
  question: |
    주택법령상 리모델링주택조합 조합원의 자격이 있는 자를 모두 고른 것은?

    ㄱ. 「주택법」 제15조에 따른 사업계획승인을 받아 건설한 공동주택의 소유자
    ㄴ. 복리시설을 함께 리모델링하는 경우에는 해당 복리시설의 소유자
    ㄷ. 「건축법」 제11조에 따른 건축허가를 받아 분양을 목적으로 건설한 공동주택의 소유자
    ㄹ. 「건축법」 제11조에 따른 건축허가를 받아 분양을 목적으로 건설한 공동주택에 공동주택 외의 시설이 있는 경우 해당 시설의 소유자
  reference: 주택관리관계법규(객관식) - 주택법
  explanation: |
    ㄱ, ㄴ, ㄷ, ㄹ 모두 리모델링주택조합의 조합원이 될 수 있다(주택법 시행령 제21조 제1항 제3호).
    건축허가를 받아 분양을 목적으로 건설한 건축물에 공동주택 외의 시설이 있으면 그 시설의 소유자도 포함된다.
  options:
    - text: ㄱ, ㄷ
    - text: ㄴ, ㄹ
    - text: ㄱ, ㄴ, ㄷ
    - text: ㄴ, ㄷ, ㄹ
    - text: ㄱ, ㄴ, ㄷ, ㄹ
      correct: true

- year: "2026"
  no: "3"
  type: choice
  question: |
    주택법령상 모집주체와 주택조합 가입 신청자가 주택조합 가입에 관한 계약서를 작성할 때 포함해야 하는 사항이 아닌 것은?
  reference: 주택관리관계법규(객관식) - 주택법
  explanation: |
    ① 시공 상태 확인 등 시공관리에 관한 사항은 감리자에 대한 실태점검 항목이다(시행령 제53조).
    ③, ④는 주택법 제11조의3 제8항에, ②, ⑤는 같은 항 제6호에 따른 시행령 제24조의3에 계약서에 포함할 사항으로 정해져 있다.
  options:
    - text: 시공 상태 확인 등 시공관리에 관한 사항
      correct: true
    - text: 업무대행자가 선정된 경우 대행 수수료에 관한 사항
    - text: 분담금 등 각종 비용의 납부예정금액, 납부시기 및 납부방법
    - text: 조합원 탈퇴 및 환급의 방법, 시기 및 절차
    - text: 사업비가 증액될 경우 조합원이 추가 분담금을 납부할 수 있다는 사항

- year: "2026"
  no: "4"
  type: choice
  question: |
    주택법령상 주택건설공사에 대한 감리자에 관한 설명으로 옳은 것은?
  reference: 주택관리관계법규(객관식) - 주택법
  explanation: |
    ① 시행령 제52조의2 제1항의 내용이다.
    ② 위반 사항은 지체 없이 시공자와 사업주체에게 시정하도록 통지하고, 7일 이내에 사업계획승인권자에게 보고한다(제44조 제3항).
    ③ 공사가 지연된 경우 대책의 검토와 이행 여부의 확인도 감리자의 업무다(시행령 제49조 제1항).
    ④ 다른 법률에 따른 감리자에게 공정 보고 및 시정을 요구할 수 있다(제45조 제3항).
    ⑤ 실태점검은 사업주체가 아니라 사업계획승인권자가 할 수 있고, 업무 소홀이 확인되면 시정명령이나 감리자 교체를 한다(제48조).
  options:
    - text: 감리자는 감리업무 수행을 위하여 필요한 경우에는 주택건설공사의 수급인(하수급인 포함)에게 수급인의 건설기술인 배치에 관한 자료의 제공을 요청할 수 있다.
      correct: true
    - text: 감리자는 업무를 수행하면서 위반 사항을 발견하였을 때에는 7일 이내에 시공자 및 사업주체에게 위반 사항을 시정할 것을 통지하여야 한다.
    - text: 예정공정표보다 공사가 지연된 경우 대책의 검토는 감리자의 업무에 해당하지 않는다.
    - text: 감리자는 다른 법률에 따른 감리자에게 공정 보고 및 시정을 요구할 수 없다.
    - text: 사업주체는 감리자를 대상으로 실태점검을 실시해야 하고, 그 결과에 따라 감리업무의 소홀이 확인된 경우에는 감리자 교체를 하여야 한다.

- year: "2026"
  no: "5"
  type: choice
  question: |
    주택법령상 사업주체가 주택법 제54조(주택의 공급)에 따라 공공택지에서 일반인에게 공급하는 공동주택인 경우 분양가상한제가 적용되는 주택은?
  reference: 주택관리관계법규(객관식) - 주택법
  explanation: |
    ② 관광특구에서는 층수가 50층 이상이거나 높이가 150미터 이상이어야 분양가상한제가 적용되지 않는다. 30층, 100미터는 이에 미치지 못하므로 적용된다.
    ①, ③, ④, ⑤는 분양가상한제를 적용하지 않는 주택이다(주택법 제57조 제2항).
  options:
    - text: 도시형 생활주택
    - text: 「관광진흥법」 제70조제1항 또는 제2항에 따라 지정된 관광특구에서 건설·공급하는 공동주택으로서 해당 건축물의 층수가 30층이면서 높이가 100미터인 경우
      correct: true
    - text: 「도시 및 주거환경정비법」 제2조제2호가목에 따른 주거환경개선사업에서 건설·공급하는 주택
    - text: 「도시재생 활성화 및 지원에 관한 특별법」에 따른 주거재생혁신지구에서 시행하는 혁신지구재생사업에서 건설·공급하는 주택
    - text: 「공공주택 특별법」 제2조제3호마목에 따른 도심 공공주택 복합사업에서 건설·공급하는 주택

- year: "2026"
  no: "6"
  type: choice
  question: |
    공동주택관리법령상 의무관리대상 공동주택의 관리비 항목에 해당하는 것은?
  reference: 주택관리관계법규(객관식) - 공동주택관리법
  explanation: |
    ② 소독비는 관리비 항목이다(시행령 제23조 제1항).
    전기료, 가스사용료, 입주자대표회의 운영경비, 선거관리위원회 운영경비는 관리비가 아니라 사용료 등에 해당한다(같은 조 제3항).
  options:
    - text: 전기료
    - text: 소독비
      correct: true
    - text: 가스사용료
    - text: 입주자대표회의 운영경비
    - text: 선거관리위원회 운영경비

- year: "2026"
  no: "7"
  type: choice
  question: |
    공동주택관리법상 하자심사·분쟁조정위원회(이하 “하자분쟁조정위원회”라 한다)에 관한 설명으로 옳은 것은?
  reference: 주택관리관계법규(객관식) - 공동주택관리법
  explanation: |
    ② 하자 여부 판정 또는 분쟁조정을 다루는 분과위원회는 9명 이상 15명 이하의 위원으로 구성한다(제40조 제3항).
    ① 위원은 위원장을 포함하여 60명 이내다.
    ③ 위원장과 분과위원장은 국토교통부장관이 임명한다.
    ④ 소위원회는 3명 이상 5명 이하의 위원으로 구성할 수 있다.
    ⑤ 위원의 임기는 2년이고 연임할 수 있다.
  options:
    - text: 하자분쟁조정위원회는 위원장 1명을 포함한 50명 이내의 위원으로 구성하며, 위원장은 상임으로 한다.
    - text: 하자 여부 판정 또는 분쟁조정을 다루는 분과위원회는 하자분쟁조정위원회의 위원장이 지명하는 9명 이상 15명 이하의 위원으로 구성한다.
      correct: true
    - text: 위원장 및 분과위원회의 위원장은 시·도지사가 임명한다.
    - text: 위원장은 분과위원회별로 사건의 심리 등을 위하여 전문분야 등을 고려하여 5명 이상 9명 이하의 위원으로 소위원회를 구성할 수 있다.
    - text: 위원장과 공무원이 아닌 위원의 임기는 2년으로 하되 연임할 수 없으며, 보궐위원의 임기는 전임자의 남은 임기로 한다.

- year: "2026"
  no: "8"
  type: choice
  question: |
    공동주택관리법령상 주택관리업에 관한 설명으로 옳지 않은 것은?
  reference: 주택관리관계법규(객관식) - 공동주택관리법
  explanation: |
    ③ 관리비·사용료와 장기수선충당금을 용도 외의 목적으로 사용한 경우는 등록말소 사유가 아니라 1년 이내의 영업정지를 명하여야 하는 사유다(제53조 제1항 제8호).
    ① 제52조 제1항, ② 시행령 제66조, ④ 제52조 제2항, ⑤ 제52조 제3항의 내용이다.
  options:
    - text: 주택관리업을 하려는 자는 시장·군수·구청장에게 등록하여야 하며, 등록 사항이 변경되는 경우에는 변경신고를 하여야 한다.
    - text: 주택관리업자는 관리하는 공동주택에 배치된 주택관리사등이 해임 그 밖의 사유로 결원이 된 때에는 그 사유가 발생한 날부터 15일 이내에 새로운 주택관리사등을 배치하여야 한다.
    - text: 시장·군수·구청장은 주택관리업자가 관리비·사용료와 장기수선충당금을 「공동주택관리법」에 따른 용도 외의 목적으로 사용한 경우에는 그 등록을 말소하여야 한다.
      correct: true
    - text: 등록을 한 주택관리업자는 그 등록이 말소된 후 2년이 지나지 아니한 때에는 다시 등록할 수 없다.
    - text: 주택관리업을 등록하려는 자는 자본금(법인이 아닌 경우 자산평가액을 말한다)이 2억원 이상이어야 한다.

- year: "2026"
  no: "9"
  type: choice
  question: |
    공동주택관리법령상 중앙 공동주택관리 분쟁조정위원회(이하 “중앙분쟁조정위원회”라 한다)에 관한 설명으로 옳지 않은 것은?
  reference: 주택관리관계법규(객관식) - 공동주택관리법
  explanation: |
    ③ 공동주택의 리모델링에 관한 사항도 분쟁조정위원회의 심의·조정 사항이다(제71조 제2항 제5호).
    ④ 지방분쟁조정위원회가 설치되지 않은 시·군·구의 분쟁은 중앙분쟁조정위원회가 맡는다(제72조 제1항).
  options:
    - text: 중앙분쟁조정위원회를 구성할 때에는 성별을 고려하여야 한다.
    - text: 중앙분쟁조정위원회는 조정을 효율적으로 하기 위하여 필요하다고 인정하면 해당 사건들을 분리하거나 병합할 수 있다.
    - text: 공동주택의 리모델링에 관한 사항은 중앙분쟁조정위원회의 심의·조정 사항이 아니다.
      correct: true
    - text: 중앙분쟁조정위원회는 시·군·구에 지방 공동주택관리 분쟁조정위원회가 설치되지 아니한 경우 해당 시·군·구 관할 분쟁을 심의·조정한다.
    - text: 중앙분쟁조정위원회는 위원장 1명을 포함한 15명 이내의 위원으로 구성한다.

- year: "2026"
  no: "10"
  type: choice
  question: |
    건축법령상 대지를 조성하기 위한 공작물을 축조(건축물과 분리하여 축조하는 것)할 때 신고를 해야 하는 공작물에 해당하는 것은? (단, 특례와 조례는 고려하지 않음)
  reference: 주택관리관계법규(객관식) - 건축법
  explanation: |
    ④ 높이 2미터를 넘는 옹벽 또는 담장은 신고해야 하므로 3미터의 담장이 해당한다(건축법 시행령 제118조 제1항).
    신고 기준은 굴뚝 6미터, 장식탑 4미터, 고가수조 8미터, 골프연습장 등의 철탑 6미터를 넘는 경우이므로 나머지는 모두 기준에 미치지 못한다.
  options:
    - text: 높이 5미터의 굴뚝
    - text: 높이 3미터의 장식탑
    - text: 높이 7미터의 고가수조
    - text: 높이 3미터의 담장
      correct: true
    - text: 높이 5미터의 골프연습장 등의 운동시설을 위한 철탑

- year: "2026"
  no: "11"
  type: choice
  question: |
    건축법령상 시설군과 건축물의 용도(세부 용도)의 연결이 옳지 않은 것은?
  reference: 주택관리관계법규(객관식) - 건축법
  explanation: |
    ② 운수시설은 산업 등 시설군에 속한다. 자동차 관련 시설군에는 자동차 관련 시설만 있다(건축법 시행령 제14조 제5항).
  options:
    - text: 산업 등 시설군 - 묘지 관련 시설
    - text: 자동차 관련 시설군 - 운수시설
      correct: true
    - text: 문화집회시설군 - 위락시설
    - text: 전기통신시설군 - 발전시설
    - text: 주거업무시설군 - 국방·군사시설

- year: "2026"
  no: "12"
  type: choice
  question: |
    건축법상 건축허가를 받으면 의제되는 허가 등이 아닌 것은?
  reference: 주택관리관계법규(객관식) - 건축법
  explanation: |
    ⑤ 의제되는 것은 도시공원의 설치허가가 아니라 「도시공원 및 녹지 등에 관한 법률」 제24조에 따른 도시공원의 점용허가다(건축법 제11조 제5항 제20호).
  options:
    - text: 「농지법」 제34조에 따른 농지전용허가
    - text: 「전기안전관리법」 제8조에 따른 자가용전기설비 공사계획의 인가
    - text: 「소음·진동관리법」 제8조에 따른 소음·진동 배출시설 설치의 허가
    - text: 「가축분뇨의 관리 및 이용에 관한 법률」 제11조에 따른 배출시설 설치허가
    - text: 「도시공원 및 녹지 등에 관한 법률」 제19조에 따른 도시공원의 설치허가
      correct: true

- year: "2026"
  no: "13"
  type: choice
  question: |
    건축법령상 건축물의 대수선에 해당하지 않는 것은? (단, 증축·개축 또는 재축에 해당하지 아니하는 것을 전제로 함)
  reference: 주택관리관계법규(객관식) - 건축법
  explanation: |
    ① 내력벽은 증설 또는 해체하거나 벽면적을 30제곱미터 이상 수선 또는 변경해야 대수선이다(건축법 시행령 제3조의2). 20제곱미터는 해당하지 않는다.
    ② 기둥은 세 개 이상 수선하면 대수선이고, ③ 특별피난계단의 해체, ④·⑤ 세대 간·가구 간 경계벽의 증설·해체·수선·변경도 대수선이다.
  options:
    - text: 내력벽의 벽면적을 20제곱미터 변경하는 것
      correct: true
    - text: 기둥을 세 개 수선하는 것
    - text: 특별피난계단을 해체하는 것
    - text: 다세대주택의 세대 간 경계벽을 수선하는 것
    - text: 다가구주택의 가구 간 경계벽을 증설하는 것

- year: "2026"
  no: "14"
  type: choice
  question: |
    시설물의 안전 및 유지관리에 관한 특별법상 시·도지사가 안전진단전문기관 또는 안전점검전문기관의 등록을 반드시 취소하여야 하는 경우에 해당하지 않는 것은?
  reference: 주택관리관계법규(객관식) - 시설물의 안전 및 유지관리에 관한 특별법
  explanation: |
    ④ 최근 2년간 시정명령을 두 차례 받고 새로 시정명령 사유가 발생한 경우는 등록을 취소하거나 1년 이내의 영업정지를 명할 수 있는 사유다(제31조 제1항 제12호).
    ①, ②, ③, ⑤는 등록을 반드시 취소하여야 한다.
  options:
    - text: 최근 2년 이내에 두 번의 영업정지처분을 받고 다시 영업정지처분에 해당하는 행위를 한 경우
    - text: 영업정지처분을 받고 그 영업정지기간 중 안전점검등 또는 성능평가의 대행계약을 새로 체결한 경우
    - text: 「시설물의 안전 및 유지관리에 관한 특별법」 제30조(명의대여의 금지 등)를 위반하여 타인에게 자기의 명칭 또는 상호를 사용하게 하거나 그 등록증을 대여한 경우
    - text: 최근 2년간 「시설물의 안전 및 유지관리에 관한 특별법」 제35조(시정명령)에 따른 시정명령을 두 차례 받고 새로 시정명령에 해당하는 사유가 발생한 경우
      correct: true
    - text: 국토교통부장관, 주무부처의 장 또는 지방자치단체의 장이 폐업사실을 확인한 때

- year: "2026"
  no: "15"
  type: choice
  question: |
    전기사업법상 전기신사업에 해당하지 않는 것은?
  reference: 주택관리관계법규(객관식) - 전기사업법
  explanation: |
    ① 구역전기사업은 전기신사업이 아니라 전기사업의 한 종류다.
    전기신사업에는 전기자동차충전사업, 소규모전력중개사업, 재생에너지전기공급사업, 통합발전소사업, 재생에너지전기저장판매사업, 송전제약발생지역전기공급사업이 있다(제2조 제12호의2).
  options:
    - text: 구역전기사업
      correct: true
    - text: 소규모전력중개사업
    - text: 재생에너지전기공급사업
    - text: 통합발전소사업
    - text: 송전제약발생지역전기공급사업

- year: "2026"
  no: "16"
  type: choice
  question: |
    승강기 안전관리법령상 승강기의 사고로 인한 손해에 대한 배상을 보장하기 위하여 관리주체가 가입하여야 하는 책임보험에 관한 설명으로 옳은 것은?
  reference: 주택관리관계법규(객관식) - 승강기 안전관리법
  explanation: |
    ③ 재산피해의 보상한도액은 사고당 1천만원 이상이다(시행령 제27조 제3항).
    ① 가입한 날부터 14일 이내에 승강기안전종합정보망에 입력하게 해야 한다.
    ② 만료일 이내에 재가입해야 한다.
    ④ 사망 보상한도액(1인당 8천만원)과 해당 부상의 보험금액을 더한 금액이다.
    ⑤ 사망에 따른 실손해액이 2천만원 미만이면 2천만원으로 한다.
  options:
    - text: 책임보험에 가입한 관리주체는 책임보험 판매자로 하여금 책임보험의 가입 사실을 가입한 날부터 7일 이내에 승강기안전종합정보망에 입력하게 해야 한다.
    - text: 책임보험은 그 만료일부터 10일 이내에 재가입해야 한다.
    - text: 재산피해의 경우 보상한도액은 사고당 1천만원 이상으로 한다.
      correct: true
    - text: 부상자가 치료 중에 그 부상이 원인이 되어 사망한 경우 보상한도액은 1인당 5천만원이다.
    - text: 사망에 따른 실손해액이 3천만원 미만인 경우 지급보험금액은 1인당 3천만원으로 한다.

- year: "2026"
  no: "17"
  type: choice
  question: |
    소방시설 설치 및 관리에 관한 법령상 신축하는 특정소방대상물에 소방시설을 설치하려는 자가 성능위주설계를 해야 하는 특정소방대상물이 아닌 것은?
  reference: 주택관리관계법규(객관식) - 소방시설 설치 및 관리에 관한 법률
  explanation: |
    ④ 영화상영관이 10개 이상이어야 성능위주설계 대상이다(시행령 제9조).
    ① 아파트등은 50층 이상(지하층 제외) 또는 높이 200미터 이상, ②·③ 그 밖의 대상물은 30층 이상(지하층 포함) 또는 높이 120미터 이상이다.
  options:
    - text: 50층(지하층 제외)인 아파트등
    - text: 30층(지하층 포함)인 특정소방대상물(아파트등은 제외)
    - text: 지상으로부터 높이가 120미터인 특정소방대상물(아파트등은 제외)
    - text: 하나의 건축물에 「영화 및 비디오물의 진흥에 관한 법률」 제2조제10호에 따른 영화상영관이 5개인 특정소방대상물
      correct: true
    - text: 「초고층 및 지하연계 복합건축물 재난관리에 관한 특별법」 제2조제2호에 따른 지하연계 복합건축물에 해당하는 특정소방대상물

- year: "2026"
  no: "18"
  type: choice
  question: |
    화재의 예방 및 안전관리에 관한 법령상 소방안전관리대상물의 관계인이 피난시설의 위치, 피난경로 또는 대피요령이 포함된 피난유도 안내정보를 근무자 또는 거주자에게 정기적으로 제공하는 방법을 모두 고른 것은?

    ㄱ. 연 2회 피난안내 교육을 실시하는 방법
    ㄴ. 연 2회 피난안내방송을 실시하는 방법
    ㄷ. 피난안내도를 층마다 보기 쉬운 위치에 게시하는 방법
    ㄹ. 엘리베이터, 출입구 등 시청이 용이한 장소에 피난안내영상을 제공하는 방법
  reference: 주택관리관계법규(객관식) - 화재의 예방 및 안전관리에 관한 법률
  explanation: |
    ㄱ, ㄷ, ㄹ이 옳다(시행규칙 제35조 제1항).
    ㄴ 피난안내방송은 연 2회가 아니라 분기별 1회 이상 실시하는 방법이다.
  options:
    - text: ㄱ, ㄷ
    - text: ㄴ, ㄹ
    - text: ㄱ, ㄷ, ㄹ
      correct: true
    - text: ㄴ, ㄷ, ㄹ
    - text: ㄱ, ㄴ, ㄷ, ㄹ

- year: "2026"
  no: "19"
  type: choice
  question: |
    소방기본법령상 손실보상에 관한 설명으로 옳은 것은?
  reference: 주택관리관계법규(객관식) - 소방기본법
  explanation: |
    ③ 체신관서나 은행이 없는 지역에 거주하는 등 부득이한 사유가 있으면 신청에 따라 현금으로 지급할 수 있다(시행령 제12조 제5항).
    ① 손실이 있음을 안 날부터 3년, 손실이 발생한 날부터 5년이다(제49조의2 제2항).
    ② 손실보상심의위원회는 필요한 경우 구성·운영할 수 있다.
    ④ 청구 당시가 아니라 손실을 입은 당시의 교환가액으로 보상한다.
    ⑤ 분할하여 지급하려면 청구인의 동의를 받아야 한다.
  options:
    - text: 손실보상을 청구할 수 있는 권리는 손실이 발생한 날부터 3년간 행사하지 아니하면 시효의 완성으로 소멸한다.
    - text: 소방청장은 손실보상청구사건을 심사·의결하기 위하여 손실보상심의위원회를 상시 구성·운영하여야 한다.
    - text: 보상금을 지급받을 자가 체신관서 또는 은행이 없는 지역에 거주하는 경우에는 그 보상금을 지급받을 자의 신청에 따라 보상금을 현금으로 지급할 수 있다.
      correct: true
    - text: 손실을 입은 물건을 수리할 수 없는 때에는 손실보상청구 당시의 해당 물건의 교환가액으로 보상한다.
    - text: 예산 부족 등의 사유로 일시불로 지급할 수 없는 특별한 사정이 있는 경우에는 청구인의 동의가 없더라도 보상금을 분할하여 지급할 수 있다.

- year: "2026"
  no: "20"
  type: choice
  question: |
    도시재정비 촉진을 위한 특별법상 재정비촉진사업에 해당하는 것을 모두 고른 것은? (단, 재정비촉진지구에서 시행되는 사업임을 전제로 함)

    ㄱ. 「도시재생 활성화 및 지원에 관한 특별법」에 따른 주거재생혁신지구의 혁신지구재생사업
    ㄴ. 「공공주택 특별법」에 따른 도심 공공주택 복합사업
    ㄷ. 「빈집 및 소규모주택 정비에 관한 특례법」에 따른 가로주택정비사업
    ㄹ. 「전통시장 및 상점가 육성을 위한 특별법」에 따른 시장정비사업
  reference: 주택관리관계법규(객관식) - 도시재정비 촉진을 위한 특별법
  explanation: |
    ㄱ, ㄴ, ㄷ, ㄹ 모두 재정비촉진사업이다(제2조 제2호).
    그 밖에 주거환경개선사업, 재개발사업, 재건축사업, 소규모재건축사업, 소규모재개발사업, 도시개발사업, 도시·군계획시설사업이 있다.
  options:
    - text: ㄱ
    - text: ㄱ, ㄴ
    - text: ㄷ, ㄹ
    - text: ㄴ, ㄷ, ㄹ
    - text: ㄱ, ㄴ, ㄷ, ㄹ
      correct: true

- year: "2026"
  no: "21"
  type: choice
  question: |
    도시 및 주거환경정비법상 국토교통부장관이 비경제적인 건축행위 및 투기 수요의 유입을 막기 위하여 도시·주거환경정비기본계획을 공람 중인 정비예정구역에 대하여 3년 이내의 기간을 정하여 제한할 수 있는 행위에 해당하지 않는 것은?
  reference: 주택관리관계법규(객관식) - 도시 및 주거환경정비법
  explanation: |
    ① 공작물의 설치는 정비구역에서 시장·군수등의 허가를 받아야 하는 행위(제19조 제1항)이지, 기본계획을 공람 중인 정비예정구역에서 제한할 수 있는 행위가 아니다.
    제한할 수 있는 행위는 건축물의 건축, 토지의 분할, 일반건축물대장의 집합건축물대장 전환, 집합건축물대장의 전유부분 분할이다(같은 조 제7항).
  options:
    - text: 공작물의 설치
      correct: true
    - text: 「건축법」 제38조에 따른 건축물대장 중 일반건축물대장을 집합건축물대장으로 전환
    - text: 토지의 분할
    - text: 건축물의 건축
    - text: 「건축법」 제38조에 따른 건축물대장 중 집합건축물대장의 전유부분 분할

- year: "2026"
  no: "22"
  type: choice
  question: |
    집합건물의 소유 및 관리에 관한 법률상 공용부분에 관한 설명으로 옳지 않은 것은?
  reference: 주택관리관계법규(객관식) - 집합건물의 소유 및 관리에 관한 법률
  explanation: |
    ③ 복도, 계단처럼 구조상 구분소유자 전원 또는 일부의 공용에 제공되는 건물부분은 구분소유권의 목적으로 할 수 없다(제3조 제1항).
    ① 제16조, ② 제13조 제2항, ④ 제10조 제1항 단서, ⑤ 제18조의 내용이다.
  options:
    - text: 공용부분의 보존행위는 규약으로 달리 정하지 않는 한 각 공유자가 할 수 있다.
    - text: 공유자는 그가 가지는 전유부분과 분리하여 공용부분에 대한 지분을 처분할 수 없다.
    - text: 여러 개의 전유부분으로 통하는 복도, 계단, 그 밖에 구조상 구분소유자 일부의 공용에 제공되는 건물부분은 구분소유권의 목적으로 할 수 있다.
      correct: true
    - text: 일부의 구분소유자만이 공용하도록 제공되는 것임이 명백한 공용부분은 그들 구분소유자의 공유에 속한다.
    - text: 공유자가 공용부분에 관하여 다른 공유자에 대하여 가지는 채권은 그 특별승계인에 대하여도 행사할 수 있다.

- year: "2026"
  no: "23"
  type: choice
  question: |
    민간임대주택에 관한 특별법령상 임대사업자가 민간임대주택의 임대기간 동안 임대료 증액을 청구하는 경우에 관한 설명으로 옳지 않은 것은?
  reference: 주택관리관계법규(객관식) - 민간임대주택에 관한 특별법
  explanation: |
    ② 임대료 증액 청구는 임대차계약 또는 약정한 임대료의 증액이 있은 후 1년 이내에는 하지 못한다(제44조 제3항).
    ① 시행규칙 제18조, ③ 제44조 제5항, ④ 제44조의2, ⑤ 제44조 제2항의 내용이다.
  options:
    - text: 임대사업자가 임대보증금을 월임대료로 전환하려는 경우에는 임차인의 동의를 받아야 한다.
    - text: 임대료 증액 청구는 약정한 임대료의 증액이 있은 후 2년 이내에는 하지 못한다.
      correct: true
    - text: 임대사업자는 임대료를 현금 또는 「여신전문금융업법」 제2조에 따른 신용카드, 직불카드, 선불카드를 이용한 결제로 받을 수 있다.
    - text: 임차인은 임대료 증액 비율을 초과하여 증액된 임대료를 지급한 경우 초과 지급한 임대료 상당금액의 반환을 청구할 수 있다.
    - text: 임대사업자는 임대료의 5퍼센트의 범위에서 주거비 물가지수, 인근 지역의 임대료 변동률, 임대주택 세대 수 등을 고려하여 대통령령으로 정하는 증액 비율을 초과하여 청구해서는 아니 된다.

- year: "2026"
  no: "24"
  type: choice
  question: |
    공공주택 특별법상 공공주택사업에 부과되는 부담금으로서 관련 법령으로 정하는 바에 따라 이를 감면할 수 있는 부담금이 아닌 것은?
  reference: 주택관리관계법규(객관식) - 공공주택 특별법
  explanation: |
    ④ 개발제한구역 보전부담금은 공공주택 특별법 제30조가 정한 감면 대상 부담금에 들어 있지 않다.
    개발부담금, 농지보전부담금, 광역교통시설부담금, 대체산림자원조성비, 대체초지조성비 등은 감면할 수 있다.
  options:
    - text: 「개발이익환수에 관한 법률」 제5조에 따른 개발부담금
    - text: 「초지법」 제23조에 따른 대체초지조성비
    - text: 「대도시권 광역교통관리에 관한 특별법」 제11조에 따른 광역교통시설부담금
    - text: 「개발제한구역의 지정 및 관리에 관한 특별조치법」 제21조제1항에 따른 보전부담금
      correct: true
    - text: 「산지관리법」 제19조에 따른 대체산림자원조성비

- year: "2026"
  no: "25"
  type: choice
  question: |
    공동주택관리법령상 해당 공동주택을 전문적으로 관리하는 자를 두고 자치 의결기구를 의무적으로 구성하여야 하는 공동주택으로서 의무관리대상 공동주택에 해당하지 않는 것은? (단, 다른 조건은 고려하지 않음)
  reference: 공동주택관리실무(객관식) - 공동주택관리법
  explanation: |
    ④ 의무관리대상이 아닌 공동주택은 전체 입주자등의 3분의 2 이상이 서면으로 동의해야 의무관리대상 공동주택이 된다(시행령 제2조). 과반수로는 부족하다.
    ① 300세대 이상, ② 승강기가 있는 150세대 이상, ③ 중앙집중식 난방방식인 150세대 이상, ⑤ 주택이 150세대 이상인 주상복합 건축물에 해당한다(제2조 제1항 제2호).
  options:
    - text: 450세대로 구성된 공동주택
    - text: 150세대로 구성된 승강기가 설치된 공동주택
    - text: 200세대로 구성된 중앙집중식 난방방식의 공동주택
    - text: 100세대로 구성된 주택에서 전체 입주자등의 과반수가 동의하여 관리방법을 정하는 공동주택
      correct: true
    - text: 「건축법」 제11조에 따른 건축허가를 받아 주택 외의 시설과 주택을 동일 건축물로 건축한 건축물로서 주택이 200세대인 건축물

- year: "2026"
  no: "26"
  type: choice
  question: |
    공동주택관리법령상 영상정보처리기기의 설치 및 관리 등에 관한 설명으로 옳은 것은?
  reference: 공동주택관리실무(객관식) - 공동주택관리법
  explanation: |
    ⑤ 영상정보처리기기를 설치하거나 보수·교체하려면 장기수선계획에 반영하여야 한다(시행규칙 제8조 제1항).
    ① 모든 공동주택에 설치의무가 있는 것은 아니다.
    ② 촬영된 자료는 30일 이상 보관해야 한다.
    ③ 고장 나면 지체 없이 수리해야 한다.
    ④ 정보주체의 동의가 있으면 열람하게 하거나 제공할 수 있다.
  options:
    - text: 「주택법」에 따른 공동주택에는 영상정보처리기기를 설치하여야 한다.
    - text: 촬영된 자료는 컴퓨터보안시스템을 설치하여 보관하되 30일 이상 보관할 수 없다.
    - text: 영상정보처리기기가 고장 난 경우에는 안전관리자를 지정하고 3개월 이내에 수리하여야 한다.
    - text: 정보주체의 동의가 있더라도 관리주체는 영상정보처리기기의 촬영자료를 타인에게 열람하게 하거나 제공하여서는 아니 된다.
    - text: 공동주택단지에 설치된 영상정보처리기기를 보수 또는 교체하려는 경우에는 장기수선계획에 반영하여야 한다.
      correct: true

- year: "2026"
  no: "27"
  type: choice
  question: |
    공동주택관리법령상 시설공사 중 공동구공사에 대한 하자담보책임기간이 경과된 지 6개월이 되는 공동주택의 경우, 해당 공동주택에 대한 시설공사의 세부공종 중 하자담보책임기간 내에 있는 것은? (단, 하자담보책임기간의 기산일은 동일함)
  reference: 공동주택관리실무(객관식) - 공동주택관리법
  explanation: |
    공동구공사의 하자담보책임기간은 3년이므로 현재 3년 6개월이 지난 시점이다.
    ③ 조적공사 중 블록공사는 5년이므로 아직 책임기간 내에 있다.
    가스설비공사, 급수설비공사, 조형물공사는 3년, 타일공사는 2년이어서 모두 지났다(시행령 별표 4).
  options:
    - text: 가스설비공사
    - text: 급수설비공사
    - text: 조적공사 중 블록공사
      correct: true
    - text: 마감공사 중 타일공사
    - text: 조경공사 중 조형물공사

- year: "2026"
  no: "28"
  type: choice
  question: |
    공동주택관리법령상 의무관리대상 공동주택을 건설한 사업주체가 관리의 이관을 위하여 입주자등에게 입주예정자의 과반수가 입주한 사실을 통지할 때 통지서에 기재하여야 하는 사항이 아닌 것은?
  reference: 공동주택관리실무(객관식) - 공동주택관리법
  explanation: |
    ② 장기수선충당금의 적립현황은 관리업무를 인계할 때 넘겨주는 서류다(시행령 제10조 제4항).
    ①, ③, ④, ⑤는 입주예정자의 과반수가 입주한 사실을 통지할 때 적어야 하는 사항이다(시행령 제8조 제1항).
  options:
    - text: 공동주택의 관리방법에 관한 결정의 요구
    - text: 장기수선충당금의 적립현황
      correct: true
    - text: 사업주체가 법인인 경우 법인의 명칭 및 소재지
    - text: 동별 입주예정세대수 및 동별 입주세대수
    - text: 총 입주예정세대수 및 총 입주세대수

- year: "2026"
  no: "29"
  type: choice
  question: |
    甲은 주택관리사보의 자격을 가진 사람이며, 乙은 주택관리사의 자격을 가진 사람이다. 공동주택관리법령상 甲과 乙에 관한 설명으로 옳은 것은?
  reference: 공동주택관리실무(객관식) - 공동주택관리법
  explanation: |
    ② 500세대 미만의 공동주택에는 주택관리사보를 관리사무소장으로 배치할 수 있다(제64조 제1항 단서, 시행령 제69조).
    ① 하자분쟁조정위원회 위원은 주택관리사로서 관리사무소장으로 10년 이상 근무한 사람이어야 한다(제40조 제7항).
    ③ 다른 공동주택에 취업한 경우는 반드시 자격을 취소하여야 하는 사유다(제69조 제1항).
    ④ 고의 또는 과실이 있으면 배상책임이 있다(제66조 제1항).
    ⑤ 3년마다 받는 교육은 관리사무소장으로 배치받아 근무 중인 주택관리사등이 대상이다(제70조 제3항).
  options:
    - text: 甲이 공동주택의 관리사무소장으로 10년간 근무한 경우 하자심사·분쟁조정위원회의 위원으로 위촉될 수 있다.
    - text: 400세대의 공동주택을 관리하는 주택관리업자는 甲을 해당 공동주택의 관리사무소장으로 배치할 수 있다.
      correct: true
    - text: 의무관리대상 공동주택에 취업한 甲이 다른 공동주택에 취업한 경우 시·도지사는 그 자격을 취소하거나 1년 이내의 기간을 정하여 자격을 정지시킬 수 있다.
    - text: 乙이 관리사무소장의 업무를 집행하면서 입주자등에게 재산상의 손해를 입힌 경우 乙에게 고의 또는 중대한 과실이 없으면 그 손해를 배상할 책임이 없다.
    - text: 甲이 관리사무소장의 보조자로 배치받아 근무 중인 경우 甲은 매 3년마다 공동주택관리에 관한 교육과 윤리교육을 받아야 한다.

- year: "2026"
  no: "30"
  type: choice
  question: |
    공동주택관리법령상 입주자등이 납부하는 사용료 등 중 의무관리대상 공동주택의 관리주체인 관리사무소장이 입주자등을 대행하여 납부할 수 있는 것에 해당하지 않는 것은?
  reference: 공동주택관리실무(객관식) - 공동주택관리법
  explanation: |
    ④ 대행하여 납부할 수 있는 보험료는 개별 세대가 아니라 공동주택단지 안의 건물 전체를 대상으로 하는 보험료다(시행령 제23조 제3항 제7호).
  options:
    - text: 공동으로 사용하는 수도료
    - text: 개별 세대가 사용하는 전기료
    - text: 지역난방 방식인 공동주택의 난방비
    - text: 개별 세대를 대상으로 하는 보험료
      correct: true
    - text: 생활폐기물수수료

- year: "2026"
  no: "31"
  type: choice
  question: |
    공동주택관리법령상 입주자대표회의의 구성에 관한 설명으로 옳은 것을 모두 고른 것은?

    ㄱ. 하나의 공동주택단지를 여러 개의 공구로 구분하여 순차적으로 건설하는 경우 먼저 입주한 공구의 입주자대표회의는 4명 미만으로 구성할 수 있다.
    ㄴ. 동별 대표자 선출공고에서 정한 서류 제출 마감일을 기준으로 공동주택의 해당 동별 대표자에 대한 해임요구로 사퇴한 날부터 2년이 지나지 아니한 사람은 동별 대표자가 될 수 없다.
    ㄷ. 입주자인 동별 대표자 후보자가 없는 선거구에서 공동주택의 사용자가 동별 대표자 후보자가 된 경우, 입주자인 후보자가 있게 되더라도 사용자는 후보자의 자격을 상실하지 않는다.
    ㄹ. 사용자인 동별 대표자는 입주자대표회의의 감사가 될 수 있다.
    ㅁ. 재선거로 동별 대표자를 선출한 때에는 모든 동별 대표자의 임기가 동시에 시작하는 경우에도 임기는 전임자 임기의 남은 기간으로 한다.
  reference: 공동주택관리실무(객관식) - 공동주택관리법
  explanation: |
    ㄴ, ㄹ이 옳다.
    ㄱ 먼저 입주한 공구의 입주자등이 구성하는 입주자대표회의도 4명 이상으로 구성해야 한다(제14조 제1항·제2항).
    ㄷ 입주자인 후보자가 있으면 사용자는 후보자의 자격을 상실한다(시행령 제11조 제2항).
    ㄹ 사용자는 회장이 되는 데에는 제한이 있지만 감사가 되는 데에는 제한이 없다.
    ㅁ 모든 동별 대표자의 임기가 동시에 시작하면 2년이다(시행령 제13조 제1항).
  options:
    - text: ㄱ, ㅁ
    - text: ㄴ, ㄹ
      correct: true
    - text: ㄱ, ㄷ, ㄹ
    - text: ㄴ, ㄷ, ㅁ
    - text: ㄴ, ㄹ, ㅁ

- year: "2026"
  no: "32"
  type: choice
  question: |
    민간임대주택에 관한 특별법령상 민간임대주택의 임차인대표회의에 관한 설명으로 옳은 것은?
  reference: 공동주택관리실무(객관식) - 민간임대주택에 관한 특별법
  explanation: |
    ① 승강기가 설치된 150세대 이상의 공동주택단지에서는 임차인대표회의를 구성하여야 한다(제52조 제1항 단서, 시행령 제42조 제2항).
    ② 과반수가 입주한 날부터 30일 이내에 통지한다(제52조 제2항).
    ③ 협의를 요청받으면 성실히 응하여야 한다(시행령 제42조 제5항).
    ④ 6개월 이상 계속 거주하고 있는 임차인이다(같은 조 제7항).
    ⑤ 준주택에는 임차인대표회의에 관한 규정을 적용하지 않는다(제54조).
  options:
    - text: 임대사업자가 승강기가 설치된 150세대의 민간임대주택을 공급하는 공동주택단지에 입주하는 임차인은 임차인대표회의를 구성하여야 한다.
      correct: true
    - text: 임대사업자는 입주예정자의 3분의 1이 입주한 때에는 그 입주한 날부터 60일 이내에 임차인대표회의를 구성하여야 한다는 사실을 입주한 임차인에게 통지하여야 한다.
    - text: 임차인대표회의가 하자보수에 관하여 임대사업자에게 협의를 요청한 경우 임대사업자는 이에 응할 의무는 없다.
    - text: 임차인대표회의를 구성하는 동별 대표자가 될 수 있는 사람은 해당 민간임대주택단지에서 1년 이상 계속 거주하고 있는 임차인으로 한다.
    - text: 민간임대주택으로 등록한 준주택에 대하여도 「민간임대주택에 관한 특별법」이 정한 임차인대표회의에 관한 규정이 동일하게 적용된다.

- year: "2026"
  no: "33"
  type: choice
  question: |
    근로기준법상 근로계약에 관한 설명으로 옳은 것은?
  reference: 공동주택관리실무(객관식) - 근로기준법
  explanation: |
    ③ 부당해고 구제신청은 부당해고가 있었던 날부터 3개월 이내에 하여야 한다(제28조 제2항).
    ① 위약금이나 손해배상액을 예정하는 계약은 체결하지 못한다(제20조).
    ② 보존기간은 3년이다(제42조).
    ④ 계속 근로한 기간이 3개월 미만이면 해고예고 규정이 적용되지 않는다(제26조 제1호).
    ⑤ 재심 신청이나 행정소송 제기로 효력이 정지되지 않는다(제32조).
  options:
    - text: 사용자는 근로계약 불이행에 대한 손해배상액을 예정하는 계약을 체결할 수 있다.
    - text: 사용자는 근로자 명부와 대통령령으로 정하는 근로계약에 관한 중요한 서류를 5년간 보존하여야 한다.
    - text: 사용자의 부당해고에 대한 근로자의 구제신청은 부당해고가 있었던 날부터 3개월 이내에 하여야 한다.
      correct: true
    - text: 사용자는 계속 근로한 기간이 3개월 미만인 근로자를 해고하면서 30일 전에 해고의 예고를 하지 아니하였을 때에는 30일분 이상의 통상임금을 지급하여야 한다.
    - text: 노동위원회의 구제명령, 기각결정 또는 재심판정은 중앙노동위원회에 대한 재심 신청이나 행정소송 제기에 의하여 그 효력이 정지된다.

- year: "2026"
  no: "34"
  type: choice
  question: |
    고용보험법령상 구직급여에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택관리실무(객관식) - 고용보험법
  explanation: |
    ④ 특별연장급여의 일액은 구직급여일액의 100분의 70을 곱한 금액이다(제54조 제2항).
    ① 시행령 제72조, ③ 제54조 제2항, ⑤ 제55조 제3항의 내용이다.
  options:
    - text: 훈련연장급여의 지급 기간은 2년을 한도로 한다.
    - text: 구직급여는 대통령령으로 정하는 바에 따라 실업의 인정을 받은 일수분(日數分)을 지급한다.
    - text: 훈련연장급여를 지급하는 경우에 그 일액은 해당 수급자격자의 구직급여일액의 100분의 100으로 한다.
    - text: 특별연장급여를 지급하는 경우에 그 일액은 해당 수급자격자의 구직급여일액의 100분의 80을 곱한 금액으로 한다.
      correct: true
    - text: 특별연장급여를 지급받고 있는 수급자격자가 훈련연장급여를 지급받게 되면 특별연장급여를 지급하지 아니한다.

- year: "2026"
  no: "35"
  type: choice
  question: |
    국민건강보험법상 가입자 자격이 변동되는 날을 모두 고른 것은?

    ㄱ. 직장가입자인 근로자가 그 사용관계가 끝난 날
    ㄴ. 직장가입자가 다른 적용대상사업장의 근로자로 사용된 날
    ㄷ. 지역가입자가 적용대상사업장의 사용자로 된 날
    ㄹ. 지역가입자가 다른 세대로 전입한 날
  reference: 공동주택관리실무(객관식) - 국민건강보험법
  explanation: |
    ㄴ, ㄷ, ㄹ은 그날에 자격이 변동된다(제9조 제1항).
    ㄱ 직장가입자인 근로자의 사용관계가 끝난 경우에는 끝난 날의 다음 날에 변동된다.
  options:
    - text: ㄱ, ㄴ
    - text: ㄱ, ㄷ
    - text: ㄴ, ㄹ
    - text: ㄱ, ㄷ, ㄹ
    - text: ㄴ, ㄷ, ㄹ
      correct: true

- year: "2026"
  no: "36"
  type: choice
  question: |
    산업재해보상보험법상 건강손상자녀에 대한 보험급여의 종류에 해당하지 않는 것은?
  reference: 공동주택관리실무(객관식) - 산업재해보상보험법
  explanation: |
    ① 건강손상자녀에 대한 보험급여는 요양급여, 장해급여, 간병급여, 장례비, 직업재활급여다(제36조 제1항 단서). 상병보상연금은 들어 있지 않다.
  options:
    - text: 상병(傷病)보상연금
      correct: true
    - text: 직업재활급여
    - text: 장해급여
    - text: 간병급여
    - text: 장례비

- year: "2026"
  no: "37"
  type: choice
  question: |
    건축물의 에너지절약설계기준상 건축부문 설계기준에 관한 내용으로 옳지 않은 것은?
  reference: 공동주택관리실무(객관식) - 건축물의 에너지절약설계기준
  explanation: |
    ② 외피면적의 비가 클수록 열손실이 많아지므로 체적 또는 연면적에 대한 외피면적의 비는 가능한 작게 한다.
  options:
    - text: 건축물은 대지의 향, 일조 및 주풍향 등을 고려하여 배치하며, 남향 또는 남동향 배치를 한다.
    - text: 건축물의 체적에 대한 외피면적의 비 또는 연면적에 대한 외피면적의 비는 가능한 크게 한다.
      correct: true
    - text: 거실의 층고 및 반자 높이는 실의 용도와 기능에 지장을 주지 않는 범위 내에서 가능한 낮게 한다.
    - text: 공동주택은 인동간격을 넓게 하여 저층부의 태양열 취득을 최대한 증대시킨다.
    - text: 외벽 부위는 외단열로 시공한다.

- year: "2026"
  no: "38"
  type: choice
  question: |
    주택건설기준 등에 관한 규정상 화물용승강기의 설치기준에 관한 내용으로 옳은 것을 모두 고른 것은?

    ㄱ. 적재하중이 0.9톤 이상일 것
    ㄴ. 승강기의 폭 또는 너비중 한변은 1.35미터 이상, 다른 한변은 1.6미터 이상일 것
    ㄷ. 계단실형인 공동주택의 경우에는 계단실마다 설치할 것
    ㄹ. 복도형인 공동주택의 경우에는 200세대까지 1대를 설치하되, 200세대를 넘는 경우에는 100세대마다 1대를 추가로 설치할 것
  reference: 공동주택관리실무(객관식) - 주택건설기준 등에 관한 규정
  explanation: |
    ㄱ, ㄴ, ㄷ이 옳다(제15조 제3항).
    ㄹ 복도형은 100세대까지 1대를 설치하고, 100세대를 넘는 경우 100세대마다 1대를 추가로 설치한다.
  options:
    - text: ㄱ, ㄴ
    - text: ㄱ, ㄹ
    - text: ㄷ, ㄹ
    - text: ㄱ, ㄴ, ㄷ
      correct: true
    - text: ㄴ, ㄷ, ㄹ

- year: "2026"
  no: "39"
  type: choice
  question: |
    공동주택관리법령상 장기수선계획의 수립기준에서 공사종별과 전면교체 수선주기의 연결로 옳지 않은 것은?
  reference: 공동주택관리실무(객관식) - 공동주택관리법
  explanation: |
    ④ 급탕탱크의 전면교체 수선주기는 15년이다(시행규칙 별표 1).
    급수펌프 10년, 보일러 15년, 소화펌프 20년, 발전기 30년은 맞다.
  options:
    - text: "급수펌프: 10년"
    - text: "보일러: 15년"
    - text: "소화펌프: 20년"
    - text: "급탕탱크: 25년"
      correct: true
    - text: "발전기: 30년"

- year: "2026"
  no: "40"
  type: choice
  question: |
    주택건설기준 등에 관한 규정상 건강친화형 주택의 건설기준에 관한 고려사항으로 옳지 않은 것은?
  reference: 공동주택관리실무(객관식) - 주택건설기준 등에 관한 규정
  explanation: |
    ① 생태적 순환기능 확보를 위한 외부환경 조성은 건강친화형 주택의 고려사항이 아니다. 건강친화형 주택은 세대 내의 실내공기 오염물질을 줄이기 위한 기준이다(제65조 제1항).
  options:
    - text: 자연지반의 보존, 생태면적율의 확보 및 빗물의 순환 등 생태적 순환기능 확보를 위한 외부환경 조성에 관한 사항
      correct: true
    - text: 오염물질을 적게 방출하거나 오염물질의 발생을 억제 또는 저감시키는 건축자재(붙박이 가구 및 붙박이 가전제품을 포함한다)의 사용에 관한 사항
    - text: 청정한 실내환경 확보를 위한 마감공사의 시공관리에 관한 사항
    - text: 실내공기의 원활한 환기를 위한 환기설비의 설치, 성능검증 및 유지관리에 관한 사항
    - text: 환기설비 등을 이용하여 신선한 바깥의 공기를 실내에 공급하는 환기의 시행에 관한 사항

- year: "2026"
  no: "41"
  type: choice
  question: |
    관경(내경)이 50 mm인 배관에 300 L/min의 유량이 흐를 때 유속(m/s)은 약 얼마인가? (단, 계산값은 소수점 셋째자리에서 반올림하여 소수점 둘째자리까지 구하며, π는 3.14로 함)
  reference: 공동주택관리실무(객관식) - 급수설비
  explanation: |
    유량: 300 L/min = 0.3 m³ ÷ 60초 = 0.005 m³/s
    단면적: 3.14 × 0.05² ÷ 4 = 0.0019625 m²
    유속: 0.005 ÷ 0.0019625 ≒ 2.55 m/s
  options:
    - text: "1.95"
    - text: "2.25"
    - text: "2.55"
      correct: true
    - text: "2.85"
    - text: "3.15"

- year: "2026"
  no: "42"
  type: choice
  question: |
    공동주택관리법령상 시설의 안전관리에 관한 기준 및 진단사항에서 정하고 있는 점검횟수가 매월 1회 이상인 대상시설에 해당하는 것은?
  reference: 공동주택관리실무(객관식) - 공동주택관리법
  explanation: |
    ② 지능형 홈네트워크 설비의 안전진단은 매월 1회 이상 실시한다(시행규칙 별표 2).
    ① 중앙집중식 난방시설은 월동기진단으로 연 1회, ③ 소방시설 및 피난·방화시설과 ⑤ 도시가스시설은 매 분기 1회 이상, ④ 저수시설은 위생진단으로 연 2회 이상(해빙기진단 대상인 비상저수시설은 연 1회)이다.
  options:
    - text: 중앙집중식 난방시설
    - text: 지능형 홈네트워크 설비
      correct: true
    - text: 소방시설 및 피난·방화시설
    - text: 저수시설
    - text: 도시가스시설

- year: "2026"
  no: "43"
  type: choice
  question: |
    난방설비에 관한 설명으로 옳지 않은 것은?
  reference: 공동주택관리실무(객관식) - 난방설비
  explanation: |
    ⑤ 증기난방에서 방열기의 표준방열량은 0.756 kW/m²다. 0.523 kW/m²는 온수난방의 값이다.
  options:
    - text: 증기난방은 잠열을 이용하므로 온수난방에 비하여 열의 운반능력이 크다.
    - text: 증기난방에 사용되는 트랩으로 열동트랩, 버켓(bucket)트랩 등이 있다.
    - text: 방열기 밸브는 온수 또는 증기의 유량을 조절하는 것을 목적으로 한다.
    - text: 증기트랩은 증기배관 내의 응축수를 보일러에 환수시키는 역할을 한다.
    - text: 증기난방 시 방열기의 표준방열량은 0.523 kW/m²이다.
      correct: true

- year: "2026"
  no: "44"
  type: choice
  question: |
    배관 내 흐르는 유체의 마찰손실수두에 관한 설명으로 옳은 것은? (단, Darcy-Weisbach의 식을 기준으로 함)
  reference: 공동주택관리실무(객관식) - 배관설비
  explanation: |
    마찰손실수두 h = f × (L/d) × (v²/2g)
    ① 유속의 제곱에 비례한다.
    ②, ⑤ 마찰계수와 관의 길이에 비례한다.
    ③ 관의 직경에 반비례한다.
    ④ 관 내의 수압과는 관계가 없다.
  options:
    - text: 관 내 유속의 제곱에 비례한다.
      correct: true
    - text: 관 내면의 마찰계수의 제곱에 비례한다.
    - text: 관의 직경에 비례한다.
    - text: 관 내의 수압이 클수록 감소한다.
    - text: 관의 길이에 반비례한다.

- year: "2026"
  no: "45"
  type: choice
  question: |
    먹는물 수질기준 및 검사 등에 관한 규칙상 먹는물의 수질기준에서 건강상 유해영향 무기물질에 관한 기준으로 옳지 않은 것은?
  reference: 공동주택관리실무(객관식) - 먹는물 수질기준 및 검사 등에 관한 규칙
  explanation: |
    ③ 질산성 질소는 10 mg/L를 넘지 아니하여야 한다(별표 1).
  options:
    - text: 납은 0.01 mg/L를 넘지 아니할 것
    - text: 수은은 0.001 mg/L를 넘지 아니할 것
    - text: 질산성 질소는 20 mg/L를 넘지 아니할 것
      correct: true
    - text: 크롬은 0.05 mg/L를 넘지 아니할 것
    - text: 카드뮴은 0.005 mg/L를 넘지 아니할 것

- year: "2026"
  no: "46"
  type: choice
  question: |
    물의 재이용 촉진 및 지원에 관한 법률상 대통령령으로 정하는 규모 이상으로 신축 또는 증축 시 빗물이용시설의 설치 대상이 아닌 것은?
  reference: 공동주택관리실무(객관식) - 물의 재이용 촉진 및 지원에 관한 법률
  explanation: |
    ⑤ 박물관은 빗물이용시설의 설치 대상으로 열거되어 있지 않다(제8조 제1항).
    설치 대상은 종합운동장, 실내체육관, 공공청사, 공동주택, 학교, 골프장, 대규모점포다.
  options:
    - text: 종합운동장
    - text: 공동주택
    - text: 학교
    - text: 공공청사
    - text: 박물관
      correct: true

- year: "2026"
  no: "47"
  type: choice
  question: |
    소화기구 및 자동소화장치의 화재안전기술기준(NFTC 101)에 관한 내용이다. (  )에 들어갈 내용을 옳게 나열한 것은?

    ○ 유류화재에 대한 소화기의 적응 화재별 표시는 ( ㄱ )로 표시한다.
    ○ 전기화재에 대한 소화기의 적응 화재별 표시는 ( ㄴ )로 표시한다.
    ○ 주방화재에 대한 소화기의 적응 화재별 표시는 ( ㄷ )로 표시한다.
  reference: 공동주택관리실무(객관식) - 소화기구 및 자동소화장치의 화재안전기술기준
  explanation: |
    화재별 표시는 일반화재 A, 유류화재 B, 전기화재 C, 주방화재 K다.
  options:
    - text: "ㄱ: A, ㄴ: B, ㄷ: C"
    - text: "ㄱ: B, ㄴ: C, ㄷ: A"
    - text: "ㄱ: B, ㄴ: C, ㄷ: K"
      correct: true
    - text: "ㄱ: B, ㄴ: D, ㄷ: C"
    - text: "ㄱ: C, ㄴ: B, ㄷ: K"

- year: "2026"
  no: "48"
  type: choice
  question: |
    건축물의 에너지절약설계기준의 일부 내용이다. (  )에 들어갈 내용으로 옳은 것은?

    제15조(에너지성능지표의 판정) ① 에너지성능지표는 평점합계가 ( ㄱ )점 이상일 경우 적합한 것으로 본다. 다만, 공공기관이 신축하는 건축물(별동으로 증축하는 건축물을 포함한다)은 74점 이상일 경우 적합한 것으로 본다.
    ② <생략>
    ③ 연면적의 합계가 1천 제곱미터 이상인 건축물을 신축, 재축, 전부 개축 또는 별동으로 증축하는 경우에는 에너지성능지표에서 다음 각 호를 적용하여야 한다.
    1. ~ 3. <생략>
    4. 신·재생에너지 설비부문 평점을 ( ㄴ )점 이상 획득
  reference: 공동주택관리실무(객관식) - 건축물의 에너지절약설계기준
  explanation: |
    에너지성능지표는 평점합계 65점 이상(공공기관이 신축하는 건축물은 74점 이상)이면 적합하고, 신·재생에너지 설비부문 평점은 4점 이상 획득해야 한다(제15조).
  options:
    - text: "ㄱ: 60, ㄴ: 2"
    - text: "ㄱ: 60, ㄴ: 4"
    - text: "ㄱ: 62, ㄴ: 5"
    - text: "ㄱ: 65, ㄴ: 4"
      correct: true
    - text: "ㄱ: 70, ㄴ: 5"

- year: "2026"
  no: "49"
  type: short-answer
  question: |
    주택법 제2조(정의) 규정의 일부이다. (  )에 들어갈 용어를 쓰시오.

    “주택단지”란 제15조에 따른 주택건설사업계획 또는 대지조성사업계획의 승인을 받아 주택과 그 부대시설 및 ( ㄱ )시설을 건설하거나 대지를 조성하는 데 사용되는 일단(一團)의 토지를 말한다. 다만, 다음 각 목의 시설로 분리된 토지는 각각 별개의 주택단지로 본다.
    가. ~ 라. <생략>
  reference: 주택관리관계법규(주관식) - 주택법
  answer: "ㄱ: 복리"

- year: "2026"
  no: "50"
  type: short-answer
  question: |
    주택법 제78조(토지임대부 분양주택의 토지에 관한 임대차 관계) 제1항 규정이다. (  )에 들어갈 아라비아 숫자를 쓰시오.

    토지임대부 분양주택의 토지에 대한 임대차기간은 ( ㄱ )년 이내로 한다. 이 경우 토지임대부 분양주택 소유자의 ( ㄴ )퍼센트 이상이 계약갱신을 청구하는 경우 ( ㄱ )년의 범위에서 이를 갱신할 수 있다.
  reference: 주택관리관계법규(주관식) - 주택법
  answer: "ㄱ: 40, ㄴ: 75"

- year: "2026"
  no: "51"
  type: short-answer
  question: |
    주택법 시행령 제72조의2(투기과열지구의 지정기준) 제1항 규정의 일부이다. (  )에 들어갈 아라비아 숫자를 쓰시오.

    법 제63조제2항에서 “대통령령으로 정하는 기준을 충족하는 곳”이란 다음 각 호에 해당하는 곳을 말한다.
    1. 투기과열지구로 지정하는 날이 속하는 달의 바로 전달부터 소급하여 주택공급이 있었던 ( ㄱ )개월 동안 해당 지역에서 공급되는 주택의 월별 평균 청약경쟁률이 모두 ( ㄴ )대 1을 초과했거나 국민주택규모 주택의 월별 평균 청약경쟁률이 모두 ( ㄷ )대 1을 초과한 곳
  reference: 주택관리관계법규(주관식) - 주택법
  answer: "ㄱ: 2, ㄴ: 5, ㄷ: 10"

- year: "2026"
  no: "52"
  type: short-answer
  question: |
    공동주택관리법 제14조(입주자대표회의의 구성 등) 제1항 규정이다. (  )에 들어갈 용어를 쓰시오.

    입주자대표회의는 4명 이상으로 구성하되, 동별 세대수에 비례하여 관리규약으로 정한 선거구에 따라 선출된 대표자(이하 “동별 대표자”라 한다)로 구성한다. 이 경우 선거구는 2개 동 이상으로 묶거나 ( ㄱ )(이)나 층별로 구획하여 정할 수 있다.
  reference: 주택관리관계법규(주관식) - 공동주택관리법
  answer: "ㄱ: 통로"

- year: "2026"
  no: "53"
  type: short-answer
  question: |
    공동주택관리법 시행령 제26조(관리비등의 사업계획 및 예산안 수립 등) 제3항 규정이다. (  )에 들어갈 아라비아 숫자를 쓰시오.

    의무관리대상 공동주택의 관리주체는 회계연도마다 사업실적서 및 결산서를 작성하여 회계연도 종료 후 ( ㄱ )개월 이내에 입주자대표회의에 제출하여야 한다.
  reference: 주택관리관계법규(주관식) - 공동주택관리법
  answer: "ㄱ: 2"

- year: "2026"
  no: "54"
  type: short-answer
  question: |
    공동주택관리법 시행령 제27조(관리주체에 대한 회계감사 등) 제1항 규정이다. (  )에 들어갈 아라비아 숫자와 용어를 쓰시오.

    법 제26조제1항 각 호 외의 부분 본문에 따라 회계감사를 받아야 하는 공동주택의 관리주체는 매 회계연도 종료 후 ( ㄱ )개월 이내에 다음 각 호의 재무제표에 대하여 회계감사를 받아야 한다.
    1. 재무상태표
    2. ( ㄴ )
    3. 이익잉여금처분계산서(또는 결손금처리계산서)
    4. 주석(註釋)
  reference: 주택관리관계법규(주관식) - 공동주택관리법
  answer: "ㄱ: 9, ㄴ: 운영성과표"

- year: "2026"
  no: "55"
  type: short-answer
  question: |
    건축법 제42조(대지의 조경) 제1항 규정이다. (  )에 들어갈 아라비아 숫자를 쓰시오.

    면적이 ( ㄱ )제곱미터 이상인 대지에 건축을 하는 건축주는 용도지역 및 건축물의 규모에 따라 해당 지방자치단체의 조례로 정하는 기준에 따라 대지에 조경이나 그 밖에 필요한 조치를 하여야 한다. 다만, 조경이 필요하지 아니한 건축물로서 대통령령으로 정하는 건축물에 대하여는 조경 등의 조치를 하지 아니할 수 있으며, 옥상 조경 등 대통령령으로 따로 기준을 정하는 경우에는 그 기준에 따른다.
  reference: 주택관리관계법규(주관식) - 건축법
  answer: "ㄱ: 200"

- year: "2026"
  no: "56"
  type: short-answer
  question: |
    건축법 시행령 제40조(옥상광장 등의 설치) 제1항 규정이다. (  )에 들어갈 아라비아 숫자를 쓰시오.

    옥상광장 또는 ( ㄱ )층 이상인 층에 있는 노대등[노대(露臺)나 그 밖에 이와 비슷한 것을 말한다. 이하 같다]의 주위에는 높이 ( ㄴ )미터 이상의 난간을 설치하여야 한다. 다만, 그 노대등에 출입할 수 없는 구조인 경우에는 그러하지 아니하다.
  reference: 주택관리관계법규(주관식) - 건축법
  answer: "ㄱ: 2, ㄴ: 1.2"

- year: "2026"
  no: "57"
  type: short-answer
  question: |
    건축법 시행령 제8조(건축허가) 제1항 규정의 일부이다. (  )에 들어갈 아라비아 숫자를 쓰시오.

    특별시장 또는 광역시장의 허가를 받아야 하는 건축물의 건축은 층수가 ( ㄱ )층 이상이거나 연면적의 합계가 ( ㄴ )만 제곱미터 이상인 건축물의 건축(연면적의 10분의 3 이상을 증축하여 층수가 ( ㄱ )층 이상으로 되거나 연면적의 합계가 ( ㄴ )만 제곱미터 이상으로 되는 경우를 포함한다)을 말한다. 다만, 다음 각 호의 어느 하나에 해당하는 건축물의 건축은 제외한다.
    1. ~ 3. <생략>
  reference: 주택관리관계법규(주관식) - 건축법
  answer: "ㄱ: 21, ㄴ: 10"

- year: "2026"
  no: "58"
  type: short-answer
  question: |
    소방시설 설치 및 관리에 관한 법률 시행령 제2조(정의) 규정의 일부이다. (  )에 들어갈 아라비아 숫자를 쓰시오.

    “무창층”(無窓層)이란 지상층 중 다음 각 목의 요건을 모두 갖춘 개구부(건축물에서 채광·환기·통풍 또는 출입 등을 위하여 만든 창·출입구, 그 밖에 이와 비슷한 것을 말한다. 이하 같다)의 면적의 합계가 해당 층의 바닥면적(「건축법 시행령」 제119조제1항제3호에 따라 산정된 면적을 말한다. 이하 같다)의 ( ㄱ )분의 1 이하가 되는 층을 말한다.
    가. 크기는 지름 ( ㄴ )센티미터 이상의 원이 통과할 수 있을 것
    나. ~ 마. <생략>
  reference: 주택관리관계법규(주관식) - 소방시설 설치 및 관리에 관한 법률
  answer: "ㄱ: 30, ㄴ: 50"

- year: "2026"
  no: "59"
  type: short-answer
  question: |
    시설물의 안전 및 유지관리에 관한 특별법 제2조(정의) 규정의 일부이다. (  )에 들어갈 용어를 쓰시오.

    “( ㄱ )”(이)란 시설물의 물리적·기능적 결함을 발견하고 그에 대한 신속하고 적절한 조치를 하기 위하여 구조적 안전성과 결함의 원인 등을 조사·측정·평가하여 보수·보강 등의 방법을 제시하는 행위를 말한다.
  reference: 주택관리관계법규(주관식) - 시설물의 안전 및 유지관리에 관한 특별법
  answer: "ㄱ: 정밀안전진단"

- year: "2026"
  no: "60"
  type: short-answer
  question: |
    도시재정비 촉진을 위한 특별법 제6조(재정비촉진지구 지정의 요건) 규정의 일부이다. (  )에 들어갈 아라비아 숫자를 쓰시오.

    ○ 제5조에 따라 지정되는 재정비촉진지구의 면적은 ( ㄱ )만제곱미터 이상으로 한다. 다만, 고밀복합형 재정비촉진지구를 지정하는 경우에는 주요 역세권 또는 간선도로 교차지 등으로부터 일정 반경 이내 등 대통령령으로 정하는 지정범위에서 지정하여야 한다.
    ○ 제5조에 따른 재정비촉진지구는 ( ㄴ )개 이상의 재정비촉진사업을 포함하여 지정하여야 한다.
  reference: 주택관리관계법규(주관식) - 도시재정비 촉진을 위한 특별법
  answer: "ㄱ: 10, ㄴ: 2"

- year: "2026"
  no: "61"
  type: short-answer
  question: |
    도시 및 주거환경정비법 제29조(계약의 방법 및 시공자 선정 등) 규정의 일부이다. (  )에 들어갈 용어와 아라비아 숫자를 쓰시오.

    ○ 조합은 조합( ㄱ )을(를) 받은 후 조합총회에서 경쟁입찰 또는 수의계약(2회 이상 경쟁입찰이 유찰된 경우로 한정한다)의 방법으로 건설업자 또는 등록사업자를 시공자로 선정하여야 한다. 다만, 대통령령으로 정하는 규모 이하의 ( ㄴ )은(는) 조합총회에서 정관으로 정하는 바에 따라 선정할 수 있다.
    ○ 조합은 시공자 선정을 위한 입찰에 참가하는 건설업자 또는 등록사업자가 토지등소유자에게 시공에 관한 정보를 제공할 수 있도록 합동설명회를 ( ㄷ )회 이상 개최하여야 한다.
  reference: 주택관리관계법규(주관식) - 도시 및 주거환경정비법
  answer: "ㄱ: 설립인가, ㄴ: 정비사업, ㄷ: 2"

- year: "2026"
  no: "62"
  type: short-answer
  question: |
    민간임대주택에 관한 특별법 제2조(정의) 규정의 일부이다. (  )에 들어갈 아라비아 숫자를 쓰시오.

    “역세권등”이란 다음 각 목의 어느 하나에 해당하는 시설부터 ( ㄱ )킬로미터 거리 이내에 위치한 지역을 말한다. 이 경우 특별시장·광역시장·특별자치시장·도지사·특별자치도지사는 해당 지방자치단체의 조례로 그 거리를 ( ㄴ )퍼센트의 범위에서 증감하여 달리 정할 수 있다.
    가. 「철도의 건설 및 철도시설 유지관리에 관한 법률」, 「철도산업발전기본법」 및 「도시철도법」에 따라 건설 및 운영되는 철도역
    나. ~ 마. <생략>
  reference: 주택관리관계법규(주관식) - 민간임대주택에 관한 특별법
  answer: "ㄱ: 1, ㄴ: 50"

- year: "2026"
  no: "63"
  type: short-answer
  question: |
    공공주택 특별법 제32조(조성된 토지의 공급) 제3항 규정이다. (  )에 들어갈 용어를 쓰시오.

    공공주택사업자는 「주택법」에 따른 국민주택의 건설용지로 사용할 토지를 공급할 때 그 가격을 ( ㄱ ) 이하로 할 수 있다.
  reference: 주택관리관계법규(주관식) - 공공주택 특별법
  answer: "ㄱ: 조성원가"

- year: "2026"
  no: "64"
  type: short-answer
  question: |
    소방기본법 시행령 제7조의12(소방자동차 전용구역 설치 대상) 규정이다. (  )에 들어갈 아라비아 숫자를 쓰시오.

    법 제21조의2제1항에서 “대통령령으로 정하는 공동주택”이란 다음 각 호의 주택을 말한다. 다만, 하나의 대지에 하나의 동(棟)으로 구성되고 「도로교통법」 제32조 또는 제33조에 따라 정차 또는 주차가 금지된 편도 2차선 이상의 도로에 직접 접하여 소방자동차가 도로에서 직접 소방활동이 가능한 공동주택은 제외한다.
    1. 「건축법 시행령」 별표 1 제2호가목의 아파트 중 세대수가 ( ㄱ )세대 이상인 아파트
    2. 「건축법 시행령」 별표 1 제2호라목의 기숙사 중 ( ㄴ )층 이상의 기숙사
  reference: 주택관리관계법규(주관식) - 소방기본법
  answer: "ㄱ: 100, ㄴ: 3"

- year: "2026"
  no: "65"
  type: short-answer
  question: |
    공동주택관리법령상 경비업무 종사자 등에 대한 교육에 관한 규정의 일부이다. (  )에 들어갈 아라비아 숫자를 쓰시오.

    시행규칙 제12조(방범교육 및 안전교육) ① 법 제32조제2항에 따른 방범교육 및 안전교육은 다음 각 호의 기준에 따른다.
    1. 이수 의무 교육시간: 연 ( ㄱ )회 이내에서 시장·군수·구청장이 실시하는 횟수, 매회별 ( ㄴ )시간
  reference: 공동주택관리실무(주관식) - 공동주택관리법
  answer: "ㄱ: 2, ㄴ: 4"

- year: "2026"
  no: "66"
  type: short-answer
  question: |
    공동주택관리법령상 손해배상책임의 보장에 관한 규정이다. (  )에 들어갈 용어와 아라비아 숫자를 쓰시오.

    시행령 제70조(손해배상책임의 보장) 법 제64조제1항에 따라 관리사무소장으로 배치된 주택관리사등은 법 제66조제1항에 따른 손해배상책임을 보장하기 위하여 다음 각 호의 구분에 따른 금액을 보장하는 보증보험 또는 공제에 가입하거나 ( ㄱ )(을)를 하여야 한다.
    1. 500세대 미만의 공동주택: ( ㄴ )천만원
    2. 500세대 이상의 공동주택: ( ㄷ )천만원
  reference: 공동주택관리실무(주관식) - 공동주택관리법
  answer: "ㄱ: 공탁, ㄴ: 3, ㄷ: 5"

- year: "2026"
  no: "67"
  type: short-answer
  question: |
    공동주택관리법상 장기수선충당금에 관한 규정의 일부이다. (  )에 들어갈 용어를 쓰시오.

    제30조(장기수선충당금의 적립) ② 장기수선충당금의 사용은 ( ㄱ )에 따른다. 다만, 해당 공동주택의 입주자 과반수의 ( ㄴ )(이)가 있는 경우에는 다음 각 호의 용도로 사용할 수 있다.
    1. 제45조에 따른 조정등의 비용
    2. ~ 3. <생략>
  reference: 공동주택관리실무(주관식) - 공동주택관리법
  answer: "ㄱ: 장기수선계획, ㄴ: 서면동의"

- year: "2026"
  no: "68"
  type: short-answer
  question: |
    공동주택관리법상 회계서류 등에 관한 규정의 일부이다. (  )에 들어갈 아라비아 숫자를 쓰시오.

    제27조(회계서류 등의 작성·보관 및 공개 등) ① 의무관리대상 공동주택의 관리주체는 다음 각 호의 구분에 따른 기간 동안 해당 장부 및 증빙서류를 보관하여야 한다.
    1. 관리비등의 징수·보관·예치·집행 등 모든 거래 행위에 관하여 월별로 작성한 장부 및 그 증빙서류: 해당 회계연도 종료일부터 ( ㄱ )년간
    2. 제7조 및 제25조에 따른 주택관리업자 및 사업자 선정 관련 증빙서류: 해당 계약 체결일부터 ( ㄴ )년간
  reference: 공동주택관리실무(주관식) - 공동주택관리법
  answer: "ㄱ: 5, ㄴ: 5"

- year: "2026"
  no: "69"
  type: short-answer
  question: |
    민간임대주택에 관한 특별법상 용어 정의 규정의 일부이다. (  )에 들어갈 용어를 쓰시오.

    제2조(정의) 이 법에서 사용하는 용어의 뜻은 다음과 같다.
    10. “주택임대관리업”이란 주택의 소유자로부터 임대관리를 위탁받아 관리하는 업(業)을 말하며, 다음 각 목으로 구분한다.
    가. 자기관리형 주택임대관리업: 주택의 소유자로부터 주택을 임차하여 자기 책임으로 전대(轉貸)하는 형태의 업
    나. ( ㄱ ) 주택임대관리업: 주택의 소유자로부터 수수료를 받고 임대료 부과·징수 및 시설물 유지·관리 등을 대행하는 형태의 업
  reference: 공동주택관리실무(주관식) - 민간임대주택에 관한 특별법
  answer: "ㄱ: 위탁관리형"

- year: "2026"
  no: "70"
  type: short-answer
  question: |
    남녀고용평등과 일·가정 양립 지원에 관한 법률상 가족돌봄 등을 위한 근로시간 단축에 관한 규정의 일부이다. (  )에 들어갈 아라비아 숫자를 쓰시오.

    제22조의3(가족돌봄 등을 위한 근로시간 단축) ① 사업주는 근로자가 다음 각 호의 어느 하나에 해당하는 사유로 근로시간의 단축을 신청하는 경우에 이를 허용하여야 한다. <단서 생략>
    1. 근로자가 가족의 질병, 사고, 노령으로 인하여 그 가족을 돌보기 위한 경우
    2. ~ 4. <생략>
    ② <생략>
    ③ 사업주가 제1항에 따라 해당 근로자에게 근로시간 단축을 허용하는 경우 단축 후 근로시간은 주당 ( ㄱ )시간 이상이어야 하고 30시간을 넘어서는 아니 된다.
  reference: 공동주택관리실무(주관식) - 남녀고용평등과 일·가정 양립 지원에 관한 법률
  answer: "ㄱ: 15"

- year: "2026"
  no: "71"
  type: short-answer
  question: |
    최저임금법상 최저임금의 결정기준과 구분에 관한 규정이다. (  )에 들어갈 용어를 쓰시오.

    제4조(최저임금의 결정기준과 구분) ① 최저임금은 근로자의 ( ㄱ ), 유사 근로자의 임금, 노동생산성 및 소득분배율 등을 고려하여 정한다. 이 경우 사업의 종류별로 구분하여 정할 수 있다.
    ② 제1항에 따른 사업의 종류별 구분은 제12조에 따른 최저임금위원회의 심의를 거쳐 ( ㄴ )(이)가 정한다.
  reference: 공동주택관리실무(주관식) - 최저임금법
  answer: "ㄱ: 생계비, ㄴ: 고용노동부장관"

- year: "2026"
  no: "72"
  type: short-answer
  question: |
    노동조합 및 노동관계조정법상 긴급조정시의 쟁의행위 중지에 관한 규정이다. (  )에 들어갈 아라비아 숫자를 쓰시오.

    제77조(긴급조정시의 쟁의행위 중지) 관계 당사자는 제76조제3항의 규정에 의한 긴급조정의 결정이 공표된 때에는 즉시 쟁의행위를 중지하여야 하며, 공표일부터 ( ㄱ )일이 경과하지 아니하면 쟁의행위를 재개할 수 없다.
  reference: 공동주택관리실무(주관식) - 노동조합 및 노동관계조정법
  answer: "ㄱ: 30"

- year: "2026"
  no: "73"
  type: short-answer
  question: |
    승강기 안전관리법상 승강기의 안전검사에 관한 내용이다. (  )에 들어갈 용어를 쓰시오.

    제32조(승강기의 안전검사) ① 관리주체는 승강기에 대하여 행정안전부장관이 실시하는 다음 각 호의 안전검사(이하 “안전검사”라 한다)를 받아야 한다.
    1. ( ㄱ )검사: 설치검사 후 정기적으로 하는 검사. 이 경우 검사주기는 2년 이하로 하되, 다음 각 목의 사항을 고려하여 행정안전부령으로 정하는 바에 따라 승강기별로 검사주기를 다르게 할 수 있다.
    가. 승강기의 종류 및 사용 연수
    나. ~ 다. <생략>
    2. ( ㄴ )검사: 다음 각 목의 어느 하나에 해당하는 경우에 하는 검사
    가. 승강기의 종류, 제어방식, 정격(기기의 사용조건 및 성능의 범위를 말한다. 이하 같다)속도, 정격용량 또는 왕복운행거리를 변경한 경우(변경된 승강기에 대한 검사의 기준이 완화되는 경우 등 행정안전부령으로 정하는 경우는 제외한다)
    나. ~ 라. <생략>
    3. ( ㄷ )검사: 다음 각 목의 어느 하나에 해당하는 경우에 하는 검사. 이 경우 다목에 해당할 때에는 ( ㄷ )검사를 받고, 그 후 3년마다 정기적으로 ( ㄷ )검사를 받아야 한다.
    가. ~ 나. <생략>
    다. 설치검사를 받은 날부터 15년이 지난 경우
  reference: 공동주택관리실무(주관식) - 승강기 안전관리법
  answer: "ㄱ: 정기, ㄴ: 수시, ㄷ: 정밀안전"

- year: "2026"
  no: "74"
  type: short-answer
  question: |
    건축물의 에너지절약설계기준상 기밀 및 결로방지 등을 위한 조치에 관한 내용이다. (  )에 들어갈 아라비아 숫자를 쓰시오.

    4. 기밀 및 결로방지 등을 위한 조치
    가. <생략>
    나. 방습층 및 단열재가 이어지는 부위 및 단부는 이음 및 단부를 통한 투습을 방지할 수 있도록 다음과 같이 조치하여야 한다.
    1) 단열재의 이음부는 최대한 밀착하여 시공하거나, 2장을 엇갈리게 시공하여 이음부를 통한 단열성능 저하가 최소화될 수 있도록 조치할 것
    2) 방습층으로 알루미늄박 또는 플라스틱계 필름 등을 사용할 경우의 이음부는 ( ㄱ ) mm 이상 중첩하고 내습성 테이프, 접착제 등으로 기밀하게 마감할 것
    3) 단열부위가 만나는 모서리 부위는 방습층 및 단열재가 이어짐이 없이 시공하거나 이어질 경우 이음부를 통한 단열성능 저하가 최소화되도록 하며, 알루미늄박 또는 플라스틱계 필름 등을 사용할 경우의 모서리 이음부는 ( ㄴ ) mm 이상 중첩되게 시공하고 내습성 테이프, 접착제 등으로 기밀하게 마감할 것
  reference: 공동주택관리실무(주관식) - 건축물의 에너지절약설계기준
  answer: "ㄱ: 100, ㄴ: 150"

- year: "2026"
  no: "75"
  type: short-answer
  question: |
    환경친화적 자동차의 개발 및 보급 촉진에 관한 법률 시행령상 전용주차구역의 설치 기준에 관한 내용이다. (  )에 들어갈 아라비아 숫자를 쓰시오.

    제18조의6(전용주차구역의 설치기준) ① 법 제11조의2제1항에 따라 설치해야 하는 환경친화적 자동차 전용주차구역(이하 “전용주차구역”이라 한다)의 수는 해당 시설의 총주차대수의 100분의 ( ㄱ ) 이상의 범위에서 시·도의 조례로 정한다. 다만, 2022년 1월 28일 전에 건축허가를 받은 시설(이하 “기축시설”이라 한다) 중 다음 각 호의 자가 소유하고 관리하는 기축시설(이하 “공공기축시설”이라 한다)이 아닌 기축시설의 경우에는 해당 시설의 총주차대수의 100분의 2 이상의 범위에서 시·도의 조례로 정한다.
  reference: 공동주택관리실무(주관식) - 환경친화적 자동차의 개발 및 보급 촉진에 관한 법률
  answer: "ㄱ: 5"

- year: "2026"
  no: "76"
  type: short-answer
  question: |
    도시가스사업법령상 가스사용시설의 시설·기술·검사기준에 관한 내용이다. (  )에 들어갈 용어와 아라비아 숫자를 쓰시오.

    1. 배관 및 배관설비
    가. 시설기준
    1) 배치기준
    가) ~ 나) <생략>
    다) 가스계량기와 전기계량기 및 전기개폐기와의 거리는 60 cm 이상, 굴뚝(단열조치를 하지 아니한 경우만을 말한다)·전기점멸기 및 전기접속기와의 거리는 30 cm 이상, ( ㄱ )조치를 하지 아니한 전선과의 거리는 ( ㄴ ) cm 이상의 거리를 유지할 것
  reference: 공동주택관리실무(주관식) - 도시가스사업법
  answer: "ㄱ: 절연, ㄴ: 15"

- year: "2026"
  no: "77"
  type: short-answer
  question: |
    주택법령상 수직증축형 리모델링의 허용 요건에 관한 내용이다. (  )에 들어갈 아라비아 숫자를 쓰시오.

    제13조(수직증축형 리모델링의 허용 요건) ① 법 제2조제25호다목1)에서 “대통령령으로 정하는 범위”란 다음 각 호의 구분에 따른 범위를 말한다.
    1. <생략>
    2. 수직증축형 리모델링의 대상이 되는 기존 건축물의 층수가 14층 이하인 경우: ( ㄱ )개층
  reference: 공동주택관리실무(주관식) - 주택법
  answer: "ㄱ: 2"

- year: "2026"
  no: "78"
  type: short-answer
  question: |
    수도법령상 저수조의 설치기준에 관한 내용이다. (  )에 들어갈 아라비아 숫자를 쓰시오.

    1. 저수조의 맨홀부분은 건축물(천정 및 보 등)으로부터 ( ㄱ )센티미터 이상 떨어져야 하며, 그 밖의 부분은 ( ㄴ )센티미터 이상의 간격을 띄울 것
    2. ~ 15. <생략>
  reference: 공동주택관리실무(주관식) - 수도법
  answer: "ㄱ: 100, ㄴ: 60"

- year: "2026"
  no: "79"
  type: short-answer
  question: |
    건축물의 설비기준 등에 관한 규칙상 신축공동주택등의 자연환기설비 설치 기준에 관한 내용이다. (  )에 들어갈 아라비아 숫자를 쓰시오.

    제11조제1항에 따라 신축공동주택등에 설치되는 자연환기설비의 설계·시공 및 성능평가방법은 다음 각 호의 기준에 적합하여야 한다.
    1. ~ 4. <생략>
    5. 자연환기설비는 다음 각 목의 요건을 모두 갖춘 공기여과기를 갖춰야 한다.
    가. 도입되는 바깥공기에 포함되어 있는 입자형·가스형 오염물질을 제거 또는 여과하는 성능이 일정 수준 이상일 것
    나. 한국산업표준(KS B 6141)에 따른 입자 포집률이 질량법으로 측정하여 ( ㄱ )퍼센트 이상일 것
    다. 청소 또는 교환이 쉬운 구조일 것
  reference: 공동주택관리실무(주관식) - 건축물의 설비기준 등에 관한 규칙
  answer: "ㄱ: 70"

- year: "2026"
  no: "80"
  type: short-answer
  question: |
    어린이놀이시설 안전관리법령상 중대한 사고 등에 관한 내용이다. (  )에 들어갈 아라비아 숫자를 쓰시오.

    제14조(중대한 사고 등) ① 법 제22조제1항에서 “대통령령이 정하는 중대한 사고”란 어린이놀이시설로 인하여 이용자가 다음 각 호의 피해를 입은 사고를 말한다.
    1. ~ 9. <생략>
    ② 관리주체는 법 제22조제2항에 따라 자료의 제출 명령을 받은 날부터 ( ㄱ )일 이내에 해당 자료를 제출하여야 한다. 다만, 관리주체가 정하여진 기간에 자료를 제출하는 것이 어렵다고 사유를 소명하는 경우 관리감독기관의 장은 ( ㄴ )일의 범위에서 그 제출 기한을 연장할 수 있다.
    ③ <생략>
  reference: 공동주택관리실무(주관식) - 어린이놀이시설 안전관리법
  answer: "ㄱ: 10, ㄴ: 20"
`;/*! js-yaml 4.1.1 https://github.com/nodeca/js-yaml @license MIT */function bs(r){return typeof r>"u"||r===null}function w3(r){return typeof r=="object"&&r!==null}function R3(r){return Array.isArray(r)?r:bs(r)?[]:[r]}function D3(r,i){var u,l,f,h;if(i)for(h=Object.keys(i),u=0,l=h.length;u<l;u+=1)f=h[u],r[f]=i[f];return r}function U3(r,i){var u="",l;for(l=0;l<i;l+=1)u+=r;return u}function B3(r){return r===0&&Number.NEGATIVE_INFINITY===1/r}var H3=bs,L3=w3,Y3=R3,K3=U3,G3=B3,Q3=D3,Qn={isNothing:H3,isObject:L3,toArray:Y3,repeat:K3,isNegativeZero:G3,extend:Q3};function As(r,i){var u="",l=r.reason||"(unknown reason)";return r.mark?(r.mark.name&&(u+='in "'+r.mark.name+'" '),u+="("+(r.mark.line+1)+":"+(r.mark.column+1)+")",!i&&r.mark.snippet&&(u+=`

`+r.mark.snippet),l+" "+u):l}function no(r,i){Error.call(this),this.name="YAMLException",this.reason=r,this.mark=i,this.message=As(this,!1),Error.captureStackTrace?Error.captureStackTrace(this,this.constructor):this.stack=new Error().stack||""}no.prototype=Object.create(Error.prototype);no.prototype.constructor=no;no.prototype.toString=function(i){return this.name+": "+As(this,i)};var re=no;function ol(r,i,u,l,f){var h="",y="",q=Math.floor(f/2)-1;return l-i>q&&(h=" ... ",i=l-q+h.length),u-l>q&&(y=" ...",u=l+q-y.length),{str:h+r.slice(i,u).replace(/\t/g,"→")+y,pos:l-i+h.length}}function al(r,i){return Qn.repeat(" ",i-r.length)+r}function Z3(r,i){if(i=Object.create(i||null),!r.buffer)return null;i.maxLength||(i.maxLength=79),typeof i.indent!="number"&&(i.indent=1),typeof i.linesBefore!="number"&&(i.linesBefore=3),typeof i.linesAfter!="number"&&(i.linesAfter=2);for(var u=/\r?\n|\r|\0/g,l=[0],f=[],h,y=-1;h=u.exec(r.buffer);)f.push(h.index),l.push(h.index+h[0].length),r.position<=h.index&&y<0&&(y=l.length-2);y<0&&(y=l.length-1);var q="",d,g,E=Math.min(r.line+i.linesAfter,f.length).toString().length,O=i.maxLength-(i.indent+E+3);for(d=1;d<=i.linesBefore&&!(y-d<0);d++)g=ol(r.buffer,l[y-d],f[y-d],r.position-(l[y]-l[y-d]),O),q=Qn.repeat(" ",i.indent)+al((r.line-d+1).toString(),E)+" | "+g.str+`
`+q;for(g=ol(r.buffer,l[y],f[y],r.position,O),q+=Qn.repeat(" ",i.indent)+al((r.line+1).toString(),E)+" | "+g.str+`
`,q+=Qn.repeat("-",i.indent+E+3+g.pos)+`^
`,d=1;d<=i.linesAfter&&!(y+d>=f.length);d++)g=ol(r.buffer,l[y+d],f[y+d],r.position-(l[y]-l[y+d]),O),q+=Qn.repeat(" ",i.indent)+al((r.line+d+1).toString(),E)+" | "+g.str+`
`;return q.replace(/\n$/,"")}var V3=Z3,F3=["kind","multi","resolve","construct","instanceOf","predicate","represent","representName","defaultStyle","styleAliases"],k3=["scalar","sequence","mapping"];function J3(r){var i={};return r!==null&&Object.keys(r).forEach(function(u){r[u].forEach(function(l){i[String(l)]=u})}),i}function $3(r,i){if(i=i||{},Object.keys(i).forEach(function(u){if(F3.indexOf(u)===-1)throw new re('Unknown option "'+u+'" is met in definition of "'+r+'" YAML type.')}),this.options=i,this.tag=r,this.kind=i.kind||null,this.resolve=i.resolve||function(){return!0},this.construct=i.construct||function(u){return u},this.instanceOf=i.instanceOf||null,this.predicate=i.predicate||null,this.represent=i.represent||null,this.representName=i.representName||null,this.defaultStyle=i.defaultStyle||null,this.multi=i.multi||!1,this.styleAliases=J3(i.styleAliases||null),k3.indexOf(this.kind)===-1)throw new re('Unknown kind "'+this.kind+'" is specified for "'+r+'" YAML type.')}var In=$3;function Zf(r,i){var u=[];return r[i].forEach(function(l){var f=u.length;u.forEach(function(h,y){h.tag===l.tag&&h.kind===l.kind&&h.multi===l.multi&&(f=y)}),u[f]=l}),u}function W3(){var r={scalar:{},sequence:{},mapping:{},fallback:{},multi:{scalar:[],sequence:[],mapping:[],fallback:[]}},i,u;function l(f){f.multi?(r.multi[f.kind].push(f),r.multi.fallback.push(f)):r[f.kind][f.tag]=r.fallback[f.tag]=f}for(i=0,u=arguments.length;i<u;i+=1)arguments[i].forEach(l);return r}function yl(r){return this.extend(r)}yl.prototype.extend=function(i){var u=[],l=[];if(i instanceof In)l.push(i);else if(Array.isArray(i))l=l.concat(i);else if(i&&(Array.isArray(i.implicit)||Array.isArray(i.explicit)))i.implicit&&(u=u.concat(i.implicit)),i.explicit&&(l=l.concat(i.explicit));else throw new re("Schema.extend argument should be a Type, [ Type ], or a schema definition ({ implicit: [...], explicit: [...] })");u.forEach(function(h){if(!(h instanceof In))throw new re("Specified list of YAML types (or a single Type object) contains a non-Type object.");if(h.loadKind&&h.loadKind!=="scalar")throw new re("There is a non-scalar type in the implicit list of a schema. Implicit resolving of such types is not supported.");if(h.multi)throw new re("There is a multi type in the implicit list of a schema. Multi tags can only be listed as explicit.")}),l.forEach(function(h){if(!(h instanceof In))throw new re("Specified list of YAML types (or a single Type object) contains a non-Type object.")});var f=Object.create(yl.prototype);return f.implicit=(this.implicit||[]).concat(u),f.explicit=(this.explicit||[]).concat(l),f.compiledImplicit=Zf(f,"implicit"),f.compiledExplicit=Zf(f,"explicit"),f.compiledTypeMap=W3(f.compiledImplicit,f.compiledExplicit),f};var _s=yl,Es=new In("tag:yaml.org,2002:str",{kind:"scalar",construct:function(r){return r!==null?r:""}}),Ts=new In("tag:yaml.org,2002:seq",{kind:"sequence",construct:function(r){return r!==null?r:[]}}),js=new In("tag:yaml.org,2002:map",{kind:"mapping",construct:function(r){return r!==null?r:{}}}),Ns=new _s({explicit:[Es,Ts,js]});function I3(r){if(r===null)return!0;var i=r.length;return i===1&&r==="~"||i===4&&(r==="null"||r==="Null"||r==="NULL")}function P3(){return null}function n5(r){return r===null}var Cs=new In("tag:yaml.org,2002:null",{kind:"scalar",resolve:I3,construct:P3,predicate:n5,represent:{canonical:function(){return"~"},lowercase:function(){return"null"},uppercase:function(){return"NULL"},camelcase:function(){return"Null"},empty:function(){return""}},defaultStyle:"lowercase"});function e5(r){if(r===null)return!1;var i=r.length;return i===4&&(r==="true"||r==="True"||r==="TRUE")||i===5&&(r==="false"||r==="False"||r==="FALSE")}function t5(r){return r==="true"||r==="True"||r==="TRUE"}function r5(r){return Object.prototype.toString.call(r)==="[object Boolean]"}var zs=new In("tag:yaml.org,2002:bool",{kind:"scalar",resolve:e5,construct:t5,predicate:r5,represent:{lowercase:function(r){return r?"true":"false"},uppercase:function(r){return r?"TRUE":"FALSE"},camelcase:function(r){return r?"True":"False"}},defaultStyle:"lowercase"});function o5(r){return 48<=r&&r<=57||65<=r&&r<=70||97<=r&&r<=102}function a5(r){return 48<=r&&r<=55}function c5(r){return 48<=r&&r<=57}function i5(r){if(r===null)return!1;var i=r.length,u=0,l=!1,f;if(!i)return!1;if(f=r[u],(f==="-"||f==="+")&&(f=r[++u]),f==="0"){if(u+1===i)return!0;if(f=r[++u],f==="b"){for(u++;u<i;u++)if(f=r[u],f!=="_"){if(f!=="0"&&f!=="1")return!1;l=!0}return l&&f!=="_"}if(f==="x"){for(u++;u<i;u++)if(f=r[u],f!=="_"){if(!o5(r.charCodeAt(u)))return!1;l=!0}return l&&f!=="_"}if(f==="o"){for(u++;u<i;u++)if(f=r[u],f!=="_"){if(!a5(r.charCodeAt(u)))return!1;l=!0}return l&&f!=="_"}}if(f==="_")return!1;for(;u<i;u++)if(f=r[u],f!=="_"){if(!c5(r.charCodeAt(u)))return!1;l=!0}return!(!l||f==="_")}function l5(r){var i=r,u=1,l;if(i.indexOf("_")!==-1&&(i=i.replace(/_/g,"")),l=i[0],(l==="-"||l==="+")&&(l==="-"&&(u=-1),i=i.slice(1),l=i[0]),i==="0")return 0;if(l==="0"){if(i[1]==="b")return u*parseInt(i.slice(2),2);if(i[1]==="x")return u*parseInt(i.slice(2),16);if(i[1]==="o")return u*parseInt(i.slice(2),8)}return u*parseInt(i,10)}function u5(r){return Object.prototype.toString.call(r)==="[object Number]"&&r%1===0&&!Qn.isNegativeZero(r)}var Ms=new In("tag:yaml.org,2002:int",{kind:"scalar",resolve:i5,construct:l5,predicate:u5,represent:{binary:function(r){return r>=0?"0b"+r.toString(2):"-0b"+r.toString(2).slice(1)},octal:function(r){return r>=0?"0o"+r.toString(8):"-0o"+r.toString(8).slice(1)},decimal:function(r){return r.toString(10)},hexadecimal:function(r){return r>=0?"0x"+r.toString(16).toUpperCase():"-0x"+r.toString(16).toUpperCase().slice(1)}},defaultStyle:"decimal",styleAliases:{binary:[2,"bin"],octal:[8,"oct"],decimal:[10,"dec"],hexadecimal:[16,"hex"]}}),x5=new RegExp("^(?:[-+]?(?:[0-9][0-9_]*)(?:\\.[0-9_]*)?(?:[eE][-+]?[0-9]+)?|\\.[0-9_]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");function f5(r){return!(r===null||!x5.test(r)||r[r.length-1]==="_")}function s5(r){var i,u;return i=r.replace(/_/g,"").toLowerCase(),u=i[0]==="-"?-1:1,"+-".indexOf(i[0])>=0&&(i=i.slice(1)),i===".inf"?u===1?Number.POSITIVE_INFINITY:Number.NEGATIVE_INFINITY:i===".nan"?NaN:u*parseFloat(i,10)}var p5=/^[-+]?[0-9]+e/;function y5(r,i){var u;if(isNaN(r))switch(i){case"lowercase":return".nan";case"uppercase":return".NAN";case"camelcase":return".NaN"}else if(Number.POSITIVE_INFINITY===r)switch(i){case"lowercase":return".inf";case"uppercase":return".INF";case"camelcase":return".Inf"}else if(Number.NEGATIVE_INFINITY===r)switch(i){case"lowercase":return"-.inf";case"uppercase":return"-.INF";case"camelcase":return"-.Inf"}else if(Qn.isNegativeZero(r))return"-0.0";return u=r.toString(10),p5.test(u)?u.replace("e",".e"):u}function h5(r){return Object.prototype.toString.call(r)==="[object Number]"&&(r%1!==0||Qn.isNegativeZero(r))}var ws=new In("tag:yaml.org,2002:float",{kind:"scalar",resolve:f5,construct:s5,predicate:h5,represent:y5,defaultStyle:"lowercase"}),Rs=Ns.extend({implicit:[Cs,zs,Ms,ws]}),Ds=Rs,Us=new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"),Bs=new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$");function m5(r){return r===null?!1:Us.exec(r)!==null||Bs.exec(r)!==null}function d5(r){var i,u,l,f,h,y,q,d=0,g=null,E,O,T;if(i=Us.exec(r),i===null&&(i=Bs.exec(r)),i===null)throw new Error("Date resolve error");if(u=+i[1],l=+i[2]-1,f=+i[3],!i[4])return new Date(Date.UTC(u,l,f));if(h=+i[4],y=+i[5],q=+i[6],i[7]){for(d=i[7].slice(0,3);d.length<3;)d+="0";d=+d}return i[9]&&(E=+i[10],O=+(i[11]||0),g=(E*60+O)*6e4,i[9]==="-"&&(g=-g)),T=new Date(Date.UTC(u,l,f,h,y,q,d)),g&&T.setTime(T.getTime()-g),T}function q5(r){return r.toISOString()}var Hs=new In("tag:yaml.org,2002:timestamp",{kind:"scalar",resolve:m5,construct:d5,instanceOf:Date,represent:q5});function v5(r){return r==="<<"||r===null}var Ls=new In("tag:yaml.org,2002:merge",{kind:"scalar",resolve:v5}),Xl=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=
\r`;function g5(r){if(r===null)return!1;var i,u,l=0,f=r.length,h=Xl;for(u=0;u<f;u++)if(i=h.indexOf(r.charAt(u)),!(i>64)){if(i<0)return!1;l+=6}return l%8===0}function O5(r){var i,u,l=r.replace(/[\r\n=]/g,""),f=l.length,h=Xl,y=0,q=[];for(i=0;i<f;i++)i%4===0&&i&&(q.push(y>>16&255),q.push(y>>8&255),q.push(y&255)),y=y<<6|h.indexOf(l.charAt(i));return u=f%4*6,u===0?(q.push(y>>16&255),q.push(y>>8&255),q.push(y&255)):u===18?(q.push(y>>10&255),q.push(y>>2&255)):u===12&&q.push(y>>4&255),new Uint8Array(q)}function S5(r){var i="",u=0,l,f,h=r.length,y=Xl;for(l=0;l<h;l++)l%3===0&&l&&(i+=y[u>>18&63],i+=y[u>>12&63],i+=y[u>>6&63],i+=y[u&63]),u=(u<<8)+r[l];return f=h%3,f===0?(i+=y[u>>18&63],i+=y[u>>12&63],i+=y[u>>6&63],i+=y[u&63]):f===2?(i+=y[u>>10&63],i+=y[u>>4&63],i+=y[u<<2&63],i+=y[64]):f===1&&(i+=y[u>>2&63],i+=y[u<<4&63],i+=y[64],i+=y[64]),i}function X5(r){return Object.prototype.toString.call(r)==="[object Uint8Array]"}var Ys=new In("tag:yaml.org,2002:binary",{kind:"scalar",resolve:g5,construct:O5,predicate:X5,represent:S5}),b5=Object.prototype.hasOwnProperty,A5=Object.prototype.toString;function _5(r){if(r===null)return!0;var i=[],u,l,f,h,y,q=r;for(u=0,l=q.length;u<l;u+=1){if(f=q[u],y=!1,A5.call(f)!=="[object Object]")return!1;for(h in f)if(b5.call(f,h))if(!y)y=!0;else return!1;if(!y)return!1;if(i.indexOf(h)===-1)i.push(h);else return!1}return!0}function E5(r){return r!==null?r:[]}var Ks=new In("tag:yaml.org,2002:omap",{kind:"sequence",resolve:_5,construct:E5}),T5=Object.prototype.toString;function j5(r){if(r===null)return!0;var i,u,l,f,h,y=r;for(h=new Array(y.length),i=0,u=y.length;i<u;i+=1){if(l=y[i],T5.call(l)!=="[object Object]"||(f=Object.keys(l),f.length!==1))return!1;h[i]=[f[0],l[f[0]]]}return!0}function N5(r){if(r===null)return[];var i,u,l,f,h,y=r;for(h=new Array(y.length),i=0,u=y.length;i<u;i+=1)l=y[i],f=Object.keys(l),h[i]=[f[0],l[f[0]]];return h}var Gs=new In("tag:yaml.org,2002:pairs",{kind:"sequence",resolve:j5,construct:N5}),C5=Object.prototype.hasOwnProperty;function z5(r){if(r===null)return!0;var i,u=r;for(i in u)if(C5.call(u,i)&&u[i]!==null)return!1;return!0}function M5(r){return r!==null?r:{}}var Qs=new In("tag:yaml.org,2002:set",{kind:"mapping",resolve:z5,construct:M5}),bl=Ds.extend({implicit:[Hs,Ls],explicit:[Ys,Ks,Gs,Qs]}),Ut=Object.prototype.hasOwnProperty,Ea=1,Zs=2,Vs=3,Ta=4,cl=1,w5=2,Vf=3,R5=/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/,D5=/[\x85\u2028\u2029]/,U5=/[,\[\]\{\}]/,Fs=/^(?:!|!!|![a-z\-]+!)$/i,ks=/^(?:!|[^,\[\]\{\}])(?:%[0-9a-f]{2}|[0-9a-z\-#;\/\?:@&=\+\$,_\.!~\*'\(\)\[\]])*$/i;function Ff(r){return Object.prototype.toString.call(r)}function Qe(r){return r===10||r===13}function c0(r){return r===9||r===32}function pe(r){return r===9||r===32||r===10||r===13}function k0(r){return r===44||r===91||r===93||r===123||r===125}function B5(r){var i;return 48<=r&&r<=57?r-48:(i=r|32,97<=i&&i<=102?i-97+10:-1)}function H5(r){return r===120?2:r===117?4:r===85?8:0}function L5(r){return 48<=r&&r<=57?r-48:-1}function kf(r){return r===48?"\0":r===97?"\x07":r===98?"\b":r===116||r===9?"	":r===110?`
`:r===118?"\v":r===102?"\f":r===114?"\r":r===101?"\x1B":r===32?" ":r===34?'"':r===47?"/":r===92?"\\":r===78?"":r===95?" ":r===76?"\u2028":r===80?"\u2029":""}function Y5(r){return r<=65535?String.fromCharCode(r):String.fromCharCode((r-65536>>10)+55296,(r-65536&1023)+56320)}function Js(r,i,u){i==="__proto__"?Object.defineProperty(r,i,{configurable:!0,enumerable:!0,writable:!0,value:u}):r[i]=u}var $s=new Array(256),Ws=new Array(256);for(var V0=0;V0<256;V0++)$s[V0]=kf(V0)?1:0,Ws[V0]=kf(V0);function K5(r,i){this.input=r,this.filename=i.filename||null,this.schema=i.schema||bl,this.onWarning=i.onWarning||null,this.legacy=i.legacy||!1,this.json=i.json||!1,this.listener=i.listener||null,this.implicitTypes=this.schema.compiledImplicit,this.typeMap=this.schema.compiledTypeMap,this.length=r.length,this.position=0,this.line=0,this.lineStart=0,this.lineIndent=0,this.firstTabInLine=-1,this.documents=[]}function Is(r,i){var u={name:r.filename,buffer:r.input.slice(0,-1),position:r.position,line:r.line,column:r.position-r.lineStart};return u.snippet=V3(u),new re(i,u)}function I(r,i){throw Is(r,i)}function ja(r,i){r.onWarning&&r.onWarning.call(null,Is(r,i))}var Jf={YAML:function(i,u,l){var f,h,y;i.version!==null&&I(i,"duplication of %YAML directive"),l.length!==1&&I(i,"YAML directive accepts exactly one argument"),f=/^([0-9]+)\.([0-9]+)$/.exec(l[0]),f===null&&I(i,"ill-formed argument of the YAML directive"),h=parseInt(f[1],10),y=parseInt(f[2],10),h!==1&&I(i,"unacceptable YAML version of the document"),i.version=l[0],i.checkLineBreaks=y<2,y!==1&&y!==2&&ja(i,"unsupported YAML version of the document")},TAG:function(i,u,l){var f,h;l.length!==2&&I(i,"TAG directive accepts exactly two arguments"),f=l[0],h=l[1],Fs.test(f)||I(i,"ill-formed tag handle (first argument) of the TAG directive"),Ut.call(i.tagMap,f)&&I(i,'there is a previously declared suffix for "'+f+'" tag handle'),ks.test(h)||I(i,"ill-formed tag prefix (second argument) of the TAG directive");try{h=decodeURIComponent(h)}catch{I(i,"tag prefix is malformed: "+h)}i.tagMap[f]=h}};function Dt(r,i,u,l){var f,h,y,q;if(i<u){if(q=r.input.slice(i,u),l)for(f=0,h=q.length;f<h;f+=1)y=q.charCodeAt(f),y===9||32<=y&&y<=1114111||I(r,"expected valid JSON character");else R5.test(q)&&I(r,"the stream contains non-printable characters");r.result+=q}}function $f(r,i,u,l){var f,h,y,q;for(Qn.isObject(u)||I(r,"cannot merge mappings; the provided source object is unacceptable"),f=Object.keys(u),y=0,q=f.length;y<q;y+=1)h=f[y],Ut.call(i,h)||(Js(i,h,u[h]),l[h]=!0)}function J0(r,i,u,l,f,h,y,q,d){var g,E;if(Array.isArray(f))for(f=Array.prototype.slice.call(f),g=0,E=f.length;g<E;g+=1)Array.isArray(f[g])&&I(r,"nested arrays are not supported inside keys"),typeof f=="object"&&Ff(f[g])==="[object Object]"&&(f[g]="[object Object]");if(typeof f=="object"&&Ff(f)==="[object Object]"&&(f="[object Object]"),f=String(f),i===null&&(i={}),l==="tag:yaml.org,2002:merge")if(Array.isArray(h))for(g=0,E=h.length;g<E;g+=1)$f(r,i,h[g],u);else $f(r,i,h,u);else!r.json&&!Ut.call(u,f)&&Ut.call(i,f)&&(r.line=y||r.line,r.lineStart=q||r.lineStart,r.position=d||r.position,I(r,"duplicated mapping key")),Js(i,f,h),delete u[f];return i}function Al(r){var i;i=r.input.charCodeAt(r.position),i===10?r.position++:i===13?(r.position++,r.input.charCodeAt(r.position)===10&&r.position++):I(r,"a line break is expected"),r.line+=1,r.lineStart=r.position,r.firstTabInLine=-1}function Kn(r,i,u){for(var l=0,f=r.input.charCodeAt(r.position);f!==0;){for(;c0(f);)f===9&&r.firstTabInLine===-1&&(r.firstTabInLine=r.position),f=r.input.charCodeAt(++r.position);if(i&&f===35)do f=r.input.charCodeAt(++r.position);while(f!==10&&f!==13&&f!==0);if(Qe(f))for(Al(r),f=r.input.charCodeAt(r.position),l++,r.lineIndent=0;f===32;)r.lineIndent++,f=r.input.charCodeAt(++r.position);else break}return u!==-1&&l!==0&&r.lineIndent<u&&ja(r,"deficient indentation"),l}function za(r){var i=r.position,u;return u=r.input.charCodeAt(i),!!((u===45||u===46)&&u===r.input.charCodeAt(i+1)&&u===r.input.charCodeAt(i+2)&&(i+=3,u=r.input.charCodeAt(i),u===0||pe(u)))}function _l(r,i){i===1?r.result+=" ":i>1&&(r.result+=Qn.repeat(`
`,i-1))}function G5(r,i,u){var l,f,h,y,q,d,g,E,O=r.kind,T=r.result,C;if(C=r.input.charCodeAt(r.position),pe(C)||k0(C)||C===35||C===38||C===42||C===33||C===124||C===62||C===39||C===34||C===37||C===64||C===96||(C===63||C===45)&&(f=r.input.charCodeAt(r.position+1),pe(f)||u&&k0(f)))return!1;for(r.kind="scalar",r.result="",h=y=r.position,q=!1;C!==0;){if(C===58){if(f=r.input.charCodeAt(r.position+1),pe(f)||u&&k0(f))break}else if(C===35){if(l=r.input.charCodeAt(r.position-1),pe(l))break}else{if(r.position===r.lineStart&&za(r)||u&&k0(C))break;if(Qe(C))if(d=r.line,g=r.lineStart,E=r.lineIndent,Kn(r,!1,-1),r.lineIndent>=i){q=!0,C=r.input.charCodeAt(r.position);continue}else{r.position=y,r.line=d,r.lineStart=g,r.lineIndent=E;break}}q&&(Dt(r,h,y,!1),_l(r,r.line-d),h=y=r.position,q=!1),c0(C)||(y=r.position+1),C=r.input.charCodeAt(++r.position)}return Dt(r,h,y,!1),r.result?!0:(r.kind=O,r.result=T,!1)}function Q5(r,i){var u,l,f;if(u=r.input.charCodeAt(r.position),u!==39)return!1;for(r.kind="scalar",r.result="",r.position++,l=f=r.position;(u=r.input.charCodeAt(r.position))!==0;)if(u===39)if(Dt(r,l,r.position,!0),u=r.input.charCodeAt(++r.position),u===39)l=r.position,r.position++,f=r.position;else return!0;else Qe(u)?(Dt(r,l,f,!0),_l(r,Kn(r,!1,i)),l=f=r.position):r.position===r.lineStart&&za(r)?I(r,"unexpected end of the document within a single quoted scalar"):(r.position++,f=r.position);I(r,"unexpected end of the stream within a single quoted scalar")}function Z5(r,i){var u,l,f,h,y,q;if(q=r.input.charCodeAt(r.position),q!==34)return!1;for(r.kind="scalar",r.result="",r.position++,u=l=r.position;(q=r.input.charCodeAt(r.position))!==0;){if(q===34)return Dt(r,u,r.position,!0),r.position++,!0;if(q===92){if(Dt(r,u,r.position,!0),q=r.input.charCodeAt(++r.position),Qe(q))Kn(r,!1,i);else if(q<256&&$s[q])r.result+=Ws[q],r.position++;else if((y=H5(q))>0){for(f=y,h=0;f>0;f--)q=r.input.charCodeAt(++r.position),(y=B5(q))>=0?h=(h<<4)+y:I(r,"expected hexadecimal character");r.result+=Y5(h),r.position++}else I(r,"unknown escape sequence");u=l=r.position}else Qe(q)?(Dt(r,u,l,!0),_l(r,Kn(r,!1,i)),u=l=r.position):r.position===r.lineStart&&za(r)?I(r,"unexpected end of the document within a double quoted scalar"):(r.position++,l=r.position)}I(r,"unexpected end of the stream within a double quoted scalar")}function V5(r,i){var u=!0,l,f,h,y=r.tag,q,d=r.anchor,g,E,O,T,C,D=Object.create(null),B,$,en,Q;if(Q=r.input.charCodeAt(r.position),Q===91)E=93,C=!1,q=[];else if(Q===123)E=125,C=!0,q={};else return!1;for(r.anchor!==null&&(r.anchorMap[r.anchor]=q),Q=r.input.charCodeAt(++r.position);Q!==0;){if(Kn(r,!0,i),Q=r.input.charCodeAt(r.position),Q===E)return r.position++,r.tag=y,r.anchor=d,r.kind=C?"mapping":"sequence",r.result=q,!0;u?Q===44&&I(r,"expected the node content, but found ','"):I(r,"missed comma between flow collection entries"),$=B=en=null,O=T=!1,Q===63&&(g=r.input.charCodeAt(r.position+1),pe(g)&&(O=T=!0,r.position++,Kn(r,!0,i))),l=r.line,f=r.lineStart,h=r.position,er(r,i,Ea,!1,!0),$=r.tag,B=r.result,Kn(r,!0,i),Q=r.input.charCodeAt(r.position),(T||r.line===l)&&Q===58&&(O=!0,Q=r.input.charCodeAt(++r.position),Kn(r,!0,i),er(r,i,Ea,!1,!0),en=r.result),C?J0(r,q,D,$,B,en,l,f,h):O?q.push(J0(r,null,D,$,B,en,l,f,h)):q.push(B),Kn(r,!0,i),Q=r.input.charCodeAt(r.position),Q===44?(u=!0,Q=r.input.charCodeAt(++r.position)):u=!1}I(r,"unexpected end of the stream within a flow collection")}function F5(r,i){var u,l,f=cl,h=!1,y=!1,q=i,d=0,g=!1,E,O;if(O=r.input.charCodeAt(r.position),O===124)l=!1;else if(O===62)l=!0;else return!1;for(r.kind="scalar",r.result="";O!==0;)if(O=r.input.charCodeAt(++r.position),O===43||O===45)cl===f?f=O===43?Vf:w5:I(r,"repeat of a chomping mode identifier");else if((E=L5(O))>=0)E===0?I(r,"bad explicit indentation width of a block scalar; it cannot be less than one"):y?I(r,"repeat of an indentation width identifier"):(q=i+E-1,y=!0);else break;if(c0(O)){do O=r.input.charCodeAt(++r.position);while(c0(O));if(O===35)do O=r.input.charCodeAt(++r.position);while(!Qe(O)&&O!==0)}for(;O!==0;){for(Al(r),r.lineIndent=0,O=r.input.charCodeAt(r.position);(!y||r.lineIndent<q)&&O===32;)r.lineIndent++,O=r.input.charCodeAt(++r.position);if(!y&&r.lineIndent>q&&(q=r.lineIndent),Qe(O)){d++;continue}if(r.lineIndent<q){f===Vf?r.result+=Qn.repeat(`
`,h?1+d:d):f===cl&&h&&(r.result+=`
`);break}for(l?c0(O)?(g=!0,r.result+=Qn.repeat(`
`,h?1+d:d)):g?(g=!1,r.result+=Qn.repeat(`
`,d+1)):d===0?h&&(r.result+=" "):r.result+=Qn.repeat(`
`,d):r.result+=Qn.repeat(`
`,h?1+d:d),h=!0,y=!0,d=0,u=r.position;!Qe(O)&&O!==0;)O=r.input.charCodeAt(++r.position);Dt(r,u,r.position,!1)}return!0}function Wf(r,i){var u,l=r.tag,f=r.anchor,h=[],y,q=!1,d;if(r.firstTabInLine!==-1)return!1;for(r.anchor!==null&&(r.anchorMap[r.anchor]=h),d=r.input.charCodeAt(r.position);d!==0&&(r.firstTabInLine!==-1&&(r.position=r.firstTabInLine,I(r,"tab characters must not be used in indentation")),!(d!==45||(y=r.input.charCodeAt(r.position+1),!pe(y))));){if(q=!0,r.position++,Kn(r,!0,-1)&&r.lineIndent<=i){h.push(null),d=r.input.charCodeAt(r.position);continue}if(u=r.line,er(r,i,Vs,!1,!0),h.push(r.result),Kn(r,!0,-1),d=r.input.charCodeAt(r.position),(r.line===u||r.lineIndent>i)&&d!==0)I(r,"bad indentation of a sequence entry");else if(r.lineIndent<i)break}return q?(r.tag=l,r.anchor=f,r.kind="sequence",r.result=h,!0):!1}function k5(r,i,u){var l,f,h,y,q,d,g=r.tag,E=r.anchor,O={},T=Object.create(null),C=null,D=null,B=null,$=!1,en=!1,Q;if(r.firstTabInLine!==-1)return!1;for(r.anchor!==null&&(r.anchorMap[r.anchor]=O),Q=r.input.charCodeAt(r.position);Q!==0;){if(!$&&r.firstTabInLine!==-1&&(r.position=r.firstTabInLine,I(r,"tab characters must not be used in indentation")),l=r.input.charCodeAt(r.position+1),h=r.line,(Q===63||Q===58)&&pe(l))Q===63?($&&(J0(r,O,T,C,D,null,y,q,d),C=D=B=null),en=!0,$=!0,f=!0):$?($=!1,f=!0):I(r,"incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line"),r.position+=1,Q=l;else{if(y=r.line,q=r.lineStart,d=r.position,!er(r,u,Zs,!1,!0))break;if(r.line===h){for(Q=r.input.charCodeAt(r.position);c0(Q);)Q=r.input.charCodeAt(++r.position);if(Q===58)Q=r.input.charCodeAt(++r.position),pe(Q)||I(r,"a whitespace character is expected after the key-value separator within a block mapping"),$&&(J0(r,O,T,C,D,null,y,q,d),C=D=B=null),en=!0,$=!1,f=!1,C=r.tag,D=r.result;else if(en)I(r,"can not read an implicit mapping pair; a colon is missed");else return r.tag=g,r.anchor=E,!0}else if(en)I(r,"can not read a block mapping entry; a multiline key may not be an implicit key");else return r.tag=g,r.anchor=E,!0}if((r.line===h||r.lineIndent>i)&&($&&(y=r.line,q=r.lineStart,d=r.position),er(r,i,Ta,!0,f)&&($?D=r.result:B=r.result),$||(J0(r,O,T,C,D,B,y,q,d),C=D=B=null),Kn(r,!0,-1),Q=r.input.charCodeAt(r.position)),(r.line===h||r.lineIndent>i)&&Q!==0)I(r,"bad indentation of a mapping entry");else if(r.lineIndent<i)break}return $&&J0(r,O,T,C,D,null,y,q,d),en&&(r.tag=g,r.anchor=E,r.kind="mapping",r.result=O),en}function J5(r){var i,u=!1,l=!1,f,h,y;if(y=r.input.charCodeAt(r.position),y!==33)return!1;if(r.tag!==null&&I(r,"duplication of a tag property"),y=r.input.charCodeAt(++r.position),y===60?(u=!0,y=r.input.charCodeAt(++r.position)):y===33?(l=!0,f="!!",y=r.input.charCodeAt(++r.position)):f="!",i=r.position,u){do y=r.input.charCodeAt(++r.position);while(y!==0&&y!==62);r.position<r.length?(h=r.input.slice(i,r.position),y=r.input.charCodeAt(++r.position)):I(r,"unexpected end of the stream within a verbatim tag")}else{for(;y!==0&&!pe(y);)y===33&&(l?I(r,"tag suffix cannot contain exclamation marks"):(f=r.input.slice(i-1,r.position+1),Fs.test(f)||I(r,"named tag handle cannot contain such characters"),l=!0,i=r.position+1)),y=r.input.charCodeAt(++r.position);h=r.input.slice(i,r.position),U5.test(h)&&I(r,"tag suffix cannot contain flow indicator characters")}h&&!ks.test(h)&&I(r,"tag name cannot contain such characters: "+h);try{h=decodeURIComponent(h)}catch{I(r,"tag name is malformed: "+h)}return u?r.tag=h:Ut.call(r.tagMap,f)?r.tag=r.tagMap[f]+h:f==="!"?r.tag="!"+h:f==="!!"?r.tag="tag:yaml.org,2002:"+h:I(r,'undeclared tag handle "'+f+'"'),!0}function $5(r){var i,u;if(u=r.input.charCodeAt(r.position),u!==38)return!1;for(r.anchor!==null&&I(r,"duplication of an anchor property"),u=r.input.charCodeAt(++r.position),i=r.position;u!==0&&!pe(u)&&!k0(u);)u=r.input.charCodeAt(++r.position);return r.position===i&&I(r,"name of an anchor node must contain at least one character"),r.anchor=r.input.slice(i,r.position),!0}function W5(r){var i,u,l;if(l=r.input.charCodeAt(r.position),l!==42)return!1;for(l=r.input.charCodeAt(++r.position),i=r.position;l!==0&&!pe(l)&&!k0(l);)l=r.input.charCodeAt(++r.position);return r.position===i&&I(r,"name of an alias node must contain at least one character"),u=r.input.slice(i,r.position),Ut.call(r.anchorMap,u)||I(r,'unidentified alias "'+u+'"'),r.result=r.anchorMap[u],Kn(r,!0,-1),!0}function er(r,i,u,l,f){var h,y,q,d=1,g=!1,E=!1,O,T,C,D,B,$;if(r.listener!==null&&r.listener("open",r),r.tag=null,r.anchor=null,r.kind=null,r.result=null,h=y=q=Ta===u||Vs===u,l&&Kn(r,!0,-1)&&(g=!0,r.lineIndent>i?d=1:r.lineIndent===i?d=0:r.lineIndent<i&&(d=-1)),d===1)for(;J5(r)||$5(r);)Kn(r,!0,-1)?(g=!0,q=h,r.lineIndent>i?d=1:r.lineIndent===i?d=0:r.lineIndent<i&&(d=-1)):q=!1;if(q&&(q=g||f),(d===1||Ta===u)&&(Ea===u||Zs===u?B=i:B=i+1,$=r.position-r.lineStart,d===1?q&&(Wf(r,$)||k5(r,$,B))||V5(r,B)?E=!0:(y&&F5(r,B)||Q5(r,B)||Z5(r,B)?E=!0:W5(r)?(E=!0,(r.tag!==null||r.anchor!==null)&&I(r,"alias node should not have any properties")):G5(r,B,Ea===u)&&(E=!0,r.tag===null&&(r.tag="?")),r.anchor!==null&&(r.anchorMap[r.anchor]=r.result)):d===0&&(E=q&&Wf(r,$))),r.tag===null)r.anchor!==null&&(r.anchorMap[r.anchor]=r.result);else if(r.tag==="?"){for(r.result!==null&&r.kind!=="scalar"&&I(r,'unacceptable node kind for !<?> tag; it should be "scalar", not "'+r.kind+'"'),O=0,T=r.implicitTypes.length;O<T;O+=1)if(D=r.implicitTypes[O],D.resolve(r.result)){r.result=D.construct(r.result),r.tag=D.tag,r.anchor!==null&&(r.anchorMap[r.anchor]=r.result);break}}else if(r.tag!=="!"){if(Ut.call(r.typeMap[r.kind||"fallback"],r.tag))D=r.typeMap[r.kind||"fallback"][r.tag];else for(D=null,C=r.typeMap.multi[r.kind||"fallback"],O=0,T=C.length;O<T;O+=1)if(r.tag.slice(0,C[O].tag.length)===C[O].tag){D=C[O];break}D||I(r,"unknown tag !<"+r.tag+">"),r.result!==null&&D.kind!==r.kind&&I(r,"unacceptable node kind for !<"+r.tag+'> tag; it should be "'+D.kind+'", not "'+r.kind+'"'),D.resolve(r.result,r.tag)?(r.result=D.construct(r.result,r.tag),r.anchor!==null&&(r.anchorMap[r.anchor]=r.result)):I(r,"cannot resolve a node with !<"+r.tag+"> explicit tag")}return r.listener!==null&&r.listener("close",r),r.tag!==null||r.anchor!==null||E}function I5(r){var i=r.position,u,l,f,h=!1,y;for(r.version=null,r.checkLineBreaks=r.legacy,r.tagMap=Object.create(null),r.anchorMap=Object.create(null);(y=r.input.charCodeAt(r.position))!==0&&(Kn(r,!0,-1),y=r.input.charCodeAt(r.position),!(r.lineIndent>0||y!==37));){for(h=!0,y=r.input.charCodeAt(++r.position),u=r.position;y!==0&&!pe(y);)y=r.input.charCodeAt(++r.position);for(l=r.input.slice(u,r.position),f=[],l.length<1&&I(r,"directive name must not be less than one character in length");y!==0;){for(;c0(y);)y=r.input.charCodeAt(++r.position);if(y===35){do y=r.input.charCodeAt(++r.position);while(y!==0&&!Qe(y));break}if(Qe(y))break;for(u=r.position;y!==0&&!pe(y);)y=r.input.charCodeAt(++r.position);f.push(r.input.slice(u,r.position))}y!==0&&Al(r),Ut.call(Jf,l)?Jf[l](r,l,f):ja(r,'unknown document directive "'+l+'"')}if(Kn(r,!0,-1),r.lineIndent===0&&r.input.charCodeAt(r.position)===45&&r.input.charCodeAt(r.position+1)===45&&r.input.charCodeAt(r.position+2)===45?(r.position+=3,Kn(r,!0,-1)):h&&I(r,"directives end mark is expected"),er(r,r.lineIndent-1,Ta,!1,!0),Kn(r,!0,-1),r.checkLineBreaks&&D5.test(r.input.slice(i,r.position))&&ja(r,"non-ASCII line breaks are interpreted as content"),r.documents.push(r.result),r.position===r.lineStart&&za(r)){r.input.charCodeAt(r.position)===46&&(r.position+=3,Kn(r,!0,-1));return}if(r.position<r.length-1)I(r,"end of the stream or a document separator is expected");else return}function Ps(r,i){r=String(r),i=i||{},r.length!==0&&(r.charCodeAt(r.length-1)!==10&&r.charCodeAt(r.length-1)!==13&&(r+=`
`),r.charCodeAt(0)===65279&&(r=r.slice(1)));var u=new K5(r,i),l=r.indexOf("\0");for(l!==-1&&(u.position=l,I(u,"null byte is not allowed in input")),u.input+="\0";u.input.charCodeAt(u.position)===32;)u.lineIndent+=1,u.position+=1;for(;u.position<u.length-1;)I5(u);return u.documents}function P5(r,i,u){i!==null&&typeof i=="object"&&typeof u>"u"&&(u=i,i=null);var l=Ps(r,u);if(typeof i!="function")return l;for(var f=0,h=l.length;f<h;f+=1)i(l[f])}function nh(r,i){var u=Ps(r,i);if(u.length!==0){if(u.length===1)return u[0];throw new re("expected a single document in the stream, but found more")}}var eh=P5,th=nh,n1={loadAll:eh,load:th},e1=Object.prototype.toString,t1=Object.prototype.hasOwnProperty,El=65279,rh=9,eo=10,oh=13,ah=32,ch=33,ih=34,hl=35,lh=37,uh=38,xh=39,fh=42,r1=44,sh=45,Na=58,ph=61,yh=62,hh=63,mh=64,o1=91,a1=93,dh=96,c1=123,qh=124,i1=125,ee={};ee[0]="\\0";ee[7]="\\a";ee[8]="\\b";ee[9]="\\t";ee[10]="\\n";ee[11]="\\v";ee[12]="\\f";ee[13]="\\r";ee[27]="\\e";ee[34]='\\"';ee[92]="\\\\";ee[133]="\\N";ee[160]="\\_";ee[8232]="\\L";ee[8233]="\\P";var vh=["y","Y","yes","Yes","YES","on","On","ON","n","N","no","No","NO","off","Off","OFF"],gh=/^[-+]?[0-9_]+(?::[0-9_]+)+(?:\.[0-9_]*)?$/;function Oh(r,i){var u,l,f,h,y,q,d;if(i===null)return{};for(u={},l=Object.keys(i),f=0,h=l.length;f<h;f+=1)y=l[f],q=String(i[y]),y.slice(0,2)==="!!"&&(y="tag:yaml.org,2002:"+y.slice(2)),d=r.compiledTypeMap.fallback[y],d&&t1.call(d.styleAliases,q)&&(q=d.styleAliases[q]),u[y]=q;return u}function Sh(r){var i,u,l;if(i=r.toString(16).toUpperCase(),r<=255)u="x",l=2;else if(r<=65535)u="u",l=4;else if(r<=4294967295)u="U",l=8;else throw new re("code point within a string may not be greater than 0xFFFFFFFF");return"\\"+u+Qn.repeat("0",l-i.length)+i}var Xh=1,to=2;function bh(r){this.schema=r.schema||bl,this.indent=Math.max(1,r.indent||2),this.noArrayIndent=r.noArrayIndent||!1,this.skipInvalid=r.skipInvalid||!1,this.flowLevel=Qn.isNothing(r.flowLevel)?-1:r.flowLevel,this.styleMap=Oh(this.schema,r.styles||null),this.sortKeys=r.sortKeys||!1,this.lineWidth=r.lineWidth||80,this.noRefs=r.noRefs||!1,this.noCompatMode=r.noCompatMode||!1,this.condenseFlow=r.condenseFlow||!1,this.quotingType=r.quotingType==='"'?to:Xh,this.forceQuotes=r.forceQuotes||!1,this.replacer=typeof r.replacer=="function"?r.replacer:null,this.implicitTypes=this.schema.compiledImplicit,this.explicitTypes=this.schema.compiledExplicit,this.tag=null,this.result="",this.duplicates=[],this.usedDuplicates=null}function If(r,i){for(var u=Qn.repeat(" ",i),l=0,f=-1,h="",y,q=r.length;l<q;)f=r.indexOf(`
`,l),f===-1?(y=r.slice(l),l=q):(y=r.slice(l,f+1),l=f+1),y.length&&y!==`
`&&(h+=u),h+=y;return h}function ml(r,i){return`
`+Qn.repeat(" ",r.indent*i)}function Ah(r,i){var u,l,f;for(u=0,l=r.implicitTypes.length;u<l;u+=1)if(f=r.implicitTypes[u],f.resolve(i))return!0;return!1}function Ca(r){return r===ah||r===rh}function ro(r){return 32<=r&&r<=126||161<=r&&r<=55295&&r!==8232&&r!==8233||57344<=r&&r<=65533&&r!==El||65536<=r&&r<=1114111}function Pf(r){return ro(r)&&r!==El&&r!==oh&&r!==eo}function ns(r,i,u){var l=Pf(r),f=l&&!Ca(r);return(u?l:l&&r!==r1&&r!==o1&&r!==a1&&r!==c1&&r!==i1)&&r!==hl&&!(i===Na&&!f)||Pf(i)&&!Ca(i)&&r===hl||i===Na&&f}function _h(r){return ro(r)&&r!==El&&!Ca(r)&&r!==sh&&r!==hh&&r!==Na&&r!==r1&&r!==o1&&r!==a1&&r!==c1&&r!==i1&&r!==hl&&r!==uh&&r!==fh&&r!==ch&&r!==qh&&r!==ph&&r!==yh&&r!==xh&&r!==ih&&r!==lh&&r!==mh&&r!==dh}function Eh(r){return!Ca(r)&&r!==Na}function Wr(r,i){var u=r.charCodeAt(i),l;return u>=55296&&u<=56319&&i+1<r.length&&(l=r.charCodeAt(i+1),l>=56320&&l<=57343)?(u-55296)*1024+l-56320+65536:u}function l1(r){var i=/^\n* /;return i.test(r)}var u1=1,dl=2,x1=3,f1=4,F0=5;function Th(r,i,u,l,f,h,y,q){var d,g=0,E=null,O=!1,T=!1,C=l!==-1,D=-1,B=_h(Wr(r,0))&&Eh(Wr(r,r.length-1));if(i||y)for(d=0;d<r.length;g>=65536?d+=2:d++){if(g=Wr(r,d),!ro(g))return F0;B=B&&ns(g,E,q),E=g}else{for(d=0;d<r.length;g>=65536?d+=2:d++){if(g=Wr(r,d),g===eo)O=!0,C&&(T=T||d-D-1>l&&r[D+1]!==" ",D=d);else if(!ro(g))return F0;B=B&&ns(g,E,q),E=g}T=T||C&&d-D-1>l&&r[D+1]!==" "}return!O&&!T?B&&!y&&!f(r)?u1:h===to?F0:dl:u>9&&l1(r)?F0:y?h===to?F0:dl:T?f1:x1}function jh(r,i,u,l,f){r.dump=(function(){if(i.length===0)return r.quotingType===to?'""':"''";if(!r.noCompatMode&&(vh.indexOf(i)!==-1||gh.test(i)))return r.quotingType===to?'"'+i+'"':"'"+i+"'";var h=r.indent*Math.max(1,u),y=r.lineWidth===-1?-1:Math.max(Math.min(r.lineWidth,40),r.lineWidth-h),q=l||r.flowLevel>-1&&u>=r.flowLevel;function d(g){return Ah(r,g)}switch(Th(i,q,r.indent,y,d,r.quotingType,r.forceQuotes&&!l,f)){case u1:return i;case dl:return"'"+i.replace(/'/g,"''")+"'";case x1:return"|"+es(i,r.indent)+ts(If(i,h));case f1:return">"+es(i,r.indent)+ts(If(Nh(i,y),h));case F0:return'"'+Ch(i)+'"';default:throw new re("impossible error: invalid scalar style")}})()}function es(r,i){var u=l1(r)?String(i):"",l=r[r.length-1]===`
`,f=l&&(r[r.length-2]===`
`||r===`
`),h=f?"+":l?"":"-";return u+h+`
`}function ts(r){return r[r.length-1]===`
`?r.slice(0,-1):r}function Nh(r,i){for(var u=/(\n+)([^\n]*)/g,l=(function(){var g=r.indexOf(`
`);return g=g!==-1?g:r.length,u.lastIndex=g,rs(r.slice(0,g),i)})(),f=r[0]===`
`||r[0]===" ",h,y;y=u.exec(r);){var q=y[1],d=y[2];h=d[0]===" ",l+=q+(!f&&!h&&d!==""?`
`:"")+rs(d,i),f=h}return l}function rs(r,i){if(r===""||r[0]===" ")return r;for(var u=/ [^ ]/g,l,f=0,h,y=0,q=0,d="";l=u.exec(r);)q=l.index,q-f>i&&(h=y>f?y:q,d+=`
`+r.slice(f,h),f=h+1),y=q;return d+=`
`,r.length-f>i&&y>f?d+=r.slice(f,y)+`
`+r.slice(y+1):d+=r.slice(f),d.slice(1)}function Ch(r){for(var i="",u=0,l,f=0;f<r.length;u>=65536?f+=2:f++)u=Wr(r,f),l=ee[u],!l&&ro(u)?(i+=r[f],u>=65536&&(i+=r[f+1])):i+=l||Sh(u);return i}function zh(r,i,u){var l="",f=r.tag,h,y,q;for(h=0,y=u.length;h<y;h+=1)q=u[h],r.replacer&&(q=r.replacer.call(u,String(h),q)),(xt(r,i,q,!1,!1)||typeof q>"u"&&xt(r,i,null,!1,!1))&&(l!==""&&(l+=","+(r.condenseFlow?"":" ")),l+=r.dump);r.tag=f,r.dump="["+l+"]"}function os(r,i,u,l){var f="",h=r.tag,y,q,d;for(y=0,q=u.length;y<q;y+=1)d=u[y],r.replacer&&(d=r.replacer.call(u,String(y),d)),(xt(r,i+1,d,!0,!0,!1,!0)||typeof d>"u"&&xt(r,i+1,null,!0,!0,!1,!0))&&((!l||f!=="")&&(f+=ml(r,i)),r.dump&&eo===r.dump.charCodeAt(0)?f+="-":f+="- ",f+=r.dump);r.tag=h,r.dump=f||"[]"}function Mh(r,i,u){var l="",f=r.tag,h=Object.keys(u),y,q,d,g,E;for(y=0,q=h.length;y<q;y+=1)E="",l!==""&&(E+=", "),r.condenseFlow&&(E+='"'),d=h[y],g=u[d],r.replacer&&(g=r.replacer.call(u,d,g)),xt(r,i,d,!1,!1)&&(r.dump.length>1024&&(E+="? "),E+=r.dump+(r.condenseFlow?'"':"")+":"+(r.condenseFlow?"":" "),xt(r,i,g,!1,!1)&&(E+=r.dump,l+=E));r.tag=f,r.dump="{"+l+"}"}function wh(r,i,u,l){var f="",h=r.tag,y=Object.keys(u),q,d,g,E,O,T;if(r.sortKeys===!0)y.sort();else if(typeof r.sortKeys=="function")y.sort(r.sortKeys);else if(r.sortKeys)throw new re("sortKeys must be a boolean or a function");for(q=0,d=y.length;q<d;q+=1)T="",(!l||f!=="")&&(T+=ml(r,i)),g=y[q],E=u[g],r.replacer&&(E=r.replacer.call(u,g,E)),xt(r,i+1,g,!0,!0,!0)&&(O=r.tag!==null&&r.tag!=="?"||r.dump&&r.dump.length>1024,O&&(r.dump&&eo===r.dump.charCodeAt(0)?T+="?":T+="? "),T+=r.dump,O&&(T+=ml(r,i)),xt(r,i+1,E,!0,O)&&(r.dump&&eo===r.dump.charCodeAt(0)?T+=":":T+=": ",T+=r.dump,f+=T));r.tag=h,r.dump=f||"{}"}function as(r,i,u){var l,f,h,y,q,d;for(f=u?r.explicitTypes:r.implicitTypes,h=0,y=f.length;h<y;h+=1)if(q=f[h],(q.instanceOf||q.predicate)&&(!q.instanceOf||typeof i=="object"&&i instanceof q.instanceOf)&&(!q.predicate||q.predicate(i))){if(u?q.multi&&q.representName?r.tag=q.representName(i):r.tag=q.tag:r.tag="?",q.represent){if(d=r.styleMap[q.tag]||q.defaultStyle,e1.call(q.represent)==="[object Function]")l=q.represent(i,d);else if(t1.call(q.represent,d))l=q.represent[d](i,d);else throw new re("!<"+q.tag+'> tag resolver accepts not "'+d+'" style');r.dump=l}return!0}return!1}function xt(r,i,u,l,f,h,y){r.tag=null,r.dump=u,as(r,u,!1)||as(r,u,!0);var q=e1.call(r.dump),d=l,g;l&&(l=r.flowLevel<0||r.flowLevel>i);var E=q==="[object Object]"||q==="[object Array]",O,T;if(E&&(O=r.duplicates.indexOf(u),T=O!==-1),(r.tag!==null&&r.tag!=="?"||T||r.indent!==2&&i>0)&&(f=!1),T&&r.usedDuplicates[O])r.dump="*ref_"+O;else{if(E&&T&&!r.usedDuplicates[O]&&(r.usedDuplicates[O]=!0),q==="[object Object]")l&&Object.keys(r.dump).length!==0?(wh(r,i,r.dump,f),T&&(r.dump="&ref_"+O+r.dump)):(Mh(r,i,r.dump),T&&(r.dump="&ref_"+O+" "+r.dump));else if(q==="[object Array]")l&&r.dump.length!==0?(r.noArrayIndent&&!y&&i>0?os(r,i-1,r.dump,f):os(r,i,r.dump,f),T&&(r.dump="&ref_"+O+r.dump)):(zh(r,i,r.dump),T&&(r.dump="&ref_"+O+" "+r.dump));else if(q==="[object String]")r.tag!=="?"&&jh(r,r.dump,i,h,d);else{if(q==="[object Undefined]")return!1;if(r.skipInvalid)return!1;throw new re("unacceptable kind of an object to dump "+q)}r.tag!==null&&r.tag!=="?"&&(g=encodeURI(r.tag[0]==="!"?r.tag.slice(1):r.tag).replace(/!/g,"%21"),r.tag[0]==="!"?g="!"+g:g.slice(0,18)==="tag:yaml.org,2002:"?g="!!"+g.slice(18):g="!<"+g+">",r.dump=g+" "+r.dump)}return!0}function Rh(r,i){var u=[],l=[],f,h;for(ql(r,u,l),f=0,h=l.length;f<h;f+=1)i.duplicates.push(u[l[f]]);i.usedDuplicates=new Array(h)}function ql(r,i,u){var l,f,h;if(r!==null&&typeof r=="object")if(f=i.indexOf(r),f!==-1)u.indexOf(f)===-1&&u.push(f);else if(i.push(r),Array.isArray(r))for(f=0,h=r.length;f<h;f+=1)ql(r[f],i,u);else for(l=Object.keys(r),f=0,h=l.length;f<h;f+=1)ql(r[l[f]],i,u)}function Dh(r,i){i=i||{};var u=new bh(i);u.noRefs||Rh(r,u);var l=r;return u.replacer&&(l=u.replacer.call({"":l},"",l)),xt(u,0,l,!0,!0)?u.dump+`
`:""}var Uh=Dh,Bh={dump:Uh};function Tl(r,i){return function(){throw new Error("Function yaml."+r+" is removed in js-yaml 4. Use yaml."+i+" instead, which is now safe by default.")}}var Hh=In,Lh=_s,Yh=Ns,Kh=Rs,Gh=Ds,Qh=bl,Zh=n1.load,Vh=n1.loadAll,Fh=Bh.dump,kh=re,Jh={binary:Ys,float:ws,map:js,null:Cs,pairs:Gs,set:Qs,timestamp:Hs,bool:zs,int:Ms,merge:Ls,omap:Ks,seq:Ts,str:Es},$h=Tl("safeLoad","load"),Wh=Tl("safeLoadAll","loadAll"),Ih=Tl("safeDump","dump"),s1={Type:Hh,Schema:Lh,FAILSAFE_SCHEMA:Yh,JSON_SCHEMA:Kh,CORE_SCHEMA:Gh,DEFAULT_SCHEMA:Qh,load:Zh,loadAll:Vh,dump:Fh,YAMLException:kh,types:Jh,safeLoad:$h,safeLoadAll:Wh,safeDump:Ih};function Ph(r){const i={id:crypto.randomUUID(),year:String(r.year??""),no:String(r.no??""),question:String(r.question??""),reference:String(r.reference??""),explanation:String(r.explanation??"")};if(r.type==="choice"){if(!Array.isArray(r.options)||r.options.length!==5)throw new Error(`[${i.year}년 ${i.no}번] 5지선다 문제는 options 5개가 필요합니다.`);const u=r.options.map(f=>({text:String(f.text??""),...f.correct?{correct:!0}:{}}));if(!u.some(f=>f.correct))throw new Error(`[${i.year}년 ${i.no}번] correct: true 인 보기가 없습니다.`);return{...i,type:"choice",options:u}}if(r.type==="ox"){if(r.correct===void 0)throw new Error(`[${i.year}년 ${i.no}번] OX 문제에 correct 필드가 필요합니다.`);return{...i,type:"ox",correct:!!r.correct}}if(r.type==="short-answer"){if(!r.answer&&r.answer!==0)throw new Error(`[${i.year}년 ${i.no}번] 단답형 문제에 answer 필드가 필요합니다.`);return{...i,type:"short-answer",answer:String(r.answer)}}throw new Error(`[${i.year}년 ${i.no}번] type은 choice | ox | short-answer 중 하나여야 합니다.`)}function p1(r){const i=[];let u;try{u=s1.load(r)}catch(f){return{problems:[],errors:[`YAML 파싱 오류: ${f.message}`]}}if(!Array.isArray(u))return{problems:[],errors:["YAML 최상위 값은 배열이어야 합니다."]};const l=[];for(const f of u)try{l.push(Ph(f))}catch(h){i.push(h.message)}return{problems:l,errors:i}}function n4(r){const i=r.map(u=>{const{id:l,...f}=u;return f.type==="choice"?{...f,options:f.options.map(h=>h.correct?{text:h.text,correct:!0}:{text:h.text})}:f});return s1.dump(i,{lineWidth:120})}const e4=Object.assign({"../input/2023년 제26회/1차_1교시.yaml":q3,"../input/2023년 제26회/1차_2교시.yaml":v3,"../input/2023년 제26회/2차_시험.yaml":g3,"../input/2023년 제26회/민법_OX_2023.yaml":O3,"../input/2023년 제26회/시설개론_OX_2023.yaml":S3,"../input/2024년 제27회/1차_1교시.yaml":X3,"../input/2024년 제27회/1차_2교시.yaml":b3,"../input/2024년 제27회/2차_시험.yaml":A3,"../input/2024년 제27회/민법_OX_2024.yaml":_3,"../input/2025년 제28회/1차_1교시.yaml":E3,"../input/2025년 제28회/1차_2교시.yaml":T3,"../input/2025년 제28회/2차_시험.yaml":j3,"../input/2025년 제28회/민법_OX_2025.yaml":N3,"../input/2026년 제29회/1차_1교시.yaml":C3,"../input/2026년 제29회/1차_2교시.yaml":z3,"../input/2026년 제29회/2차_시험.yaml":M3});let il=null;function y1(){if(il)return il;const r=[],i=Object.entries(e4).sort(([u],[l])=>u.localeCompare(l,"ko"));for(const[u,l]of i){const{problems:f,errors:h}=p1(l);h.length>0&&console.error(`[${u}] 문제 로드 오류`,h),r.push(...f.map(y=>({...y,id:`yaml:${_a(y)}`})))}return il=r,r}const h1="housing-manager-problems",m1="housing-manager-known-sets",t4="housing-manager-wrong-ids",d1="housing-manager-progress",q1="housing-manager-plan",v1="housing-manager-settings",g1="housing-manager-mock-session",O1="housing-manager-mock-results";function Bt(r){try{const i=localStorage.getItem(r);return i?JSON.parse(i):null}catch{return null}}function i0(r,i){localStorage.setItem(r,JSON.stringify(i))}function r4(){const r=y1(),i=Bt(h1);if(!i)return r;const u=Bt(m1),l=o4(i,r,u);if(l.length===0&&u)return i;const f=[...i,...l];try{S1(f)}catch(h){console.error("새 문제를 저장하지 못했습니다.",h)}return f}function S1(r){i0(h1,r),i0(m1,[...new Set(y1().map(sl))])}function o4(r,i,u){const l=y=>`${y.type}|${_a(y)}`,f=new Map(r.map(y=>[l(y),y])),h=new Set(u??i.filter(y=>{var q;return((q=f.get(l(y)))==null?void 0:q.question.trim())===y.question.trim()}).map(sl));return h.size===0?[]:i.filter(y=>!h.has(sl(y))&&!f.has(l(y)))}function a4(r){const i=Bt(d1);if(i)return i;const u=hs(r),l=(Bt(t4)??[]).map(f=>u.get(f)??f);return i3(new Set(l),$0())}const c4=r=>i0(d1,r),i4=()=>Bt(q1),l4=r=>i0(q1,r),u4=()=>Bt(v1)??{exam:1,date:null},x4=r=>i0(v1,r),f4=()=>Bt(g1),s4=r=>i0(g1,r),p4=()=>Bt(O1)??[],y4=r=>i0(O1,r),h4=[{id:"today",label:"오늘",icon:s.jsx("path",{d:"M4 21V9l8-6 8 6v12h-6v-6h-4v6z"})},{id:"list",label:"문제",icon:s.jsx("path",{d:"M5 3h14v18H5zM9 8h6M9 12h6M9 16h3"})},{id:"mock",label:"모의고사",icon:s.jsxs(s.Fragment,{children:[s.jsx("circle",{cx:"12",cy:"13",r:"8"}),s.jsx("path",{d:"M12 9v4l3 2M9 2h6"})]})},{id:"review",label:"오답",icon:s.jsx("path",{d:"M4 12a8 8 0 1 0 3-6.2M4 4v5h5"})}];function m4({current:r,dueCount:i,onSelect:u}){return s.jsx("nav",{className:"bottom-nav","aria-label":"주 메뉴",children:h4.map(l=>s.jsxs("button",{type:"button","aria-current":r===l.id?"page":void 0,onClick:()=>u(l.id),children:[s.jsx("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:l.icon}),s.jsxs("span",{children:[l.label,l.id==="review"&&i>0&&` ${i}`]})]},l.id))})}function d4({problems:r,exam:i,session:u,results:l,onStart:f,onResume:h,onOpenResult:y}){const[q,d]=W.useState(i),g=u3(r,q),E=P0[q].map(O=>`${O.name} ${O.minutes}분`).join(", ");return s.jsxs("div",{className:"page",children:[s.jsxs("header",{className:"hero",children:[s.jsx("h1",{children:"모의고사"}),s.jsx("p",{children:"실제 시험과 같은 문제와 시간으로 풀어요."}),u&&s.jsxs("button",{type:"button",className:"big-btn light",onClick:h,children:[Pr(u)," ",P0[u.exam][u.part].name," 이어서 풀기"]})]}),s.jsxs("main",{className:"page-body",children:[s.jsx("div",{className:"segments",role:"group","aria-label":"시험 차수",children:[1,2].map(O=>s.jsxs("button",{type:"button","aria-pressed":q===O,onClick:()=>d(O),children:[O,"차 시험"]},O))}),s.jsx("ul",{className:"rows",children:g.map(O=>s.jsx("li",{children:s.jsxs("button",{type:"button",onClick:()=>f(O,q),children:[s.jsxs("span",{children:[s.jsxs("strong",{children:[O,"년 기출"]}),s.jsx("small",{children:E})]}),s.jsx("b",{children:"시작"})]})},O))}),g.length===0&&s.jsx("p",{children:"모든 과목이 갖춰진 기출이 없어요."}),l.length>0&&s.jsxs(s.Fragment,{children:[s.jsx("h2",{children:"지난 결과"}),s.jsx("ul",{className:"rows",children:l.map(O=>{const T=Os(r,O),{passed:C}=Ss(O.exam,T);return s.jsx("li",{children:s.jsxs("button",{type:"button",onClick:()=>y(O),children:[s.jsxs("span",{children:[s.jsx("strong",{children:Pr(O)}),s.jsx("small",{children:ss(O.date)})]}),s.jsxs("b",{className:C?"":"bad",children:["평균 ",Ir(T.average),"점"]})]})},O.id)})})]})]})]})}function q4({problems:r,result:i,onStart:u,onBack:l}){const f=Os(r,i),{title:h,detail:y}=Ss(i.exam,f),q=f.subjects.filter(d=>d.unanswered>0);return s.jsxs("div",{className:"page",children:[s.jsxs("header",{className:"hero",children:[s.jsxs("div",{className:"hero-top",children:[s.jsx("button",{type:"button",className:"text-btn",onClick:l,children:"모의고사 목록"}),s.jsxs("span",{children:[Pr(i),", ",ss(i.date)]})]}),s.jsx("h1",{children:h}),s.jsx("p",{children:y})]}),s.jsxs("main",{className:"page-body",children:[s.jsx("dl",{className:"score-bars",children:f.subjects.map(d=>s.jsxs("div",{children:[s.jsx("dt",{children:d.short}),s.jsxs("dd",{children:[s.jsx("span",{className:"track",children:s.jsx("span",{className:d.score<ut?"fail":"",style:{width:`${d.score}%`}})}),s.jsx("b",{children:Ir(d.score)})]})]},d.name))}),s.jsx("p",{className:"fail-line","aria-hidden":"true",children:s.jsxs("span",{children:["과락 ",ut,"점"]})}),q.length>0&&s.jsxs("p",{className:"notice",children:["답하지 않은 문제가 있어요: ",q.map(d=>`${d.short} ${d.unanswered}개`).join(", ")]}),f.wrong.length>0&&s.jsxs(s.Fragment,{children:[s.jsxs("button",{type:"button",className:"big-btn",onClick:()=>u(f.wrong),children:["틀린 ",f.wrong.length,"문제 다시 풀기"]}),s.jsx("p",{className:"notice",children:"틀린 문제는 내일부터 오답 복습에도 나와요."})]}),f.weakUnits.length>0&&s.jsxs(s.Fragment,{children:[s.jsx("h2",{children:"많이 틀린 단원"}),s.jsx("ul",{className:"rows",children:f.weakUnits.map(d=>{const g=r.filter(E=>E.type!=="ox"&&a0(E)===d.subject&&He(E.reference).unit===d.unit);return s.jsx("li",{children:s.jsxs("button",{type:"button",onClick:()=>u(g),children:[s.jsxs("span",{children:[s.jsx("strong",{children:d.unit}),s.jsxs("small",{children:[d.subject,", ",d.total,"문제 중 ",d.wrong,"개 틀림"]})]}),s.jsxs("b",{children:[g.length,"문제 풀기"]})]})},d.subject+d.unit)})})]})]})]})}const v4=r=>/^\s*\|.*\|\s*$/.test(r),cs=r=>/^\s*\|[\s:|-]*-[\s:|-]*\|\s*$/.test(r),g4=r=>r.trim().slice(1,-1).split("|").map(i=>i.trim());function O4(r){const i=r.findIndex(cs),u=r.filter(f=>!cs(f)).map(g4);let l=Math.max(i,0);for(;l<u.length-1&&u[l][0]==="";)l++;return{head:u.slice(0,l),body:u.slice(l)}}function S4(r){const i=[];return r.forEach((u,l)=>{u===""&&l>1?i[i.length-1].span++:i.push({text:u,span:1})}),i}function X4({head:r,body:i}){return s.jsx("div",{className:"data-table",tabIndex:0,role:"region","aria-label":"자료 표",children:s.jsxs("table",{children:[r.length>0&&s.jsx("thead",{children:r.map((u,l)=>s.jsx("tr",{children:(r.length>1?S4(u):u.map(f=>({text:f,span:1}))).map((f,h)=>s.jsx("th",{scope:f.span>1?"colgroup":"col",colSpan:f.span,children:f.text},h))},l))}),s.jsx("tbody",{children:i.map((u,l)=>s.jsx("tr",{children:u.map((f,h)=>s.jsx("td",{children:f},h))},l))})]})})}function X1({text:r}){const i=[];for(const u of r.split(`
`)){const l=v4(u),f=i[i.length-1];(f==null?void 0:f.table)===l?f.lines.push(u):i.push({table:l,lines:[u]})}return s.jsx(s.Fragment,{children:i.map((u,l)=>{if(u.table&&u.lines.length>1)return s.jsx(X4,{...O4(u.lines)},l);const f=u.lines.join(`
`).trim();return f&&s.jsx("p",{children:f},l)})})}function ll(r){return r.trim().replace(/\n?\(\d{4}년 제\d+회 .*\)$/,"").trim()}function is(r){const i=r.explanation.match(/번 ([1-5])번 선지/);return i&&r.no.endsWith(`-${i[1]}`)?Number(i[1])-1:-1}function b4({text:r}){const i=r.split(/((?:옳지|적합하지|적절하지|해당하지|허용되지|포함되지) ?(?:않은|않는)|아닌|틀린|잘못된)(?= 것)/);return s.jsx(s.Fragment,{children:i.map((u,l)=>l%2?s.jsx("u",{children:u},l):u)})}function A4(r){const i=r.trim().replace(/\(\s*([ㄱ-ㅎ])\s*\)/g,"( $1 )"),u=i.indexOf(`

`);return u<0?{ask:i,passage:""}:{ask:i.slice(0,u),passage:i.slice(u).trim()}}function b1({problem:r,oxNotes:i=[],answer:u,revealed:l=!1,accepted:f=!1,showUnit:h=!0,onAnswer:y,onAccept:q}){const d=f||oo(r,u),{ask:g,passage:E}=A4(r.question),{subject:O,unit:T}=He(r.reference),C=r.type==="short-answer"?gl(r.answer):[],D=Array.isArray(u)?u:C.map(()=>""),B=new Map(i.map(Y=>[is(Y),Y])),$=i.filter(Y=>is(Y)<0),en=/옳|맞|틀린|잘못된/.test(r.question),Q=ll(r.explanation);function tn(){return r.type==="choice"?`정답은 ${r.options.findIndex(Y=>Y.correct)+1}번이에요`:r.type==="ox"?`정답은 ${r.correct?"O":"X"}예요`:C.length===1?"정답을 확인하세요":`${C.length}개 중 ${C.filter((Y,Z)=>Aa(D[Z],Y,r.question)).length}개 맞았어요`}function un(){return f?"맞은 것으로 처리했어요":d?"정답이에요":`${u===null?"":"오답, "}${tn()}`}function on(Y,Z){return l?Z?"right":Y?"wrong":"":Y?"picked":""}return s.jsxs("main",{className:"qz-body",children:[s.jsxs("p",{className:"qz-source",children:[[O,h&&T].filter(Boolean).join(", ")," (",ys(r),")"]}),s.jsx("h1",{className:"qz-question",children:s.jsx(b4,{text:g})}),E&&s.jsx("div",{className:"qz-passage",children:s.jsx(X1,{text:E})}),s.jsx("div",{role:"status",children:l&&s.jsx("p",{className:`qz-result ${d?"right":"wrong"}`,children:un()})}),r.type==="choice"&&s.jsx("div",{className:"qz-options",children:r.options.map((Y,Z)=>{const U=B.get(Z),On=on(u===Z,!!Y.correct);return s.jsxs("button",{type:"button",className:`qz-option ${On}`,"aria-pressed":u===Z,disabled:l,onClick:()=>y(Z),children:[s.jsx("span",{className:"qz-num",children:Z+1}),s.jsxs("span",{children:[l&&On&&s.jsx("span",{className:"sr-only",children:On==="right"?"정답 보기: ":"내가 고른 오답: "}),Y.text,l&&(U==null?void 0:U.type)==="ox"&&s.jsxs("span",{className:"qz-note",children:[en&&s.jsx("b",{className:U.correct?"true":"false",children:U.correct?"맞는 설명. ":"틀린 설명. "}),ll(U.explanation)]})]})]},Z)})}),r.type==="ox"&&s.jsx("div",{className:"qz-ox",children:[!0,!1].map(Y=>s.jsx("button",{type:"button",className:on(u===Y,r.correct===Y),"aria-pressed":u===Y,disabled:l,onClick:()=>y(Y),children:Y?"O":"X"},String(Y)))}),C.map((Y,Z)=>{const U=f||Aa(D[Z],Y,r.question);return s.jsxs("div",{className:`qz-blank ${l?U?"right":"wrong":""}`,children:[s.jsx("label",{htmlFor:`blank-${Z}`,children:Y.label?`( ${Y.label} )`:"답"}),s.jsx("input",{id:`blank-${Z}`,type:"text",autoComplete:"off",enterKeyHint:Z+1<C.length?"next":"done",value:D[Z],readOnly:l,onChange:On=>y(D.map((ye,Sn)=>Sn===Z?On.target.value:ye))}),l&&s.jsx("p",{children:U&&!f?"맞았어요":`정답: ${Y.answer}`})]},Z)}),C.length>0&&!l&&s.jsx("p",{className:"qz-hint",children:"띄어쓰기나 단위를 붙여 써도 맞은 것으로 채점해요."}),C.length>0&&l&&q&&!d&&u!==null&&s.jsx("button",{type:"button",className:"qz-link",onClick:q,children:"표현만 달라요, 맞은 것으로 하기"}),l&&Q&&s.jsxs("section",{className:"qz-explain",children:[s.jsx("h2",{children:"해설"}),s.jsx("p",{children:Q})]}),l&&$.length>0&&s.jsxs("section",{className:"qz-explain",children:[s.jsx("h2",{children:"하나씩 살펴보기"}),s.jsx("ul",{children:$.map(Y=>Y.type==="ox"&&s.jsxs("li",{children:[s.jsx("b",{className:Y.correct?"true":"false",children:Y.correct?"O":"X"}),s.jsxs("span",{children:[Y.question,s.jsx("span",{className:"qz-note",children:ll(Y.explanation)})]})]},Y.id))})]}),l&&!Q&&i.length===0&&s.jsx("p",{className:"qz-hint",children:"아직 해설이 없는 문제예요."})]})}const _4=300;function E4(r){const i=Math.ceil(r);return`${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`}function T4({session:r,problems:i,onChange:u,onSubmitPart:l,onExit:f}){const{started:h,index:y,answers:q,remaining:d}=r,[g,E]=W.useState(!1),[O,T]=W.useState(!1),C=P0[r.exam][r.part],D=W.useRef({onChange:u,onSubmitPart:l});W.useEffect(()=>{D.current={onChange:u,onSubmitPart:l}}),W.useEffect(()=>{if(!h)return;let tn=Date.now();const un=setInterval(()=>{const on=Date.now(),Y=document.hidden?0:Math.min(on-tn,3e3)/1e3;tn=on,Y>0&&D.current.onChange(Z=>({...Z,remaining:Math.max(0,Z.remaining-Y)}))},1e3);return()=>clearInterval(un)},[h,r.part]);const B=h&&d<=0;if(W.useEffect(()=>{B&&(E(!1),T(!1),D.current.onSubmitPart())},[B]),W.useEffect(()=>{window.scrollTo(0,0)},[y,g,h]),!h)return s.jsxs("div",{className:"qz qz-panel",children:[s.jsxs("h1",{children:[Pr(r)," ",C.name]}),s.jsxs("p",{children:[C.subjects.join(", "),s.jsx("br",{}),i.length,"문제, ",C.minutes,"분"]}),s.jsx("p",{className:"qz-hint",children:"다른 화면으로 가면 시간이 멈추고, 시간이 다 되면 자동으로 제출돼요. 채점은 마지막 교시를 낸 뒤에 해요."}),s.jsxs("button",{type:"button",className:"qz-btn primary",onClick:()=>u(tn=>({...tn,started:!0})),children:[C.name," 시작하기"]}),s.jsx("button",{type:"button",className:"qz-btn",onClick:f,children:"나중에 하기"})]});const $=i[Math.min(y,i.length-1)],en=i.filter(tn=>!W0(q[tn.id])).length,Q=tn=>{u(un=>({...un,index:tn})),E(!1),T(!1)};return s.jsxs("div",{className:"qz",children:[s.jsxs("header",{className:"qz-top",children:[s.jsxs("div",{children:[s.jsx("button",{type:"button",className:"qz-link",onClick:f,children:"나가기"}),s.jsxs("span",{children:[Pr(r)," ",C.name]}),s.jsx("strong",{className:`mock-clock ${d<=_4?"low":""}`,role:"timer","aria-label":"남은 시간",children:E4(d)})]}),s.jsx("div",{className:"qz-bar",children:s.jsx("span",{style:{width:`${(i.length-en)/i.length*100}%`}})})]}),g?s.jsxs(s.Fragment,{children:[s.jsxs("main",{className:"qz-body",children:[s.jsx("h1",{className:"qz-question",children:en>0?`안 푼 문제가 ${en}개 있어요`:"모든 문제에 답했어요"}),C.subjects.map(tn=>{var un;return s.jsxs("section",{className:"sheet",children:[s.jsx("h2",{children:(un=I0.find(on=>on.name===tn))==null?void 0:un.short}),s.jsx("div",{children:i.map((on,Y)=>{if(a0(on)!==tn)return null;const Z=q[on.id],U=typeof Z=="number"?Z+1:W0(Z)?"씀":"";return s.jsxs("button",{type:"button",className:U?"filled":"","aria-current":on===$||void 0,"aria-label":`${on.no}번, ${U?"답함":"안 풂"}`,onClick:()=>Q(Y),children:[on.no,s.jsx("b",{children:U||"·"})]},on.id)})})]},tn)})]}),s.jsx("footer",{className:"qz-foot",children:O?s.jsxs("div",{className:"mock-confirm",role:"alert",children:[s.jsxs("p",{children:[en>0?`안 푼 ${en}문제는 틀린 것으로 채점돼요. `:"","제출하면 고칠 수 없어요."]}),s.jsxs("div",{children:[s.jsx("button",{type:"button",className:"qz-btn",onClick:()=>T(!1),children:"취소"},"cancel"),s.jsx("button",{type:"button",className:"qz-btn primary",onClick:()=>{T(!1),E(!1),l()},children:"제출하기"},"submit")]})]}):s.jsxs(s.Fragment,{children:[s.jsx("button",{type:"button",className:"qz-btn",onClick:()=>E(!1),children:"계속 풀기"},"back"),s.jsxs("button",{type:"button",className:"qz-btn primary",onClick:()=>T(!0),children:[C.name," 끝내기"]},"ask")]})})]}):s.jsxs(s.Fragment,{children:[s.jsx(b1,{problem:$,answer:q[$.id]??null,showUnit:!1,onAnswer:tn=>u(un=>{const on={...un.answers};return typeof tn=="number"&&on[$.id]===tn?delete on[$.id]:on[$.id]=tn,{...un,answers:on}})},$.id),s.jsxs("footer",{className:"qz-foot",children:[s.jsx("button",{type:"button",className:"qz-btn",disabled:y===0,onClick:()=>Q(y-1),children:"이전"}),s.jsx("button",{type:"button",className:"qz-btn",onClick:()=>E(!0),children:"답안지"}),s.jsx("button",{type:"button",className:"qz-btn primary",onClick:()=>y+1<i.length?Q(y+1):E(!0),children:"다음"})]})]})]})}function j4({problem:r,showAnswer:i=!0}){return s.jsxs("div",{className:"problem-detail",children:[s.jsxs("div",{className:"detail-question",children:[s.jsx("strong",{children:"문제"}),s.jsx(X1,{text:r.question})]}),r.type==="choice"&&s.jsx("ol",{className:"options-list",children:r.options.map((u,l)=>s.jsxs("li",{className:i&&u.correct?"correct-option":"",children:[i&&u.correct&&s.jsx("span",{className:"correct-mark",children:"✓ "}),u.text]},l))}),r.type==="ox"&&i&&s.jsxs("p",{className:"ox-answer",children:["정답: ",s.jsx("strong",{children:r.correct?"O":"X"})]}),r.type==="short-answer"&&i&&s.jsxs("p",{className:"short-answer",children:["정답: ",s.jsx("strong",{children:r.answer})]}),i&&r.explanation&&s.jsxs("div",{className:"explanation",children:[s.jsx("strong",{children:"해설"}),s.jsx("p",{children:r.explanation})]}),r.reference&&s.jsxs("p",{className:"reference",children:["참조: ",r.reference]})]})}function N4({problems:r,wrongIds:i,onEdit:u,onDelete:l,onQuiz:f}){const[h,y]=W.useState(""),[q,d]=W.useState(""),[g,E]=W.useState(""),[O,T]=W.useState(!1),[C,D]=W.useState(""),[B,$]=W.useState(null),en=[...new Set(r.filter(U=>U.type!=="ox").map(U=>U.year))].sort((U,On)=>On.localeCompare(U)),Q=[...new Set(r.map(U=>He(U.reference).subject).filter(Boolean))].sort((U,On)=>U.localeCompare(On,"ko")),tn=[...new Set(r.map(U=>He(U.reference)).filter(U=>!q||U.subject===q).map(U=>U.unit).filter(Boolean))].sort((U,On)=>U.localeCompare(On,"ko"));function un(U){d(U),E("")}const on=r.filter(U=>U.type!=="ox"&&i.has(U.id)).length,Y=r.filter(U=>{const On=He(U.reference);return!(U.type==="ox"||h&&U.year!==h||q&&On.subject!==q||g&&On.unit!==g||O&&!i.has(U.id)||C&&!U.question.includes(C)&&!U.reference.includes(C)&&!U.no.includes(C))}),Z={choice:"5지선다",ox:"O/X","short-answer":"단답형"};return s.jsxs("div",{className:"problem-list",children:[s.jsxs("div",{className:"filters",children:[s.jsx("input",{type:"text",placeholder:"문제 검색...",value:C,onChange:U=>D(U.target.value),className:"search-input"}),s.jsxs("select",{value:h,onChange:U=>y(U.target.value),children:[s.jsx("option",{value:"",children:"전체 연도"}),en.map(U=>s.jsxs("option",{value:U,children:[U,"년"]},U))]}),s.jsxs("select",{value:q,onChange:U=>un(U.target.value),children:[s.jsx("option",{value:"",children:"전체 과목"}),Q.map(U=>s.jsx("option",{value:U,children:U},U))]}),s.jsxs("select",{value:g,onChange:U=>E(U.target.value),disabled:tn.length===0,children:[s.jsx("option",{value:"",children:"전체 단원"}),tn.map(U=>s.jsx("option",{value:U,children:U},U))]}),s.jsxs("button",{className:`btn-filter-wrong ${O?"active":""}`,onClick:()=>T(U=>!U),disabled:on===0,children:["오답만 (",on,")"]}),s.jsxs("span",{className:"count",children:[Y.length,"문제"]}),s.jsx("button",{className:"btn-quiz-filtered",disabled:Y.length===0,onClick:()=>{f(Y,q==="민법"||q==="공동주택시설개론"||q==="")},children:"검색 결과로 퀴즈"})]}),Y.length===0?s.jsx("p",{className:"empty",children:"문제가 없습니다."}):s.jsx("ul",{className:"problem-items",children:Y.map(U=>s.jsxs("li",{className:"problem-item",children:[s.jsxs("div",{className:"problem-header",onClick:()=>$(B===U.id?null:U.id),children:[s.jsxs("div",{className:"problem-meta",children:[s.jsxs("span",{className:"badge year",children:[U.year,"년"]}),s.jsx("span",{className:"badge type",children:Z[U.type]}),s.jsxs("span",{className:"problem-no",children:["제",U.no,"번"]}),i.has(U.id)&&s.jsx("span",{className:"badge wrong",children:"오답"})]}),s.jsxs("p",{className:"problem-question-preview",children:[U.question.slice(0,80),U.question.length>80?"...":""]}),s.jsx("span",{className:"expand-icon",children:B===U.id?"▲":"▼"})]}),B===U.id&&s.jsxs("div",{className:"problem-expanded",children:[s.jsx(j4,{problem:U}),s.jsxs("div",{className:"problem-actions",children:[s.jsx("button",{className:"btn-edit",onClick:()=>u(U),children:"편집"}),s.jsx("button",{className:"btn-delete",onClick:()=>l(U.id),children:"삭제"})]})]})]},U.id))})]})}function C4(r){const i={year:"",no:"",type:"choice",question:"",reference:"",explanation:"",options:["","","","",""],correctOption:0,oxCorrect:!0,answer:""};if(!r)return i;const u={...i,year:r.year,no:r.no,type:r.type,question:r.question,reference:r.reference,explanation:r.explanation};return r.type==="choice"?(u.options=r.options.map(l=>l.text),u.correctOption=r.options.findIndex(l=>l.correct===!0)):r.type==="ox"?u.oxCorrect=r.correct:r.type==="short-answer"&&(u.answer=r.answer),u}function z4({initial:r,onSubmit:i,onCancel:u}){const[l,f]=W.useState(()=>C4(r)),[h,y]=W.useState([]);function q(T,C){f(D=>({...D,[T]:C}))}function d(T,C){const D=[...l.options];D[T]=C,f(B=>({...B,options:D}))}function g(){const T=[];return l.year.trim()||T.push("연도를 입력하세요."),l.no.trim()||T.push("문제번호를 입력하세요."),l.question.trim()||T.push("문제를 입력하세요."),l.type==="choice"&&l.options.some(C=>!C.trim())&&T.push("5개 보기를 모두 입력하세요."),l.type==="short-answer"&&!l.answer.trim()&&T.push("정답을 입력하세요."),y(T),T.length===0}function E(){const T={id:(r==null?void 0:r.id)??crypto.randomUUID(),year:l.year.trim(),no:l.no.trim(),question:l.question.trim(),reference:l.reference.trim(),explanation:l.explanation.trim()};if(l.type==="choice"){const C=l.options.map((D,B)=>({text:D.trim(),...B===l.correctOption?{correct:!0}:{}}));return{...T,type:"choice",options:C}}return l.type==="ox"?{...T,type:"ox",correct:l.oxCorrect}:{...T,type:"short-answer",answer:l.answer.trim()}}function O(T){T.preventDefault(),g()&&i(E())}return s.jsxs("form",{className:"problem-form",onSubmit:O,children:[s.jsx("h2",{children:r?"문제 편집":"문제 추가"}),h.length>0&&s.jsx("ul",{className:"form-errors",children:h.map((T,C)=>s.jsx("li",{children:T},C))}),s.jsxs("div",{className:"form-row",children:[s.jsxs("label",{children:["연도",s.jsx("input",{type:"text",placeholder:"예: 2023",value:l.year,onChange:T=>q("year",T.target.value)})]}),s.jsxs("label",{children:["문제번호",s.jsx("input",{type:"text",placeholder:"예: 1",value:l.no,onChange:T=>q("no",T.target.value)})]}),s.jsxs("label",{children:["유형",s.jsxs("select",{value:l.type,onChange:T=>q("type",T.target.value),children:[s.jsx("option",{value:"choice",children:"5지선다"}),s.jsx("option",{value:"ox",children:"O/X"}),s.jsx("option",{value:"short-answer",children:"단답형"})]})]})]}),s.jsxs("label",{className:"form-block",children:["문제 ",s.jsx("span",{className:"hint",children:"(markdown 지원)"}),s.jsx("textarea",{rows:3,value:l.question,onChange:T=>q("question",T.target.value),placeholder:"문제를 입력하세요..."})]}),l.type==="choice"&&s.jsxs("div",{className:"options-form",children:[s.jsx("p",{className:"form-label",children:"보기 (정답 선택)"}),l.options.map((T,C)=>s.jsxs("div",{className:"option-row",children:[s.jsx("input",{type:"radio",name:"correct",checked:l.correctOption===C,onChange:()=>q("correctOption",C)}),s.jsx("span",{className:"option-num",children:C+1}),s.jsx("input",{type:"text",value:T,onChange:D=>d(C,D.target.value),placeholder:`보기 ${C+1}`})]},C))]}),l.type==="ox"&&s.jsxs("div",{className:"ox-form",children:[s.jsx("p",{className:"form-label",children:"정답"}),s.jsxs("label",{children:[s.jsx("input",{type:"radio",checked:l.oxCorrect===!0,onChange:()=>q("oxCorrect",!0)}),"O (옳음)"]}),s.jsxs("label",{children:[s.jsx("input",{type:"radio",checked:l.oxCorrect===!1,onChange:()=>q("oxCorrect",!1)}),"X (틀림)"]})]}),l.type==="short-answer"&&s.jsxs("label",{className:"form-block",children:["정답",s.jsx("input",{type:"text",value:l.answer,onChange:T=>q("answer",T.target.value),placeholder:"정답을 입력하세요..."})]}),s.jsxs("label",{className:"form-block",children:["참조",s.jsx("input",{type:"text",value:l.reference,onChange:T=>q("reference",T.target.value),placeholder:"예: 공동주택관리법 제2조"})]}),s.jsxs("label",{className:"form-block",children:["해설 ",s.jsx("span",{className:"hint",children:"(markdown 지원)"}),s.jsx("textarea",{rows:4,value:l.explanation,onChange:T=>q("explanation",T.target.value),placeholder:"해설을 입력하세요..."})]}),s.jsxs("div",{className:"form-actions",children:[s.jsx("button",{type:"submit",className:"btn-primary",children:r?"저장":"추가"}),s.jsx("button",{type:"button",className:"btn-cancel",onClick:u,children:"취소"})]})]})}function M4({problem:r,oxNotes:i,answer:u,revealed:l,accepted:f,canAccept:h,isLast:y,onAnswer:q,onSubmit:d,onAccept:g,onRetry:E,onNext:O}){return s.jsxs("form",{className:"qz-form",onSubmit:T=>{T.preventDefault(),!l&&W0(u)&&d(u)},children:[s.jsx(b1,{problem:r,oxNotes:i,answer:u,revealed:l,accepted:f,onAnswer:q,onAccept:h?g:void 0}),s.jsx("footer",{className:"qz-foot",children:l?s.jsxs(s.Fragment,{children:[s.jsx("button",{type:"button",className:"qz-btn",onClick:E,children:"다시 풀기"},"retry"),s.jsx("button",{type:"button",className:"qz-btn primary",onClick:O,children:y?"결과 보기":"다음 문제"},"next")]}):s.jsxs(s.Fragment,{children:[s.jsx("button",{type:"button",className:"qz-btn",onClick:()=>d(null),children:"모르겠어요"},"skip"),s.jsx("button",{type:"submit",className:"qz-btn primary",disabled:!W0(u),children:"정답 확인"},"check")]})})]})}function w4(r){return/않은|아닌|틀린|잘못된|옳지/.test(r)}function R4(r){const i=w4(r.question);return r.options.map((u,l)=>({id:`${r.id}-ox-${l}`,year:r.year,no:`${r.no}-${l+1}`,type:"ox",question:u.text,reference:r.reference,explanation:`[원문] ${r.question}

${r.explanation??""}`.trim(),correct:i?!u.correct:!!u.correct}))}function D4(r){return r.options.every(i=>/^[ㄱ-ㅎ,\s]+$/.test(i.text.trim()))}function ls(r){return r.type==="choice"&&!D4(r)&&r.reference.includes("민법")&&/않은|아닌|틀린|잘못된|옳지|옳은/.test(r.question)}function U4({problems:r,oxByParent:i,oxParentIds:u,isMinjub:l,shuffle:f,progress:h,onRecord:y,onExit:q,onRetryWrong:d}){const g=l?r.filter(G=>i.has(G.id)||ls(G)).length:0,[E,O]=W.useState(g===0),[T,C]=W.useState(!1),D=W.useMemo(()=>{if(!E)return[];const G=[];for(const J of r){const rn=T?i.get(J.id)??(ls(J)?R4(J):void 0):void 0;rn?G.push(...rn.map(mn=>({problem:mn,sourceId:J.id,recordId:J.id}))):G.push({problem:J,sourceId:J.id,recordId:u.get(J.id)??J.id})}return f?G.sort(()=>Math.random()-.5):G},[E,T,r,i,u,f]),[B,$]=W.useState(0),[en,Q]=W.useState(null),[tn,un]=W.useState(!1),[on,Y]=W.useState(null),[Z,U]=W.useState(),[On,ye]=W.useState(!1),[Sn,Mn]=W.useState(0),[oe,ae]=W.useState([]),[Pn,z]=W.useState(!1),H=W.useRef(null);W.useEffect(()=>{var G;window.scrollTo(0,0),(G=H.current)==null||G.focus({preventScroll:!0})},[B,tn,Pn,E]);const F=D[B],xn=D.length;if(!E)return s.jsxs("div",{className:"qz qz-panel",ref:H,tabIndex:-1,children:[s.jsx("h1",{children:"어떻게 풀까요?"}),s.jsxs("label",{className:"qz-check",children:[s.jsx("input",{type:"checkbox",checked:T,onChange:G=>C(G.target.checked)}),s.jsxs("span",{children:[s.jsx("strong",{children:"보기를 하나씩 O/X로 풀기"}),s.jsxs("small",{children:[g,"문제의 보기를 각각 O/X 문제로 바꿉니다"]})]})]}),s.jsx("button",{type:"button",className:"qz-btn primary",onClick:()=>O(!0),children:"시작하기"}),s.jsx("button",{type:"button",className:"qz-btn",onClick:q,children:"취소"})]});function dn(G,J){const rn=F.recordId!==F.problem.id;y(F.problem.id,F.recordId,ds(G,J,$0(),rn))}function m(G){if(Q(G),un(!0),on!==null)return;const J=oo(F.problem,G),rn=h[F.recordId];Y(J),U(rn),dn(rn,J),J?Mn(Sn+1):ae([...oe,F])}function N(){ae(oe.filter(G=>G!==F)),Y(!0),ye(!0),Mn(Sn+1),dn(Z,!0)}function L(){Q(null),un(!1),ye(!1)}function K(){if(B+1>=xn){z(!0);return}L(),Y(null),$(B+1)}if(Pn){const G=new Set(oe.map(rn=>rn.sourceId)),J=r.filter(rn=>G.has(rn.id));return s.jsxs("div",{className:"qz qz-panel",ref:H,tabIndex:-1,children:[s.jsxs("h1",{children:[xn,"문제 중 ",Sn,"문제 맞혔어요"]}),s.jsxs("p",{className:"qz-score",children:[Math.round(Sn/xn*100),"점"]}),oe.length>0&&s.jsx("p",{children:"틀린 문제는 내일 오답 복습에 다시 나와요."}),J.length>0&&s.jsxs("button",{type:"button",className:"qz-btn primary",onClick:()=>d(J),children:["틀린 ",J.length,"문제 다시 풀기"]}),s.jsx("button",{type:"button",className:"qz-btn",onClick:q,children:"돌아가기"})]})}return s.jsxs("div",{className:"qz",ref:H,tabIndex:-1,children:[s.jsxs("header",{className:"qz-top",children:[s.jsxs("div",{children:[s.jsx("button",{type:"button",className:"qz-link",onClick:q,children:"그만하기"}),s.jsxs("span",{children:[B+1," / ",xn]})]}),s.jsx("div",{className:"qz-bar",children:s.jsx("span",{style:{width:`${(B+1)/xn*100}%`}})})]}),s.jsx(M4,{problem:F.problem,oxNotes:i.get(F.problem.id)??[],answer:en,revealed:tn,accepted:On,canAccept:on===!1,isLast:B+1>=xn,onAnswer:Q,onSubmit:m,onAccept:N,onRetry:L,onNext:K},F.problem.id)]})}const B4=2,H4=10;function L4({problems:r,progress:i,today:u,onStart:l}){const f=Ol(r,i,u),y=r.filter(O=>pl(i[O.id])).map(O=>fs(u,i[O.id].due)),q=[{label:"내일",count:y.filter(O=>O===1).length},{label:"2~3일 뒤",count:y.filter(O=>O===2||O===3).length},{label:"4일 뒤부터",count:y.filter(O=>O>3).length},{label:"다 외움",count:r.filter(O=>l3(i[O.id])).length,done:!0}],d=Math.max(1,...q.map(O=>O.count)),g=r.filter(O=>pl(i[O.id])&&i[O.id].wrongCount>=B4).sort((O,T)=>i[T.id].wrongCount-i[O.id].wrongCount).slice(0,H4),E=q.every(O=>O.count===0)&&f.length===0;return s.jsxs("div",{className:"page",children:[s.jsxs("header",{className:"hero",children:[s.jsx("h1",{children:f.length>0?`오늘 복습할 문제 ${f.length}개`:E?"아직 틀린 문제가 없어요":"오늘 복습은 끝났어요"}),s.jsx("p",{children:E?"문제를 풀다 틀리면 여기에 모여요.":"맞히면 3일, 7일 뒤에 다시 나오고, 틀리면 내일 다시 나와요."}),f.length>0&&s.jsx("button",{type:"button",className:"big-btn light",onClick:()=>l(f),children:"복습 시작하기"})]}),!E&&s.jsxs("main",{className:"page-body",children:[s.jsx("h2",{children:"다음에 나올 때"}),s.jsx("dl",{className:"bars",children:q.map(O=>s.jsxs("div",{children:[s.jsx("dt",{children:O.label}),s.jsxs("dd",{children:[s.jsx("span",{className:"bar",children:s.jsx("span",{className:O.done?"done":"",style:{width:`${O.count/d*100}%`}})}),s.jsx("b",{children:O.count})]})]},O.label))}),g.length>0&&s.jsxs(s.Fragment,{children:[s.jsx("h2",{children:"자주 틀리는 문제"}),s.jsx("ul",{className:"frequent",children:g.map(O=>s.jsx("li",{children:s.jsxs("button",{type:"button",onClick:()=>l([O]),children:[s.jsxs("span",{children:[s.jsx("strong",{children:O.question.trim().split(`
`)[0]}),s.jsxs("small",{children:[He(O.reference).subject," ",ys(O)]})]}),s.jsxs("b",{children:[i[O.id].wrongCount,"번 틀림"]})]})},O.id))})]})]})]})}const o0=50,us=10,ul=250,xs=10;function Y4({scores:r}){const i=r.map(u=>`${u.short} ${u.score===null?"점수 없음":`${u.score}점`}`).join(", ");return s.jsxs("svg",{className:"skyline",viewBox:"0 12 390 290",role:"img","aria-label":`과목별 예상 점수. ${i}. 과락 ${ut}점, 평균 ${Re}점`,children:[s.jsx("defs",{children:[["off","#0d5358"],["on","#ffe27a"]].map(([u,l])=>s.jsx("pattern",{id:`win-${u}`,width:"12.5",height:xs,patternUnits:"userSpaceOnUse",children:s.jsx("rect",{x:"3",y:"2.5",width:"6.5",height:"5.5",fill:l})},u))}),r.map((u,l)=>{const f=14+l*(o0+us)+(u.exam===2?us:0),h=Math.round((u.score??0)/5)*xs;return s.jsxs("g",{transform:`translate(${f} ${ul-200})`,children:[s.jsx("rect",{x:"16",y:"-8",width:"18",height:"8",fill:"#2f8084"}),s.jsx("rect",{width:o0,height:"200",fill:"#25757a"}),s.jsx("rect",{x:o0-6,width:"6",height:"200",fill:"#1b6266"}),s.jsx("rect",{width:o0,height:"200",fill:"url(#win-off)"}),s.jsx("rect",{y:200-h,width:o0,height:h,fill:"url(#win-on)"}),s.jsx("text",{className:"score",x:o0/2,y:"-14",style:u.score!==null&&u.score<ut?{fill:"#ffb39e"}:void 0,children:u.score??"–"}),s.jsx("text",{className:"name",x:o0/2,y:"220",children:u.short})]},u.name)}),s.jsx("rect",{y:ul,width:"390",height:"2",fill:"#2f8084"}),[[Re,"평균"],[ut,"과락"]].map(([u,l])=>s.jsxs("g",{transform:`translate(0 ${ul-u*2})`,children:[s.jsx("path",{d:"M0 0H390",stroke:"#fff",strokeWidth:"1.5",strokeDasharray:"5 4"}),s.jsx("rect",{x:"330",y:"-11",width:"60",height:"22",fill:"#fff"}),s.jsxs("text",{className:"line",x:"360",y:"5",children:[l," ",u]})]},u)),s.jsx("text",{className:"exam",x:"99",y:"291",children:"1차 시험"}),s.jsx("text",{className:"exam",x:"259",y:"291",children:"2차 시험"})]})}const K4={1:"2027-06-26",2:"2027-09-18"};function G4(r,i){const u=i.filter(y=>y.exam===r),l=u.filter(y=>y.score===null);if(l.length>0)return{title:`${r}차 예상 점수를 알아볼까요?`,detail:`${l.map(y=>`${y.short} ${qs-y.answered}문제`).join(", ")}만 더 풀면 나와요`};const f=u.filter(y=>y.score<ut);if(f.length>0)return{title:`${f.map(y=>y.short).join(", ")} 과락을 먼저 막아야 해요`,detail:`한 과목이라도 ${ut}점이 안 되면 불합격이에요`};const h=u.reduce((y,q)=>y+q.score,0)/u.length;return h<Re?{title:`${r}차 합격선까지 평균 ${Math.ceil(Re-h)}점 모자라요`,detail:`지금 예상 평균은 ${Math.floor(h)}점이에요`}:{title:`${r}차 합격선 ${Re}점을 넘었어요`,detail:r===1?`지금 예상 평균은 ${Math.floor(h)}점이에요`:"2차는 상대평가라 더 높을수록 안전해요"}}function Q4(r){const[,i,u]=r.split("-").map(Number);return`${i}월 ${u}일`}function Z4({problems:r,progress:i,plan:u,settings:l,today:f,onSettingsChange:h,onStart:y,onMore:q}){const[d,g]=W.useState(!1),E=vs(r,i),{title:O,detail:T}=G4(l.exam,E),C=l.date??K4[l.exam],D=fs(f,C),B=new Set(r.map(Q=>Q.id)),$=new Set(u.done),en=m3(u,r);return s.jsxs("div",{className:"page",children:[s.jsxs("header",{className:"hero",children:[s.jsxs("div",{className:"hero-top",children:[s.jsxs("strong",{children:[l.exam,"차 시험",D>0?` D-${D}`:D===0?" 오늘":""]}),s.jsx("button",{type:"button",className:"text-btn","aria-expanded":d,onClick:()=>g(!d),children:d?"닫기":D<0?"시험일 정하기":`${l.date?"시험일":"예상일"} ${Q4(C)} 바꾸기`})]}),d&&s.jsxs("div",{className:"exam-form",children:[s.jsx("label",{htmlFor:"exam",children:"준비하는 시험"}),s.jsxs("select",{id:"exam",value:l.exam,onChange:Q=>h({exam:Number(Q.target.value),date:null}),children:[s.jsx("option",{value:1,children:"1차 시험"}),s.jsx("option",{value:2,children:"2차 시험"})]}),s.jsx("label",{htmlFor:"exam-date",children:"시험일"}),s.jsx("input",{id:"exam-date",type:"date",value:C,min:f,onChange:Q=>h({...l,date:Q.target.value||null})})]}),s.jsx("h1",{children:O}),s.jsx("p",{children:T}),s.jsx(Y4,{scores:E})]}),s.jsxs("main",{className:"page-body",children:[s.jsx("h2",{children:en.length>0?`오늘 할 공부, 약 ${d3(en)}분`:"오늘 공부를 모두 마쳤어요"}),s.jsx("ul",{className:"tasks",children:u.tasks.map((Q,tn)=>{const un=Q.ids.filter(Y=>B.has(Y)),on=un.filter(Y=>$.has(Y)).length;return s.jsxs("li",{children:[s.jsxs("span",{children:[s.jsx("strong",{children:Q.title}),s.jsx("small",{children:Q.description})]}),s.jsx("b",{children:on===0?`${un.length}문제`:on===un.length?"완료":`${on}/${un.length}`})]},tn)})}),en.length>0?s.jsx("button",{type:"button",className:"big-btn",onClick:()=>y(en),children:u.done.length>0?"이어서 풀기":"시작하기"}):s.jsx("button",{type:"button",className:"big-btn",onClick:q,children:"더 풀기"})]})]})}function V4({problems:r,onImport:i}){const u=W.useRef(null),[l,f]=W.useState(null),[h,y]=W.useState("merge");function q(E){var C;const O=(C=E.target.files)==null?void 0:C[0];if(!O)return;const T=new FileReader;T.onload=D=>{var $;const B=($=D.target)==null?void 0:$.result;f(p1(B))},T.readAsText(O,"utf-8")}function d(){!l||l.problems.length===0||(i(l.problems,h),f(null),u.current&&(u.current.value=""))}function g(){const E=n4(r),O=new Blob([E],{type:"text/yaml;charset=utf-8"}),T=URL.createObjectURL(O),C=document.createElement("a");C.href=T,C.download="problems.yaml",C.click(),URL.revokeObjectURL(T)}return s.jsxs("div",{className:"yaml-panel",children:[s.jsxs("div",{className:"yaml-section",children:[s.jsx("h3",{children:"YAML 가져오기"}),s.jsxs("div",{className:"import-row",children:[s.jsx("input",{ref:u,type:"file",accept:".yaml,.yml",onChange:q,className:"file-input"}),s.jsxs("label",{className:"mode-label",children:[s.jsx("input",{type:"radio",value:"merge",checked:h==="merge",onChange:()=>y("merge")}),"기존 문제에 추가"]}),s.jsxs("label",{className:"mode-label",children:[s.jsx("input",{type:"radio",value:"replace",checked:h==="replace",onChange:()=>y("replace")}),"전체 교체"]})]}),l&&s.jsxs("div",{className:"import-preview",children:[l.errors.length>0&&s.jsx("ul",{className:"import-errors",children:l.errors.map((E,O)=>s.jsx("li",{children:E},O))}),l.problems.length>0&&s.jsxs("p",{className:"import-ok",children:[l.problems.length,"개 문제를 읽었습니다.",l.errors.length>0&&` (오류 ${l.errors.length}개는 건너뜁니다)`]}),s.jsxs("div",{className:"import-actions",children:[s.jsx("button",{className:"btn-primary",disabled:l.problems.length===0,onClick:d,children:"가져오기"}),s.jsx("button",{className:"btn-cancel",onClick:()=>{f(null),u.current&&(u.current.value="")},children:"취소"})]})]})]}),s.jsxs("div",{className:"yaml-section",children:[s.jsx("h3",{children:"YAML 내보내기"}),s.jsxs("p",{className:"yaml-desc",children:["현재 ",r.length,"개 문제를 YAML 파일로 다운로드합니다."]}),s.jsx("button",{className:"btn-export",disabled:r.length===0,onClick:g,children:"problems.yaml 다운로드"})]}),s.jsxs("div",{className:"yaml-section yaml-schema",children:[s.jsx("h3",{children:"YAML 포맷 예시"}),s.jsx("pre",{className:"yaml-example",children:F4})]})]})}const F4=`# 5지선다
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
  answer: 2년`;function k4(){const[r,i]=W.useState(r4),[u,l]=W.useState(()=>a4(r)),[f,h]=W.useState(u4),[y,q]=W.useState(()=>$0()),[d,g]=W.useState(()=>{const m=i4();return(m==null?void 0:m.date)===y&&m.exam===f.exam?m:ba(r,u,y,f.exam)}),[E,O]=W.useState("today"),[T,C]=W.useState(null),[D,B]=W.useState(f4),[$,en]=W.useState(!1),[Q,tn]=W.useState(p4),[un,on]=W.useState(null),[Y,Z]=W.useState(null);W.useEffect(()=>c4(u),[u]),W.useEffect(()=>l4(d),[d]),W.useEffect(()=>x4(f),[f]),W.useEffect(()=>s4(D),[D]),W.useEffect(()=>y4(Q),[Q]),W.useEffect(()=>{const m=()=>q($0());return document.addEventListener("visibilitychange",m),()=>document.removeEventListener("visibilitychange",m)},[]),d.date!==y&&!Y&&g(ba(r,u,y,f.exam));const U=W.useMemo(()=>hs(r),[r]),On=W.useMemo(()=>c3(r,U),[r,U]),ye=W.useMemo(()=>new Set(Object.keys(u).filter(m=>pl(u[m]))),[u]);function Sn(m){O(m),on(null),window.scrollTo(0,0)}function Mn(m,N={}){Z({problems:m,isMinjub:N.isMinjub??!1,shuffle:N.shuffle??!1,round:((Y==null?void 0:Y.round)??0)+1})}function oe(m,N,L){l(K=>({...K,[N]:L})),g(K=>K.done.includes(m)||!K.tasks.some(G=>G.ids.includes(m))?K:{...K,done:[...K.done,m]})}function ae(m,N){D&&!confirm("풀던 모의고사가 있어요. 지우고 새로 시작할까요?")||(B({id:Date.now(),year:m,exam:N,part:0,started:!1,index:0,answers:{},remaining:P0[N][0].minutes*60}),en(!0))}function Pn(m){const N=P0[m.exam];if(m.part+1<N.length){const mn=m.part+1;B({...m,part:mn,started:!1,index:0,remaining:N[mn].minutes*60});return}const L=$0(),K=N.flatMap((mn,Tn)=>Gf(r,m,Tn)),G={...u};for(const mn of K)G[mn.id]=ds(G[mn.id],oo(mn,m.answers[mn.id]??null),L);l(G);const J=new Set(K.filter(mn=>W0(m.answers[mn.id])).map(mn=>mn.id));g(mn=>({...mn,done:[...new Set([...mn.done,...mn.tasks.flatMap(Tn=>Tn.ids).filter(Tn=>J.has(Tn))])]}));const rn={id:m.id,year:m.year,exam:m.exam,date:L,answers:m.answers};tn([rn,...Q]),B(null),en(!1),Sn("mock"),on(rn)}function z(m){m.exam!==f.exam&&g(ba(r,u,y,m.exam)),h(m)}function H(m){i(m),S1(m)}function F(m){H(E==="edit"?r.map(N=>N.id===m.id?m:N):[...r,m]),C(null),Sn("list")}function xn(m){confirm("이 문제를 삭제하시겠습니까?")&&H(r.filter(N=>N.id!==m))}if(Y)return s.jsx(U4,{problems:Y.problems,shuffle:Y.shuffle,oxByParent:On,oxParentIds:U,isMinjub:Y.isMinjub,progress:u,onRecord:oe,onExit:()=>{Z(null),window.scrollTo(0,0)},onRetryWrong:m=>Mn(m)},Y.round);if(D&&$)return s.jsx(T4,{session:D,problems:Gf(r,D,D.part),onChange:m=>B(N=>N&&m(N)),onSubmitPart:()=>Pn(D),onExit:()=>{en(!1),Sn("mock")}});const dn=E==="add"||E==="edit"||E==="yaml"?"list":E;return s.jsxs(s.Fragment,{children:[E==="today"&&s.jsx(Z4,{problems:r,progress:u,plan:d,settings:f,today:y,onSettingsChange:z,onStart:m=>Mn(m),onMore:()=>g(ba(r,u,y,f.exam))}),E==="review"&&s.jsx(L4,{problems:r,progress:u,today:y,onStart:m=>Mn(m)}),E==="mock"&&(un?s.jsx(q4,{problems:r,result:un,onStart:m=>Mn(m),onBack:()=>Sn("mock")}):s.jsx(d4,{problems:r,exam:f.exam,session:D,results:Q,onStart:ae,onResume:()=>en(!0),onOpenResult:m=>{on(m),window.scrollTo(0,0)}})),dn==="list"&&s.jsxs("div",{className:"app",children:[s.jsxs("header",{className:"app-header",children:[s.jsx("h1",{children:"문제"}),s.jsx("nav",{children:E==="list"?s.jsxs(s.Fragment,{children:[s.jsx("button",{onClick:()=>{C(null),Sn("add")},children:"문제 추가"}),s.jsx("button",{onClick:()=>Sn("yaml"),children:"가져오기·내보내기"})]}):s.jsx("button",{onClick:()=>{C(null),Sn("list")},children:"목록으로"})})]}),s.jsxs("main",{className:"app-main",children:[E==="list"&&s.jsx(N4,{problems:r,wrongIds:ye,onEdit:m=>{C(m),Sn("edit")},onDelete:xn,onQuiz:(m,N)=>Mn(m,{isMinjub:N,shuffle:!0})}),(E==="add"||E==="edit")&&s.jsx(z4,{initial:T,onSubmit:F,onCancel:()=>{C(null),Sn("list")}}),E==="yaml"&&s.jsx(V4,{problems:r,onImport:(m,N)=>{H(N==="replace"?m:[...r,...m]),Sn("list")}})]})]}),s.jsx(m4,{current:dn,dueCount:Ol(r,u,y).length,onSelect:Sn})]})}r3.createRoot(document.getElementById("root")).render(s.jsx(W.StrictMode,{children:s.jsx(k4,{})}));
