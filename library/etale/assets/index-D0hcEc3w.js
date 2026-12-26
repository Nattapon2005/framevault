var I1=Object.defineProperty;var B1=(o,e,i)=>e in o?I1(o,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[e]=i;var H=(o,e,i)=>B1(o,typeof e!="symbol"?e+"":e,i);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const h of u.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function s(l){if(l.ep)return;l.ep=!0;const u=i(l);fetch(l.href,u)}})();var Dd={exports:{}},Cl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var P_;function F1(){if(P_)return Cl;P_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,u){var h=null;if(u!==void 0&&(h=""+u),l.key!==void 0&&(h=""+l.key),"key"in l){u={};for(var d in l)d!=="key"&&(u[d]=l[d])}else u=l;return l=u.ref,{$$typeof:o,type:s,key:h,ref:l!==void 0?l:null,props:u}}return Cl.Fragment=e,Cl.jsx=i,Cl.jsxs=i,Cl}var I_;function H1(){return I_||(I_=1,Dd.exports=F1()),Dd.exports}var ut=H1(),Ud={exports:{}},le={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var B_;function V1(){if(B_)return le;B_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),v=Symbol.for("react.activity"),y=Symbol.for("react.view_transition"),S=Symbol.iterator;function E(U){return U===null||typeof U!="object"?null:(U=S&&U[S]||U["@@iterator"],typeof U=="function"?U:null)}var T={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,x={};function N(U,k,dt){this.props=U,this.context=k,this.refs=x,this.updater=dt||T}N.prototype.isReactComponent={},N.prototype.setState=function(U,k){if(typeof U!="object"&&typeof U!="function"&&U!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,U,k,"setState")},N.prototype.forceUpdate=function(U){this.updater.enqueueForceUpdate(this,U,"forceUpdate")};function L(){}L.prototype=N.prototype;function C(U,k,dt){this.props=U,this.context=k,this.refs=x,this.updater=dt||T}var q=C.prototype=new L;q.constructor=C,M(q,N.prototype),q.isPureReactComponent=!0;var P=Array.isArray;function z(){}var F={H:null,A:null,T:null,S:null},R=Object.prototype.hasOwnProperty;function A(U,k,dt){var ct=dt.ref;return{$$typeof:o,type:U,key:k,ref:ct!==void 0?ct:null,props:dt}}function I(U,k){return A(U.type,k,U.props)}function rt(U){return typeof U=="object"&&U!==null&&U.$$typeof===o}function it(U){var k={"=":"=0",":":"=2"};return"$"+U.replace(/[=:]/g,function(dt){return k[dt]})}var vt=/\/+/g;function ht(U,k){return typeof U=="object"&&U!==null&&U.key!=null?it(""+U.key):k.toString(36)}function X(U){switch(U.status){case"fulfilled":return U.value;case"rejected":throw U.reason;default:switch(typeof U.status=="string"?U.then(z,z):(U.status="pending",U.then(function(k){U.status==="pending"&&(U.status="fulfilled",U.value=k)},function(k){U.status==="pending"&&(U.status="rejected",U.reason=k)})),U.status){case"fulfilled":return U.value;case"rejected":throw U.reason}}throw U}function nt(U,k,dt,ct,Tt){var Ct=typeof U;(Ct==="undefined"||Ct==="boolean")&&(U=null);var Lt=!1;if(U===null)Lt=!0;else switch(Ct){case"bigint":case"string":case"number":Lt=!0;break;case"object":switch(U.$$typeof){case o:case e:Lt=!0;break;case _:return Lt=U._init,nt(Lt(U._payload),k,dt,ct,Tt)}}if(Lt)return Tt=Tt(U),Lt=ct===""?"."+ht(U,0):ct,P(Tt)?(dt="",Lt!=null&&(dt=Lt.replace(vt,"$&/")+"/"),nt(Tt,k,dt,"",function(ge){return ge})):Tt!=null&&(rt(Tt)&&(Tt=I(Tt,dt+(Tt.key==null||U&&U.key===Tt.key?"":(""+Tt.key).replace(vt,"$&/")+"/")+Lt)),k.push(Tt)),1;Lt=0;var yt=ct===""?".":ct+":";if(P(U))for(var bt=0;bt<U.length;bt++)ct=U[bt],Ct=yt+ht(ct,bt),Lt+=nt(ct,k,dt,Ct,Tt);else if(bt=E(U),typeof bt=="function")for(U=bt.call(U),bt=0;!(ct=U.next()).done;)ct=ct.value,Ct=yt+ht(ct,bt++),Lt+=nt(ct,k,dt,Ct,Tt);else if(Ct==="object"){if(typeof U.then=="function")return nt(X(U),k,dt,ct,Tt);throw k=String(U),Error("Objects are not valid as a React child (found: "+(k==="[object Object]"?"object with keys {"+Object.keys(U).join(", ")+"}":k)+"). If you meant to render a collection of children, use an array instead.")}return Lt}function Y(U,k,dt){if(U==null)return U;var ct=[],Tt=0;return nt(U,ct,"","",function(Ct){return k.call(dt,Ct,Tt++)}),ct}function _t(U){if(U._status===-1){var k=U._result,dt=k();dt.then(function(ct){(U._status===0||U._status===-1)&&(U._status=1,U._result=ct,dt.status===void 0&&(dt.status="fulfilled",dt.value=ct))},function(ct){(U._status===0||U._status===-1)&&(U._status=2,U._result=ct,dt.status===void 0&&(dt.status="rejected",dt.reason=ct))}),U._status===-1&&(U._status=0,U._result=dt)}if(U._status===1)return U._result.default;throw U._result}var Mt=typeof reportError=="function"?reportError:function(U){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var k=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof U=="object"&&U!==null&&typeof U.message=="string"?String(U.message):String(U),error:U});if(!window.dispatchEvent(k))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",U);return}console.error(U)};function Ut(U){var k=F.T,dt={};dt.types=k!==null?k.types:null,F.T=dt;try{var ct=U(),Tt=F.S;Tt!==null&&Tt(dt,ct),typeof ct=="object"&&ct!==null&&typeof ct.then=="function"&&ct.then(z,Mt)}catch(Ct){Mt(Ct)}finally{k!==null&&dt.types!==null&&(k.types=dt.types),F.T=k}}function Qt(U){var k=F.T;if(k!==null){var dt=k.types;dt===null?k.types=[U]:dt.indexOf(U)===-1&&dt.push(U)}else Ut(Qt.bind(null,U))}var ne={map:Y,forEach:function(U,k,dt){Y(U,function(){k.apply(this,arguments)},dt)},count:function(U){var k=0;return Y(U,function(){k++}),k},toArray:function(U){return Y(U,function(k){return k})||[]},only:function(U){if(!rt(U))throw Error("React.Children.only expected to receive a single React element child.");return U}};return le.Activity=v,le.Children=ne,le.Component=N,le.Fragment=i,le.Profiler=l,le.PureComponent=C,le.StrictMode=s,le.Suspense=p,le.ViewTransition=y,le.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=F,le.__COMPILER_RUNTIME={__proto__:null,c:function(U){return F.H.useMemoCache(U)}},le.addTransitionType=Qt,le.cache=function(U){return function(){return U.apply(null,arguments)}},le.cacheSignal=function(){return null},le.cloneElement=function(U,k,dt){if(U==null)throw Error("The argument must be a React element, but you passed "+U+".");var ct=M({},U.props),Tt=U.key;if(k!=null)for(Ct in k.key!==void 0&&(Tt=""+k.key),k)!R.call(k,Ct)||Ct==="key"||Ct==="__self"||Ct==="__source"||Ct==="ref"&&k.ref===void 0||(ct[Ct]=k[Ct]);var Ct=arguments.length-2;if(Ct===1)ct.children=dt;else if(1<Ct){for(var Lt=Array(Ct),yt=0;yt<Ct;yt++)Lt[yt]=arguments[yt+2];ct.children=Lt}return A(U.type,Tt,ct)},le.createContext=function(U){return U={$$typeof:h,_currentValue:U,_currentValue2:U,_threadCount:0,Provider:null,Consumer:null},U.Provider=U,U.Consumer={$$typeof:u,_context:U},U},le.createElement=function(U,k,dt){var ct,Tt={},Ct=null;if(k!=null)for(ct in k.key!==void 0&&(Ct=""+k.key),k)R.call(k,ct)&&ct!=="key"&&ct!=="__self"&&ct!=="__source"&&(Tt[ct]=k[ct]);var Lt=arguments.length-2;if(Lt===1)Tt.children=dt;else if(1<Lt){for(var yt=Array(Lt),bt=0;bt<Lt;bt++)yt[bt]=arguments[bt+2];Tt.children=yt}if(U&&U.defaultProps)for(ct in Lt=U.defaultProps,Lt)Tt[ct]===void 0&&(Tt[ct]=Lt[ct]);return A(U,Ct,Tt)},le.createRef=function(){return{current:null}},le.forwardRef=function(U){return{$$typeof:d,render:U}},le.isValidElement=rt,le.lazy=function(U){return{$$typeof:_,_payload:{_status:-1,_result:U},_init:_t}},le.memo=function(U,k){return{$$typeof:m,type:U,compare:k===void 0?null:k}},le.startTransition=Ut,le.unstable_useCacheRefresh=function(){return F.H.useCacheRefresh()},le.use=function(U){return F.H.use(U)},le.useActionState=function(U,k,dt){return F.H.useActionState(U,k,dt)},le.useCallback=function(U,k){return F.H.useCallback(U,k)},le.useContext=function(U){return F.H.useContext(U)},le.useDebugValue=function(){},le.useDeferredValue=function(U,k){return F.H.useDeferredValue(U,k)},le.useEffect=function(U,k){return F.H.useEffect(U,k)},le.useEffectEvent=function(U){return F.H.useEffectEvent(U)},le.useId=function(){return F.H.useId()},le.useImperativeHandle=function(U,k,dt){return F.H.useImperativeHandle(U,k,dt)},le.useInsertionEffect=function(U,k){return F.H.useInsertionEffect(U,k)},le.useLayoutEffect=function(U,k){return F.H.useLayoutEffect(U,k)},le.useMemo=function(U,k){return F.H.useMemo(U,k)},le.useOptimistic=function(U,k){return F.H.useOptimistic(U,k)},le.useReducer=function(U,k,dt){return F.H.useReducer(U,k,dt)},le.useRef=function(U){return F.H.useRef(U)},le.useState=function(U){return F.H.useState(U)},le.useSyncExternalStore=function(U,k,dt){return F.H.useSyncExternalStore(U,k,dt)},le.useTransition=function(){return F.H.useTransition()},le.version="19.3.1",le}var F_;function fm(){return F_||(F_=1,Ud.exports=V1()),Ud.exports}var Be=fm(),Ld={exports:{}},Dl={},Nd={exports:{}},Od={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var H_;function G1(){return H_||(H_=1,(function(o){function e(X,nt){var Y=X.length;X.push(nt);t:for(;0<Y;){var _t=Y-1>>>1,Mt=X[_t];if(0<l(Mt,nt))X[_t]=nt,X[Y]=Mt,Y=_t;else break t}}function i(X){return X.length===0?null:X[0]}function s(X){if(X.length===0)return null;var nt=X[0],Y=X.pop();if(Y!==nt){X[0]=Y;t:for(var _t=0,Mt=X.length,Ut=Mt>>>1;_t<Ut;){var Qt=2*(_t+1)-1,ne=X[Qt],U=Qt+1,k=X[U];if(0>l(ne,Y))U<Mt&&0>l(k,ne)?(X[_t]=k,X[U]=Y,_t=U):(X[_t]=ne,X[Qt]=Y,_t=Qt);else if(U<Mt&&0>l(k,Y))X[_t]=k,X[U]=Y,_t=U;else break t}}return nt}function l(X,nt){var Y=X.sortIndex-nt.sortIndex;return Y!==0?Y:X.id-nt.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;o.unstable_now=function(){return u.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var p=[],m=[],_=1,v=null,y=3,S=!1,E=!1,T=!1,M=!1,x=typeof setTimeout=="function"?setTimeout:null,N=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;function C(X){for(var nt=i(m);nt!==null;){if(nt.callback===null)s(m);else if(nt.startTime<=X)s(m),nt.sortIndex=nt.expirationTime,e(p,nt);else break;nt=i(m)}}function q(X){if(T=!1,C(X),!E)if(i(p)!==null)E=!0,P||(P=!0,rt());else{var nt=i(m);nt!==null&&ht(q,nt.startTime-X)}}var P=!1,z=-1,F=5,R=-1;function A(){return M?!0:!(o.unstable_now()-R<F)}function I(){if(M=!1,P){var X=o.unstable_now();R=X;var nt=!0;try{t:{E=!1,T&&(T=!1,N(z),z=-1),S=!0;var Y=y;try{e:{for(C(X),v=i(p);v!==null&&!(v.expirationTime>X&&A());){var _t=v.callback;if(typeof _t=="function"){v.callback=null,y=v.priorityLevel;var Mt=_t(v.expirationTime<=X);if(X=o.unstable_now(),typeof Mt=="function"){v.callback=Mt,C(X),nt=!0;break e}v===i(p)&&s(p),C(X)}else s(p);v=i(p)}if(v!==null)nt=!0;else{var Ut=i(m);Ut!==null&&ht(q,Ut.startTime-X),nt=!1}}break t}finally{v=null,y=Y,S=!1}nt=void 0}}finally{nt?rt():P=!1}}}var rt;if(typeof L=="function")rt=function(){L(I)};else if(typeof MessageChannel<"u"){var it=new MessageChannel,vt=it.port2;it.port1.onmessage=I,rt=function(){vt.postMessage(null)}}else rt=function(){x(I,0)};function ht(X,nt){z=x(function(){X(o.unstable_now())},nt)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(X){X.callback=null},o.unstable_forceFrameRate=function(X){0>X||125<X?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):F=0<X?Math.floor(1e3/X):5},o.unstable_getCurrentPriorityLevel=function(){return y},o.unstable_next=function(X){switch(y){case 1:case 2:case 3:var nt=3;break;default:nt=y}var Y=y;y=nt;try{return X()}finally{y=Y}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(X,nt){switch(X){case 1:case 2:case 3:case 4:case 5:break;default:X=3}var Y=y;y=X;try{return nt()}finally{y=Y}},o.unstable_scheduleCallback=function(X,nt,Y){var _t=o.unstable_now();switch(typeof Y=="object"&&Y!==null?(Y=Y.delay,Y=typeof Y=="number"&&0<Y?_t+Y:_t):Y=_t,X){case 1:var Mt=-1;break;case 2:Mt=250;break;case 5:Mt=1073741823;break;case 4:Mt=1e4;break;default:Mt=5e3}return Mt=Y+Mt,X={id:_++,callback:nt,priorityLevel:X,startTime:Y,expirationTime:Mt,sortIndex:-1},Y>_t?(X.sortIndex=Y,e(m,X),i(p)===null&&X===i(m)&&(T?(N(z),z=-1):T=!0,ht(q,Y-_t))):(X.sortIndex=Mt,e(p,X),E||S||(E=!0,P||(P=!0,rt()))),X},o.unstable_shouldYield=A,o.unstable_wrapCallback=function(X){var nt=y;return function(){var Y=y;y=nt;try{return X.apply(this,arguments)}finally{y=Y}}}})(Od)),Od}var V_;function k1(){return V_||(V_=1,Nd.exports=G1()),Nd.exports}var zd={exports:{}},Ln={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var G_;function X1(){if(G_)return Ln;G_=1;var o=fm();function e(_){var v="https://react.dev/errors/"+_;if(1<arguments.length){v+="?args[]="+encodeURIComponent(arguments[1]);for(var y=2;y<arguments.length;y++)v+="&args[]="+encodeURIComponent(arguments[y])}return"Minified React error #"+_+"; visit "+v+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),u=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(_,v,y){var S=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:S==null?null:S===h?h:""+S,children:_,containerInfo:v,implementation:y}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(_,v){if(_==="font")return"";if(typeof v=="string")return v==="use-credentials"?v:""}return Ln.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Ln.browser=function(_){return{$$typeof:u,_reason:_}},Ln.createPortal=function(_,v){var y=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!v||v.nodeType!==1&&v.nodeType!==9&&v.nodeType!==11)throw Error(e(299));return d(_,v,null,y)},Ln.flushSync=function(_){var v=p.T,y=s.p;try{if(p.T=null,s.p=2,_)return _()}finally{p.T=v,s.p=y,s.d.f()}},Ln.preconnect=function(_,v){typeof _=="string"&&(v?(v=v.crossOrigin,v=typeof v=="string"?v==="use-credentials"?v:"":void 0):v=null,s.d.C(_,v))},Ln.prefetchDNS=function(_){typeof _=="string"&&s.d.D(_)},Ln.preinit=function(_,v){if(typeof _=="string"&&v&&typeof v.as=="string"){var y=v.as,S=m(y,v.crossOrigin),E=typeof v.integrity=="string"?v.integrity:void 0,T=typeof v.fetchPriority=="string"?v.fetchPriority:void 0;y==="style"?s.d.S(_,typeof v.precedence=="string"?v.precedence:void 0,{crossOrigin:S,integrity:E,fetchPriority:T}):y==="script"&&s.d.X(_,{crossOrigin:S,integrity:E,fetchPriority:T,nonce:typeof v.nonce=="string"?v.nonce:void 0})}},Ln.preinitModule=function(_,v){if(typeof _=="string")if(typeof v=="object"&&v!==null){if(v.as==null||v.as==="script"){var y=m(v.as,v.crossOrigin);s.d.M(_,{crossOrigin:y,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0})}}else v==null&&s.d.M(_)},Ln.preload=function(_,v){if(typeof _=="string"&&typeof v=="object"&&v!==null&&typeof v.as=="string"){var y=v.as,S=m(y,v.crossOrigin);s.d.L(_,y,{crossOrigin:S,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,type:typeof v.type=="string"?v.type:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0,referrerPolicy:typeof v.referrerPolicy=="string"?v.referrerPolicy:void 0,imageSrcSet:typeof v.imageSrcSet=="string"?v.imageSrcSet:void 0,imageSizes:typeof v.imageSizes=="string"?v.imageSizes:void 0,media:typeof v.media=="string"?v.media:void 0})}},Ln.preloadModule=function(_,v){if(typeof _=="string")if(v){var y=m(v.as,v.crossOrigin);s.d.m(_,{as:typeof v.as=="string"&&v.as!=="script"?v.as:void 0,crossOrigin:y,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0})}else s.d.m(_)},Ln.requestFormReset=function(_){s.d.r(_)},Ln.unstable_batchedUpdates=function(_,v){return _(v)},Ln.useFormState=function(_,v,y){return p.H.useFormState(_,v,y)},Ln.useFormStatus=function(){return p.H.useHostTransitionStatus()},Ln.version="19.3.1",Ln}var k_;function W1(){if(k_)return zd.exports;k_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),zd.exports=X1(),zd.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var X_;function q1(){if(X_)return Dl;X_=1;var o=k1(),e=fm(),i=W1();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function u(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(u(t)!==t)throw Error(s(188))}function m(t){var n=t.alternate;if(!n){if(n=u(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var c=a.return;if(c===null)break;var f=c.alternate;if(f===null){if(r=c.return,r!==null){a=r;continue}break}if(c.child===f.child){for(f=c.child;f;){if(f===a)return p(c),t;if(f===r)return p(c),n;f=f.sibling}throw Error(s(188))}if(a.return!==r.return)a=c,r=f;else{for(var g=!1,b=c.child;b;){if(b===a){g=!0,a=c,r=f;break}if(b===r){g=!0,r=c,a=f;break}b=b.sibling}if(!g){for(b=f.child;b;){if(b===a){g=!0,a=f,r=c;break}if(b===r){g=!0,r=f,a=c;break}b=b.sibling}if(!g)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function _(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=_(t),n!==null)return n;t=t.sibling}return null}function v(t,n,a,r,c,f){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,c,f)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&v(t.child,n,a,r,c,f))return!0;t=t.sibling}return!1}function y(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function S(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function E(t){var n=[null,null],a=y(t);return a===null||T(n,t,a.child,{foundSelf:!1}),n}function T(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&T(t,n,a.child,r))return!0;a=a.sibling}return!1}function M(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var x=null,N=null;function L(t,n,a){return t===a?!0:t===n?(x=t,!0):!1}function C(t,n,a){return t===a?(N=t,!1):t===n?(N!==null&&(x=t),!0):!1}function q(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function P(t,n,a){for(var r=0,c=t;c;c=a(c))r++;c=0;for(var f=n;f;f=a(f))c++;for(;0<r-c;)t=a(t),r--;for(;0<c-r;)n=a(n),c--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var z=Object.assign,F=Symbol.for("react.element"),R=Symbol.for("react.transitional.element"),A=Symbol.for("react.portal"),I=Symbol.for("react.fragment"),rt=Symbol.for("react.strict_mode"),it=Symbol.for("react.profiler"),vt=Symbol.for("react.consumer"),ht=Symbol.for("react.context"),X=Symbol.for("react.forward_ref"),nt=Symbol.for("react.suspense"),Y=Symbol.for("react.suspense_list"),_t=Symbol.for("react.memo"),Mt=Symbol.for("react.lazy"),Ut=Symbol.for("react.activity"),Qt=Symbol.for("react.legacy_hidden"),ne=Symbol.for("react.memo_cache_sentinel"),U=Symbol.for("react.view_transition"),k=Symbol.for("react.recoverable"),dt=Symbol.iterator;function ct(t){return t===null||typeof t!="object"?null:(t=dt&&t[dt]||t["@@iterator"],typeof t=="function"?t:null)}var Tt=Symbol.for("react.client.reference");function Ct(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Tt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case I:return"Fragment";case it:return"Profiler";case rt:return"StrictMode";case nt:return"Suspense";case Y:return"SuspenseList";case Ut:return"Activity";case U:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case A:return"Portal";case ht:return t.displayName||"Context";case vt:return(t._context.displayName||"Context")+".Consumer";case X:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case _t:return n=t.displayName||null,n!==null?n:Ct(t.type)||"Memo";case Mt:n=t._payload,t=t._init;try{return Ct(t(n))}catch{}}return null}var Lt=Array.isArray,yt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,bt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ge={pending:!1,data:null,method:null,action:null},K=[],Ye=-1;function oe(t){return{current:t}}function $t(t){0>Ye||(t.current=K[Ye],K[Ye]=null,Ye--)}function wt(t,n){Ye++,K[Ye]=t.current,t.current=n}var ie=oe(null),qt=oe(null),O=oe(null),w=oe(null);function at(t,n){switch(wt(O,n),wt(qt,t),wt(ie,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?Wg(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=Wg(n),t=qg(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}$t(ie),wt(ie,t)}function xt(){$t(ie),$t(qt),$t(O)}function Et(t){var n=t.memoizedState;n!==null&&(Jr._currentValue=n.memoizedState,wt(w,t)),n=ie.current;var a=qg(n,t.type);n!==a&&(wt(qt,t),wt(ie,a))}function gt(t){qt.current===t&&($t(ie),$t(qt)),w.current===t&&($t(w),Jr._currentValue=ge)}var Zt,Ot;function Bt(t){if(Zt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Zt=n&&n[1]||"",Ot=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Zt+t+Ot}var Ee=!1;function At(t,n){if(!t||Ee)return"";Ee=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var mt=function(){throw Error()};if(Object.defineProperty(mt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(mt,[])}catch(Dt){var W=Dt}Reflect.construct(t,[],mt)}else{try{mt.call()}catch(Dt){W=Dt}mt=!1;try{var et=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),mt=!0,new t}finally{mt&&(et!==void 0?Object.defineProperty(t.prototype,"props",et):delete t.prototype.props)}}}else{try{throw Error()}catch(Dt){W=Dt}(mt=t())&&typeof mt.catch=="function"&&mt.catch(function(){})}}catch(Dt){if(Dt&&W&&typeof Dt.stack=="string")return[Dt.stack,W.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=r.DetermineComponentFrameRoot(),g=f[0],b=f[1];if(g&&b){var B=g.split(`
`),Z=b.split(`
`);for(c=r=0;r<B.length&&!B[r].includes("DetermineComponentFrameRoot");)r++;for(;c<Z.length&&!Z[c].includes("DetermineComponentFrameRoot");)c++;if(r===B.length||c===Z.length)for(r=B.length-1,c=Z.length-1;1<=r&&0<=c&&B[r]!==Z[c];)c--;for(;1<=r&&0<=c;r--,c--)if(B[r]!==Z[c]){if(r!==1||c!==1)do if(r--,c--,0>c||B[r]!==Z[c]){var st=`
`+B[r].replace(" at new "," at ");return t.displayName&&st.includes("<anonymous>")&&(st=st.replace("<anonymous>",t.displayName)),st}while(1<=r&&0<=c);break}}}finally{Ee=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Bt(a):""}function kt(t,n){switch(t.tag){case 26:case 27:case 5:return Bt(t.type);case 16:return Bt("Lazy");case 13:return t.child!==n&&n!==null?Bt("Suspense Fallback"):Bt("Suspense");case 19:return Bt("SuspenseList");case 0:case 15:return At(t.type,!1);case 11:return At(t.type.render,!1);case 1:return At(t.type,!0);case 31:return Bt("Activity");case 30:return Bt("ViewTransition");default:return""}}function ae(t){try{var n="",a=null;do n+=kt(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var re=Object.prototype.hasOwnProperty,Gt=o.unstable_scheduleCallback,Me=o.unstable_cancelCallback,he=o.unstable_shouldYield,Xe=o.unstable_requestPaint,G=o.unstable_now,zt=o.unstable_getCurrentPriorityLevel,ft=o.unstable_ImmediatePriority,St=o.unstable_UserBlockingPriority,Pt=o.unstable_NormalPriority,Ht=o.unstable_LowPriority,ue=o.unstable_IdlePriority,tn=o.log,xn=o.unstable_setDisableYieldValue,Re=null,$e=null;function yn(t){if(typeof tn=="function"&&xn(t),$e&&typeof $e.setStrictMode=="function")try{$e.setStrictMode(Re,t)}catch{}}var On=Math.clz32?Math.clz32:Bo,Xl=Math.log,pa=Math.LN2;function Bo(t){return t>>>=0,t===0?32:31-(Xl(t)/pa|0)|0}var Os=256,zs=262144,ma=4194304;function Ji(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function va(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var c=0,f=t.suspendedLanes,g=t.pingedLanes;t=t.warmLanes;var b=r&134217727;return b!==0?(r=b&~f,r!==0?c=Ji(r):(g&=b,g!==0?c=Ji(g):a||(a=b&~t,a!==0&&(c=Ji(a))))):(b=r&~f,b!==0?c=Ji(b):g!==0?c=Ji(g):a||(a=r&~t,a!==0&&(c=Ji(a)))),c===0?0:n!==0&&n!==c&&(n&f)===0&&(f=c&-c,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:c}function Za(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Fo(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-On(a),c=1<<r;n|=t[r],a&=~c}return n}function sf(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Wl(){var t=ma;return ma<<=1,(ma&62914560)===0&&(ma=4194304),t}function Ho(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function D(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function J(t,n,a,r,c,f){var g=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var b=t.entanglements,B=t.expirationTimes,Z=t.hiddenUpdates;for(a=g&~a;0<a;){var st=31-On(a),mt=1<<st;b[st]=0,B[st]=-1;var W=Z[st];if(W!==null)for(Z[st]=null,st=0;st<W.length;st++){var et=W[st];et!==null&&(et.lane&=-536870913)}a&=~mt}r!==0&&ot(t,r,0),f!==0&&c===0&&t.tag!==0&&(t.suspendedLanes|=f&~(g&~n))}function ot(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-On(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function lt(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-On(a),c=1<<r;c&n|t[r]&n&&(t[r]|=n),a&=~c}}function $(t,n){var a=n&-n;return a=(a&42)!==0?1:Rt(a),(a&(t.suspendedLanes|n))!==0?0:a}function Rt(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function It(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Yt(){var t=bt.p;return t!==0?t:(t=window.event,t===void 0?32:C_(t.type))}function jt(t,n){var a=bt.p;try{return bt.p=t,n()}finally{bt.p=a}}var ee=Math.random().toString(36).slice(2),Kt="__reactFiber$"+ee,Ft="__reactProps$"+ee,xe="__reactContainer$"+ee,He="__reactEvents$"+ee,je="__reactListeners$"+ee,zn="__reactHandles$"+ee,Ue="__reactResources$"+ee,Wt="__reactMarker$"+ee,ti="__reactLoad$"+ee;function Ce(t){delete t[Kt],delete t[Ft],delete t[je],delete t[zn]}function dn(t){var n;if(n=t[Kt])return n;for(var a=t.parentNode;a;){if(n=a[xe]||a[Kt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=c_(t);t!==null;){if(a=t[Kt])return a;t=c_(t)}return n}t=a,a=t.parentNode}return null}function fi(t){if(t=t[Kt]||t[xe]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function pn(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function Ai(t){var n=t[Ue];return n||(n=t[Ue]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function fe(t){t[Wt]=!0}function hi(t){t[ti]=void 0}var Ka=new Set,Xn={};function Pn(t,n){Wn(t,n),Wn(t+"Capture",n)}function Wn(t,n){for(Xn[t]=n,t=0;t<n.length;t++)Ka.add(n[t])}var ql=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Cm={},Dm={};function nS(t){return re.call(Dm,t)?!0:re.call(Cm,t)?!1:ql.test(t)?Dm[t]=!0:(Cm[t]=!0,!1)}var ze=!1;function Um(){var t=ze;return ze=!1,t}function Yl(t,n,a){if(nS(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function jl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function ga(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function di(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Lm(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function iS(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var c=r.get,f=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(g){a=""+g,f.call(this,g)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(g){a=""+g},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function rf(t){if(!t._valueTracker){var n=Lm(t)?"checked":"value";t._valueTracker=iS(t,n,""+t[n])}}function Nm(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=Lm(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var aS=/[\n"\\]/g;function wi(t){return t.replace(aS,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function of(t,n,a,r,c,f,g,b){t.name="",g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"?t.type=g:t.removeAttribute("type"),n!=null?g==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+di(n)):t.value!==""+di(n)&&(t.value=""+di(n)):g!=="submit"&&g!=="reset"||t.removeAttribute("value"),n!=null?g==="number"&&t.value==n?lf(t,di(t.value)):lf(t,di(n)):a!=null?lf(t,di(a)):r!=null&&t.removeAttribute("value"),c==null&&f!=null&&(t.defaultChecked=!!f),c!=null&&(t.checked=c&&typeof c!="function"&&typeof c!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?t.name=""+di(b):t.removeAttribute("name")}function Om(t,n,a,r,c,f,g,b){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){rf(t);return}a=a!=null?""+di(a):"",n=n!=null?""+di(n):a,b||n===t.value||(t.value=n),t.defaultValue=n}r=r??c,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=b?t.checked:!!r,t.defaultChecked=!!r,g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"&&(t.name=g),rf(t)}function lf(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function vr(t,n,a,r){if(t=t.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<t.length;a++)c=n.hasOwnProperty("$"+t[a].value),t[a].selected!==c&&(t[a].selected=c),c&&r&&(t[a].defaultSelected=!0)}else{for(a=""+di(a),n=null,c=0;c<t.length;c++){if(t[c].value===a){t[c].selected=!0,r&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function zm(t,n,a){if(n!=null&&(n=""+di(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+di(a):""}function Pm(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(Lt(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=di(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),rf(t)}function gr(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var sS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Im(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||sS.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function Bm(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",ze=!0);for(var c in n)r=n[c],n.hasOwnProperty(c)&&a[c]!==r&&(Im(t,c,r),ze=!0)}else for(var f in n)n.hasOwnProperty(f)&&Im(t,f,n[f])}function cf(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var rS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),oS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Zl(t){return oS.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function $i(){}var uf=null;function ff(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var _r=null,xr=null;function Fm(t){var n=fi(t);if(n&&(t=n.stateNode)){var a=t[Ft]||null;t:switch(t=n.stateNode,n.type){case"input":if(of(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+wi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var c=r[Ft]||null;if(!c)throw Error(s(90));of(r,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&Nm(r)}break t;case"textarea":zm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&vr(t,!!a.multiple,n,!1)}}}var hf=!1;function Hm(t,n,a){if(hf)return t(n,a);hf=!0;try{var r=t(n);return r}finally{if(hf=!1,(_r!==null||xr!==null)&&(Zc(),_r&&(n=_r,t=xr,xr=_r=null,Fm(n),t)))for(n=0;n<t.length;n++)Fm(t[n])}}function Vo(t,n){var a=t.stateNode;if(a===null)return null;var r=a[Ft]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var _a=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),df=!1;if(_a)try{var Go={};Object.defineProperty(Go,"passive",{get:function(){df=!0}}),window.addEventListener("test",Go,Go),window.removeEventListener("test",Go,Go)}catch{df=!1}var Qa=null,pf=null,Kl=null;function Vm(){if(Kl)return Kl;var t,n=pf,a=n.length,r,c="value"in Qa?Qa.value:Qa.textContent,f=c.length;for(t=0;t<a&&n[t]===c[t];t++);var g=a-t;for(r=1;r<=g&&n[a-r]===c[f-r];r++);return Kl=c.slice(t,1<r?1-r:void 0)}function Ql(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Jl(){return!0}function Gm(){return!1}function qn(t){function n(a,r,c,f,g){this._reactName=a,this._targetInst=c,this.type=r,this.nativeEvent=f,this.target=g,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(a=t[b],this[b]=a?a(f):f[b]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?Jl:Gm,this.isPropagationStopped=Gm,this}return z(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Jl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Jl)},persist:function(){},isPersistent:Jl}),n}var Ja={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},$l=qn(Ja),ko=z({},Ja,{view:0,detail:0}),lS=qn(ko),mf,vf,Xo,tc=z({},ko,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:_f,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Xo&&(Xo&&t.type==="mousemove"?(mf=t.screenX-Xo.screenX,vf=t.screenY-Xo.screenY):vf=mf=0,Xo=t),mf)},movementY:function(t){return"movementY"in t?t.movementY:vf}}),km=qn(tc),cS=z({},tc,{dataTransfer:0}),uS=qn(cS),fS=z({},ko,{relatedTarget:0}),gf=qn(fS),hS=z({},Ja,{animationName:0,elapsedTime:0,pseudoElement:0}),dS=qn(hS),pS=z({},Ja,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),mS=qn(pS),vS=z({},Ja,{data:0}),Xm=qn(vS),gS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},_S={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},xS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function yS(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=xS[t])?!!n[t]:!1}function _f(){return yS}var SS=z({},ko,{key:function(t){if(t.key){var n=gS[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Ql(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?_S[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:_f,charCode:function(t){return t.type==="keypress"?Ql(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ql(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),MS=qn(SS),ES=z({},tc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Wm=qn(ES),bS=z({},Ja,{submitter:0}),TS=qn(bS),AS=z({},ko,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:_f}),wS=qn(AS),RS=z({},Ja,{propertyName:0,elapsedTime:0,pseudoElement:0}),CS=qn(RS),DS=z({},tc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),US=qn(DS),LS=z({},Ja,{newState:0,oldState:0,source:0}),NS=qn(LS),OS=[9,13,27,32],xf=_a&&"CompositionEvent"in window,Wo=null;_a&&"documentMode"in document&&(Wo=document.documentMode);var zS=_a&&"TextEvent"in window&&!Wo,qm=_a&&(!xf||Wo&&8<Wo&&11>=Wo),Ym=" ",jm=!1;function Zm(t,n){switch(t){case"keyup":return OS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Km(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var yr=!1;function PS(t,n){switch(t){case"compositionend":return Km(n);case"keypress":return n.which!==32?null:(jm=!0,Ym);case"textInput":return t=n.data,t===Ym&&jm?null:t;default:return null}}function IS(t,n){if(yr)return t==="compositionend"||!xf&&Zm(t,n)?(t=Vm(),Kl=pf=Qa=null,yr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return qm&&n.locale!=="ko"?null:n.data;default:return null}}var BS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Qm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!BS[t.type]:n==="textarea"}function Jm(t,n,a,r){_r?xr?xr.push(r):xr=[r]:_r=r,n=eu(n,"onChange"),0<n.length&&(a=new $l("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var qo=null,Yo=null;function FS(t){Fg(t,0)}function ec(t){var n=pn(t);if(Nm(n))return t}function $m(t,n){if(t==="change")return n}var t0=!1;if(_a){var yf;if(_a){var Sf="oninput"in document;if(!Sf){var e0=document.createElement("div");e0.setAttribute("oninput","return;"),Sf=typeof e0.oninput=="function"}yf=Sf}else yf=!1;t0=yf&&(!document.documentMode||9<document.documentMode)}function n0(){qo&&(qo.detachEvent("onpropertychange",i0),Yo=qo=null)}function i0(t){if(t.propertyName==="value"&&ec(Yo)){var n=[];Jm(n,Yo,t,ff(t)),Hm(FS,n)}}function HS(t,n,a){t==="focusin"?(n0(),qo=n,Yo=a,qo.attachEvent("onpropertychange",i0)):t==="focusout"&&n0()}function VS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return ec(Yo)}function GS(t,n){if(t==="click")return ec(n)}function kS(t,n){if(t==="input"||t==="change")return ec(n)}function XS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var pi=typeof Object.is=="function"?Object.is:XS;function jo(t,n){if(pi(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var c=a[r];if(!re.call(n,c)||!pi(t[c],n[c]))return!1}return!0}function Mf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function a0(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function s0(t,n){var a=a0(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=a0(a)}}function r0(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?r0(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function o0(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Mf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=Mf(t.document)}return n}function Ef(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var WS=_a&&"documentMode"in document&&11>=document.documentMode,Sr=null,bf=null,Zo=null,Tf=!1;function l0(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Tf||Sr==null||Sr!==Mf(r)||(r=Sr,"selectionStart"in r&&Ef(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Zo&&jo(Zo,r)||(Zo=r,r=eu(bf,"onSelect"),0<r.length&&(n=new $l("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=Sr)))}function Ps(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var Mr={animationend:Ps("Animation","AnimationEnd"),animationiteration:Ps("Animation","AnimationIteration"),animationstart:Ps("Animation","AnimationStart"),transitionrun:Ps("Transition","TransitionRun"),transitionstart:Ps("Transition","TransitionStart"),transitioncancel:Ps("Transition","TransitionCancel"),transitionend:Ps("Transition","TransitionEnd")},Af={},c0={};_a&&(c0=document.createElement("div").style,"AnimationEvent"in window||(delete Mr.animationend.animation,delete Mr.animationiteration.animation,delete Mr.animationstart.animation),"TransitionEvent"in window||delete Mr.transitionend.transition);function Is(t){if(Af[t])return Af[t];if(!Mr[t])return t;var n=Mr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in c0)return Af[t]=n[a];return t}var u0=Is("animationend"),f0=Is("animationiteration"),h0=Is("animationstart"),qS=Is("transitionrun"),YS=Is("transitionstart"),jS=Is("transitioncancel"),d0=Is("transitionend"),p0=new Map,wf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");wf.push("scrollEnd");function Bi(t,n){p0.set(t,n),Pn(n,[t])}var ZS=0;function xa(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Gi.identifierPrefix;var a=ZS++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function m0(t){if(t==null||typeof t=="string")return t;var n=null,a=Gr;if(a!==null)for(var r=0;r<a.length;r++){var c=t[a[r]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??t.default}function ya(t,n){return t=m0(t),n=m0(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var nc=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Ri=[],Er=0,Rf=0;function ic(){for(var t=Er,n=Rf=Er=0;n<t;){var a=Ri[n];Ri[n++]=null;var r=Ri[n];Ri[n++]=null;var c=Ri[n];Ri[n++]=null;var f=Ri[n];if(Ri[n++]=null,r!==null&&c!==null){var g=r.pending;g===null?c.next=c:(c.next=g.next,g.next=c),r.pending=c}f!==0&&v0(a,c,f)}}function ac(t,n,a,r){Ri[Er++]=t,Ri[Er++]=n,Ri[Er++]=a,Ri[Er++]=r,Rf|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function Cf(t,n,a,r){return ac(t,n,a,r),sc(t)}function Bs(t,n){return ac(t,null,null,n),sc(t)}function v0(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var c=!1,f=t.return;f!==null;)f.childLanes|=a,r=f.alternate,r!==null&&(r.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(c=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,c&&n!==null&&(c=31-On(a),t=f.hiddenUpdates,r=t[c],r===null?t[c]=[n]:r.push(n),n.lane=a|536870912),f):null}function sc(t){if(50<gl)throw gl=0,jc=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var br={};function KS(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ei(t,n,a,r){return new KS(t,n,a,r)}function Df(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Sa(t,n){var a=t.alternate;return a===null?(a=ei(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function g0(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function rc(t,n,a,r,c,f){var g=0;if(r=t,typeof r=="function")Df(r)&&(g=1);else if(typeof r=="string")g=b1(t,a,ie.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case Ut:return t=ei(31,a,n,c),t.elementType=Ut,t.lanes=f,t;case I:return Fs(a.children,c,f,n);case rt:g=8,c|=24;break;case it:return t=ei(12,a,n,c|2),t.elementType=it,t.lanes=f,t;case nt:return t=ei(13,a,n,c),t.elementType=nt,t.lanes=f,t;case Y:return t=ei(19,a,n,c),t.elementType=Y,t.lanes=f,t;case Qt:case U:return t=c|32,t=ei(30,a,n,t),t.elementType=U,t.lanes=f,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case ht:g=10;break t;case vt:g=9;break t;case X:g=11;break t;case _t:g=14;break t;case Mt:g=16,r=null;break t}g=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=ei(g,a,n,c),n.elementType=t,n.type=r,n.lanes=f,n}function Fs(t,n,a,r){return t=ei(7,t,r,n),t.lanes=a,t}function Uf(t,n,a){return t=ei(6,t,null,n),t.lanes=a,t}function _0(t){var n=ei(18,null,null,0);return n.stateNode=t,n}function Lf(t,n,a){return n=ei(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var x0=new WeakMap;function Ci(t,n){if(typeof t=="object"&&t!==null){var a=x0.get(t);return a!==void 0?a:(n={value:t,source:n,stack:ae(n)},x0.set(t,n),n)}return{value:t,source:n,stack:ae(n)}}var Tr=[],Ar=0,oc=null,Ko=0,Di=[],Ui=0,$a=null,ta=1,ea="";function Ma(t,n){Tr[Ar++]=Ko,Tr[Ar++]=oc,oc=t,Ko=n}function y0(t,n,a){Di[Ui++]=ta,Di[Ui++]=ea,Di[Ui++]=$a,$a=t;var r=ta;t=ea;var c=32-On(r)-1;r&=~(1<<c),a+=1;var f=32-On(n)+c;if(30<f){var g=c-c%5;f=(r&(1<<g)-1).toString(32),r>>=g,c-=g,ta=1<<32-On(n)+c|a<<c|r,ea=f+t}else ta=1<<f|a<<c|r,ea=t}function lc(t){t.return!==null&&(Ma(t,1),y0(t,1,0))}function Nf(t){for(;t===oc;)oc=Tr[--Ar],Tr[Ar]=null,Ko=Tr[--Ar],Tr[Ar]=null;for(;t===$a;)$a=Di[--Ui],Di[Ui]=null,ea=Di[--Ui],Di[Ui]=null,ta=Di[--Ui],Di[Ui]=null}function S0(t,n){Di[Ui++]=ta,Di[Ui++]=ea,Di[Ui++]=$a,ta=n.id,ea=n.overflow,$a=t}var Sn=null,Ke=null,ye=!1,ts=null,Li=!1,Of=Error(s(519));function es(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Qo(Ci(n,t)),Of}function M0(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[Kt]=t,n[Ft]=r,a){case"dialog":Te("cancel",n),Te("close",n);break;case"iframe":case"object":case"embed":Te("load",n);break;case"video":case"audio":for(a=0;a<xl.length;a++)Te(xl[a],n);break;case"source":Te("error",n);break;case"img":case"image":case"link":Te("error",n),Te("load",n);break;case"details":Te("toggle",n);break;case"input":Te("invalid",n),Om(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Te("invalid",n);break;case"textarea":Te("invalid",n),Pm(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||kg(n.textContent,a)?(r.popover!=null&&(Te("beforetoggle",n),Te("toggle",n)),r.onScroll!=null&&Te("scroll",n),r.onScrollEnd!=null&&Te("scrollend",n),r.onClick!=null&&(n.onclick=$i),n=!0):n=!1,n||es(t,!0)}function cc(t){for(Sn=t.return;Sn;)switch(Sn.tag){case 5:case 31:case 13:Li=!1;return;case 27:case 3:Li=!0;return;default:Sn=Sn.return}}function wr(t){if(t!==Sn)return!1;if(!ye)return cc(t),ye=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||ud(t.type,t.memoizedProps)),a=!a),a&&Ke&&es(t),cc(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ke=l_(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ke=l_(t)}else n===27?(n=Ke,gs(t.type)?(t=xd,xd=null,Ke=t):Ke=n):Ke=Sn?Oi(t.stateNode.nextSibling):null;return!0}function Hs(){Ke=Sn=null,ye=!1}function zf(){var t=ts;return t!==null&&(ai===null?ai=t:ai.push.apply(ai,t),ts=null),t}function Qo(t){ts===null?ts=[t]:ts.push(t)}var Pf=oe(null),Vs=null,Ea=null;function ns(t,n,a){wt(Pf,n._currentValue),n._currentValue=a}function ba(t){t._currentValue=Pf.current,$t(Pf)}function uc(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function If(t,n,a,r){var c=t.child;for(c!==null&&(c.return=t);c!==null;){var f=c.dependencies;if(f!==null){var g=c.child;f=f.firstContext;t:for(;f!==null;){var b=f;f=c;for(var B=0;B<n.length;B++)if(b.context===n[B]){f.lanes|=a,b=f.alternate,b!==null&&(b.lanes|=a),uc(f.return,a,t),r||(g=null);break t}f=b.next}}else if(c.tag===18){if(g=c.return,g===null)throw Error(s(341));g.lanes|=a,f=g.alternate,f!==null&&(f.lanes|=a),uc(g,a,t),g=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,g=c.alternate,g!==null&&(g.lanes|=a),uc(c.return,a,t),g=c.child,g=g!==null?g.sibling:null):g=c.child;if(g!==null)g.return=c;else for(g=c;g!==null;){if(g===t){g=null;break}if(c=g.sibling,c!==null){c.return=g.return,g=c;break}g=g.return}c=g}}function Gs(t,n,a,r){t=null;for(var c=n,f=!1;c!==null;){if(!f){if((c.flags&524288)!==0)f=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var g=c.alternate;if(g===null)throw Error(s(387));if(g=g.memoizedProps,g!==null){var b=c.type;pi(c.pendingProps.value,g.value)||(t!==null?t.push(b):t=[b])}}else if(c===w.current){if(g=c.alternate,g===null)throw Error(s(387));g.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(t!==null?t.push(Jr):t=[Jr])}c=c.return}return t!==null&&If(n,t,a,r),n.flags|=262144,t!==null}function fc(t){for(t=t.firstContext;t!==null;){if(!pi(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function ks(t){Vs=t,Ea=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function wn(t){return E0(Vs,t)}function hc(t,n){return Vs===null&&ks(t),E0(t,n)}function E0(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Ea===null){if(t===null)throw Error(s(308));Ea=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else Ea=Ea.next=n;return a}var QS=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},JS=o.unstable_scheduleCallback,$S=o.unstable_NormalPriority,ln={$$typeof:ht,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Bf(){return{controller:new QS,data:new Map,refCount:0}}function Jo(t){t.refCount--,t.refCount===0&&JS($S,function(){t.controller.abort()})}function b0(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var $o=null;function tM(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var tl=null,Ff=0,Xs=0,Rr=null;function eM(t,n){if(tl===null){var a=tl=[];Ff=0,Xs=ed(),Rr={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Ff++,n.then(T0,T0),n}function T0(){if(--Ff===0&&($o=null,tl!==null)){Rr!==null&&(Rr.status="fulfilled");var t=tl;tl=null,Xs=0,Rr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function nM(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(r.status="rejected",r.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),r}var A0=yt.S;yt.S=function(t,n){if(_g=G(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&eM(t,n),$o!==null)for(var a=qr;a!==null;)b0(a,$o),a=a.next;if(a=t.types,a!==null){for(var r=qr;r!==null;)b0(r,a),r=r.next;if(Xs!==0){r=$o,r===null&&(r=$o=[]);for(var c=0;c<a.length;c++){var f=a[c];r.indexOf(f)===-1&&r.push(f)}}}A0!==null&&A0(t,n)};var Ws=oe(null);function Hf(){var t=Ws.current;return t!==null?t:Ze.pooledCache}function dc(t,n){n===null?wt(Ws,Ws.current):wt(Ws,n.pool)}function w0(){var t=Hf();return t===null?null:{parent:ln._currentValue,pool:t}}var Cr=Error(s(460)),Vf=Error(s(474)),pc=Error(s(542)),mc={then:function(){}};function R0(t){return t=t.status,t==="fulfilled"||t==="rejected"}function C0(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then($i,$i),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,U0(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then($i,$i);else{if(t=Ze,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=r}},function(r){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,U0(t),t}throw Ys=n,Cr}}function qs(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Ys=a,Cr):a}}var Ys=null;function D0(){if(Ys===null)throw Error(s(459));var t=Ys;return Ys=null,t}function U0(t){if(t===Cr||t===pc)throw Error(s(483))}var Dr=null,el=0;function vc(t){var n=el;return el+=1,Dr===null&&(Dr=[]),C0(Dr,t,n)}function is(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function gc(t,n){throw n.$$typeof===F?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function L0(t){function n(j,V){if(t){var tt=j.deletions;tt===null?(j.deletions=[V],j.flags|=16):tt.push(V)}}function a(j,V){if(!t)return null;for(;V!==null;)n(j,V),V=V.sibling;return null}function r(j){for(var V=new Map;j!==null;)j.key===null?V.set(j.index,j):V.set(j.key,j),j=j.sibling;return V}function c(j,V){return j=Sa(j,V),j.index=0,j.sibling=null,j}function f(j,V,tt){return j.index=tt,t?(tt=j.alternate,tt!==null?(tt=tt.index,tt<V?(j.flags|=2,V):tt):(j.flags|=134217730,V)):(j.flags|=1048576,V)}function g(j){return t&&j.alternate===null&&(j.flags|=134217730),j}function b(j,V,tt,pt){return V===null||V.tag!==6?(V=Uf(tt,j.mode,pt),V.return=j,V):(V=c(V,tt),V.return=j,V)}function B(j,V,tt,pt){var Vt=tt.type;return Vt===I?(j=st(j,V,tt.props.children,pt,tt.key),is(j,tt),j):V!==null&&(V.elementType===Vt||typeof Vt=="object"&&Vt!==null&&Vt.$$typeof===Mt&&qs(Vt)===V.type)?(V=c(V,tt.props),is(V,tt),V.return=j,V):(V=rc(tt.type,tt.key,tt.props,null,j.mode,pt),is(V,tt),V.return=j,V)}function Z(j,V,tt,pt){return V===null||V.tag!==4||V.stateNode.containerInfo!==tt.containerInfo||V.stateNode.implementation!==tt.implementation?(V=Lf(tt,j.mode,pt),V.return=j,V):(V=c(V,tt.children||[]),V.return=j,V)}function st(j,V,tt,pt,Vt){return V===null||V.tag!==7?(V=Fs(tt,j.mode,pt,Vt),V.return=j,V):(V=c(V,tt),V.return=j,V)}function mt(j,V,tt){if(typeof V=="string"&&V!==""||typeof V=="number"||typeof V=="bigint")return V=Uf(""+V,j.mode,tt),V.return=j,V;if(typeof V=="object"&&V!==null){switch(V.$$typeof){case R:return tt=rc(V.type,V.key,V.props,null,j.mode,tt),is(tt,V),tt.return=j,tt;case A:return V=Lf(V,j.mode,tt),V.return=j,V;case Mt:return V=qs(V),mt(j,V,tt)}if(Lt(V)||ct(V))return V=Fs(V,j.mode,tt,null),V.return=j,V;if(typeof V.then=="function")return mt(j,vc(V),tt);if(V.$$typeof===ht)return mt(j,hc(j,V),tt);gc(j,V)}return null}function W(j,V,tt,pt){var Vt=V!==null?V.key:null;if(typeof tt=="string"&&tt!==""||typeof tt=="number"||typeof tt=="bigint")return Vt!==null?null:b(j,V,""+tt,pt);if(typeof tt=="object"&&tt!==null){switch(tt.$$typeof){case R:return tt.key===Vt?B(j,V,tt,pt):null;case A:return tt.key===Vt?Z(j,V,tt,pt):null;case Mt:return tt=qs(tt),W(j,V,tt,pt)}if(Lt(tt)||ct(tt))return Vt!==null?null:st(j,V,tt,pt,null);if(typeof tt.then=="function")return W(j,V,vc(tt),pt);if(tt.$$typeof===ht)return W(j,V,hc(j,tt),pt);gc(j,tt)}return null}function et(j,V,tt,pt,Vt){if(typeof pt=="string"&&pt!==""||typeof pt=="number"||typeof pt=="bigint")return j=j.get(tt)||null,b(V,j,""+pt,Vt);if(typeof pt=="object"&&pt!==null){switch(pt.$$typeof){case R:return j=j.get(pt.key===null?tt:pt.key)||null,B(V,j,pt,Vt);case A:return j=j.get(pt.key===null?tt:pt.key)||null,Z(V,j,pt,Vt);case Mt:return pt=qs(pt),et(j,V,tt,pt,Vt)}if(Lt(pt)||ct(pt))return j=j.get(tt)||null,st(V,j,pt,Vt,null);if(typeof pt.then=="function")return et(j,V,tt,vc(pt),Vt);if(pt.$$typeof===ht)return et(j,V,tt,hc(V,pt),Vt);gc(V,pt)}return null}function Dt(j,V,tt,pt){for(var Vt=null,we=null,Jt=V,se=V=0,fn=null;Jt!==null&&se<tt.length;se++){Jt.index>se?(fn=Jt,Jt=null):fn=Jt.sibling;var De=W(j,Jt,tt[se],pt);if(De===null){Jt===null&&(Jt=fn);break}t&&Jt&&De.alternate===null&&n(j,Jt),V=f(De,V,se),we===null?Vt=De:we.sibling=De,we=De,Jt=fn}if(se===tt.length)return a(j,Jt),ye&&Ma(j,se),Vt;if(Jt===null){for(;se<tt.length;se++)Jt=mt(j,tt[se],pt),Jt!==null&&(V=f(Jt,V,se),we===null?Vt=Jt:we.sibling=Jt,we=Jt);return ye&&Ma(j,se),Vt}for(Jt=r(Jt);se<tt.length;se++)fn=et(Jt,j,se,tt[se],pt),fn!==null&&(t&&(De=fn.alternate,De!==null&&Jt.delete(De.key===null?se:De.key)),V=f(fn,V,se),we===null?Vt=fn:we.sibling=fn,we=fn);return t&&Jt.forEach(function(Ms){return n(j,Ms)}),ye&&Ma(j,se),Vt}function Xt(j,V,tt,pt){if(tt==null)throw Error(s(151));for(var Vt=null,we=null,Jt=V,se=V=0,fn=null,De=tt.next();Jt!==null&&!De.done;se++,De=tt.next()){Jt.index>se?(fn=Jt,Jt=null):fn=Jt.sibling;var Ms=W(j,Jt,De.value,pt);if(Ms===null){Jt===null&&(Jt=fn);break}t&&Jt&&Ms.alternate===null&&n(j,Jt),V=f(Ms,V,se),we===null?Vt=Ms:we.sibling=Ms,we=Ms,Jt=fn}if(De.done)return a(j,Jt),ye&&Ma(j,se),Vt;if(Jt===null){for(;!De.done;se++,De=tt.next())De=mt(j,De.value,pt),De!==null&&(V=f(De,V,se),we===null?Vt=De:we.sibling=De,we=De);return ye&&Ma(j,se),Vt}for(Jt=r(Jt);!De.done;se++,De=tt.next())De=et(Jt,j,se,De.value,pt),De!==null&&(t&&(fn=De.alternate,fn!==null&&Jt.delete(fn.key===null?se:fn.key)),V=f(De,V,se),we===null?Vt=De:we.sibling=De,we=De);return t&&Jt.forEach(function(P1){return n(j,P1)}),ye&&Ma(j,se),Vt}function pe(j,V,tt,pt){if(typeof tt=="object"&&tt!==null&&tt.type===I&&tt.key===null&&tt.props.ref===void 0&&(tt=tt.props.children),typeof tt=="object"&&tt!==null){switch(tt.$$typeof){case R:t:{for(var Vt=tt.key;V!==null;){if(V.key===Vt){if(Vt=tt.type,Vt===I){if(V.tag===7){a(j,V.sibling),pt=c(V,tt.props.children),is(pt,tt),pt.return=j,j=pt;break t}}else if(V.elementType===Vt||typeof Vt=="object"&&Vt!==null&&Vt.$$typeof===Mt&&qs(Vt)===V.type){a(j,V.sibling),pt=c(V,tt.props),is(pt,tt),pt.return=j,j=pt;break t}a(j,V);break}else n(j,V);V=V.sibling}tt.type===I?(pt=Fs(tt.props.children,j.mode,pt,tt.key),is(pt,tt),pt.return=j,j=pt):(pt=rc(tt.type,tt.key,tt.props,null,j.mode,pt),is(pt,tt),pt.return=j,j=pt)}return g(j);case A:t:{for(Vt=tt.key;V!==null;){if(V.key===Vt)if(V.tag===4&&V.stateNode.containerInfo===tt.containerInfo&&V.stateNode.implementation===tt.implementation){a(j,V.sibling),pt=c(V,tt.children||[]),pt.return=j,j=pt;break t}else{a(j,V);break}else n(j,V);V=V.sibling}pt=Lf(tt,j.mode,pt),pt.return=j,j=pt}return g(j);case Mt:return tt=qs(tt),pe(j,V,tt,pt)}if(Lt(tt))return Dt(j,V,tt,pt);if(ct(tt)){if(Vt=ct(tt),typeof Vt!="function")throw Error(s(150));return tt=Vt.call(tt),Xt(j,V,tt,pt)}if(typeof tt.then=="function")return pe(j,V,vc(tt),pt);if(tt.$$typeof===ht)return pe(j,V,hc(j,tt),pt);gc(j,tt)}return typeof tt=="string"&&tt!==""||typeof tt=="number"||typeof tt=="bigint"?(tt=""+tt,V!==null&&V.tag===6?(a(j,V.sibling),pt=c(V,tt),pt.return=j,j=pt):(a(j,V),pt=Uf(tt,j.mode,pt),pt.return=j,j=pt),g(j)):a(j,V)}return function(j,V,tt,pt){try{el=0;var Vt=pe(j,V,tt,pt);return Dr=null,Vt}catch(Jt){if(Jt===Cr||Jt===pc)throw Jt;var we=ei(29,Jt,null,j.mode);return we.lanes=pt,we.return=j,we}finally{}}}var js=L0(!0),N0=L0(!1),as=!1;function Gf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function kf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function ss(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function rs(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Pe&2)!==0){var c=r.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),r.pending=n,n=sc(t),v0(t,null,a),n}return ac(t,r,n,a),sc(t)}function nl(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,lt(t,a)}}function Xf(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var c=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var g={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?c=f=g:f=f.next=g,a=a.next}while(a!==null);f===null?c=f=n:f=f.next=n}else c=f=n;a={baseState:r.baseState,firstBaseUpdate:c,lastBaseUpdate:f,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Wf=!1;function il(){if(Wf){var t=Rr;if(t!==null)throw t}}function al(t,n,a,r){Wf=!1;var c=t.updateQueue;as=!1;var f=c.firstBaseUpdate,g=c.lastBaseUpdate,b=c.shared.pending;if(b!==null){c.shared.pending=null;var B=b,Z=B.next;B.next=null,g===null?f=Z:g.next=Z,g=B;var st=t.alternate;st!==null&&(st=st.updateQueue,b=st.lastBaseUpdate,b!==g&&(b===null?st.firstBaseUpdate=Z:b.next=Z,st.lastBaseUpdate=B))}if(f!==null){var mt=c.baseState;g=0,st=Z=B=null,b=f;do{var W=b.lane&-536870913,et=W!==b.lane;if(et?(Ae&W)===W:(r&W)===W){W!==0&&W===Xs&&(Wf=!0),st!==null&&(st=st.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});t:{var Dt=t,Xt=b;W=n;var pe=a;switch(Xt.tag){case 1:if(Dt=Xt.payload,typeof Dt=="function"){mt=Dt.call(pe,mt,W);break t}mt=Dt;break t;case 3:Dt.flags=Dt.flags&-65537|128;case 0:if(Dt=Xt.payload,W=typeof Dt=="function"?Dt.call(pe,mt,W):Dt,W==null)break t;mt=z({},mt,W);break t;case 2:as=!0}}W=b.callback,W!==null&&(t.flags|=64,et&&(t.flags|=8192),et=c.callbacks,et===null?c.callbacks=[W]:et.push(W))}else et={lane:W,tag:b.tag,payload:b.payload,callback:b.callback,next:null},st===null?(Z=st=et,B=mt):st=st.next=et,g|=W;if(b=b.next,b===null){if(b=c.shared.pending,b===null)break;et=b,b=et.next,et.next=null,c.lastBaseUpdate=et,c.shared.pending=null}}while(!0);st===null&&(B=mt),c.baseState=B,c.firstBaseUpdate=Z,c.lastBaseUpdate=st,f===null&&(c.shared.lanes=0),ds|=g,t.lanes=g,t.memoizedState=mt}}function O0(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function z0(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)O0(a[t],n)}var os=oe(null),_c=oe(0);function P0(t,n){t=Ca,wt(_c,t),wt(os,n),Ca=t|n.baseLanes}function qf(){wt(_c,Ca),wt(os,os.current)}function Yf(){Ca=_c.current,$t(os),$t(_c)}var Rn=oe(null),In=null;function ls(t){var n=t.alternate;wt(Cn,Cn.current&1),wt(Rn,t),In===null&&(n===null||os.current!==null||n.memoizedState!==null)&&(In=t)}function jf(t){wt(Cn,Cn.current),wt(Rn,t),In===null&&(In=t)}function I0(t){t.tag===22?(wt(Cn,Cn.current),wt(Rn,t),In===null&&(In=t)):cs()}function cs(){wt(Cn,Cn.current),wt(Rn,Rn.current)}function mi(t){$t(Rn),In===t&&(In=null),$t(Cn)}var Cn=oe(0);function sl(t,n){wt(Rn,Rn.current),wt(Cn,n)}function Zf(t){$t(Cn),$t(Rn),In===t&&(In=null)}function xc(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||gd(a)||_d(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Ta=0,de=null,We=null,cn=null,yc=!1,Ur=!1,Zs=!1,Sc=0,rl=0,Lr=null,iM=0;function sn(){throw Error(s(321))}function Kf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!pi(t[a],n[a]))return!1;return!0}function Qf(t,n,a,r,c,f){return Ta=f,de=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,yt.H=t===null||t.memoizedState===null?yv:Sv,Zs=!1,f=a(r,c),Zs=!1,Ur&&(f=F0(n,a,r,c)),B0(t),f}function B0(t){yt.H=Rc;var n=We!==null&&We.next!==null;if(Ta=0,cn=We=de=null,yc=!1,rl=0,Lr=null,n)throw Error(s(300));t===null||un||(t=t.dependencies,t!==null&&fc(t)&&(un=!0))}function F0(t,n,a,r){de=t;var c=0;do{if(Ur&&(Lr=null),rl=0,Ur=!1,25<=c)throw Error(s(301));if(c+=1,cn=We=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}yt.H=fM,f=n(a,r)}while(Ur);return f}function aM(){var t=yt.H,n=t.useState()[0];return n=typeof n.then=="function"?ol(n):n,t=t.useState()[0],(We!==null?We.memoizedState:null)!==t&&(de.flags|=1024),n}function Jf(){var t=Sc!==0;return Sc=0,t}function $f(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function th(t){if(yc){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}yc=!1}Ta=0,cn=We=de=null,Ur=!1,rl=Sc=0,Lr=null}function Yn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return cn===null?de.memoizedState=cn=t:cn=cn.next=t,cn}function on(){if(We===null){var t=de.alternate;t=t!==null?t.memoizedState:null}else t=We.next;var n=cn===null?de.memoizedState:cn.next;if(n!==null)cn=n,We=t;else{if(t===null)throw de.alternate===null?Error(s(467)):Error(s(310));We=t,t={memoizedState:We.memoizedState,baseState:We.baseState,baseQueue:We.baseQueue,queue:We.queue,next:null},cn===null?de.memoizedState=cn=t:cn=cn.next=t}return cn}function Mc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ol(t){var n=rl;return rl+=1,Lr===null&&(Lr=[]),t=C0(Lr,t,n),n=de,(cn===null?n.memoizedState:cn.next)===null&&(n=n.alternate,yt.H=n===null||n.memoizedState===null?yv:Sv),t}function Ec(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return ol(t);if(t.$$typeof===k)return;if(t.$$typeof===ht)return wn(t)}throw Error(s(438,String(t)))}function eh(t){var n=null,a=de.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=de.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Mc(),de.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=ne;return n.index++,a}function Aa(t,n){return typeof n=="function"?n(t):n}function bc(t){var n=on();return nh(n,We,t)}function nh(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var c=t.baseQueue,f=r.pending;if(f!==null){if(c!==null){var g=c.next;c.next=f.next,f.next=g}n.baseQueue=c=f,r.pending=null}if(f=t.baseState,c===null)t.memoizedState=f;else{n=c.next;var b=g=null,B=null,Z=n,st=!1;do{var mt=Z.lane&-536870913;if(mt!==Z.lane?(Ae&mt)===mt:(Ta&mt)===mt){var W=Z.revertLane;if(W===0)B!==null&&(B=B.next={lane:0,revertLane:0,gesture:null,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null}),mt===Xs&&(st=!0);else if((Ta&W)===W){Z=Z.next,W===Xs&&(st=!0);continue}else mt={lane:0,revertLane:Z.revertLane,gesture:null,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null},B===null?(b=B=mt,g=f):B=B.next=mt,de.lanes|=W,ds|=W;mt=Z.action,Zs&&a(f,mt),f=Z.hasEagerState?Z.eagerState:a(f,mt)}else W={lane:mt,revertLane:Z.revertLane,gesture:Z.gesture,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null},B===null?(b=B=W,g=f):B=B.next=W,de.lanes|=mt,ds|=mt;Z=Z.next}while(Z!==null&&Z!==n);if(B===null?g=f:B.next=b,!pi(f,t.memoizedState)&&(un=!0,st&&(a=Rr,a!==null)))throw a;t.memoizedState=f,t.baseState=g,t.baseQueue=B,r.lastRenderedState=f}return c===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function ih(t){var n=on(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,c=a.pending,f=n.memoizedState;if(c!==null){a.pending=null;var g=c=c.next;do f=t(f,g.action),g=g.next;while(g!==c);pi(f,n.memoizedState)||(un=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,r]}function H0(t,n,a){var r=de,c=on(),f=ye;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var g=!pi((We||c).memoizedState,a);if(g&&(c.memoizedState=a,un=!0),c=c.queue,rh(k0.bind(null,r,c,t),[t]),t=c.getSnapshot!==n||g||cn!==null&&(cn.memoizedState.tag&1)!==0,Nr(t?9:8,{destroy:void 0},G0.bind(null,r,c,a,n),null),t){if(r.flags|=2048,Ze===null)throw Error(s(349));f||(Ta&127)!==0||V0(r,n,a)}return a}function V0(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=de.updateQueue,n===null?(n=Mc(),de.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function G0(t,n,a,r){n.value=a,n.getSnapshot=r,X0(n)&&W0(t)}function k0(t,n,a){return a(function(){X0(n)&&W0(t)})}function X0(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!pi(t,a)}catch{return!0}}function W0(t){var n=Bs(t,2);n!==null&&si(n,t,2)}function ah(t){var n=Yn();if(typeof t=="function"){var a=t;if(t=a(),Zs){yn(!0);try{a()}finally{yn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Aa,lastRenderedState:t},n}function q0(t,n,a,r){return t.baseState=a,nh(t,We,typeof r=="function"?r:Aa)}function sM(t,n,a,r,c){if(wc(t))throw Error(s(485));if(t=n.action,t!==null){var f={payload:c,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(g){f.listeners.push(g)}};yt.T!==null?a(!0):f.isTransition=!1,r(f),a=n.pending,a===null?(f.next=n.pending=f,Y0(n,f)):(f.next=a.next,n.pending=a.next=f)}}function Y0(t,n){var a=n.action,r=n.payload,c=t.state;if(n.isTransition){var f=yt.T,g={};g.types=f!==null?f.types:null,yt.T=g;try{var b=a(c,r),B=yt.S;B!==null&&B(g,b),j0(t,n,b)}catch(Z){sh(t,n,Z)}finally{f!==null&&g.types!==null&&(f.types=g.types),yt.T=f}}else try{f=a(c,r),j0(t,n,f)}catch(Z){sh(t,n,Z)}}function j0(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){Z0(t,n,r)},function(r){return sh(t,n,r)}):Z0(t,n,a)}function Z0(t,n,a){n.status="fulfilled",n.value=a,K0(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,Y0(t,a)))}function sh(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,K0(n),n=n.next;while(n!==r)}t.action=null}function K0(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function Q0(t,n){return n}function J0(t,n){if(ye){var a=Ze.formState;if(a!==null){t:{var r=de;if(ye){if(Ke){e:{for(var c=Ke,f=Li;c.nodeType!==8;){if(!f){c=null;break e}if(c=Oi(c.nextSibling),c===null){c=null;break e}}f=c.data,c=f==="F!"||f==="F"?c:null}if(c){Ke=Oi(c.nextSibling),r=c.data==="F!";break t}}es(r)}r=!1}r&&(n=a[0])}}return a=Yn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Q0,lastRenderedState:n},a.queue=r,a=gv.bind(null,de,r),r.dispatch=a,r=ah(!1),f=fh.bind(null,de,!1,r.queue),r=Yn(),c={state:n,dispatch:null,action:t,pending:null},r.queue=c,a=sM.bind(null,de,c,f,a),c.dispatch=a,r.memoizedState=t,[n,a,!1]}function $0(t){var n=on();return tv(n,We,t)}function tv(t,n,a){if(n=nh(t,n,Q0)[0],t=bc(Aa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=ol(n)}catch(g){throw g===Cr?pc:g}else r=n;n=on();var c=n.queue,f=c.dispatch;return a!==n.memoizedState&&(de.flags|=2048,Nr(9,{destroy:void 0},rM.bind(null,c,a),null)),[r,f,t]}function rM(t,n){t.action=n}function ev(t){var n=on(),a=We;if(a!==null)return tv(n,a,t);on(),n=n.memoizedState,a=on();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function Nr(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=de.updateQueue,n===null&&(n=Mc(),de.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function nv(){return on().memoizedState}function Tc(t,n,a,r){var c=Yn();de.flags|=t,c.memoizedState=Nr(1|n,{destroy:void 0},a,r===void 0?null:r)}function Ac(t,n,a,r){var c=on();r=r===void 0?null:r;var f=c.memoizedState.inst;We!==null&&r!==null&&Kf(r,We.memoizedState.deps)?c.memoizedState=Nr(n,f,a,r):(de.flags|=t,c.memoizedState=Nr(1|n,f,a,r))}function iv(t,n){Tc(8390656,8,t,n)}function rh(t,n){Ac(2048,8,t,n)}function oM(t){de.flags|=4;var n=de.updateQueue;if(n===null)n=Mc(),de.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function av(t){var n=on().memoizedState;return oM({ref:n,nextImpl:t}),function(){if((Pe&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function sv(t,n){return Ac(4,2,t,n)}function rv(t,n){return Ac(4,4,t,n)}function ov(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function lv(t,n,a){a=a!=null?a.concat([t]):null,Ac(4,4,ov.bind(null,n,t),a)}function oh(){}function cv(t,n){var a=on();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&Kf(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function uv(t,n){var a=on();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&Kf(n,r[1]))return r[0];if(r=t(),Zs){yn(!0);try{t()}finally{yn(!1)}}return a.memoizedState=[r,n],r}function lh(t,n,a){return a===void 0||(Ta&1073741824)!==0&&(Ae&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=yg(),de.lanes|=t,ds|=t,a)}function fv(t,n,a,r){return pi(a,n)?a:os.current!==null?(t=lh(t,a,r),pi(t,n)||(un=!0),t):(Ta&106)===0||(Ta&1073741824)!==0&&(Ae&261930)===0?(un=!0,t.memoizedState=a):(t=yg(),de.lanes|=t,ds|=t,n)}function hv(t,n,a,r,c){var f=bt.p;bt.p=f!==0&&8>f?f:8;var g=yt.T,b={};b.types=g!==null?g.types:null,yt.T=b,fh(t,!1,n,a);try{var B=c(),Z=yt.S;if(Z!==null&&Z(b,B),B!==null&&typeof B=="object"&&typeof B.then=="function"){var st=nM(B,r);ll(t,n,st,xi(t))}else ll(t,n,r,xi(t))}catch(mt){ll(t,n,{then:function(){},status:"rejected",reason:mt},xi())}finally{bt.p=f,g!==null&&b.types!==null&&(g.types=b.types),yt.T=g}}function lM(){}function ch(t,n,a,r){if(t.tag!==5)throw Error(s(476));var c=dv(t).queue;hv(t,c,n,ge,a===null?lM:function(){return pv(t),a(r)})}function dv(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:ge,baseState:ge,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Aa,lastRenderedState:ge},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Aa,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function pv(t){var n=dv(t);n.next===null&&(n=t.alternate.memoizedState),ll(t,n.next.queue,{},xi())}function uh(){return wn(Jr)}function mv(){return on().memoizedState}function vv(){return on().memoizedState}function cM(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=xi();t=ss(a);var r=rs(n,t,a);r!==null&&(si(r,n,a),nl(r,n,a)),n={cache:Bf()},t.payload=n;return}n=n.return}}function uM(t,n,a){var r=xi();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},wc(t)?_v(n,a):(a=Cf(t,n,a,r),a!==null&&(si(a,t,r),xv(a,n,r)))}function gv(t,n,a){var r=xi();ll(t,n,a,r)}function ll(t,n,a,r){var c={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(wc(t))_v(n,c);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var g=n.lastRenderedState,b=f(g,a);if(c.hasEagerState=!0,c.eagerState=b,pi(b,g))return ac(t,n,c,0),Ze===null&&ic(),!1}catch{}finally{}if(a=Cf(t,n,c,r),a!==null)return si(a,t,r),xv(a,n,r),!0}return!1}function fh(t,n,a,r){if(r={lane:2,revertLane:ed(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},wc(t)){if(n)throw Error(s(479))}else n=Cf(t,a,r,2),n!==null&&si(n,t,2)}function wc(t){var n=t.alternate;return t===de||n!==null&&n===de}function _v(t,n){Ur=yc=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function xv(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,lt(t,a)}}var Rc={readContext:wn,use:Ec,useCallback:sn,useContext:sn,useEffect:sn,useImperativeHandle:sn,useLayoutEffect:sn,useInsertionEffect:sn,useMemo:sn,useReducer:sn,useRef:sn,useState:sn,useDebugValue:sn,useDeferredValue:sn,useTransition:sn,useSyncExternalStore:sn,useId:sn,useHostTransitionStatus:sn,useFormState:sn,useActionState:sn,useOptimistic:sn,useMemoCache:sn,useCacheRefresh:sn,useEffectEvent:sn},yv={readContext:wn,use:Ec,useCallback:function(t,n){return Yn().memoizedState=[t,n===void 0?null:n],t},useContext:wn,useEffect:iv,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,Tc(4194308,4,ov.bind(null,n,t),a)},useLayoutEffect:function(t,n){return Tc(4194308,4,t,n)},useInsertionEffect:function(t,n){Tc(4,2,t,n)},useMemo:function(t,n){var a=Yn();n=n===void 0?null:n;var r=t();if(Zs){yn(!0);try{t()}finally{yn(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=Yn();if(a!==void 0){var c=a(n);if(Zs){yn(!0);try{a(n)}finally{yn(!1)}}}else c=n;return r.memoizedState=r.baseState=c,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:c},r.queue=t,t=t.dispatch=uM.bind(null,de,t),[r.memoizedState,t]},useRef:function(t){var n=Yn();return t={current:t},n.memoizedState=t},useState:function(t){t=ah(t);var n=t.queue,a=gv.bind(null,de,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:oh,useDeferredValue:function(t,n){var a=Yn();return lh(a,t,n)},useTransition:function(){var t=ah(!1);return t=hv.bind(null,de,t.queue,!0,!1),Yn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=de,c=Yn();if(ye){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),Ze===null)throw Error(s(349));(Ae&127)!==0||V0(r,n,a)}c.memoizedState=a;var f={value:a,getSnapshot:n};return c.queue=f,iv(k0.bind(null,r,f,t),[t]),r.flags|=2048,Nr(9,{destroy:void 0},G0.bind(null,r,f,a,n),null),a},useId:function(){var t=Yn(),n=Ze.identifierPrefix;if(ye){var a=ea,r=ta;a=(r&~(1<<32-On(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=Sc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=iM++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:uh,useFormState:J0,useActionState:J0,useOptimistic:function(t){var n=Yn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=fh.bind(null,de,!0,a),a.dispatch=n,[t,n]},useMemoCache:eh,useCacheRefresh:function(){return Yn().memoizedState=cM.bind(null,de)},useEffectEvent:function(t){var n=Yn(),a={impl:t};return n.memoizedState=a,function(){if((Pe&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},Sv={readContext:wn,use:Ec,useCallback:cv,useContext:wn,useEffect:rh,useImperativeHandle:lv,useInsertionEffect:sv,useLayoutEffect:rv,useMemo:uv,useReducer:bc,useRef:nv,useState:function(){return bc(Aa)},useDebugValue:oh,useDeferredValue:function(t,n){var a=on();return fv(a,We.memoizedState,t,n)},useTransition:function(){var t=bc(Aa)[0],n=on().memoizedState;return[typeof t=="boolean"?t:ol(t),n]},useSyncExternalStore:H0,useId:mv,useHostTransitionStatus:uh,useFormState:$0,useActionState:$0,useOptimistic:function(t,n){var a=on();return q0(a,We,t,n)},useMemoCache:eh,useCacheRefresh:vv,useEffectEvent:av},fM={readContext:wn,use:Ec,useCallback:cv,useContext:wn,useEffect:rh,useImperativeHandle:lv,useInsertionEffect:sv,useLayoutEffect:rv,useMemo:uv,useReducer:ih,useRef:nv,useState:function(){return ih(Aa)},useDebugValue:oh,useDeferredValue:function(t,n){var a=on();return We===null?lh(a,t,n):fv(a,We.memoizedState,t,n)},useTransition:function(){var t=ih(Aa)[0],n=on().memoizedState;return[typeof t=="boolean"?t:ol(t),n]},useSyncExternalStore:H0,useId:mv,useHostTransitionStatus:uh,useFormState:ev,useActionState:ev,useOptimistic:function(t,n){var a=on();return We!==null?q0(a,We,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:eh,useCacheRefresh:vv,useEffectEvent:av};function hh(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:z({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var dh={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=xi(),c=ss(r);c.payload=n,a!=null&&(c.callback=a),n=rs(t,c,r),n!==null&&(si(n,t,r),nl(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=xi(),c=ss(r);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=rs(t,c,r),n!==null&&(si(n,t,r),nl(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=xi(),r=ss(a);r.tag=2,n!=null&&(r.callback=n),n=rs(t,r,a),n!==null&&(si(n,t,a),nl(n,t,a))}};function Mv(t,n,a,r,c,f,g){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,f,g):n.prototype&&n.prototype.isPureReactComponent?!jo(a,r)||!jo(c,f):!0}function Ev(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&dh.enqueueReplaceState(n,n.state,null)}function Ks(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=z({},a));for(var c in t)a[c]===void 0&&(a[c]=t[c])}return a}function bv(t){nc(t)}function Tv(t){console.error(t)}function Av(t){nc(t)}function Cc(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function wv(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function ph(t,n,a){return a=ss(a),a.tag=3,a.payload={element:null},a.callback=function(){Cc(t,n)},a}function Rv(t){return t=ss(t),t.tag=3,t}function Cv(t,n,a,r){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var f=r.value;t.payload=function(){return c(f)},t.callback=function(){wv(n,a,r)}}var g=a.stateNode;g!==null&&typeof g.componentDidCatch=="function"&&(t.callback=function(){wv(n,a,r),typeof c!="function"&&(ps===null?ps=new Set([this]):ps.add(this));var b=r.stack;this.componentDidCatch(r.value,{componentStack:b!==null?b:""})})}function hM(t,n,a,r,c){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Gs(n,a,c,!0),a=Rn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return In===null?Kc():a.alternate===null&&rn===0&&(rn=3),a.flags&=-257,a.flags|=65536,a.lanes=c,r===mc?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),Jh(t,r,c)),!1;case 22:return a.flags|=65536,r===mc?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),Jh(t,r,c)),!1}throw Error(s(435,a.tag))}return Jh(t,r,c),Kc(),!1}if(ye)return n=Rn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,r!==Of&&(t=Error(s(422),{cause:r}),Qo(Ci(t,a)))):(r!==Of&&(n=Error(s(423),{cause:r}),Qo(Ci(n,a))),t=t.current.alternate,t.flags|=65536,c&=-c,t.lanes|=c,r=Ci(r,a),c=ph(t.stateNode,r,c),Xf(t,c),rn!==4&&(rn=2)),!1;var f=Error(s(520),{cause:r});if(f=Ci(f,a),vl===null?vl=[f]:vl.push(f),rn!==4&&(rn=2),n===null)return!0;r=Ci(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=c&-c,a.lanes|=t,t=ph(a.stateNode,r,t),Xf(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(ps===null||!ps.has(f))))return a.flags|=65536,c&=-c,a.lanes|=c,c=Rv(c),Cv(c,t,a,r),Xf(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var mh=Error(s(461)),un=!1;function mn(t,n,a,r){n.child=t===null?N0(n,null,a,r):js(n,t.child,a,r)}function Dv(t,n,a,r,c){a=a.render;var f=n.ref;if("ref"in r){var g={};for(var b in r)b!=="ref"&&(g[b]=r[b])}else g=r;return ks(n),r=Qf(t,n,a,g,f,c),b=Jf(),t!==null&&!un?($f(t,n,c),wa(t,n,c)):(ye&&b&&lc(n),n.flags|=1,mn(t,n,r,c),n.child)}function Uv(t,n,a,r,c){if(t===null){var f=a.type;return typeof f=="function"&&!Df(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,Lv(t,n,f,r,c)):(t=rc(a.type,null,r,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!Eh(t,c)){var g=f.memoizedProps;if(a=a.compare,a=a!==null?a:jo,a(g,r)&&t.ref===n.ref)return wa(t,n,c)}return n.flags|=1,t=Sa(f,r),t.ref=n.ref,t.return=n,n.child=t}function Lv(t,n,a,r,c){if(t!==null){var f=t.memoizedProps;if(jo(f,r)&&t.ref===n.ref)if(un=!1,n.pendingProps=r=f,Eh(t,c))(t.flags&131072)!==0&&(un=!0);else return n.lanes=t.lanes,wa(t,n,c)}return vh(t,n,a,r,c)}function Nv(t,n,a,r){var c=r.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(r=n.child=t.child,c=0;r!==null;)c=c|r.lanes|r.childLanes,r=r.sibling;r=c&~f}else r=0,n.child=null;return Ov(t,n,f,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&dc(n,f!==null?f.cachePool:null),f!==null?P0(n,f):qf(),I0(n);else return r=n.lanes=536870912,Ov(t,n,f!==null?f.baseLanes|a:a,a,r)}else f!==null?(dc(n,f.cachePool),P0(n,f),cs(),n.memoizedState=null):(t!==null&&dc(n,null),qf(),cs());return mn(t,n,c,a),n.child}function cl(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Ov(t,n,a,r,c){var f=Hf();return f=f===null?null:{parent:ln._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&dc(n,null),qf(),I0(n),t!==null&&Gs(t,n,r,!0),n.childLanes=c,null}function Dc(t,n){return n=Uc({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function zv(t,n,a){return js(n,t.child,null,a),t=Dc(n,n.pendingProps),t.flags|=2,mi(n),n.memoizedState=null,t}function dM(t,n,a){var r=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(ye){if(r.mode==="hidden")return t=Dc(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},cl(null,t);if(jf(n),(t=Ke)?(t=o_(t,Li),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:$a!==null?{id:ta,overflow:ea}:null,retryLane:536870912,hydrationErrors:null},a=_0(t),a.return=n,n.child=a,Sn=n,Ke=null)):t=null,t===null)throw es(n);return n.lanes=536870912,null}return Dc(n,r)}var f=t.memoizedState;if(f!==null){var g=f.dehydrated;if(jf(n),c)if(n.flags&256)n.flags&=-257,n=zv(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(un||Gs(t,n,a,!1),c=(a&t.childLanes)!==0,un||c){if(os.current===null){if(r=Ze,r!==null&&(g=$(r,a),g!==0&&g!==f.retryLane))throw f.retryLane=g,Bs(t,g),si(r,t,g),mh;Kc()}n=zv(t,n,a)}else t=f.treeContext,Ke=Oi(g.nextSibling),Sn=n,ye=!0,ts=null,Li=!1,t!==null&&S0(n,t),n=Dc(n,r),n.flags|=134221824;return n}return t=Sa(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Or(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function vh(t,n,a,r,c){return ks(n),a=Qf(t,n,a,r,void 0,c),r=Jf(),t!==null&&!un?($f(t,n,c),wa(t,n,c)):(ye&&r&&lc(n),n.flags|=1,mn(t,n,a,c),n.child)}function Pv(t,n,a,r,c,f){return ks(n),n.updateQueue=null,a=F0(n,r,a,c),B0(t),r=Jf(),t!==null&&!un?($f(t,n,f),wa(t,n,f)):(ye&&r&&lc(n),n.flags|=1,mn(t,n,a,f),n.child)}function Iv(t,n,a,r,c){if(ks(n),n.stateNode===null){var f=br,g=a.contextType;typeof g=="object"&&g!==null&&(f=wn(g)),f=new a(r,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=dh,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=r,f.state=n.memoizedState,f.refs={},Gf(n),g=a.contextType,f.context=typeof g=="object"&&g!==null?wn(g):br,f.state=n.memoizedState,g=a.getDerivedStateFromProps,typeof g=="function"&&(hh(n,a,g,r),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(g=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),g!==f.state&&dh.enqueueReplaceState(f,f.state,null),al(n,r,f,c),il(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){f=n.stateNode;var b=n.memoizedProps,B=Ks(a,b);f.props=B;var Z=f.context,st=a.contextType;g=br,typeof st=="object"&&st!==null&&(g=wn(st));var mt=a.getDerivedStateFromProps;st=typeof mt=="function"||typeof f.getSnapshotBeforeUpdate=="function",b=n.pendingProps!==b,st||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(b||Z!==g)&&Ev(n,f,r,g),as=!1;var W=n.memoizedState;f.state=W,al(n,r,f,c),il(),Z=n.memoizedState,b||W!==Z||as?(typeof mt=="function"&&(hh(n,a,mt,r),Z=n.memoizedState),(B=as||Mv(n,a,B,r,W,Z,g))?(st||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=Z),f.props=r,f.state=Z,f.context=g,r=B):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{f=n.stateNode,kf(t,n),g=n.memoizedProps,st=Ks(a,g),f.props=st,mt=n.pendingProps,W=f.context,Z=a.contextType,B=br,typeof Z=="object"&&Z!==null&&(B=wn(Z)),b=a.getDerivedStateFromProps,(Z=typeof b=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(g!==mt||W!==B)&&Ev(n,f,r,B),as=!1,W=n.memoizedState,f.state=W,al(n,r,f,c),il();var et=n.memoizedState;g!==mt||W!==et||as||t!==null&&t.dependencies!==null&&fc(t.dependencies)?(typeof b=="function"&&(hh(n,a,b,r),et=n.memoizedState),(st=as||Mv(n,a,st,r,W,et,B)||t!==null&&t.dependencies!==null&&fc(t.dependencies))?(Z||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(r,et,B),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(r,et,B)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||g===t.memoizedProps&&W===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&W===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=et),f.props=r,f.state=et,f.context=B,r=st):(typeof f.componentDidUpdate!="function"||g===t.memoizedProps&&W===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&W===t.memoizedState||(n.flags|=1024),r=!1)}return f=r,Or(t,n),r=(n.flags&128)!==0,f||r?(f=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&r?(n.child=js(n,t.child,null,c),n.child=js(n,null,a,c)):mn(t,n,a,c),n.memoizedState=f.state,t=n.child):t=wa(t,n,c),t}function Bv(t,n,a,r){return Hs(),n.flags|=256,mn(t,n,a,r),n.child}var gh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function _h(t){return{baseLanes:t,cachePool:w0()}}function xh(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=_i),t}function Fv(t,n,a){var r=n.pendingProps,c=!1,f=(n.flags&128)!==0,g;if((g=f)||(g=t!==null&&t.memoizedState===null?!1:(Cn.current&2)!==0),g&&(c=!0,n.flags&=-129),g=(n.flags&32)!==0,n.flags&=-33,t===null){if(ye){if(c?ls(n):cs(),(t=Ke)?(t=o_(t,Li),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:$a!==null?{id:ta,overflow:ea}:null,retryLane:536870912,hydrationErrors:null},a=_0(t),a.return=n,n.child=a,Sn=n,Ke=null)):t=null,t===null)throw es(n);return _d(t)?n.lanes=32:n.lanes=536870912,null}return f=r.children,r=r.fallback,c?(cs(),c=n.mode,f=Uc({mode:"hidden",children:f},c),r=Fs(r,c,a,null),f.return=n,r.return=n,f.sibling=r,n.child=f,r=n.child,r.memoizedState=_h(a),r.childLanes=xh(t,g,a),n.memoizedState=gh,cl(null,r)):(ls(n),yh(n,f))}var b=t.memoizedState;if(b!==null){var B=b.dehydrated;if(B!==null)return pM(t,n,f,g,r,B,b,a)}return c?(cs(),c=r.fallback,f=n.mode,b=t.child,B=b.sibling,r=Sa(b,{mode:"hidden",children:r.children}),r.subtreeFlags=b.subtreeFlags&1206910976,B!==null?c=Sa(B,c):(c=Fs(c,f,a,null),c.flags|=2),c.return=n,r.return=n,r.sibling=c,n.child=r,cl(null,r),r=n.child,c=t.child.memoizedState,c===null?c=_h(a):(f=c.cachePool,f!==null?(b=ln._currentValue,f=f.parent!==b?{parent:b,pool:b}:f):f=w0(),c={baseLanes:c.baseLanes|a,cachePool:f}),r.memoizedState=c,r.childLanes=xh(t,g,a),n.memoizedState=gh,cl(t.child,r)):(ls(n),a=t.child,t=a.sibling,a=Sa(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(g=n.deletions,g===null?(n.deletions=[t],n.flags|=16):g.push(t)),n.child=a,n.memoizedState=null,a)}function yh(t,n){return n=Uc({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Uc(t,n){return t=ei(22,t,null,n),t.lanes=0,t}function Lc(t,n,a){return js(n,t.child,null,a),t=yh(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function pM(t,n,a,r,c,f,g,b){if(a)return n.flags&256?(ls(n),n.flags&=-257,Lc(t,n,b)):n.memoizedState!==null?(cs(),n.child=t.child,n.flags|=128,null):(cs(),f=c.fallback,g=n.mode,c=Uc({mode:"visible",children:c.children},g),f=Fs(f,g,b,null),f.flags|=2,c.return=n,f.return=n,c.sibling=f,n.child=c,js(n,t.child,null,b),c=n.child,c.memoizedState=_h(b),c.childLanes=xh(t,r,b),n.memoizedState=gh,cl(null,c));if(ls(n),_d(f)){if(r=f.nextSibling&&f.nextSibling.dataset,r)var B=r.dgst;return r=B,r!==""&&(c=Error(s(419)),c.stack="",c.digest=r,Qo({value:c,source:null,stack:null})),Lc(t,n,b)}if(un||Gs(t,n,b,!1),r=(b&t.childLanes)!==0,un||r){if(os.current!==null)return Lc(t,n,b);if(r=Ze,r!==null&&(c=$(r,b),c!==0&&c!==g.retryLane))throw g.retryLane=c,Bs(t,c),si(r,t,c),mh;return gd(f)||Kc(),Lc(t,n,b)}return gd(f)?(n.flags|=192,n.child=t.child,null):(t=g.treeContext,Ke=Oi(f.nextSibling),Sn=n,ye=!0,ts=null,Li=!1,t!==null&&S0(n,t),n=yh(n,c.children),n.flags|=134221824,n)}function Hv(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),uc(t.return,n,a)}function Vv(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&xc(a)===null&&(n=t),t=t.sibling}return n}function Nc(t,n,a,r,c,f){var g=t.memoizedState;g===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:c,treeForkCount:f}:(g.isBackwards=n,g.rendering=null,g.renderingStartTime=0,g.last=r,g.tail=a,g.tailMode=c,g.treeForkCount=f)}function Sh(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function Mh(t,n,a){var r=n.pendingProps,c=r.revealOrder,f=r.tail;r=r.children;var g=Cn.current;if(n.flags&128)return sl(n,g),null;var b=(g&2)!==0;if(b?(g=g&1|2,n.flags|=128):g&=1,sl(n,g),c==="backwards"&&t!==null?(Sh(t),mn(t,n,r,a),Sh(t)):mn(t,n,r,a),r=ye?Ko:0,!b&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Hv(t,a,n);else if(t.tag===19)Hv(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(c){case"backwards":a=Vv(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,Sh(n)),Nc(n,!0,c,null,f,r);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&xc(t)===null){n.child=c;break}t=c.sibling,c.sibling=a,a=c,c=t}Nc(n,!0,a,null,f,r);break;case"together":Nc(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=Vv(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),Nc(n,!1,c,a,f,r)}return n.child}function Gv(t,n,a){var r=n.pendingProps;return ns(n,n.type,r.value),mn(t,n,r.children,a),n.child}function wa(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),ds|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Gs(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=Sa(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=Sa(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function Eh(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&fc(t)))}function mM(t,n,a){switch(n.tag){case 3:at(n,n.stateNode.containerInfo),ns(n,ln,t.memoizedState.cache),Hs();break;case 27:case 5:Et(n);break;case 4:at(n,n.stateNode.containerInfo);break;case 10:ns(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,jf(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return ls(n),n.flags|=128,null;r=Gs(t,n,a,!1);var c=n.child.childLanes;return r||(a&c)!==0?Fv(t,n,a):(ls(n),t=wa(t,n,a),t!==null?t.sibling:null)}ls(n);break;case 19:if(n.flags&128)return Mh(t,n,a);if(c=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Gs(t,n,a,!1),r=(a&n.childLanes)!==0),c){if(r)return Mh(t,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),sl(n,Cn.current),r)break;return null;case 22:return n.lanes=0,Nv(t,n,a,n.pendingProps);case 24:ns(n,ln,t.memoizedState.cache)}return wa(t,n,a)}function kv(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)un=!0;else{if(!Eh(t,a)&&(n.flags&128)===0)return un=!1,mM(t,n,a);un=(t.flags&131072)!==0}else un=!1,ye&&(n.flags&1048576)!==0&&y0(n,Ko,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=qs(n.elementType),n.type=t,typeof t=="function")Df(t)?(r=Ks(t,r),n.tag=1,n=Iv(null,n,t,r,a)):(n.tag=0,n=vh(null,n,t,r,a));else{if(t!=null){var c=t.$$typeof;if(c===X){n.tag=11,n=Dv(null,n,t,r,a);break t}else if(c===_t){n.tag=14,n=Uv(null,n,t,r,a);break t}else if(c===ht){n.tag=10,n.type=t,n=Gv(null,n,a);break t}}throw n=Ct(t)||t,Error(s(306,n,""))}}return n;case 0:return vh(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,c=Ks(r,n.pendingProps),Iv(t,n,r,c,a);case 3:t:{if(at(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var f=n.memoizedState;c=f.element,kf(t,n),al(n,r,null,a);var g=n.memoizedState;if(r=g.cache,ns(n,ln,r),r!==f.cache&&If(n,[ln],a,!0),il(),r=g.element,f.isDehydrated)if(f={element:r,isDehydrated:!1,cache:g.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=Bv(t,n,r,a);break t}else if(r!==c){c=Ci(Error(s(424)),n),Qo(c),n=Bv(t,n,r,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Ke=Oi(t.firstChild),Sn=n,ye=!0,ts=null,Li=!0,a=N0(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Hs(),r===c){n=wa(t,n,a);break t}mn(t,n,r,a)}n=n.child}return n;case 26:return Or(t,n),t===null?(a=p_(n.type,null,n.pendingProps,null))?n.memoizedState=a:ye||(n.stateNode=Yg(n.type,n.pendingProps,O.current,n)):n.memoizedState=p_(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return Et(n),t===null&&ye&&(r=n.stateNode=u_(n.type,n.pendingProps,O.current),Sn=n,Li=!0,c=Ke,gs(n.type)?(xd=c,Ke=Oi(r.firstChild)):Ke=c),mn(t,n,n.pendingProps.children,a),Or(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&ye&&((c=r=Ke)&&(r=c1(r,n.type,n.pendingProps,Li),r!==null?(n.stateNode=r,Sn=n,Ke=Oi(r.firstChild),Li=!1,c=!0):c=!1),c||es(n)),Et(n),c=n.type,f=n.pendingProps,g=t!==null?t.memoizedProps:null,r=f.children,ud(c,f)?r=null:g!==null&&ud(c,g)&&(n.flags|=32),n.memoizedState!==null&&(c=Qf(t,n,aM,null,null,a),Jr._currentValue=c),Or(t,n),mn(t,n,r,a),n.child;case 6:return t===null&&ye&&((t=a=Ke)&&(a=u1(a,n.pendingProps,Li),a!==null?(n.stateNode=a,Sn=n,Ke=null,t=!0):t=!1),t||es(n)),null;case 13:return Fv(t,n,a);case 4:return at(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=js(n,null,r,a):mn(t,n,r,a),n.child;case 11:return Dv(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,Or(t,n),mn(t,n,r,a),n.child;case 8:return mn(t,n,n.pendingProps.children,a),n.child;case 12:return mn(t,n,n.pendingProps.children,a),n.child;case 10:return Gv(t,n,a);case 9:return c=n.type._context,r=n.pendingProps.children,ks(n),c=wn(c),r=r(c),n.flags|=1,mn(t,n,r,a),n.child;case 14:return Uv(t,n,n.type,n.pendingProps,a);case 15:return Lv(t,n,n.type,n.pendingProps,a);case 19:return Mh(t,n,a);case 31:return dM(t,n,a);case 22:return Nv(t,n,a,n.pendingProps);case 24:return ks(n),r=wn(ln),t===null?(c=Hf(),c===null&&(c=Ze,f=Bf(),c.pooledCache=f,f.refCount++,f!==null&&(c.pooledCacheLanes|=a),c=f),n.memoizedState={parent:r,cache:c},Gf(n),ns(n,ln,c)):((t.lanes&a)!==0&&(kf(t,n),al(n,null,null,a),il()),c=t.memoizedState,f=n.memoizedState,c.parent!==r?(c={parent:r,cache:r},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),ns(n,ln,r)):(r=f.cache,ns(n,ln,r),r!==c.cache&&If(n,[ln],a,!0))),mn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:ye&&lc(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:Or(t,n),mn(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Ra(t){t.flags|=4}function bh(t,n,a,r,c){var f;if((f=(t.mode&32)!==0)&&(f=a===null?__(n,r):__(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),f){if(t.flags|=16777216,(c&335544128)===c)if(t.stateNode.complete)t.flags|=8192;else if(bg())t.flags|=8192;else throw Ys=mc,Vf}else t.flags&=-16777217}function Xv(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!x_(n))if(bg())t.flags|=8192;else throw Ys=mc,Vf}function Oc(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Wl():536870912,t.lanes|=n,Fr|=n)}function ul(t,n){if(!ye)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function Qe(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var c=t.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags&1206910976,r|=c.flags&1206910976,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags,r|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function vM(t,n,a){var r=n.pendingProps;switch(Nf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Qe(n),null;case 1:return Qe(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),ba(ln),xt(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(wr(n)?Ra(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,zf())),Qe(n),null;case 26:var c=n.type,f=n.memoizedState;return t===null?(Ra(n),f!==null?(Qe(n),Xv(n,f)):(Qe(n),bh(n,c,null,r,a))):f?f!==t.memoizedState?(Ra(n),Qe(n),Xv(n,f)):(Qe(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&Ra(n),Qe(n),bh(n,c,t,r,a)),null;case 27:if(gt(n),a=O.current,c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&Ra(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Qe(n),n.subtreeFlags&=-33554433,null}t=ie.current,wr(n)?M0(n):(t=u_(c,r,a),n.stateNode=t,Ra(n))}return Qe(n),n.subtreeFlags&=-33554433,null;case 5:if(gt(n),c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&Ra(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Qe(n),n.subtreeFlags&=-33554433,null}if(f=ie.current,wr(n))M0(n);else{var g=Sl(O.current);switch(f){case 1:f=g.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:f=g.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":f=g.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":f=g.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":f=g.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof r.is=="string"?g.createElement("select",{is:r.is}):g.createElement("select"),r.multiple?f.multiple=!0:r.size&&(f.size=r.size);break;default:f=typeof r.is=="string"?g.createElement(c,{is:r.is}):g.createElement(c)}}f[Kt]=n,f[Ft]=r;t:for(g=n.child;g!==null;){if(g.tag===5||g.tag===6)f.appendChild(g.stateNode);else if(g.tag!==4&&g.tag!==27&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===n)break t;for(;g.sibling===null;){if(g.return===null||g.return===n)break t;g=g.return}g.sibling.return=g.return,g=g.sibling}n.stateNode=f;t:switch(Un(f,c,r),c){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&Ra(n)}}return Qe(n),n.subtreeFlags&=-33554433,bh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&Ra(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=O.current,wr(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,c=Sn,c!==null)switch(c.tag){case 27:case 5:r=c.memoizedProps}t[Kt]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||kg(t.nodeValue,a)),t||es(n,!0)}else t=Sl(t).createTextNode(r),t[Kt]=n,n.stateNode=t}return Qe(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=wr(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Kt]=n}else Hs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Qe(n),t=!1}else a=zf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(mi(n),n):(mi(n),null);if((n.flags&128)!==0)throw Error(s(558))}return Qe(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(c=wr(n),r!==null&&r.dehydrated!==null){if(t===null){if(!c)throw Error(s(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(s(317));c[Kt]=n}else Hs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Qe(n),c=!1}else c=zf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(mi(n),n):(mi(n),null)}return mi(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,c=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(c=r.alternate.memoizedState.cachePool.pool),f=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(f=r.memoizedState.cachePool.pool),f!==c&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Oc(n,n.updateQueue),Qe(n),null);case 4:return xt(),t===null&&sd(n.stateNode.containerInfo),n.flags|=67108864,Qe(n),null;case 10:return ba(n.type),Qe(n),null;case 19:if(Zf(n),r=n.memoizedState,r===null)return Qe(n),null;if(c=(n.flags&128)!==0,f=r.rendering,f===null)if(c)ul(r,!1);else{if(rn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=xc(t),f!==null){for(n.flags|=128,ul(r,!1),t=f.updateQueue,n.updateQueue=t,Oc(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)g0(a,t),a=a.sibling;return sl(n,Cn.current&1|2),ye&&Ma(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&G()>qc&&(n.flags|=128,c=!0,ul(r,!1),n.lanes=4194304)}else{if(!c)if(t=xc(f),t!==null){if(n.flags|=128,c=!0,t=t.updateQueue,n.updateQueue=t,Oc(n,t),ul(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!f.alternate&&!ye)return Qe(n),null}else 2*G()-r.renderingStartTime>qc&&a!==536870912&&(n.flags|=128,c=!0,ul(r,!1),n.lanes=4194304);r.isBackwards?(f.sibling=n.child,n.child=f):(t=r.last,t!==null?t.sibling=f:n.child=f,r.last=f)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=G(),t.sibling=null,f=Cn.current,f=c?f&1|2:f&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||ye?sl(n,f):(a=f,wt(Rn,n),wt(Cn,a),In===null&&(In=n)),ye&&Ma(n,r.treeForkCount),t}return Qe(n),null;case 22:case 23:return mi(n),Yf(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(Qe(n),n.subtreeFlags&6&&(n.flags|=8192)):Qe(n),a=n.updateQueue,a!==null&&Oc(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&$t(Ws),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ba(ln),Qe(n),null;case 25:return null;case 30:return n.flags|=33554432,Qe(n),null}throw Error(s(156,n.tag))}function gM(t,n){switch(Nf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ba(ln),xt(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return gt(n),null;case 31:if(n.memoizedState!==null){if(mi(n),n.alternate===null)throw Error(s(340));Hs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(mi(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Hs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Zf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return xt(),null;case 10:return ba(n.type),null;case 22:case 23:return mi(n),Yf(),t!==null&&$t(Ws),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return ba(ln),null;case 25:return null;default:return null}}function Wv(t,n){switch(Nf(n),n.tag){case 3:ba(ln),xt();break;case 26:case 27:case 5:gt(n);break;case 4:xt();break;case 31:n.memoizedState!==null&&mi(n);break;case 13:mi(n);break;case 19:Zf(n);break;case 10:ba(n.type);break;case 22:case 23:mi(n),Yf(),t!==null&&$t(Ws);break;case 24:ba(ln)}}function fl(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var c=r.next;a=c;do{if((a.tag&t)===t){r=void 0;var f=a.create,g=a.inst;r=f(),g.destroy=r}a=a.next}while(a!==c)}}catch(b){Ge(n,n.return,b)}}function us(t,n,a){try{var r=n.updateQueue,c=r!==null?r.lastEffect:null;if(c!==null){var f=c.next;r=f;do{if((r.tag&t)===t){var g=r.inst,b=g.destroy;if(b!==void 0){g.destroy=void 0,c=n;var B=a,Z=b;try{Z()}catch(st){Ge(c,B,st)}}}r=r.next}while(r!==f)}}catch(st){Ge(n,n.return,st)}}function qv(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{z0(n,a)}catch(r){Ge(t,t.return,r)}}}function Yv(t,n,a){a.props=Ks(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){Ge(t,n,r)}}function na(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var c=t.stateNode,f=xa(t.memoizedProps,c);(c.ref===null||c.ref.name!==f)&&(c.ref=t_(f)),r=c.ref;break;case 7:if(t.stateNode===null){var g=new yi(t);v(t.child,!1,o1,g,void 0,void 0),t.stateNode=g}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(b){Ge(t,n,b)}}function Dn(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(c){Ge(t,n,c)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){Ge(t,n,c)}else a.current=null}function zc(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)r_(t.stateNode,n[a])}function jv(t){for(var n=t.return;n!==null&&(Ah(n)&&r_(t.stateNode,n.stateNode),!Th(n));)n=n.return}function hl(t){for(var n=t.return;n!==null&&(Ah(n)&&l1(t.stateNode,n.stateNode),!Th(n));)n=n.return}function Th(t){return t.tag===5||t.tag===3||t.tag===27}function Ah(t){return t&&t.tag===7&&t.stateNode!==null}function wh(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(c){Ge(t,t.return,c)}}function Rh(t,n,a){try{var r=t.stateNode;kM(r,t.type,a,n),r[Ft]=n}catch(c){Ge(t,t.return,c)}}function Zv(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&gs(t.type)||t.tag===4}function Ch(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||Zv(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&gs(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Dh(t,n,a,r){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=$i)),zc(t,r),ze=!0;else if(c!==4&&(c===27&&(zc(t,r),r=null,gs(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(Dh(t,n,a,r),t=t.sibling;t!==null;)Dh(t,n,a,r),t=t.sibling}function Pc(t,n,a,r){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?a.insertBefore(c,n):a.appendChild(c),zc(t,r),ze=!0;else if(c!==4&&(c===27&&(zc(t,r),r=null,gs(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Pc(t,n,a,r),t=t.sibling;t!==null;)Pc(t,n,a,r),t=t.sibling}function Kv(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);Un(n,r,a),n[Kt]=t,n[Ft]=a}catch(f){Ge(t,t.return,f)}}var Ic=!1,vi=null;function Qv(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Ic=!0)}var ia=null;function Jv(){var t=ia;return ia=null,t}var ni=0;function zr(t,n,a,r,c){return ni=0,$v(t.child,n,a,r,c)}function $v(t,n,a,r,c){for(var f=!1;t!==null;){if(t.tag===5){var g=t.stateNode;if(r!==null){var b=dd(g);r.push(b),b.view&&(f=!0)}else f||dd(g).view&&(f=!0);Ic=!0,Jg(g,ni===0?n:n+"_"+ni,a),ni++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&c||$v(t.child,n,a,r,c)&&(f=!0));t=t.sibling}return f}function aa(t,n){for(;t!==null;)t.tag===5?$g(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||aa(t.child,n)),t=t.sibling}function Bc(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Bc(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=ya(n.default,n.share),n!=="none"&&(zr(t,a,n,null,!1)||aa(t.child,!1))}t=t.sibling}}function Uh(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,c=xa(r,a),f=ya(r.default,a.paired?r.share:r.enter);f!=="none"?zr(t,c,f,null,!1)?(Bc(t),a.paired||n||kr(t,r.onEnter)):aa(t.child,!1):Bc(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Uh(t,n),t=t.sibling;else Bc(t)}function Lh(t){if(vi!==null&&vi.size!==0){var n=vi;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var c=n.get(r);if(c!==void 0){var f=ya(a.default,a.share);if(f!=="none"&&(zr(t,r,f,null,!1)?(f=t.stateNode,c.paired=f,f.paired=c,kr(t,a.onShare)):aa(t.child,!1)),n.delete(r),n.size===0)break}}}Lh(t)}t=t.sibling}}}function Nh(t){if(t.tag===30){var n=t.memoizedProps,a=xa(n,t.stateNode),r=vi!==null?vi.get(a):void 0,c=ya(n.default,r!==void 0?n.share:n.exit);c!=="none"&&(zr(t,a,c,null,!1)?r!==void 0?(c=t.stateNode,r.paired=c,c.paired=r,vi.delete(a),kr(t,n.onShare)):kr(t,n.onExit):aa(t.child,!1)),vi!==null&&Lh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Nh(t),t=t.sibling;else vi!==null&&Lh(t)}function tg(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=xa(n,t.stateNode);n=ya(n.default,n.update),t.flags&=-5,n!=="none"&&zr(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&tg(t);t=t.sibling}}function Oh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,aa(t.child,!1))}Oh(t)}t=t.sibling}}function Fc(t){if(t.tag===30)t.stateNode.paired=null,aa(t.child,!1),Oh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Fc(t),t=t.sibling;else Oh(t)}function eg(t){for(t=t.child;t!==null;)t.tag===30?aa(t.child,!1):(t.subtreeFlags&33554432)!==0&&eg(t),t=t.sibling}function zh(t,n,a,r,c,f,g){for(var b=!1;n!==null;){if(n.tag===5){var B=n.stateNode;if(f!==null&&ni<f.length){var Z=f[ni],st=dd(B);(Z.view||st.view)&&(b=!0);var mt;if(mt=(t.flags&4)===0)if(st.clip)mt=!0;else{mt=Z.rect;var W=st.rect;mt=mt.y!==W.y||mt.x!==W.x||mt.height!==W.height||mt.width!==W.width}mt&&(t.flags|=4),st.abs?st=!Z.abs:(Z=Z.rect,st=st.rect,st=Z.height!==st.height||Z.width!==st.width),st&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Jg(B,ni===0?a:a+"_"+ni,c),b&&(t.flags&4)!==0||(ia===null&&(ia=[]),ia.push(B,ni===0?r:r+"_"+ni,n.memoizedProps)),ni++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&g?t.flags|=n.flags&32:zh(t,n.child,a,r,c,f,g)&&(b=!0));n=n.sibling}return b}function ng(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,c=xa(a,r),f=ya(a.default,a.update),g;g=t.memoizedState,t.memoizedState=null,r=t;var b=t.child;ni=0,c=zh(r,b,c,c,f,g,!1),(t.flags&4)!==0&&c&&kr(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&ng(t);t=t.sibling}}var Mn=!1,Ie=!1,sa=!1,Ph=!1,ig=typeof WeakSet=="function"?WeakSet:Set,En=null,ra=!1,dl=!1,Hc=!1,Ih=!1;function _M(t,n,a){if(t=t.containerInfo,ld=$r,t=o0(t),Ef(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var c=r.getSelection&&r.getSelection();if(c&&c.rangeCount!==0){r=c.anchorNode;var f=c.anchorOffset,g=c.focusNode;c=c.focusOffset;try{r.nodeType,g.nodeType}catch{r=null;break t}var b=0,B=-1,Z=-1,st=0,mt=0,W=t,et=null;e:for(;;){for(var Dt;W!==r||f!==0&&W.nodeType!==3||(B=b+f),W!==g||c!==0&&W.nodeType!==3||(Z=b+c),W.nodeType===3&&(b+=W.nodeValue.length),(Dt=W.firstChild)!==null;)et=W,W=Dt;for(;;){if(W===t)break e;if(et===r&&++st===f&&(B=b),et===g&&++mt===c&&(Z=b),(Dt=W.nextSibling)!==null)break;W=et,et=W.parentNode}W=Dt}r=B===-1||Z===-1?null:{start:B,end:Z}}else r=null}r=r||{start:0,end:0}}else r=null;for(cd={focusedElem:t,selectionRange:r},$r=!1,a=(a&335544064)===a,En=n,n=a?9270:1024;En!==null;){if(t=En,a&&(r=t.deletions,r!==null))for(f=0;f<r.length;f++)a&&Nh(r[f]);if(t.alternate===null&&(t.flags&2)!==0)a&&Qv(t),Vc(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&Nh(r),Vc(a);continue}else if(r!==null&&r.memoizedState!==null){a&&Qv(t),Vc(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,En=r):(a&&tg(t),Vc(a))}}vi=null}function Vc(t){for(;En!==null;){var n=En,a=t,r=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&r!==null){a=void 0,c=r.memoizedProps,r=r.memoizedState;var f=n.stateNode;try{var g=Ks(n.type,c);a=f.getSnapshotBeforeUpdate(g,r),f.__reactInternalSnapshotBeforeUpdate=a}catch(b){Ge(n,n.return,b)}}break;case 3:if((c&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)vd(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":vd(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=xa(r.memoizedProps,r.stateNode),c=n.memoizedProps,c=ya(c.default,c.update),c!=="none"&&zr(r,a,c,r.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,En=r;break}En=n.return}}function ag(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:oa(t,a),r&4&&fl(5,a);break;case 1:if(oa(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(g){Ge(a,a.return,g)}else{var c=Ks(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(c,n,t.__reactInternalSnapshotBeforeUpdate)}catch(g){Ge(a,a.return,g)}}r&64&&qv(a),r&512&&na(a,a.return);break;case 3:if(oa(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{z0(t,n)}catch(g){Ge(a,a.return,g)}}break;case 27:n===null&&r&4&&Kv(a);case 26:case 5:oa(t,a),n===null&&r&4&&wh(a),r&512&&na(a,a.return);break;case 12:oa(t,a);break;case 31:oa(t,a),r&4&&lg(t,a);break;case 13:oa(t,a),r&4&&cg(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=DM.bind(null,a),f1(t,a))));break;case 22:if(r=a.memoizedState!==null||Mn,!r){var f=n!==null&&n.memoizedState!==null||Ie;n=Mn,c=Ie,Mn=r,(Ie=f)&&!c?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Vi(t,a,r)):oa(t,a),Mn=n,Ie=c}break;case 30:oa(t,a),r&512&&na(a,a.return);break;case 7:r&512&&na(a,a.return);default:oa(t,a)}}function Bh(t,n){for(t=t.child;t!==null;)sg(t,n),t=t.sibling}function sg(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var c=t.stateNode,f=t.memoizedProps.style,g=f!=null&&f.hasOwnProperty("display")?f.display:null;c.style.display=g==null||typeof g=="boolean"?"":(""+g).trim()}}catch(B){Ge(t,t.return,B)}Fh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,ze=!0}catch(B){Ge(t,t.return,B)}break;case 18:try{var b=t.stateNode;n?Qg(b,!0):Qg(t.stateNode,!1)}catch(B){Ge(t,t.return,B)}break;case 22:case 23:t.memoizedState===null&&Bh(t,n);break;default:Bh(t,n)}}function Fh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:sg(a,r);break t;case 22:a.memoizedState===null&&Fh(a,r);break t;default:Fh(a,r)}}t=t.sibling}}function rg(t){var n=t.alternate;n!==null&&(t.alternate=null,rg(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Ce(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var en=null,ii=!1;function Fi(t,n,a){for(a=a.child;a!==null;)og(t,n,a),a=a.sibling}function og(t,n,a){if($e&&typeof $e.onCommitFiberUnmount=="function")try{$e.onCommitFiberUnmount(Re,a)}catch{}switch(a.tag){case 26:Ie||Dn(a,n),Fi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Ie&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Ie||Dn(a,n),hl(a);var r=en,c=ii;gs(a.type)&&(en=a.stateNode,ii=!1),Fi(t,n,a),f_(a.stateNode,a.type,a.memoizedProps),en=r,ii=c;break;case 5:Ie||Dn(a,n),hl(a);case 6:if(a.tag===6&&hl(a),r=en,c=ii,en=null,Fi(t,n,a),en=r,ii=c,en!==null)if(ii)try{(en.nodeType===9?en.body:en.nodeName==="HTML"?en.ownerDocument.body:en).removeChild(a.stateNode),ze=!0}catch(f){Ge(a,n,f)}else try{en.removeChild(a.stateNode),ze=!0}catch(f){Ge(a,n,f)}break;case 18:en!==null&&(ii?(t=en,Kg(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),to(t)):Kg(en,a.stateNode));break;case 4:r=en,c=ii,en=a.stateNode.containerInfo,ii=!0,Fi(t,n,a),en=r,ii=c;break;case 0:case 11:case 14:case 15:us(2,a,n),Ie||us(4,a,n),Fi(t,n,a);break;case 1:Ie||(Dn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&Yv(a,n,r)),Fi(t,n,a);break;case 21:Fi(t,n,a);break;case 22:Ie=(r=Ie)||a.memoizedState!==null,Fi(t,n,a),Ie=r;break;case 30:Dn(a,n),Fi(t,n,a);break;case 7:Ie||Dn(a,n),Fi(t,n,a);break;default:Fi(t,n,a)}}function lg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{to(t)}catch(a){Ge(n,n.return,a)}}}function cg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{to(t)}catch(a){Ge(n,n.return,a)}}function xM(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new ig),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new ig),n;default:throw Error(s(435,t.tag))}}function Gc(t,n){var a=xM(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var c=UM.bind(null,t,r);r.then(c,c)}})}function jn(t,n,a){var r=n.deletions;if(r!==null)for(var c=0;c<r.length;c++){var f=r[c],g=t,b=n,B=b;t:for(;B!==null;){switch(B.tag){case 27:if(gs(B.type)){en=B.stateNode,ii=!1;break t}break;case 5:en=B.stateNode,ii=!1;break t;case 3:case 4:en=B.stateNode.containerInfo,ii=!0;break t}B=B.return}if(en===null)throw Error(s(160));og(g,b,f),en=null,ii=!1,g=f.alternate,g!==null&&(g.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)ug(n,t,a),n=n.sibling}var Hi=null;function ug(t,n,a){var r=t.alternate,c=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(c&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var f=0;f<r.length;f++){var g=r[f];g.ref.impl=g.nextImpl}jn(n,t,a),Zn(t),c&4&&(us(3,t,t.return),fl(3,t),us(5,t,t.return));break;case 1:jn(n,t,a),Zn(t),c&512&&(Ie||r===null||Dn(r,r.return)),c&64&&Mn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=Hi,jn(n,t,a),Zn(t),c&512&&(Ie||r===null||Dn(r,r.return)),c&4)if(c=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(Mn)t.stateNode=Yg(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,c=f.ownerDocument||f;e:switch(n){case"title":r=c.getElementsByTagName("title")[0],(!r||r[Wt]||r[Kt]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=c.createElement(n),c.head.insertBefore(r,c.querySelector("head > title"))),Un(r,n,a),r[Kt]=t,fe(r),n=r;break t;case"link":if(f=g_("link","href",c).get(n+(a.href||""))){for(g=0;g<f.length;g++)if(r=f[g],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(g,1);break e}}r=c.createElement(n),Un(r,n,a),c.head.appendChild(r);break;case"meta":if(f=g_("meta","content",c).get(n+(a.content||""))){for(g=0;g<f.length;g++)if(r=f[g],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(g,1);break e}}r=c.createElement(n),Un(r,n,a),c.head.appendChild(r);break;default:throw Error(s(468,n))}r[Kt]=t,fe(r),n=r}t.stateNode=n}else Mn||Ed(f,t.type,t.stateNode);else t.stateNode=v_(f,a,t.memoizedProps);else c!==a?(c===null?(n=r.stateNode,n===null||Ie||n.parentNode.removeChild(n)):c.count--,a===null?Mn||Ed(f,t.type,t.stateNode):v_(f,a,t.memoizedProps)):a===null&&t.stateNode!==null&&Rh(t,t.memoizedProps,r.memoizedProps);break;case 27:jn(n,t,a),Zn(t),c&512&&(Ie||r===null||Dn(r,r.return)),r!==null&&c&4&&Rh(t,t.memoizedProps,r.memoizedProps);break;case 5:if(f=sa,sa=!1,jn(n,t,a),sa=f,Zn(t),c&512&&(Ie||r===null||Dn(r,r.return)),t.flags&32){n=t.stateNode;try{gr(n,""),ze=!0}catch(st){Ge(t,t.return,st)}}c&4&&t.stateNode!=null&&(n=t.memoizedProps,Rh(t,n,r!==null?r.memoizedProps:n)),c&1024&&(Ph=!0);break;case 6:if(jn(n,t,a),Zn(t),c&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,ze=!0}catch(st){Ge(t,t.return,st)}}break;case 3:if(ze=!1,iu=null,f=Hi,Hi=Ml(n.containerInfo),jn(n,t,a),Hi=f,Zn(t),c&4&&r!==null&&r.memoizedState.isDehydrated)try{to(n.containerInfo)}catch(st){Ge(t,t.return,st)}Ph&&(Ph=!1,fg(t)),ze=!1;break;case 4:c=sa,sa=Mn,r=Um(),f=Hi,Hi=Ml(t.stateNode.containerInfo),jn(n,t,a),Zn(t),Hi=f,ze&&dl&&(Hc=!0),ze=r,sa=c;break;case 12:jn(n,t,a),Zn(t);break;case 31:jn(n,t,a),Zn(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Gc(t,n)));break;case 13:jn(n,t,a),Zn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Wc=G()),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Gc(t,n)));break;case 22:f=t.memoizedState!==null,g=r!==null&&r.memoizedState!==null;var b=Mn,B=Ie,Z=sa;Mn=b||f,sa=Z||f,Ie=B||g,jn(n,t,a),Ie=B,sa=Z,Mn=b,Zn(t),c&8192&&(n=t.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||r===null||g||Mn||Ie||(n=g||Ie,a=Mn,r=Ie,Mn=f||Mn,Ie=n,fs(t,2),Mn=a,Ie=r),!f&&sa||Bh(t,f)),c&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Gc(t,a))));break;case 19:jn(n,t,a),Zn(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Gc(t,n)));break;case 30:c&512&&(Ie||r===null||Dn(r,r.return)),c=Um(),f=dl,g=(a&335544064)===a,b=t.memoizedProps,dl=g&&ya(b.default,b.update)!=="none",jn(n,t,a),Zn(t),g&&r!==null&&ze&&(t.flags|=4),dl=f,ze=c;break;case 21:break;case 7:c&512&&(Ie||r===null||Dn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:jn(n,t,a),Zn(t)}}function Zn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(Zv(r)){a=r;break}r=r.return}r=null;for(var c=t.return;c!==null;){if(Ah(c)){var f=c.stateNode;r===null?r=[f]:r.push(f)}if(Th(c))break;c=c.return}var g=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var b=a.stateNode,B=Ch(t);Pc(t,B,b,g);break;case 5:var Z=a.stateNode;a.flags&32&&(gr(Z,""),a.flags&=-33);var st=Ch(t);Pc(t,st,Z,g);break;case 3:case 4:var mt=a.stateNode.containerInfo,W=Ch(t);Dh(t,W,mt,g);break;default:throw Error(s(161))}}catch(et){Ge(t,t.return,et)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function fg(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;fg(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,$r=!0,n.reset(),$r=!1),t=t.sibling}}function Pr(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)hg(n,t),n=n.sibling;else ng(n)}function hg(t,n){var a=t.alternate;if(a===null)Uh(t,!1);else switch(t.tag){case 3:if(Ih=ra=!1,Jv(),Pr(n,t),!ra&&!Hc){if(t=ia,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var c=t[r+1];$g(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Ih=!0}ia=null;break;case 5:Pr(n,t);break;case 4:r=ra,ra=!1,Pr(n,t),ra&&(Hc=!0),ra=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?Uh(t,!1):Pr(n,t));break;case 30:r=ra,c=Jv(),ra=!1,Pr(n,t),ra&&(t.flags|=4);var f=t.memoizedProps,g=t.stateNode;n=xa(f,g),g=xa(a.memoizedProps,g);var b=ya(f.default,f.update);b==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=t.child,ni=0,n=zh(t,a,n,g,b,f,!0),ni!==(f===null?0:f.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(kr(t,t.memoizedProps.onUpdate),ia=c):c!==null&&(c.push.apply(c,ia),ia=c),ra=(t.flags&32)!==0?!0:r;break;default:Pr(n,t)}}function oa(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)ag(t,n.alternate,n),n=n.sibling}function fs(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:us(4,a,a.return),fs(a,r);break;case 1:Dn(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&Yv(a,a.return,c),fs(a,r);break;case 27:(r&2)!==0&&f_(a.stateNode,a.type,a.memoizedProps);case 5:Dn(a,a.return),a.tag!==5&&a.tag!==27||hl(a),fs(a,r);break;case 6:hl(a);break;case 26:Dn(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||Ie||c.parentNode.removeChild(c),fs(a,r);break;case 22:a.memoizedState===null&&fs(a,r);break;case 30:Dn(a,a.return),fs(a,r);break;case 7:Dn(a,a.return);default:fs(a,r)}t=t.sibling}}function Vi(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,c=t,f=n,g=f.flags,b=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:Vi(c,f,a),fl(4,f);break;case 1:if(Vi(c,f,a),r=f,c=r.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(st){Ge(r,r.return,st)}if(r=f,c=r.updateQueue,c!==null){var B=r.stateNode;try{var Z=c.shared.hiddenCallbacks;if(Z!==null)for(c.shared.hiddenCallbacks=null,c=0;c<Z.length;c++)O0(Z[c],B)}catch(st){Ge(r,r.return,st)}}b&&g&64&&qv(f),na(f,f.return);break;case 27:(a&2)!==0&&Kv(f);case 5:f.tag!==5&&f.tag!==27||jv(f),Vi(c,f,a),b&&r===null&&g&4&&wh(f),na(f,f.return);break;case 6:jv(f);break;case 26:B=f.stateNode,f.memoizedState!==null||B===null||Mn||Ed(Ml(B.ownerDocument),f.type,B),Vi(c,f,a),b&&r===null&&g&4&&wh(f),na(f,f.return);break;case 12:Vi(c,f,a);break;case 31:Vi(c,f,a),b&&g&4&&lg(c,f);break;case 13:Vi(c,f,a),b&&g&4&&cg(c,f);break;case 22:f.memoizedState===null&&Vi(c,f,a),na(f,f.return);break;case 30:Vi(c,f,a),na(f,f.return);break;case 7:na(f,f.return);default:Vi(c,f,a)}n=n.sibling}}function Hh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Jo(a))}function Vh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Jo(t))}function Ni(t,n,a,r){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)dg(t,n,a,r),n=n.sibling;else c&&eg(n)}function dg(t,n,a,r){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Fc(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:Ni(t,n,a,r),f&2048&&fl(9,n);break;case 1:Ni(t,n,a,r);break;case 3:Ni(t,n,a,r),c&&Ih&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&Jo(f)));break;case 12:if(f&2048){Ni(t,n,a,r),f=n.stateNode;try{var g=n.memoizedProps,b=g.id,B=g.onPostCommit;typeof B=="function"&&B(b,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(Z){Ge(n,n.return,Z)}}else Ni(t,n,a,r);break;case 31:Ni(t,n,a,r);break;case 13:Ni(t,n,a,r);break;case 23:break;case 22:g=n.stateNode,b=n.alternate,n.memoizedState!==null?(c&&b!==null&&b.memoizedState===null&&Fc(b),g._visibility&2?Ni(t,n,a,r):pl(t,n)):(c&&b!==null&&b.memoizedState!==null&&Fc(n),g._visibility&2?Ni(t,n,a,r):(g._visibility|=2,Ir(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),f&2048&&Hh(b,n);break;case 24:Ni(t,n,a,r),f&2048&&Vh(n.alternate,n);break;case 30:c&&(f=n.alternate,f!==null&&(aa(f.child,!0),aa(n.child,!0))),Ni(t,n,a,r);break;default:Ni(t,n,a,r)}}function Ir(t,n,a,r,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,g=n,b=a,B=r,Z=g.flags;switch(g.tag){case 0:case 11:case 15:Ir(f,g,b,B,c),fl(8,g);break;case 23:break;case 22:var st=g.stateNode;g.memoizedState!==null?st._visibility&2?Ir(f,g,b,B,c):pl(f,g):(st._visibility|=2,Ir(f,g,b,B,c)),c&&Z&2048&&Hh(g.alternate,g);break;case 24:Ir(f,g,b,B,c),c&&Z&2048&&Vh(g.alternate,g);break;default:Ir(f,g,b,B,c)}n=n.sibling}}function pl(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,c=r.flags;switch(r.tag){case 22:pl(a,r),c&2048&&Hh(r.alternate,r);break;case 24:pl(a,r),c&2048&&Vh(r.alternate,r);break;default:pl(a,r)}n=n.sibling}}var Qs=8192;function Js(t,n,a){if(t.subtreeFlags&Qs)for(t=t.child;t!==null;)pg(t,n,a),t=t.sibling}function pg(t,n,a){switch(t.tag){case 26:Js(t,n,a),t.flags&Qs&&(t.memoizedState!==null?T1(a,Hi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&S_(a,t)));break;case 5:Js(t,n,a),t.flags&Qs&&(t=t.stateNode,(n&335544128)===n&&S_(a,t));break;case 3:case 4:var r=Hi;Hi=Ml(t.stateNode.containerInfo),Js(t,n,a),Hi=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Qs,Qs=16777216,Js(t,n,a),Qs=r):Js(t,n,a));break;case 30:if((t.flags&Qs)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var c=t.stateNode;c.paired=null,vi===null&&(vi=new Map),vi.set(r,c)}Js(t,n,a);break;default:Js(t,n,a)}}function mg(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function ml(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];En=r,gg(r,t)}mg(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)vg(t),t=t.sibling}function vg(t){switch(t.tag){case 0:case 11:case 15:ml(t),t.flags&2048&&us(9,t,t.return);break;case 3:ml(t);break;case 12:ml(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,kc(t)):ml(t);break;default:ml(t)}}function kc(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];En=r,gg(r,t)}mg(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:us(8,n,n.return),kc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,kc(n));break;default:kc(n)}t=t.sibling}}function gg(t,n){for(;En!==null;){var a=En;switch(a.tag){case 0:case 11:case 15:us(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Jo(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,En=r;else t:for(a=t;En!==null;){r=En;var c=r.sibling,f=r.return;if(rg(r),r===a){En=null;break t}if(c!==null){c.return=f,En=c;break t}En=f}}}var yM={getCacheForType:function(t){var n=wn(ln),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return wn(ln).controller.signal}},SM=typeof WeakMap=="function"?WeakMap:Map,Pe=0,Ze=null,be=null,Ae=0,Ve=0,gi=null,hs=!1,Br=!1,Gh=!1,Ca=0,rn=0,ds=0,$s=0,Xc=0,_i=0,Fr=0,vl=null,ai=null,kh=!1,Wc=0,_g=0,qc=1/0,Yc=null,ps=null,nn=0,Gi=null,tr=null,la=0,Xh=0,Wh=null,xg=null,Hr=null,Vr=null,Gr=null,gl=0,jc=null;function xi(){return(Pe&2)!==0&&Ae!==0?Ae&-Ae:yt.T!==null?ed():Yt()}function yg(){if(_i===0)if((Ae&536870912)===0||ye){var t=zs;zs<<=1,(zs&3932160)===0&&(zs=262144),_i=t}else _i=536870912;return t=Rn.current,t!==null&&(t.flags|=32),_i}function kr(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=t_(xa(t.memoizedProps,a))),Vr===null&&(Vr=[]),Vr.push(n.bind(null,r))}}function si(t,n,a){(t===Ze&&(Ve===2||Ve===9)||t.cancelPendingCommit!==null)&&(Xr(t,0),ms(t,Ae,_i,!1)),D(t,a),((Pe&2)===0||t!==Ze)&&(t===Ze&&((Pe&2)===0&&($s|=a),rn===4&&ms(t,Ae,_i,!1)),ca(t))}function Sg(t,n,a){if((Pe&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Za(t,n),c=r?bM(t,n):Yh(t,n,!0),f=r;do{if(c===0){Br&&!r&&ms(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!MM(a)){c=Yh(t,n,!1),f=!1;continue}if(c===2){if(f=n,t.errorRecoveryDisabledLanes&f)var g=0;else g=t.pendingLanes&-536870913,g=g!==0?g:g&536870912?536870912:0;if(g!==0){n=g;t:{var b=t;c=vl;var B=b.current.memoizedState.isDehydrated;if(B&&(Xr(b,g).flags|=256),g=Yh(b,g,!1),g!==2&&g!==6){if(Gh&&!B){b.errorRecoveryDisabledLanes|=f,$s|=f,c=4;break t}f=ai,ai=c,f!==null&&(ai===null?ai=f:ai.push.apply(ai,f))}c=g}if(f=!1,c!==2)continue}}if(c===1){Xr(t,0),ms(t,n,0,!0);break}t:{switch(r=t,f=c,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:ms(r,n,_i,!hs);break t;case 2:ai=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(c=Wc+300-G(),10<c)){if(ms(r,n,_i,!hs),va(r,0,!0)!==0)break t;la=n,r.timeoutHandle=hd(Mg.bind(null,r,a,ai,Yc,kh,n,_i,$s,Fr,hs,f,"Throttled",-0,0),c);break t}Mg(r,a,ai,Yc,kh,n,_i,$s,Fr,hs,f,null,-0,0)}}break}while(!0);ca(t)}function Mg(t,n,a,r,c,f,g,b,B,Z,st,mt,W,et){t.timeoutHandle=-1;var Dt=n.subtreeFlags,Xt=(f&335544064)===f;if(mt=null,(Xt||Dt&8192||(Dt&16785408)===16785408)&&(mt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:$i},vi=null,pg(n,f,mt),Xt&&(Dt=mt,Xt=t.containerInfo,Xt=(Xt.nodeType===9?Xt:Xt.ownerDocument).__reactViewTransition,Xt!=null&&(Dt.count++,Dt.waitingForViewTransition=!0,Dt=Tl.bind(Dt),Xt.finished.then(Dt,Dt))),Dt=(f&62914560)===f?Wc-G():(f&4194048)===f?_g-G():0,Dt=A1(mt,Dt),Dt!==null)){la=f,t.cancelPendingCommit=Dt(Dg.bind(null,t,n,f,a,r,c,g,b,B,Z,st,mt,null,W,et)),ms(t,f,g,!Z);return}Dg(t,n,f,a,r,c,g,b,B,Z,st,mt)}function MM(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var c=a[r],f=c.getSnapshot;c=c.value;try{if(!pi(f(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function ms(t,n,a,r){n=Fo(t,n),n&=~Xc,n&=~$s,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var c=n;0<c;){var f=31-On(c),g=1<<f;r[f]=-1,c&=~g}a!==0&&ot(t,a,n)}function Zc(){return(Pe&6)===0?(_l(0),!1):!0}function qh(){if(be!==null){if(Ve===0)var t=be.return;else t=be,Ea=Vs=null,th(t),Dr=null,el=0,t=be;for(;t!==null;)Wv(t.alternate,t),t=t.return;be=null}}function Xr(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,qM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),la=0,qh(),Ze=t,be=a=Sa(t.current,null),Ae=n,Ve=0,gi=null,hs=!1,Br=Za(t,n),Gh=!1,Fr=_i=Xc=$s=ds=rn=0,ai=vl=null,kh=!1,Ca=Fo(t,n),ic(),a}function Eg(t,n){de=null,yt.H=Rc,n===Cr||n===pc?(n=D0(),Ve=3):n===Vf?(n=D0(),Ve=4):Ve=n===mh?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,gi=n,be===null&&(rn=1,Cc(t,Ci(n,t.current)))}function bg(){var t=Rn.current;return t===null?!0:(Ae&4194048)===Ae?In===null:(Ae&62914560)===Ae||(Ae&536870912)!==0?t===In:!1}function Tg(){var t=yt.H;return yt.H=Rc,t===null?Rc:t}function Ag(){var t=yt.A;return yt.A=yM,t}function Kc(){rn=4,hs||(Ae&4194048)!==Ae&&Rn.current!==null||(Br=!0),(ds&134217727)===0&&($s&134217727)===0||Ze===null||ms(Ze,Ae,_i,!1)}function Yh(t,n,a){var r=Pe;Pe|=2;var c=Tg(),f=Ag();(Ze!==t||Ae!==n)&&(Yc=null,Xr(t,n)),n=!1;var g=rn;t:do try{if(Ve!==0&&be!==null){var b=be,B=gi;switch(Ve){case 8:qh(),g=6;break t;case 3:case 2:case 9:case 6:Rn.current===null&&(n=!0);var Z=Ve;if(Ve=0,gi=null,Wr(t,b,B,Z),a&&Br){g=0;break t}break;default:Z=Ve,Ve=0,gi=null,Wr(t,b,B,Z)}}EM(),g=rn;break}catch(st){Eg(t,st)}while(!0);return n&&t.shellSuspendCounter++,Ea=Vs=null,Pe=r,yt.H=c,yt.A=f,be===null&&(Ze=null,Ae=0,ic()),g}function EM(){for(;be!==null;)wg(be)}function bM(t,n){var a=Pe;Pe|=2;var r=Tg(),c=Ag();Ze!==t||Ae!==n?(Yc=null,qc=G()+500,Xr(t,n)):Br=Za(t,n);t:do try{if(Ve!==0&&be!==null){n=be;var f=gi;e:switch(Ve){case 1:Ve=0,gi=null,Wr(t,n,f,1);break;case 2:case 9:if(R0(f)){Ve=0,gi=null,Rg(n);break}n=function(){Ve!==2&&Ve!==9||Ze!==t||(Ve=7),ca(t)},f.then(n,n);break t;case 3:Ve=7;break t;case 4:Ve=5;break t;case 7:R0(f)?(Ve=0,gi=null,Rg(n)):(Ve=0,gi=null,Wr(t,n,f,7));break;case 5:var g=null;switch(be.tag){case 26:g=be.memoizedState;case 5:case 27:var b=be;if(g?x_(g):b.stateNode.complete){Ve=0,gi=null;var B=b.sibling;if(B!==null)be=B;else{var Z=b.return;Z!==null?(be=Z,Qc(Z)):be=null}break e}}Ve=0,gi=null,Wr(t,n,f,5);break;case 6:Ve=0,gi=null,Wr(t,n,f,6);break;case 8:qh(),rn=6;break t;default:throw Error(s(462))}}TM();break}catch(st){Eg(t,st)}while(!0);return Ea=Vs=null,yt.H=r,yt.A=c,Pe=a,be!==null?0:(Ze=null,Ae=0,ic(),rn)}function TM(){for(;be!==null&&!he();)wg(be)}function wg(t){var n=kv(t.alternate,t,Ca);t.memoizedProps=t.pendingProps,n===null?Qc(t):be=n}function Rg(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=Pv(a,n,n.pendingProps,n.type,void 0,Ae);break;case 11:n=Pv(a,n,n.pendingProps,n.type.render,n.ref,Ae);break;case 5:th(n);var r=n;r===Sn&&(ye?(cc(r),r.tag===5&&r.stateNode!=null&&(Ke=r.stateNode)):(cc(r),ye=!0));default:Wv(a,n),n=be=g0(n,Ca),n=kv(a,n,Ca)}t.memoizedProps=t.pendingProps,n===null?Qc(t):be=n}function Wr(t,n,a,r){Ea=Vs=null,th(n),Dr=null,el=0;var c=n.return;try{if(hM(t,c,n,a,Ae)){rn=1,Cc(t,Ci(a,t.current)),be=null;return}}catch(f){if(c!==null)throw be=c,f;rn=1,Cc(t,Ci(a,t.current)),be=null;return}n.flags&32768?(ye||r===1?t=!0:Br||(Ae&536870912)!==0?t=!1:(hs=t=!0,(r===2||r===9||r===3||r===6)&&(r=Rn.current,r!==null&&r.tag===13&&(r.flags|=16384))),Cg(n,t)):Qc(n)}function Qc(t){var n=t;do{if((n.flags&32768)!==0){Cg(n,hs);return}t=n.return;var a=vM(n.alternate,n,Ca);if(a!==null){be=a;return}if(n=n.sibling,n!==null){be=n;return}be=n=t}while(n!==null);rn===0&&(rn=5)}function Cg(t,n){do{var a=gM(t.alternate,t);if(a!==null){a.flags&=32767,be=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){be=t;return}be=t=a}while(t!==null);rn=6,be=null}function Dg(t,n,a,r,c,f,g,b,B,Z,st,mt){t.cancelPendingCommit=null;do Jc();while(nn!==0);if((Pe&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===Ze&&(be=Ze=null,Ae=0),tr=n,Gi=t,la=a,Wh=c,xg=r,AM(t,n,a,g,b,B,mt)}}function AM(t,n,a,r,c,f,g){var b=n.lanes|n.childLanes;if(Xh=b,b|=Rf,J(t,a,b,r,c,f),Vr=null,(a&335544064)===a?(Gr=tM(t),r=10262):(Gr=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,LM(Pt,function(){return Qh(),null})):(t.callbackNode=null,t.callbackPriority=0),Ic=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=yt.T,yt.T=null,c=bt.p,bt.p=2,f=Pe,Pe|=4;try{_M(t,n,a)}finally{Pe=f,bt.p=c,yt.T=r}}nn=1,Ic?Hr=JM(g,t.containerInfo,Gr,jh,Zh,RM,Kh,Qh,wM):(jh(),Zh(),Kh())}function wM(t){if(nn!==0){var n=Gi.onRecoverableError;n(t,{componentStack:null})}}function RM(){nn===3&&(nn=0,hg(tr,Gi),nn=4)}function jh(){if(nn===1){nn=0;var t=Gi,n=tr,a=la,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=yt.T,yt.T=null;var c=bt.p;bt.p=2;var f=Pe;Pe|=4;try{dl=Hc=!1,ug(n,t,a),a=cd;var g=o0(t.containerInfo),b=a.focusedElem,B=a.selectionRange;if(g!==b&&b&&b.ownerDocument&&r0(b.ownerDocument.documentElement,b)){if(B!==null&&Ef(b)){var Z=B.start,st=B.end;if(st===void 0&&(st=Z),"selectionStart"in b)b.selectionStart=Z,b.selectionEnd=Math.min(st,b.value.length);else{var mt=b.ownerDocument||document,W=mt&&mt.defaultView||window;if(W.getSelection){var et=W.getSelection(),Dt=b.textContent.length,Xt=Math.min(B.start,Dt),pe=B.end===void 0?Xt:Math.min(B.end,Dt);!et.extend&&Xt>pe&&(g=pe,pe=Xt,Xt=g);var j=s0(b,Xt),V=s0(b,pe);if(j&&V&&(et.rangeCount!==1||et.anchorNode!==j.node||et.anchorOffset!==j.offset||et.focusNode!==V.node||et.focusOffset!==V.offset)){var tt=mt.createRange();tt.setStart(j.node,j.offset),et.removeAllRanges(),Xt>pe?(et.addRange(tt),et.extend(V.node,V.offset)):(tt.setEnd(V.node,V.offset),et.addRange(tt))}}}}for(mt=[],et=b;et=et.parentNode;)et.nodeType===1&&mt.push({element:et,left:et.scrollLeft,top:et.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<mt.length;b++){var pt=mt[b];pt.element.scrollLeft=pt.left,pt.element.scrollTop=pt.top}}$r=!!ld,cd=ld=null}finally{Pe=f,bt.p=c,yt.T=r}}t.current=n,nn=2}}function Zh(){if(nn===2){nn=0;var t=Gi,n=tr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=yt.T,yt.T=null;var r=bt.p;bt.p=2;var c=Pe;Pe|=4;try{ag(t,n.alternate,n)}finally{Pe=c,bt.p=r,yt.T=a}}nn=3}}function Kh(){if(nn===4||nn===3){nn=0;var t=Hr;Hr=null,Xe();var n=Gi,a=tr,r=la,c=xg,f=(r&335544064)===r?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?nn=5:(nn=0,tr=Gi=null,Ug(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(ps=null),It(r),a=a.stateNode,$e&&typeof $e.onCommitFiberRoot=="function")try{$e.onCommitFiberRoot(Re,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=yt.T,f=bt.p,bt.p=2,yt.T=null;try{for(var g=n.onRecoverableError,b=0;b<c.length;b++){var B=c[b];g(B.value,{componentStack:B.stack})}}finally{yt.T=a,bt.p=f}}if(c=Vr,g=Gr,Gr=null,c!==null&&(Vr=null,g===null&&(g=[]),t!==null))for(B=0;B<c.length;B++)a=(0,c[B])(g),a!==void 0&&t.finished.finally(a);(la&3)!==0&&Jc(),ca(n),f=n.pendingLanes,(r&261930)!==0&&(f&42)!==0?n===jc?gl++:(gl=0,jc=n):(gl=0,jc=null),_l(0)}}function Ug(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Jo(n)))}function Jc(){return Hr!==null&&(Hr.skipTransition(),Hr=null),jh(),Zh(),Kh(),Qh()}function Qh(){if(nn!==5)return!1;var t=Gi,n=Xh;Xh=0;var a=It(la),r=yt.T,c=bt.p;try{bt.p=32>a?32:a,yt.T=null,a=Wh,Wh=null;var f=Gi,g=la;if(nn=0,tr=Gi=null,la=0,(Pe&6)!==0)throw Error(s(331));var b=Pe;if(Pe|=4,vg(f.current),dg(f,f.current,g,a),Pe=b,_l(0,!1),$e&&typeof $e.onPostCommitFiberRoot=="function")try{$e.onPostCommitFiberRoot(Re,f)}catch{}return!0}finally{bt.p=c,yt.T=r,Ug(t,n)}}function Lg(t,n,a){n=Ci(a,n),n=ph(t.stateNode,n,2),t=rs(t,n,2),t!==null&&(D(t,2),ca(t))}function Ge(t,n,a){if(t.tag===3)Lg(t,t,a);else for(;n!==null;){if(n.tag===3){Lg(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(ps===null||!ps.has(r))){t=Ci(a,t),a=Rv(2),r=rs(n,a,2),r!==null&&(Cv(a,r,n,t),D(r,2),ca(r));break}}n=n.return}}function Jh(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new SM;var c=new Set;r.set(n,c)}else c=r.get(n),c===void 0&&(c=new Set,r.set(n,c));c.has(a)||(Gh=!0,c.add(a),t=CM.bind(null,t,n,a),n.then(t,t))}function CM(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Ze===t&&(Ae&a)===a&&((rn===4||rn===3&&(Ae&62914560)===Ae&&300>G()-Wc)&&(Pe&2)===0?Xr(t,0):Xc|=a,Fr===Ae&&(Fr=0)),ca(t)}function Ng(t,n){n===0&&(n=Wl()),t=Bs(t,n),t!==null&&(D(t,n),ca(t))}function DM(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),Ng(t,a)}function UM(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,c=t.memoizedState;c!==null&&(a=c.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),Ng(t,a)}function LM(t,n){return Gt(t,n)}var qr=null,Yr=null,$h=!1,$c=!1,td=!1,vs=0;function ca(t){t!==Yr&&t.next===null&&(Yr===null?qr=Yr=t:Yr=Yr.next=t),$c=!0,$h||($h=!0,OM())}function _l(t,n){if(!td&&$c){td=!0;do for(var a=!1,r=qr;r!==null;){if(t!==0){var c=r.pendingLanes;if(c===0)var f=0;else{var g=r.suspendedLanes,b=r.pingedLanes;f=(1<<31-On(42|t)+1)-1,f&=c&~(g&~b),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,Ig(r,f))}else f=Ae,f=va(r,r===Ze?f:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(f&3)===0||Za(r,f)||(a=!0,Ig(r,f));r=r.next}while(a);td=!1}}function NM(){Og()}function Og(){$c=$h=!1;var t=0;vs!==0&&WM()&&(t=vs);for(var n=G(),a=null,r=qr;r!==null;){var c=r.next,f=zg(r,n);f===0?(r.next=null,a===null?qr=c:a.next=c,c===null&&(Yr=a)):(a=r,(t!==0||(f&3)!==0)&&($c=!0)),r=c}nn!==0&&nn!==5||_l(t),vs!==0&&(vs=0)}function zg(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,c=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var g=31-On(f),b=1<<g,B=c[g];B===-1?((b&a)===0||(b&r)!==0)&&(c[g]=sf(b,n)):B<=n&&(t.expiredLanes|=b),f&=~b}if(n=Ze,a=Ae,a=va(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(Ve===2||Ve===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&Me(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Za(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&Me(r),It(a)){case 2:case 8:a=St;break;case 32:a=Pt;break;case 268435456:a=ue;break;default:a=Pt}return r=Pg.bind(null,t),a=Gt(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&Me(r),t.callbackPriority=2,t.callbackNode=null,2}function Pg(t,n){if(nn!==0&&nn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Jc()&&t.callbackNode!==a)return null;var r=Ae;return r=va(t,t===Ze?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(Sg(t,r,n),zg(t,G()),t.callbackNode!=null&&t.callbackNode===a?Pg.bind(null,t):null)}function Ig(t,n){if(Jc())return null;Sg(t,n,!0)}function OM(){YM(function(){(Pe&6)!==0?Gt(ft,NM):Og()})}function ed(){if(vs===0){var t=Xs;t===0&&(t=Os,Os<<=1,(Os&261888)===0&&(Os=256)),vs=t}return vs}function Bg(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Zl(t)}function zM(t,n,a,r,c){if(n==="submit"&&a&&a.stateNode===c){var f=Bg((c[Ft]||null).action),g=r.submitter;g&&(n=(n=g[Ft]||null)?Bg(n.formAction):g.getAttribute("formAction"),n!==null&&(f=n,g=null));var b=new $l("action","action",null,r,c);t.push({event:b,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(vs!==0){var B=new FormData(c,g);ch(a,{pending:!0,data:B,method:c.method,action:f},null,B)}}else typeof f=="function"&&(b.preventDefault(),B=new FormData(c,g),ch(a,{pending:!0,data:B,method:c.method,action:f},f,B))},currentTarget:c}]})}}for(var nd=0;nd<wf.length;nd++){var id=wf[nd],PM=id.toLowerCase(),IM=id[0].toUpperCase()+id.slice(1);Bi(PM,"on"+IM)}Bi(u0,"onAnimationEnd"),Bi(f0,"onAnimationIteration"),Bi(h0,"onAnimationStart"),Bi("dblclick","onDoubleClick"),Bi("focusin","onFocus"),Bi("focusout","onBlur"),Bi(qS,"onTransitionRun"),Bi(YS,"onTransitionStart"),Bi(jS,"onTransitionCancel"),Bi(d0,"onTransitionEnd"),Wn("onMouseEnter",["mouseout","mouseover"]),Wn("onMouseLeave",["mouseout","mouseover"]),Wn("onPointerEnter",["pointerout","pointerover"]),Wn("onPointerLeave",["pointerout","pointerover"]),Pn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Pn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Pn("onBeforeInput",["compositionend","keypress","textInput","paste"]),Pn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Pn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Pn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var xl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),BM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(xl));function Fg(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],c=r.event;r=r.listeners;t:{var f=void 0;if(n)for(var g=r.length-1;0<=g;g--){var b=r[g],B=b.instance,Z=b.currentTarget;if(b=b.listener,B!==f&&c.isPropagationStopped())break t;f=b,c.currentTarget=Z;try{f(c)}catch(st){nc(st)}c.currentTarget=null,f=B}else for(g=0;g<r.length;g++){if(b=r[g],B=b.instance,Z=b.currentTarget,b=b.listener,B!==f&&c.isPropagationStopped())break t;f=b,c.currentTarget=Z;try{f(c)}catch(st){nc(st)}c.currentTarget=null,f=B}}}}function Te(t,n){var a=n[He];a===void 0&&(a=n[He]=new Set);var r=t+"__bubble";a.has(r)||(Hg(n,t,2,!1),a.add(r))}function ad(t,n,a){var r=0;n&&(r|=4),Hg(a,t,r,n)}var tu="_reactListening"+Math.random().toString(36).slice(2);function sd(t){if(!t[tu]){t[tu]=!0,Ka.forEach(function(a){a!=="selectionchange"&&(BM.has(a)||ad(a,!1,t),ad(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[tu]||(n[tu]=!0,ad("selectionchange",!1,n))}}function Hg(t,n,a,r){switch(C_(n)){case 2:var c=D1;break;case 8:c=U1;break;default:c=Td}a=c.bind(null,n,a,t),c=void 0,!df||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),r?c!==void 0?t.addEventListener(n,a,{capture:!0,passive:c}):t.addEventListener(n,a,!0):c!==void 0?t.addEventListener(n,a,{passive:c}):t.addEventListener(n,a,!1)}function rd(t,n,a,r,c){var f=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var g=r.tag;if(g===3||g===4){var b=r.stateNode.containerInfo;if(b===c)break;if(g===4)for(g=r.return;g!==null;){var B=g.tag;if((B===3||B===4)&&g.stateNode.containerInfo===c)return;g=g.return}for(;b!==null;){if(g=dn(b),g===null)return;if(B=g.tag,B===5||B===6||B===26||B===27){r=f=g;continue t}b=b.parentNode}}r=r.return}Hm(function(){var Z=f,st=ff(a),mt=[];t:{var W=p0.get(t);if(W!==void 0){var et=$l,Dt=t;switch(t){case"keypress":if(Ql(a)===0)break t;case"keydown":case"keyup":et=MS;break;case"focusin":Dt="focus",et=gf;break;case"focusout":Dt="blur",et=gf;break;case"beforeblur":case"afterblur":et=gf;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":et=km;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":et=uS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":et=wS;break;case u0:case f0:case h0:et=dS;break;case d0:et=CS;break;case"scroll":case"scrollend":et=lS;break;case"wheel":et=US;break;case"copy":case"cut":case"paste":et=mS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":et=Wm;break;case"submit":et=TS;break;case"toggle":case"beforetoggle":et=NS}var Xt=(n&4)!==0,pe=!Xt&&(t==="scroll"||t==="scrollend"),j=Xt?W!==null?W+"Capture":null:W;Xt=[];for(var V=Z,tt;V!==null;){var pt=V;if(tt=pt.stateNode,pt=pt.tag,pt!==5&&pt!==26&&pt!==27||tt===null||j===null||(pt=Vo(V,j),pt!=null&&Xt.push(yl(V,pt,tt))),pe)break;V=V.return}0<Xt.length&&(W=new et(W,Dt,null,a,st),mt.push({event:W,listeners:Xt}))}}if((n&7)===0){t:{if(et=t==="mouseover"||t==="pointerover",W=t==="mouseout"||t==="pointerout",et&&a!==uf&&(Dt=a.relatedTarget||a.fromElement)&&(dn(Dt)||Dt[xe]))break t;(W||et)&&(Dt=st.window===st?st:(et=st.ownerDocument)?et.defaultView||et.parentWindow:window,W?(et=a.relatedTarget||a.toElement,W=Z,et=et?dn(et):null,et!==null&&(pe=u(et),Xt=et.tag,et!==pe||Xt!==5&&Xt!==27&&Xt!==6)&&(et=null)):(W=null,et=Z),W!==et&&(Xt=km,pt="onMouseLeave",j="onMouseEnter",V="mouse",(t==="pointerout"||t==="pointerover")&&(Xt=Wm,pt="onPointerLeave",j="onPointerEnter",V="pointer"),pe=W==null?Dt:pn(W),tt=et==null?Dt:pn(et),Dt=new Xt(pt,V+"leave",W,a,st),Dt.target=pe,Dt.relatedTarget=tt,pt=null,dn(st)===Z&&(Xt=new Xt(j,V+"enter",et,a,st),Xt.target=tt,Xt.relatedTarget=pe,pt=Xt),pe=pt,Xt=W&&et?P(W,et,FM):null,W!==null&&Vg(mt,Dt,W,Xt,!1),et!==null&&pe!==null&&Vg(mt,pe,et,Xt,!0)))}t:{if(W=Z?pn(Z):window,et=W.nodeName&&W.nodeName.toLowerCase(),et==="select"||et==="input"&&W.type==="file")var Vt=$m;else if(Qm(W))if(t0)Vt=kS;else{Vt=VS;var we=HS}else et=W.nodeName,!et||et.toLowerCase()!=="input"||W.type!=="checkbox"&&W.type!=="radio"?Z&&cf(Z.elementType)&&(Vt=$m):Vt=GS;if(Vt&&(Vt=Vt(t,Z))){Jm(mt,Vt,a,st);break t}we&&we(t,W,Z)}switch(we=Z?pn(Z):window,t){case"focusin":(Qm(we)||we.contentEditable==="true")&&(Sr=we,bf=Z,Zo=null);break;case"focusout":Zo=bf=Sr=null;break;case"mousedown":Tf=!0;break;case"contextmenu":case"mouseup":case"dragend":Tf=!1,l0(mt,a,st);break;case"selectionchange":if(WS)break;case"keydown":case"keyup":l0(mt,a,st)}var Jt;if(xf)t:{switch(t){case"compositionstart":var se="onCompositionStart";break t;case"compositionend":se="onCompositionEnd";break t;case"compositionupdate":se="onCompositionUpdate";break t}se=void 0}else yr?Zm(t,a)&&(se="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(se="onCompositionStart");se&&(qm&&a.locale!=="ko"&&(yr||se!=="onCompositionStart"?se==="onCompositionEnd"&&yr&&(Jt=Vm()):(Qa=st,pf="value"in Qa?Qa.value:Qa.textContent,yr=!0)),we=eu(Z,se),0<we.length&&(se=new Xm(se,t,null,a,st),mt.push({event:se,listeners:we}),Jt?se.data=Jt:(Jt=Km(a),Jt!==null&&(se.data=Jt)))),(Jt=zS?PS(t,a):IS(t,a))&&(se=eu(Z,"onBeforeInput"),0<se.length&&(we=new Xm("onBeforeInput","beforeinput",null,a,st),mt.push({event:we,listeners:se}),we.data=Jt)),zM(mt,t,Z,a,st)}Fg(mt,n)})}function yl(t,n,a){return{instance:t,listener:n,currentTarget:a}}function eu(t,n){for(var a=n+"Capture",r=[];t!==null;){var c=t,f=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||f===null||(c=Vo(t,a),c!=null&&r.unshift(yl(t,c,f)),c=Vo(t,n),c!=null&&r.push(yl(t,c,f))),t.tag===3)return r;t=t.return}return[]}function FM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Vg(t,n,a,r,c){for(var f=n._reactName,g=[];a!==null&&a!==r;){var b=a,B=b.alternate,Z=b.stateNode;if(b=b.tag,B!==null&&B===r)break;b!==5&&b!==26&&b!==27||Z===null||(B=Z,c?(Z=Vo(a,f),Z!=null&&g.unshift(yl(a,Z,B))):c||(Z=Vo(a,f),Z!=null&&g.push(yl(a,Z,B)))),a=a.return}g.length!==0&&t.push({event:n,listeners:g})}var HM=/\r\n?/g,VM=/\u0000|\uFFFD/g;function Gg(t){return(typeof t=="string"?t:""+t).replace(HM,`
`).replace(VM,"")}function kg(t,n){return n=Gg(n),Gg(t)===n}function ke(t,n,a,r,c,f){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||gr(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&gr(t,""+r);else return;break;case"className":jl(t,"class",r);break;case"tabIndex":jl(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":jl(t,a,r);break;case"style":Bm(t,r,f);return;case"data":if(n!=="object"){jl(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Zl(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&ke(t,n,"name",c.name,c,null),ke(t,n,"formEncType",c.formEncType,c,null),ke(t,n,"formMethod",c.formMethod,c,null),ke(t,n,"formTarget",c.formTarget,c,null)):(ke(t,n,"encType",c.encType,c,null),ke(t,n,"method",c.method,c,null),ke(t,n,"target",c.target,c,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Zl(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=$i);return;case"onScroll":r!=null&&Te("scroll",t);return;case"onScrollEnd":r!=null&&Te("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));f?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=Zl(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":Te("beforetoggle",t),Te("toggle",t),Yl(t,"popover",r);break;case"xlinkActuate":ga(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":ga(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":ga(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":ga(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":ga(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":ga(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":ga(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":ga(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":ga(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":Yl(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=rS.get(a)||a,Yl(t,a,r);else return}ze=!0}function od(t,n,a,r,c,f){switch(a){case"style":Bm(t,r,f);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));f?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")gr(t,r);else if(typeof r=="number"||typeof r=="bigint")gr(t,""+r);else return;break;case"onScroll":r!=null&&Te("scroll",t);return;case"onScrollEnd":r!=null&&Te("scrollend",t);return;case"onClick":r!=null&&(t.onclick=$i);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Xn.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),f=a.slice(2,c?a.length-7:void 0),n=t[Ft]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(f,n,c),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(f,r,c);break t}ze=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):Yl(t,a,r)}return}ze=!0}function Un(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Te("error",t),Te("load",t);var r=!1,c=!1,f;for(f in a)if(a.hasOwnProperty(f)){var g=a[f];if(g!=null)switch(f){case"src":r=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:ke(t,n,f,g,a,null)}}c&&ke(t,n,"srcSet",a.srcSet,a,null),r&&ke(t,n,"src",a.src,a,null);return;case"input":Te("invalid",t);var b=f=g=c=null,B=null,Z=null;for(r in a)if(a.hasOwnProperty(r)){var st=a[r];if(st!=null)switch(r){case"name":c=st;break;case"type":g=st;break;case"checked":B=st;break;case"defaultChecked":Z=st;break;case"value":f=st;break;case"defaultValue":b=st;break;case"children":case"dangerouslySetInnerHTML":if(st!=null)throw Error(s(137,n));break;default:ke(t,n,r,st,a,null)}}Om(t,f,b,B,Z,g,c,!1);return;case"select":Te("invalid",t),r=g=f=null;for(c in a)if(a.hasOwnProperty(c)&&(b=a[c],b!=null))switch(c){case"value":f=b;break;case"defaultValue":g=b;break;case"multiple":r=b;default:ke(t,n,c,b,a,null)}n=f,a=g,t.multiple=!!r,n!=null?vr(t,!!r,n,!1):a!=null&&vr(t,!!r,a,!0);return;case"textarea":Te("invalid",t),f=c=r=null;for(g in a)if(a.hasOwnProperty(g)&&(b=a[g],b!=null))switch(g){case"value":r=b;break;case"defaultValue":c=b;break;case"children":f=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(s(91));break;default:ke(t,n,g,b,a,null)}Pm(t,r,c,f);return;case"option":for(B in a)if(a.hasOwnProperty(B)&&(r=a[B],r!=null))switch(B){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:ke(t,n,B,r,a,null)}return;case"dialog":Te("beforetoggle",t),Te("toggle",t),Te("cancel",t),Te("close",t);break;case"iframe":case"object":Te("load",t);break;case"video":case"audio":for(r=0;r<xl.length;r++)Te(xl[r],t);break;case"image":Te("error",t),Te("load",t);break;case"details":Te("toggle",t);break;case"embed":case"source":case"link":Te("error",t),Te("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Z in a)if(a.hasOwnProperty(Z)&&(r=a[Z],r!=null))switch(Z){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:ke(t,n,Z,r,a,null)}return;default:if(cf(n)){for(st in a)a.hasOwnProperty(st)&&(r=a[st],r!==void 0&&od(t,n,st,r,a,void 0));return}}for(b in a)a.hasOwnProperty(b)&&(r=a[b],r!=null&&ke(t,n,b,r,a,null))}var GM={};function kM(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,f=null,g=null,b=null,B=null,Z=null,st=null;for(et in a){var mt=a[et];if(a.hasOwnProperty(et)&&mt!=null)switch(et){case"checked":break;case"value":break;case"defaultValue":B=mt;default:r.hasOwnProperty(et)||ke(t,n,et,null,r,mt)}}for(var W in r){var et=r[W];if(mt=a[W],r.hasOwnProperty(W)&&(et!=null||mt!=null))switch(W){case"type":et!==mt&&(ze=!0),f=et;break;case"name":et!==mt&&(ze=!0),c=et;break;case"checked":et!==mt&&(ze=!0),Z=et;break;case"defaultChecked":et!==mt&&(ze=!0),st=et;break;case"value":et!==mt&&(ze=!0),g=et;break;case"defaultValue":et!==mt&&(ze=!0),b=et;break;case"children":case"dangerouslySetInnerHTML":if(et!=null)throw Error(s(137,n));break;default:et!==mt&&ke(t,n,W,et,r,mt)}}of(t,g,b,B,Z,st,f,c);return;case"select":et=g=b=W=null;for(f in a)if(B=a[f],a.hasOwnProperty(f)&&B!=null)switch(f){case"value":break;case"multiple":et=B;default:r.hasOwnProperty(f)||ke(t,n,f,null,r,B)}for(c in r)if(f=r[c],B=a[c],r.hasOwnProperty(c)&&(f!=null||B!=null))switch(c){case"value":f!==B&&(ze=!0),W=f;break;case"defaultValue":f!==B&&(ze=!0),b=f;break;case"multiple":f!==B&&(ze=!0),g=f;default:f!==B&&ke(t,n,c,f,r,B)}n=b,a=g,r=et,W!=null?vr(t,!!a,W,!1):!!r!=!!a&&(n!=null?vr(t,!!a,n,!0):vr(t,!!a,a?[]:"",!1));return;case"textarea":et=W=null;for(b in a)if(c=a[b],a.hasOwnProperty(b)&&c!=null&&!r.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:ke(t,n,b,null,r,c)}for(g in r)if(c=r[g],f=a[g],r.hasOwnProperty(g)&&(c!=null||f!=null))switch(g){case"value":c!==f&&(ze=!0),W=c;break;case"defaultValue":c!==f&&(ze=!0),et=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(s(91));break;default:c!==f&&ke(t,n,g,c,r,f)}zm(t,W,et);return;case"option":for(var Dt in a)if(W=a[Dt],a.hasOwnProperty(Dt)&&W!=null&&!r.hasOwnProperty(Dt))switch(Dt){case"selected":t.selected=!1;break;default:ke(t,n,Dt,null,r,W)}for(B in r)if(W=r[B],et=a[B],r.hasOwnProperty(B)&&W!==et&&(W!=null||et!=null))switch(B){case"selected":W!==et&&(ze=!0),t.selected=W&&typeof W!="function"&&typeof W!="symbol";break;default:ke(t,n,B,W,r,et)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Xt in a)W=a[Xt],a.hasOwnProperty(Xt)&&W!=null&&!r.hasOwnProperty(Xt)&&ke(t,n,Xt,null,r,W);for(Z in r)if(W=r[Z],et=a[Z],r.hasOwnProperty(Z)&&W!==et&&(W!=null||et!=null))switch(Z){case"children":case"dangerouslySetInnerHTML":if(W!=null)throw Error(s(137,n));break;default:ke(t,n,Z,W,r,et)}return;default:if(cf(n)){for(var pe in a)W=a[pe],a.hasOwnProperty(pe)&&W!==void 0&&!r.hasOwnProperty(pe)&&od(t,n,pe,void 0,r,W);for(st in r)W=r[st],et=a[st],!r.hasOwnProperty(st)||W===et||W===void 0&&et===void 0||od(t,n,st,W,r,et);return}}for(var j in a)W=a[j],a.hasOwnProperty(j)&&W!=null&&!r.hasOwnProperty(j)&&ke(t,n,j,null,r,W);for(mt in r)W=r[mt],et=a[mt],!r.hasOwnProperty(mt)||W===et||W==null&&et==null||ke(t,n,mt,W,r,et)}function Xg(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function XM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var c=a[r],f=c.transferSize,g=c.initiatorType,b=c.duration;if(f&&b&&Xg(g)){for(g=0,b=c.responseEnd,r+=1;r<a.length;r++){var B=a[r],Z=B.startTime;if(Z>b)break;var st=B.transferSize,mt=B.initiatorType;st&&Xg(mt)&&(B=B.responseEnd,g+=st*(B<b?1:(b-Z)/(B-Z)))}if(--r,n+=8*(f+g)/(c.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var ld=null,cd=null;function Sl(t){return t.nodeType===9?t:t.ownerDocument}function Wg(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function qg(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Yg(t,n,a,r){return a=Sl(a).createElement(t),a[Kt]=r,a[Ft]=n,Un(a,t,n),fe(a),a}function ud(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var fd=null;function WM(){var t=window.event;return t&&t.type==="popstate"?t===fd?!1:(fd=t,!0):(fd=null,!1)}var hd=typeof setTimeout=="function"?setTimeout:void 0,qM=typeof clearTimeout=="function"?clearTimeout:void 0,jg=typeof Promise=="function"?Promise:void 0,Zg=typeof requestAnimationFrame=="function"?requestAnimationFrame:hd,YM=typeof queueMicrotask=="function"?queueMicrotask:typeof jg<"u"?function(t){return jg.resolve(null).then(t).catch(jM)}:hd;function jM(t){setTimeout(function(){throw t})}function gs(t){return t==="head"}function Kg(t,n){var a=n,r=0;do{var c=a.nextSibling;if(t.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(c),to(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")yd(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,yd(a);for(var f=a.firstChild;f;){var g=f.nextSibling,b=f.nodeName;f[Wt]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=g}}else a==="body"&&yd(t.ownerDocument.body);a=c}while(a);to(n)}function Qg(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function Jg(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var c=r=0;c<n.length;c++){var f=n[c];0<f.width&&0<f.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function $g(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function ZM(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function dd(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return ZM(n,a,t)}function KM(t){return t.documentElement.clientHeight}function QM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function JM(t,n,a,r,c,f,g,b,B){var Z=n.nodeType===9?n:n.ownerDocument;try{var st=Z.startViewTransition({update:function(){var W=Z.defaultView,et=W.navigation&&W.navigation.transition,Dt=Z.fonts.status;r();var Xt=[];if(Dt==="loaded"&&(KM(Z),Z.fonts.status==="loading"&&Xt.push(Z.fonts.ready)),Dt=Xt.length,t!==null)for(var pe=t.suspenseyImages,j=0,V=0;V<pe.length;V++){var tt=pe[V];if(!tt.complete){var pt=tt.getBoundingClientRect();if(0<pt.bottom&&0<pt.right&&pt.top<W.innerHeight&&pt.left<W.innerWidth){if(j+=y_(tt),j>au){Xt.length=Dt;break}tt=new Promise(QM.bind(tt)),Xt.push(tt)}}}if(0<Xt.length)return W=Promise.race([Promise.all(Xt),new Promise(function(Vt){return setTimeout(Vt,500)})]).then(c,c),(et?Promise.allSettled([et.finished,W]):W).then(f,f);if(c(),et)return et.finished.then(f,f);f()},types:a});Z.__reactViewTransition=st;var mt=[];return st.ready.then(function(){for(var W=Z.documentElement.getAnimations({subtree:!0}),et=0;et<W.length;et++){var Dt=W[et],Xt=Dt.effect,pe=Xt.pseudoElement;if(pe!=null&&pe.startsWith("::view-transition")){mt.push(Dt),Dt=Xt.getKeyframes();for(var j=pe=void 0,V=!0,tt=0;tt<Dt.length;tt++){var pt=Dt[tt],Vt=pt.width;if(pe===void 0)pe=Vt;else if(pe!==Vt){V=!1;break}if(Vt=pt.height,j===void 0)j=Vt;else if(j!==Vt){V=!1;break}delete pt.width,delete pt.height,pt.transform==="none"&&delete pt.transform}V&&pe!==void 0&&j!==void 0&&(Xt.setKeyframes(Dt),V=getComputedStyle(Xt.target,Xt.pseudoElement),V.width!==pe||V.height!==j)&&(V=Dt[0],V.width=pe,V.height=j,V=Dt[Dt.length-1],V.width=pe,V.height=j,Xt.setKeyframes(Dt))}}g()},function(W){Z.__reactViewTransition===st&&(Z.__reactViewTransition=null);try{if(typeof W=="object"&&W!==null)switch(W.name){case"InvalidStateError":(W.message==="View transition was skipped because document visibility state is hidden."||W.message==="Skipping view transition because document visibility state has become hidden."||W.message==="Skipping view transition because viewport size changed."||W.message==="Transition was aborted because of invalid state")&&(W=null)}W!==null&&B(W)}finally{r(),c(),g()}}),st.finished.finally(function(){for(var W=0;W<mt.length;W++)mt[W].cancel();Z.__reactViewTransition===st&&(Z.__reactViewTransition=null),b()}),st}catch{return r(),c(),g(),null}}function er(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}er.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:z({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},er.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],c=0;c<a.length;c++){var f=a[c].effect;f!==null&&f.target===t&&f.pseudoElement===n&&r.push(a[c])}return r},er.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function t_(t){return{name:t,group:new er("group",t),imagePair:new er("image-pair",t),old:new er("old",t),new:new er("new",t)}}function yi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}yi.prototype.addEventListener=function(t,n,a){var r=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(n_(f,t,n,a)===-1){var g=this,b=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(b=function(B){g.removeEventListener(t,n,a),typeof n=="function"?n.call(this,B):n.handleEvent(B)}),r!==null&&(c=g.removeEventListener.bind(g,t,n,a),r.addEventListener("abort",c,{once:!0}),c=r.removeEventListener.bind(r,"abort",c)),r=jr(a),f.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:b,cleanup:c}),v(this._fragmentFiber.child,!1,$M,t,b,r)}this._eventListeners=f}};function $M(t,n,a,r){return M(t).addEventListener(n,a,r),!1}yi.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=n_(r,t,n,a),n!==-1)){var c=r[n];a=c.attachedListener;var f=c.cleanup;c=jr(c.optionsOrUseCapture),v(this._fragmentFiber.child,!1,t1,t,a,c),r.splice(n,1),f!==null&&f()}};function t1(t,n,a,r){return M(t).removeEventListener(n,a,r),!1}function jr(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function e_(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function n_(t,n,a,r){if(t.length===0)return-1;r=e_(r);for(var c=0;c<t.length;c++){var f=t[c];if(f.type===n&&f.listener===a&&e_(f.optionsOrUseCapture)===r)return c}return-1}yi.prototype.dispatchEvent=function(t){var n=y(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var f=a[c];r.addEventListener(f.type,f.attachedListener,jr(f.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(c=0;c<a.length;c++)f=a[c],r.removeEventListener(f.type,f.attachedListener,jr(f.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},yi.prototype.focus=function(t){v(this._fragmentFiber.child,!0,i_,t,void 0,void 0)};function i_(t,n){return t.tag===6?!1:(t=M(t),h1(t,n))}yi.prototype.focusLast=function(t){var n=[];v(this._fragmentFiber.child,!0,pd,n,void 0,void 0);for(var a=n.length-1;0<=a&&!i_(n[a],t);a--);};function pd(t,n){return n.push(t),!1}yi.prototype.blur=function(){var t=y(this._fragmentFiber);t!==null&&(t=M(t),t=Sl(t).activeElement,t!==null&&v(this._fragmentFiber.child,!1,e1,t,void 0,void 0))};function e1(t,n){return t.tag===6?!1:(t=M(t),t===n||t.contains(n)?(n.blur(),!0):!1)}yi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),v(this._fragmentFiber.child,!1,n1,t,void 0,void 0)};function n1(t,n){return t.tag===6||(t=M(t),n.observe(t)),!1}yi.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),v(this._fragmentFiber.child,!1,i1,t,void 0,void 0);for(var a=n=0;a<ki.length;a++){var r=ki[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):ki[n++]=r}ki.length=n}};function i1(t,n){return t.tag===6||(t=M(t),n.unobserve(t)),!1}var ki=[],md=!1;function a1(t,n,a){ki.push({fragmentInstance:t,observer:n,instance:a}),md||(md=!0,d1(function(){md=!1;var r=ki;ki=[];for(var c=0;c<r.length;c++){var f=r[c];f.observer.unobserve(f.instance)}}))}yi.prototype.getClientRects=function(){var t=[];return v(this._fragmentFiber.child,!1,s1,t,void 0,void 0),t};function s1(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=M(t),n.push.apply(n,t.getClientRects());return!1}yi.prototype.getRootNode=function(t){var n=y(this._fragmentFiber);return n===null?this:M(n).getRootNode(t)},yi.prototype.compareDocumentPosition=function(t){var n=y(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];v(this._fragmentFiber.child,!1,pd,a,void 0,void 0);var r=M(n);if(a.length===0){if(a=r,S(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=r=a.compareDocumentPosition(t);return a===t?c=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=E(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(t=M(a).compareDocumentPosition(t),c=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),c=M(a[a.length-1]);var f=S(this._fragmentFiber)?n.parentElement:r;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var g=n.compareDocumentPosition(t),b=c.compareDocumentPosition(t),B=g&Node.DOCUMENT_POSITION_CONTAINED_BY||b&Node.DOCUMENT_POSITION_CONTAINED_BY;return b=r&&f&&g&Node.DOCUMENT_POSITION_FOLLOWING&&b&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||f&&c===t||B||b?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!f&&c===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:g,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||r1(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function r1(t,n,a,r,c){var f=dn(c);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=c.ownerDocument,c===f||c===f.documentElement||c===f.body;t:{for(f=n,n=y(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=P(a,f,q),n===null?n=!1:(v(n,!0,L,f,a),f=x,x=null,n=f!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===r)&&(n=P(r,f,q),n===null?n=!1:(v(n,!0,C,f,r),f=x,N=x=null,n=f!==null)),n):!1}function a_(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}yi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];v(this._fragmentFiber.child,!1,pd,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=E(this._fragmentFiber);if(r=a?r[1]||r[0]||y(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=M(r),a_(t,a);return}if(r=M(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var c=n[r];c.tag===6?(c=M(c),a_(c,a)):M(c).scrollIntoView(t),r+=a?-1:1}};function o1(t,n){return t=M(t),s_(t,n),!1}function s_(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function r_(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];t.addEventListener(c.type,c.attachedListener,jr(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var g=0,b=0;b<ki.length;b++){var B=ki[b];(B.fragmentInstance!==n||B.observer!==f||B.instance!==t)&&(ki[g++]=B)}ki.length=g,f.observe(t)}),s_(t,n))}function l1(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];t.removeEventListener(c.type,c.attachedListener,jr(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?a1(n,f,t):f.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function vd(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":vd(a),Ce(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function c1(t,n,a,r){for(;t.nodeType===1;){var c=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[Wt])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==c.rel||t.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||t.getAttribute("title")!==(c.title==null?null:c.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(c.src==null?null:c.src)||t.getAttribute("type")!==(c.type==null?null:c.type)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=c.name==null?null:""+c.name;if(c.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=Oi(t.nextSibling),t===null)break}return null}function u1(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Oi(t.nextSibling),t===null))return null;return t}function o_(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Oi(t.nextSibling),t===null))return null;return t}function gd(t){return t.data==="$?"||t.data==="$~"}function _d(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function f1(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function Oi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var xd=null;function l_(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Oi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function c_(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function h1(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function d1(t){Zg(function(){Zg(function(n){return t(n)})})}function u_(t,n,a){switch(n=Sl(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function f_(t,n,a){for(var r in a){var c=a[r];a.hasOwnProperty(r)&&c!=null&&ke(t,n,r,null,GM,c)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===$i&&(t.onclick=null),Ce(t)}function yd(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Ce(t)}var zi=new Map,h_=new Set;function Ml(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var Da=bt.d;bt.d={f:p1,r:m1,D:v1,C:g1,L:_1,m:x1,X:S1,S:y1,M:M1};function p1(){var t=Da.f(),n=Zc();return t||n}function m1(t){var n=fi(t);n!==null&&n.tag===5&&n.type==="form"?pv(n):Da.r(t)}var Zr=typeof document>"u"?null:document;function d_(t,n,a){var r=Zr;if(r&&typeof n=="string"&&n){var c=wi(n);c='link[rel="'+t+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),h_.has(c)||(h_.add(c),t={rel:t,crossOrigin:a,href:n},r.querySelector(c)===null&&(n=r.createElement("link"),Un(n,"link",t),fe(n),r.head.appendChild(n)))}}function v1(t){Da.D(t),d_("dns-prefetch",t,null)}function g1(t,n){Da.C(t,n),d_("preconnect",t,n)}function _1(t,n,a){Da.L(t,n,a);var r=Zr;if(r&&t&&n){var c='link[rel="preload"][as="'+wi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+wi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+wi(a.imageSizes)+'"]')):c+='[href="'+wi(t)+'"]';var f=c;switch(n){case"style":f=Kr(t);break;case"script":f=Qr(t)}if(!(zi.has(f)||(t=z({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),zi.set(f,t),r.querySelector(c)!==null||n==="style"&&r.querySelector(El(f))||n==="script"&&r.querySelector(bl(f))))){var g=r.createElement("link");Un(g,"link",t),n==="style"&&(g[ti]=!0,g.onload=g.onerror=function(){hi(g)}),fe(g),r.head.appendChild(g)}}}function x1(t,n){Da.m(t,n);var a=Zr;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+wi(r)+'"][href="'+wi(t)+'"]',f=c;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=Qr(t)}if(!zi.has(f)&&(t=z({rel:"modulepreload",href:t},n),zi.set(f,t),a.querySelector(c)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(bl(f)))return}r=a.createElement("link"),Un(r,"link",t),fe(r),a.head.appendChild(r)}}}function y1(t,n,a){Da.S(t,n,a);var r=Zr;if(r&&t){var c=Ai(r).hoistableStyles,f=Kr(t);n=n||"default";var g=c.get(f);if(!g){var b={loading:0,preload:null};if(g=r.querySelector(El(f)))b.loading=5;else{t=z({rel:"stylesheet",href:t,"data-precedence":n},a),(a=zi.get(f))&&Sd(t,a);var B=g=r.createElement("link");fe(B),Un(B,"link",t),B._p=new Promise(function(Z,st){B.onload=Z,B.onerror=st}),B.addEventListener("load",function(){b.loading|=1}),B.addEventListener("error",function(){b.loading|=2}),b.loading|=4,nu(g,n,r)}g={type:"stylesheet",instance:g,count:1,state:b},c.set(f,g)}}}function S1(t,n){Da.X(t,n);var a=Zr;if(a&&t){var r=Ai(a).hoistableScripts,c=Qr(t),f=r.get(c);f||(f=a.querySelector(bl(c)),f||(t=z({src:t,async:!0},n),(n=zi.get(c))&&Md(t,n),f=a.createElement("script"),fe(f),Un(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(c,f))}}function M1(t,n){Da.M(t,n);var a=Zr;if(a&&t){var r=Ai(a).hoistableScripts,c=Qr(t),f=r.get(c);f||(f=a.querySelector(bl(c)),f||(t=z({src:t,async:!0,type:"module"},n),(n=zi.get(c))&&Md(t,n),f=a.createElement("script"),fe(f),Un(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(c,f))}}function p_(t,n,a,r){var c=(c=O.current)?Ml(c):null;if(!c)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Kr(a.href),n=Ai(c).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Kr(a.href);var f=Ai(c).hoistableStyles,g=f.get(t);if(g||(c=c.ownerDocument||c,g={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,g),(f=c.querySelector(El(t)))?f._p||(g.instance=f,g.state.loading=5):(f=zi.get(t),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},zi.set(t,f)),E1(c,t,f,g.state))),n&&r===null)throw Error(s(528,""));return g}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Qr(a),n=Ai(c).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Kr(t){return'href="'+wi(t)+'"'}function El(t){return'link[rel="stylesheet"]['+t+"]"}function m_(t){return z({},t,{"data-precedence":t.precedence,precedence:null})}function E1(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[ti]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[ti]=!0,n.onload=n.onerror=hi.bind(null,n),Un(n,"link",a),fe(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Qr(t){return'[src="'+wi(t)+'"]'}function bl(t){return"script[async]"+t}function v_(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+wi(a.href)+'"]');if(r)return n.instance=r,fe(r),r;var c=z({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),fe(r),Un(r,"style",c),nu(r,a.precedence,t),n.instance=r;case"stylesheet":c=Kr(a.href);var f=t.querySelector(El(c));if(f)return n.state.loading|=4,n.instance=f,fe(f),f;r=m_(a),(c=zi.get(c))&&Sd(r,c),f=(t.ownerDocument||t).createElement("link"),fe(f);var g=f;return g._p=new Promise(function(b,B){g.onload=b,g.onerror=B}),Un(f,"link",r),n.state.loading|=4,nu(f,a.precedence,t),n.instance=f;case"script":return f=Qr(a.src),(c=t.querySelector(bl(f)))?(n.instance=c,fe(c),c):(r=a,(c=zi.get(f))&&(r=z({},a),Md(r,c)),t=t.ownerDocument||t,c=t.createElement("script"),fe(c),Un(c,"link",r),t.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,nu(r,a.precedence,t));return n.instance}function nu(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=r.length?r[r.length-1]:null,f=c,g=0;g<r.length;g++){var b=r[g];if(b.dataset.precedence===n)f=b;else if(f!==c)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function Sd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Md(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var iu=null;function g_(t,n,a){if(iu===null){var r=new Map,c=iu=new Map;c.set(a,r)}else c=iu,r=c.get(a),r||(r=new Map,c.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),c=0;c<a.length;c++){var f=a[c];if(!(f[Wt]||f[Kt]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var g=f.getAttribute(n)||"";g=t+g;var b=r.get(g);b?b.push(f):r.set(g,[f])}}return r}function Ed(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function b1(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function __(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function x_(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function y_(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function S_(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=y_(n),t.suspenseyImages.push(n)),t=w1.bind(t),n.decode().then(t,t))}function T1(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=Kr(r.href),f=n.querySelector(El(c));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=Tl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,fe(f);return}f=n.ownerDocument||n,r=m_(r),(c=zi.get(c))&&Sd(r,c),f=f.createElement("link"),fe(f);var g=f;g._p=new Promise(function(b,B){g.onload=b,g.onerror=B}),Un(f,"link",r),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=Tl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var au=0;function A1(t,n){return t.stylesheets&&t.count===0&&ru(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&ru(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&au===0&&(au=62500*XM());var c=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&ru(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>au?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(c)}}:null}function M_(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)ru(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function Tl(){this.count--,M_(this)}function w1(){this.imgCount--,M_(this)}var su=null;function ru(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,su=new Map,n.forEach(R1,t),su=null,Tl.call(t))}function R1(t,n){if(!(n.state.loading&4)){var a=su.get(t);if(a)var r=a.get(null);else{a=new Map,su.set(t,a);for(var c=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<c.length;f++){var g=c[f];(g.nodeName==="LINK"||g.getAttribute("media")!=="not all")&&(a.set(g.dataset.precedence,g),r=g)}r&&a.set(null,r)}c=n.instance,g=c.getAttribute("data-precedence"),f=a.get(g)||r,f===r&&a.set(null,c),a.set(g,c),this.count++,r=Tl.bind(this),c.addEventListener("load",r),c.addEventListener("error",r),f?f.parentNode.insertBefore(c,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(c,t.firstChild)),n.state.loading|=4}}var Jr={$$typeof:ht,Provider:null,Consumer:null,_currentValue:ge,_currentValue2:ge,_threadCount:0};function C1(t,n,a,r,c,f,g,b,B){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ho(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ho(0),this.hiddenUpdates=Ho(null),this.identifierPrefix=r,this.onUncaughtError=c,this.onCaughtError=f,this.onRecoverableError=g,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=B,this.transitionTypes=null,this.incompleteTransitions=new Map}function E_(t,n,a,r,c,f,g,b,B,Z,st,mt){return t=new C1(t,n,a,g,B,Z,st,mt,b),n=1,f===!0&&(n|=24),f=ei(3,null,null,n),t.current=f,f.stateNode=t,n=Bf(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:r,isDehydrated:a,cache:n},Gf(f),t}function b_(t){return t?(t=br,t):br}function T_(t,n,a,r,c,f){c=b_(c),r.context===null?r.context=c:r.pendingContext=c,r=ss(n),r.payload={element:a},f=f===void 0?null:f,f!==null&&(r.callback=f),a=rs(t,r,n),a!==null&&(si(a,t,n),nl(a,t,n))}function A_(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function bd(t,n){A_(t,n),(t=t.alternate)&&A_(t,n)}function w_(t){if(t.tag===13||t.tag===31){var n=Bs(t,67108864);n!==null&&si(n,t,67108864),bd(t,67108864)}}function R_(t){if(t.tag===13||t.tag===31){var n=xi();n=Rt(n);var a=Bs(t,n);a!==null&&si(a,t,n),bd(t,n)}}var $r=!0;function D1(t,n,a,r){var c=yt.T;yt.T=null;var f=bt.p;try{bt.p=2,Td(t,n,a,r)}finally{bt.p=f,yt.T=c}}function U1(t,n,a,r){var c=yt.T;yt.T=null;var f=bt.p;try{bt.p=8,Td(t,n,a,r)}finally{bt.p=f,yt.T=c}}function Td(t,n,a,r){if($r){var c=Ad(r);if(c===null)rd(t,n,r,ou,a),D_(t,r);else if(N1(c,t,n,a,r))r.stopPropagation();else if(D_(t,r),n&4&&-1<L1.indexOf(t)){for(;c!==null;){var f=fi(c);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var g=Ji(f.pendingLanes);if(g!==0){var b=f;for(b.pendingLanes|=2,b.entangledLanes|=2;g;){var B=1<<31-On(g);b.entanglements[1]|=B,g&=~B}ca(f),(Pe&6)===0&&(qc=G()+500,_l(0))}}break;case 31:case 13:b=Bs(f,2),b!==null&&si(b,f,2),Zc(),bd(f,2)}if(f=Ad(r),f===null&&rd(t,n,r,ou,a),f===c)break;c=f}c!==null&&r.stopPropagation()}else rd(t,n,r,null,a)}}function Ad(t){return t=ff(t),wd(t)}var ou=null;function wd(t){if(ou=null,t=dn(t),t!==null){var n=u(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return ou=t,null}function C_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(zt()){case ft:return 2;case St:return 8;case Pt:case Ht:return 32;case ue:return 268435456;default:return 32}default:return 32}}var Rd=!1,_s=null,xs=null,ys=null,Al=new Map,wl=new Map,Ss=[],L1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function D_(t,n){switch(t){case"focusin":case"focusout":_s=null;break;case"dragenter":case"dragleave":xs=null;break;case"mouseover":case"mouseout":ys=null;break;case"pointerover":case"pointerout":Al.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":wl.delete(n.pointerId)}}function Rl(t,n,a,r,c,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:f,targetContainers:[c]},n!==null&&(n=fi(n),n!==null&&w_(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function N1(t,n,a,r,c){switch(n){case"focusin":return _s=Rl(_s,t,n,a,r,c),!0;case"dragenter":return xs=Rl(xs,t,n,a,r,c),!0;case"mouseover":return ys=Rl(ys,t,n,a,r,c),!0;case"pointerover":var f=c.pointerId;return Al.set(f,Rl(Al.get(f)||null,t,n,a,r,c)),!0;case"gotpointercapture":return f=c.pointerId,wl.set(f,Rl(wl.get(f)||null,t,n,a,r,c)),!0}return!1}function U_(t){var n=dn(t.target);if(n!==null){var a=u(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,jt(t.priority,function(){R_(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,jt(t.priority,function(){R_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function lu(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=Ad(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);uf=r,a.target.dispatchEvent(r),uf=null}else return n=fi(a),n!==null&&w_(n),t.blockedOn=a,!1;n.shift()}return!0}function L_(t,n,a){lu(t)&&a.delete(n)}function O1(){Rd=!1,_s!==null&&lu(_s)&&(_s=null),xs!==null&&lu(xs)&&(xs=null),ys!==null&&lu(ys)&&(ys=null),Al.forEach(L_),wl.forEach(L_)}function cu(t,n){t.blockedOn===n&&(t.blockedOn=null,Rd||(Rd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,O1)))}var uu=null;function N_(t){uu!==t&&(uu=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){uu===t&&(uu=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],c=t[n+2];if(typeof r!="function"){if(wd(r||a)===null)continue;break}var f=fi(a);f!==null&&(t.splice(n,3),n-=3,ch(f,{pending:!0,data:c,method:a.method,action:r},r,c))}}))}function to(t){function n(B){return cu(B,t)}_s!==null&&cu(_s,t),xs!==null&&cu(xs,t),ys!==null&&cu(ys,t),Al.forEach(n),wl.forEach(n);for(var a=0;a<Ss.length;a++){var r=Ss[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<Ss.length&&(a=Ss[0],a.blockedOn===null);)U_(a),a.blockedOn===null&&Ss.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var c=a[r],f=a[r+1],g=c[Ft]||null;if(typeof f=="function")g||N_(a);else if(g){var b=null;if(f&&f.hasAttribute("formAction")){if(c=f,g=f[Ft]||null)b=g.formAction;else if(wd(c)!==null)continue}else b=g.action;typeof b=="function"?a[r+1]=b:(a.splice(r,3),r-=3),N_(a)}}}function O_(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(g){return c=g})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,c=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function Cd(t){this._internalRoot=t}fu.prototype.render=Cd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=xi();T_(a,r,t,n,null,null)},fu.prototype.unmount=Cd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;T_(t.current,2,null,t,null,null),Zc(),n[xe]=null}};function fu(t){this._internalRoot=t}fu.prototype.unstable_scheduleHydration=function(t){if(t){var n=Yt();t={blockedOn:null,target:t,priority:n};for(var a=0;a<Ss.length&&n!==0&&n<Ss[a].priority;a++);Ss.splice(a,0,t),a===0&&U_(t)}};var z_=e.version;if(z_!=="19.3.1")throw Error(s(527,z_,"19.3.1"));bt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=m(n),t=t!==null?_(t):null,t=t===null?null:t.stateNode,t};var z1={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:yt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var hu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!hu.isDisabled&&hu.supportsFiber)try{Re=hu.inject(z1),$e=hu}catch{}}return Dl.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",c=bv,f=Tv,g=Av;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(g=n.onRecoverableError)),n=E_(t,1,!1,null,null,a,r,null,c,f,g,O_),t[xe]=n.current,sd(t),new Cd(n)},Dl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,c="",f=bv,g=Tv,b=Av,B=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(g=a.onCaughtError),a.onRecoverableError!==void 0&&(b=a.onRecoverableError),a.formState!==void 0&&(B=a.formState)),n=E_(t,1,!0,n,a??null,r,c,B,f,g,b,O_),n.context=b_(null),a=n.current,r=xi(),r=Rt(r),c=ss(r),c.callback=null,rs(a,c,r),a=r,n.current.lanes=a,D(n,a),ca(n),t[xe]=n.current,sd(t),new fu(n)},Dl.version="19.3.1",Dl}var W_;function Y1(){if(W_)return Ld.exports;W_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Ld.exports=q1(),Ld.exports}var j1=Y1(),q_="1.3.32";function hy(o,e,i){return Math.max(o,Math.min(e,i))}function Z1(o,e,i){return(1-i)*o+i*e}function K1(o,e,i,s){return Z1(o,e,1-Math.exp(-i*s))}function Y_(o,e){return(o%e+e)%e}const Q1=.05;var J1=class{constructor(){H(this,"isRunning",!1);H(this,"value",0);H(this,"from",0);H(this,"to",0);H(this,"currentTime",0);H(this,"lerp");H(this,"duration");H(this,"easing");H(this,"onUpdate")}advance(o){if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=o;const i=hy(0,this.currentTime/this.duration,1);e=i>=1;const s=e?1:this.easing(i);this.value=this.from+(this.to-this.from)*s}else this.lerp?(this.value=K1(this.value,this.to,this.lerp*60,o),Math.abs(this.to-this.value)<Q1&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),this.onUpdate?.(this.value,e)}stop(){this.isRunning=!1}fromTo(o,e,{lerp:i,duration:s,easing:l,onStart:u,onUpdate:h}){this.from=this.value=o,this.to=e,this.lerp=i,this.duration=s,this.easing=l,this.currentTime=0,this.isRunning=!0,u?.(),this.onUpdate=h}};function $1(o,e){let i;return function(...s){clearTimeout(i),i=setTimeout(()=>{i=void 0,o.apply(this,s)},e)}}var tE=class{constructor(o,e,{autoResize:i=!0,debounce:s=250}={}){H(this,"wrapper");H(this,"content");H(this,"width",0);H(this,"height",0);H(this,"scrollHeight",0);H(this,"scrollWidth",0);H(this,"debouncedResize");H(this,"wrapperResizeObserver");H(this,"contentResizeObserver");H(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});H(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});H(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=o,this.content=e,i&&(this.debouncedResize=$1(this.resize,s),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},dy=class{constructor(){H(this,"events",{})}emit(o,...e){const i=this.events[o]||[];for(let s=0,l=i.length;s<l;s++)i[s]?.(...e)}on(o,e){return this.events[o]?this.events[o].push(e):this.events[o]=[e],()=>{this.events[o]=this.events[o]?.filter(i=>e!==i)}}off(o,e){this.events[o]=this.events[o]?.filter(i=>e!==i)}destroy(){this.events={}}};const j_=40,eE=.875,nE=new Set(["button","checkbox","image","reset","submit"]);function iE(o,e){return o instanceof HTMLElement?o.matches("button, summary")||o instanceof HTMLInputElement&&nE.has(o.type)?e===" ":o.isContentEditable||o.matches("input, textarea, select, video, audio, embed, object")||o.localName.includes("-")&&!o.shadowRoot:!1}function aE({key:o,shiftKey:e},i,s,l){if(e&&o!==" ")return;const u=i*eE;if(o==="ArrowUp")return{deltaX:0,deltaY:-40};if(o==="ArrowDown")return{deltaX:0,deltaY:j_};if(o==="ArrowLeft")return{deltaX:-40,deltaY:0};if(o==="ArrowRight")return{deltaX:j_,deltaY:0};if(o==="PageUp")return{deltaX:0,deltaY:-u};if(o==="PageDown")return{deltaX:0,deltaY:u};if(o===" ")return{deltaX:0,deltaY:e?-u:u};if(o==="Home")return{deltaX:0,deltaY:-s};if(o==="End")return{deltaX:0,deltaY:l-s}}const sE=100/6,Es={passive:!1};function Z_(o,e){return o===1?sE:o===2?e:1}var rE=class{constructor(o,e={wheelMultiplier:1,touchMultiplier:1}){H(this,"element");H(this,"options");H(this,"touchStart",{x:0,y:0});H(this,"lastDelta",{x:0,y:0});H(this,"window",{width:0,height:0});H(this,"emitter",new dy);H(this,"onTouchStart",o=>{const{clientX:e,clientY:i}=o.targetTouches?o.targetTouches[0]:o;this.touchStart.x=e,this.touchStart.y=i,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:o})});H(this,"onTouchMove",o=>{const{clientX:e,clientY:i}=o.targetTouches?o.targetTouches[0]:o,s=-(e-this.touchStart.x)*this.options.touchMultiplier,l=-(i-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=i,this.lastDelta={x:s,y:l},this.emitter.emit("scroll",{deltaX:s,deltaY:l,event:o})});H(this,"onTouchEnd",o=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:o})});H(this,"onWheel",o=>{const{deltaMode:e}=o;let{deltaX:i,deltaY:s}=o;const l=Z_(e,this.window.width),u=Z_(e,this.window.height);i*=l,s*=u,i*=this.options.wheelMultiplier,s*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:i,deltaY:s,event:o})});H(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=o,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,Es),this.element.addEventListener("touchstart",this.onTouchStart,Es),this.element.addEventListener("touchmove",this.onTouchMove,Es),this.element.addEventListener("touchend",this.onTouchEnd,Es)}on(o,e){return this.emitter.on(o,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,Es),this.element.removeEventListener("touchstart",this.onTouchStart,Es),this.element.removeEventListener("touchmove",this.onTouchMove,Es),this.element.removeEventListener("touchend",this.onTouchEnd,Es)}};const K_=o=>Math.min(1,1.001-2**(-10*o)),Ul=new WeakMap;var oE=class py{constructor({wrapper:e=window,content:i=document.documentElement,eventsTarget:s=e,smoothWheel:l=!0,syncTouch:u=!1,syncTouchLerp:h=.075,touchInertiaExponent:d=1.7,duration:p,easing:m,lerp:_=.1,infinite:v=!1,orientation:y="vertical",gestureOrientation:S=y==="horizontal"?"both":"vertical",touchMultiplier:E=1,wheelMultiplier:T=1,autoResize:M=!0,prevent:x,virtualScroll:N,overscroll:L=!0,autoRaf:C=!1,anchors:q=!1,autoToggle:P=!1,allowNestedScroll:z=!1,__experimental__naiveDimensions:F=!1,naiveDimensions:R=F,stopInertiaOnNavigate:A=!1,respectReducedMotion:I=!0,smoothKeyboard:rt=!1}={}){H(this,"_isScrolling",!1);H(this,"_isStopped",!1);H(this,"_isLocked",!1);H(this,"_isManuallyLocked",!1);H(this,"_preventNextNativeScrollEvent",!1);H(this,"_resetVelocityTimeout",null);H(this,"_rafId",null);H(this,"_isDraggingSelection",!1);H(this,"_pressedNode",null);H(this,"nestedInstances",new Set);H(this,"_nestedSweepFrame",0);H(this,"_adopter",null);H(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));H(this,"isTouching");H(this,"isIos");H(this,"time",0);H(this,"userData",{});H(this,"lastVelocity",0);H(this,"velocity",0);H(this,"direction",0);H(this,"options");H(this,"targetScroll");H(this,"animatedScroll");H(this,"animate",new J1);H(this,"emitter",new dy);H(this,"dimensions");H(this,"virtualScroll");H(this,"onScrollEnd",e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()});H(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});H(this,"onTransitionEnd",e=>{e.propertyName?.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()});H(this,"onClick",e=>{const i=e.composedPath().flatMap(l=>{if(!(l instanceof HTMLAnchorElement&&l.href))return[];try{return[new URL(l.href)]}catch{return[]}}),s=new URL(window.location.href);if(this.options.anchors){const l=i.find(u=>s.host===u.host&&s.pathname===u.pathname&&u.hash);if(l){const u=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:h}=l,d=document.getElementById(h.slice(1))?h:h.replace(/(?:%[\da-f]{2})+/gi,p=>{try{return decodeURIComponent(p)}catch{return p}});this.scrollTo(d,u);return}}if(this.options.stopInertiaOnNavigate&&i.some(l=>s.host===l.host&&s.pathname!==l.pathname)){this.internalReset();return}});H(this,"onPointerDown",e=>{e.button===1&&this.internalReset()});H(this,"onPress",e=>{e.target instanceof Node&&(this._pressedNode=new WeakRef(e.target))});H(this,"onKeyDownCapture",()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)});H(this,"onKeyDown",e=>{if(e.defaultPrevented||e.isComposing||e.ctrlKey||e.altKey||e.metaKey)return;let i=e.composedPath();if(iE(i[0],e.key))return;const s=this._pressedNode?.deref();if(i[0]===document.body&&s?.isConnected){i=[];for(let u=s;u;u=u.parentNode??u.host??null)i.push(u)}if(!i.includes(this.rootElement)||this.prefersReducedMotion)return;const l=aE(e,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?Y_(this.targetScroll,this.limit):this.targetScroll,this.limit);l&&this.onVirtualScroll({...l,event:e},i)});H(this,"onVirtualScroll",(e,i=e.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;const{deltaX:s,deltaY:l,event:u}=e;if(this.emitter.emit("virtual-scroll",{deltaX:s,deltaY:l,event:u}),u.ctrlKey||u.lenisStopPropagation)return;const h=u.type.includes("touch"),d=u.type.includes("wheel"),p=u.type==="keydown";if(h&&this.isIos&&(u.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(u)),this._isDraggingSelection)){u.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=u.type==="touchstart"||u.type==="touchmove";const m=s===0&&l===0;if(this.options.syncTouch&&h&&u.type==="touchstart"&&m&&!this.isStopped&&!this.isLocked){this.internalReset();return}const _=this.options.gestureOrientation==="vertical"&&l===0||this.options.gestureOrientation==="horizontal"&&s===0,v=this.options.allowNestedScroll==="smooth";if(m||_&&!v)return;const y=Math.abs(s)>=Math.abs(l)?"horizontal":"vertical";if(this._adopter&&y!==(this.isHorizontal?"horizontal":"vertical"))return;const S=i.slice(0,i.indexOf(this.rootElement)),E=this.options.prevent,T=P=>typeof E=="function"&&E?.(P)||P.hasAttribute?.("data-lenis-prevent")||y==="vertical"&&P.hasAttribute?.("data-lenis-prevent-vertical")||y==="horizontal"&&P.hasAttribute?.("data-lenis-prevent-horizontal")||h&&P.hasAttribute?.("data-lenis-prevent-touch")||d&&P.hasAttribute?.("data-lenis-prevent-wheel")||p&&P.hasAttribute?.("data-lenis-prevent-keyboard"),M=S.find(P=>P instanceof HTMLElement&&(T(P)||(this.options.allowNestedScroll||p)&&this.hasNestedScroll(P,{deltaX:s,deltaY:l})));if(M){v&&(d&&this.options.smoothWheel||h&&this.options.syncTouch)&&!S.slice(S.indexOf(M)).some(P=>P instanceof HTMLElement&&T(P))&&this.isNestedAdoptable(M)&&this.adoptNestedScroller(M,e);return}if(_)return;const x=this.options.syncTouch&&h||this.options.smoothWheel&&d||p,N=!x&&u.type==="touchmove"&&!u.cancelable;if(this.isStopped||this.isLocked&&!N){u.cancelable&&u.preventDefault();return}if(!x){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),u.lenisStopPropagation=!0;return}let L=l;this.options.gestureOrientation==="both"?L=Math.abs(l)>Math.abs(s)?l:s:this.options.gestureOrientation==="horizontal"&&(L=s),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?L:l)>0||this.animatedScroll===this.limit&&(this._adopter?L:l)<0))&&(u.lenisStopPropagation=!0),u.cancelable&&u.preventDefault();const C=h&&this.options.syncTouch,q=h&&u.type==="touchend";q&&(L=Math.sign(L)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+L,{programmatic:!1,...C?{lerp:q?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});H(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){const e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});H(this,"raf",e=>{const i=this.time||e;if(this.time=e,this.animate.advance((e-i)*.001),this.nestedInstances.size>0){for(const s of this.nestedInstances)s.time=i,s.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=q_,window.lenis||(window.lenis={}),window.lenis.version=q_,y==="horizontal"&&(window.lenis.horizontal=!0),u===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof p=="number"&&typeof m!="function"?m=K_:typeof m=="function"&&typeof p!="number"&&(p=1),this.options={wrapper:e,content:i,eventsTarget:s,smoothWheel:l,syncTouch:u,syncTouchLerp:h,touchInertiaExponent:d,duration:p,easing:m,lerp:_,infinite:v,gestureOrientation:S,orientation:y,touchMultiplier:E,wheelMultiplier:T,autoResize:M,prevent:x,virtualScroll:N,overscroll:L,autoRaf:C,anchors:q,autoToggle:P,allowNestedScroll:z,naiveDimensions:R,stopInertiaOnNavigate:A,respectReducedMotion:I,smoothKeyboard:rt},this.dimensions=new tE(e,i,{autoResize:M}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new rE(s,{touchMultiplier:E,wheelMultiplier:T}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),Ul.set(this.rootElement,this)}static get(e){return Ul.get(e)}destroy(){for(const e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),Ul.get(this.rootElement)===this&&Ul.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,i){return this.emitter.on(e,i)}off(e,i){return this.emitter.off(e,i)}get overflow(){const e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}isTouchOnSelectionHandle(e){const i=window.getSelection();if(!i||i.isCollapsed||i.rangeCount===0)return!1;const s=e.targetTouches[0]??e.changedTouches[0];if(!s)return!1;const l=i.getRangeAt(0).getClientRects();if(l.length===0)return!1;const u=l[0],h=l[l.length-1],d=40,p=Math.hypot(s.clientX-u.left,s.clientY-u.top)<=d,m=Math.hypot(s.clientX-h.right,s.clientY-h.bottom)<=d;return p||m}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(const e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:i=0,immediate:s=!1,lock:l=!1,programmatic:u=!0,lerp:h=u?this.options.lerp:void 0,duration:d=u?this.options.duration:void 0,easing:p=u?this.options.easing:void 0,onStart:m,onComplete:_,force:v=!1,userData:y}={}){if(this.prefersReducedMotion&&(u?s=!0:(h=1,d=void 0,p=void 0)),(this.isStopped||this._isLocked)&&!v)return;let S=e,E=i;if(typeof S=="string"&&["top","left","start","#"].includes(S))S=0;else if(typeof S=="string"&&["bottom","right","end"].includes(S))S=this.limit;else{let T=null;if(typeof S=="string"?(T=S.startsWith("#")?document.getElementById(S.slice(1)):document.querySelector(S),T||(S==="#top"?S=0:console.warn("Lenis: Target not found",S))):S instanceof Element&&(T=S),T){if(this.options.wrapper!==window){const q=this.rootElement.getBoundingClientRect();E-=this.isHorizontal?q.left:q.top}const M=T.getBoundingClientRect(),x=getComputedStyle(T),N=this.isHorizontal?Number.parseFloat(x.scrollMarginLeft):Number.parseFloat(x.scrollMarginTop),L=getComputedStyle(this.rootElement),C=this.isHorizontal?Number.parseFloat(L.scrollPaddingLeft):Number.parseFloat(L.scrollPaddingTop);S=(this.isHorizontal?M.left:M.top)+this.animatedScroll-(Number.isNaN(N)?0:N)-(Number.isNaN(C)?0:C)}}if(typeof S=="number"){if(S+=E,this.options.infinite){if(u){this.targetScroll=this.animatedScroll=this.scroll;const T=S-this.animatedScroll;T>this.limit/2?S-=this.limit:T<-this.limit/2&&(S+=this.limit)}}else S=hy(0,S,this.limit);if(S===this.targetScroll){m?.(this),_?.(this);return}if(this.userData=y??{},s){this.animatedScroll=this.targetScroll=S,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),_?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}u||(this.targetScroll=S),typeof d=="number"&&typeof p!="function"?p=K_:typeof p=="function"&&typeof d!="number"&&(d=1),this.animate.fromTo(this.animatedScroll,S,{duration:d,easing:p,lerp:h,onStart:()=>{l&&(this.isLocked=!0),this.isScrolling="smooth",m?.(this)},onUpdate:(T,M)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=T-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=T,this.setScroll(this.scroll),u&&(this.targetScroll=T),M||this.emit(),M&&(this.internalReset(),this.emit(),_?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(const e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(Ul.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,i){const s=getComputedStyle(e),l=["auto","overlay","scroll"].includes(s.overflowX)&&e.scrollWidth>e.clientWidth,u=["auto","overlay","scroll"].includes(s.overflowY)&&e.scrollHeight>e.clientHeight,h=l&&!u?"horizontal":"vertical",d=window.lenis?.horizontal,p=new py({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:h,gestureOrientation:h,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});p._adopter=this,window.lenis&&(window.lenis.horizontal=d),this.nestedInstances.add(p),i.event.type.includes("touch")&&(p.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,p.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,p.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,p.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),p.onVirtualScroll(i)}hasNestedScroll(e,{deltaX:i,deltaY:s}){const l=Date.now();e._lenis||(e._lenis={});const u=e._lenis;let h,d,p,m,_,v,y,S,E,T;if(l-(u.time??0)>2e3){u.time=Date.now();const z=window.getComputedStyle(e);if(u.computedStyle=z,h=["auto","overlay","scroll"].includes(z.overflowX),d=["auto","overlay","scroll"].includes(z.overflowY),_=["auto"].includes(z.overscrollBehaviorX),v=["auto"].includes(z.overscrollBehaviorY),u.hasOverflowX=h,u.hasOverflowY=d,!(h||d))return!1;y=e.scrollWidth,S=e.scrollHeight,E=e.clientWidth,T=e.clientHeight,p=y>E,m=S>T,u.isScrollableX=p,u.isScrollableY=m,u.scrollWidth=y,u.scrollHeight=S,u.clientWidth=E,u.clientHeight=T,u.hasOverscrollBehaviorX=_,u.hasOverscrollBehaviorY=v}else p=u.isScrollableX,m=u.isScrollableY,h=u.hasOverflowX,d=u.hasOverflowY,y=u.scrollWidth,S=u.scrollHeight,E=u.clientWidth,T=u.clientHeight,_=u.hasOverscrollBehaviorX,v=u.hasOverscrollBehaviorY;if(!(h&&p||d&&m))return!1;const M=Math.abs(i)>=Math.abs(s)?"horizontal":"vertical";let x,N,L,C,q,P;if(M==="horizontal")x=Math.round(e.scrollLeft),N=y-E,L=i,C=h,q=p,P=_;else if(M==="vertical")x=Math.round(e.scrollTop),N=S-T,L=s,C=d,q=m,P=v;else return!1;return!P&&(x>=N||x<=0)?!0:(L>0?x<N:x>0)&&C&&q}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){const e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?Y_(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(const e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}};class lE{constructor(){H(this,"ctx",null);H(this,"master",null);H(this,"under",null);H(this,"surf",null);H(this,"on",!1)}boot(){const e=new AudioContext;this.ctx=e;const i=e.createGain();i.gain.value=0,i.connect(e.destination),this.master=i;const s=e.createBiquadFilter();s.type="lowpass",s.frequency.value=12e3,s.Q.value=.5,s.connect(i),this.under=s;const l=e.sampleRate*4,u=e.createBuffer(1,l,e.sampleRate),h=u.getChannelData(0);let d=0;for(let x=0;x<l;x++)d=(d+.02*(Math.random()*2-1))/1.02,h[x]=d*3.4;const p=e.createBufferSource();p.buffer=u,p.loop=!0;const m=e.createBiquadFilter();m.type="bandpass",m.frequency.value=520,m.Q.value=.55;const _=e.createGain();_.gain.value=.07,this.surf=_;const v=e.createOscillator();v.frequency.value=.11;const y=e.createGain();y.gain.value=.05,v.connect(y).connect(_.gain),p.connect(m).connect(_).connect(s),p.start(),v.start();const S=e.createBiquadFilter();S.type="lowpass",S.frequency.value=680;const E=e.createGain();E.gain.value=.045,S.connect(E).connect(s),[73.42,110,164.81,185].forEach((x,N)=>{for(const L of[-5,4]){const C=e.createOscillator();C.type=N===0?"sine":"triangle",C.frequency.value=x,C.detune.value=L;const q=e.createGain();q.gain.value=N===0?.34:.11,C.connect(q).connect(S),C.start()}});const T=e.createOscillator();T.frequency.value=.04;const M=e.createGain();M.gain.value=240,T.connect(M).connect(S.frequency),T.start()}toggle(){this.ctx||this.boot();const e=this.ctx;return e.state==="suspended"&&e.resume(),this.on=!this.on,this.master.gain.cancelScheduledValues(e.currentTime),this.master.gain.setTargetAtTime(this.on?.9:0,e.currentTime,.6),this.on}setUnder(e){if(!this.ctx||!this.under||!this.surf)return;const i=this.ctx.currentTime;this.under.frequency.setTargetAtTime(12e3*Math.pow(.035,e),i,.25)}chime(){if(!this.on||!this.ctx)return;const e=this.ctx,i=e.currentTime;[1174.7,1760,2349.3].forEach((s,l)=>{const u=e.createOscillator();u.type="sine",u.frequency.value=s;const h=e.createGain();h.gain.setValueAtTime(0,i+l*.06),h.gain.linearRampToValueAtTime(.045/(l+1),i+l*.06+.01),h.gain.exponentialRampToValueAtTime(4e-4,i+2.2-l*.3),u.connect(h).connect(this.under),u.start(i),u.stop(i+2.4)})}bubbles(){if(!this.on||!this.ctx)return;const e=this.ctx,i=e.currentTime;for(let s=0;s<9;s++){const l=i+s*.07+Math.random()*.05,u=e.createOscillator();u.type="sine";const h=380+Math.random()*520;u.frequency.setValueAtTime(h,l),u.frequency.exponentialRampToValueAtTime(h*2.2,l+.08);const d=e.createGain();d.gain.setValueAtTime(0,l),d.gain.linearRampToValueAtTime(.05,l+.008),d.gain.exponentialRampToValueAtTime(5e-4,l+.12),u.connect(d).connect(this.master),u.start(l),u.stop(l+.14)}}}const So="ÉTALE",cE="N°01 · EAU DE PARFUM",uE=850,Ga=[{id:"etale",num:"01",rail:"Étale",eyebrow:"Eau de parfum   /   N°01",line1:"The hush",line2:"between tides.",body:"Sea spray, white orris and driftwood, suspended in a sphere of crystal.",span:[0,.1],fadeIn:null,fadeOut:[.05,.09],anchor:0,place:"mid"},{id:"shell",num:"02",rail:"The shell",eyebrow:"02  /  The shell",line1:"Opened",line2:"by the light.",body:"Inside the iridescent shell, a single crystal sphere holds the scent of the sea.",span:[.1,.28],fadeIn:[.175,.215],fadeOut:[.255,.285],anchor:.235,place:"mid"},{id:"notes",num:"03",rail:"The notes",eyebrow:"03  /  The composition",line1:"Salt,",line2:"warmed by skin.",body:"A cool mineral opening that settles, slowly, into something close and warm.",span:[.28,.45],fadeIn:[.325,.365],fadeOut:[.425,.455],anchor:.4,place:"mid"},{id:"surface",num:"04",rail:"The surface",eyebrow:"04  /  The surface",line1:"The horizon",line2:"goes quiet.",body:"No wind, no wake. Only long light on flat water, and the scent settling close.",span:[.45,.64],fadeIn:[.56,.595],fadeOut:[.648,.672],anchor:.615,place:"low"},{id:"deep",num:"05",rail:"The deep",eyebrow:"05  /  Beneath the surface",line1:"Below,",line2:"only blue.",body:"Fathoms of slow water. A trail that lingers the way light lingers under the surface.",span:[.64,.82],fadeIn:[.74,.77],fadeOut:[.812,.838],anchor:.785,place:"mid"},{id:"flacon",num:"06",rail:"The flacon",eyebrow:"",line1:"",line2:"",body:"",span:[.82,1.0001],fadeIn:[.885,.93],fadeOut:null,anchor:1,place:"mid"}],fE=[{tier:"Top",value:"Sea spray · bergamot"},{tier:"Heart",value:"White orris · fleur de sel"},{tier:"Base",value:"Driftwood · ambrette"}],Wu=[{id:"50",label:"50 ml",price:165},{id:"100",label:"100 ml",price:240}],hE=[{name:"Marine",share:46},{name:"Mineral",share:32},{name:"Woody",share:22}];function dE(o){for(let e=Ga.length-1;e>=0;e--)if(o>=Ga[e].span[0])return e;return 0}function Q_(o,e){const i=(h,d,p)=>Math.min(1,Math.max(0,(h-d)/(p-d))),s=h=>h*h*(3-2*h),l=o.fadeIn?s(i(e,o.fadeIn[0],o.fadeIn[1])):1,u=o.fadeOut?s(i(e,o.fadeOut[0],o.fadeOut[1])):0;return{a:l*(1-u),y:(1-l)*26-u*26,i:l,o:u}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const hm="170",pE=0,J_=1,mE=2,my=1,vy=2,Pa=3,Wa=0,Gn=1,Yi=2,Ls=0,Mo=1,vp=2,$_=3,tx=4,dm=5,ur=100,vE=101,gE=102,_E=103,xE=104,yE=200,qu=201,SE=202,ME=203,gp=204,To=205,EE=206,bE=207,TE=208,AE=209,wE=210,RE=211,CE=212,DE=213,UE=214,_p=0,Yu=1,xp=2,Ao=3,yp=4,Sp=5,Mp=6,Ep=7,gy=0,LE=1,NE=2,ka=0,OE=1,zE=2,PE=3,IE=4,BE=5,FE=6,HE=7,_y=300,wo=301,Ro=302,bp=303,Tp=304,$u=306,Ap=1e3,Ha=1001,wp=1002,Ti=1003,VE=1004,du=1005,$n=1006,Pd=1007,ha=1008,qa=1009,xy=1010,yy=1011,Vl=1012,pm=1013,Ns=1014,da=1015,Ki=1016,mm=1017,vm=1018,Co=1020,Sy=35902,My=1021,Ey=1022,bi=1023,by=1024,Ty=1025,Eo=1026,Do=1027,gm=1028,_m=1029,Ay=1030,xm=1031,ym=1033,Iu=33776,Bu=33777,Fu=33778,Hu=33779,Rp=35840,Cp=35841,Dp=35842,Up=35843,Lp=36196,Np=37492,Op=37496,zp=37808,Pp=37809,Ip=37810,Bp=37811,Fp=37812,Hp=37813,Vp=37814,Gp=37815,kp=37816,Xp=37817,Wp=37818,qp=37819,Yp=37820,jp=37821,Vu=36492,Zp=36494,Kp=36495,wy=36283,Qp=36284,Jp=36285,$p=36286,GE=3200,kE=3201,Ry=0,XE=1,Ba="",Ii="srgb",dr="srgb-linear",tf="linear",qe="srgb",eo=7680,ex=519,WE=512,qE=513,YE=514,Cy=515,jE=516,ZE=517,KE=518,QE=519,nx=35044,Gu=35048,ix="300 es",Va=2e3,ju=2001;class No{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){if(this._listeners===void 0)return!1;const s=this._listeners;return s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){if(this._listeners===void 0)return;const l=this._listeners[e];if(l!==void 0){const u=l.indexOf(i);u!==-1&&l.splice(u,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const s=this._listeners[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let u=0,h=l.length;u<h;u++)l[u].call(this,e);e.target=null}}}const Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Id=Math.PI/180,tm=180/Math.PI;function Gl(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Bn[o&255]+Bn[o>>8&255]+Bn[o>>16&255]+Bn[o>>24&255]+"-"+Bn[e&255]+Bn[e>>8&255]+"-"+Bn[e>>16&15|64]+Bn[e>>24&255]+"-"+Bn[i&63|128]+Bn[i>>8&255]+"-"+Bn[i>>16&255]+Bn[i>>24&255]+Bn[s&255]+Bn[s>>8&255]+Bn[s>>16&255]+Bn[s>>24&255]).toLowerCase()}function Hn(o,e,i){return Math.max(e,Math.min(i,o))}function JE(o,e){return(o%e+e)%e}function Bd(o,e,i){return(1-i)*o+i*e}function Ll(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function ri(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class ce{constructor(e=0,i=0){ce.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Hn(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),u=this.x-e.x,h=this.y-e.y;return this.x=u*s-h*l+e.x,this.y=u*l+h*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ve{constructor(e,i,s,l,u,h,d,p,m){ve.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,u,h,d,p,m)}set(e,i,s,l,u,h,d,p,m){const _=this.elements;return _[0]=e,_[1]=l,_[2]=d,_[3]=i,_[4]=u,_[5]=p,_[6]=s,_[7]=h,_[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,u=this.elements,h=s[0],d=s[3],p=s[6],m=s[1],_=s[4],v=s[7],y=s[2],S=s[5],E=s[8],T=l[0],M=l[3],x=l[6],N=l[1],L=l[4],C=l[7],q=l[2],P=l[5],z=l[8];return u[0]=h*T+d*N+p*q,u[3]=h*M+d*L+p*P,u[6]=h*x+d*C+p*z,u[1]=m*T+_*N+v*q,u[4]=m*M+_*L+v*P,u[7]=m*x+_*C+v*z,u[2]=y*T+S*N+E*q,u[5]=y*M+S*L+E*P,u[8]=y*x+S*C+E*z,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],h=e[4],d=e[5],p=e[6],m=e[7],_=e[8];return i*h*_-i*d*m-s*u*_+s*d*p+l*u*m-l*h*p}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],h=e[4],d=e[5],p=e[6],m=e[7],_=e[8],v=_*h-d*m,y=d*p-_*u,S=m*u-h*p,E=i*v+s*y+l*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/E;return e[0]=v*T,e[1]=(l*m-_*s)*T,e[2]=(d*s-l*h)*T,e[3]=y*T,e[4]=(_*i-l*p)*T,e[5]=(l*u-d*i)*T,e[6]=S*T,e[7]=(s*p-m*i)*T,e[8]=(h*i-s*u)*T,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,u,h,d){const p=Math.cos(u),m=Math.sin(u);return this.set(s*p,s*m,-s*(p*h+m*d)+h+e,-l*m,l*p,-l*(-m*h+p*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(Fd.makeScale(e,i)),this}rotate(e){return this.premultiply(Fd.makeRotation(-e)),this}translate(e,i){return this.premultiply(Fd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Fd=new ve;function Dy(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Zu(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function $E(){const o=Zu("canvas");return o.style.display="block",o}const ax={};function Fl(o){o in ax||(ax[o]=!0,console.warn(o))}function tb(o,e,i){return new Promise(function(s,l){function u(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(u,i);break;default:s()}}setTimeout(u,i)})}function eb(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function nb(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Ne={enabled:!0,workingColorSpace:dr,spaces:{},convert:function(o,e,i){return this.enabled===!1||e===i||!e||!i||(this.spaces[e].transfer===qe&&(o.r=Xa(o.r),o.g=Xa(o.g),o.b=Xa(o.b)),this.spaces[e].primaries!==this.spaces[i].primaries&&(o.applyMatrix3(this.spaces[e].toXYZ),o.applyMatrix3(this.spaces[i].fromXYZ)),this.spaces[i].transfer===qe&&(o.r=bo(o.r),o.g=bo(o.g),o.b=bo(o.b))),o},fromWorkingColorSpace:function(o,e){return this.convert(o,this.workingColorSpace,e)},toWorkingColorSpace:function(o,e){return this.convert(o,e,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Ba?tf:this.spaces[o].transfer},getLuminanceCoefficients:function(o,e=this.workingColorSpace){return o.fromArray(this.spaces[e].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,e,i){return o.copy(this.spaces[e].toXYZ).multiply(this.spaces[i].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}};function Xa(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function bo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}const sx=[.64,.33,.3,.6,.15,.06],rx=[.2126,.7152,.0722],ox=[.3127,.329],lx=new ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cx=new ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ne.define({[dr]:{primaries:sx,whitePoint:ox,transfer:tf,toXYZ:lx,fromXYZ:cx,luminanceCoefficients:rx,workingColorSpaceConfig:{unpackColorSpace:Ii},outputColorSpaceConfig:{drawingBufferColorSpace:Ii}},[Ii]:{primaries:sx,whitePoint:ox,transfer:qe,toXYZ:lx,fromXYZ:cx,luminanceCoefficients:rx,outputColorSpaceConfig:{drawingBufferColorSpace:Ii}}});let no;class ib{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{no===void 0&&(no=Zu("canvas")),no.width=e.width,no.height=e.height;const s=no.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=no}return i.width>2048||i.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),i.toDataURL("image/jpeg",.6)):i.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Zu("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),u=l.data;for(let h=0;h<u.length;h++)u[h]=Xa(u[h]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Xa(i[s]/255)*255):i[s]=Xa(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ab=0;class Uy{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ab++}),this.uuid=Gl(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let u;if(Array.isArray(l)){u=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?u.push(Hd(l[h].image)):u.push(Hd(l[h]))}else u=Hd(l);s.url=u}return i||(e.images[this.uuid]=s),s}}function Hd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?ib.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let sb=0;class kn extends No{constructor(e=kn.DEFAULT_IMAGE,i=kn.DEFAULT_MAPPING,s=Ha,l=Ha,u=$n,h=ha,d=bi,p=qa,m=kn.DEFAULT_ANISOTROPY,_=Ba){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sb++}),this.uuid=Gl(),this.name="",this.source=new Uy(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=u,this.minFilter=h,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=p,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_y)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ap:e.x=e.x-Math.floor(e.x);break;case Ha:e.x=e.x<0?0:1;break;case wp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ap:e.y=e.y-Math.floor(e.y);break;case Ha:e.y=e.y<0?0:1;break;case wp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=_y;kn.DEFAULT_ANISOTROPY=1;class Oe{constructor(e=0,i=0,s=0,l=1){Oe.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,u=this.w,h=e.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*u,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*u,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*u,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*u,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,u;const p=e.elements,m=p[0],_=p[4],v=p[8],y=p[1],S=p[5],E=p[9],T=p[2],M=p[6],x=p[10];if(Math.abs(_-y)<.01&&Math.abs(v-T)<.01&&Math.abs(E-M)<.01){if(Math.abs(_+y)<.1&&Math.abs(v+T)<.1&&Math.abs(E+M)<.1&&Math.abs(m+S+x-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const L=(m+1)/2,C=(S+1)/2,q=(x+1)/2,P=(_+y)/4,z=(v+T)/4,F=(E+M)/4;return L>C&&L>q?L<.01?(s=0,l=.707106781,u=.707106781):(s=Math.sqrt(L),l=P/s,u=z/s):C>q?C<.01?(s=.707106781,l=0,u=.707106781):(l=Math.sqrt(C),s=P/l,u=F/l):q<.01?(s=.707106781,l=.707106781,u=0):(u=Math.sqrt(q),s=z/u,l=F/u),this.set(s,l,u,i),this}let N=Math.sqrt((M-E)*(M-E)+(v-T)*(v-T)+(y-_)*(y-_));return Math.abs(N)<.001&&(N=1),this.x=(M-E)/N,this.y=(v-T)/N,this.z=(y-_)/N,this.w=Math.acos((m+S+x-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this.z=Math.max(e.z,Math.min(i.z,this.z)),this.w=Math.max(e.w,Math.min(i.w,this.w)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this.z=Math.max(e,Math.min(i,this.z)),this.w=Math.max(e,Math.min(i,this.w)),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class rb extends No{constructor(e=1,i=1,s={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=1,this.scissor=new Oe(0,0,e,i),this.scissorTest=!1,this.viewport=new Oe(0,0,e,i);const l={width:e,height:i,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const u=new kn(l,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);u.flipY=!1,u.generateMipmaps=s.generateMipmaps,u.internalFormat=s.internalFormat,this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=u.clone(),this.textures[d].isRenderTargetTexture=!0;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,u=this.textures.length;l<u;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let s=0,l=e.textures.length;s<l;s++)this.textures[s]=e.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0;const i=Object.assign({},e.texture.image);return this.texture.source=new Uy(i),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class li extends rb{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class Ly extends kn{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Ti,this.minFilter=Ti,this.wrapR=Ha,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ob extends kn{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Ti,this.minFilter=Ti,this.wrapR=Ha,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Oo{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,u,h,d){let p=s[l+0],m=s[l+1],_=s[l+2],v=s[l+3];const y=u[h+0],S=u[h+1],E=u[h+2],T=u[h+3];if(d===0){e[i+0]=p,e[i+1]=m,e[i+2]=_,e[i+3]=v;return}if(d===1){e[i+0]=y,e[i+1]=S,e[i+2]=E,e[i+3]=T;return}if(v!==T||p!==y||m!==S||_!==E){let M=1-d;const x=p*y+m*S+_*E+v*T,N=x>=0?1:-1,L=1-x*x;if(L>Number.EPSILON){const q=Math.sqrt(L),P=Math.atan2(q,x*N);M=Math.sin(M*P)/q,d=Math.sin(d*P)/q}const C=d*N;if(p=p*M+y*C,m=m*M+S*C,_=_*M+E*C,v=v*M+T*C,M===1-d){const q=1/Math.sqrt(p*p+m*m+_*_+v*v);p*=q,m*=q,_*=q,v*=q}}e[i]=p,e[i+1]=m,e[i+2]=_,e[i+3]=v}static multiplyQuaternionsFlat(e,i,s,l,u,h){const d=s[l],p=s[l+1],m=s[l+2],_=s[l+3],v=u[h],y=u[h+1],S=u[h+2],E=u[h+3];return e[i]=d*E+_*v+p*S-m*y,e[i+1]=p*E+_*y+m*v-d*S,e[i+2]=m*E+_*S+d*y-p*v,e[i+3]=_*E-d*v-p*y-m*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,u=e._z,h=e._order,d=Math.cos,p=Math.sin,m=d(s/2),_=d(l/2),v=d(u/2),y=p(s/2),S=p(l/2),E=p(u/2);switch(h){case"XYZ":this._x=y*_*v+m*S*E,this._y=m*S*v-y*_*E,this._z=m*_*E+y*S*v,this._w=m*_*v-y*S*E;break;case"YXZ":this._x=y*_*v+m*S*E,this._y=m*S*v-y*_*E,this._z=m*_*E-y*S*v,this._w=m*_*v+y*S*E;break;case"ZXY":this._x=y*_*v-m*S*E,this._y=m*S*v+y*_*E,this._z=m*_*E+y*S*v,this._w=m*_*v-y*S*E;break;case"ZYX":this._x=y*_*v-m*S*E,this._y=m*S*v+y*_*E,this._z=m*_*E-y*S*v,this._w=m*_*v+y*S*E;break;case"YZX":this._x=y*_*v+m*S*E,this._y=m*S*v+y*_*E,this._z=m*_*E-y*S*v,this._w=m*_*v-y*S*E;break;case"XZY":this._x=y*_*v-m*S*E,this._y=m*S*v-y*_*E,this._z=m*_*E+y*S*v,this._w=m*_*v+y*S*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],u=i[8],h=i[1],d=i[5],p=i[9],m=i[2],_=i[6],v=i[10],y=s+d+v;if(y>0){const S=.5/Math.sqrt(y+1);this._w=.25/S,this._x=(_-p)*S,this._y=(u-m)*S,this._z=(h-l)*S}else if(s>d&&s>v){const S=2*Math.sqrt(1+s-d-v);this._w=(_-p)/S,this._x=.25*S,this._y=(l+h)/S,this._z=(u+m)/S}else if(d>v){const S=2*Math.sqrt(1+d-s-v);this._w=(u-m)/S,this._x=(l+h)/S,this._y=.25*S,this._z=(p+_)/S}else{const S=2*Math.sqrt(1+v-s-d);this._w=(h-l)/S,this._x=(u+m)/S,this._y=(p+_)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Hn(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,u=e._z,h=e._w,d=i._x,p=i._y,m=i._z,_=i._w;return this._x=s*_+h*d+l*m-u*p,this._y=l*_+h*p+u*d-s*m,this._z=u*_+h*m+s*p-l*d,this._w=h*_-s*d-l*p-u*m,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,l=this._y,u=this._z,h=this._w;let d=h*e._w+s*e._x+l*e._y+u*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=s,this._y=l,this._z=u,this;const p=1-d*d;if(p<=Number.EPSILON){const S=1-i;return this._w=S*h+i*this._w,this._x=S*s+i*this._x,this._y=S*l+i*this._y,this._z=S*u+i*this._z,this.normalize(),this}const m=Math.sqrt(p),_=Math.atan2(m,d),v=Math.sin((1-i)*_)/m,y=Math.sin(i*_)/m;return this._w=h*v+this._w*y,this._x=s*v+this._x*y,this._y=l*v+this._y*y,this._z=u*v+this._z*y,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),u=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),u*Math.sin(i),u*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Q{constructor(e=0,i=0,s=0){Q.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(ux.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(ux.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[3]*s+u[6]*l,this.y=u[1]*i+u[4]*s+u[7]*l,this.z=u[2]*i+u[5]*s+u[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,u=e.elements,h=1/(u[3]*i+u[7]*s+u[11]*l+u[15]);return this.x=(u[0]*i+u[4]*s+u[8]*l+u[12])*h,this.y=(u[1]*i+u[5]*s+u[9]*l+u[13])*h,this.z=(u[2]*i+u[6]*s+u[10]*l+u[14])*h,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,u=e.x,h=e.y,d=e.z,p=e.w,m=2*(h*l-d*s),_=2*(d*i-u*l),v=2*(u*s-h*i);return this.x=i+p*m+h*v-d*_,this.y=s+p*_+d*m-u*v,this.z=l+p*v+u*_-h*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[4]*s+u[8]*l,this.y=u[1]*i+u[5]*s+u[9]*l,this.z=u[2]*i+u[6]*s+u[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this.z=Math.max(e.z,Math.min(i.z,this.z)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this.z=Math.max(e,Math.min(i,this.z)),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,u=e.z,h=i.x,d=i.y,p=i.z;return this.x=l*p-u*d,this.y=u*h-s*p,this.z=s*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Vd.copy(this).projectOnVector(e),this.sub(Vd)}reflect(e){return this.sub(Vd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Hn(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Vd=new Q,ux=new Oo;class pr{constructor(e=new Q(1/0,1/0,1/0),i=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(Xi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(Xi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=Xi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const u=s.getAttribute("position");if(i===!0&&u!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=u.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Xi):Xi.fromBufferAttribute(u,h),Xi.applyMatrix4(e.matrixWorld),this.expandByPoint(Xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pu.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),pu.copy(s.boundingBox)),pu.applyMatrix4(e.matrixWorld),this.union(pu)}const l=e.children;for(let u=0,h=l.length;u<h;u++)this.expandByObject(l[u],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xi),Xi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Nl),mu.subVectors(this.max,Nl),io.subVectors(e.a,Nl),ao.subVectors(e.b,Nl),so.subVectors(e.c,Nl),bs.subVectors(ao,io),Ts.subVectors(so,ao),nr.subVectors(io,so);let i=[0,-bs.z,bs.y,0,-Ts.z,Ts.y,0,-nr.z,nr.y,bs.z,0,-bs.x,Ts.z,0,-Ts.x,nr.z,0,-nr.x,-bs.y,bs.x,0,-Ts.y,Ts.x,0,-nr.y,nr.x,0];return!Gd(i,io,ao,so,mu)||(i=[1,0,0,0,1,0,0,0,1],!Gd(i,io,ao,so,mu))?!1:(vu.crossVectors(bs,Ts),i=[vu.x,vu.y,vu.z],Gd(i,io,ao,so,mu))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ua[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ua[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ua[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ua[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ua[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ua[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ua[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ua[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ua),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ua=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],Xi=new Q,pu=new pr,io=new Q,ao=new Q,so=new Q,bs=new Q,Ts=new Q,nr=new Q,Nl=new Q,mu=new Q,vu=new Q,ir=new Q;function Gd(o,e,i,s,l){for(let u=0,h=o.length-3;u<=h;u+=3){ir.fromArray(o,u);const d=l.x*Math.abs(ir.x)+l.y*Math.abs(ir.y)+l.z*Math.abs(ir.z),p=e.dot(ir),m=i.dot(ir),_=s.dot(ir);if(Math.max(-Math.max(p,m,_),Math.min(p,m,_))>d)return!1}return!0}const lb=new pr,Ol=new Q,kd=new Q;class zo{constructor(e=new Q,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):lb.setFromPoints(e).getCenter(s);let l=0;for(let u=0,h=e.length;u<h;u++)l=Math.max(l,s.distanceToSquared(e[u]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ol.subVectors(e,this.center);const i=Ol.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(Ol,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ol.copy(e.center).add(kd)),this.expandByPoint(Ol.copy(e.center).sub(kd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const La=new Q,Xd=new Q,gu=new Q,As=new Q,Wd=new Q,_u=new Q,qd=new Q;class Sm{constructor(e=new Q,i=new Q(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,La)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=La.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(La.copy(this.origin).addScaledVector(this.direction,i),La.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){Xd.copy(e).add(i).multiplyScalar(.5),gu.copy(i).sub(e).normalize(),As.copy(this.origin).sub(Xd);const u=e.distanceTo(i)*.5,h=-this.direction.dot(gu),d=As.dot(this.direction),p=-As.dot(gu),m=As.lengthSq(),_=Math.abs(1-h*h);let v,y,S,E;if(_>0)if(v=h*p-d,y=h*d-p,E=u*_,v>=0)if(y>=-E)if(y<=E){const T=1/_;v*=T,y*=T,S=v*(v+h*y+2*d)+y*(h*v+y+2*p)+m}else y=u,v=Math.max(0,-(h*y+d)),S=-v*v+y*(y+2*p)+m;else y=-u,v=Math.max(0,-(h*y+d)),S=-v*v+y*(y+2*p)+m;else y<=-E?(v=Math.max(0,-(-h*u+d)),y=v>0?-u:Math.min(Math.max(-u,-p),u),S=-v*v+y*(y+2*p)+m):y<=E?(v=0,y=Math.min(Math.max(-u,-p),u),S=y*(y+2*p)+m):(v=Math.max(0,-(h*u+d)),y=v>0?u:Math.min(Math.max(-u,-p),u),S=-v*v+y*(y+2*p)+m);else y=h>0?-u:u,v=Math.max(0,-(h*y+d)),S=-v*v+y*(y+2*p)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,v),l&&l.copy(Xd).addScaledVector(gu,y),S}intersectSphere(e,i){La.subVectors(e.center,this.origin);const s=La.dot(this.direction),l=La.dot(La)-s*s,u=e.radius*e.radius;if(l>u)return null;const h=Math.sqrt(u-l),d=s-h,p=s+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,u,h,d,p;const m=1/this.direction.x,_=1/this.direction.y,v=1/this.direction.z,y=this.origin;return m>=0?(s=(e.min.x-y.x)*m,l=(e.max.x-y.x)*m):(s=(e.max.x-y.x)*m,l=(e.min.x-y.x)*m),_>=0?(u=(e.min.y-y.y)*_,h=(e.max.y-y.y)*_):(u=(e.max.y-y.y)*_,h=(e.min.y-y.y)*_),s>h||u>l||((u>s||isNaN(s))&&(s=u),(h<l||isNaN(l))&&(l=h),v>=0?(d=(e.min.z-y.z)*v,p=(e.max.z-y.z)*v):(d=(e.max.z-y.z)*v,p=(e.min.z-y.z)*v),s>p||d>l)||((d>s||s!==s)&&(s=d),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,La)!==null}intersectTriangle(e,i,s,l,u){Wd.subVectors(i,e),_u.subVectors(s,e),qd.crossVectors(Wd,_u);let h=this.direction.dot(qd),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;As.subVectors(this.origin,e);const p=d*this.direction.dot(_u.crossVectors(As,_u));if(p<0)return null;const m=d*this.direction.dot(Wd.cross(As));if(m<0||p+m>h)return null;const _=-d*As.dot(qd);return _<0?null:this.at(_/h,u)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Se{constructor(e,i,s,l,u,h,d,p,m,_,v,y,S,E,T,M){Se.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,u,h,d,p,m,_,v,y,S,E,T,M)}set(e,i,s,l,u,h,d,p,m,_,v,y,S,E,T,M){const x=this.elements;return x[0]=e,x[4]=i,x[8]=s,x[12]=l,x[1]=u,x[5]=h,x[9]=d,x[13]=p,x[2]=m,x[6]=_,x[10]=v,x[14]=y,x[3]=S,x[7]=E,x[11]=T,x[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Se().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,l=1/ro.setFromMatrixColumn(e,0).length(),u=1/ro.setFromMatrixColumn(e,1).length(),h=1/ro.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*u,i[5]=s[5]*u,i[6]=s[6]*u,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,u=e.z,h=Math.cos(s),d=Math.sin(s),p=Math.cos(l),m=Math.sin(l),_=Math.cos(u),v=Math.sin(u);if(e.order==="XYZ"){const y=h*_,S=h*v,E=d*_,T=d*v;i[0]=p*_,i[4]=-p*v,i[8]=m,i[1]=S+E*m,i[5]=y-T*m,i[9]=-d*p,i[2]=T-y*m,i[6]=E+S*m,i[10]=h*p}else if(e.order==="YXZ"){const y=p*_,S=p*v,E=m*_,T=m*v;i[0]=y+T*d,i[4]=E*d-S,i[8]=h*m,i[1]=h*v,i[5]=h*_,i[9]=-d,i[2]=S*d-E,i[6]=T+y*d,i[10]=h*p}else if(e.order==="ZXY"){const y=p*_,S=p*v,E=m*_,T=m*v;i[0]=y-T*d,i[4]=-h*v,i[8]=E+S*d,i[1]=S+E*d,i[5]=h*_,i[9]=T-y*d,i[2]=-h*m,i[6]=d,i[10]=h*p}else if(e.order==="ZYX"){const y=h*_,S=h*v,E=d*_,T=d*v;i[0]=p*_,i[4]=E*m-S,i[8]=y*m+T,i[1]=p*v,i[5]=T*m+y,i[9]=S*m-E,i[2]=-m,i[6]=d*p,i[10]=h*p}else if(e.order==="YZX"){const y=h*p,S=h*m,E=d*p,T=d*m;i[0]=p*_,i[4]=T-y*v,i[8]=E*v+S,i[1]=v,i[5]=h*_,i[9]=-d*_,i[2]=-m*_,i[6]=S*v+E,i[10]=y-T*v}else if(e.order==="XZY"){const y=h*p,S=h*m,E=d*p,T=d*m;i[0]=p*_,i[4]=-v,i[8]=m*_,i[1]=y*v+T,i[5]=h*_,i[9]=S*v-E,i[2]=E*v-S,i[6]=d*_,i[10]=T*v+y}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cb,e,ub)}lookAt(e,i,s){const l=this.elements;return Si.subVectors(e,i),Si.lengthSq()===0&&(Si.z=1),Si.normalize(),ws.crossVectors(s,Si),ws.lengthSq()===0&&(Math.abs(s.z)===1?Si.x+=1e-4:Si.z+=1e-4,Si.normalize(),ws.crossVectors(s,Si)),ws.normalize(),xu.crossVectors(Si,ws),l[0]=ws.x,l[4]=xu.x,l[8]=Si.x,l[1]=ws.y,l[5]=xu.y,l[9]=Si.y,l[2]=ws.z,l[6]=xu.z,l[10]=Si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,u=this.elements,h=s[0],d=s[4],p=s[8],m=s[12],_=s[1],v=s[5],y=s[9],S=s[13],E=s[2],T=s[6],M=s[10],x=s[14],N=s[3],L=s[7],C=s[11],q=s[15],P=l[0],z=l[4],F=l[8],R=l[12],A=l[1],I=l[5],rt=l[9],it=l[13],vt=l[2],ht=l[6],X=l[10],nt=l[14],Y=l[3],_t=l[7],Mt=l[11],Ut=l[15];return u[0]=h*P+d*A+p*vt+m*Y,u[4]=h*z+d*I+p*ht+m*_t,u[8]=h*F+d*rt+p*X+m*Mt,u[12]=h*R+d*it+p*nt+m*Ut,u[1]=_*P+v*A+y*vt+S*Y,u[5]=_*z+v*I+y*ht+S*_t,u[9]=_*F+v*rt+y*X+S*Mt,u[13]=_*R+v*it+y*nt+S*Ut,u[2]=E*P+T*A+M*vt+x*Y,u[6]=E*z+T*I+M*ht+x*_t,u[10]=E*F+T*rt+M*X+x*Mt,u[14]=E*R+T*it+M*nt+x*Ut,u[3]=N*P+L*A+C*vt+q*Y,u[7]=N*z+L*I+C*ht+q*_t,u[11]=N*F+L*rt+C*X+q*Mt,u[15]=N*R+L*it+C*nt+q*Ut,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],u=e[12],h=e[1],d=e[5],p=e[9],m=e[13],_=e[2],v=e[6],y=e[10],S=e[14],E=e[3],T=e[7],M=e[11],x=e[15];return E*(+u*p*v-l*m*v-u*d*y+s*m*y+l*d*S-s*p*S)+T*(+i*p*S-i*m*y+u*h*y-l*h*S+l*m*_-u*p*_)+M*(+i*m*v-i*d*S-u*h*v+s*h*S+u*d*_-s*m*_)+x*(-l*d*_-i*p*v+i*d*y+l*h*v-s*h*y+s*p*_)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],h=e[4],d=e[5],p=e[6],m=e[7],_=e[8],v=e[9],y=e[10],S=e[11],E=e[12],T=e[13],M=e[14],x=e[15],N=v*M*m-T*y*m+T*p*S-d*M*S-v*p*x+d*y*x,L=E*y*m-_*M*m-E*p*S+h*M*S+_*p*x-h*y*x,C=_*T*m-E*v*m+E*d*S-h*T*S-_*d*x+h*v*x,q=E*v*p-_*T*p-E*d*y+h*T*y+_*d*M-h*v*M,P=i*N+s*L+l*C+u*q;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/P;return e[0]=N*z,e[1]=(T*y*u-v*M*u-T*l*S+s*M*S+v*l*x-s*y*x)*z,e[2]=(d*M*u-T*p*u+T*l*m-s*M*m-d*l*x+s*p*x)*z,e[3]=(v*p*u-d*y*u-v*l*m+s*y*m+d*l*S-s*p*S)*z,e[4]=L*z,e[5]=(_*M*u-E*y*u+E*l*S-i*M*S-_*l*x+i*y*x)*z,e[6]=(E*p*u-h*M*u-E*l*m+i*M*m+h*l*x-i*p*x)*z,e[7]=(h*y*u-_*p*u+_*l*m-i*y*m-h*l*S+i*p*S)*z,e[8]=C*z,e[9]=(E*v*u-_*T*u-E*s*S+i*T*S+_*s*x-i*v*x)*z,e[10]=(h*T*u-E*d*u+E*s*m-i*T*m-h*s*x+i*d*x)*z,e[11]=(_*d*u-h*v*u-_*s*m+i*v*m+h*s*S-i*d*S)*z,e[12]=q*z,e[13]=(_*T*l-E*v*l+E*s*y-i*T*y-_*s*M+i*v*M)*z,e[14]=(E*d*l-h*T*l-E*s*p+i*T*p+h*s*M-i*d*M)*z,e[15]=(h*v*l-_*d*l+_*s*p-i*v*p-h*s*y+i*d*y)*z,this}scale(e){const i=this.elements,s=e.x,l=e.y,u=e.z;return i[0]*=s,i[4]*=l,i[8]*=u,i[1]*=s,i[5]*=l,i[9]*=u,i[2]*=s,i[6]*=l,i[10]*=u,i[3]*=s,i[7]*=l,i[11]*=u,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),u=1-s,h=e.x,d=e.y,p=e.z,m=u*h,_=u*d;return this.set(m*h+s,m*d-l*p,m*p+l*d,0,m*d+l*p,_*d+s,_*p-l*h,0,m*p-l*d,_*p+l*h,u*p*p+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,u,h){return this.set(1,s,u,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,u=i._x,h=i._y,d=i._z,p=i._w,m=u+u,_=h+h,v=d+d,y=u*m,S=u*_,E=u*v,T=h*_,M=h*v,x=d*v,N=p*m,L=p*_,C=p*v,q=s.x,P=s.y,z=s.z;return l[0]=(1-(T+x))*q,l[1]=(S+C)*q,l[2]=(E-L)*q,l[3]=0,l[4]=(S-C)*P,l[5]=(1-(y+x))*P,l[6]=(M+N)*P,l[7]=0,l[8]=(E+L)*z,l[9]=(M-N)*z,l[10]=(1-(y+T))*z,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;let u=ro.set(l[0],l[1],l[2]).length();const h=ro.set(l[4],l[5],l[6]).length(),d=ro.set(l[8],l[9],l[10]).length();this.determinant()<0&&(u=-u),e.x=l[12],e.y=l[13],e.z=l[14],Wi.copy(this);const m=1/u,_=1/h,v=1/d;return Wi.elements[0]*=m,Wi.elements[1]*=m,Wi.elements[2]*=m,Wi.elements[4]*=_,Wi.elements[5]*=_,Wi.elements[6]*=_,Wi.elements[8]*=v,Wi.elements[9]*=v,Wi.elements[10]*=v,i.setFromRotationMatrix(Wi),s.x=u,s.y=h,s.z=d,this}makePerspective(e,i,s,l,u,h,d=Va){const p=this.elements,m=2*u/(i-e),_=2*u/(s-l),v=(i+e)/(i-e),y=(s+l)/(s-l);let S,E;if(d===Va)S=-(h+u)/(h-u),E=-2*h*u/(h-u);else if(d===ju)S=-h/(h-u),E=-h*u/(h-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=m,p[4]=0,p[8]=v,p[12]=0,p[1]=0,p[5]=_,p[9]=y,p[13]=0,p[2]=0,p[6]=0,p[10]=S,p[14]=E,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,s,l,u,h,d=Va){const p=this.elements,m=1/(i-e),_=1/(s-l),v=1/(h-u),y=(i+e)*m,S=(s+l)*_;let E,T;if(d===Va)E=(h+u)*v,T=-2*v;else if(d===ju)E=u*v,T=-1*v;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=2*m,p[4]=0,p[8]=0,p[12]=-y,p[1]=0,p[5]=2*_,p[9]=0,p[13]=-S,p[2]=0,p[6]=0,p[10]=T,p[14]=-E,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const ro=new Q,Wi=new Se,cb=new Q(0,0,0),ub=new Q(1,1,1),ws=new Q,xu=new Q,Si=new Q,fx=new Se,hx=new Oo;class Zi{constructor(e=0,i=0,s=0,l=Zi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,u=l[0],h=l[4],d=l[8],p=l[1],m=l[5],_=l[9],v=l[2],y=l[6],S=l[10];switch(i){case"XYZ":this._y=Math.asin(Hn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-_,S),this._z=Math.atan2(-h,u)):(this._x=Math.atan2(y,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Hn(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(d,S),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-v,u),this._z=0);break;case"ZXY":this._x=Math.asin(Hn(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-v,S),this._z=Math.atan2(-h,m)):(this._y=0,this._z=Math.atan2(p,u));break;case"ZYX":this._y=Math.asin(-Hn(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(y,S),this._z=Math.atan2(p,u)):(this._x=0,this._z=Math.atan2(-h,m));break;case"YZX":this._z=Math.asin(Hn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-_,m),this._y=Math.atan2(-v,u)):(this._x=0,this._y=Math.atan2(d,S));break;case"XZY":this._z=Math.asin(-Hn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(y,m),this._y=Math.atan2(d,u)):(this._x=Math.atan2(-_,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return fx.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fx,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return hx.setFromEuler(this),this.setFromQuaternion(hx,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Zi.DEFAULT_ORDER="XYZ";class Mm{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let fb=0;const dx=new Q,oo=new Oo,Na=new Se,yu=new Q,zl=new Q,hb=new Q,db=new Oo,px=new Q(1,0,0),mx=new Q(0,1,0),vx=new Q(0,0,1),gx={type:"added"},pb={type:"removed"},lo={type:"childadded",child:null},Yd={type:"childremoved",child:null};class An extends No{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fb++}),this.uuid=Gl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=An.DEFAULT_UP.clone();const e=new Q,i=new Zi,s=new Oo,l=new Q(1,1,1);function u(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(u),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Se},normalMatrix:{value:new ve}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=An.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return oo.setFromAxisAngle(e,i),this.quaternion.multiply(oo),this}rotateOnWorldAxis(e,i){return oo.setFromAxisAngle(e,i),this.quaternion.premultiply(oo),this}rotateX(e){return this.rotateOnAxis(px,e)}rotateY(e){return this.rotateOnAxis(mx,e)}rotateZ(e){return this.rotateOnAxis(vx,e)}translateOnAxis(e,i){return dx.copy(e).applyQuaternion(this.quaternion),this.position.add(dx.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(px,e)}translateY(e){return this.translateOnAxis(mx,e)}translateZ(e){return this.translateOnAxis(vx,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Na.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?yu.copy(e):yu.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),zl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Na.lookAt(zl,yu,this.up):Na.lookAt(yu,zl,this.up),this.quaternion.setFromRotationMatrix(Na),l&&(Na.extractRotation(l.matrixWorld),oo.setFromRotationMatrix(Na),this.quaternion.premultiply(oo.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gx),lo.child=e,this.dispatchEvent(lo),lo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(pb),Yd.child=e,this.dispatchEvent(Yd),Yd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Na.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Na.multiply(e.parent.matrixWorld)),e.applyMatrix4(Na),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gx),lo.child=e,this.dispatchEvent(lo),lo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let u=0,h=l.length;u<h;u++)l[u].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zl,e,hb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zl,db,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let u=0,h=l.length;u<h;u++)l[u].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function u(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=u(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let m=0,_=p.length;m<_;m++){const v=p[m];u(e.shapes,v)}else u(e.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,m=this.material.length;p<m;p++)d.push(u(e.materials,this.material[p]));l.material=d}else l.material=u(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];l.animations.push(u(e.animations,p))}}if(i){const d=h(e.geometries),p=h(e.materials),m=h(e.textures),_=h(e.images),v=h(e.shapes),y=h(e.skeletons),S=h(e.animations),E=h(e.nodes);d.length>0&&(s.geometries=d),p.length>0&&(s.materials=p),m.length>0&&(s.textures=m),_.length>0&&(s.images=_),v.length>0&&(s.shapes=v),y.length>0&&(s.skeletons=y),S.length>0&&(s.animations=S),E.length>0&&(s.nodes=E)}return s.object=l,s;function h(d){const p=[];for(const m in d){const _=d[m];delete _.metadata,p.push(_)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}An.DEFAULT_UP=new Q(0,1,0);An.DEFAULT_MATRIX_AUTO_UPDATE=!0;An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const qi=new Q,Oa=new Q,jd=new Q,za=new Q,co=new Q,uo=new Q,_x=new Q,Zd=new Q,Kd=new Q,Qd=new Q,Jd=new Oe,$d=new Oe,tp=new Oe;class ji{constructor(e=new Q,i=new Q,s=new Q){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),qi.subVectors(e,i),l.cross(qi);const u=l.lengthSq();return u>0?l.multiplyScalar(1/Math.sqrt(u)):l.set(0,0,0)}static getBarycoord(e,i,s,l,u){qi.subVectors(l,i),Oa.subVectors(s,i),jd.subVectors(e,i);const h=qi.dot(qi),d=qi.dot(Oa),p=qi.dot(jd),m=Oa.dot(Oa),_=Oa.dot(jd),v=h*m-d*d;if(v===0)return u.set(0,0,0),null;const y=1/v,S=(m*p-d*_)*y,E=(h*_-d*p)*y;return u.set(1-S-E,E,S)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,za)===null?!1:za.x>=0&&za.y>=0&&za.x+za.y<=1}static getInterpolation(e,i,s,l,u,h,d,p){return this.getBarycoord(e,i,s,l,za)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(u,za.x),p.addScaledVector(h,za.y),p.addScaledVector(d,za.z),p)}static getInterpolatedAttribute(e,i,s,l,u,h){return Jd.setScalar(0),$d.setScalar(0),tp.setScalar(0),Jd.fromBufferAttribute(e,i),$d.fromBufferAttribute(e,s),tp.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector(Jd,u.x),h.addScaledVector($d,u.y),h.addScaledVector(tp,u.z),h}static isFrontFacing(e,i,s,l){return qi.subVectors(s,i),Oa.subVectors(e,i),qi.cross(Oa).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qi.subVectors(this.c,this.b),Oa.subVectors(this.a,this.b),qi.cross(Oa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ji.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return ji.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,u){return ji.getInterpolation(e,this.a,this.b,this.c,i,s,l,u)}containsPoint(e){return ji.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ji.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,u=this.c;let h,d;co.subVectors(l,s),uo.subVectors(u,s),Zd.subVectors(e,s);const p=co.dot(Zd),m=uo.dot(Zd);if(p<=0&&m<=0)return i.copy(s);Kd.subVectors(e,l);const _=co.dot(Kd),v=uo.dot(Kd);if(_>=0&&v<=_)return i.copy(l);const y=p*v-_*m;if(y<=0&&p>=0&&_<=0)return h=p/(p-_),i.copy(s).addScaledVector(co,h);Qd.subVectors(e,u);const S=co.dot(Qd),E=uo.dot(Qd);if(E>=0&&S<=E)return i.copy(u);const T=S*m-p*E;if(T<=0&&m>=0&&E<=0)return d=m/(m-E),i.copy(s).addScaledVector(uo,d);const M=_*E-S*v;if(M<=0&&v-_>=0&&S-E>=0)return _x.subVectors(u,l),d=(v-_)/(v-_+(S-E)),i.copy(l).addScaledVector(_x,d);const x=1/(M+T+y);return h=T*x,d=y*x,i.copy(s).addScaledVector(co,h).addScaledVector(uo,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Ny={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rs={h:0,s:0,l:0},Su={h:0,s:0,l:0};function ep(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class _e{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Ii){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ne.toWorkingColorSpace(this,i),this}setRGB(e,i,s,l=Ne.workingColorSpace){return this.r=e,this.g=i,this.b=s,Ne.toWorkingColorSpace(this,l),this}setHSL(e,i,s,l=Ne.workingColorSpace){if(e=JE(e,1),i=Hn(i,0,1),s=Hn(s,0,1),i===0)this.r=this.g=this.b=s;else{const u=s<=.5?s*(1+i):s+i-s*i,h=2*s-u;this.r=ep(h,u,e+1/3),this.g=ep(h,u,e),this.b=ep(h,u,e-1/3)}return Ne.toWorkingColorSpace(this,l),this}setStyle(e,i=Ii){function s(u){u!==void 0&&parseFloat(u)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let u;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,i);if(u=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(u[4]),this.setRGB(Math.min(100,parseInt(u[1],10))/100,Math.min(100,parseInt(u[2],10))/100,Math.min(100,parseInt(u[3],10))/100,i);break;case"hsl":case"hsla":if(u=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const u=l[1],h=u.length;if(h===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(u,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Ii){const s=Ny[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xa(e.r),this.g=Xa(e.g),this.b=Xa(e.b),this}copyLinearToSRGB(e){return this.r=bo(e.r),this.g=bo(e.g),this.b=bo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ii){return Ne.fromWorkingColorSpace(Fn.copy(this),e),Math.round(Hn(Fn.r*255,0,255))*65536+Math.round(Hn(Fn.g*255,0,255))*256+Math.round(Hn(Fn.b*255,0,255))}getHexString(e=Ii){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Ne.workingColorSpace){Ne.fromWorkingColorSpace(Fn.copy(this),i);const s=Fn.r,l=Fn.g,u=Fn.b,h=Math.max(s,l,u),d=Math.min(s,l,u);let p,m;const _=(d+h)/2;if(d===h)p=0,m=0;else{const v=h-d;switch(m=_<=.5?v/(h+d):v/(2-h-d),h){case s:p=(l-u)/v+(l<u?6:0);break;case l:p=(u-s)/v+2;break;case u:p=(s-l)/v+4;break}p/=6}return e.h=p,e.s=m,e.l=_,e}getRGB(e,i=Ne.workingColorSpace){return Ne.fromWorkingColorSpace(Fn.copy(this),i),e.r=Fn.r,e.g=Fn.g,e.b=Fn.b,e}getStyle(e=Ii){Ne.fromWorkingColorSpace(Fn.copy(this),e);const i=Fn.r,s=Fn.g,l=Fn.b;return e!==Ii?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(Rs),this.setHSL(Rs.h+e,Rs.s+i,Rs.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(Rs),e.getHSL(Su);const s=Bd(Rs.h,Su.h,i),l=Bd(Rs.s,Su.s,i),u=Bd(Rs.l,Su.l,i);return this.setHSL(s,l,u),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,u=e.elements;return this.r=u[0]*i+u[3]*s+u[6]*l,this.g=u[1]*i+u[4]*s+u[7]*l,this.b=u[2]*i+u[5]*s+u[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Fn=new _e;_e.NAMES=Ny;let mb=0;class Po extends No{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mb++}),this.uuid=Gl(),this.name="",this.blending=Mo,this.side=Wa,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gp,this.blendDst=To,this.blendEquation=ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=Ao,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ex,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=eo,this.stencilZFail=eo,this.stencilZPass=eo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==Mo&&(s.blending=this.blending),this.side!==Wa&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==gp&&(s.blendSrc=this.blendSrc),this.blendDst!==To&&(s.blendDst=this.blendDst),this.blendEquation!==ur&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==Ao&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ex&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==eo&&(s.stencilFail=this.stencilFail),this.stencilZFail!==eo&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==eo&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(u){const h=[];for(const d in u){const p=u[d];delete p.metadata,h.push(p)}return h}if(i){const u=l(e.textures),h=l(e.images);u.length>0&&(s.textures=u),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let u=0;u!==l;++u)s[u]=i[u].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Oy extends Po{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.combine=gy,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const hn=new Q,Mu=new ce;class Vn{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=nx,this.updateRanges=[],this.gpuType=da,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,u=this.itemSize;l<u;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)Mu.fromBufferAttribute(this,i),Mu.applyMatrix3(e),this.setXY(i,Mu.x,Mu.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)hn.fromBufferAttribute(this,i),hn.applyMatrix3(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)hn.fromBufferAttribute(this,i),hn.applyMatrix4(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)hn.fromBufferAttribute(this,i),hn.applyNormalMatrix(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)hn.fromBufferAttribute(this,i),hn.transformDirection(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=Ll(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=ri(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=Ll(i,this.array)),i}setX(e,i){return this.normalized&&(i=ri(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=Ll(i,this.array)),i}setY(e,i){return this.normalized&&(i=ri(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=Ll(i,this.array)),i}setZ(e,i){return this.normalized&&(i=ri(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=Ll(i,this.array)),i}setW(e,i){return this.normalized&&(i=ri(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=ri(i,this.array),s=ri(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=ri(i,this.array),s=ri(s,this.array),l=ri(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,u){return e*=this.itemSize,this.normalized&&(i=ri(i,this.array),s=ri(s,this.array),l=ri(l,this.array),u=ri(u,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=u,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==nx&&(e.usage=this.usage),e}}class zy extends Vn{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class Py extends Vn{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class Nn extends Vn{constructor(e,i,s){super(new Float32Array(e),i,s)}}let vb=0;const Pi=new Se,np=new An,fo=new Q,Mi=new pr,Pl=new pr,bn=new Q;class ci extends No{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vb++}),this.uuid=Gl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Dy(e)?Py:zy)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const u=new ve().getNormalMatrix(e);s.applyNormalMatrix(u),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Pi.makeRotationFromQuaternion(e),this.applyMatrix4(Pi),this}rotateX(e){return Pi.makeRotationX(e),this.applyMatrix4(Pi),this}rotateY(e){return Pi.makeRotationY(e),this.applyMatrix4(Pi),this}rotateZ(e){return Pi.makeRotationZ(e),this.applyMatrix4(Pi),this}translate(e,i,s){return Pi.makeTranslation(e,i,s),this.applyMatrix4(Pi),this}scale(e,i,s){return Pi.makeScale(e,i,s),this.applyMatrix4(Pi),this}lookAt(e){return np.lookAt(e),np.updateMatrix(),this.applyMatrix4(np.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fo).negate(),this.translate(fo.x,fo.y,fo.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,u=e.length;l<u;l++){const h=e[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new Nn(s,3))}else{for(let s=0,l=i.count;s<l;s++){const u=e[s];i.setXYZ(s,u.x,u.y,u.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pr);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const u=i[s];Mi.setFromBufferAttribute(u),this.morphTargetsRelative?(bn.addVectors(this.boundingBox.min,Mi.min),this.boundingBox.expandByPoint(bn),bn.addVectors(this.boundingBox.max,Mi.max),this.boundingBox.expandByPoint(bn)):(this.boundingBox.expandByPoint(Mi.min),this.boundingBox.expandByPoint(Mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zo);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(e){const s=this.boundingSphere.center;if(Mi.setFromBufferAttribute(e),i)for(let u=0,h=i.length;u<h;u++){const d=i[u];Pl.setFromBufferAttribute(d),this.morphTargetsRelative?(bn.addVectors(Mi.min,Pl.min),Mi.expandByPoint(bn),bn.addVectors(Mi.max,Pl.max),Mi.expandByPoint(bn)):(Mi.expandByPoint(Pl.min),Mi.expandByPoint(Pl.max))}Mi.getCenter(s);let l=0;for(let u=0,h=e.count;u<h;u++)bn.fromBufferAttribute(e,u),l=Math.max(l,s.distanceToSquared(bn));if(i)for(let u=0,h=i.length;u<h;u++){const d=i[u],p=this.morphTargetsRelative;for(let m=0,_=d.count;m<_;m++)bn.fromBufferAttribute(d,m),p&&(fo.fromBufferAttribute(e,m),bn.add(fo)),l=Math.max(l,s.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,u=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Vn(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],p=[];for(let F=0;F<s.count;F++)d[F]=new Q,p[F]=new Q;const m=new Q,_=new Q,v=new Q,y=new ce,S=new ce,E=new ce,T=new Q,M=new Q;function x(F,R,A){m.fromBufferAttribute(s,F),_.fromBufferAttribute(s,R),v.fromBufferAttribute(s,A),y.fromBufferAttribute(u,F),S.fromBufferAttribute(u,R),E.fromBufferAttribute(u,A),_.sub(m),v.sub(m),S.sub(y),E.sub(y);const I=1/(S.x*E.y-E.x*S.y);isFinite(I)&&(T.copy(_).multiplyScalar(E.y).addScaledVector(v,-S.y).multiplyScalar(I),M.copy(v).multiplyScalar(S.x).addScaledVector(_,-E.x).multiplyScalar(I),d[F].add(T),d[R].add(T),d[A].add(T),p[F].add(M),p[R].add(M),p[A].add(M))}let N=this.groups;N.length===0&&(N=[{start:0,count:e.count}]);for(let F=0,R=N.length;F<R;++F){const A=N[F],I=A.start,rt=A.count;for(let it=I,vt=I+rt;it<vt;it+=3)x(e.getX(it+0),e.getX(it+1),e.getX(it+2))}const L=new Q,C=new Q,q=new Q,P=new Q;function z(F){q.fromBufferAttribute(l,F),P.copy(q);const R=d[F];L.copy(R),L.sub(q.multiplyScalar(q.dot(R))).normalize(),C.crossVectors(P,R);const I=C.dot(p[F])<0?-1:1;h.setXYZW(F,L.x,L.y,L.z,I)}for(let F=0,R=N.length;F<R;++F){const A=N[F],I=A.start,rt=A.count;for(let it=I,vt=I+rt;it<vt;it+=3)z(e.getX(it+0)),z(e.getX(it+1)),z(e.getX(it+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Vn(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let y=0,S=s.count;y<S;y++)s.setXYZ(y,0,0,0);const l=new Q,u=new Q,h=new Q,d=new Q,p=new Q,m=new Q,_=new Q,v=new Q;if(e)for(let y=0,S=e.count;y<S;y+=3){const E=e.getX(y+0),T=e.getX(y+1),M=e.getX(y+2);l.fromBufferAttribute(i,E),u.fromBufferAttribute(i,T),h.fromBufferAttribute(i,M),_.subVectors(h,u),v.subVectors(l,u),_.cross(v),d.fromBufferAttribute(s,E),p.fromBufferAttribute(s,T),m.fromBufferAttribute(s,M),d.add(_),p.add(_),m.add(_),s.setXYZ(E,d.x,d.y,d.z),s.setXYZ(T,p.x,p.y,p.z),s.setXYZ(M,m.x,m.y,m.z)}else for(let y=0,S=i.count;y<S;y+=3)l.fromBufferAttribute(i,y+0),u.fromBufferAttribute(i,y+1),h.fromBufferAttribute(i,y+2),_.subVectors(h,u),v.subVectors(l,u),_.cross(v),s.setXYZ(y+0,_.x,_.y,_.z),s.setXYZ(y+1,_.x,_.y,_.z),s.setXYZ(y+2,_.x,_.y,_.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)bn.fromBufferAttribute(e,i),bn.normalize(),e.setXYZ(i,bn.x,bn.y,bn.z)}toNonIndexed(){function e(d,p){const m=d.array,_=d.itemSize,v=d.normalized,y=new m.constructor(p.length*_);let S=0,E=0;for(let T=0,M=p.length;T<M;T++){d.isInterleavedBufferAttribute?S=p[T]*d.data.stride+d.offset:S=p[T]*_;for(let x=0;x<_;x++)y[E++]=m[S++]}return new Vn(y,_,v)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new ci,s=this.index.array,l=this.attributes;for(const d in l){const p=l[d],m=e(p,s);i.setAttribute(d,m)}const u=this.morphAttributes;for(const d in u){const p=[],m=u[d];for(let _=0,v=m.length;_<v;_++){const y=m[_],S=e(y,s);p.push(S)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const m=h[d];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(e[m]=p[m]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const m=s[p];e.data.attributes[p]=m.toJSON(e.data)}const l={};let u=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],_=[];for(let v=0,y=m.length;v<y;v++){const S=m[v];_.push(S.toJSON(e.data))}_.length>0&&(l[p]=_,u=!0)}u&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone(i));const l=e.attributes;for(const m in l){const _=l[m];this.setAttribute(m,_.clone(i))}const u=e.morphAttributes;for(const m in u){const _=[],v=u[m];for(let y=0,S=v.length;y<S;y++)_.push(v[y].clone(i));this.morphAttributes[m]=_}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let m=0,_=h.length;m<_;m++){const v=h[m];this.addGroup(v.start,v.count,v.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const xx=new Se,ar=new Sm,Eu=new zo,yx=new Q,bu=new Q,Tu=new Q,Au=new Q,ip=new Q,wu=new Q,Sx=new Q,Ru=new Q;class Je extends An{constructor(e=new ci,i=new Oy){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,h=l.length;u<h;u++){const d=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=u}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,u=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(u&&d){wu.set(0,0,0);for(let p=0,m=u.length;p<m;p++){const _=d[p],v=u[p];_!==0&&(ip.fromBufferAttribute(v,e),h?wu.addScaledVector(ip,_):wu.addScaledVector(ip.sub(i),_))}i.add(wu)}return i}raycast(e,i){const s=this.geometry,l=this.material,u=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Eu.copy(s.boundingSphere),Eu.applyMatrix4(u),ar.copy(e.ray).recast(e.near),!(Eu.containsPoint(ar.origin)===!1&&(ar.intersectSphere(Eu,yx)===null||ar.origin.distanceToSquared(yx)>(e.far-e.near)**2))&&(xx.copy(u).invert(),ar.copy(e.ray).applyMatrix4(xx),!(s.boundingBox!==null&&ar.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,ar)))}_computeIntersections(e,i,s){let l;const u=this.geometry,h=this.material,d=u.index,p=u.attributes.position,m=u.attributes.uv,_=u.attributes.uv1,v=u.attributes.normal,y=u.groups,S=u.drawRange;if(d!==null)if(Array.isArray(h))for(let E=0,T=y.length;E<T;E++){const M=y[E],x=h[M.materialIndex],N=Math.max(M.start,S.start),L=Math.min(d.count,Math.min(M.start+M.count,S.start+S.count));for(let C=N,q=L;C<q;C+=3){const P=d.getX(C),z=d.getX(C+1),F=d.getX(C+2);l=Cu(this,x,e,s,m,_,v,P,z,F),l&&(l.faceIndex=Math.floor(C/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,S.start),T=Math.min(d.count,S.start+S.count);for(let M=E,x=T;M<x;M+=3){const N=d.getX(M),L=d.getX(M+1),C=d.getX(M+2);l=Cu(this,h,e,s,m,_,v,N,L,C),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(h))for(let E=0,T=y.length;E<T;E++){const M=y[E],x=h[M.materialIndex],N=Math.max(M.start,S.start),L=Math.min(p.count,Math.min(M.start+M.count,S.start+S.count));for(let C=N,q=L;C<q;C+=3){const P=C,z=C+1,F=C+2;l=Cu(this,x,e,s,m,_,v,P,z,F),l&&(l.faceIndex=Math.floor(C/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,S.start),T=Math.min(p.count,S.start+S.count);for(let M=E,x=T;M<x;M+=3){const N=M,L=M+1,C=M+2;l=Cu(this,h,e,s,m,_,v,N,L,C),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function gb(o,e,i,s,l,u,h,d){let p;if(e.side===Gn?p=s.intersectTriangle(h,u,l,!0,d):p=s.intersectTriangle(l,u,h,e.side===Wa,d),p===null)return null;Ru.copy(d),Ru.applyMatrix4(o.matrixWorld);const m=i.ray.origin.distanceTo(Ru);return m<i.near||m>i.far?null:{distance:m,point:Ru.clone(),object:o}}function Cu(o,e,i,s,l,u,h,d,p,m){o.getVertexPosition(d,bu),o.getVertexPosition(p,Tu),o.getVertexPosition(m,Au);const _=gb(o,e,i,s,bu,Tu,Au,Sx);if(_){const v=new Q;ji.getBarycoord(Sx,bu,Tu,Au,v),l&&(_.uv=ji.getInterpolatedAttribute(l,d,p,m,v,new ce)),u&&(_.uv1=ji.getInterpolatedAttribute(u,d,p,m,v,new ce)),h&&(_.normal=ji.getInterpolatedAttribute(h,d,p,m,v,new Q),_.normal.dot(s.direction)>0&&_.normal.multiplyScalar(-1));const y={a:d,b:p,c:m,normal:new Q,materialIndex:0};ji.getNormal(bu,Tu,Au,y.normal),_.face=y,_.barycoord=v}return _}class kl extends ci{constructor(e=1,i=1,s=1,l=1,u=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:u,depthSegments:h};const d=this;l=Math.floor(l),u=Math.floor(u),h=Math.floor(h);const p=[],m=[],_=[],v=[];let y=0,S=0;E("z","y","x",-1,-1,s,i,e,h,u,0),E("z","y","x",1,-1,s,i,-e,h,u,1),E("x","z","y",1,1,e,s,i,l,h,2),E("x","z","y",1,-1,e,s,-i,l,h,3),E("x","y","z",1,-1,e,i,s,l,u,4),E("x","y","z",-1,-1,e,i,-s,l,u,5),this.setIndex(p),this.setAttribute("position",new Nn(m,3)),this.setAttribute("normal",new Nn(_,3)),this.setAttribute("uv",new Nn(v,2));function E(T,M,x,N,L,C,q,P,z,F,R){const A=C/z,I=q/F,rt=C/2,it=q/2,vt=P/2,ht=z+1,X=F+1;let nt=0,Y=0;const _t=new Q;for(let Mt=0;Mt<X;Mt++){const Ut=Mt*I-it;for(let Qt=0;Qt<ht;Qt++){const ne=Qt*A-rt;_t[T]=ne*N,_t[M]=Ut*L,_t[x]=vt,m.push(_t.x,_t.y,_t.z),_t[T]=0,_t[M]=0,_t[x]=P>0?1:-1,_.push(_t.x,_t.y,_t.z),v.push(Qt/z),v.push(1-Mt/F),nt+=1}}for(let Mt=0;Mt<F;Mt++)for(let Ut=0;Ut<z;Ut++){const Qt=y+Ut+ht*Mt,ne=y+Ut+ht*(Mt+1),U=y+(Ut+1)+ht*(Mt+1),k=y+(Ut+1)+ht*Mt;p.push(Qt,ne,k),p.push(ne,U,k),Y+=6}d.addGroup(S,Y,R),S+=Y,y+=nt}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kl(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Uo(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone():Array.isArray(l)?e[i][s]=l.slice():e[i][s]=l}}return e}function Jn(o){const e={};for(let i=0;i<o.length;i++){const s=Uo(o[i]);for(const l in s)e[l]=s[l]}return e}function _b(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function Iy(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ne.workingColorSpace}const xb={clone:Uo,merge:Jn};var yb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class an extends Po{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yb,this.fragmentShader=Sb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Uo(e.uniforms),this.uniformsGroups=_b(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class By extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=Va}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Cs=new Q,Mx=new ce,Ex=new ce;class Ei extends By{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=tm*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Id*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tm*2*Math.atan(Math.tan(Id*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){Cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Cs.x,Cs.y).multiplyScalar(-e/Cs.z),Cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Cs.x,Cs.y).multiplyScalar(-e/Cs.z)}getViewSize(e,i){return this.getViewBounds(e,Mx,Ex),i.subVectors(Ex,Mx)}setViewOffset(e,i,s,l,u,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Id*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,u=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,m=h.fullHeight;u+=h.offsetX*l/p,i-=h.offsetY*s/m,l*=h.width/p,s*=h.height/m}const d=this.filmOffset;d!==0&&(u+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+l,i,i-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const ho=-90,po=1;class Mb extends An{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Ei(ho,po,e,i);l.layers=this.layers,this.add(l);const u=new Ei(ho,po,e,i);u.layers=this.layers,this.add(u);const h=new Ei(ho,po,e,i);h.layers=this.layers,this.add(h);const d=new Ei(ho,po,e,i);d.layers=this.layers,this.add(d);const p=new Ei(ho,po,e,i);p.layers=this.layers,this.add(p);const m=new Ei(ho,po,e,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,u,h,d,p]=i;for(const m of i)this.remove(m);if(e===Va)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===ju)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of i)this.add(m),m.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[u,h,d,p,m,_]=this.children,v=e.getRenderTarget(),y=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const T=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,l),e.render(i,u),e.setRenderTarget(s,1,l),e.render(i,h),e.setRenderTarget(s,2,l),e.render(i,d),e.setRenderTarget(s,3,l),e.render(i,p),e.setRenderTarget(s,4,l),e.render(i,m),s.texture.generateMipmaps=T,e.setRenderTarget(s,5,l),e.render(i,_),e.setRenderTarget(v,y,S),e.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class Fy extends kn{constructor(e,i,s,l,u,h,d,p,m,_){e=e!==void 0?e:[],i=i!==void 0?i:wo,super(e,i,s,l,u,h,d,p,m,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Eb extends li{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new Fy(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:$n}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new kl(5,5,5),u=new an({name:"CubemapFromEquirect",uniforms:Uo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Gn,blending:Ls});u.uniforms.tEquirect.value=i;const h=new Je(l,u),d=i.minFilter;return i.minFilter===ha&&(i.minFilter=$n),new Mb(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i,s,l){const u=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,s,l);e.setRenderTarget(u)}}const ap=new Q,bb=new Q,Tb=new ve;class Ia{constructor(e=new Q(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=ap.subVectors(s,i).cross(bb.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta(ap),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const u=-(e.start.dot(this.normal)+this.constant)/l;return u<0||u>1?null:i.copy(e.start).addScaledVector(s,u)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||Tb.getNormalMatrix(e),l=this.coplanarPoint(ap).applyMatrix4(e),u=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(u),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const sr=new zo,Du=new Q;class Em{constructor(e=new Ia,i=new Ia,s=new Ia,l=new Ia,u=new Ia,h=new Ia){this.planes=[e,i,s,l,u,h]}set(e,i,s,l,u,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(u),d[5].copy(h),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=Va){const s=this.planes,l=e.elements,u=l[0],h=l[1],d=l[2],p=l[3],m=l[4],_=l[5],v=l[6],y=l[7],S=l[8],E=l[9],T=l[10],M=l[11],x=l[12],N=l[13],L=l[14],C=l[15];if(s[0].setComponents(p-u,y-m,M-S,C-x).normalize(),s[1].setComponents(p+u,y+m,M+S,C+x).normalize(),s[2].setComponents(p+h,y+_,M+E,C+N).normalize(),s[3].setComponents(p-h,y-_,M-E,C-N).normalize(),s[4].setComponents(p-d,y-v,M-T,C-L).normalize(),i===Va)s[5].setComponents(p+d,y+v,M+T,C+L).normalize();else if(i===ju)s[5].setComponents(d,v,T,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),sr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),sr.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(sr)}intersectsSprite(e){return sr.center.set(0,0,0),sr.radius=.7071067811865476,sr.applyMatrix4(e.matrixWorld),this.intersectsSphere(sr)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let u=0;u<6;u++)if(i[u].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(Du.x=l.normal.x>0?e.max.x:e.min.x,Du.y=l.normal.y>0?e.max.y:e.min.y,Du.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(Du)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Hy(){let o=null,e=!1,i=null,s=null;function l(u,h){i(u,h),s=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(u){i=u},setContext:function(u){o=u}}}function Ab(o){const e=new WeakMap;function i(d,p){const m=d.array,_=d.usage,v=m.byteLength,y=o.createBuffer();o.bindBuffer(p,y),o.bufferData(p,m,_),d.onUploadCallback();let S;if(m instanceof Float32Array)S=o.FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?S=o.HALF_FLOAT:S=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)S=o.SHORT;else if(m instanceof Uint32Array)S=o.UNSIGNED_INT;else if(m instanceof Int32Array)S=o.INT;else if(m instanceof Int8Array)S=o.BYTE;else if(m instanceof Uint8Array)S=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)S=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:y,type:S,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:v}}function s(d,p,m){const _=p.array,v=p.updateRanges;if(o.bindBuffer(m,d),v.length===0)o.bufferSubData(m,0,_);else{v.sort((S,E)=>S.start-E.start);let y=0;for(let S=1;S<v.length;S++){const E=v[y],T=v[S];T.start<=E.start+E.count+1?E.count=Math.max(E.count,T.start+T.count-E.start):(++y,v[y]=T)}v.length=y+1;for(let S=0,E=v.length;S<E;S++){const T=v[S];o.bufferSubData(m,T.start*_.BYTES_PER_ELEMENT,_,T.start,T.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function u(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=e.get(d);p&&(o.deleteBuffer(p.buffer),e.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const _=e.get(d);(!_||_.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=e.get(d);if(m===void 0)e.set(d,i(d,p));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,d,p),m.version=d.version}}return{get:l,remove:u,update:h}}class Qi extends ci{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const u=e/2,h=i/2,d=Math.floor(s),p=Math.floor(l),m=d+1,_=p+1,v=e/d,y=i/p,S=[],E=[],T=[],M=[];for(let x=0;x<_;x++){const N=x*y-h;for(let L=0;L<m;L++){const C=L*v-u;E.push(C,-N,0),T.push(0,0,1),M.push(L/d),M.push(1-x/p)}}for(let x=0;x<p;x++)for(let N=0;N<d;N++){const L=N+m*x,C=N+m*(x+1),q=N+1+m*(x+1),P=N+1+m*x;S.push(L,C,P),S.push(C,q,P)}this.setIndex(S),this.setAttribute("position",new Nn(E,3)),this.setAttribute("normal",new Nn(T,3)),this.setAttribute("uv",new Nn(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qi(e.width,e.height,e.widthSegments,e.heightSegments)}}var wb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rb=`#ifdef USE_ALPHAHASH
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
#endif`,Cb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Db=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ub=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nb=`#ifdef USE_AOMAP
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
#endif`,Ob=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zb=`#ifdef USE_BATCHING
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
#endif`,Pb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ib=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hb=`#ifdef USE_IRIDESCENCE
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
#endif`,Vb=`#ifdef USE_BUMPMAP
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
#endif`,Gb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Yb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Zb=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Kb=`#define PI 3.141592653589793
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
} // validated`,Qb=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Jb=`vec3 transformedNormal = objectNormal;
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
#endif`,$b=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,eT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,iT="gl_FragColor = linearToOutputTexel( gl_FragColor );",aT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sT=`#ifdef USE_ENVMAP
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
#endif`,rT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,oT=`#ifdef USE_ENVMAP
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
#endif`,lT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cT=`#ifdef USE_ENVMAP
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
#endif`,uT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pT=`#ifdef USE_GRADIENTMAP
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
}`,mT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_T=`uniform bool receiveShadow;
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
#endif`,xT=`#ifdef USE_ENVMAP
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
#endif`,yT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ST=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,MT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ET=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bT=`PhysicalMaterial material;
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
#endif`,TT=`struct PhysicalMaterial {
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
}`,AT=`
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
#endif`,wT=`#if defined( RE_IndirectDiffuse )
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
#endif`,RT=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,CT=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,DT=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,UT=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,LT=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,NT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,OT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,PT=`#if defined( USE_POINTS_UV )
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
#endif`,IT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,BT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,FT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,HT=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,VT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,GT=`#ifdef USE_MORPHTARGETS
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
#endif`,kT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,XT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,WT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,YT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ZT=`#ifdef USE_NORMALMAP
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
#endif`,KT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,QT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,JT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$T=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,t2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,e2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,n2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,i2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,a2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,s2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,r2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,o2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,l2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,u2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,f2=`float getShadowMask() {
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
}`,h2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,d2=`#ifdef USE_SKINNING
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
#endif`,p2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,m2=`#ifdef USE_SKINNING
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
#endif`,v2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,g2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,x2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,y2=`#ifdef USE_TRANSMISSION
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
#endif`,S2=`#ifdef USE_TRANSMISSION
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
#endif`,M2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const A2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,w2=`uniform sampler2D t2D;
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
}`,R2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,D2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L2=`#include <common>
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
}`,N2=`#if DEPTH_PACKING == 3200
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
}`,O2=`#define DISTANCE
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
}`,z2=`#define DISTANCE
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
}`,P2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,I2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B2=`uniform float scale;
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
}`,F2=`uniform vec3 diffuse;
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
}`,H2=`#include <common>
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
}`,V2=`uniform vec3 diffuse;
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
}`,G2=`#define LAMBERT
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
}`,k2=`#define LAMBERT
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
}`,X2=`#define MATCAP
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
}`,W2=`#define MATCAP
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
}`,q2=`#define NORMAL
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
}`,Y2=`#define NORMAL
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
}`,j2=`#define PHONG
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
}`,Z2=`#define PHONG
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
}`,K2=`#define STANDARD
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
}`,Q2=`#define STANDARD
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
}`,J2=`#define TOON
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
}`,$2=`#define TOON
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
}`,tA=`uniform float size;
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
}`,eA=`uniform vec3 diffuse;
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
}`,nA=`#include <common>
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
}`,iA=`uniform vec3 color;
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
}`,aA=`uniform float rotation;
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
}`,sA=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:wb,alphahash_pars_fragment:Rb,alphamap_fragment:Cb,alphamap_pars_fragment:Db,alphatest_fragment:Ub,alphatest_pars_fragment:Lb,aomap_fragment:Nb,aomap_pars_fragment:Ob,batching_pars_vertex:zb,batching_vertex:Pb,begin_vertex:Ib,beginnormal_vertex:Bb,bsdfs:Fb,iridescence_fragment:Hb,bumpmap_pars_fragment:Vb,clipping_planes_fragment:Gb,clipping_planes_pars_fragment:kb,clipping_planes_pars_vertex:Xb,clipping_planes_vertex:Wb,color_fragment:qb,color_pars_fragment:Yb,color_pars_vertex:jb,color_vertex:Zb,common:Kb,cube_uv_reflection_fragment:Qb,defaultnormal_vertex:Jb,displacementmap_pars_vertex:$b,displacementmap_vertex:tT,emissivemap_fragment:eT,emissivemap_pars_fragment:nT,colorspace_fragment:iT,colorspace_pars_fragment:aT,envmap_fragment:sT,envmap_common_pars_fragment:rT,envmap_pars_fragment:oT,envmap_pars_vertex:lT,envmap_physical_pars_fragment:xT,envmap_vertex:cT,fog_vertex:uT,fog_pars_vertex:fT,fog_fragment:hT,fog_pars_fragment:dT,gradientmap_pars_fragment:pT,lightmap_pars_fragment:mT,lights_lambert_fragment:vT,lights_lambert_pars_fragment:gT,lights_pars_begin:_T,lights_toon_fragment:yT,lights_toon_pars_fragment:ST,lights_phong_fragment:MT,lights_phong_pars_fragment:ET,lights_physical_fragment:bT,lights_physical_pars_fragment:TT,lights_fragment_begin:AT,lights_fragment_maps:wT,lights_fragment_end:RT,logdepthbuf_fragment:CT,logdepthbuf_pars_fragment:DT,logdepthbuf_pars_vertex:UT,logdepthbuf_vertex:LT,map_fragment:NT,map_pars_fragment:OT,map_particle_fragment:zT,map_particle_pars_fragment:PT,metalnessmap_fragment:IT,metalnessmap_pars_fragment:BT,morphinstance_vertex:FT,morphcolor_vertex:HT,morphnormal_vertex:VT,morphtarget_pars_vertex:GT,morphtarget_vertex:kT,normal_fragment_begin:XT,normal_fragment_maps:WT,normal_pars_fragment:qT,normal_pars_vertex:YT,normal_vertex:jT,normalmap_pars_fragment:ZT,clearcoat_normal_fragment_begin:KT,clearcoat_normal_fragment_maps:QT,clearcoat_pars_fragment:JT,iridescence_pars_fragment:$T,opaque_fragment:t2,packing:e2,premultiplied_alpha_fragment:n2,project_vertex:i2,dithering_fragment:a2,dithering_pars_fragment:s2,roughnessmap_fragment:r2,roughnessmap_pars_fragment:o2,shadowmap_pars_fragment:l2,shadowmap_pars_vertex:c2,shadowmap_vertex:u2,shadowmask_pars_fragment:f2,skinbase_vertex:h2,skinning_pars_vertex:d2,skinning_vertex:p2,skinnormal_vertex:m2,specularmap_fragment:v2,specularmap_pars_fragment:g2,tonemapping_fragment:_2,tonemapping_pars_fragment:x2,transmission_fragment:y2,transmission_pars_fragment:S2,uv_pars_fragment:M2,uv_pars_vertex:E2,uv_vertex:b2,worldpos_vertex:T2,background_vert:A2,background_frag:w2,backgroundCube_vert:R2,backgroundCube_frag:C2,cube_vert:D2,cube_frag:U2,depth_vert:L2,depth_frag:N2,distanceRGBA_vert:O2,distanceRGBA_frag:z2,equirect_vert:P2,equirect_frag:I2,linedashed_vert:B2,linedashed_frag:F2,meshbasic_vert:H2,meshbasic_frag:V2,meshlambert_vert:G2,meshlambert_frag:k2,meshmatcap_vert:X2,meshmatcap_frag:W2,meshnormal_vert:q2,meshnormal_frag:Y2,meshphong_vert:j2,meshphong_frag:Z2,meshphysical_vert:K2,meshphysical_frag:Q2,meshtoon_vert:J2,meshtoon_frag:$2,points_vert:tA,points_frag:eA,shadow_vert:nA,shadow_frag:iA,sprite_vert:aA,sprite_frag:sA},Nt={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},envMapRotation:{value:new ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},fa={basic:{uniforms:Jn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:Jn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new _e(0)}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:Jn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:Jn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:Jn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new _e(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:Jn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:Jn([Nt.points,Nt.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:Jn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:Jn([Nt.common,Nt.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:Jn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:Jn([Nt.sprite,Nt.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ve}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distanceRGBA:{uniforms:Jn([Nt.common,Nt.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distanceRGBA_vert,fragmentShader:me.distanceRGBA_frag},shadow:{uniforms:Jn([Nt.lights,Nt.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};fa.physical={uniforms:Jn([fa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};const Uu={r:0,b:0,g:0},rr=new Zi,rA=new Se;function oA(o,e,i,s,l,u,h){const d=new _e(0);let p=u===!0?0:1,m,_,v=null,y=0,S=null;function E(N){let L=N.isScene===!0?N.background:null;return L&&L.isTexture&&(L=(N.backgroundBlurriness>0?i:e).get(L)),L}function T(N){let L=!1;const C=E(N);C===null?x(d,p):C&&C.isColor&&(x(C,1),L=!0);const q=o.xr.getEnvironmentBlendMode();q==="additive"?s.buffers.color.setClear(0,0,0,1,h):q==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(o.autoClear||L)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function M(N,L){const C=E(L);C&&(C.isCubeTexture||C.mapping===$u)?(_===void 0&&(_=new Je(new kl(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:Uo(fa.backgroundCube.uniforms),vertexShader:fa.backgroundCube.vertexShader,fragmentShader:fa.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(q,P,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(_)),rr.copy(L.backgroundRotation),rr.x*=-1,rr.y*=-1,rr.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(rr.y*=-1,rr.z*=-1),_.material.uniforms.envMap.value=C,_.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(rA.makeRotationFromEuler(rr)),_.material.toneMapped=Ne.getTransfer(C.colorSpace)!==qe,(v!==C||y!==C.version||S!==o.toneMapping)&&(_.material.needsUpdate=!0,v=C,y=C.version,S=o.toneMapping),_.layers.enableAll(),N.unshift(_,_.geometry,_.material,0,0,null)):C&&C.isTexture&&(m===void 0&&(m=new Je(new Qi(2,2),new an({name:"BackgroundMaterial",uniforms:Uo(fa.background.uniforms),vertexShader:fa.background.vertexShader,fragmentShader:fa.background.fragmentShader,side:Wa,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(m)),m.material.uniforms.t2D.value=C,m.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,m.material.toneMapped=Ne.getTransfer(C.colorSpace)!==qe,C.matrixAutoUpdate===!0&&C.updateMatrix(),m.material.uniforms.uvTransform.value.copy(C.matrix),(v!==C||y!==C.version||S!==o.toneMapping)&&(m.material.needsUpdate=!0,v=C,y=C.version,S=o.toneMapping),m.layers.enableAll(),N.unshift(m,m.geometry,m.material,0,0,null))}function x(N,L){N.getRGB(Uu,Iy(o)),s.buffers.color.setClear(Uu.r,Uu.g,Uu.b,L,h)}return{getClearColor:function(){return d},setClearColor:function(N,L=1){d.set(N),p=L,x(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(N){p=N,x(d,p)},render:T,addToRenderList:M}}function lA(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=y(null);let u=l,h=!1;function d(A,I,rt,it,vt){let ht=!1;const X=v(it,rt,I);u!==X&&(u=X,m(u.object)),ht=S(A,it,rt,vt),ht&&E(A,it,rt,vt),vt!==null&&e.update(vt,o.ELEMENT_ARRAY_BUFFER),(ht||h)&&(h=!1,C(A,I,rt,it),vt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(vt).buffer))}function p(){return o.createVertexArray()}function m(A){return o.bindVertexArray(A)}function _(A){return o.deleteVertexArray(A)}function v(A,I,rt){const it=rt.wireframe===!0;let vt=s[A.id];vt===void 0&&(vt={},s[A.id]=vt);let ht=vt[I.id];ht===void 0&&(ht={},vt[I.id]=ht);let X=ht[it];return X===void 0&&(X=y(p()),ht[it]=X),X}function y(A){const I=[],rt=[],it=[];for(let vt=0;vt<i;vt++)I[vt]=0,rt[vt]=0,it[vt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:rt,attributeDivisors:it,object:A,attributes:{},index:null}}function S(A,I,rt,it){const vt=u.attributes,ht=I.attributes;let X=0;const nt=rt.getAttributes();for(const Y in nt)if(nt[Y].location>=0){const Mt=vt[Y];let Ut=ht[Y];if(Ut===void 0&&(Y==="instanceMatrix"&&A.instanceMatrix&&(Ut=A.instanceMatrix),Y==="instanceColor"&&A.instanceColor&&(Ut=A.instanceColor)),Mt===void 0||Mt.attribute!==Ut||Ut&&Mt.data!==Ut.data)return!0;X++}return u.attributesNum!==X||u.index!==it}function E(A,I,rt,it){const vt={},ht=I.attributes;let X=0;const nt=rt.getAttributes();for(const Y in nt)if(nt[Y].location>=0){let Mt=ht[Y];Mt===void 0&&(Y==="instanceMatrix"&&A.instanceMatrix&&(Mt=A.instanceMatrix),Y==="instanceColor"&&A.instanceColor&&(Mt=A.instanceColor));const Ut={};Ut.attribute=Mt,Mt&&Mt.data&&(Ut.data=Mt.data),vt[Y]=Ut,X++}u.attributes=vt,u.attributesNum=X,u.index=it}function T(){const A=u.newAttributes;for(let I=0,rt=A.length;I<rt;I++)A[I]=0}function M(A){x(A,0)}function x(A,I){const rt=u.newAttributes,it=u.enabledAttributes,vt=u.attributeDivisors;rt[A]=1,it[A]===0&&(o.enableVertexAttribArray(A),it[A]=1),vt[A]!==I&&(o.vertexAttribDivisor(A,I),vt[A]=I)}function N(){const A=u.newAttributes,I=u.enabledAttributes;for(let rt=0,it=I.length;rt<it;rt++)I[rt]!==A[rt]&&(o.disableVertexAttribArray(rt),I[rt]=0)}function L(A,I,rt,it,vt,ht,X){X===!0?o.vertexAttribIPointer(A,I,rt,vt,ht):o.vertexAttribPointer(A,I,rt,it,vt,ht)}function C(A,I,rt,it){T();const vt=it.attributes,ht=rt.getAttributes(),X=I.defaultAttributeValues;for(const nt in ht){const Y=ht[nt];if(Y.location>=0){let _t=vt[nt];if(_t===void 0&&(nt==="instanceMatrix"&&A.instanceMatrix&&(_t=A.instanceMatrix),nt==="instanceColor"&&A.instanceColor&&(_t=A.instanceColor)),_t!==void 0){const Mt=_t.normalized,Ut=_t.itemSize,Qt=e.get(_t);if(Qt===void 0)continue;const ne=Qt.buffer,U=Qt.type,k=Qt.bytesPerElement,dt=U===o.INT||U===o.UNSIGNED_INT||_t.gpuType===pm;if(_t.isInterleavedBufferAttribute){const ct=_t.data,Tt=ct.stride,Ct=_t.offset;if(ct.isInstancedInterleavedBuffer){for(let Lt=0;Lt<Y.locationSize;Lt++)x(Y.location+Lt,ct.meshPerAttribute);A.isInstancedMesh!==!0&&it._maxInstanceCount===void 0&&(it._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Lt=0;Lt<Y.locationSize;Lt++)M(Y.location+Lt);o.bindBuffer(o.ARRAY_BUFFER,ne);for(let Lt=0;Lt<Y.locationSize;Lt++)L(Y.location+Lt,Ut/Y.locationSize,U,Mt,Tt*k,(Ct+Ut/Y.locationSize*Lt)*k,dt)}else{if(_t.isInstancedBufferAttribute){for(let ct=0;ct<Y.locationSize;ct++)x(Y.location+ct,_t.meshPerAttribute);A.isInstancedMesh!==!0&&it._maxInstanceCount===void 0&&(it._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let ct=0;ct<Y.locationSize;ct++)M(Y.location+ct);o.bindBuffer(o.ARRAY_BUFFER,ne);for(let ct=0;ct<Y.locationSize;ct++)L(Y.location+ct,Ut/Y.locationSize,U,Mt,Ut*k,Ut/Y.locationSize*ct*k,dt)}}else if(X!==void 0){const Mt=X[nt];if(Mt!==void 0)switch(Mt.length){case 2:o.vertexAttrib2fv(Y.location,Mt);break;case 3:o.vertexAttrib3fv(Y.location,Mt);break;case 4:o.vertexAttrib4fv(Y.location,Mt);break;default:o.vertexAttrib1fv(Y.location,Mt)}}}}N()}function q(){F();for(const A in s){const I=s[A];for(const rt in I){const it=I[rt];for(const vt in it)_(it[vt].object),delete it[vt];delete I[rt]}delete s[A]}}function P(A){if(s[A.id]===void 0)return;const I=s[A.id];for(const rt in I){const it=I[rt];for(const vt in it)_(it[vt].object),delete it[vt];delete I[rt]}delete s[A.id]}function z(A){for(const I in s){const rt=s[I];if(rt[A.id]===void 0)continue;const it=rt[A.id];for(const vt in it)_(it[vt].object),delete it[vt];delete rt[A.id]}}function F(){R(),h=!0,u!==l&&(u=l,m(u.object))}function R(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:F,resetDefaultState:R,dispose:q,releaseStatesOfGeometry:P,releaseStatesOfProgram:z,initAttributes:T,enableAttribute:M,disableUnusedAttributes:N}}function cA(o,e,i){let s;function l(m){s=m}function u(m,_){o.drawArrays(s,m,_),i.update(_,s,1)}function h(m,_,v){v!==0&&(o.drawArraysInstanced(s,m,_,v),i.update(_,s,v))}function d(m,_,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,_,0,v);let S=0;for(let E=0;E<v;E++)S+=_[E];i.update(S,s,1)}function p(m,_,v,y){if(v===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let E=0;E<m.length;E++)h(m[E],_[E],y[E]);else{S.multiDrawArraysInstancedWEBGL(s,m,0,_,0,y,0,v);let E=0;for(let T=0;T<v;T++)E+=_[T]*y[T];i.update(E,s,1)}}this.setMode=l,this.render=u,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function uA(o,e,i,s){let l;function u(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const z=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(z){return!(z!==bi&&s.convert(z)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(z){const F=z===Ki&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(z!==qa&&s.convert(z)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==da&&!F)}function p(z){if(z==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const _=p(m);_!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",_,"instead."),m=_);const v=i.logarithmicDepthBuffer===!0,y=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),S=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),x=o.getParameter(o.MAX_VERTEX_ATTRIBS),N=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),L=o.getParameter(o.MAX_VARYING_VECTORS),C=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),q=E>0,P=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:v,reverseDepthBuffer:y,maxTextures:S,maxVertexTextures:E,maxTextureSize:T,maxCubemapSize:M,maxAttributes:x,maxVertexUniforms:N,maxVaryings:L,maxFragmentUniforms:C,vertexTextures:q,maxSamples:P}}function fA(o){const e=this;let i=null,s=0,l=!1,u=!1;const h=new Ia,d=new ve,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(v,y){const S=v.length!==0||y||s!==0||l;return l=y,s=v.length,S},this.beginShadows=function(){u=!0,_(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(v,y){i=_(v,y,0)},this.setState=function(v,y,S){const E=v.clippingPlanes,T=v.clipIntersection,M=v.clipShadows,x=o.get(v);if(!l||E===null||E.length===0||u&&!M)u?_(null):m();else{const N=u?0:s,L=N*4;let C=x.clippingState||null;p.value=C,C=_(E,y,L,S);for(let q=0;q!==L;++q)C[q]=i[q];x.clippingState=C,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=N}};function m(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function _(v,y,S,E){const T=v!==null?v.length:0;let M=null;if(T!==0){if(M=p.value,E!==!0||M===null){const x=S+T*4,N=y.matrixWorldInverse;d.getNormalMatrix(N),(M===null||M.length<x)&&(M=new Float32Array(x));for(let L=0,C=S;L!==T;++L,C+=4)h.copy(v[L]).applyMatrix4(N,d),h.normal.toArray(M,C),M[C+3]=h.constant}p.value=M,p.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,M}}function hA(o){let e=new WeakMap;function i(h,d){return d===bp?h.mapping=wo:d===Tp&&(h.mapping=Ro),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===bp||d===Tp)if(e.has(h)){const p=e.get(h).texture;return i(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const m=new Eb(p.height);return m.fromEquirectangularTexture(o,h),e.set(h,m),h.addEventListener("dispose",l),i(m.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){e=new WeakMap}return{get:s,dispose:u}}class mr extends By{constructor(e=-1,i=1,s=1,l=-1,u=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=u,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,u,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let u=s-e,h=s+e,d=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=m*this.view.offsetX,h=u+m*this.view.width,d-=_*this.view.offsetY,p=d-_*this.view.height}this.projectionMatrix.makeOrthographic(u,h,d,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const yo=4,bx=[.125,.215,.35,.446,.526,.582],fr=20,sp=new mr,Tx=new _e;let rp=null,op=0,lp=0,cp=!1;const cr=(1+Math.sqrt(5))/2,mo=1/cr,Ax=[new Q(-cr,mo,0),new Q(cr,mo,0),new Q(-mo,0,cr),new Q(mo,0,cr),new Q(0,cr,-mo),new Q(0,cr,mo),new Q(-1,1,-1),new Q(1,1,-1),new Q(-1,1,1),new Q(1,1,1)];class em{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,l=100){rp=this._renderer.getRenderTarget(),op=this._renderer.getActiveCubeFace(),lp=this._renderer.getActiveMipmapLevel(),cp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const u=this._allocateTargets();return u.depthBuffer=!0,this._sceneToCubeUV(e,s,l,u),i>0&&this._blur(u,0,0,i),this._applyPMREM(u),this._cleanup(u),u}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(rp,op,lp),this._renderer.xr.enabled=cp,e.scissorTest=!1,Lu(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===wo||e.mapping===Ro?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),rp=this._renderer.getRenderTarget(),op=this._renderer.getActiveCubeFace(),lp=this._renderer.getActiveMipmapLevel(),cp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:$n,minFilter:$n,generateMipmaps:!1,type:Ki,format:bi,colorSpace:dr,depthBuffer:!1},l=wx(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wx(e,i,s);const{_lodMax:u}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=dA(u)),this._blurMaterial=pA(u,e,i)}return l}_compileMaterial(e){const i=new Je(this._lodPlanes[0],e);this._renderer.compile(i,sp)}_sceneToCubeUV(e,i,s,l){const d=new Ei(90,1,i,s),p=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],_=this._renderer,v=_.autoClear,y=_.toneMapping;_.getClearColor(Tx),_.toneMapping=ka,_.autoClear=!1;const S=new Oy({name:"PMREM.Background",side:Gn,depthWrite:!1,depthTest:!1}),E=new Je(new kl,S);let T=!1;const M=e.background;M?M.isColor&&(S.color.copy(M),e.background=null,T=!0):(S.color.copy(Tx),T=!0);for(let x=0;x<6;x++){const N=x%3;N===0?(d.up.set(0,p[x],0),d.lookAt(m[x],0,0)):N===1?(d.up.set(0,0,p[x]),d.lookAt(0,m[x],0)):(d.up.set(0,p[x],0),d.lookAt(0,0,m[x]));const L=this._cubeSize;Lu(l,N*L,x>2?L:0,L,L),_.setRenderTarget(l),T&&_.render(E,d),_.render(e,d)}E.geometry.dispose(),E.material.dispose(),_.toneMapping=y,_.autoClear=v,e.background=M}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===wo||e.mapping===Ro;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cx()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rx());const u=l?this._cubemapMaterial:this._equirectMaterial,h=new Je(this._lodPlanes[0],u),d=u.uniforms;d.envMap.value=e;const p=this._cubeSize;Lu(i,0,0,3*p,2*p),s.setRenderTarget(i),s.render(h,sp)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let u=1;u<l;u++){const h=Math.sqrt(this._sigmas[u]*this._sigmas[u]-this._sigmas[u-1]*this._sigmas[u-1]),d=Ax[(l-u-1)%Ax.length];this._blur(e,u-1,u,h,d)}i.autoClear=s}_blur(e,i,s,l,u){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,s,l,"latitudinal",u),this._halfBlur(h,e,s,s,l,"longitudinal",u)}_halfBlur(e,i,s,l,u,h,d){const p=this._renderer,m=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const _=3,v=new Je(this._lodPlanes[l],m),y=m.uniforms,S=this._sizeLods[s]-1,E=isFinite(u)?Math.PI/(2*S):2*Math.PI/(2*fr-1),T=u/E,M=isFinite(u)?1+Math.floor(_*T):fr;M>fr&&console.warn(`sigmaRadians, ${u}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${fr}`);const x=[];let N=0;for(let z=0;z<fr;++z){const F=z/T,R=Math.exp(-F*F/2);x.push(R),z===0?N+=R:z<M&&(N+=2*R)}for(let z=0;z<x.length;z++)x[z]=x[z]/N;y.envMap.value=e.texture,y.samples.value=M,y.weights.value=x,y.latitudinal.value=h==="latitudinal",d&&(y.poleAxis.value=d);const{_lodMax:L}=this;y.dTheta.value=E,y.mipInt.value=L-s;const C=this._sizeLods[l],q=3*C*(l>L-yo?l-L+yo:0),P=4*(this._cubeSize-C);Lu(i,q,P,3*C,2*C),p.setRenderTarget(i),p.render(v,sp)}}function dA(o){const e=[],i=[],s=[];let l=o;const u=o-yo+1+bx.length;for(let h=0;h<u;h++){const d=Math.pow(2,l);i.push(d);let p=1/d;h>o-yo?p=bx[h-o+yo-1]:h===0&&(p=0),s.push(p);const m=1/(d-2),_=-m,v=1+m,y=[_,_,v,_,v,v,_,_,v,v,_,v],S=6,E=6,T=3,M=2,x=1,N=new Float32Array(T*E*S),L=new Float32Array(M*E*S),C=new Float32Array(x*E*S);for(let P=0;P<S;P++){const z=P%3*2/3-1,F=P>2?0:-1,R=[z,F,0,z+2/3,F,0,z+2/3,F+1,0,z,F,0,z+2/3,F+1,0,z,F+1,0];N.set(R,T*E*P),L.set(y,M*E*P);const A=[P,P,P,P,P,P];C.set(A,x*E*P)}const q=new ci;q.setAttribute("position",new Vn(N,T)),q.setAttribute("uv",new Vn(L,M)),q.setAttribute("faceIndex",new Vn(C,x)),e.push(q),l>yo&&l--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function wx(o,e,i){const s=new li(o,e,i);return s.texture.mapping=$u,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Lu(o,e,i,s,l){o.viewport.set(e,i,s,l),o.scissor.set(e,i,s,l)}function pA(o,e,i){const s=new Float32Array(fr),l=new Q(0,1,0);return new an({name:"SphericalGaussianBlur",defines:{n:fr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:bm(),fragmentShader:`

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
		`,blending:Ls,depthTest:!1,depthWrite:!1})}function Rx(){return new an({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bm(),fragmentShader:`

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
		`,blending:Ls,depthTest:!1,depthWrite:!1})}function Cx(){return new an({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ls,depthTest:!1,depthWrite:!1})}function bm(){return`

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
	`}function mA(o){let e=new WeakMap,i=null;function s(d){if(d&&d.isTexture){const p=d.mapping,m=p===bp||p===Tp,_=p===wo||p===Ro;if(m||_){let v=e.get(d);const y=v!==void 0?v.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==y)return i===null&&(i=new em(o)),v=m?i.fromEquirectangular(d,v):i.fromCubemap(d,v),v.texture.pmremVersion=d.pmremVersion,e.set(d,v),v.texture;if(v!==void 0)return v.texture;{const S=d.image;return m&&S&&S.height>0||_&&S&&l(S)?(i===null&&(i=new em(o)),v=m?i.fromEquirectangular(d):i.fromCubemap(d),v.texture.pmremVersion=d.pmremVersion,e.set(d,v),d.addEventListener("dispose",u),v.texture):null}}}return d}function l(d){let p=0;const m=6;for(let _=0;_<m;_++)d[_]!==void 0&&p++;return p===m}function u(d){const p=d.target;p.removeEventListener("dispose",u);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function vA(o){const e={};function i(s){if(e[s]!==void 0)return e[s];let l;switch(s){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(s)}return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&Fl("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function gA(o,e,i,s){const l={},u=new WeakMap;function h(v){const y=v.target;y.index!==null&&e.remove(y.index);for(const E in y.attributes)e.remove(y.attributes[E]);for(const E in y.morphAttributes){const T=y.morphAttributes[E];for(let M=0,x=T.length;M<x;M++)e.remove(T[M])}y.removeEventListener("dispose",h),delete l[y.id];const S=u.get(y);S&&(e.remove(S),u.delete(y)),s.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,i.memory.geometries--}function d(v,y){return l[y.id]===!0||(y.addEventListener("dispose",h),l[y.id]=!0,i.memory.geometries++),y}function p(v){const y=v.attributes;for(const E in y)e.update(y[E],o.ARRAY_BUFFER);const S=v.morphAttributes;for(const E in S){const T=S[E];for(let M=0,x=T.length;M<x;M++)e.update(T[M],o.ARRAY_BUFFER)}}function m(v){const y=[],S=v.index,E=v.attributes.position;let T=0;if(S!==null){const N=S.array;T=S.version;for(let L=0,C=N.length;L<C;L+=3){const q=N[L+0],P=N[L+1],z=N[L+2];y.push(q,P,P,z,z,q)}}else if(E!==void 0){const N=E.array;T=E.version;for(let L=0,C=N.length/3-1;L<C;L+=3){const q=L+0,P=L+1,z=L+2;y.push(q,P,P,z,z,q)}}else return;const M=new(Dy(y)?Py:zy)(y,1);M.version=T;const x=u.get(v);x&&e.remove(x),u.set(v,M)}function _(v){const y=u.get(v);if(y){const S=v.index;S!==null&&y.version<S.version&&m(v)}else m(v);return u.get(v)}return{get:d,update:p,getWireframeAttribute:_}}function _A(o,e,i){let s;function l(y){s=y}let u,h;function d(y){u=y.type,h=y.bytesPerElement}function p(y,S){o.drawElements(s,S,u,y*h),i.update(S,s,1)}function m(y,S,E){E!==0&&(o.drawElementsInstanced(s,S,u,y*h,E),i.update(S,s,E))}function _(y,S,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,S,0,u,y,0,E);let M=0;for(let x=0;x<E;x++)M+=S[x];i.update(M,s,1)}function v(y,S,E,T){if(E===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let x=0;x<y.length;x++)m(y[x]/h,S[x],T[x]);else{M.multiDrawElementsInstancedWEBGL(s,S,0,u,y,0,T,0,E);let x=0;for(let N=0;N<E;N++)x+=S[N]*T[N];i.update(x,s,1)}}this.setMode=l,this.setIndex=d,this.render=p,this.renderInstances=m,this.renderMultiDraw=_,this.renderMultiDrawInstances=v}function xA(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(u,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(u/3);break;case o.LINES:i.lines+=d*(u/2);break;case o.LINE_STRIP:i.lines+=d*(u-1);break;case o.LINE_LOOP:i.lines+=d*u;break;case o.POINTS:i.points+=d*u;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function yA(o,e,i){const s=new WeakMap,l=new Oe;function u(h,d,p){const m=h.morphTargetInfluences,_=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,v=_!==void 0?_.length:0;let y=s.get(d);if(y===void 0||y.count!==v){let A=function(){F.dispose(),s.delete(d),d.removeEventListener("dispose",A)};var S=A;y!==void 0&&y.texture.dispose();const E=d.morphAttributes.position!==void 0,T=d.morphAttributes.normal!==void 0,M=d.morphAttributes.color!==void 0,x=d.morphAttributes.position||[],N=d.morphAttributes.normal||[],L=d.morphAttributes.color||[];let C=0;E===!0&&(C=1),T===!0&&(C=2),M===!0&&(C=3);let q=d.attributes.position.count*C,P=1;q>e.maxTextureSize&&(P=Math.ceil(q/e.maxTextureSize),q=e.maxTextureSize);const z=new Float32Array(q*P*4*v),F=new Ly(z,q,P,v);F.type=da,F.needsUpdate=!0;const R=C*4;for(let I=0;I<v;I++){const rt=x[I],it=N[I],vt=L[I],ht=q*P*4*I;for(let X=0;X<rt.count;X++){const nt=X*R;E===!0&&(l.fromBufferAttribute(rt,X),z[ht+nt+0]=l.x,z[ht+nt+1]=l.y,z[ht+nt+2]=l.z,z[ht+nt+3]=0),T===!0&&(l.fromBufferAttribute(it,X),z[ht+nt+4]=l.x,z[ht+nt+5]=l.y,z[ht+nt+6]=l.z,z[ht+nt+7]=0),M===!0&&(l.fromBufferAttribute(vt,X),z[ht+nt+8]=l.x,z[ht+nt+9]=l.y,z[ht+nt+10]=l.z,z[ht+nt+11]=vt.itemSize===4?l.w:1)}}y={count:v,texture:F,size:new ce(q,P)},s.set(d,y),d.addEventListener("dispose",A)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let E=0;for(let M=0;M<m.length;M++)E+=m[M];const T=d.morphTargetsRelative?1:1-E;p.getUniforms().setValue(o,"morphTargetBaseInfluence",T),p.getUniforms().setValue(o,"morphTargetInfluences",m)}p.getUniforms().setValue(o,"morphTargetsTexture",y.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",y.size)}return{update:u}}function SA(o,e,i,s){let l=new WeakMap;function u(p){const m=s.render.frame,_=p.geometry,v=e.get(p,_);if(l.get(v)!==m&&(e.update(v),l.set(v,m)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),l.get(p)!==m&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),l.set(p,m))),p.isSkinnedMesh){const y=p.skeleton;l.get(y)!==m&&(y.update(),l.set(y,m))}return v}function h(){l=new WeakMap}function d(p){const m=p.target;m.removeEventListener("dispose",d),i.remove(m.instanceMatrix),m.instanceColor!==null&&i.remove(m.instanceColor)}return{update:u,dispose:h}}class Tm extends kn{constructor(e,i,s,l,u,h,d,p,m,_=Eo){if(_!==Eo&&_!==Do)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&_===Eo&&(s=Ns),s===void 0&&_===Do&&(s=Co),super(null,l,u,h,d,p,_,s,m),this.isDepthTexture=!0,this.image={width:e,height:i},this.magFilter=d!==void 0?d:Ti,this.minFilter=p!==void 0?p:Ti,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}const Vy=new kn,Dx=new Tm(1,1),Gy=new Ly,ky=new ob,Xy=new Fy,Ux=[],Lx=[],Nx=new Float32Array(16),Ox=new Float32Array(9),zx=new Float32Array(4);function Io(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let u=Ux[l];if(u===void 0&&(u=new Float32Array(l),Ux[l]=u),e!==0){s.toArray(u,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(u,d)}return u}function gn(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function _n(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function ef(o,e){let i=Lx[e];i===void 0&&(i=new Int32Array(e),Lx[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function MA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function EA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(gn(i,e))return;o.uniform2fv(this.addr,e),_n(i,e)}}function bA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(gn(i,e))return;o.uniform3fv(this.addr,e),_n(i,e)}}function TA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(gn(i,e))return;o.uniform4fv(this.addr,e),_n(i,e)}}function AA(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(gn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),_n(i,e)}else{if(gn(i,s))return;zx.set(s),o.uniformMatrix2fv(this.addr,!1,zx),_n(i,s)}}function wA(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(gn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),_n(i,e)}else{if(gn(i,s))return;Ox.set(s),o.uniformMatrix3fv(this.addr,!1,Ox),_n(i,s)}}function RA(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(gn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),_n(i,e)}else{if(gn(i,s))return;Nx.set(s),o.uniformMatrix4fv(this.addr,!1,Nx),_n(i,s)}}function CA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function DA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(gn(i,e))return;o.uniform2iv(this.addr,e),_n(i,e)}}function UA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(gn(i,e))return;o.uniform3iv(this.addr,e),_n(i,e)}}function LA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(gn(i,e))return;o.uniform4iv(this.addr,e),_n(i,e)}}function NA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function OA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(gn(i,e))return;o.uniform2uiv(this.addr,e),_n(i,e)}}function zA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(gn(i,e))return;o.uniform3uiv(this.addr,e),_n(i,e)}}function PA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(gn(i,e))return;o.uniform4uiv(this.addr,e),_n(i,e)}}function IA(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let u;this.type===o.SAMPLER_2D_SHADOW?(Dx.compareFunction=Cy,u=Dx):u=Vy,i.setTexture2D(e||u,l)}function BA(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||ky,l)}function FA(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||Xy,l)}function HA(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||Gy,l)}function VA(o){switch(o){case 5126:return MA;case 35664:return EA;case 35665:return bA;case 35666:return TA;case 35674:return AA;case 35675:return wA;case 35676:return RA;case 5124:case 35670:return CA;case 35667:case 35671:return DA;case 35668:case 35672:return UA;case 35669:case 35673:return LA;case 5125:return NA;case 36294:return OA;case 36295:return zA;case 36296:return PA;case 35678:case 36198:case 36298:case 36306:case 35682:return IA;case 35679:case 36299:case 36307:return BA;case 35680:case 36300:case 36308:case 36293:return FA;case 36289:case 36303:case 36311:case 36292:return HA}}function GA(o,e){o.uniform1fv(this.addr,e)}function kA(o,e){const i=Io(e,this.size,2);o.uniform2fv(this.addr,i)}function XA(o,e){const i=Io(e,this.size,3);o.uniform3fv(this.addr,i)}function WA(o,e){const i=Io(e,this.size,4);o.uniform4fv(this.addr,i)}function qA(o,e){const i=Io(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function YA(o,e){const i=Io(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function jA(o,e){const i=Io(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function ZA(o,e){o.uniform1iv(this.addr,e)}function KA(o,e){o.uniform2iv(this.addr,e)}function QA(o,e){o.uniform3iv(this.addr,e)}function JA(o,e){o.uniform4iv(this.addr,e)}function $A(o,e){o.uniform1uiv(this.addr,e)}function tw(o,e){o.uniform2uiv(this.addr,e)}function ew(o,e){o.uniform3uiv(this.addr,e)}function nw(o,e){o.uniform4uiv(this.addr,e)}function iw(o,e,i){const s=this.cache,l=e.length,u=ef(i,l);gn(s,u)||(o.uniform1iv(this.addr,u),_n(s,u));for(let h=0;h!==l;++h)i.setTexture2D(e[h]||Vy,u[h])}function aw(o,e,i){const s=this.cache,l=e.length,u=ef(i,l);gn(s,u)||(o.uniform1iv(this.addr,u),_n(s,u));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||ky,u[h])}function sw(o,e,i){const s=this.cache,l=e.length,u=ef(i,l);gn(s,u)||(o.uniform1iv(this.addr,u),_n(s,u));for(let h=0;h!==l;++h)i.setTextureCube(e[h]||Xy,u[h])}function rw(o,e,i){const s=this.cache,l=e.length,u=ef(i,l);gn(s,u)||(o.uniform1iv(this.addr,u),_n(s,u));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||Gy,u[h])}function ow(o){switch(o){case 5126:return GA;case 35664:return kA;case 35665:return XA;case 35666:return WA;case 35674:return qA;case 35675:return YA;case 35676:return jA;case 5124:case 35670:return ZA;case 35667:case 35671:return KA;case 35668:case 35672:return QA;case 35669:case 35673:return JA;case 5125:return $A;case 36294:return tw;case 36295:return ew;case 36296:return nw;case 35678:case 36198:case 36298:case 36306:case 35682:return iw;case 35679:case 36299:case 36307:return aw;case 35680:case 36300:case 36308:case 36293:return sw;case 36289:case 36303:case 36311:case 36292:return rw}}class lw{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=VA(i.type)}}class cw{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=ow(i.type)}}class uw{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let u=0,h=l.length;u!==h;++u){const d=l[u];d.setValue(e,i[d.id],s)}}}const up=/(\w+)(\])?(\[|\.)?/g;function Px(o,e){o.seq.push(e),o.map[e.id]=e}function fw(o,e,i){const s=o.name,l=s.length;for(up.lastIndex=0;;){const u=up.exec(s),h=up.lastIndex;let d=u[1];const p=u[2]==="]",m=u[3];if(p&&(d=d|0),m===void 0||m==="["&&h+2===l){Px(i,m===void 0?new lw(d,o,e):new cw(d,o,e));break}else{let v=i.map[d];v===void 0&&(v=new uw(d),Px(i,v)),i=v}}}class ku{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const u=e.getActiveUniform(i,l),h=e.getUniformLocation(i,u.name);fw(u,h,this)}}setValue(e,i,s,l){const u=this.map[i];u!==void 0&&u.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let u=0,h=i.length;u!==h;++u){const d=i[u],p=s[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,u=e.length;l!==u;++l){const h=e[l];h.id in i&&s.push(h)}return s}}function Ix(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const hw=37297;let dw=0;function pw(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),u=Math.min(e+6,i.length);for(let h=l;h<u;h++){const d=h+1;s.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const Bx=new ve;function mw(o){Ne._getMatrix(Bx,Ne.workingColorSpace,o);const e=`mat3( ${Bx.elements.map(i=>i.toFixed(4))} )`;switch(Ne.getTransfer(o)){case tf:return[e,"LinearTransferOETF"];case qe:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function Fx(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),l=o.getShaderInfoLog(e).trim();if(s&&l==="")return"";const u=/ERROR: 0:(\d+)/.exec(l);if(u){const h=parseInt(u[1]);return i.toUpperCase()+`

`+l+`

`+pw(o.getShaderSource(e),h)}else return l}function vw(o,e){const i=mw(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function gw(o,e){let i;switch(e){case OE:i="Linear";break;case zE:i="Reinhard";break;case PE:i="Cineon";break;case IE:i="ACESFilmic";break;case FE:i="AgX";break;case HE:i="Neutral";break;case BE:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Nu=new Q;function _w(){Ne.getLuminanceCoefficients(Nu);const o=Nu.x.toFixed(4),e=Nu.y.toFixed(4),i=Nu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xw(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hl).join(`
`)}function yw(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function Sw(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const u=o.getActiveAttrib(e,l),h=u.name;let d=1;u.type===o.FLOAT_MAT2&&(d=2),u.type===o.FLOAT_MAT3&&(d=3),u.type===o.FLOAT_MAT4&&(d=4),i[h]={type:u.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function Hl(o){return o!==""}function Hx(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Vx(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Mw=/^[ \t]*#include +<([\w\d./]+)>/gm;function nm(o){return o.replace(Mw,bw)}const Ew=new Map;function bw(o,e){let i=me[e];if(i===void 0){const s=Ew.get(e);if(s!==void 0)i=me[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return nm(i)}const Tw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gx(o){return o.replace(Tw,Aw)}function Aw(o,e,i,s){let l="";for(let u=parseInt(e);u<parseInt(i);u++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return l}function kx(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function ww(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===my?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===vy?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Pa&&(e="SHADOWMAP_TYPE_VSM"),e}function Rw(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case wo:case Ro:e="ENVMAP_TYPE_CUBE";break;case $u:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Cw(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case Ro:e="ENVMAP_MODE_REFRACTION";break}return e}function Dw(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case gy:e="ENVMAP_BLENDING_MULTIPLY";break;case LE:e="ENVMAP_BLENDING_MIX";break;case NE:e="ENVMAP_BLENDING_ADD";break}return e}function Uw(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function Lw(o,e,i,s){const l=o.getContext(),u=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=ww(i),m=Rw(i),_=Cw(i),v=Dw(i),y=Uw(i),S=xw(i),E=yw(u),T=l.createProgram();let M,x,N=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Hl).join(`
`),M.length>0&&(M+=`
`),x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Hl).join(`
`),x.length>0&&(x+=`
`)):(M=[kx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hl).join(`
`),x=[kx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+_:"",i.envMap?"#define "+v:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==ka?"#define TONE_MAPPING":"",i.toneMapping!==ka?me.tonemapping_pars_fragment:"",i.toneMapping!==ka?gw("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,vw("linearToOutputTexel",i.outputColorSpace),_w(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Hl).join(`
`)),h=nm(h),h=Hx(h,i),h=Vx(h,i),d=nm(d),d=Hx(d,i),d=Vx(d,i),h=Gx(h),d=Gx(d),i.isRawShaderMaterial!==!0&&(N=`#version 300 es
`,M=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,x=["#define varying in",i.glslVersion===ix?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===ix?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const L=N+M+h,C=N+x+d,q=Ix(l,l.VERTEX_SHADER,L),P=Ix(l,l.FRAGMENT_SHADER,C);l.attachShader(T,q),l.attachShader(T,P),i.index0AttributeName!==void 0?l.bindAttribLocation(T,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(T,0,"position"),l.linkProgram(T);function z(I){if(o.debug.checkShaderErrors){const rt=l.getProgramInfoLog(T).trim(),it=l.getShaderInfoLog(q).trim(),vt=l.getShaderInfoLog(P).trim();let ht=!0,X=!0;if(l.getProgramParameter(T,l.LINK_STATUS)===!1)if(ht=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,T,q,P);else{const nt=Fx(l,q,"vertex"),Y=Fx(l,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(T,l.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+rt+`
`+nt+`
`+Y)}else rt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",rt):(it===""||vt==="")&&(X=!1);X&&(I.diagnostics={runnable:ht,programLog:rt,vertexShader:{log:it,prefix:M},fragmentShader:{log:vt,prefix:x}})}l.deleteShader(q),l.deleteShader(P),F=new ku(l,T),R=Sw(l,T)}let F;this.getUniforms=function(){return F===void 0&&z(this),F};let R;this.getAttributes=function(){return R===void 0&&z(this),R};let A=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=l.getProgramParameter(T,hw)),A},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(T),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=dw++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=q,this.fragmentShader=P,this}let Nw=0;class Ow{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,l=this._getShaderStage(i),u=this._getShaderStage(s),h=this._getShaderCacheForMaterial(e);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(u)===!1&&(h.add(u),u.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new zw(e),i.set(e,s)),s}}class zw{constructor(e){this.id=Nw++,this.code=e,this.usedTimes=0}}function Pw(o,e,i,s,l,u,h){const d=new Mm,p=new Ow,m=new Set,_=[],v=l.logarithmicDepthBuffer,y=l.vertexTextures;let S=l.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(R){return m.add(R),R===0?"uv":`uv${R}`}function M(R,A,I,rt,it){const vt=rt.fog,ht=it.geometry,X=R.isMeshStandardMaterial?rt.environment:null,nt=(R.isMeshStandardMaterial?i:e).get(R.envMap||X),Y=nt&&nt.mapping===$u?nt.image.height:null,_t=E[R.type];R.precision!==null&&(S=l.getMaxPrecision(R.precision),S!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",S,"instead."));const Mt=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,Ut=Mt!==void 0?Mt.length:0;let Qt=0;ht.morphAttributes.position!==void 0&&(Qt=1),ht.morphAttributes.normal!==void 0&&(Qt=2),ht.morphAttributes.color!==void 0&&(Qt=3);let ne,U,k,dt;if(_t){const Re=fa[_t];ne=Re.vertexShader,U=Re.fragmentShader}else ne=R.vertexShader,U=R.fragmentShader,p.update(R),k=p.getVertexShaderID(R),dt=p.getFragmentShaderID(R);const ct=o.getRenderTarget(),Tt=o.state.buffers.depth.getReversed(),Ct=it.isInstancedMesh===!0,Lt=it.isBatchedMesh===!0,yt=!!R.map,bt=!!R.matcap,ge=!!nt,K=!!R.aoMap,Ye=!!R.lightMap,oe=!!R.bumpMap,$t=!!R.normalMap,wt=!!R.displacementMap,ie=!!R.emissiveMap,qt=!!R.metalnessMap,O=!!R.roughnessMap,w=R.anisotropy>0,at=R.clearcoat>0,xt=R.dispersion>0,Et=R.iridescence>0,gt=R.sheen>0,Zt=R.transmission>0,Ot=w&&!!R.anisotropyMap,Bt=at&&!!R.clearcoatMap,Ee=at&&!!R.clearcoatNormalMap,At=at&&!!R.clearcoatRoughnessMap,kt=Et&&!!R.iridescenceMap,ae=Et&&!!R.iridescenceThicknessMap,re=gt&&!!R.sheenColorMap,Gt=gt&&!!R.sheenRoughnessMap,Me=!!R.specularMap,he=!!R.specularColorMap,Xe=!!R.specularIntensityMap,G=Zt&&!!R.transmissionMap,zt=Zt&&!!R.thicknessMap,ft=!!R.gradientMap,St=!!R.alphaMap,Pt=R.alphaTest>0,Ht=!!R.alphaHash,ue=!!R.extensions;let tn=ka;R.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(tn=o.toneMapping);const xn={shaderID:_t,shaderType:R.type,shaderName:R.name,vertexShader:ne,fragmentShader:U,defines:R.defines,customVertexShaderID:k,customFragmentShaderID:dt,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:S,batching:Lt,batchingColor:Lt&&it._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&it.instanceColor!==null,instancingMorph:Ct&&it.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:ct===null?o.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:dr,alphaToCoverage:!!R.alphaToCoverage,map:yt,matcap:bt,envMap:ge,envMapMode:ge&&nt.mapping,envMapCubeUVHeight:Y,aoMap:K,lightMap:Ye,bumpMap:oe,normalMap:$t,displacementMap:y&&wt,emissiveMap:ie,normalMapObjectSpace:$t&&R.normalMapType===XE,normalMapTangentSpace:$t&&R.normalMapType===Ry,metalnessMap:qt,roughnessMap:O,anisotropy:w,anisotropyMap:Ot,clearcoat:at,clearcoatMap:Bt,clearcoatNormalMap:Ee,clearcoatRoughnessMap:At,dispersion:xt,iridescence:Et,iridescenceMap:kt,iridescenceThicknessMap:ae,sheen:gt,sheenColorMap:re,sheenRoughnessMap:Gt,specularMap:Me,specularColorMap:he,specularIntensityMap:Xe,transmission:Zt,transmissionMap:G,thicknessMap:zt,gradientMap:ft,opaque:R.transparent===!1&&R.blending===Mo&&R.alphaToCoverage===!1,alphaMap:St,alphaTest:Pt,alphaHash:Ht,combine:R.combine,mapUv:yt&&T(R.map.channel),aoMapUv:K&&T(R.aoMap.channel),lightMapUv:Ye&&T(R.lightMap.channel),bumpMapUv:oe&&T(R.bumpMap.channel),normalMapUv:$t&&T(R.normalMap.channel),displacementMapUv:wt&&T(R.displacementMap.channel),emissiveMapUv:ie&&T(R.emissiveMap.channel),metalnessMapUv:qt&&T(R.metalnessMap.channel),roughnessMapUv:O&&T(R.roughnessMap.channel),anisotropyMapUv:Ot&&T(R.anisotropyMap.channel),clearcoatMapUv:Bt&&T(R.clearcoatMap.channel),clearcoatNormalMapUv:Ee&&T(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&T(R.clearcoatRoughnessMap.channel),iridescenceMapUv:kt&&T(R.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&T(R.iridescenceThicknessMap.channel),sheenColorMapUv:re&&T(R.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&T(R.sheenRoughnessMap.channel),specularMapUv:Me&&T(R.specularMap.channel),specularColorMapUv:he&&T(R.specularColorMap.channel),specularIntensityMapUv:Xe&&T(R.specularIntensityMap.channel),transmissionMapUv:G&&T(R.transmissionMap.channel),thicknessMapUv:zt&&T(R.thicknessMap.channel),alphaMapUv:St&&T(R.alphaMap.channel),vertexTangents:!!ht.attributes.tangent&&($t||w),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,pointsUvs:it.isPoints===!0&&!!ht.attributes.uv&&(yt||St),fog:!!vt,useFog:R.fog===!0,fogExp2:!!vt&&vt.isFogExp2,flatShading:R.flatShading===!0,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:v,reverseDepthBuffer:Tt,skinning:it.isSkinnedMesh===!0,morphTargets:ht.morphAttributes.position!==void 0,morphNormals:ht.morphAttributes.normal!==void 0,morphColors:ht.morphAttributes.color!==void 0,morphTargetsCount:Ut,morphTextureStride:Qt,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:R.dithering,shadowMapEnabled:o.shadowMap.enabled&&I.length>0,shadowMapType:o.shadowMap.type,toneMapping:tn,decodeVideoTexture:yt&&R.map.isVideoTexture===!0&&Ne.getTransfer(R.map.colorSpace)===qe,decodeVideoTextureEmissive:ie&&R.emissiveMap.isVideoTexture===!0&&Ne.getTransfer(R.emissiveMap.colorSpace)===qe,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===Yi,flipSided:R.side===Gn,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:ue&&R.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&R.extensions.multiDraw===!0||Lt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return xn.vertexUv1s=m.has(1),xn.vertexUv2s=m.has(2),xn.vertexUv3s=m.has(3),m.clear(),xn}function x(R){const A=[];if(R.shaderID?A.push(R.shaderID):(A.push(R.customVertexShaderID),A.push(R.customFragmentShaderID)),R.defines!==void 0)for(const I in R.defines)A.push(I),A.push(R.defines[I]);return R.isRawShaderMaterial===!1&&(N(A,R),L(A,R),A.push(o.outputColorSpace)),A.push(R.customProgramCacheKey),A.join()}function N(R,A){R.push(A.precision),R.push(A.outputColorSpace),R.push(A.envMapMode),R.push(A.envMapCubeUVHeight),R.push(A.mapUv),R.push(A.alphaMapUv),R.push(A.lightMapUv),R.push(A.aoMapUv),R.push(A.bumpMapUv),R.push(A.normalMapUv),R.push(A.displacementMapUv),R.push(A.emissiveMapUv),R.push(A.metalnessMapUv),R.push(A.roughnessMapUv),R.push(A.anisotropyMapUv),R.push(A.clearcoatMapUv),R.push(A.clearcoatNormalMapUv),R.push(A.clearcoatRoughnessMapUv),R.push(A.iridescenceMapUv),R.push(A.iridescenceThicknessMapUv),R.push(A.sheenColorMapUv),R.push(A.sheenRoughnessMapUv),R.push(A.specularMapUv),R.push(A.specularColorMapUv),R.push(A.specularIntensityMapUv),R.push(A.transmissionMapUv),R.push(A.thicknessMapUv),R.push(A.combine),R.push(A.fogExp2),R.push(A.sizeAttenuation),R.push(A.morphTargetsCount),R.push(A.morphAttributeCount),R.push(A.numDirLights),R.push(A.numPointLights),R.push(A.numSpotLights),R.push(A.numSpotLightMaps),R.push(A.numHemiLights),R.push(A.numRectAreaLights),R.push(A.numDirLightShadows),R.push(A.numPointLightShadows),R.push(A.numSpotLightShadows),R.push(A.numSpotLightShadowsWithMaps),R.push(A.numLightProbes),R.push(A.shadowMapType),R.push(A.toneMapping),R.push(A.numClippingPlanes),R.push(A.numClipIntersection),R.push(A.depthPacking)}function L(R,A){d.disableAll(),A.supportsVertexTextures&&d.enable(0),A.instancing&&d.enable(1),A.instancingColor&&d.enable(2),A.instancingMorph&&d.enable(3),A.matcap&&d.enable(4),A.envMap&&d.enable(5),A.normalMapObjectSpace&&d.enable(6),A.normalMapTangentSpace&&d.enable(7),A.clearcoat&&d.enable(8),A.iridescence&&d.enable(9),A.alphaTest&&d.enable(10),A.vertexColors&&d.enable(11),A.vertexAlphas&&d.enable(12),A.vertexUv1s&&d.enable(13),A.vertexUv2s&&d.enable(14),A.vertexUv3s&&d.enable(15),A.vertexTangents&&d.enable(16),A.anisotropy&&d.enable(17),A.alphaHash&&d.enable(18),A.batching&&d.enable(19),A.dispersion&&d.enable(20),A.batchingColor&&d.enable(21),R.push(d.mask),d.disableAll(),A.fog&&d.enable(0),A.useFog&&d.enable(1),A.flatShading&&d.enable(2),A.logarithmicDepthBuffer&&d.enable(3),A.reverseDepthBuffer&&d.enable(4),A.skinning&&d.enable(5),A.morphTargets&&d.enable(6),A.morphNormals&&d.enable(7),A.morphColors&&d.enable(8),A.premultipliedAlpha&&d.enable(9),A.shadowMapEnabled&&d.enable(10),A.doubleSided&&d.enable(11),A.flipSided&&d.enable(12),A.useDepthPacking&&d.enable(13),A.dithering&&d.enable(14),A.transmission&&d.enable(15),A.sheen&&d.enable(16),A.opaque&&d.enable(17),A.pointsUvs&&d.enable(18),A.decodeVideoTexture&&d.enable(19),A.decodeVideoTextureEmissive&&d.enable(20),A.alphaToCoverage&&d.enable(21),R.push(d.mask)}function C(R){const A=E[R.type];let I;if(A){const rt=fa[A];I=xb.clone(rt.uniforms)}else I=R.uniforms;return I}function q(R,A){let I;for(let rt=0,it=_.length;rt<it;rt++){const vt=_[rt];if(vt.cacheKey===A){I=vt,++I.usedTimes;break}}return I===void 0&&(I=new Lw(o,A,R,u),_.push(I)),I}function P(R){if(--R.usedTimes===0){const A=_.indexOf(R);_[A]=_[_.length-1],_.pop(),R.destroy()}}function z(R){p.remove(R)}function F(){p.dispose()}return{getParameters:M,getProgramCacheKey:x,getUniforms:C,acquireProgram:q,releaseProgram:P,releaseShaderCache:z,programs:_,dispose:F}}function Iw(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function l(h,d,p){o.get(h)[d]=p}function u(){o=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:u}}function Bw(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function Xx(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function Wx(){const o=[];let e=0;const i=[],s=[],l=[];function u(){e=0,i.length=0,s.length=0,l.length=0}function h(v,y,S,E,T,M){let x=o[e];return x===void 0?(x={id:v.id,object:v,geometry:y,material:S,groupOrder:E,renderOrder:v.renderOrder,z:T,group:M},o[e]=x):(x.id=v.id,x.object=v,x.geometry=y,x.material=S,x.groupOrder=E,x.renderOrder=v.renderOrder,x.z=T,x.group=M),e++,x}function d(v,y,S,E,T,M){const x=h(v,y,S,E,T,M);S.transmission>0?s.push(x):S.transparent===!0?l.push(x):i.push(x)}function p(v,y,S,E,T,M){const x=h(v,y,S,E,T,M);S.transmission>0?s.unshift(x):S.transparent===!0?l.unshift(x):i.unshift(x)}function m(v,y){i.length>1&&i.sort(v||Bw),s.length>1&&s.sort(y||Xx),l.length>1&&l.sort(y||Xx)}function _(){for(let v=e,y=o.length;v<y;v++){const S=o[v];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:i,transmissive:s,transparent:l,init:u,push:d,unshift:p,finish:_,sort:m}}function Fw(){let o=new WeakMap;function e(s,l){const u=o.get(s);let h;return u===void 0?(h=new Wx,o.set(s,[h])):l>=u.length?(h=new Wx,u.push(h)):h=u[l],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function Hw(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new Q,color:new _e};break;case"SpotLight":i={position:new Q,direction:new Q,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new Q,color:new _e,distance:0,decay:0};break;case"HemisphereLight":i={direction:new Q,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":i={color:new _e,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return o[e.id]=i,i}}}function Vw(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let Gw=0;function kw(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function Xw(o){const e=new Hw,i=Vw(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new Q);const l=new Q,u=new Se,h=new Se;function d(m){let _=0,v=0,y=0;for(let R=0;R<9;R++)s.probe[R].set(0,0,0);let S=0,E=0,T=0,M=0,x=0,N=0,L=0,C=0,q=0,P=0,z=0;m.sort(kw);for(let R=0,A=m.length;R<A;R++){const I=m[R],rt=I.color,it=I.intensity,vt=I.distance,ht=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)_+=rt.r*it,v+=rt.g*it,y+=rt.b*it;else if(I.isLightProbe){for(let X=0;X<9;X++)s.probe[X].addScaledVector(I.sh.coefficients[X],it);z++}else if(I.isDirectionalLight){const X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const nt=I.shadow,Y=i.get(I);Y.shadowIntensity=nt.intensity,Y.shadowBias=nt.bias,Y.shadowNormalBias=nt.normalBias,Y.shadowRadius=nt.radius,Y.shadowMapSize=nt.mapSize,s.directionalShadow[S]=Y,s.directionalShadowMap[S]=ht,s.directionalShadowMatrix[S]=I.shadow.matrix,N++}s.directional[S]=X,S++}else if(I.isSpotLight){const X=e.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(rt).multiplyScalar(it),X.distance=vt,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,s.spot[T]=X;const nt=I.shadow;if(I.map&&(s.spotLightMap[q]=I.map,q++,nt.updateMatrices(I),I.castShadow&&P++),s.spotLightMatrix[T]=nt.matrix,I.castShadow){const Y=i.get(I);Y.shadowIntensity=nt.intensity,Y.shadowBias=nt.bias,Y.shadowNormalBias=nt.normalBias,Y.shadowRadius=nt.radius,Y.shadowMapSize=nt.mapSize,s.spotShadow[T]=Y,s.spotShadowMap[T]=ht,C++}T++}else if(I.isRectAreaLight){const X=e.get(I);X.color.copy(rt).multiplyScalar(it),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),s.rectArea[M]=X,M++}else if(I.isPointLight){const X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){const nt=I.shadow,Y=i.get(I);Y.shadowIntensity=nt.intensity,Y.shadowBias=nt.bias,Y.shadowNormalBias=nt.normalBias,Y.shadowRadius=nt.radius,Y.shadowMapSize=nt.mapSize,Y.shadowCameraNear=nt.camera.near,Y.shadowCameraFar=nt.camera.far,s.pointShadow[E]=Y,s.pointShadowMap[E]=ht,s.pointShadowMatrix[E]=I.shadow.matrix,L++}s.point[E]=X,E++}else if(I.isHemisphereLight){const X=e.get(I);X.skyColor.copy(I.color).multiplyScalar(it),X.groundColor.copy(I.groundColor).multiplyScalar(it),s.hemi[x]=X,x++}}M>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Nt.LTC_FLOAT_1,s.rectAreaLTC2=Nt.LTC_FLOAT_2):(s.rectAreaLTC1=Nt.LTC_HALF_1,s.rectAreaLTC2=Nt.LTC_HALF_2)),s.ambient[0]=_,s.ambient[1]=v,s.ambient[2]=y;const F=s.hash;(F.directionalLength!==S||F.pointLength!==E||F.spotLength!==T||F.rectAreaLength!==M||F.hemiLength!==x||F.numDirectionalShadows!==N||F.numPointShadows!==L||F.numSpotShadows!==C||F.numSpotMaps!==q||F.numLightProbes!==z)&&(s.directional.length=S,s.spot.length=T,s.rectArea.length=M,s.point.length=E,s.hemi.length=x,s.directionalShadow.length=N,s.directionalShadowMap.length=N,s.pointShadow.length=L,s.pointShadowMap.length=L,s.spotShadow.length=C,s.spotShadowMap.length=C,s.directionalShadowMatrix.length=N,s.pointShadowMatrix.length=L,s.spotLightMatrix.length=C+q-P,s.spotLightMap.length=q,s.numSpotLightShadowsWithMaps=P,s.numLightProbes=z,F.directionalLength=S,F.pointLength=E,F.spotLength=T,F.rectAreaLength=M,F.hemiLength=x,F.numDirectionalShadows=N,F.numPointShadows=L,F.numSpotShadows=C,F.numSpotMaps=q,F.numLightProbes=z,s.version=Gw++)}function p(m,_){let v=0,y=0,S=0,E=0,T=0;const M=_.matrixWorldInverse;for(let x=0,N=m.length;x<N;x++){const L=m[x];if(L.isDirectionalLight){const C=s.directional[v];C.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),C.direction.sub(l),C.direction.transformDirection(M),v++}else if(L.isSpotLight){const C=s.spot[S];C.position.setFromMatrixPosition(L.matrixWorld),C.position.applyMatrix4(M),C.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),C.direction.sub(l),C.direction.transformDirection(M),S++}else if(L.isRectAreaLight){const C=s.rectArea[E];C.position.setFromMatrixPosition(L.matrixWorld),C.position.applyMatrix4(M),h.identity(),u.copy(L.matrixWorld),u.premultiply(M),h.extractRotation(u),C.halfWidth.set(L.width*.5,0,0),C.halfHeight.set(0,L.height*.5,0),C.halfWidth.applyMatrix4(h),C.halfHeight.applyMatrix4(h),E++}else if(L.isPointLight){const C=s.point[y];C.position.setFromMatrixPosition(L.matrixWorld),C.position.applyMatrix4(M),y++}else if(L.isHemisphereLight){const C=s.hemi[T];C.direction.setFromMatrixPosition(L.matrixWorld),C.direction.transformDirection(M),T++}}}return{setup:d,setupView:p,state:s}}function qx(o){const e=new Xw(o),i=[],s=[];function l(_){m.camera=_,i.length=0,s.length=0}function u(_){i.push(_)}function h(_){s.push(_)}function d(){e.setup(i)}function p(_){e.setupView(i,_)}const m={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:m,setupLights:d,setupLightsView:p,pushLight:u,pushShadow:h}}function Ww(o){let e=new WeakMap;function i(l,u=0){const h=e.get(l);let d;return h===void 0?(d=new qx(o),e.set(l,[d])):u>=h.length?(d=new qx(o),h.push(d)):d=h[u],d}function s(){e=new WeakMap}return{get:i,dispose:s}}class qw extends Po{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=GE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Yw extends Po{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const jw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zw=`uniform sampler2D shadow_pass;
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
}`;function Kw(o,e,i){let s=new Em;const l=new ce,u=new ce,h=new Oe,d=new qw({depthPacking:kE}),p=new Yw,m={},_=i.maxTextureSize,v={[Wa]:Gn,[Gn]:Wa,[Yi]:Yi},y=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:jw,fragmentShader:Zw}),S=y.clone();S.defines.HORIZONTAL_PASS=1;const E=new ci;E.setAttribute("position",new Vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new Je(E,y),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=my;let x=this.type;this.render=function(P,z,F){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||P.length===0)return;const R=o.getRenderTarget(),A=o.getActiveCubeFace(),I=o.getActiveMipmapLevel(),rt=o.state;rt.setBlending(Ls),rt.buffers.color.setClear(1,1,1,1),rt.buffers.depth.setTest(!0),rt.setScissorTest(!1);const it=x!==Pa&&this.type===Pa,vt=x===Pa&&this.type!==Pa;for(let ht=0,X=P.length;ht<X;ht++){const nt=P[ht],Y=nt.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;l.copy(Y.mapSize);const _t=Y.getFrameExtents();if(l.multiply(_t),u.copy(Y.mapSize),(l.x>_||l.y>_)&&(l.x>_&&(u.x=Math.floor(_/_t.x),l.x=u.x*_t.x,Y.mapSize.x=u.x),l.y>_&&(u.y=Math.floor(_/_t.y),l.y=u.y*_t.y,Y.mapSize.y=u.y)),Y.map===null||it===!0||vt===!0){const Ut=this.type!==Pa?{minFilter:Ti,magFilter:Ti}:{};Y.map!==null&&Y.map.dispose(),Y.map=new li(l.x,l.y,Ut),Y.map.texture.name=nt.name+".shadowMap",Y.camera.updateProjectionMatrix()}o.setRenderTarget(Y.map),o.clear();const Mt=Y.getViewportCount();for(let Ut=0;Ut<Mt;Ut++){const Qt=Y.getViewport(Ut);h.set(u.x*Qt.x,u.y*Qt.y,u.x*Qt.z,u.y*Qt.w),rt.viewport(h),Y.updateMatrices(nt,Ut),s=Y.getFrustum(),C(z,F,Y.camera,nt,this.type)}Y.isPointLightShadow!==!0&&this.type===Pa&&N(Y,F),Y.needsUpdate=!1}x=this.type,M.needsUpdate=!1,o.setRenderTarget(R,A,I)};function N(P,z){const F=e.update(T);y.defines.VSM_SAMPLES!==P.blurSamples&&(y.defines.VSM_SAMPLES=P.blurSamples,S.defines.VSM_SAMPLES=P.blurSamples,y.needsUpdate=!0,S.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new li(l.x,l.y)),y.uniforms.shadow_pass.value=P.map.texture,y.uniforms.resolution.value=P.mapSize,y.uniforms.radius.value=P.radius,o.setRenderTarget(P.mapPass),o.clear(),o.renderBufferDirect(z,null,F,y,T,null),S.uniforms.shadow_pass.value=P.mapPass.texture,S.uniforms.resolution.value=P.mapSize,S.uniforms.radius.value=P.radius,o.setRenderTarget(P.map),o.clear(),o.renderBufferDirect(z,null,F,S,T,null)}function L(P,z,F,R){let A=null;const I=F.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(I!==void 0)A=I;else if(A=F.isPointLight===!0?p:d,o.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0){const rt=A.uuid,it=z.uuid;let vt=m[rt];vt===void 0&&(vt={},m[rt]=vt);let ht=vt[it];ht===void 0&&(ht=A.clone(),vt[it]=ht,z.addEventListener("dispose",q)),A=ht}if(A.visible=z.visible,A.wireframe=z.wireframe,R===Pa?A.side=z.shadowSide!==null?z.shadowSide:z.side:A.side=z.shadowSide!==null?z.shadowSide:v[z.side],A.alphaMap=z.alphaMap,A.alphaTest=z.alphaTest,A.map=z.map,A.clipShadows=z.clipShadows,A.clippingPlanes=z.clippingPlanes,A.clipIntersection=z.clipIntersection,A.displacementMap=z.displacementMap,A.displacementScale=z.displacementScale,A.displacementBias=z.displacementBias,A.wireframeLinewidth=z.wireframeLinewidth,A.linewidth=z.linewidth,F.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const rt=o.properties.get(A);rt.light=F}return A}function C(P,z,F,R,A){if(P.visible===!1)return;if(P.layers.test(z.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&A===Pa)&&(!P.frustumCulled||s.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,P.matrixWorld);const it=e.update(P),vt=P.material;if(Array.isArray(vt)){const ht=it.groups;for(let X=0,nt=ht.length;X<nt;X++){const Y=ht[X],_t=vt[Y.materialIndex];if(_t&&_t.visible){const Mt=L(P,_t,R,A);P.onBeforeShadow(o,P,z,F,it,Mt,Y),o.renderBufferDirect(F,null,it,Mt,P,Y),P.onAfterShadow(o,P,z,F,it,Mt,Y)}}}else if(vt.visible){const ht=L(P,vt,R,A);P.onBeforeShadow(o,P,z,F,it,ht,null),o.renderBufferDirect(F,null,it,ht,P,null),P.onAfterShadow(o,P,z,F,it,ht,null)}}const rt=P.children;for(let it=0,vt=rt.length;it<vt;it++)C(rt[it],z,F,R,A)}function q(P){P.target.removeEventListener("dispose",q);for(const F in m){const R=m[F],A=P.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}const Qw={[_p]:Yu,[xp]:Mp,[yp]:Ep,[Ao]:Sp,[Yu]:_p,[Mp]:xp,[Ep]:yp,[Sp]:Ao};function Jw(o,e){function i(){let G=!1;const zt=new Oe;let ft=null;const St=new Oe(0,0,0,0);return{setMask:function(Pt){ft!==Pt&&!G&&(o.colorMask(Pt,Pt,Pt,Pt),ft=Pt)},setLocked:function(Pt){G=Pt},setClear:function(Pt,Ht,ue,tn,xn){xn===!0&&(Pt*=tn,Ht*=tn,ue*=tn),zt.set(Pt,Ht,ue,tn),St.equals(zt)===!1&&(o.clearColor(Pt,Ht,ue,tn),St.copy(zt))},reset:function(){G=!1,ft=null,St.set(-1,0,0,0)}}}function s(){let G=!1,zt=!1,ft=null,St=null,Pt=null;return{setReversed:function(Ht){if(zt!==Ht){const ue=e.get("EXT_clip_control");zt?ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.ZERO_TO_ONE_EXT):ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.NEGATIVE_ONE_TO_ONE_EXT);const tn=Pt;Pt=null,this.setClear(tn)}zt=Ht},getReversed:function(){return zt},setTest:function(Ht){Ht?ct(o.DEPTH_TEST):Tt(o.DEPTH_TEST)},setMask:function(Ht){ft!==Ht&&!G&&(o.depthMask(Ht),ft=Ht)},setFunc:function(Ht){if(zt&&(Ht=Qw[Ht]),St!==Ht){switch(Ht){case _p:o.depthFunc(o.NEVER);break;case Yu:o.depthFunc(o.ALWAYS);break;case xp:o.depthFunc(o.LESS);break;case Ao:o.depthFunc(o.LEQUAL);break;case yp:o.depthFunc(o.EQUAL);break;case Sp:o.depthFunc(o.GEQUAL);break;case Mp:o.depthFunc(o.GREATER);break;case Ep:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}St=Ht}},setLocked:function(Ht){G=Ht},setClear:function(Ht){Pt!==Ht&&(zt&&(Ht=1-Ht),o.clearDepth(Ht),Pt=Ht)},reset:function(){G=!1,ft=null,St=null,Pt=null,zt=!1}}}function l(){let G=!1,zt=null,ft=null,St=null,Pt=null,Ht=null,ue=null,tn=null,xn=null;return{setTest:function(Re){G||(Re?ct(o.STENCIL_TEST):Tt(o.STENCIL_TEST))},setMask:function(Re){zt!==Re&&!G&&(o.stencilMask(Re),zt=Re)},setFunc:function(Re,$e,yn){(ft!==Re||St!==$e||Pt!==yn)&&(o.stencilFunc(Re,$e,yn),ft=Re,St=$e,Pt=yn)},setOp:function(Re,$e,yn){(Ht!==Re||ue!==$e||tn!==yn)&&(o.stencilOp(Re,$e,yn),Ht=Re,ue=$e,tn=yn)},setLocked:function(Re){G=Re},setClear:function(Re){xn!==Re&&(o.clearStencil(Re),xn=Re)},reset:function(){G=!1,zt=null,ft=null,St=null,Pt=null,Ht=null,ue=null,tn=null,xn=null}}}const u=new i,h=new s,d=new l,p=new WeakMap,m=new WeakMap;let _={},v={},y=new WeakMap,S=[],E=null,T=!1,M=null,x=null,N=null,L=null,C=null,q=null,P=null,z=new _e(0,0,0),F=0,R=!1,A=null,I=null,rt=null,it=null,vt=null;const ht=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,nt=0;const Y=o.getParameter(o.VERSION);Y.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(Y)[1]),X=nt>=1):Y.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),X=nt>=2);let _t=null,Mt={};const Ut=o.getParameter(o.SCISSOR_BOX),Qt=o.getParameter(o.VIEWPORT),ne=new Oe().fromArray(Ut),U=new Oe().fromArray(Qt);function k(G,zt,ft,St){const Pt=new Uint8Array(4),Ht=o.createTexture();o.bindTexture(G,Ht),o.texParameteri(G,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(G,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let ue=0;ue<ft;ue++)G===o.TEXTURE_3D||G===o.TEXTURE_2D_ARRAY?o.texImage3D(zt,0,o.RGBA,1,1,St,0,o.RGBA,o.UNSIGNED_BYTE,Pt):o.texImage2D(zt+ue,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Pt);return Ht}const dt={};dt[o.TEXTURE_2D]=k(o.TEXTURE_2D,o.TEXTURE_2D,1),dt[o.TEXTURE_CUBE_MAP]=k(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[o.TEXTURE_2D_ARRAY]=k(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),dt[o.TEXTURE_3D]=k(o.TEXTURE_3D,o.TEXTURE_3D,1,1),u.setClear(0,0,0,1),h.setClear(1),d.setClear(0),ct(o.DEPTH_TEST),h.setFunc(Ao),oe(!1),$t(J_),ct(o.CULL_FACE),K(Ls);function ct(G){_[G]!==!0&&(o.enable(G),_[G]=!0)}function Tt(G){_[G]!==!1&&(o.disable(G),_[G]=!1)}function Ct(G,zt){return v[G]!==zt?(o.bindFramebuffer(G,zt),v[G]=zt,G===o.DRAW_FRAMEBUFFER&&(v[o.FRAMEBUFFER]=zt),G===o.FRAMEBUFFER&&(v[o.DRAW_FRAMEBUFFER]=zt),!0):!1}function Lt(G,zt){let ft=S,St=!1;if(G){ft=y.get(zt),ft===void 0&&(ft=[],y.set(zt,ft));const Pt=G.textures;if(ft.length!==Pt.length||ft[0]!==o.COLOR_ATTACHMENT0){for(let Ht=0,ue=Pt.length;Ht<ue;Ht++)ft[Ht]=o.COLOR_ATTACHMENT0+Ht;ft.length=Pt.length,St=!0}}else ft[0]!==o.BACK&&(ft[0]=o.BACK,St=!0);St&&o.drawBuffers(ft)}function yt(G){return E!==G?(o.useProgram(G),E=G,!0):!1}const bt={[ur]:o.FUNC_ADD,[vE]:o.FUNC_SUBTRACT,[gE]:o.FUNC_REVERSE_SUBTRACT};bt[_E]=o.MIN,bt[xE]=o.MAX;const ge={[yE]:o.ZERO,[qu]:o.ONE,[SE]:o.SRC_COLOR,[gp]:o.SRC_ALPHA,[wE]:o.SRC_ALPHA_SATURATE,[TE]:o.DST_COLOR,[EE]:o.DST_ALPHA,[ME]:o.ONE_MINUS_SRC_COLOR,[To]:o.ONE_MINUS_SRC_ALPHA,[AE]:o.ONE_MINUS_DST_COLOR,[bE]:o.ONE_MINUS_DST_ALPHA,[RE]:o.CONSTANT_COLOR,[CE]:o.ONE_MINUS_CONSTANT_COLOR,[DE]:o.CONSTANT_ALPHA,[UE]:o.ONE_MINUS_CONSTANT_ALPHA};function K(G,zt,ft,St,Pt,Ht,ue,tn,xn,Re){if(G===Ls){T===!0&&(Tt(o.BLEND),T=!1);return}if(T===!1&&(ct(o.BLEND),T=!0),G!==dm){if(G!==M||Re!==R){if((x!==ur||C!==ur)&&(o.blendEquation(o.FUNC_ADD),x=ur,C=ur),Re)switch(G){case Mo:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case vp:o.blendFunc(o.ONE,o.ONE);break;case $_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case tx:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Mo:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case vp:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case $_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case tx:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}N=null,L=null,q=null,P=null,z.set(0,0,0),F=0,M=G,R=Re}return}Pt=Pt||zt,Ht=Ht||ft,ue=ue||St,(zt!==x||Pt!==C)&&(o.blendEquationSeparate(bt[zt],bt[Pt]),x=zt,C=Pt),(ft!==N||St!==L||Ht!==q||ue!==P)&&(o.blendFuncSeparate(ge[ft],ge[St],ge[Ht],ge[ue]),N=ft,L=St,q=Ht,P=ue),(tn.equals(z)===!1||xn!==F)&&(o.blendColor(tn.r,tn.g,tn.b,xn),z.copy(tn),F=xn),M=G,R=!1}function Ye(G,zt){G.side===Yi?Tt(o.CULL_FACE):ct(o.CULL_FACE);let ft=G.side===Gn;zt&&(ft=!ft),oe(ft),G.blending===Mo&&G.transparent===!1?K(Ls):K(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),h.setFunc(G.depthFunc),h.setTest(G.depthTest),h.setMask(G.depthWrite),u.setMask(G.colorWrite);const St=G.stencilWrite;d.setTest(St),St&&(d.setMask(G.stencilWriteMask),d.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),d.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),ie(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ct(o.SAMPLE_ALPHA_TO_COVERAGE):Tt(o.SAMPLE_ALPHA_TO_COVERAGE)}function oe(G){A!==G&&(G?o.frontFace(o.CW):o.frontFace(o.CCW),A=G)}function $t(G){G!==pE?(ct(o.CULL_FACE),G!==I&&(G===J_?o.cullFace(o.BACK):G===mE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Tt(o.CULL_FACE),I=G}function wt(G){G!==rt&&(X&&o.lineWidth(G),rt=G)}function ie(G,zt,ft){G?(ct(o.POLYGON_OFFSET_FILL),(it!==zt||vt!==ft)&&(o.polygonOffset(zt,ft),it=zt,vt=ft)):Tt(o.POLYGON_OFFSET_FILL)}function qt(G){G?ct(o.SCISSOR_TEST):Tt(o.SCISSOR_TEST)}function O(G){G===void 0&&(G=o.TEXTURE0+ht-1),_t!==G&&(o.activeTexture(G),_t=G)}function w(G,zt,ft){ft===void 0&&(_t===null?ft=o.TEXTURE0+ht-1:ft=_t);let St=Mt[ft];St===void 0&&(St={type:void 0,texture:void 0},Mt[ft]=St),(St.type!==G||St.texture!==zt)&&(_t!==ft&&(o.activeTexture(ft),_t=ft),o.bindTexture(G,zt||dt[G]),St.type=G,St.texture=zt)}function at(){const G=Mt[_t];G!==void 0&&G.type!==void 0&&(o.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function xt(){try{o.compressedTexImage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Et(){try{o.compressedTexImage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function gt(){try{o.texSubImage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Zt(){try{o.texSubImage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ot(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Bt(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ee(){try{o.texStorage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function At(){try{o.texStorage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function kt(){try{o.texImage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ae(){try{o.texImage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function re(G){ne.equals(G)===!1&&(o.scissor(G.x,G.y,G.z,G.w),ne.copy(G))}function Gt(G){U.equals(G)===!1&&(o.viewport(G.x,G.y,G.z,G.w),U.copy(G))}function Me(G,zt){let ft=m.get(zt);ft===void 0&&(ft=new WeakMap,m.set(zt,ft));let St=ft.get(G);St===void 0&&(St=o.getUniformBlockIndex(zt,G.name),ft.set(G,St))}function he(G,zt){const St=m.get(zt).get(G);p.get(zt)!==St&&(o.uniformBlockBinding(zt,St,G.__bindingPointIndex),p.set(zt,St))}function Xe(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),_={},_t=null,Mt={},v={},y=new WeakMap,S=[],E=null,T=!1,M=null,x=null,N=null,L=null,C=null,q=null,P=null,z=new _e(0,0,0),F=0,R=!1,A=null,I=null,rt=null,it=null,vt=null,ne.set(0,0,o.canvas.width,o.canvas.height),U.set(0,0,o.canvas.width,o.canvas.height),u.reset(),h.reset(),d.reset()}return{buffers:{color:u,depth:h,stencil:d},enable:ct,disable:Tt,bindFramebuffer:Ct,drawBuffers:Lt,useProgram:yt,setBlending:K,setMaterial:Ye,setFlipSided:oe,setCullFace:$t,setLineWidth:wt,setPolygonOffset:ie,setScissorTest:qt,activeTexture:O,bindTexture:w,unbindTexture:at,compressedTexImage2D:xt,compressedTexImage3D:Et,texImage2D:kt,texImage3D:ae,updateUBOMapping:Me,uniformBlockBinding:he,texStorage2D:Ee,texStorage3D:At,texSubImage2D:gt,texSubImage3D:Zt,compressedTexSubImage2D:Ot,compressedTexSubImage3D:Bt,scissor:re,viewport:Gt,reset:Xe}}function Yx(o,e,i,s){const l=$w(s);switch(i){case My:return o*e;case by:return o*e;case Ty:return o*e*2;case gm:return o*e/l.components*l.byteLength;case _m:return o*e/l.components*l.byteLength;case Ay:return o*e*2/l.components*l.byteLength;case xm:return o*e*2/l.components*l.byteLength;case Ey:return o*e*3/l.components*l.byteLength;case bi:return o*e*4/l.components*l.byteLength;case ym:return o*e*4/l.components*l.byteLength;case Iu:case Bu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Fu:case Hu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Cp:case Up:return Math.max(o,16)*Math.max(e,8)/4;case Rp:case Dp:return Math.max(o,8)*Math.max(e,8)/2;case Lp:case Np:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Op:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case zp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Pp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Ip:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Bp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Fp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Hp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Vp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Gp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case kp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Xp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Wp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case qp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Yp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case jp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Vu:case Zp:case Kp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case wy:case Qp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Jp:case $p:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function $w(o){switch(o){case qa:case xy:return{byteLength:1,components:1};case Vl:case yy:case Ki:return{byteLength:2,components:1};case mm:case vm:return{byteLength:2,components:4};case Ns:case pm:case da:return{byteLength:4,components:1};case Sy:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}function t3(o,e,i,s,l,u,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new ce,_=new WeakMap;let v;const y=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(O,w){return S?new OffscreenCanvas(O,w):Zu("canvas")}function T(O,w,at){let xt=1;const Et=qt(O);if((Et.width>at||Et.height>at)&&(xt=at/Math.max(Et.width,Et.height)),xt<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const gt=Math.floor(xt*Et.width),Zt=Math.floor(xt*Et.height);v===void 0&&(v=E(gt,Zt));const Ot=w?E(gt,Zt):v;return Ot.width=gt,Ot.height=Zt,Ot.getContext("2d").drawImage(O,0,0,gt,Zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Et.width+"x"+Et.height+") to ("+gt+"x"+Zt+")."),Ot}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Et.width+"x"+Et.height+")."),O;return O}function M(O){return O.generateMipmaps}function x(O){o.generateMipmap(O)}function N(O){return O.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?o.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function L(O,w,at,xt,Et=!1){if(O!==null){if(o[O]!==void 0)return o[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let gt=w;if(w===o.RED&&(at===o.FLOAT&&(gt=o.R32F),at===o.HALF_FLOAT&&(gt=o.R16F),at===o.UNSIGNED_BYTE&&(gt=o.R8)),w===o.RED_INTEGER&&(at===o.UNSIGNED_BYTE&&(gt=o.R8UI),at===o.UNSIGNED_SHORT&&(gt=o.R16UI),at===o.UNSIGNED_INT&&(gt=o.R32UI),at===o.BYTE&&(gt=o.R8I),at===o.SHORT&&(gt=o.R16I),at===o.INT&&(gt=o.R32I)),w===o.RG&&(at===o.FLOAT&&(gt=o.RG32F),at===o.HALF_FLOAT&&(gt=o.RG16F),at===o.UNSIGNED_BYTE&&(gt=o.RG8)),w===o.RG_INTEGER&&(at===o.UNSIGNED_BYTE&&(gt=o.RG8UI),at===o.UNSIGNED_SHORT&&(gt=o.RG16UI),at===o.UNSIGNED_INT&&(gt=o.RG32UI),at===o.BYTE&&(gt=o.RG8I),at===o.SHORT&&(gt=o.RG16I),at===o.INT&&(gt=o.RG32I)),w===o.RGB_INTEGER&&(at===o.UNSIGNED_BYTE&&(gt=o.RGB8UI),at===o.UNSIGNED_SHORT&&(gt=o.RGB16UI),at===o.UNSIGNED_INT&&(gt=o.RGB32UI),at===o.BYTE&&(gt=o.RGB8I),at===o.SHORT&&(gt=o.RGB16I),at===o.INT&&(gt=o.RGB32I)),w===o.RGBA_INTEGER&&(at===o.UNSIGNED_BYTE&&(gt=o.RGBA8UI),at===o.UNSIGNED_SHORT&&(gt=o.RGBA16UI),at===o.UNSIGNED_INT&&(gt=o.RGBA32UI),at===o.BYTE&&(gt=o.RGBA8I),at===o.SHORT&&(gt=o.RGBA16I),at===o.INT&&(gt=o.RGBA32I)),w===o.RGB&&at===o.UNSIGNED_INT_5_9_9_9_REV&&(gt=o.RGB9_E5),w===o.RGBA){const Zt=Et?tf:Ne.getTransfer(xt);at===o.FLOAT&&(gt=o.RGBA32F),at===o.HALF_FLOAT&&(gt=o.RGBA16F),at===o.UNSIGNED_BYTE&&(gt=Zt===qe?o.SRGB8_ALPHA8:o.RGBA8),at===o.UNSIGNED_SHORT_4_4_4_4&&(gt=o.RGBA4),at===o.UNSIGNED_SHORT_5_5_5_1&&(gt=o.RGB5_A1)}return(gt===o.R16F||gt===o.R32F||gt===o.RG16F||gt===o.RG32F||gt===o.RGBA16F||gt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),gt}function C(O,w){let at;return O?w===null||w===Ns||w===Co?at=o.DEPTH24_STENCIL8:w===da?at=o.DEPTH32F_STENCIL8:w===Vl&&(at=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ns||w===Co?at=o.DEPTH_COMPONENT24:w===da?at=o.DEPTH_COMPONENT32F:w===Vl&&(at=o.DEPTH_COMPONENT16),at}function q(O,w){return M(O)===!0||O.isFramebufferTexture&&O.minFilter!==Ti&&O.minFilter!==$n?Math.log2(Math.max(w.width,w.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?w.mipmaps.length:1}function P(O){const w=O.target;w.removeEventListener("dispose",P),F(w),w.isVideoTexture&&_.delete(w)}function z(O){const w=O.target;w.removeEventListener("dispose",z),A(w)}function F(O){const w=s.get(O);if(w.__webglInit===void 0)return;const at=O.source,xt=y.get(at);if(xt){const Et=xt[w.__cacheKey];Et.usedTimes--,Et.usedTimes===0&&R(O),Object.keys(xt).length===0&&y.delete(at)}s.remove(O)}function R(O){const w=s.get(O);o.deleteTexture(w.__webglTexture);const at=O.source,xt=y.get(at);delete xt[w.__cacheKey],h.memory.textures--}function A(O){const w=s.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),s.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let xt=0;xt<6;xt++){if(Array.isArray(w.__webglFramebuffer[xt]))for(let Et=0;Et<w.__webglFramebuffer[xt].length;Et++)o.deleteFramebuffer(w.__webglFramebuffer[xt][Et]);else o.deleteFramebuffer(w.__webglFramebuffer[xt]);w.__webglDepthbuffer&&o.deleteRenderbuffer(w.__webglDepthbuffer[xt])}else{if(Array.isArray(w.__webglFramebuffer))for(let xt=0;xt<w.__webglFramebuffer.length;xt++)o.deleteFramebuffer(w.__webglFramebuffer[xt]);else o.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&o.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&o.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let xt=0;xt<w.__webglColorRenderbuffer.length;xt++)w.__webglColorRenderbuffer[xt]&&o.deleteRenderbuffer(w.__webglColorRenderbuffer[xt]);w.__webglDepthRenderbuffer&&o.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const at=O.textures;for(let xt=0,Et=at.length;xt<Et;xt++){const gt=s.get(at[xt]);gt.__webglTexture&&(o.deleteTexture(gt.__webglTexture),h.memory.textures--),s.remove(at[xt])}s.remove(O)}let I=0;function rt(){I=0}function it(){const O=I;return O>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+l.maxTextures),I+=1,O}function vt(O){const w=[];return w.push(O.wrapS),w.push(O.wrapT),w.push(O.wrapR||0),w.push(O.magFilter),w.push(O.minFilter),w.push(O.anisotropy),w.push(O.internalFormat),w.push(O.format),w.push(O.type),w.push(O.generateMipmaps),w.push(O.premultiplyAlpha),w.push(O.flipY),w.push(O.unpackAlignment),w.push(O.colorSpace),w.join()}function ht(O,w){const at=s.get(O);if(O.isVideoTexture&&wt(O),O.isRenderTargetTexture===!1&&O.version>0&&at.__version!==O.version){const xt=O.image;if(xt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(xt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{U(at,O,w);return}}i.bindTexture(o.TEXTURE_2D,at.__webglTexture,o.TEXTURE0+w)}function X(O,w){const at=s.get(O);if(O.version>0&&at.__version!==O.version){U(at,O,w);return}i.bindTexture(o.TEXTURE_2D_ARRAY,at.__webglTexture,o.TEXTURE0+w)}function nt(O,w){const at=s.get(O);if(O.version>0&&at.__version!==O.version){U(at,O,w);return}i.bindTexture(o.TEXTURE_3D,at.__webglTexture,o.TEXTURE0+w)}function Y(O,w){const at=s.get(O);if(O.version>0&&at.__version!==O.version){k(at,O,w);return}i.bindTexture(o.TEXTURE_CUBE_MAP,at.__webglTexture,o.TEXTURE0+w)}const _t={[Ap]:o.REPEAT,[Ha]:o.CLAMP_TO_EDGE,[wp]:o.MIRRORED_REPEAT},Mt={[Ti]:o.NEAREST,[VE]:o.NEAREST_MIPMAP_NEAREST,[du]:o.NEAREST_MIPMAP_LINEAR,[$n]:o.LINEAR,[Pd]:o.LINEAR_MIPMAP_NEAREST,[ha]:o.LINEAR_MIPMAP_LINEAR},Ut={[WE]:o.NEVER,[QE]:o.ALWAYS,[qE]:o.LESS,[Cy]:o.LEQUAL,[YE]:o.EQUAL,[KE]:o.GEQUAL,[jE]:o.GREATER,[ZE]:o.NOTEQUAL};function Qt(O,w){if(w.type===da&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===$n||w.magFilter===Pd||w.magFilter===du||w.magFilter===ha||w.minFilter===$n||w.minFilter===Pd||w.minFilter===du||w.minFilter===ha)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(O,o.TEXTURE_WRAP_S,_t[w.wrapS]),o.texParameteri(O,o.TEXTURE_WRAP_T,_t[w.wrapT]),(O===o.TEXTURE_3D||O===o.TEXTURE_2D_ARRAY)&&o.texParameteri(O,o.TEXTURE_WRAP_R,_t[w.wrapR]),o.texParameteri(O,o.TEXTURE_MAG_FILTER,Mt[w.magFilter]),o.texParameteri(O,o.TEXTURE_MIN_FILTER,Mt[w.minFilter]),w.compareFunction&&(o.texParameteri(O,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(O,o.TEXTURE_COMPARE_FUNC,Ut[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ti||w.minFilter!==du&&w.minFilter!==ha||w.type===da&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||s.get(w).__currentAnisotropy){const at=e.get("EXT_texture_filter_anisotropic");o.texParameterf(O,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,l.getMaxAnisotropy())),s.get(w).__currentAnisotropy=w.anisotropy}}}function ne(O,w){let at=!1;O.__webglInit===void 0&&(O.__webglInit=!0,w.addEventListener("dispose",P));const xt=w.source;let Et=y.get(xt);Et===void 0&&(Et={},y.set(xt,Et));const gt=vt(w);if(gt!==O.__cacheKey){Et[gt]===void 0&&(Et[gt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,at=!0),Et[gt].usedTimes++;const Zt=Et[O.__cacheKey];Zt!==void 0&&(Et[O.__cacheKey].usedTimes--,Zt.usedTimes===0&&R(w)),O.__cacheKey=gt,O.__webglTexture=Et[gt].texture}return at}function U(O,w,at){let xt=o.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(xt=o.TEXTURE_2D_ARRAY),w.isData3DTexture&&(xt=o.TEXTURE_3D);const Et=ne(O,w),gt=w.source;i.bindTexture(xt,O.__webglTexture,o.TEXTURE0+at);const Zt=s.get(gt);if(gt.version!==Zt.__version||Et===!0){i.activeTexture(o.TEXTURE0+at);const Ot=Ne.getPrimaries(Ne.workingColorSpace),Bt=w.colorSpace===Ba?null:Ne.getPrimaries(w.colorSpace),Ee=w.colorSpace===Ba||Ot===Bt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,w.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,w.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let At=T(w.image,!1,l.maxTextureSize);At=ie(w,At);const kt=u.convert(w.format,w.colorSpace),ae=u.convert(w.type);let re=L(w.internalFormat,kt,ae,w.colorSpace,w.isVideoTexture);Qt(xt,w);let Gt;const Me=w.mipmaps,he=w.isVideoTexture!==!0,Xe=Zt.__version===void 0||Et===!0,G=gt.dataReady,zt=q(w,At);if(w.isDepthTexture)re=C(w.format===Do,w.type),Xe&&(he?i.texStorage2D(o.TEXTURE_2D,1,re,At.width,At.height):i.texImage2D(o.TEXTURE_2D,0,re,At.width,At.height,0,kt,ae,null));else if(w.isDataTexture)if(Me.length>0){he&&Xe&&i.texStorage2D(o.TEXTURE_2D,zt,re,Me[0].width,Me[0].height);for(let ft=0,St=Me.length;ft<St;ft++)Gt=Me[ft],he?G&&i.texSubImage2D(o.TEXTURE_2D,ft,0,0,Gt.width,Gt.height,kt,ae,Gt.data):i.texImage2D(o.TEXTURE_2D,ft,re,Gt.width,Gt.height,0,kt,ae,Gt.data);w.generateMipmaps=!1}else he?(Xe&&i.texStorage2D(o.TEXTURE_2D,zt,re,At.width,At.height),G&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,At.width,At.height,kt,ae,At.data)):i.texImage2D(o.TEXTURE_2D,0,re,At.width,At.height,0,kt,ae,At.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){he&&Xe&&i.texStorage3D(o.TEXTURE_2D_ARRAY,zt,re,Me[0].width,Me[0].height,At.depth);for(let ft=0,St=Me.length;ft<St;ft++)if(Gt=Me[ft],w.format!==bi)if(kt!==null)if(he){if(G)if(w.layerUpdates.size>0){const Pt=Yx(Gt.width,Gt.height,w.format,w.type);for(const Ht of w.layerUpdates){const ue=Gt.data.subarray(Ht*Pt/Gt.data.BYTES_PER_ELEMENT,(Ht+1)*Pt/Gt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ft,0,0,Ht,Gt.width,Gt.height,1,kt,ue)}w.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ft,0,0,0,Gt.width,Gt.height,At.depth,kt,Gt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ft,re,Gt.width,Gt.height,At.depth,0,Gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?G&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,ft,0,0,0,Gt.width,Gt.height,At.depth,kt,ae,Gt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,ft,re,Gt.width,Gt.height,At.depth,0,kt,ae,Gt.data)}else{he&&Xe&&i.texStorage2D(o.TEXTURE_2D,zt,re,Me[0].width,Me[0].height);for(let ft=0,St=Me.length;ft<St;ft++)Gt=Me[ft],w.format!==bi?kt!==null?he?G&&i.compressedTexSubImage2D(o.TEXTURE_2D,ft,0,0,Gt.width,Gt.height,kt,Gt.data):i.compressedTexImage2D(o.TEXTURE_2D,ft,re,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?G&&i.texSubImage2D(o.TEXTURE_2D,ft,0,0,Gt.width,Gt.height,kt,ae,Gt.data):i.texImage2D(o.TEXTURE_2D,ft,re,Gt.width,Gt.height,0,kt,ae,Gt.data)}else if(w.isDataArrayTexture)if(he){if(Xe&&i.texStorage3D(o.TEXTURE_2D_ARRAY,zt,re,At.width,At.height,At.depth),G)if(w.layerUpdates.size>0){const ft=Yx(At.width,At.height,w.format,w.type);for(const St of w.layerUpdates){const Pt=At.data.subarray(St*ft/At.data.BYTES_PER_ELEMENT,(St+1)*ft/At.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,St,At.width,At.height,1,kt,ae,Pt)}w.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,kt,ae,At.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,re,At.width,At.height,At.depth,0,kt,ae,At.data);else if(w.isData3DTexture)he?(Xe&&i.texStorage3D(o.TEXTURE_3D,zt,re,At.width,At.height,At.depth),G&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,kt,ae,At.data)):i.texImage3D(o.TEXTURE_3D,0,re,At.width,At.height,At.depth,0,kt,ae,At.data);else if(w.isFramebufferTexture){if(Xe)if(he)i.texStorage2D(o.TEXTURE_2D,zt,re,At.width,At.height);else{let ft=At.width,St=At.height;for(let Pt=0;Pt<zt;Pt++)i.texImage2D(o.TEXTURE_2D,Pt,re,ft,St,0,kt,ae,null),ft>>=1,St>>=1}}else if(Me.length>0){if(he&&Xe){const ft=qt(Me[0]);i.texStorage2D(o.TEXTURE_2D,zt,re,ft.width,ft.height)}for(let ft=0,St=Me.length;ft<St;ft++)Gt=Me[ft],he?G&&i.texSubImage2D(o.TEXTURE_2D,ft,0,0,kt,ae,Gt):i.texImage2D(o.TEXTURE_2D,ft,re,kt,ae,Gt);w.generateMipmaps=!1}else if(he){if(Xe){const ft=qt(At);i.texStorage2D(o.TEXTURE_2D,zt,re,ft.width,ft.height)}G&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,kt,ae,At)}else i.texImage2D(o.TEXTURE_2D,0,re,kt,ae,At);M(w)&&x(xt),Zt.__version=gt.version,w.onUpdate&&w.onUpdate(w)}O.__version=w.version}function k(O,w,at){if(w.image.length!==6)return;const xt=ne(O,w),Et=w.source;i.bindTexture(o.TEXTURE_CUBE_MAP,O.__webglTexture,o.TEXTURE0+at);const gt=s.get(Et);if(Et.version!==gt.__version||xt===!0){i.activeTexture(o.TEXTURE0+at);const Zt=Ne.getPrimaries(Ne.workingColorSpace),Ot=w.colorSpace===Ba?null:Ne.getPrimaries(w.colorSpace),Bt=w.colorSpace===Ba||Zt===Ot?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,w.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,w.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);const Ee=w.isCompressedTexture||w.image[0].isCompressedTexture,At=w.image[0]&&w.image[0].isDataTexture,kt=[];for(let St=0;St<6;St++)!Ee&&!At?kt[St]=T(w.image[St],!0,l.maxCubemapSize):kt[St]=At?w.image[St].image:w.image[St],kt[St]=ie(w,kt[St]);const ae=kt[0],re=u.convert(w.format,w.colorSpace),Gt=u.convert(w.type),Me=L(w.internalFormat,re,Gt,w.colorSpace),he=w.isVideoTexture!==!0,Xe=gt.__version===void 0||xt===!0,G=Et.dataReady;let zt=q(w,ae);Qt(o.TEXTURE_CUBE_MAP,w);let ft;if(Ee){he&&Xe&&i.texStorage2D(o.TEXTURE_CUBE_MAP,zt,Me,ae.width,ae.height);for(let St=0;St<6;St++){ft=kt[St].mipmaps;for(let Pt=0;Pt<ft.length;Pt++){const Ht=ft[Pt];w.format!==bi?re!==null?he?G&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Pt,0,0,Ht.width,Ht.height,re,Ht.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Pt,Me,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):he?G&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Pt,0,0,Ht.width,Ht.height,re,Gt,Ht.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Pt,Me,Ht.width,Ht.height,0,re,Gt,Ht.data)}}}else{if(ft=w.mipmaps,he&&Xe){ft.length>0&&zt++;const St=qt(kt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,zt,Me,St.width,St.height)}for(let St=0;St<6;St++)if(At){he?G&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,kt[St].width,kt[St].height,re,Gt,kt[St].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,Me,kt[St].width,kt[St].height,0,re,Gt,kt[St].data);for(let Pt=0;Pt<ft.length;Pt++){const ue=ft[Pt].image[St].image;he?G&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Pt+1,0,0,ue.width,ue.height,re,Gt,ue.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Pt+1,Me,ue.width,ue.height,0,re,Gt,ue.data)}}else{he?G&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,re,Gt,kt[St]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,Me,re,Gt,kt[St]);for(let Pt=0;Pt<ft.length;Pt++){const Ht=ft[Pt];he?G&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Pt+1,0,0,re,Gt,Ht.image[St]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Pt+1,Me,re,Gt,Ht.image[St])}}}M(w)&&x(o.TEXTURE_CUBE_MAP),gt.__version=Et.version,w.onUpdate&&w.onUpdate(w)}O.__version=w.version}function dt(O,w,at,xt,Et,gt){const Zt=u.convert(at.format,at.colorSpace),Ot=u.convert(at.type),Bt=L(at.internalFormat,Zt,Ot,at.colorSpace),Ee=s.get(w),At=s.get(at);if(At.__renderTarget=w,!Ee.__hasExternalTextures){const kt=Math.max(1,w.width>>gt),ae=Math.max(1,w.height>>gt);Et===o.TEXTURE_3D||Et===o.TEXTURE_2D_ARRAY?i.texImage3D(Et,gt,Bt,kt,ae,w.depth,0,Zt,Ot,null):i.texImage2D(Et,gt,Bt,kt,ae,0,Zt,Ot,null)}i.bindFramebuffer(o.FRAMEBUFFER,O),$t(w)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,xt,Et,At.__webglTexture,0,oe(w)):(Et===o.TEXTURE_2D||Et>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Et<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,xt,Et,At.__webglTexture,gt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function ct(O,w,at){if(o.bindRenderbuffer(o.RENDERBUFFER,O),w.depthBuffer){const xt=w.depthTexture,Et=xt&&xt.isDepthTexture?xt.type:null,gt=C(w.stencilBuffer,Et),Zt=w.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ot=oe(w);$t(w)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ot,gt,w.width,w.height):at?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ot,gt,w.width,w.height):o.renderbufferStorage(o.RENDERBUFFER,gt,w.width,w.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Zt,o.RENDERBUFFER,O)}else{const xt=w.textures;for(let Et=0;Et<xt.length;Et++){const gt=xt[Et],Zt=u.convert(gt.format,gt.colorSpace),Ot=u.convert(gt.type),Bt=L(gt.internalFormat,Zt,Ot,gt.colorSpace),Ee=oe(w);at&&$t(w)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ee,Bt,w.width,w.height):$t(w)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ee,Bt,w.width,w.height):o.renderbufferStorage(o.RENDERBUFFER,Bt,w.width,w.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Tt(O,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,O),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const xt=s.get(w.depthTexture);xt.__renderTarget=w,(!xt.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),ht(w.depthTexture,0);const Et=xt.__webglTexture,gt=oe(w);if(w.depthTexture.format===Eo)$t(w)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Et,0,gt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Et,0);else if(w.depthTexture.format===Do)$t(w)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Et,0,gt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Et,0);else throw new Error("Unknown depthTexture format")}function Ct(O){const w=s.get(O),at=O.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==O.depthTexture){const xt=O.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),xt){const Et=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,xt.removeEventListener("dispose",Et)};xt.addEventListener("dispose",Et),w.__depthDisposeCallback=Et}w.__boundDepthTexture=xt}if(O.depthTexture&&!w.__autoAllocateDepthBuffer){if(at)throw new Error("target.depthTexture not supported in Cube render targets");Tt(w.__webglFramebuffer,O)}else if(at){w.__webglDepthbuffer=[];for(let xt=0;xt<6;xt++)if(i.bindFramebuffer(o.FRAMEBUFFER,w.__webglFramebuffer[xt]),w.__webglDepthbuffer[xt]===void 0)w.__webglDepthbuffer[xt]=o.createRenderbuffer(),ct(w.__webglDepthbuffer[xt],O,!1);else{const Et=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,gt=w.__webglDepthbuffer[xt];o.bindRenderbuffer(o.RENDERBUFFER,gt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Et,o.RENDERBUFFER,gt)}}else if(i.bindFramebuffer(o.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=o.createRenderbuffer(),ct(w.__webglDepthbuffer,O,!1);else{const xt=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Et=w.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Et),o.framebufferRenderbuffer(o.FRAMEBUFFER,xt,o.RENDERBUFFER,Et)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Lt(O,w,at){const xt=s.get(O);w!==void 0&&dt(xt.__webglFramebuffer,O,O.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),at!==void 0&&Ct(O)}function yt(O){const w=O.texture,at=s.get(O),xt=s.get(w);O.addEventListener("dispose",z);const Et=O.textures,gt=O.isWebGLCubeRenderTarget===!0,Zt=Et.length>1;if(Zt||(xt.__webglTexture===void 0&&(xt.__webglTexture=o.createTexture()),xt.__version=w.version,h.memory.textures++),gt){at.__webglFramebuffer=[];for(let Ot=0;Ot<6;Ot++)if(w.mipmaps&&w.mipmaps.length>0){at.__webglFramebuffer[Ot]=[];for(let Bt=0;Bt<w.mipmaps.length;Bt++)at.__webglFramebuffer[Ot][Bt]=o.createFramebuffer()}else at.__webglFramebuffer[Ot]=o.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){at.__webglFramebuffer=[];for(let Ot=0;Ot<w.mipmaps.length;Ot++)at.__webglFramebuffer[Ot]=o.createFramebuffer()}else at.__webglFramebuffer=o.createFramebuffer();if(Zt)for(let Ot=0,Bt=Et.length;Ot<Bt;Ot++){const Ee=s.get(Et[Ot]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=o.createTexture(),h.memory.textures++)}if(O.samples>0&&$t(O)===!1){at.__webglMultisampledFramebuffer=o.createFramebuffer(),at.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let Ot=0;Ot<Et.length;Ot++){const Bt=Et[Ot];at.__webglColorRenderbuffer[Ot]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,at.__webglColorRenderbuffer[Ot]);const Ee=u.convert(Bt.format,Bt.colorSpace),At=u.convert(Bt.type),kt=L(Bt.internalFormat,Ee,At,Bt.colorSpace,O.isXRRenderTarget===!0),ae=oe(O);o.renderbufferStorageMultisample(o.RENDERBUFFER,ae,kt,O.width,O.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ot,o.RENDERBUFFER,at.__webglColorRenderbuffer[Ot])}o.bindRenderbuffer(o.RENDERBUFFER,null),O.depthBuffer&&(at.__webglDepthRenderbuffer=o.createRenderbuffer(),ct(at.__webglDepthRenderbuffer,O,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(gt){i.bindTexture(o.TEXTURE_CUBE_MAP,xt.__webglTexture),Qt(o.TEXTURE_CUBE_MAP,w);for(let Ot=0;Ot<6;Ot++)if(w.mipmaps&&w.mipmaps.length>0)for(let Bt=0;Bt<w.mipmaps.length;Bt++)dt(at.__webglFramebuffer[Ot][Bt],O,w,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,Bt);else dt(at.__webglFramebuffer[Ot],O,w,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0);M(w)&&x(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Zt){for(let Ot=0,Bt=Et.length;Ot<Bt;Ot++){const Ee=Et[Ot],At=s.get(Ee);i.bindTexture(o.TEXTURE_2D,At.__webglTexture),Qt(o.TEXTURE_2D,Ee),dt(at.__webglFramebuffer,O,Ee,o.COLOR_ATTACHMENT0+Ot,o.TEXTURE_2D,0),M(Ee)&&x(o.TEXTURE_2D)}i.unbindTexture()}else{let Ot=o.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Ot=O.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Ot,xt.__webglTexture),Qt(Ot,w),w.mipmaps&&w.mipmaps.length>0)for(let Bt=0;Bt<w.mipmaps.length;Bt++)dt(at.__webglFramebuffer[Bt],O,w,o.COLOR_ATTACHMENT0,Ot,Bt);else dt(at.__webglFramebuffer,O,w,o.COLOR_ATTACHMENT0,Ot,0);M(w)&&x(Ot),i.unbindTexture()}O.depthBuffer&&Ct(O)}function bt(O){const w=O.textures;for(let at=0,xt=w.length;at<xt;at++){const Et=w[at];if(M(Et)){const gt=N(O),Zt=s.get(Et).__webglTexture;i.bindTexture(gt,Zt),x(gt),i.unbindTexture()}}}const ge=[],K=[];function Ye(O){if(O.samples>0){if($t(O)===!1){const w=O.textures,at=O.width,xt=O.height;let Et=o.COLOR_BUFFER_BIT;const gt=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Zt=s.get(O),Ot=w.length>1;if(Ot)for(let Bt=0;Bt<w.length;Bt++)i.bindFramebuffer(o.FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Bt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Zt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Bt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer);for(let Bt=0;Bt<w.length;Bt++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(Et|=o.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(Et|=o.STENCIL_BUFFER_BIT)),Ot){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Zt.__webglColorRenderbuffer[Bt]);const Ee=s.get(w[Bt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Ee,0)}o.blitFramebuffer(0,0,at,xt,0,0,at,xt,Et,o.NEAREST),p===!0&&(ge.length=0,K.length=0,ge.push(o.COLOR_ATTACHMENT0+Bt),O.depthBuffer&&O.resolveDepthBuffer===!1&&(ge.push(gt),K.push(gt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,K)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,ge))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Ot)for(let Bt=0;Bt<w.length;Bt++){i.bindFramebuffer(o.FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Bt,o.RENDERBUFFER,Zt.__webglColorRenderbuffer[Bt]);const Ee=s.get(w[Bt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Zt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Bt,o.TEXTURE_2D,Ee,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Zt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&p){const w=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[w])}}}function oe(O){return Math.min(l.maxSamples,O.samples)}function $t(O){const w=s.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function wt(O){const w=h.render.frame;_.get(O)!==w&&(_.set(O,w),O.update())}function ie(O,w){const at=O.colorSpace,xt=O.format,Et=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||at!==dr&&at!==Ba&&(Ne.getTransfer(at)===qe?(xt!==bi||Et!==qa)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",at)),w}function qt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(m.width=O.naturalWidth||O.width,m.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(m.width=O.displayWidth,m.height=O.displayHeight):(m.width=O.width,m.height=O.height),m}this.allocateTextureUnit=it,this.resetTextureUnits=rt,this.setTexture2D=ht,this.setTexture2DArray=X,this.setTexture3D=nt,this.setTextureCube=Y,this.rebindTextures=Lt,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=bt,this.updateMultisampleRenderTarget=Ye,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=$t}function e3(o,e){function i(s,l=Ba){let u;const h=Ne.getTransfer(l);if(s===qa)return o.UNSIGNED_BYTE;if(s===mm)return o.UNSIGNED_SHORT_4_4_4_4;if(s===vm)return o.UNSIGNED_SHORT_5_5_5_1;if(s===Sy)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===xy)return o.BYTE;if(s===yy)return o.SHORT;if(s===Vl)return o.UNSIGNED_SHORT;if(s===pm)return o.INT;if(s===Ns)return o.UNSIGNED_INT;if(s===da)return o.FLOAT;if(s===Ki)return o.HALF_FLOAT;if(s===My)return o.ALPHA;if(s===Ey)return o.RGB;if(s===bi)return o.RGBA;if(s===by)return o.LUMINANCE;if(s===Ty)return o.LUMINANCE_ALPHA;if(s===Eo)return o.DEPTH_COMPONENT;if(s===Do)return o.DEPTH_STENCIL;if(s===gm)return o.RED;if(s===_m)return o.RED_INTEGER;if(s===Ay)return o.RG;if(s===xm)return o.RG_INTEGER;if(s===ym)return o.RGBA_INTEGER;if(s===Iu||s===Bu||s===Fu||s===Hu)if(h===qe)if(u=e.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(s===Iu)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Bu)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Fu)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Hu)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=e.get("WEBGL_compressed_texture_s3tc"),u!==null){if(s===Iu)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Bu)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Fu)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Hu)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Rp||s===Cp||s===Dp||s===Up)if(u=e.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(s===Rp)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Cp)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Dp)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Up)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Lp||s===Np||s===Op)if(u=e.get("WEBGL_compressed_texture_etc"),u!==null){if(s===Lp||s===Np)return h===qe?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(s===Op)return h===qe?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===zp||s===Pp||s===Ip||s===Bp||s===Fp||s===Hp||s===Vp||s===Gp||s===kp||s===Xp||s===Wp||s===qp||s===Yp||s===jp)if(u=e.get("WEBGL_compressed_texture_astc"),u!==null){if(s===zp)return h===qe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Pp)return h===qe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Ip)return h===qe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Bp)return h===qe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Fp)return h===qe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Hp)return h===qe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Vp)return h===qe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Gp)return h===qe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===kp)return h===qe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Xp)return h===qe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Wp)return h===qe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===qp)return h===qe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Yp)return h===qe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===jp)return h===qe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Vu||s===Zp||s===Kp)if(u=e.get("EXT_texture_compression_bptc"),u!==null){if(s===Vu)return h===qe?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Zp)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Kp)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===wy||s===Qp||s===Jp||s===$p)if(u=e.get("EXT_texture_compression_rgtc"),u!==null){if(s===Vu)return u.COMPRESSED_RED_RGTC1_EXT;if(s===Qp)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Jp)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===$p)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Co?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}class n3 extends Ei{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Ds extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}}const i3={type:"move"};class fp{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ds,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ds,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ds,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,u=null,h=null;const d=this._targetRay,p=this._grip,m=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(m&&e.hand){h=!0;for(const T of e.hand.values()){const M=i.getJointPose(T,s),x=this._getHandJoint(m,T);M!==null&&(x.matrix.fromArray(M.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=M.radius),x.visible=M!==null}const _=m.joints["index-finger-tip"],v=m.joints["thumb-tip"],y=_.position.distanceTo(v.position),S=.02,E=.005;m.inputState.pinching&&y>S+E?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&y<=S-E&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(u=i.getPose(e.gripSpace,s),u!==null&&(p.matrix.fromArray(u.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,u.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(u.linearVelocity)):p.hasLinearVelocity=!1,u.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(u.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&u!==null&&(l=u),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(i3)))}return d!==null&&(d.visible=l!==null),p!==null&&(p.visible=u!==null),m!==null&&(m.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new Ds;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}const a3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,s3=`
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

}`;class r3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,s){if(this.texture===null){const l=new kn,u=e.properties.get(l);u.__webglTexture=i.texture,(i.depthNear!=s.depthNear||i.depthFar!=s.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new an({vertexShader:a3,fragmentShader:s3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Je(new Qi(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class o3 extends No{constructor(e,i){super();const s=this;let l=null,u=1,h=null,d="local-floor",p=1,m=null,_=null,v=null,y=null,S=null,E=null;const T=new r3,M=i.getContextAttributes();let x=null,N=null;const L=[],C=[],q=new ce;let P=null;const z=new Ei;z.viewport=new Oe;const F=new Ei;F.viewport=new Oe;const R=[z,F],A=new n3;let I=null,rt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let k=L[U];return k===void 0&&(k=new fp,L[U]=k),k.getTargetRaySpace()},this.getControllerGrip=function(U){let k=L[U];return k===void 0&&(k=new fp,L[U]=k),k.getGripSpace()},this.getHand=function(U){let k=L[U];return k===void 0&&(k=new fp,L[U]=k),k.getHandSpace()};function it(U){const k=C.indexOf(U.inputSource);if(k===-1)return;const dt=L[k];dt!==void 0&&(dt.update(U.inputSource,U.frame,m||h),dt.dispatchEvent({type:U.type,data:U.inputSource}))}function vt(){l.removeEventListener("select",it),l.removeEventListener("selectstart",it),l.removeEventListener("selectend",it),l.removeEventListener("squeeze",it),l.removeEventListener("squeezestart",it),l.removeEventListener("squeezeend",it),l.removeEventListener("end",vt),l.removeEventListener("inputsourceschange",ht);for(let U=0;U<L.length;U++){const k=C[U];k!==null&&(C[U]=null,L[U].disconnect(k))}I=null,rt=null,T.reset(),e.setRenderTarget(x),S=null,y=null,v=null,l=null,N=null,ne.stop(),s.isPresenting=!1,e.setPixelRatio(P),e.setSize(q.width,q.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){u=U,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){d=U,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||h},this.setReferenceSpace=function(U){m=U},this.getBaseLayer=function(){return y!==null?y:S},this.getBinding=function(){return v},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(U){if(l=U,l!==null){if(x=e.getRenderTarget(),l.addEventListener("select",it),l.addEventListener("selectstart",it),l.addEventListener("selectend",it),l.addEventListener("squeeze",it),l.addEventListener("squeezestart",it),l.addEventListener("squeezeend",it),l.addEventListener("end",vt),l.addEventListener("inputsourceschange",ht),M.xrCompatible!==!0&&await i.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(q),l.renderState.layers===void 0){const k={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:u};S=new XRWebGLLayer(l,i,k),l.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),N=new li(S.framebufferWidth,S.framebufferHeight,{format:bi,type:qa,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil})}else{let k=null,dt=null,ct=null;M.depth&&(ct=M.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,k=M.stencil?Do:Eo,dt=M.stencil?Co:Ns);const Tt={colorFormat:i.RGBA8,depthFormat:ct,scaleFactor:u};v=new XRWebGLBinding(l,i),y=v.createProjectionLayer(Tt),l.updateRenderState({layers:[y]}),e.setPixelRatio(1),e.setSize(y.textureWidth,y.textureHeight,!1),N=new li(y.textureWidth,y.textureHeight,{format:bi,type:qa,depthTexture:new Tm(y.textureWidth,y.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,k),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1})}N.isXRRenderTarget=!0,this.setFoveation(p),m=null,h=await l.requestReferenceSpace(d),ne.setContext(l),ne.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return T.getDepthTexture()};function ht(U){for(let k=0;k<U.removed.length;k++){const dt=U.removed[k],ct=C.indexOf(dt);ct>=0&&(C[ct]=null,L[ct].disconnect(dt))}for(let k=0;k<U.added.length;k++){const dt=U.added[k];let ct=C.indexOf(dt);if(ct===-1){for(let Ct=0;Ct<L.length;Ct++)if(Ct>=C.length){C.push(dt),ct=Ct;break}else if(C[Ct]===null){C[Ct]=dt,ct=Ct;break}if(ct===-1)break}const Tt=L[ct];Tt&&Tt.connect(dt)}}const X=new Q,nt=new Q;function Y(U,k,dt){X.setFromMatrixPosition(k.matrixWorld),nt.setFromMatrixPosition(dt.matrixWorld);const ct=X.distanceTo(nt),Tt=k.projectionMatrix.elements,Ct=dt.projectionMatrix.elements,Lt=Tt[14]/(Tt[10]-1),yt=Tt[14]/(Tt[10]+1),bt=(Tt[9]+1)/Tt[5],ge=(Tt[9]-1)/Tt[5],K=(Tt[8]-1)/Tt[0],Ye=(Ct[8]+1)/Ct[0],oe=Lt*K,$t=Lt*Ye,wt=ct/(-K+Ye),ie=wt*-K;if(k.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(ie),U.translateZ(wt),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),Tt[10]===-1)U.projectionMatrix.copy(k.projectionMatrix),U.projectionMatrixInverse.copy(k.projectionMatrixInverse);else{const qt=Lt+wt,O=yt+wt,w=oe-ie,at=$t+(ct-ie),xt=bt*yt/O*qt,Et=ge*yt/O*qt;U.projectionMatrix.makePerspective(w,at,xt,Et,qt,O),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function _t(U,k){k===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(k.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(l===null)return;let k=U.near,dt=U.far;T.texture!==null&&(T.depthNear>0&&(k=T.depthNear),T.depthFar>0&&(dt=T.depthFar)),A.near=F.near=z.near=k,A.far=F.far=z.far=dt,(I!==A.near||rt!==A.far)&&(l.updateRenderState({depthNear:A.near,depthFar:A.far}),I=A.near,rt=A.far),z.layers.mask=U.layers.mask|2,F.layers.mask=U.layers.mask|4,A.layers.mask=z.layers.mask|F.layers.mask;const ct=U.parent,Tt=A.cameras;_t(A,ct);for(let Ct=0;Ct<Tt.length;Ct++)_t(Tt[Ct],ct);Tt.length===2?Y(A,z,F):A.projectionMatrix.copy(z.projectionMatrix),Mt(U,A,ct)};function Mt(U,k,dt){dt===null?U.matrix.copy(k.matrixWorld):(U.matrix.copy(dt.matrixWorld),U.matrix.invert(),U.matrix.multiply(k.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(k.projectionMatrix),U.projectionMatrixInverse.copy(k.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=tm*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(y===null&&S===null))return p},this.setFoveation=function(U){p=U,y!==null&&(y.fixedFoveation=U),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=U)},this.hasDepthSensing=function(){return T.texture!==null},this.getDepthSensingMesh=function(){return T.getMesh(A)};let Ut=null;function Qt(U,k){if(_=k.getViewerPose(m||h),E=k,_!==null){const dt=_.views;S!==null&&(e.setRenderTargetFramebuffer(N,S.framebuffer),e.setRenderTarget(N));let ct=!1;dt.length!==A.cameras.length&&(A.cameras.length=0,ct=!0);for(let Ct=0;Ct<dt.length;Ct++){const Lt=dt[Ct];let yt=null;if(S!==null)yt=S.getViewport(Lt);else{const ge=v.getViewSubImage(y,Lt);yt=ge.viewport,Ct===0&&(e.setRenderTargetTextures(N,ge.colorTexture,y.ignoreDepthValues?void 0:ge.depthStencilTexture),e.setRenderTarget(N))}let bt=R[Ct];bt===void 0&&(bt=new Ei,bt.layers.enable(Ct),bt.viewport=new Oe,R[Ct]=bt),bt.matrix.fromArray(Lt.transform.matrix),bt.matrix.decompose(bt.position,bt.quaternion,bt.scale),bt.projectionMatrix.fromArray(Lt.projectionMatrix),bt.projectionMatrixInverse.copy(bt.projectionMatrix).invert(),bt.viewport.set(yt.x,yt.y,yt.width,yt.height),Ct===0&&(A.matrix.copy(bt.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),ct===!0&&A.cameras.push(bt)}const Tt=l.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")){const Ct=v.getDepthInformation(dt[0]);Ct&&Ct.isValid&&Ct.texture&&T.init(e,Ct,l.renderState)}}for(let dt=0;dt<L.length;dt++){const ct=C[dt],Tt=L[dt];ct!==null&&Tt!==void 0&&Tt.update(ct,k,m||h)}Ut&&Ut(U,k),k.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:k}),E=null}const ne=new Hy;ne.setAnimationLoop(Qt),this.setAnimationLoop=function(U){Ut=U},this.dispose=function(){}}}const or=new Zi,l3=new Se;function c3(o,e){function i(M,x){M.matrixAutoUpdate===!0&&M.updateMatrix(),x.value.copy(M.matrix)}function s(M,x){x.color.getRGB(M.fogColor.value,Iy(o)),x.isFog?(M.fogNear.value=x.near,M.fogFar.value=x.far):x.isFogExp2&&(M.fogDensity.value=x.density)}function l(M,x,N,L,C){x.isMeshBasicMaterial||x.isMeshLambertMaterial?u(M,x):x.isMeshToonMaterial?(u(M,x),v(M,x)):x.isMeshPhongMaterial?(u(M,x),_(M,x)):x.isMeshStandardMaterial?(u(M,x),y(M,x),x.isMeshPhysicalMaterial&&S(M,x,C)):x.isMeshMatcapMaterial?(u(M,x),E(M,x)):x.isMeshDepthMaterial?u(M,x):x.isMeshDistanceMaterial?(u(M,x),T(M,x)):x.isMeshNormalMaterial?u(M,x):x.isLineBasicMaterial?(h(M,x),x.isLineDashedMaterial&&d(M,x)):x.isPointsMaterial?p(M,x,N,L):x.isSpriteMaterial?m(M,x):x.isShadowMaterial?(M.color.value.copy(x.color),M.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function u(M,x){M.opacity.value=x.opacity,x.color&&M.diffuse.value.copy(x.color),x.emissive&&M.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(M.map.value=x.map,i(x.map,M.mapTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.bumpMap&&(M.bumpMap.value=x.bumpMap,i(x.bumpMap,M.bumpMapTransform),M.bumpScale.value=x.bumpScale,x.side===Gn&&(M.bumpScale.value*=-1)),x.normalMap&&(M.normalMap.value=x.normalMap,i(x.normalMap,M.normalMapTransform),M.normalScale.value.copy(x.normalScale),x.side===Gn&&M.normalScale.value.negate()),x.displacementMap&&(M.displacementMap.value=x.displacementMap,i(x.displacementMap,M.displacementMapTransform),M.displacementScale.value=x.displacementScale,M.displacementBias.value=x.displacementBias),x.emissiveMap&&(M.emissiveMap.value=x.emissiveMap,i(x.emissiveMap,M.emissiveMapTransform)),x.specularMap&&(M.specularMap.value=x.specularMap,i(x.specularMap,M.specularMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest);const N=e.get(x),L=N.envMap,C=N.envMapRotation;L&&(M.envMap.value=L,or.copy(C),or.x*=-1,or.y*=-1,or.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(or.y*=-1,or.z*=-1),M.envMapRotation.value.setFromMatrix4(l3.makeRotationFromEuler(or)),M.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=x.reflectivity,M.ior.value=x.ior,M.refractionRatio.value=x.refractionRatio),x.lightMap&&(M.lightMap.value=x.lightMap,M.lightMapIntensity.value=x.lightMapIntensity,i(x.lightMap,M.lightMapTransform)),x.aoMap&&(M.aoMap.value=x.aoMap,M.aoMapIntensity.value=x.aoMapIntensity,i(x.aoMap,M.aoMapTransform))}function h(M,x){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,x.map&&(M.map.value=x.map,i(x.map,M.mapTransform))}function d(M,x){M.dashSize.value=x.dashSize,M.totalSize.value=x.dashSize+x.gapSize,M.scale.value=x.scale}function p(M,x,N,L){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,M.size.value=x.size*N,M.scale.value=L*.5,x.map&&(M.map.value=x.map,i(x.map,M.uvTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest)}function m(M,x){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,M.rotation.value=x.rotation,x.map&&(M.map.value=x.map,i(x.map,M.mapTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest)}function _(M,x){M.specular.value.copy(x.specular),M.shininess.value=Math.max(x.shininess,1e-4)}function v(M,x){x.gradientMap&&(M.gradientMap.value=x.gradientMap)}function y(M,x){M.metalness.value=x.metalness,x.metalnessMap&&(M.metalnessMap.value=x.metalnessMap,i(x.metalnessMap,M.metalnessMapTransform)),M.roughness.value=x.roughness,x.roughnessMap&&(M.roughnessMap.value=x.roughnessMap,i(x.roughnessMap,M.roughnessMapTransform)),x.envMap&&(M.envMapIntensity.value=x.envMapIntensity)}function S(M,x,N){M.ior.value=x.ior,x.sheen>0&&(M.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),M.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(M.sheenColorMap.value=x.sheenColorMap,i(x.sheenColorMap,M.sheenColorMapTransform)),x.sheenRoughnessMap&&(M.sheenRoughnessMap.value=x.sheenRoughnessMap,i(x.sheenRoughnessMap,M.sheenRoughnessMapTransform))),x.clearcoat>0&&(M.clearcoat.value=x.clearcoat,M.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(M.clearcoatMap.value=x.clearcoatMap,i(x.clearcoatMap,M.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,i(x.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(M.clearcoatNormalMap.value=x.clearcoatNormalMap,i(x.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Gn&&M.clearcoatNormalScale.value.negate())),x.dispersion>0&&(M.dispersion.value=x.dispersion),x.iridescence>0&&(M.iridescence.value=x.iridescence,M.iridescenceIOR.value=x.iridescenceIOR,M.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(M.iridescenceMap.value=x.iridescenceMap,i(x.iridescenceMap,M.iridescenceMapTransform)),x.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=x.iridescenceThicknessMap,i(x.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),x.transmission>0&&(M.transmission.value=x.transmission,M.transmissionSamplerMap.value=N.texture,M.transmissionSamplerSize.value.set(N.width,N.height),x.transmissionMap&&(M.transmissionMap.value=x.transmissionMap,i(x.transmissionMap,M.transmissionMapTransform)),M.thickness.value=x.thickness,x.thicknessMap&&(M.thicknessMap.value=x.thicknessMap,i(x.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=x.attenuationDistance,M.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(M.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(M.anisotropyMap.value=x.anisotropyMap,i(x.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=x.specularIntensity,M.specularColor.value.copy(x.specularColor),x.specularColorMap&&(M.specularColorMap.value=x.specularColorMap,i(x.specularColorMap,M.specularColorMapTransform)),x.specularIntensityMap&&(M.specularIntensityMap.value=x.specularIntensityMap,i(x.specularIntensityMap,M.specularIntensityMapTransform))}function E(M,x){x.matcap&&(M.matcap.value=x.matcap)}function T(M,x){const N=e.get(x).light;M.referencePosition.value.setFromMatrixPosition(N.matrixWorld),M.nearDistance.value=N.shadow.camera.near,M.farDistance.value=N.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function u3(o,e,i,s){let l={},u={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(N,L){const C=L.program;s.uniformBlockBinding(N,C)}function m(N,L){let C=l[N.id];C===void 0&&(E(N),C=_(N),l[N.id]=C,N.addEventListener("dispose",M));const q=L.program;s.updateUBOMapping(N,q);const P=e.render.frame;u[N.id]!==P&&(y(N),u[N.id]=P)}function _(N){const L=v();N.__bindingPointIndex=L;const C=o.createBuffer(),q=N.__size,P=N.usage;return o.bindBuffer(o.UNIFORM_BUFFER,C),o.bufferData(o.UNIFORM_BUFFER,q,P),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,L,C),C}function v(){for(let N=0;N<d;N++)if(h.indexOf(N)===-1)return h.push(N),N;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(N){const L=l[N.id],C=N.uniforms,q=N.__cache;o.bindBuffer(o.UNIFORM_BUFFER,L);for(let P=0,z=C.length;P<z;P++){const F=Array.isArray(C[P])?C[P]:[C[P]];for(let R=0,A=F.length;R<A;R++){const I=F[R];if(S(I,P,R,q)===!0){const rt=I.__offset,it=Array.isArray(I.value)?I.value:[I.value];let vt=0;for(let ht=0;ht<it.length;ht++){const X=it[ht],nt=T(X);typeof X=="number"||typeof X=="boolean"?(I.__data[0]=X,o.bufferSubData(o.UNIFORM_BUFFER,rt+vt,I.__data)):X.isMatrix3?(I.__data[0]=X.elements[0],I.__data[1]=X.elements[1],I.__data[2]=X.elements[2],I.__data[3]=0,I.__data[4]=X.elements[3],I.__data[5]=X.elements[4],I.__data[6]=X.elements[5],I.__data[7]=0,I.__data[8]=X.elements[6],I.__data[9]=X.elements[7],I.__data[10]=X.elements[8],I.__data[11]=0):(X.toArray(I.__data,vt),vt+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,rt,I.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function S(N,L,C,q){const P=N.value,z=L+"_"+C;if(q[z]===void 0)return typeof P=="number"||typeof P=="boolean"?q[z]=P:q[z]=P.clone(),!0;{const F=q[z];if(typeof P=="number"||typeof P=="boolean"){if(F!==P)return q[z]=P,!0}else if(F.equals(P)===!1)return F.copy(P),!0}return!1}function E(N){const L=N.uniforms;let C=0;const q=16;for(let z=0,F=L.length;z<F;z++){const R=Array.isArray(L[z])?L[z]:[L[z]];for(let A=0,I=R.length;A<I;A++){const rt=R[A],it=Array.isArray(rt.value)?rt.value:[rt.value];for(let vt=0,ht=it.length;vt<ht;vt++){const X=it[vt],nt=T(X),Y=C%q,_t=Y%nt.boundary,Mt=Y+_t;C+=_t,Mt!==0&&q-Mt<nt.storage&&(C+=q-Mt),rt.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),rt.__offset=C,C+=nt.storage}}}const P=C%q;return P>0&&(C+=q-P),N.__size=C,N.__cache={},this}function T(N){const L={boundary:0,storage:0};return typeof N=="number"||typeof N=="boolean"?(L.boundary=4,L.storage=4):N.isVector2?(L.boundary=8,L.storage=8):N.isVector3||N.isColor?(L.boundary=16,L.storage=12):N.isVector4?(L.boundary=16,L.storage=16):N.isMatrix3?(L.boundary=48,L.storage=48):N.isMatrix4?(L.boundary=64,L.storage=64):N.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",N),L}function M(N){const L=N.target;L.removeEventListener("dispose",M);const C=h.indexOf(L.__bindingPointIndex);h.splice(C,1),o.deleteBuffer(l[L.id]),delete l[L.id],delete u[L.id]}function x(){for(const N in l)o.deleteBuffer(l[N]);h=[],l={},u={}}return{bind:p,update:m,dispose:x}}class f3{constructor(e={}){const{canvas:i=$E(),context:s=null,depth:l=!0,stencil:u=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:v=!1,reverseDepthBuffer:y=!1}=e;this.isWebGLRenderer=!0;let S;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=s.getContextAttributes().alpha}else S=h;const E=new Uint32Array(4),T=new Int32Array(4);let M=null,x=null;const N=[],L=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ii,this.toneMapping=ka,this.toneMappingExposure=1;const C=this;let q=!1,P=0,z=0,F=null,R=-1,A=null;const I=new Oe,rt=new Oe;let it=null;const vt=new _e(0);let ht=0,X=i.width,nt=i.height,Y=1,_t=null,Mt=null;const Ut=new Oe(0,0,X,nt),Qt=new Oe(0,0,X,nt);let ne=!1;const U=new Em;let k=!1,dt=!1;const ct=new Se,Tt=new Se,Ct=new Q,Lt=new Oe,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let bt=!1;function ge(){return F===null?Y:1}let K=s;function Ye(D,J){return i.getContext(D,J)}try{const D={alpha:!0,depth:l,stencil:u,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:_,failIfMajorPerformanceCaveat:v};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${hm}`),i.addEventListener("webglcontextlost",St,!1),i.addEventListener("webglcontextrestored",Pt,!1),i.addEventListener("webglcontextcreationerror",Ht,!1),K===null){const J="webgl2";if(K=Ye(J,D),K===null)throw Ye(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let oe,$t,wt,ie,qt,O,w,at,xt,Et,gt,Zt,Ot,Bt,Ee,At,kt,ae,re,Gt,Me,he,Xe,G;function zt(){oe=new vA(K),oe.init(),he=new e3(K,oe),$t=new uA(K,oe,e,he),wt=new Jw(K,oe),$t.reverseDepthBuffer&&y&&wt.buffers.depth.setReversed(!0),ie=new xA(K),qt=new Iw,O=new t3(K,oe,wt,qt,$t,he,ie),w=new hA(C),at=new mA(C),xt=new Ab(K),Xe=new lA(K,xt),Et=new gA(K,xt,ie,Xe),gt=new SA(K,Et,xt,ie),re=new yA(K,$t,O),At=new fA(qt),Zt=new Pw(C,w,at,oe,$t,Xe,At),Ot=new c3(C,qt),Bt=new Fw,Ee=new Ww(oe),ae=new oA(C,w,at,wt,gt,S,p),kt=new Kw(C,gt,$t),G=new u3(K,ie,$t,wt),Gt=new cA(K,oe,ie),Me=new _A(K,oe,ie),ie.programs=Zt.programs,C.capabilities=$t,C.extensions=oe,C.properties=qt,C.renderLists=Bt,C.shadowMap=kt,C.state=wt,C.info=ie}zt();const ft=new o3(C,K);this.xr=ft,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){const D=oe.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=oe.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(D){D!==void 0&&(Y=D,this.setSize(X,nt,!1))},this.getSize=function(D){return D.set(X,nt)},this.setSize=function(D,J,ot=!0){if(ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=D,nt=J,i.width=Math.floor(D*Y),i.height=Math.floor(J*Y),ot===!0&&(i.style.width=D+"px",i.style.height=J+"px"),this.setViewport(0,0,D,J)},this.getDrawingBufferSize=function(D){return D.set(X*Y,nt*Y).floor()},this.setDrawingBufferSize=function(D,J,ot){X=D,nt=J,Y=ot,i.width=Math.floor(D*ot),i.height=Math.floor(J*ot),this.setViewport(0,0,D,J)},this.getCurrentViewport=function(D){return D.copy(I)},this.getViewport=function(D){return D.copy(Ut)},this.setViewport=function(D,J,ot,lt){D.isVector4?Ut.set(D.x,D.y,D.z,D.w):Ut.set(D,J,ot,lt),wt.viewport(I.copy(Ut).multiplyScalar(Y).round())},this.getScissor=function(D){return D.copy(Qt)},this.setScissor=function(D,J,ot,lt){D.isVector4?Qt.set(D.x,D.y,D.z,D.w):Qt.set(D,J,ot,lt),wt.scissor(rt.copy(Qt).multiplyScalar(Y).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(D){wt.setScissorTest(ne=D)},this.setOpaqueSort=function(D){_t=D},this.setTransparentSort=function(D){Mt=D},this.getClearColor=function(D){return D.copy(ae.getClearColor())},this.setClearColor=function(){ae.setClearColor.apply(ae,arguments)},this.getClearAlpha=function(){return ae.getClearAlpha()},this.setClearAlpha=function(){ae.setClearAlpha.apply(ae,arguments)},this.clear=function(D=!0,J=!0,ot=!0){let lt=0;if(D){let $=!1;if(F!==null){const Rt=F.texture.format;$=Rt===ym||Rt===xm||Rt===_m}if($){const Rt=F.texture.type,It=Rt===qa||Rt===Ns||Rt===Vl||Rt===Co||Rt===mm||Rt===vm,Yt=ae.getClearColor(),jt=ae.getClearAlpha(),ee=Yt.r,Kt=Yt.g,Ft=Yt.b;It?(E[0]=ee,E[1]=Kt,E[2]=Ft,E[3]=jt,K.clearBufferuiv(K.COLOR,0,E)):(T[0]=ee,T[1]=Kt,T[2]=Ft,T[3]=jt,K.clearBufferiv(K.COLOR,0,T))}else lt|=K.COLOR_BUFFER_BIT}J&&(lt|=K.DEPTH_BUFFER_BIT),ot&&(lt|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",St,!1),i.removeEventListener("webglcontextrestored",Pt,!1),i.removeEventListener("webglcontextcreationerror",Ht,!1),Bt.dispose(),Ee.dispose(),qt.dispose(),w.dispose(),at.dispose(),gt.dispose(),Xe.dispose(),G.dispose(),Zt.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",On),ft.removeEventListener("sessionend",Xl),pa.stop()};function St(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),q=!0}function Pt(){console.log("THREE.WebGLRenderer: Context Restored."),q=!1;const D=ie.autoReset,J=kt.enabled,ot=kt.autoUpdate,lt=kt.needsUpdate,$=kt.type;zt(),ie.autoReset=D,kt.enabled=J,kt.autoUpdate=ot,kt.needsUpdate=lt,kt.type=$}function Ht(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function ue(D){const J=D.target;J.removeEventListener("dispose",ue),tn(J)}function tn(D){xn(D),qt.remove(D)}function xn(D){const J=qt.get(D).programs;J!==void 0&&(J.forEach(function(ot){Zt.releaseProgram(ot)}),D.isShaderMaterial&&Zt.releaseShaderCache(D))}this.renderBufferDirect=function(D,J,ot,lt,$,Rt){J===null&&(J=yt);const It=$.isMesh&&$.matrixWorld.determinant()<0,Yt=sf(D,J,ot,lt,$);wt.setMaterial(lt,It);let jt=ot.index,ee=1;if(lt.wireframe===!0){if(jt=Et.getWireframeAttribute(ot),jt===void 0)return;ee=2}const Kt=ot.drawRange,Ft=ot.attributes.position;let xe=Kt.start*ee,He=(Kt.start+Kt.count)*ee;Rt!==null&&(xe=Math.max(xe,Rt.start*ee),He=Math.min(He,(Rt.start+Rt.count)*ee)),jt!==null?(xe=Math.max(xe,0),He=Math.min(He,jt.count)):Ft!=null&&(xe=Math.max(xe,0),He=Math.min(He,Ft.count));const je=He-xe;if(je<0||je===1/0)return;Xe.setup($,lt,Yt,ot,jt);let zn,Ue=Gt;if(jt!==null&&(zn=xt.get(jt),Ue=Me,Ue.setIndex(zn)),$.isMesh)lt.wireframe===!0?(wt.setLineWidth(lt.wireframeLinewidth*ge()),Ue.setMode(K.LINES)):Ue.setMode(K.TRIANGLES);else if($.isLine){let Wt=lt.linewidth;Wt===void 0&&(Wt=1),wt.setLineWidth(Wt*ge()),$.isLineSegments?Ue.setMode(K.LINES):$.isLineLoop?Ue.setMode(K.LINE_LOOP):Ue.setMode(K.LINE_STRIP)}else $.isPoints?Ue.setMode(K.POINTS):$.isSprite&&Ue.setMode(K.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)Ue.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(oe.get("WEBGL_multi_draw"))Ue.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const Wt=$._multiDrawStarts,ti=$._multiDrawCounts,Ce=$._multiDrawCount,dn=jt?xt.get(jt).bytesPerElement:1,fi=qt.get(lt).currentProgram.getUniforms();for(let pn=0;pn<Ce;pn++)fi.setValue(K,"_gl_DrawID",pn),Ue.render(Wt[pn]/dn,ti[pn])}else if($.isInstancedMesh)Ue.renderInstances(xe,je,$.count);else if(ot.isInstancedBufferGeometry){const Wt=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,ti=Math.min(ot.instanceCount,Wt);Ue.renderInstances(xe,je,ti)}else Ue.render(xe,je)};function Re(D,J,ot){D.transparent===!0&&D.side===Yi&&D.forceSinglePass===!1?(D.side=Gn,D.needsUpdate=!0,va(D,J,ot),D.side=Wa,D.needsUpdate=!0,va(D,J,ot),D.side=Yi):va(D,J,ot)}this.compile=function(D,J,ot=null){ot===null&&(ot=D),x=Ee.get(ot),x.init(J),L.push(x),ot.traverseVisible(function($){$.isLight&&$.layers.test(J.layers)&&(x.pushLight($),$.castShadow&&x.pushShadow($))}),D!==ot&&D.traverseVisible(function($){$.isLight&&$.layers.test(J.layers)&&(x.pushLight($),$.castShadow&&x.pushShadow($))}),x.setupLights();const lt=new Set;return D.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const Rt=$.material;if(Rt)if(Array.isArray(Rt))for(let It=0;It<Rt.length;It++){const Yt=Rt[It];Re(Yt,ot,$),lt.add(Yt)}else Re(Rt,ot,$),lt.add(Rt)}),L.pop(),x=null,lt},this.compileAsync=function(D,J,ot=null){const lt=this.compile(D,J,ot);return new Promise($=>{function Rt(){if(lt.forEach(function(It){qt.get(It).currentProgram.isReady()&&lt.delete(It)}),lt.size===0){$(D);return}setTimeout(Rt,10)}oe.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let $e=null;function yn(D){$e&&$e(D)}function On(){pa.stop()}function Xl(){pa.start()}const pa=new Hy;pa.setAnimationLoop(yn),typeof self<"u"&&pa.setContext(self),this.setAnimationLoop=function(D){$e=D,ft.setAnimationLoop(D),D===null?pa.stop():pa.start()},ft.addEventListener("sessionstart",On),ft.addEventListener("sessionend",Xl),this.render=function(D,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(q===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(J),J=ft.getCamera()),D.isScene===!0&&D.onBeforeRender(C,D,J,F),x=Ee.get(D,L.length),x.init(J),L.push(x),Tt.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),U.setFromProjectionMatrix(Tt),dt=this.localClippingEnabled,k=At.init(this.clippingPlanes,dt),M=Bt.get(D,N.length),M.init(),N.push(M),ft.enabled===!0&&ft.isPresenting===!0){const Rt=C.xr.getDepthSensingMesh();Rt!==null&&Bo(Rt,J,-1/0,C.sortObjects)}Bo(D,J,0,C.sortObjects),M.finish(),C.sortObjects===!0&&M.sort(_t,Mt),bt=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,bt&&ae.addToRenderList(M,D),this.info.render.frame++,k===!0&&At.beginShadows();const ot=x.state.shadowsArray;kt.render(ot,D,J),k===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset();const lt=M.opaque,$=M.transmissive;if(x.setupLights(),J.isArrayCamera){const Rt=J.cameras;if($.length>0)for(let It=0,Yt=Rt.length;It<Yt;It++){const jt=Rt[It];zs(lt,$,D,jt)}bt&&ae.render(D);for(let It=0,Yt=Rt.length;It<Yt;It++){const jt=Rt[It];Os(M,D,jt,jt.viewport)}}else $.length>0&&zs(lt,$,D,J),bt&&ae.render(D),Os(M,D,J);F!==null&&(O.updateMultisampleRenderTarget(F),O.updateRenderTargetMipmap(F)),D.isScene===!0&&D.onAfterRender(C,D,J),Xe.resetDefaultState(),R=-1,A=null,L.pop(),L.length>0?(x=L[L.length-1],k===!0&&At.setGlobalState(C.clippingPlanes,x.state.camera)):x=null,N.pop(),N.length>0?M=N[N.length-1]:M=null};function Bo(D,J,ot,lt){if(D.visible===!1)return;if(D.layers.test(J.layers)){if(D.isGroup)ot=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(J);else if(D.isLight)x.pushLight(D),D.castShadow&&x.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||U.intersectsSprite(D)){lt&&Lt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(Tt);const It=gt.update(D),Yt=D.material;Yt.visible&&M.push(D,It,Yt,ot,Lt.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||U.intersectsObject(D))){const It=gt.update(D),Yt=D.material;if(lt&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Lt.copy(D.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),Lt.copy(It.boundingSphere.center)),Lt.applyMatrix4(D.matrixWorld).applyMatrix4(Tt)),Array.isArray(Yt)){const jt=It.groups;for(let ee=0,Kt=jt.length;ee<Kt;ee++){const Ft=jt[ee],xe=Yt[Ft.materialIndex];xe&&xe.visible&&M.push(D,It,xe,ot,Lt.z,Ft)}}else Yt.visible&&M.push(D,It,Yt,ot,Lt.z,null)}}const Rt=D.children;for(let It=0,Yt=Rt.length;It<Yt;It++)Bo(Rt[It],J,ot,lt)}function Os(D,J,ot,lt){const $=D.opaque,Rt=D.transmissive,It=D.transparent;x.setupLightsView(ot),k===!0&&At.setGlobalState(C.clippingPlanes,ot),lt&&wt.viewport(I.copy(lt)),$.length>0&&ma($,J,ot),Rt.length>0&&ma(Rt,J,ot),It.length>0&&ma(It,J,ot),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function zs(D,J,ot,lt){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[lt.id]===void 0&&(x.state.transmissionRenderTarget[lt.id]=new li(1,1,{generateMipmaps:!0,type:oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float")?Ki:qa,minFilter:ha,samples:4,stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ne.workingColorSpace}));const Rt=x.state.transmissionRenderTarget[lt.id],It=lt.viewport||I;Rt.setSize(It.z,It.w);const Yt=C.getRenderTarget();C.setRenderTarget(Rt),C.getClearColor(vt),ht=C.getClearAlpha(),ht<1&&C.setClearColor(16777215,.5),C.clear(),bt&&ae.render(ot);const jt=C.toneMapping;C.toneMapping=ka;const ee=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),x.setupLightsView(lt),k===!0&&At.setGlobalState(C.clippingPlanes,lt),ma(D,ot,lt),O.updateMultisampleRenderTarget(Rt),O.updateRenderTargetMipmap(Rt),oe.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let Ft=0,xe=J.length;Ft<xe;Ft++){const He=J[Ft],je=He.object,zn=He.geometry,Ue=He.material,Wt=He.group;if(Ue.side===Yi&&je.layers.test(lt.layers)){const ti=Ue.side;Ue.side=Gn,Ue.needsUpdate=!0,Ji(je,ot,lt,zn,Ue,Wt),Ue.side=ti,Ue.needsUpdate=!0,Kt=!0}}Kt===!0&&(O.updateMultisampleRenderTarget(Rt),O.updateRenderTargetMipmap(Rt))}C.setRenderTarget(Yt),C.setClearColor(vt,ht),ee!==void 0&&(lt.viewport=ee),C.toneMapping=jt}function ma(D,J,ot){const lt=J.isScene===!0?J.overrideMaterial:null;for(let $=0,Rt=D.length;$<Rt;$++){const It=D[$],Yt=It.object,jt=It.geometry,ee=lt===null?It.material:lt,Kt=It.group;Yt.layers.test(ot.layers)&&Ji(Yt,J,ot,jt,ee,Kt)}}function Ji(D,J,ot,lt,$,Rt){D.onBeforeRender(C,J,ot,lt,$,Rt),D.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),$.onBeforeRender(C,J,ot,lt,D,Rt),$.transparent===!0&&$.side===Yi&&$.forceSinglePass===!1?($.side=Gn,$.needsUpdate=!0,C.renderBufferDirect(ot,J,lt,$,D,Rt),$.side=Wa,$.needsUpdate=!0,C.renderBufferDirect(ot,J,lt,$,D,Rt),$.side=Yi):C.renderBufferDirect(ot,J,lt,$,D,Rt),D.onAfterRender(C,J,ot,lt,$,Rt)}function va(D,J,ot){J.isScene!==!0&&(J=yt);const lt=qt.get(D),$=x.state.lights,Rt=x.state.shadowsArray,It=$.state.version,Yt=Zt.getParameters(D,$.state,Rt,J,ot),jt=Zt.getProgramCacheKey(Yt);let ee=lt.programs;lt.environment=D.isMeshStandardMaterial?J.environment:null,lt.fog=J.fog,lt.envMap=(D.isMeshStandardMaterial?at:w).get(D.envMap||lt.environment),lt.envMapRotation=lt.environment!==null&&D.envMap===null?J.environmentRotation:D.envMapRotation,ee===void 0&&(D.addEventListener("dispose",ue),ee=new Map,lt.programs=ee);let Kt=ee.get(jt);if(Kt!==void 0){if(lt.currentProgram===Kt&&lt.lightsStateVersion===It)return Fo(D,Yt),Kt}else Yt.uniforms=Zt.getUniforms(D),D.onBeforeCompile(Yt,C),Kt=Zt.acquireProgram(Yt,jt),ee.set(jt,Kt),lt.uniforms=Yt.uniforms;const Ft=lt.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Ft.clippingPlanes=At.uniform),Fo(D,Yt),lt.needsLights=Ho(D),lt.lightsStateVersion=It,lt.needsLights&&(Ft.ambientLightColor.value=$.state.ambient,Ft.lightProbe.value=$.state.probe,Ft.directionalLights.value=$.state.directional,Ft.directionalLightShadows.value=$.state.directionalShadow,Ft.spotLights.value=$.state.spot,Ft.spotLightShadows.value=$.state.spotShadow,Ft.rectAreaLights.value=$.state.rectArea,Ft.ltc_1.value=$.state.rectAreaLTC1,Ft.ltc_2.value=$.state.rectAreaLTC2,Ft.pointLights.value=$.state.point,Ft.pointLightShadows.value=$.state.pointShadow,Ft.hemisphereLights.value=$.state.hemi,Ft.directionalShadowMap.value=$.state.directionalShadowMap,Ft.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Ft.spotShadowMap.value=$.state.spotShadowMap,Ft.spotLightMatrix.value=$.state.spotLightMatrix,Ft.spotLightMap.value=$.state.spotLightMap,Ft.pointShadowMap.value=$.state.pointShadowMap,Ft.pointShadowMatrix.value=$.state.pointShadowMatrix),lt.currentProgram=Kt,lt.uniformsList=null,Kt}function Za(D){if(D.uniformsList===null){const J=D.currentProgram.getUniforms();D.uniformsList=ku.seqWithValue(J.seq,D.uniforms)}return D.uniformsList}function Fo(D,J){const ot=qt.get(D);ot.outputColorSpace=J.outputColorSpace,ot.batching=J.batching,ot.batchingColor=J.batchingColor,ot.instancing=J.instancing,ot.instancingColor=J.instancingColor,ot.instancingMorph=J.instancingMorph,ot.skinning=J.skinning,ot.morphTargets=J.morphTargets,ot.morphNormals=J.morphNormals,ot.morphColors=J.morphColors,ot.morphTargetsCount=J.morphTargetsCount,ot.numClippingPlanes=J.numClippingPlanes,ot.numIntersection=J.numClipIntersection,ot.vertexAlphas=J.vertexAlphas,ot.vertexTangents=J.vertexTangents,ot.toneMapping=J.toneMapping}function sf(D,J,ot,lt,$){J.isScene!==!0&&(J=yt),O.resetTextureUnits();const Rt=J.fog,It=lt.isMeshStandardMaterial?J.environment:null,Yt=F===null?C.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:dr,jt=(lt.isMeshStandardMaterial?at:w).get(lt.envMap||It),ee=lt.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,Kt=!!ot.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),Ft=!!ot.morphAttributes.position,xe=!!ot.morphAttributes.normal,He=!!ot.morphAttributes.color;let je=ka;lt.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(je=C.toneMapping);const zn=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,Ue=zn!==void 0?zn.length:0,Wt=qt.get(lt),ti=x.state.lights;if(k===!0&&(dt===!0||D!==A)){const Xn=D===A&&lt.id===R;At.setState(lt,D,Xn)}let Ce=!1;lt.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==ti.state.version||Wt.outputColorSpace!==Yt||$.isBatchedMesh&&Wt.batching===!1||!$.isBatchedMesh&&Wt.batching===!0||$.isBatchedMesh&&Wt.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Wt.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Wt.instancing===!1||!$.isInstancedMesh&&Wt.instancing===!0||$.isSkinnedMesh&&Wt.skinning===!1||!$.isSkinnedMesh&&Wt.skinning===!0||$.isInstancedMesh&&Wt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Wt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Wt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Wt.instancingMorph===!1&&$.morphTexture!==null||Wt.envMap!==jt||lt.fog===!0&&Wt.fog!==Rt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==At.numPlanes||Wt.numIntersection!==At.numIntersection)||Wt.vertexAlphas!==ee||Wt.vertexTangents!==Kt||Wt.morphTargets!==Ft||Wt.morphNormals!==xe||Wt.morphColors!==He||Wt.toneMapping!==je||Wt.morphTargetsCount!==Ue)&&(Ce=!0):(Ce=!0,Wt.__version=lt.version);let dn=Wt.currentProgram;Ce===!0&&(dn=va(lt,J,$));let fi=!1,pn=!1,Ai=!1;const fe=dn.getUniforms(),hi=Wt.uniforms;if(wt.useProgram(dn.program)&&(fi=!0,pn=!0,Ai=!0),lt.id!==R&&(R=lt.id,pn=!0),fi||A!==D){wt.buffers.depth.getReversed()?(ct.copy(D.projectionMatrix),eb(ct),nb(ct),fe.setValue(K,"projectionMatrix",ct)):fe.setValue(K,"projectionMatrix",D.projectionMatrix),fe.setValue(K,"viewMatrix",D.matrixWorldInverse);const Pn=fe.map.cameraPosition;Pn!==void 0&&Pn.setValue(K,Ct.setFromMatrixPosition(D.matrixWorld)),$t.logarithmicDepthBuffer&&fe.setValue(K,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&fe.setValue(K,"isOrthographic",D.isOrthographicCamera===!0),A!==D&&(A=D,pn=!0,Ai=!0)}if($.isSkinnedMesh){fe.setOptional(K,$,"bindMatrix"),fe.setOptional(K,$,"bindMatrixInverse");const Xn=$.skeleton;Xn&&(Xn.boneTexture===null&&Xn.computeBoneTexture(),fe.setValue(K,"boneTexture",Xn.boneTexture,O))}$.isBatchedMesh&&(fe.setOptional(K,$,"batchingTexture"),fe.setValue(K,"batchingTexture",$._matricesTexture,O),fe.setOptional(K,$,"batchingIdTexture"),fe.setValue(K,"batchingIdTexture",$._indirectTexture,O),fe.setOptional(K,$,"batchingColorTexture"),$._colorsTexture!==null&&fe.setValue(K,"batchingColorTexture",$._colorsTexture,O));const Ka=ot.morphAttributes;if((Ka.position!==void 0||Ka.normal!==void 0||Ka.color!==void 0)&&re.update($,ot,dn),(pn||Wt.receiveShadow!==$.receiveShadow)&&(Wt.receiveShadow=$.receiveShadow,fe.setValue(K,"receiveShadow",$.receiveShadow)),lt.isMeshGouraudMaterial&&lt.envMap!==null&&(hi.envMap.value=jt,hi.flipEnvMap.value=jt.isCubeTexture&&jt.isRenderTargetTexture===!1?-1:1),lt.isMeshStandardMaterial&&lt.envMap===null&&J.environment!==null&&(hi.envMapIntensity.value=J.environmentIntensity),pn&&(fe.setValue(K,"toneMappingExposure",C.toneMappingExposure),Wt.needsLights&&Wl(hi,Ai),Rt&&lt.fog===!0&&Ot.refreshFogUniforms(hi,Rt),Ot.refreshMaterialUniforms(hi,lt,Y,nt,x.state.transmissionRenderTarget[D.id]),ku.upload(K,Za(Wt),hi,O)),lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(ku.upload(K,Za(Wt),hi,O),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&fe.setValue(K,"center",$.center),fe.setValue(K,"modelViewMatrix",$.modelViewMatrix),fe.setValue(K,"normalMatrix",$.normalMatrix),fe.setValue(K,"modelMatrix",$.matrixWorld),lt.isShaderMaterial||lt.isRawShaderMaterial){const Xn=lt.uniformsGroups;for(let Pn=0,Wn=Xn.length;Pn<Wn;Pn++){const ql=Xn[Pn];G.update(ql,dn),G.bind(ql,dn)}}return dn}function Wl(D,J){D.ambientLightColor.needsUpdate=J,D.lightProbe.needsUpdate=J,D.directionalLights.needsUpdate=J,D.directionalLightShadows.needsUpdate=J,D.pointLights.needsUpdate=J,D.pointLightShadows.needsUpdate=J,D.spotLights.needsUpdate=J,D.spotLightShadows.needsUpdate=J,D.rectAreaLights.needsUpdate=J,D.hemisphereLights.needsUpdate=J}function Ho(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(D,J,ot){qt.get(D.texture).__webglTexture=J,qt.get(D.depthTexture).__webglTexture=ot;const lt=qt.get(D);lt.__hasExternalTextures=!0,lt.__autoAllocateDepthBuffer=ot===void 0,lt.__autoAllocateDepthBuffer||oe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),lt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,J){const ot=qt.get(D);ot.__webglFramebuffer=J,ot.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(D,J=0,ot=0){F=D,P=J,z=ot;let lt=!0,$=null,Rt=!1,It=!1;if(D){const jt=qt.get(D);if(jt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(K.FRAMEBUFFER,null),lt=!1;else if(jt.__webglFramebuffer===void 0)O.setupRenderTarget(D);else if(jt.__hasExternalTextures)O.rebindTextures(D,qt.get(D.texture).__webglTexture,qt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const Ft=D.depthTexture;if(jt.__boundDepthTexture!==Ft){if(Ft!==null&&qt.has(Ft)&&(D.width!==Ft.image.width||D.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(D)}}const ee=D.texture;(ee.isData3DTexture||ee.isDataArrayTexture||ee.isCompressedArrayTexture)&&(It=!0);const Kt=qt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Kt[J])?$=Kt[J][ot]:$=Kt[J],Rt=!0):D.samples>0&&O.useMultisampledRTT(D)===!1?$=qt.get(D).__webglMultisampledFramebuffer:Array.isArray(Kt)?$=Kt[ot]:$=Kt,I.copy(D.viewport),rt.copy(D.scissor),it=D.scissorTest}else I.copy(Ut).multiplyScalar(Y).floor(),rt.copy(Qt).multiplyScalar(Y).floor(),it=ne;if(wt.bindFramebuffer(K.FRAMEBUFFER,$)&&lt&&wt.drawBuffers(D,$),wt.viewport(I),wt.scissor(rt),wt.setScissorTest(it),Rt){const jt=qt.get(D.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+J,jt.__webglTexture,ot)}else if(It){const jt=qt.get(D.texture),ee=J||0;K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,jt.__webglTexture,ot||0,ee)}R=-1},this.readRenderTargetPixels=function(D,J,ot,lt,$,Rt,It){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Yt=qt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&It!==void 0&&(Yt=Yt[It]),Yt){wt.bindFramebuffer(K.FRAMEBUFFER,Yt);try{const jt=D.texture,ee=jt.format,Kt=jt.type;if(!$t.textureFormatReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$t.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=D.width-lt&&ot>=0&&ot<=D.height-$&&K.readPixels(J,ot,lt,$,he.convert(ee),he.convert(Kt),Rt)}finally{const jt=F!==null?qt.get(F).__webglFramebuffer:null;wt.bindFramebuffer(K.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(D,J,ot,lt,$,Rt,It){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Yt=qt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&It!==void 0&&(Yt=Yt[It]),Yt){const jt=D.texture,ee=jt.format,Kt=jt.type;if(!$t.textureFormatReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$t.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(J>=0&&J<=D.width-lt&&ot>=0&&ot<=D.height-$){wt.bindFramebuffer(K.FRAMEBUFFER,Yt);const Ft=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,Ft),K.bufferData(K.PIXEL_PACK_BUFFER,Rt.byteLength,K.STREAM_READ),K.readPixels(J,ot,lt,$,he.convert(ee),he.convert(Kt),0);const xe=F!==null?qt.get(F).__webglFramebuffer:null;wt.bindFramebuffer(K.FRAMEBUFFER,xe);const He=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await tb(K,He,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,Ft),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,Rt),K.deleteBuffer(Ft),K.deleteSync(He),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,J=null,ot=0){D.isTexture!==!0&&(Fl("WebGLRenderer: copyFramebufferToTexture function signature has changed."),J=arguments[0]||null,D=arguments[1]);const lt=Math.pow(2,-ot),$=Math.floor(D.image.width*lt),Rt=Math.floor(D.image.height*lt),It=J!==null?J.x:0,Yt=J!==null?J.y:0;O.setTexture2D(D,0),K.copyTexSubImage2D(K.TEXTURE_2D,ot,0,0,It,Yt,$,Rt),wt.unbindTexture()},this.copyTextureToTexture=function(D,J,ot=null,lt=null,$=0){D.isTexture!==!0&&(Fl("WebGLRenderer: copyTextureToTexture function signature has changed."),lt=arguments[0]||null,D=arguments[1],J=arguments[2],$=arguments[3]||0,ot=null);let Rt,It,Yt,jt,ee,Kt,Ft,xe,He;const je=D.isCompressedTexture?D.mipmaps[$]:D.image;ot!==null?(Rt=ot.max.x-ot.min.x,It=ot.max.y-ot.min.y,Yt=ot.isBox3?ot.max.z-ot.min.z:1,jt=ot.min.x,ee=ot.min.y,Kt=ot.isBox3?ot.min.z:0):(Rt=je.width,It=je.height,Yt=je.depth||1,jt=0,ee=0,Kt=0),lt!==null?(Ft=lt.x,xe=lt.y,He=lt.z):(Ft=0,xe=0,He=0);const zn=he.convert(J.format),Ue=he.convert(J.type);let Wt;J.isData3DTexture?(O.setTexture3D(J,0),Wt=K.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(O.setTexture2DArray(J,0),Wt=K.TEXTURE_2D_ARRAY):(O.setTexture2D(J,0),Wt=K.TEXTURE_2D),K.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,J.flipY),K.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),K.pixelStorei(K.UNPACK_ALIGNMENT,J.unpackAlignment);const ti=K.getParameter(K.UNPACK_ROW_LENGTH),Ce=K.getParameter(K.UNPACK_IMAGE_HEIGHT),dn=K.getParameter(K.UNPACK_SKIP_PIXELS),fi=K.getParameter(K.UNPACK_SKIP_ROWS),pn=K.getParameter(K.UNPACK_SKIP_IMAGES);K.pixelStorei(K.UNPACK_ROW_LENGTH,je.width),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,je.height),K.pixelStorei(K.UNPACK_SKIP_PIXELS,jt),K.pixelStorei(K.UNPACK_SKIP_ROWS,ee),K.pixelStorei(K.UNPACK_SKIP_IMAGES,Kt);const Ai=D.isDataArrayTexture||D.isData3DTexture,fe=J.isDataArrayTexture||J.isData3DTexture;if(D.isRenderTargetTexture||D.isDepthTexture){const hi=qt.get(D),Ka=qt.get(J),Xn=qt.get(hi.__renderTarget),Pn=qt.get(Ka.__renderTarget);wt.bindFramebuffer(K.READ_FRAMEBUFFER,Xn.__webglFramebuffer),wt.bindFramebuffer(K.DRAW_FRAMEBUFFER,Pn.__webglFramebuffer);for(let Wn=0;Wn<Yt;Wn++)Ai&&K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,qt.get(D).__webglTexture,$,Kt+Wn),D.isDepthTexture?(fe&&K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,qt.get(J).__webglTexture,$,He+Wn),K.blitFramebuffer(jt,ee,Rt,It,Ft,xe,Rt,It,K.DEPTH_BUFFER_BIT,K.NEAREST)):fe?K.copyTexSubImage3D(Wt,$,Ft,xe,He+Wn,jt,ee,Rt,It):K.copyTexSubImage2D(Wt,$,Ft,xe,He+Wn,jt,ee,Rt,It);wt.bindFramebuffer(K.READ_FRAMEBUFFER,null),wt.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else fe?D.isDataTexture||D.isData3DTexture?K.texSubImage3D(Wt,$,Ft,xe,He,Rt,It,Yt,zn,Ue,je.data):J.isCompressedArrayTexture?K.compressedTexSubImage3D(Wt,$,Ft,xe,He,Rt,It,Yt,zn,je.data):K.texSubImage3D(Wt,$,Ft,xe,He,Rt,It,Yt,zn,Ue,je):D.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,$,Ft,xe,Rt,It,zn,Ue,je.data):D.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,$,Ft,xe,je.width,je.height,zn,je.data):K.texSubImage2D(K.TEXTURE_2D,$,Ft,xe,Rt,It,zn,Ue,je);K.pixelStorei(K.UNPACK_ROW_LENGTH,ti),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Ce),K.pixelStorei(K.UNPACK_SKIP_PIXELS,dn),K.pixelStorei(K.UNPACK_SKIP_ROWS,fi),K.pixelStorei(K.UNPACK_SKIP_IMAGES,pn),$===0&&J.generateMipmaps&&K.generateMipmap(Wt),wt.unbindTexture()},this.copyTextureToTexture3D=function(D,J,ot=null,lt=null,$=0){return D.isTexture!==!0&&(Fl("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ot=arguments[0]||null,lt=arguments[1]||null,D=arguments[2],J=arguments[3],$=arguments[4]||0),Fl('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,J,ot,lt,$)},this.initRenderTarget=function(D){qt.get(D).__webglFramebuffer===void 0&&O.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?O.setTextureCube(D,0):D.isData3DTexture?O.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?O.setTexture2DArray(D,0):O.setTexture2D(D,0),wt.unbindTexture()},this.resetState=function(){P=0,z=0,F=null,wt.reset(),Xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Va}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorspace=Ne._getDrawingBufferColorSpace(e),i.unpackColorSpace=Ne._getUnpackColorSpace()}}class hr extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zi,this.environmentIntensity=1,this.environmentRotation=new Zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class h3 extends kn{constructor(e=null,i=1,s=1,l,u,h,d,p,m=Ti,_=Ti,v,y){super(null,h,d,p,m,_,l,u,v,y),this.isDataTexture=!0,this.image={data:e,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class im extends Vn{constructor(e,i,s,l=1){super(e,i,s),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=l}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const vo=new Se,jx=new Se,Ou=[],Zx=new pr,d3=new Se,Il=new Je,Bl=new zo;class p3 extends Je{constructor(e,i,s){super(e,i),this.isInstancedMesh=!0,this.instanceMatrix=new im(new Float32Array(s*16),16),this.instanceColor=null,this.morphTexture=null,this.count=s,this.boundingBox=null,this.boundingSphere=null;for(let l=0;l<s;l++)this.setMatrixAt(l,d3)}computeBoundingBox(){const e=this.geometry,i=this.count;this.boundingBox===null&&(this.boundingBox=new pr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,vo),Zx.copy(e.boundingBox).applyMatrix4(vo),this.boundingBox.union(Zx)}computeBoundingSphere(){const e=this.geometry,i=this.count;this.boundingSphere===null&&(this.boundingSphere=new zo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,vo),Bl.copy(e.boundingSphere).applyMatrix4(vo),this.boundingSphere.union(Bl)}copy(e,i){return super.copy(e,i),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,i){i.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,i){i.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,i){const s=i.morphTargetInfluences,l=this.morphTexture.source.data.data,u=s.length+1,h=e*u+1;for(let d=0;d<s.length;d++)s[d]=l[h+d]}raycast(e,i){const s=this.matrixWorld,l=this.count;if(Il.geometry=this.geometry,Il.material=this.material,Il.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bl.copy(this.boundingSphere),Bl.applyMatrix4(s),e.ray.intersectsSphere(Bl)!==!1))for(let u=0;u<l;u++){this.getMatrixAt(u,vo),jx.multiplyMatrices(s,vo),Il.matrixWorld=jx,Il.raycast(e,Ou);for(let h=0,d=Ou.length;h<d;h++){const p=Ou[h];p.instanceId=u,p.object=this,i.push(p)}Ou.length=0}}setColorAt(e,i){this.instanceColor===null&&(this.instanceColor=new im(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),i.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,i){i.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,i){const s=i.morphTargetInfluences,l=s.length+1;this.morphTexture===null&&(this.morphTexture=new h3(new Float32Array(l*this.count),l,this.count,gm,da));const u=this.morphTexture.source.data.data;let h=0;for(let m=0;m<s.length;m++)h+=s[m];const d=this.geometry.morphTargetsRelative?1:1-h,p=l*e;u[p]=d,u.set(s,p+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class m3 extends Po{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Kx=new Se,am=new Sm,zu=new zo,Pu=new Q;class Qx extends An{constructor(e=new ci,i=new m3){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,i){const s=this.geometry,l=this.matrixWorld,u=e.params.Points.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),zu.copy(s.boundingSphere),zu.applyMatrix4(l),zu.radius+=u,e.ray.intersectsSphere(zu)===!1)return;Kx.copy(l).invert(),am.copy(e.ray).applyMatrix4(Kx);const d=u/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,m=s.index,v=s.attributes.position;if(m!==null){const y=Math.max(0,h.start),S=Math.min(m.count,h.start+h.count);for(let E=y,T=S;E<T;E++){const M=m.getX(E);Pu.fromBufferAttribute(v,M),Jx(Pu,M,p,l,e,i,this)}}else{const y=Math.max(0,h.start),S=Math.min(v.count,h.start+h.count);for(let E=y,T=S;E<T;E++)Pu.fromBufferAttribute(v,E),Jx(Pu,E,p,l,e,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,h=l.length;u<h;u++){const d=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=u}}}}}function Jx(o,e,i,s,l,u,h){const d=am.distanceSqToPoint(o);if(d<i){const p=new Q;am.closestPointToPoint(o,p),p.applyMatrix4(s);const m=l.ray.origin.distanceTo(p);if(m<l.near||m>l.far)return;u.push({distance:m,distanceToRay:Math.sqrt(d),point:p,index:e,face:null,faceIndex:null,barycoord:null,object:h})}}class v3 extends kn{constructor(e,i,s,l,u,h,d,p,m){super(e,i,s,l,u,h,d,p,m),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ku extends ci{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],i=12,s=0,l=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:i,phiStart:s,phiLength:l},i=Math.floor(i),l=Hn(l,0,Math.PI*2);const u=[],h=[],d=[],p=[],m=[],_=1/i,v=new Q,y=new ce,S=new Q,E=new Q,T=new Q;let M=0,x=0;for(let N=0;N<=e.length-1;N++)switch(N){case 0:M=e[N+1].x-e[N].x,x=e[N+1].y-e[N].y,S.x=x*1,S.y=-M,S.z=x*0,T.copy(S),S.normalize(),p.push(S.x,S.y,S.z);break;case e.length-1:p.push(T.x,T.y,T.z);break;default:M=e[N+1].x-e[N].x,x=e[N+1].y-e[N].y,S.x=x*1,S.y=-M,S.z=x*0,E.copy(S),S.x+=T.x,S.y+=T.y,S.z+=T.z,S.normalize(),p.push(S.x,S.y,S.z),T.copy(E)}for(let N=0;N<=i;N++){const L=s+N*_*l,C=Math.sin(L),q=Math.cos(L);for(let P=0;P<=e.length-1;P++){v.x=e[P].x*C,v.y=e[P].y,v.z=e[P].x*q,h.push(v.x,v.y,v.z),y.x=N/i,y.y=P/(e.length-1),d.push(y.x,y.y);const z=p[3*P+0]*C,F=p[3*P+1],R=p[3*P+0]*q;m.push(z,F,R)}}for(let N=0;N<i;N++)for(let L=0;L<e.length-1;L++){const C=L+N*e.length,q=C,P=C+e.length,z=C+e.length+1,F=C+1;u.push(q,P,F),u.push(z,F,P)}this.setIndex(u),this.setAttribute("position",new Nn(h,3)),this.setAttribute("uv",new Nn(d,2)),this.setAttribute("normal",new Nn(m,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ku(e.points,e.segments,e.phiStart,e.phiLength)}}class Lo extends ci{constructor(e=1,i=32,s=16,l=0,u=Math.PI*2,h=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:s,phiStart:l,phiLength:u,thetaStart:h,thetaLength:d},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const p=Math.min(h+d,Math.PI);let m=0;const _=[],v=new Q,y=new Q,S=[],E=[],T=[],M=[];for(let x=0;x<=s;x++){const N=[],L=x/s;let C=0;x===0&&h===0?C=.5/i:x===s&&p===Math.PI&&(C=-.5/i);for(let q=0;q<=i;q++){const P=q/i;v.x=-e*Math.cos(l+P*u)*Math.sin(h+L*d),v.y=e*Math.cos(h+L*d),v.z=e*Math.sin(l+P*u)*Math.sin(h+L*d),E.push(v.x,v.y,v.z),y.copy(v).normalize(),T.push(y.x,y.y,y.z),M.push(P+C,1-L),N.push(m++)}_.push(N)}for(let x=0;x<s;x++)for(let N=0;N<i;N++){const L=_[x][N+1],C=_[x][N],q=_[x+1][N],P=_[x+1][N+1];(x!==0||h>0)&&S.push(L,C,P),(x!==s-1||p<Math.PI)&&S.push(C,q,P)}this.setIndex(S),this.setAttribute("position",new Nn(E,3)),this.setAttribute("normal",new Nn(T,3)),this.setAttribute("uv",new Nn(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lo(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Wy extends Po{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new _e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ry,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class sm extends Wy{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Hn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(i){this.ior=(1+.4*i)/(1-.4*i)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new _e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new _e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class qy extends An{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class g3 extends qy{constructor(e,i,s){super(e,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _e(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}}const hp=new Se,$x=new Q,ty=new Q;class _3{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Em,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new Oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,s=this.matrix;$x.setFromMatrixPosition(e.matrixWorld),i.position.copy($x),ty.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(ty),i.updateMatrixWorld(),hp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hp),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(hp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class x3 extends _3{constructor(){super(new mr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ey extends qy{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.shadow=new x3}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const ny=new Se;class y3{constructor(e,i,s=0,l=1/0){this.ray=new Sm(e,i),this.near=s,this.far=l,this.camera=null,this.layers=new Mm,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(i.near+i.far)/(i.near-i.far)).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):console.error("THREE.Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return ny.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ny),this}intersectObject(e,i=!0,s=[]){return rm(e,this,s,i),s.sort(iy),s}intersectObjects(e,i=!0,s=[]){for(let l=0,u=e.length;l<u;l++)rm(e[l],this,s,i);return s.sort(iy),s}}function iy(o,e){return o.distance-e.distance}function rm(o,e,i,s){let l=!0;if(o.layers.test(e.layers)&&o.raycast(e,i)===!1&&(l=!1),l===!0&&s===!0){const u=o.children;for(let h=0,d=u.length;h<d;h++)rm(u[h],e,i,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:hm}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=hm);const ui=`
uniform float uTime;
uniform vec3 uCamW;
uniform float uPortT;
uniform float uFogMode;
uniform vec3 uSigma;
uniform vec3 uScatterShallow;
uniform vec3 uScatterDeep;
uniform vec3 uSunW;
uniform vec3 uLightW;
uniform vec3 uSunCol;
uniform vec3 uZenith;
uniform vec3 uSky;
uniform vec3 uHorizon;
uniform vec3 uSunGlow;
uniform float uWaveAmp;
uniform sampler2D uRipple;
uniform vec4 uRippleRegion;
uniform float uRippleAmp;
uniform vec4 uOrb;
uniform vec3 uLiquidTint;
uniform vec3 uHingeW;
uniform float uValveAng;
uniform float uUnderLight;
uniform sampler2D uCaustic;
uniform vec4 uCausticRegion;
uniform float uClarity;
uniform float uProduct;
`,Ya=`
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
vec3 hash33(vec3 p3) {
  p3 = fract(p3 * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yxz + 33.33);
  return fract((p3.xxy + p3.yxx) * p3.zyx);
}
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash12(i), hash12(i + vec2(1.0, 0.0)), u.x),
             mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), u.x), u.y);
}
vec2 grad2(vec2 p) {
  float a = hash12(p) * 6.2831853;
  return vec2(cos(a), sin(a));
}
// 2D gradient noise, quintic fade (C2), with analytic derivatives: vec3(value, d/dx, d/dy)
vec3 gnoise2d(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  vec2 du = 30.0 * f * f * (f * (f - 2.0) + 1.0);
  vec2 ga = grad2(i), gb = grad2(i + vec2(1.0, 0.0)), gc = grad2(i + vec2(0.0, 1.0)), gd = grad2(i + vec2(1.0, 1.0));
  float va = dot(ga, f);
  float vb = dot(gb, f - vec2(1.0, 0.0));
  float vc = dot(gc, f - vec2(0.0, 1.0));
  float vd = dot(gd, f - vec2(1.0, 1.0));
  float k = va - vb - vc + vd;
  float v = va + u.x * (vb - va) + u.y * (vc - va) + u.x * u.y * k;
  vec2 d = ga + u.x * (gb - ga) + u.y * (gc - ga) + u.x * u.y * (ga - gb - gc + gd)
         + du * (vec2(vb, vc) - va + u.yx * k);
  return vec3(v, d);
}
vec3 grad3(vec3 p) {
  return normalize(hash33(p) * 2.0 - 1.0 + 1e-4);
}
// 3D gradient noise, quintic fade, with analytic derivatives: vec4(value, d/dx, d/dy, d/dz)
vec4 gnoise3d(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  vec3 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  vec3 du = 30.0 * f * f * (f * (f - 2.0) + 1.0);
  vec3 ga = grad3(i);
  vec3 gb = grad3(i + vec3(1.0, 0.0, 0.0));
  vec3 gc = grad3(i + vec3(0.0, 1.0, 0.0));
  vec3 gd = grad3(i + vec3(1.0, 1.0, 0.0));
  vec3 ge = grad3(i + vec3(0.0, 0.0, 1.0));
  vec3 gf = grad3(i + vec3(1.0, 0.0, 1.0));
  vec3 gg = grad3(i + vec3(0.0, 1.0, 1.0));
  vec3 gh = grad3(i + vec3(1.0, 1.0, 1.0));
  float va = dot(ga, f);
  float vb = dot(gb, f - vec3(1.0, 0.0, 0.0));
  float vc = dot(gc, f - vec3(0.0, 1.0, 0.0));
  float vd = dot(gd, f - vec3(1.0, 1.0, 0.0));
  float ve = dot(ge, f - vec3(0.0, 0.0, 1.0));
  float vf = dot(gf, f - vec3(1.0, 0.0, 1.0));
  float vg = dot(gg, f - vec3(0.0, 1.0, 1.0));
  float vh = dot(gh, f - vec3(1.0, 1.0, 1.0));
  float k1 = vb - va, k2 = vc - va, k3 = ve - va;
  float k4 = va - vb - vc + vd, k5 = va - vc - ve + vg, k6 = va - vb - ve + vf;
  float k7 = -va + vb + vc - vd + ve - vf - vg + vh;
  float v = va + k1 * u.x + k2 * u.y + k3 * u.z + k4 * u.x * u.y + k5 * u.y * u.z + k6 * u.z * u.x + k7 * u.x * u.y * u.z;
  vec3 d = ga + (gb - ga) * u.x + (gc - ga) * u.y + (ge - ga) * u.z
         + (ga - gb - gc + gd) * u.x * u.y + (ga - gc - ge + gg) * u.y * u.z + (ga - gb - ge + gf) * u.z * u.x
         + (-ga + gb + gc - gd + ge - gf - gg + gh) * u.x * u.y * u.z
         + du * vec3(k1 + k4 * u.y + k6 * u.z + k7 * u.y * u.z,
                     k2 + k4 * u.x + k5 * u.z + k7 * u.x * u.z,
                     k3 + k5 * u.y + k6 * u.x + k7 * u.x * u.y);
  return vec4(v, d);
}
`,nf=`
vec3 skyColor(vec3 d) {
  float y = d.y;
  float h = max(y, 0.0);
  vec3 c = mix(uHorizon, uSky, smoothstep(0.0, 0.3, h));
  c = mix(c, uZenith, smoothstep(0.25, 1.0, h));
  if (y < 0.0) c = mix(uHorizon * 0.92, uHorizon * 0.5, smoothstep(0.0, -0.3, y));
  // soft high cloud, sheared by perspective toward the horizon
  vec2 cp = d.xz / max(d.y, 0.06) * 0.55 + vec2(uTime * 0.006, uTime * 0.003);
  float cl = vnoise(cp * 1.3) * 0.55 + vnoise(cp * 3.1 + 4.0) * 0.3 + vnoise(cp * 7.3 + 9.0) * 0.15;
  cl = smoothstep(0.42, 0.85, cl) * smoothstep(0.02, 0.25, y);
  c = mix(c, mix(uHorizon, vec3(1.0), 0.35) * 1.08, cl * 0.42);
  float s = max(dot(d, uSunW), 0.0);
  c += uSunGlow * (0.16 * pow(s, 5.0) + 0.5 * pow(s, 42.0)) * (0.55 + 0.45 * smoothstep(-0.03, 0.08, y));
  c += uSunCol * pow(s, 2200.0) * 30.0 * smoothstep(-0.005, 0.015, y);
  // long low stratus, very faint — gives the dusk horizon some texture
  float band = exp(-abs(y - 0.045) * 30.0) * smoothstep(-0.01, 0.02, y);
  float st = vnoise(vec2(atan(d.x, -d.z) * 9.0, y * 140.0)) * vnoise(vec2(atan(d.x, -d.z) * 3.0 + 7.0, y * 60.0));
  c = mix(c, uHorizon * 1.06 + uSunGlow * 0.06, band * st * 0.45);
  c = mix(c, uHorizon * 1.03, exp(-abs(y) * 22.0) * 0.32);
  return c;
}
// Product-studio softboxes, used only as the orb's environment: crisp rectangular highlights on the glass.
float softbox(vec3 d, vec3 c, vec3 up, vec2 size, float soft) {
  float k = dot(d, c);
  if (k <= 0.0) return 0.0;
  vec3 right = normalize(cross(c, up));
  vec3 upv = cross(right, c);
  vec2 q = vec2(dot(d, right), dot(d, upv)) / k;
  vec2 e = smoothstep(size, size - soft, abs(q));
  return e.x * e.y;
}
vec3 studio(vec3 d) {
  float a = softbox(d, normalize(vec3(-0.62, 0.5, 0.6)), vec3(0.0, 1.0, 0.0), vec2(0.22, 0.62), 0.12);
  float b = softbox(d, normalize(vec3(0.78, 0.18, 0.6)), vec3(0.0, 1.0, 0.0), vec2(0.07, 0.75), 0.05);
  float c = softbox(d, normalize(vec3(0.0, 1.0, 0.12)), vec3(0.0, 0.0, -1.0), vec2(0.6, 0.6), 0.4);
  return vec3(1.0, 0.975, 0.94) * (a * 2.2 + b * 1.6 + c * 0.5);
}
`,ja=`
float underLen(vec3 a, vec3 b) {
  float ya = a.y, yb = b.y;
  float L = distance(a, b);
  float r = 0.0;
  if (ya < 0.0 && yb < 0.0) r = L;
  else if (ya < 0.0 || yb < 0.0) {
    float t = ya / (ya - yb);
    r = ya < 0.0 ? L * t : L * (1.0 - t);
  }
  return r;
}
vec3 inScatter(vec3 start, vec3 dir) {
  // colour of the water a mean free path along the ray: brighter near the surface, ultramarine-black below
  vec3 q = start + dir * 5.0;
  float dq = max(0.0, -min(q.y, 0.0));
  vec3 c = mix(uScatterDeep, uScatterShallow, exp(-dq * 0.34));
  float fwd = pow(max(dot(dir, uLightW), 0.0), 4.0);
  return c * (1.0 + fwd * 1.2) * uUnderLight;
}
vec3 waterVolumeLen(vec3 col, vec3 wp, vec3 start, vec3 dir, float L) {
  float depth = max(0.0, -wp.y);
  col *= exp(-uSigma * depth * 0.85);   // light reaching a submerged point has crossed water on the way down
  vec3 T = exp(-uSigma * L * uClarity);
  return col * T + inScatter(start, dir) * (1.0 - T);
}
// sunlight focused by the surface onto a submerged point (1 = flat water)
vec3 causticAt(vec3 wp) {
  float dep = max(-wp.y, 0.0);
  vec2 e = wp.xz + uLightW.xz * (dep / max(uLightW.y, 0.05));
  vec2 cuv = (e - uCausticRegion.xy) / uCausticRegion.z;
  vec2 b = smoothstep(vec2(0.0), vec2(0.1), cuv) * smoothstep(vec2(0.0), vec2(0.1), 1.0 - cuv);
  return mix(vec3(1.0), texture2D(uCaustic, clamp(cuv, 0.0, 1.0)).rgb, b.x * b.y);
}
vec3 waterVolume(vec3 col, vec3 wp) {
  vec3 d = wp - uCamW;
  float dist = max(length(d), 1e-4);
  vec3 dir = d / dist;
  vec3 s = uCamW + dir * min(uPortT, dist);
  float L = underLen(s, wp);
  if (uFogMode > 1.5) {          // TIR mirror: the whole (reflected) path is under water
    s = uCamW;
    L = dist;
  } else if (uFogMode > 0.5) {   // above-water mirror: no water at all
    L = 0.0;
  }
  vec3 res = col;
  if (L > 0.0 || (wp.y < 0.0 && uFogMode < 0.5)) res = waterVolumeLen(col, wp, s, dir, L);
  return res;
}
`,Am=`
vec3 wave(vec2 p, vec2 dir, float lambda, float amp, float ph) {
  float k = 6.2831853 / lambda;
  float w = sqrt(9.8 * k) * 0.5;
  float a = dot(dir, p) * k - w * uTime + ph;
  return vec3(amp * sin(a), amp * k * cos(a) * dir);
}
vec3 swell(vec2 p) {
  vec3 h = wave(p, vec2(0.96, 0.28), 7.5, 0.05, 0.0);
  h += wave(p, vec2(0.74, -0.67), 4.6, 0.032, 1.3);
  h += wave(p, vec2(0.31, 0.95), 3.1, 0.02, 2.1);
  h += wave(p, vec2(-0.55, 0.83), 1.9, 0.011, 4.2);
  h += wave(p, vec2(0.99, -0.12), 1.25, 0.0065, 0.7);
  vec3 n = gnoise2d(p * 0.55 + vec2(uTime * 0.05, uTime * 0.031));
  h += vec3(n.x, n.yz * 0.55) * 0.03;
  return h * uWaveAmp;
}
`,Yy=`
// ripple sim height + gradient (world units); fades to zero at the edge of the simulated region
vec3 ripple(vec2 xz) {
  vec2 uv = (xz - uRippleRegion.xy) / uRippleRegion.z;
  if (uv.x <= 0.0 || uv.y <= 0.0 || uv.x >= 1.0 || uv.y >= 1.0) return vec3(0.0);
  float e = uRippleRegion.w;
  float h = texture2D(uRipple, uv).r;
  float hx = texture2D(uRipple, uv + vec2(e, 0.0)).r - texture2D(uRipple, uv - vec2(e, 0.0)).r;
  float hz = texture2D(uRipple, uv + vec2(0.0, e)).r - texture2D(uRipple, uv - vec2(0.0, e)).r;
  float cell = uRippleRegion.z * e;
  vec2 edge = smoothstep(vec2(0.0), vec2(0.1), uv) * smoothstep(vec2(0.0), vec2(0.1), 1.0 - uv);
  return vec3(h, hx / (2.0 * cell), hz / (2.0 * cell)) * uRippleAmp * edge.x * edge.y;
}
`,jy=`
const float SH_C = 1.45;
const float SH_RHO = 1.55;
const float SH_EARW = 0.74;
const float SH_EARV = 0.5;
const float SH_EARSLOPE = 0.62;
const float SH_B = 1.3;
const float SH_RIBS = 17.0;
float smaxk(float a, float b, float k) {
  float h = max(k - abs(a - b), 0.0) / k;
  return max(a, b) + h * h * k * 0.25;
}
float ribProfile(float th) {
  float u = (th + SH_B) / (2.0 * SH_B);
  if (u <= 0.0 || u >= 1.0) return 0.0;
  float f = 0.5 - 0.5 * cos(u * SH_RIBS * 6.2831853);
  return pow(f, 0.55);
}
float valveR(float th) {
  float s = sin(th), c = cos(th);
  float body = SH_C * c + sqrt(max(0.0, SH_RHO * SH_RHO - SH_C * SH_C * s * s));
  float as = abs(s);
  float ear = min(SH_EARW / max(as + SH_EARSLOPE * c, 1e-4), c > 1e-4 ? SH_EARV / c : 1e9);
  float r = smaxk(body, ear, 0.05);
  float inBody = 1.0 - smoothstep(SH_B * 0.92, SH_B * 1.02, abs(th));
  return r * (1.0 + 0.016 * (ribProfile(th) - 0.5) * inBody);
}
// signed: >0 inside the outline of a valve, for an in-plane point (x, v) with the umbo at the origin
float valveInside(vec2 xv) {
  if (xv.y < -0.01) return -1.0;
  float th = atan(xv.x, max(xv.y, 1e-4));
  return valveR(clamp(th, -1.5707963, 1.5707963)) - length(xv);
}
// Fraction of sunlight that passes the shell + orb on its way to a point X at the water surface, travelling
// along L (toward the sun). Valves are treated as their outline in a plane — fine for soft floor shadows.
float shellShadowAt(vec3 X, vec3 L, float soft) {
  float lit = 1.0;
  // lower valve: commissure plane y = hinge.y
  float t = (uHingeW.y - X.y) / max(L.y, 1e-3);
  vec3 Y = X + L * t;
  float ins = valveInside(vec2(Y.x, Y.z - uHingeW.z));
  lit *= 1.0 - smoothstep(-soft, soft, ins);
  // upper valve: plane through the hinge, rotated open by uValveAng
  vec3 vAx = vec3(0.0, sin(uValveAng), cos(uValveAng));
  vec3 nAx = vec3(0.0, cos(uValveAng), -sin(uValveAng));
  float dn = dot(L, nAx);
  if (abs(dn) > 1e-3) {
    float tu = dot(uHingeW - X, nAx) / dn;
    if (tu > 0.0) {
      vec3 Yu = X + L * tu;
      float insU = valveInside(vec2(Yu.x, dot(Yu - uHingeW, vAx)));
      lit *= 1.0 - 0.92 * smoothstep(-soft, soft, insU);
    }
  }
  return lit;
}
`,wm=`
float orbShade(vec3 wp) {
  if (uOrb.w <= 0.0) return 1.0;
  vec3 oc = uOrb.xyz - wp;
  float tc = dot(oc, uSunW);
  if (tc <= 0.0) return 1.0;
  float R = uOrb.w;
  float d = length(oc - uSunW * tc);
  float soft = R * 0.12 + tc * 0.035;
  float disk = 1.0 - smoothstep(R - soft, R + soft, d);
  float rim = smoothstep(R * 0.5, R * 0.92, d) * disk;
  return 1.0 - disk * 0.32 - rim * 0.42;
}
vec3 orbCaustic(vec3 wp) {
  if (uOrb.w <= 0.0) return vec3(0.0);
  vec3 oc = uOrb.xyz - wp;
  float tc = dot(oc, uSunW);
  if (tc <= 0.0) return vec3(0.0);
  float R = uOrb.w;
  float d = length(oc - uSunW * tc);
  float f = 1.55 * R;                                  // ball-lens focal distance from the centre (n ≈ 1.5)
  float w = R * abs(tc - f) / f * 0.75 + R * 0.07;     // spot radius grows away from focus
  float k = min((R * 0.42 / w) * (R * 0.42 / w), 14.0);
  return uLiquidTint * k * exp(-d * d / (w * w)) * 0.55;
}
`,Us=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,Fe={zenithDay:"#173581",skyDay:"#497acd",horizonDay:"#7cdaf9",zenithDusk:"#242850",skyDusk:"#5350c5",horizonDusk:"#ff9c87",sunGlowDay:"#88ceff",sunGlowDusk:"#ffc18a",sun:"#fff3e1",scatterShallow:"#07478e",scatterDeep:"#020a1c",sand:"#405f88",ivory:"#aecff9",band:"#8290db",blush:"#817bff",nacre:"#c1e4ff",nacreEdge:"#74c1ff",translucent:"#a1e6ff",gold:"#c6e1ff",liquidTint:"#f4c785",card:"#041329",fishBelly:"#dfe6ee",fishBack:"#1d3a6b",sunLight:"#fff1de",fillLight:"#cfdcff"},S3=[.87,.26,.137],M3=[.08,.36,1.15],E3=35,Rm=o=>o<0?0:o>1?1:o,ay=(o,e,i)=>o<e?e:o>i?i:o,dp=(o,e,i)=>Rm((o-e)/(i-e)),b3=(o,e,i)=>o+(e-o)*i,Xu=o=>o*o*(3-2*o),pp=(o,e,i,s)=>b3(o,e,1-Math.exp(-i*s)),oi=(o,e,i)=>Xu(Rm((i-o)/(e-o))),Tn=Math.PI/180;function Qu(o){let e=o>>>0;return()=>{e=e+1831565813>>>0;let i=e;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296}}const Le=o=>new _e(o);class Kn{constructor(e){H(this,"xs");H(this,"ys");H(this,"ms");const i=[...e].sort((h,d)=>h[0]-d[0]);this.xs=i.map(h=>h[0]),this.ys=i.map(h=>h[1]);const s=i.length,l=[];for(let h=0;h<s-1;h++)l.push((this.ys[h+1]-this.ys[h])/Math.max(1e-9,this.xs[h+1]-this.xs[h]));const u=new Array(s).fill(0);for(let h=1;h<s-1;h++)u[h]=l[h-1]*l[h]<=0?0:(l[h-1]+l[h])/2;for(let h=0;h<s-1;h++){if(l[h]===0){u[h]=0,u[h+1]=0;continue}const d=u[h]/l[h],p=u[h+1]/l[h],m=d*d+p*p;if(m>9){const _=3/Math.sqrt(m);u[h]=_*d*l[h],u[h+1]=_*p*l[h]}}this.ms=u}at(e){const{xs:i,ys:s,ms:l}=this,u=i.length;if(e<=i[0])return s[0];if(e>=i[u-1])return s[u-1];let h=0;for(;h<u-2&&e>i[h+1];)h++;const d=i[h+1]-i[h],p=(e-i[h])/d,m=p*p,_=m*p;return(2*_-3*m+1)*s[h]+(_-2*m+p)*d*l[h]+(-2*_+3*m)*s[h+1]+(_-m)*d*l[h+1]}}const te={uScan:{value:0},uTime:{value:0},uCamW:{value:new Q},uPortT:{value:1.6},uFogMode:{value:0},uSigma:{value:new Q(...S3)},uScatterShallow:{value:Le(Fe.scatterShallow)},uScatterDeep:{value:Le(Fe.scatterDeep)},uSunW:{value:new Q(0,1,0)},uLightW:{value:new Q(0,1,0)},uSunCol:{value:Le(Fe.sun).multiplyScalar(3)},uZenith:{value:Le(Fe.zenithDay)},uSky:{value:Le(Fe.skyDay)},uHorizon:{value:Le(Fe.horizonDay)},uSunGlow:{value:Le(Fe.sunGlowDay)},uWaveAmp:{value:.35},uRipple:{value:null},uRippleRegion:{value:new Oe(-9,-9,18,1/512)},uRippleAmp:{value:1},uOrb:{value:new Oe(0,0,0,.5)},uLiquidTint:{value:Le(Fe.liquidTint)},uHingeW:{value:new Q},uValveAng:{value:0},uUnderLight:{value:1},uCaustic:{value:null},uCausticRegion:{value:new Oe(-9,-9,18,0)},uClarity:{value:1},uProduct:{value:0}},sy=768,T3=`
${ui}
uniform vec4 uRegion;
uniform float uFocus;
uniform float uRippleFocus;
uniform float uDisp;
varying vec2 vUv;

void waves(vec2 p, out vec2 g, out vec3 H) {
  g = vec2(0.0);
  H = vec3(0.0);
  for (int i = 0; i < 9; i++) {
    float fi = float(i);
    float ang = fi * 2.39996 + 0.4;
    vec2 d = vec2(cos(ang), sin(ang));
    float lambda = mix(1.3, 3.2, fract(fi * 0.618 + 0.13));
    float k = 6.2831853 / lambda;
    float a = 0.0155 * lambda;
    float w = sqrt(9.8 * k) * 0.32;
    float ph = dot(d, p) * k - w * uTime + fi * 1.7;
    float c = cos(ph), s = sin(ph);
    g += a * k * c * d;
    H -= a * k * k * s * vec3(d.x * d.x, d.y * d.y, d.x * d.y);
  }
}

float rh(vec2 uv) { return texture2D(uRipple, uv).r; }
void rippleD(vec2 xz, out vec2 g, out vec3 H) {
  vec2 uv = (xz - uRippleRegion.xy) / uRippleRegion.z;
  float e = uRippleRegion.w * 1.5;
  float cell = uRippleRegion.z * e;
  float c0 = rh(uv);
  float xp = rh(uv + vec2(e, 0.0)), xm = rh(uv - vec2(e, 0.0));
  float zp = rh(uv + vec2(0.0, e)), zm = rh(uv - vec2(0.0, e));
  float pp = rh(uv + vec2(e, e)), pm = rh(uv + vec2(e, -e)), mp = rh(uv + vec2(-e, e)), mm = rh(uv - vec2(e, e));
  vec2 b = smoothstep(vec2(0.0), vec2(0.1), uv) * smoothstep(vec2(0.0), vec2(0.1), 1.0 - uv);
  float k = uRippleAmp * b.x * b.y;
  g = vec2(xp - xm, zp - zm) / (2.0 * cell) * k;
  H = vec3(xp - 2.0 * c0 + xm, zp - 2.0 * c0 + zm, (pp - pm - mp + mm) * 0.25) / (cell * cell) * k;
}

void main() {
  vec2 q = uRegion.xy + vUv * uRegion.z;
  vec2 g, gr;
  vec3 H, Hr;
  waves(q, g, H);
  rippleD(q, gr, Hr);
  vec2 p = q - (g * uFocus + gr * uRippleFocus);
  waves(p, g, H);
  rippleD(p, gr, Hr);
  vec3 Ht = H * uFocus + Hr * uRippleFocus;
  vec3 I;
  for (int c = 0; c < 3; c++) {
    vec3 h = Ht * (1.0 + uDisp * (float(c) - 1.0));
    float det = (1.0 + h.x) * (1.0 + h.y) - h.z * h.z;
    I[c] = 1.0 / max(abs(det), 0.16);
  }
  gl_FragColor = vec4(min(I, vec3(6.0)) * 0.78, 1.0);
}
`;class A3{constructor(e,i,s){H(this,"rt");H(this,"region");H(this,"mat");H(this,"scene",new hr);H(this,"cam",new mr(-1,1,1,-1,0,1));this.region=new Oe(e,i,s,0),this.rt=new li(sy,sy,{type:Ki,format:bi,depthBuffer:!1,generateMipmaps:!0,minFilter:ha,magFilter:$n}),this.mat=new an({uniforms:{...te,uRegion:{value:this.region},uFocus:{value:.85},uRippleFocus:{value:1.6},uDisp:{value:.07}},vertexShader:Us,fragmentShader:T3,depthTest:!1,depthWrite:!1});const l=new Je(new Qi(2,2),this.mat);l.frustumCulled=!1,this.scene.add(l)}get texture(){return this.rt.texture}render(e){const i=e.getRenderTarget();e.setRenderTarget(this.rt),e.render(this.scene,this.cam),e.setRenderTarget(i)}dispose(){this.rt.dispose(),this.mat.dispose()}}const af=1,w3=`
varying vec3 vWorld;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWorld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,R3=`
uniform sampler2D uMirTop;
uniform sampler2D uMirBot;
uniform mat4 uMirTopMat;
uniform mat4 uMirBotMat;
uniform float uMirTopOn;
uniform float uMirBotOn;
uniform vec4 uHullE;      // waterline ellipse of the floating hull: cx, cz, rx, rz
varying vec3 vWorld;
${ui}
${Ya}
${nf}
${ja}
${Am}
${Yy}

vec3 surfaceNormal(vec2 xz, float dist) {
  vec3 s = swell(xz);
  vec3 r = ripple(xz);
  float fd = 1.0 - smoothstep(5.0, 45.0, dist);
  vec3 n1 = gnoise2d(xz * 3.1 + vec2(uTime * 0.21, -uTime * 0.17));
  vec3 n2 = gnoise2d(xz * 6.9 + vec2(-uTime * 0.33, uTime * 0.29));
  vec2 g = s.yz + r.yz + (n1.yz * 3.1 * 0.0042 + n2.yz * 6.9 * 0.0017) * fd * (0.35 + uWaveAmp);
  return normalize(vec3(-g.x, 1.0, -g.y));
}

void main() {
  vec3 wp = vWorld;
  vec3 toC = uCamW - wp;
  float dist = length(toC);
  if (dist < uPortT) discard;          // inside the dome port
  vec3 V = toC / dist;
  vec3 dir = -V;
  vec3 N = surfaceNormal(wp.xz, dist);
  vec2 hq = (wp.xz - uHullE.xy) / uHullE.zw;
  float he = (length(hq) - 1.0) * min(uHullE.z, uHullE.w);

  if (dir.y < 0.0) {
    // ---- from above: reflection layer over the (separately fogged) water body
    float cosT = clamp(dot(N, V), 0.0, 1.0);
    float F = 0.028 + 0.972 * pow(1.0 - cosT, 5.0);
    vec3 R = reflect(dir, N);
    R.y = abs(R.y);
    vec3 refl = skyColor(R);
    if (uMirTopOn > 0.5) {
      vec4 mc = uMirTopMat * vec4(wp.x + N.x * 0.4, 0.0, wp.z + N.z * 0.4, 1.0);
      vec4 m = texture2D(uMirTop, mc.xy / mc.w);
      refl = mix(refl, m.rgb, m.a);
    }
    float sd = max(dot(R, uSunW), 0.0);
    vec3 spec = uSunCol * (pow(sd, 1100.0) * 42.0 + pow(sd, 120.0) * 0.7);
    vec3 c = refl * F + spec;
    float a = F;
    // where the hull sits in the water: a soft contact shade on the water, then a bright meniscus line
    float contact = exp(-max(he, 0.0) * 4.5) * smoothstep(-0.06, 0.02, he);
    a = max(a, contact * 0.42);
    float men = exp(-max(he, 0.0) * 34.0) * smoothstep(-0.04, 0.0, he);
    c += (uSunCol * 0.05 + refl * 0.3) * men;
    a = max(a, men * 0.35);
    // far field melts into the horizon haze
    float far = smoothstep(140.0, 900.0, dist);
    c = mix(c, skyColor(normalize(vec3(dir.x, 0.01, dir.z))) * 0.97, far);
    a = mix(a, 1.0, far);
    gl_FragColor = vec4(c, a);
  } else {
    // ---- from below: Snell's window inside, total internal reflection outside
    vec3 Nd = -N;
    vec3 T = refract(dir, Nd, 1.333);
    vec3 R = reflect(dir, Nd);
    vec3 under = inScatter(wp, R) * 1.1 + uScatterShallow * 0.18 * uUnderLight;
    // the underside catches the sunlight it lets through: a slow caustic shimmer across the ceiling of the sea
    vec2 cuv = (wp.xz - uCausticRegion.xy) / uCausticRegion.z;
    vec2 ce = smoothstep(vec2(0.0), vec2(0.1), cuv) * smoothstep(vec2(0.0), vec2(0.1), 1.0 - cuv);
    float cs = mix(0.75 + 0.5 * vnoise(wp.xz * 1.3 + uTime * 0.12), textureLod(uCaustic, clamp(cuv, 0.0, 1.0), 1.0).r, ce.x * ce.y);
    under += uSunCol * uScatterShallow * 0.2 * cs * cs * uUnderLight;
    if (uMirBotOn > 0.5) {
      vec4 mc = uMirBotMat * vec4(wp.x + N.x * 0.4, 0.0, wp.z + N.z * 0.4, 1.0);
      vec4 m = texture2D(uMirBot, mc.xy / mc.w);
      under = mix(under, m.rgb, m.a);
    }
    vec3 c;
    if (dot(T, T) < 1e-6) {
      c = under;
    } else {
      float cosT = clamp(T.y, 0.0, 1.0);
      float F = 0.02 + 0.98 * pow(1.0 - cosT, 5.0);
      vec3 sky = skyColor(T) + uSunCol * pow(max(dot(T, uSunW), 0.0), 500.0) * 16.0;
      c = mix(sky, under, F);
      c += uSunCol * 0.05 * pow(1.0 - cosT, 8.0);   // bright rim of Snell's window
    }
    c = waterVolume(c, wp);
    gl_FragColor = vec4(c, 1.0);
  }
}
`;class ry{constructor(){H(this,"rt");H(this,"cam",new Ei);H(this,"matrix",new Se);H(this,"bias",new Se().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1));H(this,"v",new Q);H(this,"f",new Q);H(this,"up",new Q);this.rt=new li(2,2,{type:Ki,depthBuffer:!0}),this.rt.texture.generateMipmaps=!1}aim(e){e.getWorldPosition(this.v),e.getWorldDirection(this.f),this.up.set(0,1,0).applyQuaternion(e.quaternion),this.v.y=-this.v.y,this.f.y=-this.f.y,this.up.y=-this.up.y,this.cam.position.copy(this.v),this.cam.up.copy(this.up),this.cam.lookAt(this.v.clone().add(this.f)),this.cam.fov=Math.min(150,e.fov*1.18),this.cam.aspect=e.aspect,this.cam.near=e.near,this.cam.far=e.far,this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld(),this.matrix.copy(this.bias).multiply(this.cam.projectionMatrix).multiply(this.cam.matrixWorldInverse)}}class C3{constructor(){H(this,"mesh");H(this,"uniforms");H(this,"top",new ry);H(this,"bottom",new ry);H(this,"clipTop",[new Ia(new Q(0,1,0),0)]);H(this,"clipBottom",[new Ia(new Q(0,-1,0),0)]);this.uniforms={...te,uMirTop:{value:this.top.rt.texture},uMirBot:{value:this.bottom.rt.texture},uMirTopMat:{value:this.top.matrix},uMirBotMat:{value:this.bottom.matrix},uMirTopOn:{value:0},uMirBotOn:{value:0},uHullE:{value:new Oe(0,0,1.13,1.15)}};const e=new an({uniforms:this.uniforms,vertexShader:w3,fragmentShader:R3,transparent:!0,depthWrite:!1,side:Yi,blending:dm,blendSrc:qu,blendDst:To,blendSrcAlpha:qu,blendDstAlpha:To}),i=new Qi(3e3,3e3,1,1);i.rotateX(-Math.PI/2),this.mesh=new Je(i,e),this.mesh.layers.set(af),this.mesh.frustumCulled=!1,this.mesh.renderOrder=10}setSize(e,i){const s=Math.max(2,Math.round(e*.5)),l=Math.max(2,Math.round(i*.5));this.top.rt.setSize(s,l),this.bottom.rt.setSize(s,l)}renderMirrors(e,i,s,l,u,h){const d=e.getRenderTarget(),p=e.clippingPlanes,m=e.getClearColor(new _e),_=e.getClearAlpha(),v=te.uCamW.value.clone();e.setClearColor(0,0);const y=(S,E,T)=>{S.aim(s),S.cam.layers.mask=h,te.uFogMode.value=T,te.uCamW.value.copy(S.cam.position),e.clippingPlanes=E,e.setRenderTarget(S.rt),e.clear(!0,!0,!1),e.render(i,S.cam)};l&&y(this.top,this.clipTop,1),u&&y(this.bottom,this.clipBottom,2),this.uniforms.uMirTopOn.value=l?1:0,this.uniforms.uMirBotOn.value=u?1:0,te.uFogMode.value=0,te.uCamW.value.copy(v),e.clippingPlanes=p,e.setRenderTarget(d),e.setClearColor(m,_)}}const D3=`
varying vec3 vWorld;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWorld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,U3=`
uniform float uDepth;
uniform float uCausticGain;
uniform vec3 uSand;
varying vec3 vWorld;
${ui}
${Ya}
${ja}
${Am}
${Yy}
${jy}
${wm}

vec3 surfN(vec2 xz) {
  vec3 s = swell(xz);
  vec3 r = ripple(xz);
  vec2 g = s.yz + r.yz;
  return normalize(vec3(-g.x, 1.0, -g.y));
}

void main() {
  vec3 P = vWorld;
  vec3 d = P - uCamW;
  float dist = length(d);
  vec3 dir = d / dist;
  vec3 S = uCamW + dir * min(uPortT, dist);
  vec3 Pf = P;
  vec3 start = S;
  float L;
  if (S.y > 0.0) {
    // the view ray enters the water at X, bends, and lands on the floor at Pf
    float tx = S.y / max(-dir.y, 1e-4);
    vec3 X = S + dir * tx;
    vec3 T = refract(dir, surfN(X.xz), 1.0 / 1.333);
    if (dot(T, T) < 1e-6 || T.y > -1e-3) T = dir;
    Pf = X + T * ((-uDepth - X.y) / T.y);
    L = distance(X, Pf);
    start = X;
    dir = T;
  } else {
    L = underLen(S, P);
  }

  // sunlight on the floor: focused by the surface (caustics), blocked by the shell and the orb before it enters
  vec3 Lw = uLightW;
  float down = uDepth / max(Lw.y, 0.05);
  vec3 caus;
  {
    vec2 cq = Pf.xz + Lw.xz * down;
    vec2 cuv = (cq - uCausticRegion.xy) / uCausticRegion.z;
    vec2 ce = smoothstep(vec2(0.0), vec2(0.1), cuv) * smoothstep(vec2(0.0), vec2(0.1), 1.0 - cuv);
    vec3 fb = vec3(0.85 + 0.3 * vnoise(cq * 0.9 + uTime * 0.06));
    caus = mix(fb, texture2D(uCaustic, clamp(cuv, 0.0, 1.0)).rgb, ce.x * ce.y);
  }
  vec3 Xs = vec3(Pf.x + Lw.x * down, 0.0, Pf.z + Lw.z * down);
  float sh = shellShadowAt(Xs, uSunW, 0.2 + 0.06 * uDepth) * mix(1.0, orbShade(Xs), 0.8);
  vec3 sun = uSunCol * exp(-uSigma * down) * max(Lw.y, 0.0);

  // pale sand: long soft ripple marks, slow patchiness
  float n = vnoise(Pf.xz * 0.45) * 0.6 + vnoise(Pf.xz * 1.7) * 0.4;
  float rip = 0.5 + 0.5 * sin(Pf.x * 2.3 + Pf.z * 1.05 + n * 5.0);
  float fine = vnoise(Pf.xz * 11.0);
  vec3 alb = uSand * (0.72 + 0.28 * n) * (0.9 + 0.1 * rip) * (0.95 + 0.1 * fine);
  vec3 amb = uScatterShallow * 0.5 * exp(-uSigma * uDepth * 0.5) * uUnderLight;
  vec3 direct = sun * (mix(vec3(0.3), caus, 0.92) * sh + (1.0 - sh) * 0.2) * uCausticGain;
  vec3 c = alb * (direct + amb);

  vec3 Tr = exp(-uSigma * L * uClarity);
  c = c * Tr + inScatter(start, dir) * (1.0 - Tr);
  gl_FragColor = vec4(c, 1.0);
}
`;class L3{constructor(){H(this,"mesh");H(this,"uniforms");this.uniforms={...te,uDepth:{value:3.2},uCausticGain:{value:1},uSand:{value:Le(Fe.sand)}};const e=new Qi(2400,2400,1,1);e.rotateX(-Math.PI/2),this.mesh=new Je(e,new an({uniforms:this.uniforms,vertexShader:D3,fragmentShader:U3})),this.mesh.layers.set(af),this.mesh.frustumCulled=!1}setDepth(e){this.uniforms.uDepth.value=e,this.mesh.position.y=-e}}const vn={c:1.45,rho:1.55,earW:.74,earV:.5,earSlope:.62,B:1.3,ribs:17,ribAmp:.088,hingeZ:-1.45,ys:.3},N3=.56,Zy=.64,Ky=(o,e,i)=>{const s=Math.max(i-Math.abs(o-e),0)/i;return Math.max(o,e)+s*s*i*.25};function Qy(o){const e=(o+vn.B)/(2*vn.B);if(e<=0||e>=1)return 0;const i=.5-.5*Math.cos(e*vn.ribs*Math.PI*2);return Math.pow(i,.55)}function O3(o){const{c:e,rho:i,earW:s,earV:l,earSlope:u,B:h}=vn,d=Math.sin(o),p=Math.cos(o),m=e*p+Math.sqrt(Math.max(0,i*i-e*e*d*d)),_=Math.abs(d),v=Math.min(s/Math.max(_+u*p,1e-4),p>1e-4?l/p:1e9),y=Ky(m,v,.05),S=1-oi(h*.92,h*1.02,Math.abs(o));return y*(1+.016*(Qy(o)-.5)*S)}function z3(o,e,i){const s=o/vn.rho,l=(e-vn.c)/(vn.rho*1.02),u=s*s+l*l;return u<1?i*(1-u):0}const P3=o=>.035*(1-oi(0,vn.earV*1.2,o));function I3(o,e){const i=Math.abs(o);if(i>=vn.B)return 0;const s=oi(.04,.8,e)*(.4+.6*e),l=1-.45*oi(.75,1,i/vn.B);return vn.ribAmp*s*l*(Qy(o)-.5)*2}const B3=o=>.075+(.03-.075)*Math.pow(o,.8);function F3(o,e,i){const s=O3(o),l=e*s,u=l*Math.sin(o),h=l*Math.cos(o),d=Ky(z3(u,h,i.H),P3(h),.04),p=I3(o,e)*i.ribSign;return{x:u,v:h,yo:d+p,yi:d+.85*p-B3(e)}}function oy(o){const e=o.NT??264,i=o.NR??74,s=o.K??6,l=i+1+(s-1)+i+1,u=e+1,h=[],d=[],p=[],m=x=>1-Math.pow(1-x/i,1.35),_=new Float32Array(l*u*6),v=(x,N,L,C,q,P,z)=>{const F=(x*u+N)*6;_[F]=L,_[F+1]=C*o.outward,_[F+2]=q,_[F+3]=N/e,_[F+4]=P,_[F+5]=z};for(let x=0;x<=e;x++){const N=-Math.PI/2+Math.PI*x/e,L=[];for(let R=0;R<=i;R++)L.push(F3(N,m(R),o));const C=Math.sin(N),q=Math.cos(N);for(let R=0;R<=i;R++)v(R,x,L[R].x,L[R].yo,L[R].v,m(R),0);const P=L[i],z=(P.yo+P.yi)/2,F=(P.yo-P.yi)/2;for(let R=1;R<s;R++){const A=Math.PI*R/s,I=Math.sin(A)*F*1.05;v(i+R,x,P.x+C*I,z+Math.cos(A)*F,P.v+q*I,1,R/s)}for(let R=i;R>=0;R--)v(i+s+(i-R),x,L[R].x,L[R].yi,L[R].v,m(R),1)}const y=(x,N)=>_.subarray((x*u+N)*6,(x*u+N)*6+6);for(let x=0;x<l;x++)for(let N=0;N<=e;N++){const L=y(x,N);h.push(L[0],L[1],L[2]),d.push(L[3],L[4]),p.push(L[5])}const S=[],E=(x,N)=>x*u+N;for(let x=0;x<l-1;x++)for(let N=0;N<e;N++){const L=E(x,N),C=E(x,N+1),q=E(x+1,N),P=E(x+1,N+1);o.outward>0?S.push(L,q,C,C,q,P):S.push(L,C,q,C,P,q)}const T=x=>{const N=h.length/3,L=[];for(let F=0;F<l;F++){const R=y(F,x);h.push(R[0],R[1],R[2]),d.push(R[3],R[4]),p.push(.5),L.push(N+F)}const C=F=>new Q(h[F*3],h[F*3+1],h[F*3+2]),q=(F,R,A)=>{const I=new Q().subVectors(C(R),C(F)).cross(new Q().subVectors(C(A),C(F)));I.lengthSq()<1e-16||(I.z>0?S.push(F,A,R):S.push(F,R,A))};for(let F=0;F<i;F++){const R=L[F],A=L[F+1],I=L[l-1-F],rt=L[l-2-F];q(R,A,I),q(A,rt,I)}const P=C(L[i]).add(C(L[i+s])).multiplyScalar(.5),z=h.length/3;h.push(P.x,P.y,P.z),d.push(x/e,1),p.push(.5);for(let F=i;F<i+s;F++)q(z,L[F],L[F+1])};T(0),T(e);const M=new ci;return M.setAttribute("position",new Nn(h,3)),M.setAttribute("uv",new Nn(d,2)),M.setAttribute("aInner",new Nn(p,1)),M.setIndex(S),M.computeVertexNormals(),M.computeBoundingSphere(),M}const H3=`
varying vec3 vWorldPos;
`;function Jy(o){const e=me.lights_fragment_begin.replace(/(vDirectionalShadowCoord\[ i \] \) : 1\.0;\s*#endif)/,`$1
		#if ( UNROLLED_LOOP_INDEX == 0 )
		directLight.color *= orbShade( vWorldPos );
		#endif`);return e===me.lights_fragment_begin&&console.warn("[etale] orb shadow patch did not apply"),o.replace("#include <lights_fragment_begin>",e)}function V3(){const o=new sm({color:16777215,roughness:.45,metalness:.33,clearcoat:1,clearcoatRoughness:.2,iridescence:1,iridescenceIOR:1.38,iridescenceThicknessRange:[260,700],sheen:.22,sheenRoughness:.6,sheenColor:Le("#fff4ea"),envMapIntensity:.55,side:Wa}),e={uIvory:{value:Le(Fe.ivory)},uBand:{value:Le(Fe.band)},uBlush:{value:Le(Fe.blush)},uNacre:{value:Le(Fe.nacre)},uNacreEdge:{value:Le(Fe.nacreEdge)},uTransCol:{value:Le(Fe.translucent)},uDetailAmp:{value:.0021}};return o.onBeforeCompile=i=>{Object.assign(i.uniforms,te,e),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
        attribute vec2 aShellUv;
        attribute float aInner;
        varying vec2 vSUv;
        varying float vInner;
        ${H3}`).replace("#include <project_vertex>",`#include <project_vertex>
        vSUv = aShellUv;
        vInner = aInner;
        vWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`);let s=i.fragmentShader;s=s.replace("#include <common>",`#include <common>
      varying vec2 vSUv;
      varying float vInner;
      varying vec3 vWorldPos;
      uniform float uScan;
      uniform vec3 uIvory; uniform vec3 uBand; uniform vec3 uBlush;
      uniform vec3 uNacre; uniform vec3 uNacreEdge; uniform vec3 uTransCol; uniform float uDetailAmp;
      ${ui}
      ${Ya}
      ${ja}
      ${jy}
      ${wm}
      vec3 shellAlbedo(vec2 suv, float inner) {
        float s = suv.y;
        float th = (suv.x - 0.5) * 3.14159265;
        float rib = ribProfile(th);
        float n1 = vnoise(vec2(th * 6.0, s * 9.0));
        float n2 = vnoise(vec2(th * 26.0, s * 44.0));
        float band = smoothstep(0.55, 0.97, 0.5 + 0.5 * sin((s * 13.0 + n1 * 1.6) * 3.14159));
        vec3 o = uIvory;
        o = mix(o, uBand, band * 0.42 * smoothstep(0.08, 0.5, s));
        float fleck = smoothstep(0.6, 0.92, n2) * rib * smoothstep(0.2, 0.7, s);
        o = mix(o, uBand * 0.9, fleck * 0.32);
        o = mix(o, uBlush, pow(1.0 - s, 3.0) * 0.6);
        // cavity darkening in the rib troughs (dust + occlusion), strongest toward the margin
        o *= mix(1.0, 0.18 + 0.82 * rib, smoothstep(0.1, 0.6, s));
        o *= 0.96 + 0.08 * n2;
        vec3 n = mix(uNacre, uNacreEdge, smoothstep(0.8, 0.99, s));
        n *= 0.965 + 0.05 * vnoise(vec2(th * 4.0, s * 7.0));
        return mix(o, n, inner);
      }
      float shellDetail(vec2 suv, float inner) {
        float s = suv.y;
        float th = (suv.x - 0.5) * 3.14159265;
        float u = (th + SH_B) / (2.0 * SH_B);
        float rl = 0.5 + 0.5 * cos(u * SH_RIBS * 3.0 * 6.2831853);
        float gl = s * 150.0 + vnoise(vec2(th * 8.0, s * 6.0)) * 6.0;
        float aa = 1.0 - smoothstep(0.6, 2.2, fwidth(gl));
        float ridge = pow(abs(sin(gl)), 6.0) * aa;
        float h = (rl * 0.35 * (1.0 - smoothstep(0.8, 2.5, fwidth(u * SH_RIBS * 3.0 * 6.2831853))) + ridge * 0.65) * smoothstep(0.05, 0.4, s);
        float hin = ridge * 0.14 * smoothstep(0.72, 1.0, s);
        return mix(h, hin, inner);
      }
      vec3 perturbN(vec3 p, vec3 n, float h, float faceDir) {
        vec3 dpx = dFdx(p), dpy = dFdy(p);
        float dhx = dFdx(h), dhy = dFdy(h);
        vec3 r1 = cross(dpy, n), r2 = cross(n, dpx);
        float det = dot(dpx, r1) * faceDir;
        vec3 g = sign(det) * (dhx * r1 + dhy * r2);
        return normalize(abs(det) * n - g);
      }`),s=s.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb = shellAlbedo(vSUv, vInner);
      // wet band at the waterline, and the water's tint on the part that floats below it
      float wet = smoothstep(0.1, 0.0, vWorldPos.y) * step(-0.6, vWorldPos.y);
      diffuseColor.rgb *= mix(1.0, 0.8, wet);
      diffuseColor.rgb *= mix(vec3(1.0), vec3(0.6, 0.79, 0.93), smoothstep(0.0, -0.07, vWorldPos.y));`),s=s.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      roughnessFactor = mix(0.28, 0.15, vInner);
      roughnessFactor = mix(roughnessFactor, 0.22, smoothstep(0.08, 0.0, vWorldPos.y) * (1.0 - vInner));`),s=s.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      normal = perturbN(-vViewPosition, normal, shellDetail(vSUv, vInner) * uDetailAmp, faceDirection);`),s=s.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
      #ifdef USE_IRIDESCENCE
      material.iridescence = 0.97;
      material.iridescenceThickness = mix(260.0, 700.0, 0.7 * vnoise(vSUv * vec2(9.0, 14.0)) + 0.3 * vnoise(vSUv * vec2(31.0, 47.0)));
      #endif
      #ifdef USE_SHEEN
      material.sheenColor *= 1.0 - vInner;
      #endif
      #ifdef USE_CLEARCOAT
      material.clearcoat = mix(0.44, 1.0, vInner);
      material.clearcoatRoughness = mix(0.2, 0.07, vInner);
      #endif`),s=s.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      {
        vec3 Vw = normalize(cameraPosition - vWorldPos);
        vec3 Nw = inverseTransformDirection(normal, viewMatrix);
        float thin = mix(0.3, 1.0, smoothstep(0.45, 1.0, vSUv.y));
        float back = pow(max(dot(Vw, -uSunW), 0.0), 3.0) * 0.75 + max(dot(-Nw, uSunW), 0.0) * 0.35;
        float below = smoothstep(0.05, -0.25, cameraPosition.y);
        totalEmissiveRadiance += uTransCol * uSunCol * back * thin * mix(0.1, 0.32, below) * orbShade(vWorldPos);
        totalEmissiveRadiance += orbCaustic(vWorldPos) * uSunCol * max(dot(Nw, uSunW), 0.0) * 0.3;
        // sunlight focused by the surface dances over whatever floats below the waterline
        float sub = smoothstep(0.0, -0.05, vWorldPos.y);
        if (sub > 0.0) totalEmissiveRadiance += diffuseColor.rgb * uSunCol * (causticAt(vWorldPos) - 0.7) * 0.22 * sub * max(dot(Nw, uLightW) * 0.5 + 0.5, 0.0);
      }`),s=Jy(s),s=s.replace("#include <opaque_fragment>",`// Separate the ridges with a cool grazing highlight and a luminous lip.
      float rim = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 2.4);
      float pearl = 0.5 + 0.5 * sin(5.5 * vSUv.y + 9.0 * vSUv.x + uTime * 0.36);
      vec3 glint = mix(vec3(0.17, 0.36, 1.0), vec3(0.04, 1.1, 1.45), pearl);
      outgoingLight *= mix(vec3(0.71,0.75,1.0), vec3(0.67,1.0,1.06), pearl);
      outgoingLight += glint * (rim * 1.2 + smoothstep(0.989, 1.0, vSUv.y) * 0.75);
      if (uScan > 0.0) {
        // A plane sweeps along the closed shell. Cut away the outer valve;
        // polar coordinates on the cup preserve its ribs under the glass.
        float sweep = mix(-2.0, 2.0, uScan) - vWorldPos.z;
        float edge = exp(-abs(sweep)*62.0);
        vec2 cell = vSUv * vec2(48.0, 32.0);
        vec2 line = abs(fract(cell+0.5)-0.5) / max(fwidth(cell), vec2(0.0001));
        float grid = 1.0 - smoothstep(0.0, 0.95, min(line.x, line.y));
        if (sweep > 0.0 && vInner < 0.5 && vSUv.y < 0.975) discard;
        vec3 xray = vec3(0.002, 0.022, 0.07) + glint * (grid * 0.38 + rim + 0.1 * vSUv.y);
        outgoingLight = mix(outgoingLight, xray, smoothstep(-0.02, 0.02, sweep));
        outgoingLight += vec3(0.2, 3.0, 4.5) * edge;
      }
      outgoingLight = waterVolume(outgoingLight, vWorldPos);
      #include <opaque_fragment>`),i.fragmentShader=s},o.customProgramCacheKey=()=>"etale-shell-v1",o}class G3{constructor(){H(this,"float",new Ds);H(this,"hinge",new Ds);H(this,"upperPivot",new Ds);H(this,"upper");H(this,"lower");H(this,"material");const e=oy({H:N3,outward:1,ribSign:1}),i=oy({H:Zy,outward:-1,ribSign:-1});for(const s of[e,i])s.setAttribute("aShellUv",s.getAttribute("uv"));this.material=V3(),this.upper=new Je(e,this.material),this.lower=new Je(i,this.material);for(const s of[this.upper,this.lower])s.castShadow=!0,s.receiveShadow=!0;this.float.position.set(0,vn.ys,0),this.hinge.position.set(0,0,vn.hingeZ),this.upperPivot.add(this.upper),this.hinge.add(this.lower,this.upperPivot),this.float.add(this.hinge)}update(e,i,s,l){this.upperPivot.rotation.x=-e;const u=s*(.4+l);this.float.position.y=vn.ys+Math.sin(i*.8)*.012*u,this.float.rotation.x=Math.sin(i*.63+.7)*.012*u,this.float.rotation.z=Math.sin(i*.51)*.016*u}}function om(o,e,i={}){return o.onBeforeCompile=s=>{Object.assign(s.uniforms,te),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWorldPos;
${ui}
${i.vertexHead??""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${i.vertexBody??""}`).replace("#include <project_vertex>",`#include <project_vertex>
        {
          vec4 wp4 = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
          wp4 = instanceMatrix * wp4;
          #endif
          vWorldPos = (modelMatrix * wp4).xyz;
        }`);let l=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWorldPos;
${ui}
${Ya}
${ja}
${wm}
${i.fragHead??""}`).replace("#include <color_fragment>",`#include <color_fragment>
${i.fragColor??""}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${i.fragEmissive??""}`).replace("#include <opaque_fragment>",i.product?`outgoingLight = mix(waterVolume(outgoingLight, vWorldPos), outgoingLight, uProduct);
#include <opaque_fragment>`:`outgoingLight = waterVolume(outgoingLight, vWorldPos);
#include <opaque_fragment>`);i.orbShadow&&(l=Jy(l)),s.fragmentShader=l},o.customProgramCacheKey=()=>`etale-${e}`,o}const Fa=.5,k3=.07,X3=.8,W3=.25,lm=3,cm=2;async function q3(o,e){const l=document.createElement("canvas");l.width=1024,l.height=512;const u=l.getContext("2d");try{await Promise.all([document.fonts.load('500 150px "Inter Variable"'),document.fonts.load('500 30px "IBM Plex Mono"')])}catch{}u.fillStyle="#000",u.fillRect(0,0,1024,512),u.fillStyle="#fff",u.textAlign="center",u.textBaseline="alphabetic";const h=u;h.letterSpacing="30px",u.font='500 150px "Inter Variable", sans-serif',u.fillText(o,1024/2+15,268),u.fillRect(1024/2-150,318,300,3),h.letterSpacing="9px",u.font='500 30px "IBM Plex Mono", ui-monospace, monospace',u.fillText(e,1024/2+4,380);const d=new v3(l);return d.colorSpace=Ba,d.anisotropy=8,d.generateMipmaps=!0,d.minFilter=ha,d}const Y3=`
varying vec3 vWorld;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWorld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,j3=`
uniform sampler2D uBg;
uniform sampler2D uBgDepth;
uniform vec2 uRes;
uniform mat4 uViewProj;
uniform mat4 uInvViewProj;
uniform mat4 uOrbMat;
uniform mat4 uOrbInv;
uniform float uR;
uniform vec3 uUp;
uniform float uFillH;
uniform vec3 uLiquidSigma;
uniform sampler2D uEngrave;
uniform float uEngraveOn;
uniform float uBgOn;
uniform int uSteps;
uniform int uBounces;
uniform float uGlow;
varying vec3 vWorld;
${ui}
${Ya}
${nf}
${ja}

const vec3 CC = vec3(0.0, ${k3.toFixed(3)}, 0.0);
const float RC = ${X3.toFixed(3)};

vec2 sph(vec3 ro, vec3 rd, vec3 c, float r) {
  vec3 oc = ro - c;
  float b = dot(oc, rd);
  float k = dot(oc, oc) - r * r;
  float h = b * b - k;
  if (h < 0.0) return vec2(-1.0);
  h = sqrt(h);
  return vec2(-b - h, -b + h);
}
float side(vec3 p) { return dot(p - CC, uUp) - uFillH; }

// what a ray leaving the orb at P (world) along D would see if it misses everything on screen.
// One return and one call of each helper: the D3D compiler inlines every call site.
vec3 envAt(vec3 P, vec3 D) {
  bool sub = P.y < 0.0;
  vec3 sd = sub ? normalize(vec3(D.x * 0.75, max(D.y, 0.02), D.z * 0.75)) : vec3(D.x, abs(D.y), D.z);
  vec3 sky = skyColor(sd);
  vec3 st = studio(D);
  vec3 res;
  if (sub) {
    float up = step(0.0, D.y);
    float win = up * smoothstep(0.6, 0.72, D.y);   // Snell's window
    res = mix(inScatter(P, D) * (1.0 + 0.6 * up), sky * 0.8, win) + st * 0.85;   // studio lights stay on underwater
  } else if (D.y < 0.0) {
    float fr = 0.02 + 0.98 * pow(1.0 - min(-D.y, 1.0), 5.0);
    res = mix(uScatterShallow * 0.35, sky, fr) + st * 0.15;
  } else {
    res = sky + st;
  }
  return res;
}

vec3 look(vec3 P, vec3 D) {
  float valid = uBgOn;
  vec3 q = P + D * 2.5;
  vec4 c = uViewProj * vec4(q, 1.0);
  vec2 uv = c.xy / max(c.w, 1e-3) * 0.5 + 0.5;
  if (c.w > 0.02 && uv.x > 0.0 && uv.y > 0.0 && uv.x < 1.0 && uv.y < 1.0) {
    float z = textureLod(uBgDepth, uv, 0.0).r;
    vec4 w = uInvViewProj * vec4(uv * 2.0 - 1.0, z * 2.0 - 1.0, 1.0);
    vec3 S = w.xyz / w.w;
    float L = clamp(distance(P, S), 0.15, 80.0);
    c = uViewProj * vec4(P + D * L, 1.0);
    uv = c.xy / max(c.w, 1e-3) * 0.5 + 0.5;
  }
  valid *= step(0.02, c.w);
  vec2 e = smoothstep(vec2(0.0), vec2(0.05), uv) * smoothstep(vec2(0.0), vec2(0.05), 1.0 - uv);
  vec3 bg = textureLod(uBg, clamp(uv, 0.001, 0.999), 0.0).rgb;
  return mix(envAt(P, D), bg, e.x * e.y * valid);
}

// glass → (cavity: liquid / air, with the meniscus) → glass → air. Orb-unit space, outer radius 1.
vec3 traceRay(vec3 p, vec3 d, float ior, out vec3 dOut, out vec3 trans) {
  trans = vec3(1.0);
  vec2 hc = sph(p, d, CC, RC);
  if (hc.x > 1e-4) {
    p += d * hc.x;
    vec3 n = normalize(p - CC);
    bool liq = side(p) < 0.0;
    vec3 dc = refract(d, n, ior / (liq ? 1.36 : 1.0));
    if (dot(dc, dc) < 1e-6) {
      d = reflect(d, n);
    } else {
      d = dc;
      for (int k = 0; k < uBounces; k++) {
        float tEx = sph(p, d, CC, RC).y;
        float dn = dot(d, uUp);
        float tPl = abs(dn) > 1e-5 ? -side(p) / dn : -1.0;
        if (tPl > 1e-4 && tPl < tEx) {
          if (liq) trans *= exp(-uLiquidSigma * tPl);
          p += d * tPl;
          vec3 nn = liq ? -uUp : uUp;
          vec3 d2 = refract(d, nn, liq ? 1.36 : 1.0 / 1.36);
          if (dot(d2, d2) < 1e-6) d = reflect(d, nn);
          else { d = d2; liq = !liq; }
          p += d * 1e-4;
          continue;
        }
        if (liq) trans *= exp(-uLiquidSigma * tEx);
        p += d * tEx;
        break;
      }
      vec3 nx = -normalize(p - CC);
      vec3 dg = refract(d, nx, (side(p) < 0.0 ? 1.36 : 1.0) / ior);
      d = dot(dg, dg) < 1e-6 ? reflect(d, nx) : dg;
    }
  }
  float tO = sph(p, d, vec3(0.0), 1.0).y;
  p += d * max(tO, 0.0);
  vec3 no = -p;
  vec3 da = refract(d, no, ior);
  if (dot(da, da) < 1e-6) {
    d = reflect(d, no);
    tO = sph(p, d, vec3(0.0), 1.0).y;
    p += d * max(tO, 0.0);
    no = -p;
    da = refract(d, no, ior);
    if (dot(da, da) < 1e-6) da = reflect(d, no);
  }
  dOut = da;
  return p;
}

void main() {
  vec3 rdW = normalize(vWorld - cameraPosition);
  vec3 ro = (uOrbInv * vec4(cameraPosition, 1.0)).xyz / uR;
  vec3 rd = normalize(mat3(uOrbInv) * rdW);
  // analytic silhouette: distance of the ray from the centre, in pixels, gives the edge coverage
  float tc = -dot(ro, rd);
  float miss = length(ro + rd * tc);
  float cover = clamp((1.0 - miss) / max(fwidth(miss), 1e-5) + 0.5, 0.0, 1.0);
  if (cover <= 0.0) discard;
  vec2 h = sph(ro, rd, vec3(0.0), 0.9995);
  vec3 p0 = h.x > 0.0 ? ro + rd * h.x : normalize(ro + rd * tc) * 0.9995;
  vec3 n0 = normalize(p0);
  vec3 P0W = (uOrbMat * vec4(p0 * uR, 1.0)).xyz;
  vec3 nW = normalize(mat3(uOrbMat) * n0);
  float cosi = clamp(dot(-rd, n0), 0.0, 1.0);

  // passes 0–2: refraction per channel (dispersion); pass 3: the reflection. One loop, so traceRay() and
  // look() each have a single call site (uSteps is a uniform: the D3D compiler can't unroll it).
  vec3 rW = reflect(rdW, nW);
  vec3 refr = vec3(0.0);
  vec3 refl = vec3(0.0);
  for (int c = 0; c < uSteps; c++) {
    vec3 PW = P0W;
    vec3 DW = rW;
    vec3 trans = vec3(1.0);
    if (c < 3) {
      float ior = c == 0 ? 1.508 : (c == 1 ? 1.52 : 1.537);
      vec3 d1 = refract(rd, n0, 1.0 / ior);
      vec3 dOut;
      vec3 pe = traceRay(p0 + d1 * 1e-4, d1, ior, dOut, trans);
      PW = (uOrbMat * vec4(pe * uR, 1.0)).xyz;
      DW = normalize(mat3(uOrbMat) * dOut);
    }
    vec3 L = look(PW, DW) * trans;
    // light scattered inside the champagne: the juice reads as a lit body, not just a filter
    // light scattered in the champagne grows with the path through it: pale in the middle, deep amber at the edges
    L += uLiquidTint * uGlow * (1.0 - trans.b) * 1.35;
    if (c == 0) refr.r = L.r;
    else if (c == 1) refr.g = L.g;
    else if (c == 2) refr.b = L.b;
    else refl = L;
  }

  float F = 0.043 + 0.957 * pow(1.0 - cosi, 5.0);
  float sd = max(dot(rW, uSunW), 0.0);
  vec3 spec = uSunCol * (pow(sd, 1600.0) * 60.0 + pow(sd, 140.0) * 0.9) * (P0W.y > 0.0 ? 1.0 : 0.25);
  vec3 c = refr * (1.0 - F) + refl * F + spec;
  // product lighting: the studio softboxes always print on the glass (window highlights + a bright rim)
  c += studio(rW) * mix(0.16, 0.9, F);
  c += vec3(0.75, 0.82, 0.95) * pow(1.0 - cosi, 3.0) * 0.18;

  // etched wordmark: frosted floor + light catching the bevelled edges
  float lon = atan(p0.x, p0.z);
  float lat = asin(clamp(p0.y, -1.0, 1.0));
  vec2 euv = vec2(lon / 1.24 + 0.5, (lat + 0.02) / 0.62 + 0.5);
  if (uEngraveOn > 0.0 && euv.x > 0.0 && euv.x < 1.0 && euv.y > 0.0 && euv.y < 1.0) {
    float em = texture2D(uEngrave, euv).r;
    if (em > 0.002) {
      vec2 px = 1.0 / vec2(1024.0, 512.0);
      float gx = texture2D(uEngrave, euv + vec2(px.x * 1.5, 0.0)).r - texture2D(uEngrave, euv - vec2(px.x * 1.5, 0.0)).r;
      float gy = texture2D(uEngrave, euv + vec2(0.0, px.y * 1.5)).r - texture2D(uEngrave, euv - vec2(0.0, px.y * 1.5)).r;
      vec2 suv = gl_FragCoord.xy / uRes;
      vec3 soft = (textureLod(uBg, suv + vec2(4.0, 3.0) / uRes, 0.0).rgb + textureLod(uBg, suv - vec2(3.0, 4.0) / uRes, 0.0).rgb
                 + textureLod(uBg, suv + vec2(-4.0, 3.0) / uRes, 0.0).rgb + textureLod(uBg, suv + vec2(3.0, -4.0) / uRes, 0.0).rgb) * 0.25;
      soft = mix(refl, soft, uBgOn);
      float l = dot(soft, vec3(0.2126, 0.7152, 0.0722));
      vec3 frost = mix(soft, vec3(l), 0.5) * 0.55 + vec3(0.3, 0.31, 0.33) * (0.55 + 0.45 * uGlow / 0.35) + refl * 0.1;
      c = mix(c, frost, em * 0.86);
      float edge = clamp(length(vec2(gx, gy)) * 1.4, 0.0, 1.0);
      c += (uSunCol * 0.05 + vec3(0.18)) * edge * (0.4 + 0.6 * max(dot(nW, normalize(vec3(-0.4, 0.6, 0.6))), 0.0));
    }
  }
  // product lighting: in the shop the flacon keeps its own colours instead of the sea's
  c = mix(waterVolume(c, P0W), c, uProduct);
  gl_FragColor = vec4(c, cover);
}
`;class Z3{constructor(e){H(this,"group",new Ds);H(this,"mesh");H(this,"proxy");H(this,"cap");H(this,"collar");H(this,"uniforms");H(this,"up",new Q(0,1,0));H(this,"upVel",new Q);H(this,"inv",new Se);H(this,"tmp",new Q);this.uniforms={...te,uBg:{value:null},uBgDepth:{value:null},uRes:{value:new ce(1,1)},uViewProj:{value:new Se},uInvViewProj:{value:new Se},uOrbMat:{value:new Se},uOrbInv:{value:new Se},uR:{value:Fa},uUp:{value:new Q(0,1,0)},uFillH:{value:W3},uLiquidSigma:{value:new Q(...M3)},uEngrave:{value:e},uEngraveOn:{value:1},uBgOn:{value:1},uSteps:{value:4},uGlow:{value:.35},uBounces:{value:3}};const i=new an({uniforms:this.uniforms,vertexShader:Y3,fragmentShader:j3,transparent:!0,depthWrite:!0});this.mesh=new Je(new Lo(Fa*1.035,96,64),i),this.mesh.layers.set(lm),this.mesh.frustumCulled=!1;const s=om(new sm({color:Le("#4a5566"),roughness:.05,metalness:.2,clearcoat:1,envMapIntensity:1.6}),"orb-proxy",{fragEmissive:"totalEmissiveRadiance += uLiquidTint * 0.08 * pow(max(dot(normal, vec3(0.0, 0.0, 1.0)), 0.0), 2.0);"});this.proxy=new Je(new Lo(Fa,48,32),s),this.proxy.layers.set(cm);const l=om(new sm({color:Le(Fe.gold),metalness:1,roughness:.26,clearcoat:.4,clearcoatRoughness:.15,envMapIntensity:1.25}),"gold",{orbShadow:!1,product:!0});this.collar=new Je(this.collarGeo(),l),this.cap=new Je(this.capGeo(),l);for(const u of[this.collar,this.cap])u.castShadow=!0,u.receiveShadow=!0,u.layers.set(lm),u.layers.enable(cm);this.group.add(this.mesh,this.proxy,this.collar,this.cap)}collarGeo(){const e=Fa,i=Math.sqrt(e*e-.14*.14)-.012,s=[[0,i-.02],[.142,i-.02],[.148,i-.008],[.148,i+.012],[.141,i+.02],[.12,i+.024],[.116,i+.032],[.116,i+.1],[.121,i+.104],[.121,i+.112],[0,i+.112]].map(([l,u])=>new ce(l,u));return new Ku(s,96)}capGeo(){const e=Fa,i=Math.sqrt(e*e-.14*.14)-.012+.112,s=.25,l=.196,u=[[0,i],[l*.92,i],[l,i+.008],[l,i+s-.03],[l*.985,i+s-.012],[l*.94,i+s-.002],[l*.82,i+s],[0,i+s]],h=new Ku(u.map(([p,m])=>new ce(p,m)),204),d=h.getAttribute("position");for(let p=0;p<d.count;p++){const m=d.getX(p),_=d.getZ(p),v=d.getY(p);if(Math.hypot(m,_)<l*.95||v<i+.004||v>i+s-.006)continue;const S=Math.atan2(_,m),T=1-.022*(1-Math.pow(Math.abs(Math.cos(S*17)),.6));d.setXYZ(p,m*T,v,_*T)}return h.computeVertexNormals(),h}update(e,i,s,l,u,h){const d=this.uniforms;this.mesh.updateMatrixWorld(),d.uOrbMat.value.copy(this.mesh.matrixWorld),this.inv.copy(this.mesh.matrixWorld).invert(),d.uOrbInv.value.copy(this.inv),d.uViewProj.value.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d.uInvViewProj.value.copy(d.uViewProj.value).invert(),d.uBg.value=i,d.uBgDepth.value=s,d.uBgOn.value=i?1:0,d.uRes.value.set(l,u),this.tmp.set(0,1,0).transformDirection(this.inv);const p=38,m=Math.min(h,1/30);this.upVel.addScaledVector(this.tmp.clone().sub(this.up),p*m).multiplyScalar(Math.exp(-7.5*m)),this.up.addScaledVector(this.upVel,m).normalize(),d.uUp.value.copy(this.up)}centerWorld(e){return this.mesh.getWorldPosition(e)}}const um=4,mp=1800,K3=new Q(16,9,16),Q3=`
${ui}
${ja}
attribute vec4 aSeed;
uniform vec3 uBox;
uniform float uPx;
uniform float uOn;
varying float vA;
varying vec3 vCol;
void main() {
  vec3 drift = vec3(sin(uTime * 0.05 + aSeed.w * 6.0) * 0.3, -0.04 - 0.05 * aSeed.w, 0.06) * uTime;
  vec3 p = aSeed.xyz * uBox + drift;
  // wrap into a box that travels with the camera (an endless field)
  vec3 c = uCamW - uBox * 0.5;
  p = c + mod(p - c, uBox);
  p.y = min(p.y, -0.15);
  vec4 mv = viewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float d = -mv.z;
  gl_PointSize = clamp(uPx * (0.012 + 0.012 * aSeed.w) / max(d, 0.1), 1.0, 9.0);
  float near = smoothstep(0.4, 1.4, d);
  float sub = smoothstep(0.0, -0.4, p.y);
  vec3 lit = vec3(0.55, 0.7, 0.85) * (0.6 + 0.8 * exp(p.y * 0.25));
  vCol = waterVolume(lit, p);
  vA = uOn * near * sub * (0.35 + 0.45 * aSeed.w);
}
`,J3=`
varying float vA;
varying vec3 vCol;
void main() {
  vec2 q = gl_PointCoord - 0.5;
  float r = length(q);
  float a = smoothstep(0.5, 0.15, r) * vA;
  if (a < 0.004) discard;
  gl_FragColor = vec4(vCol * a, a);
}
`,lr=220,$3=`
${ui}
${ja}
attribute float aSize;
attribute float aLife;
uniform float uPx;
varying float vA;
varying vec3 vTint;
void main() {
  vec4 mv = viewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  float d = -mv.z;
  gl_PointSize = clamp(uPx * aSize * 2.0 / max(d, 0.1), 0.0, 64.0);
  vA = aLife * smoothstep(0.0, -0.05, position.y);
  vTint = waterVolume(vec3(0.85, 0.93, 1.0) * 1.6, position);
}
`,tR=`
varying float vA;
varying vec3 vTint;
void main() {
  vec2 q = gl_PointCoord - 0.5;
  float r = length(q) * 2.0;
  if (r > 1.0 || vA < 0.003) discard;
  float rim = smoothstep(0.62, 0.95, r) * smoothstep(1.0, 0.92, r);
  float hl = smoothstep(0.28, 0.0, length(q - vec2(-0.16, -0.16)));
  float a = (rim * 0.85 + hl * 0.9 + 0.06) * vA;
  gl_FragColor = vec4(vTint * a, a);
}
`,ly={transparent:!0,depthWrite:!1,blending:dm,blendSrc:qu,blendDst:To};class eR{constructor(){H(this,"snow");H(this,"bubbles");H(this,"snowMat");H(this,"bubMat");H(this,"bp",new Float32Array(lr*3));H(this,"bv",new Float32Array(lr*3));H(this,"bs",new Float32Array(lr));H(this,"bl",new Float32Array(lr));H(this,"age",new Float32Array(lr));H(this,"next",0);H(this,"r",Qu(5));H(this,"trickle",0);const e=Qu(3),i=new Float32Array(mp*4);for(let u=0;u<mp*4;u++)i[u]=e();const s=new ci;s.setAttribute("position",new Vn(new Float32Array(mp*3),3)),s.setAttribute("aSeed",new Vn(i,4)),this.snowMat=new an({uniforms:{...te,uBox:{value:K3},uPx:{value:800},uOn:{value:0}},vertexShader:Q3,fragmentShader:J3,...ly}),this.snow=new Qx(s,this.snowMat),this.snow.frustumCulled=!1,this.snow.layers.set(um);const l=new ci;l.setAttribute("position",new Vn(this.bp,3).setUsage(Gu)),l.setAttribute("aSize",new Vn(this.bs,1).setUsage(Gu)),l.setAttribute("aLife",new Vn(this.bl,1).setUsage(Gu)),this.bubMat=new an({uniforms:{...te,uPx:{value:800}},vertexShader:$3,fragmentShader:tR,...ly}),this.bubbles=new Qx(l,this.bubMat),this.bubbles.frustumCulled=!1,this.bubbles.layers.set(um)}setPixelScale(e){this.snowMat.uniforms.uPx.value=e,this.bubMat.uniforms.uPx.value=e}burst(e,i,s){for(let l=0;l<i;l++)this.spawn(e,s,.012+this.r()*.05)}spawn(e,i,s){const l=this.next;this.next=(this.next+1)%lr;const u=this.r,h=u()*Math.PI*2,d=Math.sqrt(u())*i;this.bp[l*3]=e.x+Math.cos(h)*d,this.bp[l*3+1]=e.y+(u()-.5)*i*.8,this.bp[l*3+2]=e.z+Math.sin(h)*d,this.bv[l*3]=(u()-.5)*.25,this.bv[l*3+1]=.25+s*9+u()*.2,this.bv[l*3+2]=(u()-.5)*.25,this.bs[l]=s,this.bl[l]=1,this.age[l]=u()*10}update(e,i,s){if(e=Math.min(e,1/30),this.snowMat.uniforms.uOn.value=i,this.snow.visible=i>.001,s&&s.y<-.1)for(this.trickle+=e*3.2;this.trickle>1;)this.trickle-=1,this.spawn(s,.05,.006+this.r()*.012);let l=!1;for(let h=0;h<lr;h++){if(this.bl[h]<=0)continue;l=!0,this.age[h]+=e;const d=h*3,p=Math.sin(this.age[h]*9+h)*.22;this.bv[d]+=(p-this.bv[d])*e*2.5,this.bv[d+2]+=(Math.cos(this.age[h]*7.3+h)*.18-this.bv[d+2])*e*2.5,this.bp[d]+=this.bv[d]*e,this.bp[d+1]+=this.bv[d+1]*e,this.bp[d+2]+=this.bv[d+2]*e,this.bp[d+1]>-.02&&(this.bl[h]=Math.max(0,this.bl[h]-e*6))}this.bubbles.visible=l;const u=this.bubbles.geometry;u.getAttribute("position").needsUpdate=!0,u.getAttribute("aSize").needsUpdate=!0,u.getAttribute("aLife").needsUpdate=!0}}const nR=`
uniform sampler2D tScene;     // the scene, with a mip chain
uniform vec2 uRes;
uniform vec4 uCard;           // x, y, w, h in drawing-buffer px (origin bottom-left)
uniform float uCardR;
uniform float uCardOn;
uniform vec3 uCardCol;
uniform float uCardTint;      // how much pearl is mixed into the frosted glass (0 = clear frost)
uniform vec3 uOrbPx;          // flacon centre (px, origin bottom-left) and radius in px
varying vec2 vUv;
${ui}

float sdRR(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

void main() {
  vec2 px = vUv * uRes;
  float k = uRes.y / 900.0;
  vec3 col = textureLod(tScene, vUv, 0.0).rgb;
  vec2 hb = uCard.zw * 0.5;
  vec2 cen = uCard.xy + hb;
  float d = sdRR(px - cen, hb, uCardR);
  // the glass floats a little above the sea: a soft shadow around it
  if (d > 0.0) col *= 1.0 - 0.18 * exp(-d / (36.0 * k)) * uCardOn;
  if (d < 1.5) {
    vec2 g = vec2(sdRR(px - cen + vec2(1.0, 0.0), hb, uCardR) - sdRR(px - cen - vec2(1.0, 0.0), hb, uCardR),
                  sdRR(px - cen + vec2(0.0, 1.0), hb, uCardR) - sdRR(px - cen - vec2(0.0, 1.0), hb, uCardR));
    g = normalize(g + 1e-5);
    // frost: a wide, smooth blur of the live sea from the scene's mip chain
    vec3 fro = vec3(0.0);
    for (int i = 0; i < 8; i++) {
      float fi = float(i);
      vec2 o = vec2(cos(fi * 2.39996), sin(fi * 2.39996)) * sqrt((fi + 0.5) / 8.0) * 26.0 * k;
      fro += textureLod(tScene, (px + o) / uRes, 4.3).rgb;
    }
    fro /= 8.0;
    float l = dot(fro, vec3(0.2126, 0.7152, 0.0722));
    fro = max(mix(vec3(l), fro, 1.2), 0.0) * 1.12 + 0.03;
    vec2 q = (px - uCard.xy) / uCard.zw;
    // translucent pearl tint, lighter toward the top; a faint diagonal sheen
    vec3 tint = uCardCol * mix(0.92, 1.06, q.y);
    vec3 cc = mix(fro, tint, uCardTint);
    cc += vec3(0.02, 0.62, 0.9) * 0.016 * smoothstep(0.45, 1.0, q.y);
    float sheen = exp(-pow((q.x * 0.8 + q.y * 0.55 - 0.78) * 7.0, 2.0));
    cc += vec3(0.15, 0.52, 0.8) * 0.01 * sheen;
    float sh = texture2D(uCaustic, q * vec2(0.42, 0.32) + vec2(uTime * 0.004, uTime * 0.002)).g;
    cc *= 0.988 + 0.024 * sh;
    // the flacon's soft shadow on the glass, and the light it focuses
    vec2 o = (px - (uOrbPx.xy + vec2(0.34, -0.8) * uOrbPx.z)) / (uOrbPx.z * vec2(1.1, 0.4));
    cc += vec3(0.0, 0.16, 0.31) * exp(-dot(px - uOrbPx.xy, px - uOrbPx.xy) / max(1.0, 1.8*uOrbPx.z*uOrbPx.z));
    cc *= 1.0 - 0.14 * exp(-dot(o, o) * 1.3);
    vec2 o2 = (px - (uOrbPx.xy + vec2(0.3, -0.82) * uOrbPx.z)) / (uOrbPx.z * vec2(0.4, 0.12));
    cc += uLiquidTint * 0.22 * exp(-dot(o2, o2) * 2.2);
    // bevel: the edge is clear glass that bends the unblurred sea inward, with a bright rim on the lit side
    float t = clamp(-d / (13.0 * k), 0.0, 1.0);
    float slope = pow(1.0 - t, 2.0);
    vec2 off = -g * slope * 10.0 * k;
    vec3 edge = vec3(textureLod(tScene, (px + off * 1.1) / uRes, 0.0).r, textureLod(tScene, (px + off) / uRes, 0.0).g, textureLod(tScene, (px + off * 0.9) / uRes, 0.0).b);
    cc = mix(cc, edge * 1.08 + 0.03, slope * 0.6);
    float rim = exp(-pow((d + 0.8 * k) / (1.2 * k), 2.0));
    float lit = max(dot(g, normalize(vec2(-0.6, 0.8))), 0.0);
    cc += vec3(0.08, 0.6, 0.95) * (rim * (0.28 + 0.4 * lit) + slope * lit * 0.08);
    col = mix(col, cc, smoothstep(1.0, -1.0, d) * uCardOn);
  }
  gl_FragColor = vec4(col, 1.0);
}
`;class iR{constructor(){H(this,"rt",new li(2,2,{type:Ki,depthBuffer:!1,generateMipmaps:!1}));H(this,"mat");H(this,"scene",new hr);H(this,"cam",new mr(-1,1,1,-1,0,1));this.mat=new an({uniforms:{...te,tScene:{value:null},uRes:{value:new ce(1,1)},uCard:{value:new Oe},uCardR:{value:22},uCardOn:{value:0},uCardCol:{value:Le(Fe.card)},uOrbPx:{value:new Q(0,0,1)},uCardTint:{value:.96}},vertexShader:Us,fragmentShader:nR,depthTest:!1,depthWrite:!1});const e=new Je(new Qi(2,2),this.mat);e.frustumCulled=!1,this.scene.add(e)}setSize(e,i){this.rt.setSize(e,i),this.mat.uniforms.uRes.value.set(e,i)}render(e,i){this.mat.uniforms.tScene.value=i;const s=e.getRenderTarget();return e.setRenderTarget(this.rt),e.render(this.scene,this.cam),e.setRenderTarget(s),this.rt.texture}dispose(){this.rt.dispose(),this.mat.dispose()}}const aR=`
uniform sampler2D tDepth;
uniform mat4 uInvViewProj;
uniform float uShaftK;
varying vec2 vUv;
${ui}
${Ya}
${ja}
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
void main() {
  vec2 ndc = vUv * 2.0 - 1.0;
  float z = texture2D(tDepth, vUv).r;
  vec4 b = uInvViewProj * vec4(ndc, z * 2.0 - 1.0, 1.0);
  b.xyz /= b.w;
  vec3 dir = normalize(b.xyz - uCamW);
  float t0 = uPortT;
  float t1 = min(distance(uCamW, b.xyz), 22.0);
  vec3 col = vec3(0.0);
  if (t1 > t0 && uShaftK > 0.0) {
    float y0 = uCamW.y + dir.y * t0;
    float y1 = uCamW.y + dir.y * t1;
    bool wet = !(y0 >= 0.0 && y1 >= 0.0);
    if (wet) {
      if (y0 >= 0.0) t0 = -uCamW.y / dir.y;
      if (y1 >= 0.0) t1 = -uCamW.y / dir.y;
      float stepL = (t1 - t0) / 20.0;
      float j = ign(gl_FragCoord.xy);
      vec3 Lw = uLightW;
      vec3 acc = vec3(0.0);
      for (int i = 0; i < 20; i++) {
        float t = t0 + (float(i) + j) * stepL;
        vec3 X = uCamW + dir * t;
        float dep = max(-X.y, 0.0);
        vec2 e = X.xz + Lw.xz * (dep / Lw.y);
        vec2 cuv = (e - uCausticRegion.xy) / uCausticRegion.z;
        float inside = step(0.0, cuv.x) * step(0.0, cuv.y) * step(cuv.x, 1.0) * step(cuv.y, 1.0);
        float fb = 0.5 + 1.1 * vnoise(e * 0.8 + uTime * 0.05) * vnoise(e * 0.31 - uTime * 0.03);
        float c = mix(fb, textureLod(uCaustic, cuv, 3.5).g, inside);
        c = pow(max(c, 0.0), 2.4);
        acc += c * exp(-uSigma * (dep / Lw.y + t * uClarity));
      }
      float mu = dot(dir, Lw);
      float g = 0.62;
      float hg = (1.0 - g * g) / pow(1.0 + g * g - 2.0 * g * mu, 1.5) / 12.566;
      col = acc * stepL * (hg + 0.015) * uSunCol * uShaftK;
    }
  }
  gl_FragColor = vec4(col, 1.0);
}
`,sR=`
uniform sampler2D tSrc;
uniform vec2 uTexel;
uniform float uPrefilter;
uniform float uThreshold;
uniform float uKnee;
varying vec2 vUv;
vec3 s(vec2 o) { return texture2D(tSrc, vUv + o * uTexel).rgb; }
void main() {
  vec3 a = s(vec2(-2.0, 2.0)), b = s(vec2(0.0, 2.0)), c = s(vec2(2.0, 2.0));
  vec3 d = s(vec2(-2.0, 0.0)), e = s(vec2(0.0)), f = s(vec2(2.0, 0.0));
  vec3 g = s(vec2(-2.0, -2.0)), h = s(vec2(0.0, -2.0)), i = s(vec2(2.0, -2.0));
  vec3 j = s(vec2(-1.0, 1.0)), k = s(vec2(1.0, 1.0)), l = s(vec2(-1.0, -1.0)), m = s(vec2(1.0, -1.0));
  vec3 col = e * 0.125 + (a + c + g + i) * 0.03125 + (b + d + f + h) * 0.0625 + (j + k + l + m) * 0.125;
  if (uPrefilter > 0.5) {
    col = min(col, vec3(30.0));
    float br = max(col.r, max(col.g, col.b));
    float rq = clamp(br - uThreshold + uKnee, 0.0, 2.0 * uKnee);
    rq = rq * rq / (4.0 * uKnee + 1e-4);
    col *= max(rq, br - uThreshold) / max(br, 1e-4);
  }
  gl_FragColor = vec4(col, 1.0);
}
`,rR=`
uniform sampler2D tSrc;
uniform vec2 uTexel;
uniform float uScatter;
varying vec2 vUv;
vec3 s(vec2 o) { return texture2D(tSrc, vUv + o * uTexel).rgb; }
void main() {
  vec3 c = s(vec2(-1.0, 1.0)) + 2.0 * s(vec2(0.0, 1.0)) + s(vec2(1.0, 1.0))
         + 2.0 * s(vec2(-1.0, 0.0)) + 4.0 * s(vec2(0.0)) + 2.0 * s(vec2(1.0, 0.0))
         + s(vec2(-1.0, -1.0)) + 2.0 * s(vec2(0.0, -1.0)) + s(vec2(1.0, -1.0));
  gl_FragColor = vec4(c / 16.0 * uScatter, 1.0);
}
`,oR=`
uniform sampler2D tHdr;
uniform sampler2D tBloom;
uniform sampler2D tShafts;
uniform vec2 uRes;
uniform float uBloom;
uniform float uExposure;
uniform mat4 uInvViewProj;
uniform float uPortOn;
uniform float uVig;
uniform float uGrain;
uniform float uCopyShade;
uniform float uFade;       // 0 = black/pearl intro veil
uniform vec3 uFadeCol;
varying vec2 vUv;
${ui}
${Ya}
${Am}

float sdRR(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
vec3 neutralTM(vec3 c) {
  const float sc = 0.76;
  const float ds = 0.15;
  float x = min(c.r, min(c.g, c.b));
  float off = x < 0.08 ? x - 6.25 * x * x : 0.04;
  c -= off;
  float peak = max(c.r, max(c.g, c.b));
  if (peak < sc) return c;
  float d = 1.0 - sc;
  float np = 1.0 - d * d / (peak + d - sc);
  c *= np / peak;
  float g = 1.0 - 1.0 / (ds * (peak - np) + 1.0);
  return mix(c, vec3(np), g);
}
vec3 toSRGB(vec3 c) {
  c = clamp(c, 0.0, 1.0);
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}
vec3 scene(vec2 uv) {
  vec3 c = texture2D(tHdr, uv).rgb;
  vec2 tx = 1.0 / uRes;
  vec3 sh = (texture2D(tShafts, uv + tx * vec2(1.5, 0.5)).rgb + texture2D(tShafts, uv - tx * vec2(1.5, 0.5)).rgb
           + texture2D(tShafts, uv + tx * vec2(-0.5, 1.5)).rgb + texture2D(tShafts, uv - tx * vec2(-0.5, 1.5)).rgb) * 0.25;
  return c + sh + texture2D(tBloom, uv).rgb * uBloom;
}
void main() {
  vec2 uv = vUv;
  vec2 px = vUv * uRes;
  float k = uRes.y / 900.0;
  float line = 0.0;
  float lineHi = 0.0;
  // ---- dome-port waterline (over-under shot)
  if (uPortOn > 0.001) {
    vec2 ndc = vUv * 2.0 - 1.0;
    vec4 a = uInvViewProj * vec4(ndc, -1.0, 1.0);
    vec4 b = uInvViewProj * vec4(ndc, 1.0, 1.0);
    vec3 dir = normalize(b.xyz / b.w - a.xyz / a.w);
    vec3 Q = uCamW + dir * uPortT;
    float s = Q.y - swell(Q.xz).x * 0.8;
    float band = exp(-pow(s / 0.03, 2.0));
    uv.y += band * 0.007 * sign(s) * uPortOn;
    line = exp(-pow(s / 0.0045, 2.0)) * uPortOn;
    lineHi = exp(-pow((s - 0.009) / 0.003, 2.0)) * uPortOn;
  }
  vec3 col = scene(uv);
  // copy side: a gentle light fall-off where the text sits (left on desktop, bottom on portrait)
  float side = uRes.x > uRes.y ? 1.0 - smoothstep(0.0, 0.52, vUv.x) : 1.0 - smoothstep(0.0, 0.5, vUv.y);
  col *= 1.0 - uCopyShade * 0.68 * side;
  col *= 1.0 - line * 0.65;
  col += vec3(0.9, 0.95, 1.0) * lineHi * 0.08;

  col *= uExposure;
  col = neutralTM(col);
  // grade: a touch of contrast, cool shadows, warm highlights
  float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col = mix(col, col * col * (3.0 - 2.0 * col), 0.18);
  col += (vec3(-0.004, 0.0, 0.012) * (1.0 - l) + vec3(0.01, 0.004, -0.008) * l);
  vec2 q = (vUv - 0.5) * vec2(uRes.x / uRes.y, 1.0);
  // Champagne key light over the water, cool shadows at the edges.
  float beam = vUv.x + 0.38 * (1.0 - vUv.y) - 0.82;
  float light = exp(-beam * beam * 12.0) * vUv.y;
  col *= mix(vec3(1.0), mix(vec3(0.78, 0.91, 1.03), vec3(1.19, 1.12, 1.0), light), uCopyShade);
  col *= 1.0 - min(1.35, dot(q, q)) * uVig;
  col = mix(uFadeCol, col, uFade);
  vec3 o = toSRGB(col);
  float n = hash12(px + fract(uTime * 7.31) * 113.0) - 0.5;
  o += n * uGrain;
  gl_FragColor = vec4(o, 1.0);
}
`;function cy(o,e,i=!1){return new li(Math.max(2,o),Math.max(2,e),{type:Ki,depthBuffer:!1,minFilter:$n,magFilter:$n,generateMipmaps:i})}class lR{constructor(){H(this,"shaftMat");H(this,"finalMat");H(this,"downMat");H(this,"upMat");H(this,"shaftRT",cy(2,2));H(this,"mips",[]);H(this,"quad");H(this,"scene",new hr);H(this,"cam",new mr(-1,1,1,-1,0,1));H(this,"shaftsOn",!1);this.shaftMat=new an({uniforms:{...te,tDepth:{value:null},uInvViewProj:{value:new Se},uShaftK:{value:.06}},vertexShader:Us,fragmentShader:aR,depthTest:!1,depthWrite:!1}),this.downMat=new an({uniforms:{tSrc:{value:null},uTexel:{value:new ce},uPrefilter:{value:0},uThreshold:{value:1.6},uKnee:{value:.6}},vertexShader:Us,fragmentShader:sR,depthTest:!1,depthWrite:!1}),this.upMat=new an({uniforms:{tSrc:{value:null},uTexel:{value:new ce},uScatter:{value:.82}},vertexShader:Us,fragmentShader:rR,depthTest:!1,depthWrite:!1,blending:vp,transparent:!0}),this.finalMat=new an({uniforms:{...te,tHdr:{value:null},tBloom:{value:null},tShafts:{value:this.shaftRT.texture},uRes:{value:new ce(1,1)},uBloom:{value:.22},uExposure:{value:1},uInvViewProj:{value:new Se},uPortOn:{value:0},uCopyShade:{value:0},uVig:{value:.32},uGrain:{value:.022},uFade:{value:0},uFadeCol:{value:new _e("#081634")}},vertexShader:Us,fragmentShader:oR,depthTest:!1,depthWrite:!1}),this.quad=new Je(new Qi(2,2),this.finalMat),this.quad.frustumCulled=!1,this.scene.add(this.quad)}setSize(e,i){this.shaftRT.setSize(Math.max(2,Math.round(e/2)),Math.max(2,Math.round(i/2))),this.mips.forEach(u=>u.dispose()),this.mips=[];let s=Math.round(e/2),l=Math.round(i/2);for(let u=0;u<5;u++)this.mips.push(cy(s,l)),s=Math.max(2,Math.round(s/2)),l=Math.max(2,Math.round(l/2));this.finalMat.uniforms.uRes.value.set(e,i)}draw(e,i,s,l=!0){this.quad.material=i,e.setRenderTarget(s),l&&e.clear(!0,!1,!1),e.render(this.scene,this.cam)}render(e,i,s,l){const u=e.autoClear;e.autoClear=!1,this.shaftsOn?(this.shaftMat.uniforms.tDepth.value=s,this.shaftMat.uniforms.uInvViewProj.value.copy(l),this.draw(e,this.shaftMat,this.shaftRT)):(e.setRenderTarget(this.shaftRT),e.setClearColor(0,1),e.clear(!0,!1,!1));const h=this.downMat.uniforms;let d=i,p=this.finalMat.uniforms.uRes.value.x,m=this.finalMat.uniforms.uRes.value.y;this.mips.forEach((y,S)=>{h.tSrc.value=d,h.uTexel.value.set(1/p,1/m),h.uPrefilter.value=S===0?1:0,this.draw(e,this.downMat,y),d=y.texture,p=y.width,m=y.height});const _=this.upMat.uniforms;for(let y=this.mips.length-1;y>0;y--)_.tSrc.value=this.mips[y].texture,_.uTexel.value.set(1/this.mips[y].width,1/this.mips[y].height),this.draw(e,this.upMat,this.mips[y-1],!1);const v=this.finalMat.uniforms;v.tHdr.value=i,v.tBloom.value=this.mips[0].texture,v.uInvViewProj.value.copy(l),this.draw(e,this.finalMat,null),e.autoClear=u}dispose(){this.shaftRT.dispose(),this.mips.forEach(e=>e.dispose())}}const go=512,Ju=8,cR=`
uniform sampler2D tPrev;
uniform float uTexel;
uniform float uDamp;
uniform vec4 uDrops[${Ju}];    // xy = uv, z = radius (uv), w = strength
uniform vec4 uRings[2];               // ring impulse: xy = centre uv, z = radius (uv), w = strength
uniform vec4 uHull;                   // hull ellipse in uv: centre xy, radii zw
uniform float uHullOn;
varying vec2 vUv;
void main() {
  vec4 c = texture2D(tPrev, vUv);
  float h = c.r, v = c.g;
  float avg = (texture2D(tPrev, vUv + vec2(uTexel, 0.0)).r + texture2D(tPrev, vUv - vec2(uTexel, 0.0)).r
             + texture2D(tPrev, vUv + vec2(0.0, uTexel)).r + texture2D(tPrev, vUv - vec2(0.0, uTexel)).r) * 0.25;
  v += (avg - h) * 2.0;
  v *= uDamp;
  h += v;
  for (int i = 0; i < ${Ju}; i++) {
    vec4 d = uDrops[i];
    if (d.w == 0.0) continue;
    float r = length(vUv - d.xy) / d.z;
    h += d.w * max(0.0, cos(min(r, 1.0) * 1.5707963)) * step(r, 1.0) * (1.0 - r * r);
  }
  for (int i = 0; i < 2; i++) {
    vec4 g = uRings[i];
    if (g.w == 0.0) continue;
    vec2 q = (vUv - g.xy) / uHull.zw;
    float e = (length(q) - 1.0) * length(uHull.zw) * 0.7;
    h += g.w * exp(-e * e / (g.z * g.z));
  }
  // the floating hull is a wall: rings bounce off it
  if (uHullOn > 0.5) {
    vec2 q = (vUv - uHull.xy) / uHull.zw;
    float inside = 1.0 - smoothstep(0.92, 1.0, length(q));
    h *= 1.0 - inside;
    v *= 1.0 - inside;
  }
  // absorbing border: no reflections from the edge of the simulated patch
  vec2 b = smoothstep(vec2(0.0), vec2(0.06), vUv) * smoothstep(vec2(0.0), vec2(0.06), 1.0 - vUv);
  float keep = mix(0.9, 1.0, b.x * b.y);
  gl_FragColor = vec4(h * keep, v * keep, 0.0, 1.0);
}
`;class uR{constructor(e,i,s){H(this,"region");H(this,"rts");H(this,"i",0);H(this,"mat");H(this,"quad");H(this,"scene",new hr);H(this,"cam",new mr(-1,1,1,-1,0,1));H(this,"drops",[]);H(this,"rings",[]);this.region=new Oe(e,i,s,1/go);const l={type:Ki,format:bi,depthBuffer:!1,minFilter:$n,magFilter:$n,wrapS:Ha,wrapT:Ha};this.rts=[new li(go,go,l),new li(go,go,l)],this.mat=new an({uniforms:{tPrev:{value:null},uTexel:{value:1/go},uDamp:{value:.993},uDrops:{value:Array.from({length:Ju},()=>new Oe)},uRings:{value:[new Oe,new Oe]},uHull:{value:new Oe(.5,.5,.06,.06)},uHullOn:{value:1}},vertexShader:Us,fragmentShader:cR,depthTest:!1,depthWrite:!1}),this.quad=new Je(new Qi(2,2),this.mat),this.quad.frustumCulled=!1,this.scene.add(this.quad)}get texture(){return this.rts[this.i].texture}setHull(e,i,s,l,u=!0){const h=this.region.z;this.mat.uniforms.uHull.value.set((e-this.region.x)/h,(i-this.region.y)/h,s/h,l/h),this.mat.uniforms.uHullOn.value=u?1:0}drop(e,i,s,l){const u=(e-this.region.x)/this.region.z,h=(i-this.region.y)/this.region.z;u<.02||h<.02||u>.98||h>.98||(this.drops.length>=Ju&&this.drops.shift(),this.drops.push({x:u,z:h,r:s/this.region.z,s:l}))}ring(e,i){this.rings.length>=2&&this.rings.shift(),this.rings.push({r:e/this.region.z,s:i})}step(e,i=2){const s=this.mat.uniforms,l=e.getRenderTarget();for(let u=0;u<i;u++){s.uDrops.value.forEach((m,_)=>{const v=u===0?this.drops[_]:void 0;v?m.set(v.x,v.z,v.r,v.s):m.set(0,0,1,0)});const d=s.uRings.value,p=s.uHull.value;d.forEach((m,_)=>{const v=u===0?this.rings[_]:void 0;v?m.set(p.x,p.y,v.r,v.s):m.set(0,0,1,0)}),s.tPrev.value=this.rts[this.i].texture,this.i=1-this.i,e.setRenderTarget(this.rts[this.i]),e.render(this.scene,this.cam)}this.drops.length=0,this.rings.length=0,e.setRenderTarget(l)}dispose(){this.rts.forEach(e=>e.dispose()),this.mat.dispose()}}const ua=280;function fR(){const o=[],e=[];for(let p=0;p<=12;p++){const m=p/12,_=.5-m*.82,v=.1*Math.pow(Math.sin(Math.PI*Math.min(1,Math.pow(m,.62)*.92+.04)),.9)*(1-.55*m*m),y=v*.42;for(let S=0;S<10;S++){const E=S/10*Math.PI*2;o.push(Math.cos(E)*y,Math.sin(E)*v+.006*(1-m),_)}}for(let p=0;p<12;p++)for(let m=0;m<10;m++){const _=p*10+m,v=p*10+(m+1)%10,y=(p+1)*10+m,S=(p+1)*10+(m+1)%10;e.push(_,y,v,v,y,S)}const l=o.length/3,u=.5-.82;o.push(0,.012,u,0,.13,u-.2,0,0,u-.12,0,-.13,u-.2,0,-.012,u),e.push(l,l+1,l+2,l+2,l+3,l+4,l,l+2,l+4);const h=o.length/3;o.push(0,.09,.12,0,.16,-.02,0,.085,-.08),e.push(h,h+1,h+2);const d=new ci;return d.setAttribute("position",new Nn(o,3)),d.setIndex(e),d.computeVertexNormals(),d}class hR{constructor(){H(this,"mesh");H(this,"pos",new Float32Array(ua*3));H(this,"vel",new Float32Array(ua*3));H(this,"size",new Float32Array(ua));H(this,"m",new Se);H(this,"q",new Oo);H(this,"s",new Q);H(this,"f",new Q);H(this,"o",new Q);H(this,"up",new Q(0,1,0));H(this,"zero",new Q);H(this,"target",new Q);H(this,"seeded",!1);H(this,"clock",0);H(this,"active",0);const e=om(new Wy({color:16777215,metalness:.7,roughness:.3,side:Yi,envMapIntensity:1.4}),"fish",{vertexHead:"attribute float aPhase; varying float vLy; varying float vLz;",vertexBody:`
          float bend = pow(clamp(0.5 - position.z, 0.0, 1.4), 1.7);
          transformed.x += sin(uTime * 13.0 + aPhase * 6.2831 - position.z * 7.0) * 0.07 * bend;
          vLy = position.y;
          vLz = position.z;`,fragHead:"varying float vLy; varying float vLz; uniform vec3 uBelly; uniform vec3 uBack;",fragColor:`diffuseColor.rgb = mix(vec3(${uy(Fe.fishBelly)}), vec3(${uy(Fe.fishBack)}), smoothstep(-0.01, 0.06, vLy));
          diffuseColor.rgb *= 0.85 + 0.15 * smoothstep(-0.3, 0.4, vLz);`});this.mesh=new p3(fR(),e,ua),this.mesh.instanceMatrix.setUsage(Gu);const i=Qu(7),s=new Float32Array(ua);for(let l=0;l<ua;l++)s[l]=i(),this.size[l]=.075+i()*.035;this.mesh.geometry.setAttribute("aPhase",new im(s,1)),this.mesh.frustumCulled=!1,this.mesh.visible=!1}seed(e){const i=Qu(11);for(let s=0;s<ua;s++)this.pos[s*3]=e.x+(i()-.5)*1.6,this.pos[s*3+1]=e.y+(i()-.5)*.6,this.pos[s*3+2]=e.z+(i()-.5)*1.2,this.vel[s*3]=-.6+(i()-.5)*.1,this.vel[s*3+1]=0,this.vel[s*3+2]=(i()-.5)*.2;this.seeded=!0}update(e,i,s,l,u){this.active=i;const h=this.mesh.visible;if(this.mesh.visible=i>.001,!this.mesh.visible)return;h||(this.seeded=!1),e=Math.min(e,1/30),this.clock+=e;const d=this.clock*.22;this.target.set(s.x+1.9+Math.cos(d)*1.5,s.y-.15+Math.sin(d*1.3)*.35,s.z-.9+Math.sin(d)*1.1),this.seeded||this.seed(this.target);const p=this.pos,m=this.vel,_=.11,v=.34;for(let y=0;y<ua;y++){const S=y*3,E=p[S],T=p[S+1],M=p[S+2];let x=0,N=0,L=0,C=0,q=0,P=0,z=0,F=0,R=0,A=0;for(let ne=0;ne<ua;ne++){if(ne===y)continue;const U=ne*3,k=p[U]-E,dt=p[U+1]-T,ct=p[U+2]-M,Tt=k*k+dt*dt+ct*ct;if(!(Tt>v*v)&&(A++,C+=m[U],q+=m[U+1],P+=m[U+2],z+=k,F+=dt,R+=ct,Tt<_*_)){const Ct=1/Math.max(Tt,1e-4);x-=k*Ct*.02,N-=dt*Ct*.02,L-=ct*Ct*.02}}let I=x*1.6,rt=N*1.6,it=L*1.6;A>0&&(I+=(C/A-m[S])*1.1+z/A*.9,rt+=(q/A-m[S+1])*1.1+F/A*.9,it+=(P/A-m[S+2])*1.1+R/A*.9),I+=(this.target.x-E)*.55,rt+=(this.target.y-T)*.7,it+=(this.target.z-M)*.55;const vt=E-s.x,ht=T-s.y,X=M-s.z,nt=Math.hypot(vt,ht,X);if(nt<.95){const ne=(.95-nt)/.95*9/Math.max(nt,.05);I+=vt*ne,rt+=ht*ne,it+=X*ne}if(T>-.4&&(rt-=(T+.4)*8),l&&u){const ne=E-l.x,U=T-l.y,k=M-l.z,dt=ne*u.x+U*u.y+k*u.z;if(dt>0){const ct=ne-u.x*dt,Tt=U-u.y*dt,Ct=k-u.z*dt,Lt=Math.hypot(ct,Tt,Ct);if(Lt<.7){const yt=(.7-Lt)/.7*14/Math.max(Lt,.05);I+=ct*yt,rt+=Tt*yt,it+=Ct*yt}}}let Y=m[S]+I*e,_t=m[S+1]+rt*e,Mt=m[S+2]+it*e;const Ut=Math.hypot(Y,_t,Mt),Qt=Ut>1.25?1.25/Ut:Ut<.42?.42/Math.max(Ut,1e-4):1;Y*=Qt,_t*=Qt*.6,Mt*=Qt,m[S]=Y,m[S+1]=_t,m[S+2]=Mt}for(let y=0;y<ua;y++){const S=y*3;p[S]+=m[S]*e,p[S+1]+=m[S+1]*e,p[S+2]+=m[S+2]*e,this.f.set(m[S],m[S+1],m[S+2]).normalize(),this.m.lookAt(this.f,this.zero,this.up),this.q.setFromRotationMatrix(this.m);const E=this.size[y]*Math.min(1,i*1.4);this.s.set(E,E,E),this.o.set(p[S],p[S+1],p[S+2]),this.m.compose(this.o,this.q,this.s),this.mesh.setMatrixAt(y,this.m)}this.mesh.instanceMatrix.needsUpdate=!0}}function uy(o){const e=new _e(o);return`${e.r.toFixed(4)}, ${e.g.toFixed(4)}, ${e.b.toFixed(4)}`}const dR=`
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 w = modelMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * viewMatrix * w;
  gl_Position.z = gl_Position.w * 0.99999;   // pinned to the far plane
}
`,pR=`
varying vec3 vDir;
${ui}
${Ya}
${nf}
${ja}
void main() {
  vec3 d = normalize(vDir);
  vec3 c = skyColor(d);
  c = waterVolume(c, uCamW + d * 600.0);
  gl_FragColor = vec4(c, 1.0);
}
`;function mR(){const o=new Je(new Lo(800,48,24),new an({uniforms:{...te},vertexShader:dR,fragmentShader:pR,side:Gn,depthWrite:!1}));return o.layers.set(af),o.frustumCulled=!1,o.renderOrder=-10,o}const vR=`
varying vec3 vDir;
${ui}
${Ya}
${nf}
void main() {
  vec3 d = normalize(vDir);
  vec3 c = d.y >= 0.0 ? skyColor(d) : mix(uScatterShallow * 0.5, uHorizon * 0.45, exp(d.y * 6.0));
  c += studio(d) * 0.55;
  gl_FragColor = vec4(c, 1.0);
}
`;function gR(o){const e=new hr,i=new Je(new Lo(50,64,32),new an({uniforms:{...te},vertexShader:"varying vec3 vDir; void main() { vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:vR,side:Gn}));e.add(i);const s=new em(o),l=s.fromScene(e,0,.1,100);return s.dispose(),i.geometry.dispose(),i.material.dispose(),l.texture}const Qn={elev:new Kn([[0,74],[.43,74],[.6,6],[.645,4.5],[.705,.4],[.79,-6.5],[.88,-4],[1,-3.5]]),dist:new Kn([[0,10.4],[.1,10.4],[.25,13.2],[.3,13.2],[.42,12.9],[.6,8.6],[.645,8.3],[.8,7.4],[.88,6.9],[1,6.7]]),ty:new Kn([[0,.25],[.42,.32],[.6,1.25],[.645,1.2],[.73,-.25],[.8,-1.1],[1,-1.3]]),tz:new Kn([[0,.05],[.1,.05],[.25,-1.25],[.3,-1.2],[.42,-1.12],[.6,.05],[.645,.1],[.8,.75],[1,.8]]),fov:new Kn([[0,30],[.45,30],[.6,32],[1,32]]),valve:new Kn([[0,0],[.085,0],[.105,6],[.235,154],[.45,154],[.6,104],[1,104]]),orbY:new Kn([[0,.27],[.29,.27],[.4,1.25],[.45,1.25],[.6,1.15],[.645,1.12],[.7,-.9],[.76,-1.45],[1,-1.55]]),orbZ:new Kn([[0,.15],[.45,.15],[.6,.25],[.645,.3],[.76,1],[1,1.05]]),sunElev:new Kn([[0,52],[.45,52],[.6,13],[1,13]]),floor:new Kn([[0,3.2],[.47,3.2],[.58,16],[1,16]]),waves:new Kn([[0,.3],[.47,.3],[.6,1],[1,1]]),dusk:new Kn([[0,0],[.47,0],[.6,1],[1,1]]),shiftX:new Kn([[0,-.155],[.43,-.155],[.58,-.12],[.64,-.12],[.73,-.045],[.84,0],[.92,.185],[1,.185]]),clarity:new Kn([[0,1],[.62,1],[.73,.42],[.84,.42],[.92,.3],[1,.3]]),copyShade:new Kn([[0,1],[.84,1],[.9,0],[1,0]])};function _R(){return{elev:0,dist:0,ty:0,tz:0,fov:30,valve:0,orbY:0,orbZ:0,sunElev:0,floor:0,waves:0,dusk:0,shiftX:0,lens:0,fish:0,clarity:1,copyShade:1,rise:0}}function xR(o,e){return e.elev=Qn.elev.at(o)*Tn,e.dist=Qn.dist.at(o),e.ty=Qn.ty.at(o),e.tz=Qn.tz.at(o),e.fov=Qn.fov.at(o),e.valve=Qn.valve.at(o)*Tn,e.orbY=Qn.orbY.at(o),e.orbZ=Qn.orbZ.at(o),e.sunElev=Qn.sunElev.at(o)*Tn,e.floor=Qn.floor.at(o),e.waves=Qn.waves.at(o),e.dusk=Qn.dusk.at(o),e.shiftX=Qn.shiftX.at(o),e.lens=Xu(dp(o,.84,.925)),e.fish=Xu(dp(o,.69,.76)),e.clarity=Qn.clarity.at(o),e.copyShade=Qn.copyShade.at(o),e.rise=Xu(dp(o,.29,.4)),e}const _o={open:.11,rise:.3,tilt:.47},yR=`
uniform sampler2D tColor;
uniform sampler2D tDepth;
varying vec2 vUv;
void main() {
  gl_FragColor = textureLod(tColor, vUv, 0.0);
  gl_FragDepth = texture2D(tDepth, vUv).r;
}
`,xo={minX:-9,minZ:-9,size:18};function fy(o,e=!1){const i=new li(2,2,{type:Ki,samples:o,depthBuffer:!0,stencilBuffer:!1});return i.depthTexture=new Tm(2,2,Ns),i.texture.generateMipmaps=e,e&&(i.texture.minFilter=ha),i}class SR{constructor(e){H(this,"renderer");H(this,"scene",new hr);H(this,"camera",new Ei(30,1,.05,2e3));H(this,"frame",_R());H(this,"shell");H(this,"orb");H(this,"water");H(this,"floor");H(this,"caustics");H(this,"ripples");H(this,"school");H(this,"particles");H(this,"post");H(this,"target",0);H(this,"p",0);H(this,"time",0);H(this,"wake",0);H(this,"ready",!1);H(this,"calm",1);H(this,"scanning",!1);H(this,"scan",0);H(this,"disposed",!1);H(this,"onEvent");H(this,"submerged",0);H(this,"compact",matchMedia("(pointer: coarse)").matches);H(this,"sceneRT",fy(this.compact?0:4,!0));H(this,"hdrRT",fy(0));H(this,"copyScene",new hr);H(this,"copyMat");H(this,"ortho",new mr(-1,1,1,-1,0,1));H(this,"sun");H(this,"dpr",1);H(this,"maxDpr",1.5);H(this,"w",1);H(this,"h",1);H(this,"bw",1);H(this,"bh",1);H(this,"mouse",{x:0,y:0,sx:0,sy:0,inside:!1,moved:0});H(this,"hitPrev",new Q(1e9,0,0));H(this,"ray",new y3);H(this,"rayO",new Q);H(this,"rayD",new Q);H(this,"last",0);H(this,"slow",0);H(this,"frames",0);H(this,"prevP",0);H(this,"prevValve",0);H(this,"ringAcc",0);H(this,"bobT",0);H(this,"prevOrbY",.27);H(this,"introDrop",!1);H(this,"cardRect",{x:0,y:0,w:0,h:0,r:22});H(this,"card",new iR);H(this,"tmp",new Q);H(this,"tmp2",new Q);H(this,"camT",new Q);H(this,"euler",new Zi(0,0,0,"YXZ"));H(this,"viewProj",new Se);H(this,"invViewProj",new Se);H(this,"mainMask",0);H(this,"skyA",{z:Le(Fe.zenithDay),s:Le(Fe.skyDay),h:Le(Fe.horizonDay),g:Le(Fe.sunGlowDay)});H(this,"skyB",{z:Le(Fe.zenithDusk),s:Le(Fe.skyDusk),h:Le(Fe.horizonDusk),g:Le(Fe.sunGlowDusk)});H(this,"sunDay",Le(Fe.sun).multiplyScalar(2.9));H(this,"sunDusk",Le("#ffd5a6").multiplyScalar(2.4));this.canvas=e,this.renderer=new f3({canvas:e,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1,depth:!0}),this.renderer.toneMapping=ka,this.renderer.outputColorSpace=dr,this.renderer.autoClear=!1,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=vy,this.renderer.shadowMap.autoUpdate=!1,this.calm=matchMedia("(prefers-reduced-motion: reduce)").matches?.25:1,this.copyMat=new an({uniforms:{tColor:{value:null},tDepth:{value:null}},vertexShader:Us,fragmentShader:yR,depthTest:!0,depthWrite:!0,depthFunc:Yu});const i=new Je(new Qi(2,2),this.copyMat);i.frustumCulled=!1,this.copyScene.add(i),this.camera.layers.set(0),this.camera.layers.enable(af),this.camera.layers.enable(um),this.mainMask=this.camera.layers.mask}async init(e,i,s){performance.mark("shell:init");const l=this.renderer;this.applySky(0,58*Tn),this.scene.environment=gR(l),this.scene.environmentIntensity=.95,this.scene.add(mR()),e(.15),this.ripples=new uR(xo.minX,xo.minZ,xo.size),te.uRippleRegion.value.copy(this.ripples.region),te.uRipple.value=this.ripples.texture,this.caustics=new A3(xo.minX,xo.minZ,xo.size),te.uCaustic.value=this.caustics.texture,te.uCausticRegion.value.copy(this.caustics.region),this.water=new C3,this.floor=new L3,this.scene.add(this.water.mesh,this.floor.mesh),e(.3),this.shell=new G3,this.scene.add(this.shell.float);const u=await q3(i,s);if(this.disposed){u.dispose();return}this.orb=new Z3(u),this.scene.add(this.orb.group),this.school=new hR,this.scene.add(this.school.mesh),this.particles=new eR,this.scene.add(this.particles.snow,this.particles.bubbles),e(.5),this.sun=new ey(Le(Fe.sunLight),3),this.sun.castShadow=!0,this.sun.shadow.mapSize.setScalar(this.compact?1024:2048);const h=this.sun.shadow.camera;h.left=-4.2,h.right=4.2,h.top=4.2,h.bottom=-4.2,h.near=.5,h.far=40,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.03,this.sun.target.position.set(0,.4,-.4),this.scene.add(this.sun,this.sun.target);const d=new ey(Le(Fe.fillLight),.6);d.position.set(2.5,6,10);const p=new g3(Le("#c9d6ee"),Le("#0c2a63"),.3);this.scene.add(d,p);for(const m of[this.sun,d,p])m.layers.enableAll();this.post=new lR,this.maxDpr=Math.min(window.devicePixelRatio||1,this.compact?1.25:1.5),this.dpr=this.maxDpr,this.resize(),this.apply(0),e(.65),performance.mark("shell:compile"),this.school.mesh.visible=!0,await l.compileAsync(this.scene,this.camera),!this.disposed&&(performance.measure("shell compile","shell:compile"),e(.85),this.renderFrame(1/60,!0),performance.measure("shell init","shell:init"),this.ready=!0,e(1))}setProgress(e){this.target=Rm(e)}setPointer(e,i,s){Math.abs(e-this.mouse.x)+Math.abs(i-this.mouse.y)>1e-4&&(this.mouse.moved=1),this.mouse.x=e,this.mouse.y=i,this.mouse.inside=s}tap(){const e=this.waterHit();e&&this.ripples.drop(e.x,e.z,.34,.16)}setCard(e,i,s,l,u){this.cardRect={x:e,y:i,w:s,h:l,r:u}}resize(){const e=this.canvas.clientWidth||window.innerWidth,i=this.canvas.clientHeight||window.innerHeight;if(this.dpr=Math.min(this.dpr,Math.sqrt(225e4/(e*i))),this.bw===Math.floor(e*this.dpr)&&this.bh===Math.floor(i*this.dpr)&&this.w===e&&this.h===i)return;this.w=e,this.h=i,this.renderer.setPixelRatio(this.dpr),this.renderer.setSize(e,i,!1);const s=this.renderer.getDrawingBufferSize(new ce);this.bw=s.x,this.bh=s.y,this.sceneRT.setSize(s.x,s.y),this.hdrRT.setSize(s.x,s.y),this.water?.setSize(s.x,s.y),this.post?.setSize(s.x,s.y),this.card.setSize(s.x,s.y),this.camera.aspect=e/i,this.camera.updateProjectionMatrix()}applySky(e,i){const s=E3*Tn;te.uSunW.value.set(-Math.sin(s)*Math.cos(i),Math.sin(i),-Math.cos(s)*Math.cos(i));const l=te.uSunW.value.x/1.333,u=te.uSunW.value.z/1.333;te.uLightW.value.set(l,Math.sqrt(Math.max(.01,1-l*l-u*u)),u),te.uZenith.value.lerpColors(this.skyA.z,this.skyB.z,e),te.uSky.value.lerpColors(this.skyA.s,this.skyB.s,e),te.uHorizon.value.lerpColors(this.skyA.h,this.skyB.h,e),te.uSunGlow.value.lerpColors(this.skyA.g,this.skyB.g,e),te.uSunCol.value.lerpColors(this.sunDay,this.sunDusk,e)}apply(e){const i=xR(this.p,this.frame),s=this.time,l=this.calm;te.uTime.value=s*(.35+.65*l),this.applySky(i.dusk,i.sunElev),this.sun&&(this.sun.color.copy(te.uSunCol.value).multiplyScalar(1/2.9),this.sun.intensity=2.9,this.sun.position.copy(this.sun.target.position).addScaledVector(te.uSunW.value,16)),this.mouse.sx=pp(this.mouse.sx,this.mouse.x,2.6,e),this.mouse.sy=pp(this.mouse.sy,this.mouse.y,2.6,e);const u=this.w/this.h,h=oi(55*Tn,72*Tn,i.elev),d=(1-oi(.015,.22,this.p))*.25+this.mouse.sx*1.8*Tn*l+Math.sin(s*.21)*2.4*Tn*l*h,p=Math.min(i.elev,89*Tn)+this.mouse.sy*1.4*Tn*l;this.camT.set(0,i.ty,i.tz);const m=Math.tan(i.fov*Tn/2),_=u<=1.1,v=1.95/(m*u);let y=Math.max(i.dist,u<1.25?v:0);const S=_?4.16/m:4.04/(m*u);if(y+=Math.max(0,S-y)*(1-oi(.06,.22,this.p)),u<1.25){const Ut=Math.max(i.dist,4.1/u);y+=(Ut-y)*oi(.68,.93,this.p)}const E=oi(0,1,this.wake);y+=(1-E)*1.4*h;const T=Math.cos(p);this.camera.position.set(this.camT.x+T*Math.sin(d)*y,this.camT.y+Math.sin(p)*y,this.camT.z+T*Math.cos(d)*y),this.euler.set(-p,d,0,"YXZ"),this.camera.quaternion.setFromEuler(this.euler),this.camera.fov=i.fov;const M=this.w>=768||u>=1.5,x=_?i.lens:1,N=i.shiftX*this.w*x*(M?1:1-i.lens),L=this.h*((_?.15+.035*h:0)*(1-i.lens)+(M?0:.22*i.lens));this.camera.setViewOffset(this.w,this.h,N,L,this.w,this.h),this.camera.updateProjectionMatrix(),this.camera.updateMatrixWorld(),te.uCamW.value.copy(this.camera.position);const C=this.camera.position.y;this.submerged=oi(.4,-.6,C);const q=this.scanning&&this.p<.065?1:0,P=l<1?1:e*.85;this.scan===0&&q&&l===1&&this.ripples.ring(.19,.06),this.scan+=ay(q-this.scan,-P,P),te.uScan.value=oi(0,1,this.scan)*(1-oi(.03,.085,this.p)),this.shell.update(i.valve,s,l,i.waves),this.shell.float.updateMatrixWorld(!0),this.shell.hinge.getWorldPosition(te.uHingeW.value),te.uValveAng.value=i.valve;const z=1-oi(.27,.33,this.p),F=this.shell.float.position.y-vn.ys,R=(1-z)*(1-i.lens*.3),A=this.orb.group;A.position.set(0,i.orbY+F*z+Math.sin(s*.9)*.022*R*l,i.orbZ);const I=-(90*Tn+(i.elev-90*Tn)*i.rise);A.rotation.set(I,Math.sin(s*.37)*.05*R*l+Math.sin(s*.21)*.22*i.lens*l,Math.sin(s*.55)*.02*R*l,"YXZ"),A.updateMatrixWorld(!0),this.orb.centerWorld(this.tmp),te.uOrb.value.set(this.tmp.x,this.tmp.y,this.tmp.z,Fa);const rt=this.shell.float.position.y,it=Math.sqrt(ay(1-rt/Zy,.05,1)),vt=it*vn.rho,ht=it*vn.rho*1.02,X=vn.hingeZ+vn.c;this.water.uniforms.uHullE.value.set(0,X,vt,ht),this.ripples.setHull(0,X,vt,ht,!0),this.floor.setDepth(i.floor),te.uWaveAmp.value=i.waves,te.uUnderLight.value=1,te.uClarity.value=i.clarity,this.floor.uniforms.uCausticGain.value=1.45,this.orb.uniforms.uGlow.value=.32+.1*this.submerged+.12*i.lens,te.uProduct.value=Math.min(.92,.55*this.submerged+.45*i.lens),this.post.shaftsOn=C<1.2,this.post.shaftMat.uniforms.uShaftK.value=.084;const nt=this.post.finalMat.uniforms;nt.uPortOn.value=1-oi(.7,1.2,Math.abs(C)),nt.uFade.value=E;const Y=this.card.mat.uniforms,_t=this.cardRect,Mt=this.dpr;Y.uCardOn.value=i.lens,Y.uCard.value.set(_t.x*Mt,(this.h-_t.y-_t.h)*Mt,_t.w*Mt,_t.h*Mt),Y.uCardR.value=_t.r*Mt;{const Ut=this.tmp.set(te.uOrb.value.x,te.uOrb.value.y,te.uOrb.value.z).project(this.camera),Qt=(Ut.x+1)/2*this.bw,ne=(Ut.y+1)/2*this.bh,U=this.tmp2.set(0,1,0).applyQuaternion(this.camera.quaternion).multiplyScalar(Fa).add(new Q(te.uOrb.value.x,te.uOrb.value.y,te.uOrb.value.z)).project(this.camera);Y.uOrbPx.value.set(Qt,ne,Math.abs((U.y+1)/2*this.bh-ne))}return nt.uExposure.value=.87+.13*i.lens,nt.uCopyShade.value=i.copyShade,this.particles.setPixelScale(this.bh/(2*Math.tan(i.fov*Tn/2))),i}waterHit(){this.ray.setFromCamera(new ce(this.mouse.x,this.mouse.y),this.camera);const e=this.ray.ray.origin,i=this.ray.ray.direction;if(e.y<=.05||i.y>=-.001)return null;const s=-e.y/i.y;return this.tmp2.copy(e).addScaledVector(i,s)}events(e){const i=this.prevP,s=this.p;s>i&&(i<_o.open&&s>=_o.open&&this.onEvent?.("open"),i<_o.rise&&s>=_o.rise&&this.onEvent?.("rise"),i<_o.tilt&&s>=_o.tilt&&this.onEvent?.("tilt")),this.prevP=s;const l=this.frame.valve;this.ringAcc+=Math.abs(l-this.prevValve),this.prevValve=l,this.bobT+=e,this.bobT>2.3&&this.p<.62&&(this.bobT=0,this.ripples.ring(.1,.014)),this.ringAcc>16*Tn&&this.frame.elev>55*Tn&&(this.ripples.ring(.18,.06+Math.min(.08,this.ringAcc*.05)),this.ringAcc=0);const u=te.uOrb.value.y;(this.prevOrbY>0&&u<=0||this.prevOrbY<0&&u>=0)&&(this.ripples.drop(te.uOrb.value.x,te.uOrb.value.z,.62,u<=0?.32:.16),this.onEvent?.(u<=0?"splash":"surface"));const h=this.prevOrbY-u;if(u<.05&&u>-1.4&&h>0&&(this.tmp.set(te.uOrb.value.x,Math.min(u+.1,-.05),te.uOrb.value.z),this.particles.burst(this.tmp,Math.min(40,Math.round(h*220)),Fa*.9)),this.prevOrbY=u,this.wake>.6&&!this.introDrop&&(this.introDrop=!0,this.ripples.drop(2.1,.9,.3,.18)),this.mouse.inside&&this.mouse.moved>0&&this.p<.66){const d=this.waterHit();if(d){const p=d.distanceTo(this.hitPrev);p>.06&&(this.ripples.drop(d.x,d.z,.15,Math.min(.05,.012+p*.05)),this.hitPrev.copy(d))}}this.mouse.moved=Math.max(0,this.mouse.moved-e*4)}renderFrame(e,i=!1){const s=this.renderer;e=Math.min(e,.1),this.time+=e,this.ready&&(this.wake=Math.min(1,this.wake+e/1.8)),this.p=this.calm<1?this.target:pp(this.p,this.target,12,e),Math.abs(this.p-this.target)<1e-5&&(this.p=this.target);const l=this.apply(e);this.events(e);let u=null,h=null;this.mouse.inside&&l.fish>0&&(this.ray.setFromCamera(new ce(this.mouse.x,this.mouse.y),this.camera),u=this.rayO.copy(this.ray.ray.origin),h=this.rayD.copy(this.ray.ray.direction)),this.orb.centerWorld(this.tmp),this.school.update(e,i?1:l.fish,this.tmp,u,h),this.tmp.set(0,Fa+.38,0).applyMatrix4(this.orb.group.matrixWorld),this.particles.update(e,i?1:this.submerged,this.p>.7?this.tmp:null),this.ripples.step(s,2),te.uRipple.value=this.ripples.texture;const d=this.camera.position.y;(l.floor<15.5||d<1.2||i)&&this.caustics.render(s),s.shadowMap.needsUpdate=!0;const p=1|1<<cm,m=i||d>-.9&&l.elev<62*Tn;this.water.renderMirrors(s,this.scene,this.camera,m,i||d<.9,p),this.camera.layers.mask=this.mainMask,s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!1),s.render(this.scene,this.camera),s.setRenderTarget(this.hdrRT),s.clear(!0,!0,!1);const _=l.lens>.001||i?this.card.render(s,this.sceneRT.texture):this.sceneRT.texture;s.setRenderTarget(this.hdrRT),this.copyMat.uniforms.tColor.value=_,this.copyMat.uniforms.tDepth.value=this.sceneRT.depthTexture,s.render(this.copyScene,this.ortho),this.orb.update(this.camera,_,this.sceneRT.depthTexture,this.bw,this.bh,e),this.camera.layers.set(lm),s.render(this.scene,this.camera),this.camera.layers.mask=this.mainMask,this.viewProj.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse),this.invViewProj.copy(this.viewProj).invert(),this.post.render(s,this.hdrRT.texture,this.hdrRT.depthTexture,this.invViewProj)}adapt(e){this.frames++,!(this.frames<18)&&(this.slow=this.slow*.95+(e>1/47?1:0)*.05,this.slow>.6&&this.dpr>.65&&(this.dpr=Math.max(.65,this.dpr*.82),this.slow=0,this.frames=0,this.resize()))}tick(e){const i=this.last?(e-this.last)/1e3:.016666666666666666;this.last=e,this.renderFrame(i),this.adapt(i)}dispose(){this.disposed=!0,this.sceneRT.dispose(),this.hdrRT.dispose(),this.post?.dispose(),this.card.dispose(),this.ripples?.dispose(),this.caustics?.dispose(),this.renderer.dispose()}}function $y(){return ut.jsx("svg",{className:"mark",viewBox:"0 0 44 38",fill:"none","aria-hidden":!0,children:Array.from({length:9},(o,e)=>ut.jsx("path",{d:"M22 35Q15 16 22 2Q29 16 22 35",stroke:"currentColor",strokeWidth:"1.45",transform:`rotate(${(e-4)*13} 22 35) scale(1 ${1-Math.abs(e-4)*.055}) translate(0 ${-35/(1-Math.abs(e-4)*.055)+35})`},e))})}function MR({items:o,active:e,sound:i,onSound:s,onJump:l,onRemove:u}){const[h,d]=Be.useState(null),p=["Experience","Composition","Flacon"],m=[0,2,5],_=Be.useRef(null),v=()=>d(null),y=S=>{v(),l(S)};return Be.useEffect(()=>{if(!h)return;const S=T=>{T.key==="Escape"&&v()},E=T=>{_.current?.contains(T.target)||v()};return window.addEventListener("keydown",S),window.addEventListener("pointerdown",E),()=>{window.removeEventListener("keydown",S),window.removeEventListener("pointerdown",E)}},[h]),ut.jsxs("header",{ref:_,children:[ut.jsxs("button",{className:"brand",onClick:()=>y(0),"aria-label":"Étale home",children:[ut.jsx($y,{}),So]}),ut.jsx("nav",{"aria-label":"Sections",children:p.map((S,E)=>ut.jsx("button",{"aria-current":e===5?E===2:e===2?E===1:E===0,onClick:()=>y(Ga[m[E]].anchor),children:S},S))}),ut.jsxs("div",{className:"tools",children:[ut.jsxs("button",{className:"sound","aria-label":"Sound","aria-pressed":i,onClick:s,children:[ut.jsx("span",{"aria-hidden":!0,children:[6,12,18,9,15,7,11].map((S,E)=>ut.jsx("i",{style:{height:S,animationDelay:`${-E*.17}s`}},E))}),ut.jsxs("span",{children:["Sound ",i?"on":"off"]})]}),ut.jsxs("button",{className:"bag","aria-label":"Bag, "+o.length+" items","aria-expanded":h==="bag",onClick:()=>d(h==="bag"?null:"bag"),children:[ut.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":!0,children:ut.jsx("path",{d:"M4.5 7.5h15L21 21H3L4.5 7.5ZM9 10V6a3 3 0 0 1 6 0v4"})}),ut.jsx("span",{children:"Bag"})," ",o.length]}),ut.jsx("button",{className:"menu","aria-label":"Menu","aria-expanded":h==="menu",onClick:()=>d(h==="menu"?null:"menu"),children:ut.jsx("svg",{viewBox:"0 0 24 24",children:ut.jsx("path",{d:h==="menu"?"M4 4L20 20M20 4L4 20":"M2 8H22M2 16H22"})})})]}),h&&ut.jsx("div",{className:"panel","data-lenis-prevent":!0,children:h==="menu"?Ga.map(S=>ut.jsxs("button",{className:"index-link",onClick:()=>y(S.anchor),children:[ut.jsx("small",{children:S.num}),S.rail]},S.id)):ut.jsxs(ut.Fragment,{children:[ut.jsxs("div",{className:"bag-title",children:["Your bag (",o.length,")",ut.jsx("button",{onClick:v,"aria-label":"Close bag",children:"×"})]}),!o.length&&ut.jsx("p",{children:"Your bag is empty."}),Wu.map(S=>{const E=o.filter(T=>T===S.id).length;return E>0&&ut.jsxs("div",{className:"order",children:[ut.jsxs("span",{children:["Étale · ",S.label," × ",E]}),"€",E*S.price,ut.jsx("button",{onClick:()=>u(S.id),"aria-label":"Remove one "+S.label,children:"−"})]},S.id)}),!!o.length&&ut.jsxs("p",{children:["Subtotal · €",Wu.reduce((S,E)=>S+o.filter(T=>T===E.id).length*E.price,0)]}),ut.jsx("button",{className:"primary",onClick:()=>y(1),children:"View flacon ↗"}),ut.jsx("small",{children:"Concept store · Checkout unavailable"})]})})]})}function ER({active:o,onJump:e}){return ut.jsx("nav",{className:"rail","aria-label":"Chapters",children:Ga.map((i,s)=>ut.jsxs("button",{"aria-current":o===s?"step":void 0,"aria-label":i.rail,onClick:()=>e(i.anchor),children:[ut.jsx("span",{children:i.num}),ut.jsx("i",{}),ut.jsx("b",{children:i.rail})]},i.id))})}const bR=Be.forwardRef(function(e,i){return ut.jsxs("div",{className:"cue",ref:i,children:[ut.jsx("i",{}),"Scroll to explore"]})}),TR=Be.forwardRef(function(e,i){return ut.jsxs("div",{className:"depth",ref:i,"aria-hidden":!0,children:[ut.jsx("svg",{viewBox:"0 0 52 24",fill:"none",stroke:"currentColor",children:[0,5,10].map(s=>ut.jsx("path",{d:`M0 ${7+s} q6 -6 13 0 t13 0 t13 0 t13 0`},s))}),ut.jsx("span",{"data-l":!0,children:"Above the surface"}),ut.jsx("strong",{"data-v":!0,children:"0.0 m"})]})}),AR=Be.forwardRef(function({scan:e,toggle:i},s){return ut.jsxs("div",{className:"scope",ref:s,children:[ut.jsxs("svg",{viewBox:"-250 -250 500 500",className:"dial",stroke:"currentColor",fill:"none","aria-hidden":!0,children:[ut.jsx("circle",{r:"219",opacity:".32",strokeWidth:".55"}),ut.jsx("circle",{r:"235",strokeDasharray:"1 5.15",opacity:".5",strokeWidth:"2"}),ut.jsx("circle",{r:"219",strokeDasharray:"50 294",strokeWidth:"2",transform:"rotate(18)"}),ut.jsx("circle",{className:"sweep",r:"229",strokeDasharray:"85 634",strokeWidth:"1.2"}),[0,90,180,270].map(l=>ut.jsx("path",{transform:`rotate(${l})`,d:"M0 -213V-243M-4 -235H4"},l))]}),ut.jsxs("div",{className:"probe",children:[ut.jsxs("svg",{viewBox:"0 0 80 48",fill:"none","aria-hidden":!0,children:[ut.jsx("circle",{cx:"6",cy:"6",r:"5",stroke:"currentColor"}),ut.jsx("circle",{cx:"6",cy:"6",r:"2",fill:"currentColor"}),ut.jsx("path",{d:"M10 10L47 47H80",stroke:"currentColor"})]}),ut.jsxs("button",{onClick:i,"aria-pressed":e,children:[ut.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":!0,children:ut.jsx("path",{d:"M3 9V4H8M16 4H21V9M3 15V20H8M16 20H21V15M2 12H22"})}),e?"End scan":"Scan shell"]})]})]})});function wR({progress:o,ready:e}){return ut.jsxs("div",{className:"prelude","aria-hidden":e,children:[ut.jsx($y,{}),ut.jsx("strong",{children:So}),ut.jsx("div",{children:ut.jsx("i",{style:{transform:`scaleX(${o})`}})}),ut.jsxs("small",{children:["Loading ocean · ",Math.round(o*100),"%"]})]})}function tS(){return ut.jsxs("svg",{className:"signature",viewBox:"0 0 474 118",role:"img","aria-label":"Étale",children:[ut.jsx("defs",{children:ut.jsxs("linearGradient",{id:"ice",x1:"0",y1:"0",x2:".24",y2:"1",children:[ut.jsx("stop",{stopColor:"white"}),ut.jsx("stop",{offset:".65",stopColor:"#eefbff"}),ut.jsx("stop",{offset:"1",stopColor:"#99dfff"})]})}),ut.jsx("path",{stroke:"url(#ice)",fill:"none",strokeWidth:"9",d:"M0 31H76M0 72H68M0 113H76M34 16L52 4M94 31H185M139 31V117M185 116L234 35L282 116M305 27V113H376M395 31H473M395 72H464M395 113H473"})]})}function RR({refs:o,onDiscover:e}){return Ga.slice(0,5).map((i,s)=>ut.jsxs("div",{ref:l=>{o.current[s]=l},className:"copy","data-scene":i.id,style:{visibility:s?"hidden":"visible"},children:[ut.jsxs("small",{className:"kicker",children:[ut.jsx("i",{}),i.eyebrow]}),s===0?ut.jsxs(ut.Fragment,{children:[ut.jsx(tS,{}),ut.jsx("h2",{children:"The hush between tides."}),ut.jsx("p",{children:i.body}),ut.jsxs("button",{className:"primary",onClick:e,children:["Begin descent",ut.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":!0,children:ut.jsx("path",{d:"M12 3V21M4 13L12 21L20 13"})})]})]}):ut.jsxs(ut.Fragment,{children:[ut.jsxs("h2",{children:[i.line1,ut.jsx("br",{}),ut.jsx("span",{children:i.line2})]}),ut.jsx("p",{children:i.body})]}),i.id==="notes"&&ut.jsx("dl",{className:"notes",children:fE.map(l=>ut.jsxs("div",{children:[ut.jsx("dt",{children:l.tier}),ut.jsx("dd",{children:l.value})]},l.tier))})]},i.id))}const CR=Be.forwardRef(function({contentRef:e,onAdd:i},s){const[l,u]=Be.useState(Wu[0]),[h,d]=Be.useState(!1);return ut.jsx("section",{ref:s,className:"product","aria-label":"Étale Eau de Parfum",style:{visibility:"hidden"},children:ut.jsxs("div",{ref:e,className:"product-inside",style:{opacity:0},children:[ut.jsx("small",{className:"crystal",children:"01   /   Refillable crystal sphere"}),ut.jsxs("div",{className:"details",children:[ut.jsxs("small",{className:"kicker",children:[ut.jsx("i",{}),"N°01   /   Eau de parfum"]}),ut.jsx(tS,{}),ut.jsx("p",{children:"Sea spray and white orris over warm driftwood. Mineral and luminous, worn close to the skin."}),ut.jsx("dl",{className:"accords",children:hE.map(p=>ut.jsxs("div",{children:[ut.jsx("dt",{children:p.name}),ut.jsx("dd",{children:ut.jsx("i",{style:{width:p.share+"%"}})}),ut.jsxs("dd",{children:[p.share,"%"]})]},p.name))}),ut.jsx("div",{className:"sizes",role:"group","aria-label":"Size",children:Wu.map(p=>ut.jsxs("button",{"aria-pressed":p===l,onClick:()=>{u(p),d(!1)},children:[ut.jsx("span",{children:p.label}),"€",p.price]},p.id))}),ut.jsxs("button",{className:"primary",onClick:()=>{i(l.id),d(!0),window.setTimeout(()=>d(!1),1800)},children:[ut.jsx("span",{"aria-live":"polite",children:h?"Added to bag ✓":"Add to bag"}),"€",l.price]}),ut.jsx("small",{className:"disclaimer",children:"Concept store · Checkout unavailable"})]})]})})});class DR extends Be.Component{constructor(){super(...arguments);H(this,"state",{failed:!1})}static getDerivedStateFromError(){return{failed:!0}}componentDidCatch(i){console.error("[etale]",i)}render(){return this.state.failed?ut.jsx(eS,{}):this.props.children}}function eS(){return ut.jsxs("div",{className:"fixed inset-0 z-[60] flex flex-col items-center justify-center gap-4 bg-[#081634] p-8 text-center",children:[ut.jsx("span",{className:"display text-[26px] tracking-[0.4em]",children:So}),ut.jsx("p",{className:"max-w-sm text-copy text-pearl/75",children:"This experience needs WebGL 2. Please open it in a current version of Chrome, Edge, Safari or Firefox."})]})}function UR(){return ut.jsx(DR,{children:ut.jsx(LR,{})})}function LR(){const o=Be.useRef(null),e=Be.useRef([]),i=Be.useRef(null),s=Be.useRef(null),l=Be.useRef(null),u=Be.useRef(null),h=Be.useRef(null),d=Be.useRef(null),[p,m]=Be.useState(!1),[_,v]=Be.useState(0),[y,S]=Be.useState(!1),[E,T]=Be.useState(!1),[M,x]=Be.useState(0),[N,L]=Be.useState([]),[C,q]=Be.useState(!1),P=Be.useMemo(()=>new lE,[]),z=Be.useRef(null),F=Be.useCallback(R=>{const A=document.documentElement.scrollHeight-window.innerHeight,I=R*A;d.current?d.current.scrollTo(I,{duration:.85+Math.abs(I-window.scrollY)/Math.max(1,A)*1.45,easing:rt=>rt*rt*(3-2*rt)}):window.scrollTo({top:I,behavior:"instant"})},[]);return Be.useEffect(()=>{const R=o.current,A=document.createElement("canvas");A.setAttribute("role","img"),A.setAttribute("aria-label",`${So}: a crystal flacon in an iridescent scallop, floating on sunlit water`),R.appendChild(A);let I;try{I=new SR(A)}catch(yt){console.warn("[etale] WebGL unavailable",yt),T(!0),A.remove();return}l.current=I,I.onEvent=yt=>{yt==="open"&&P.chime(),yt==="splash"&&P.bubbles()};const it=matchMedia("(prefers-reduced-motion: reduce)").matches?null:new oE({lerp:.135,smoothWheel:!0,wheelMultiplier:1});d.current=it;const vt=()=>Math.max(1,document.documentElement.scrollHeight-window.innerHeight),ht=()=>(it?it.scroll:window.scrollY)/vt();let X=!0,nt=0,Y=-1,_t=-1,Mt=-1,Ut="",Qt=-1;const ne=s.current,U=ne?.querySelector("[data-v]"),k=ne?.querySelector("[data-l]"),dt=yt=>{if(nt=requestAnimationFrame(dt),it?.raf(yt),I.setProgress(ht()),!I.ready)return;I.tick(yt);const bt=I.p,ge=Mt!==bt;if(Mt=bt,z.current&&ge&&(z.current.style.opacity=String(Math.max(0,1-bt/.085)),z.current.inert=bt>.035,bt>.035&&I.scanning&&(I.scanning=!1,m(!1))),ge)for(let wt=0;wt<5;wt++){const ie=e.current[wt];if(!ie)continue;const{a:qt,y:O}=Q_(Ga[wt],bt);!qt&&ie.style.visibility==="hidden"||(ie.inert=qt<.45,ie.style.opacity=qt.toFixed(3),ie.style.transform=`translate3d(0, ${O.toFixed(1)}px, 0)`,ie.style.visibility=qt<.002?"hidden":"visible")}const K=u.current,Ye=I.frame.lens;if(K&&(Qt!==Ye||Ye>0&&ge)){if(Qt=Ye,R.style.setProperty("--shade",String(1-Ye)),K.style.visibility=Ye>.001?"visible":"hidden",K.style.transform=`scale(${(.94+.06*Ye).toFixed(4)})`,Ye>.001){const ie=K.getBoundingClientRect();I.setCard(ie.left,ie.top,ie.width,ie.height,22)}const wt=Q_(Ga[5],bt);h.current&&(h.current.style.opacity=wt.a.toFixed(3),h.current.style.transform=`translate3d(0, ${(wt.y*.6).toFixed(1)}px, 0)`,h.current.inert=wt.a<.5)}if(ge&&i.current&&(i.current.style.opacity=String(Math.max(0,1-bt/.06))),s.current){const wt=I.camera.position.y,ie=wt.toFixed(1);ie!==Ut&&(Ut=ie,U&&(U.textContent=`${Math.abs(wt).toFixed(1)} m`),k&&(k.textContent=wt>=0?"Above the surface":"Below the surface"))}Math.abs(I.submerged-_t)>.01&&(_t=I.submerged,P.setUnder(I.submerged));const $t=dE(bt);$t!==Y&&(Y=$t,x($t))};nt=requestAnimationFrame(dt),I.init(v,So,cE).then(()=>{if(!X)return;S(!0);const bt=new URLSearchParams(location.search).get("p");if(bt){const ge=Math.min(1,Math.max(0,parseFloat(bt)));window.scrollTo(0,ge*vt()),it?.scrollTo(ge*vt(),{immediate:!0}),I.p=I.target=ge}}).catch(yt=>{console.error(yt),X&&T(!0)});const ct=()=>{if(Qt=-1,I.resize(),!I.ready)return;const yt=I.target*vt();it?(it.resize(),it.scrollTo(yt,{immediate:!0})):window.scrollTo(0,yt)},Tt=yt=>{const bt=A.getBoundingClientRect();I.setPointer((yt.clientX-bt.left)/bt.width*2-1,-((yt.clientY-bt.top)/bt.height*2-1),yt.pointerType==="mouse"||yt.pointerType==="pen"||yt.buttons>0)},Ct=()=>I.setPointer(0,0,!1),Lt=yt=>{yt.target?.closest("button,a,[data-hot]")||(Tt(yt),I.tap())};return window.addEventListener("resize",ct),window.addEventListener("pointermove",Tt),window.addEventListener("pointerdown",Lt),document.documentElement.addEventListener("pointerleave",Ct),()=>{X=!1,cancelAnimationFrame(nt),window.removeEventListener("resize",ct),window.removeEventListener("pointermove",Tt),window.removeEventListener("pointerdown",Lt),document.documentElement.removeEventListener("pointerleave",Ct),it?.destroy(),d.current=null,l.current=null,I.dispose(),A.remove()}},[P]),ut.jsxs(ut.Fragment,{children:[ut.jsx("div",{ref:o,className:"stage"}),ut.jsx("main",{className:"relative z-0",style:{height:`${uE}vh`},children:ut.jsxs("h1",{className:"sr-only",children:[So," — Eau de Parfum N°01. A crystal flacon kept in a scallop shell."]})}),ut.jsx(AR,{ref:z,scan:p,toggle:()=>{l.current&&(l.current.scanning=!p,m(!p))}}),ut.jsx(MR,{items:N,active:M,sound:C,onSound:()=>q(P.toggle()),onJump:F,onRemove:R=>L(A=>A.filter((I,rt)=>rt!==A.indexOf(R)))}),ut.jsx(ER,{active:M,onJump:F}),ut.jsx(RR,{refs:e,onDiscover:()=>F(Ga[1].anchor)}),ut.jsx(CR,{ref:u,contentRef:h,onAdd:R=>L(A=>[...A,R])}),ut.jsx(bR,{ref:i}),ut.jsx(TR,{ref:s}),E&&ut.jsx(eS,{}),ut.jsx(wR,{progress:_,ready:y||E})]})}j1.createRoot(document.getElementById("root")).render(ut.jsx(Be.StrictMode,{children:ut.jsx(UR,{})}));
