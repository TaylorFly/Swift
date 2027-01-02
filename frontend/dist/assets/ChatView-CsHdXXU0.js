var Ra=Object.defineProperty;var Di=t=>{throw TypeError(t)};var Na=(t,e,n)=>e in t?Ra(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var te=(t,e,n)=>Na(t,typeof e!="symbol"?e+"":e,n),Ca=(t,e,n)=>e.has(t)||Di("Cannot "+n);var Mi=(t,e,n)=>e.has(t)?Di("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,n);var xt=(t,e,n)=>(Ca(t,e,"access private method"),n);import{r as w,a as xe,j as a,I as J,B as W,b as Gn,c as La,T as Ia}from"./index-DBd0gEzD.js";function zi(t,e){return{id:String(t),title:e||"新对话",messages:[],lastEventId:0}}function Pi(t,e,n=!0){const i=Number(e.id)||0;if(i&&i<=t.lastEventId)return;i&&(t.lastEventId=i);const r=e.payload||"",o=Date.parse(e.at)||Date.now(),l={id:i,type:e.type,source:e.source,at:o,content:r},c=t.messages.at(-1);switch(e.type){case"browser_preview":{if(!/^\d+\/\d+\/\d+$/.test(r))return;const[p,m,h]=r.split("/"),d=t.frame;if(d&&(BigInt(p)<BigInt(d.job)||p===d.job&&(+m<+d.epoch||m===d.epoch&&+h<=+d.seq)))return;t.frame={job:p,epoch:m,seq:h},t.pending=!0;return}case"user":{const p=t.messages.find(m=>m.type==="user"&&(i&&m.id===i||m.optimistic&&e.source!=="cron"));if(p){Object.assign(p,{id:i,at:o,optimistic:!1});return}t.pending=n;break}case"tool_call":{if(t.pending=n,r==="browser_close: {}"&&(t.frame=null),e.browser)return;const p=r.indexOf(": ");l.name=p<0?r:r.slice(0,p),p>=0&&(l.args=r.slice(p+2));break}case"tool_result":if(e.browser&&(!r.startsWith("ERROR:")||r.startsWith("ERROR: USER_REQUIRED")))return;if(!e.browser&&(c==null?void 0:c.type)==="tool_call"&&c.result===void 0){c.result=r,c.duration=Math.max(0,o-c.at);return}l.name=e.browser?"浏览器":"工具结果",l.result=r;break;case"answer":case"error":t.frame=null,t.pending=!1;break;default:return}t.messages.push(l)}function Oa(t){const e=[];for(let n=0;n<t.length;n++){const i=t[n];if(i.type==="tool_call"||i.type==="tool_result"){const r=e.at(-1);(r==null?void 0:r.type)==="tools"?r.items.push({message:i,index:n}):e.push({type:"tools",startIndex:n,items:[{message:i,index:n}]})}else e.push({type:"message",index:n,message:i})}return e}function Da(){const[t,e]=w.useState([]),[n,i]=w.useState(""),r=t.find(T=>T.id===n)||null,[o,l]=w.useState(""),[c,p]=w.useState(!0),[m,h]=w.useState(!1),d=w.useRef(new Map);w.useEffect(()=>()=>{for(const T of d.current.values())T.abort();d.current.clear()},[]);function S(T,k){T.status===401?location.replace("/login"):l(k+"："+T.message)}w.useEffect(()=>{let T=!1;return xe.bots.list().then(k=>{if(T)return;const _=(k||[]).map(y=>zi(y.id,y.name));e(_)}).catch(k=>S(k,"加载列表失败")).finally(()=>p(!1)),()=>{T=!0}},[]),w.useEffect(()=>{for(const[y,j]of d.current)y!==r&&!y.pending&&(j.abort(),d.current.delete(y));if(!r||d.current.has(r))return;const{id:T}=r,k=new AbortController;d.current.set(r,k);async function _(){if(!r.ready){try{const y=await xe.bots.history(T);if(k.signal.aborted)return;for(const j of y||[])Pi(r,j,!1)}catch(y){if(k.signal.aborted||(S(y,"加载历史失败"),y.status===401))return}r.ready=!0,e(y=>[...y])}for(;!k.signal.aborted;){try{await xe.stream(T,y=>{k.signal.aborted||(Pi(r,y),e(j=>[...j]))},k.signal,{afterId:r.lastEventId,onOpen(){r.disconnected&&(r.disconnected=!1,e(y=>[...y]))}})}catch(y){if(y.status===401)return S(y)}if(k.signal.aborted)return;r.frame=null,r.disconnected=!0,e(y=>[...y]),await new Promise(y=>setTimeout(y,2e3))}}_()},[r,t]);async function f(T){h(!0);try{const{id:k}=await xe.bots.create(T),_=zi(k,T);return _.ready=!0,e(y=>[_,...y]),i(_.id),l(""),_}catch(k){throw k.status===401&&S(k),k}finally{h(!1)}}async function x(T){var k;try{await xe.bots.remove(T.id)}catch(_){if(_.status!==404)return S(_,"删除失败")}(k=d.current.get(T))==null||k.abort(),d.current.delete(T),e(_=>_.filter(y=>y!==T))}async function v(T){let k=r;if(!k)try{k=await f(T.slice(0,20))}catch(y){return S(y,"新建失败")}const _={type:"user",content:T,at:Date.now(),optimistic:!0};k.messages.push(_),k.pending=!0,l(""),e(y=>[...y]);try{const y=await xe.sendMessage(k.id,T);y!=null&&y.id&&(_.id=Number(y.id),_.optimistic=!1)}catch(y){_.optimistic&&(_.optimistic=!1,_.failed=!0,k.pending=!1,e(j=>[...j])),S(y,"发送失败")}}return{sessions:t,active:r,notice:o,creating:m,loading:c||!!(r&&!r.ready),create:f,remove:x,send:v,select(T){i(T?T.id:""),l("")},stop(){xe.bots.stop(r.id).catch(T=>S(T,"停止失败"))}}}/*! @license DOMPurify 3.5.1 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.5.1/LICENSE */function $i(t,e){(e==null||e>t.length)&&(e=t.length);for(var n=0,i=Array(e);n<e;n++)i[n]=t[n];return i}function Ma(t,e){var n=t==null?null:typeof Symbol<"u"&&t[Symbol.iterator]||t["@@iterator"];if(Array.isArray(t)&&(n==null||n===(typeof Symbol<"u"&&[][Symbol.iterator])||n===[]["@@iterator"]))return t;if(n!=null){var i,r,o,l,c=[],p=!0,m=!1;try{if(o=(n=n.call(t)).next,e!==0)for(;!(p=(i=o.call(n)).done)&&(c.push(i.value),c.length!==e);p=!0);}catch(h){m=!0,r=h}finally{try{if(!p&&n.return!=null&&(l=n.return(),Object(l)!==l))return}finally{if(m)throw r}}return c}}function za(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */function Pa(t,e){return Ma(t,e)||$a(t,e)||za()}function $a(t,e){if(t){if(typeof t=="string")return $i(t,e);var n={}.toString.call(t).slice(8,-1);return n==="Object"&&t.constructor&&(n=t.constructor.name),n==="Map"||n==="Set"?Array.from(t):n==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?$i(t,e):void 0}}const wr=Object.entries,Ba=Object.keys,Bi=Object.setPrototypeOf,Ua=Object.isFrozen,yr=Object.getPrototypeOf,vr=Object.getOwnPropertyDescriptor;let me=Object.freeze,pe=Object.seal,Ye=Object.create,Sr=typeof Reflect<"u"&&Reflect,cn=Sr.apply,Zn=Sr.construct;me||(me=function(e){return e});pe||(pe=function(e){return e});cn||(cn=function(e,n){for(var i=arguments.length,r=new Array(i>2?i-2:0),o=2;o<i;o++)r[o-2]=arguments[o];return e.apply(n,r)});Zn||(Zn=function(e){for(var n=arguments.length,i=new Array(n>1?n-1:0),r=1;r<n;r++)i[r-1]=arguments[r];return new e(...i)});const ye=le(Array.prototype.forEach),Fa=le(Array.prototype.lastIndexOf),Ui=le(Array.prototype.pop),Ct=le(Array.prototype.push),Fi=le(Array.prototype.slice),qa=le(Array.prototype.splice),_t=Array.isArray,On=ei(Set),Dn=le(Set.prototype.add),Lt=le(Set.prototype.has),Ha=le(Set.prototype.delete),Wa=ei(Map),qi=le(Map.prototype.get),Hi=le(Map.prototype.set),qe=le(String.prototype.toLowerCase),Mn=le(String.prototype.toString),Ga=le(String.prototype.match),It=le(String.prototype.replace),zn=le(String.prototype.indexOf),Za=le(String.prototype.trim),Ya=le(Number.prototype.toString),Va=le(Boolean.prototype.toString),Wi=typeof BigInt>"u"?null:le(BigInt.prototype.toString),Gi=typeof Symbol>"u"?null:le(Symbol.prototype.toString),ke=le(Object.prototype.hasOwnProperty),Ot=le(Object.prototype.toString),Xa=RegExp.prototype.test,fe=function(e,n){return e instanceof RegExp&&(e.lastIndex=0),cn(Xa,e,[n])},Oe=ei(TypeError);function le(t){return function(e){for(var n=arguments.length,i=new Array(n>1?n-1:0),r=1;r<n;r++)i[r-1]=arguments[r];return cn(t,e,i)}}function ei(t){return function(){for(var e=arguments.length,n=new Array(e),i=0;i<e;i++)n[i]=arguments[i];return Zn(t,n)}}function X(t,e){let n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:qe;if(Bi&&Bi(t,null),!_t(e))return t;let i=e.length;for(;i--;){let r=e[i];if(typeof r=="string"){const o=n(r);o!==r&&(Ua(e)||(e[i]=o),r=o)}t[r]=!0}return t}function Ka(t){for(let e=0;e<t.length;e++)ke(t,e)||(t[e]=null);return t}function un(t){const e=Ye(null);for(const i of wr(t)){var n=Pa(i,2);const r=n[0],o=n[1];ke(t,r)&&(_t(o)?e[r]=Ka(o):o&&typeof o=="object"&&o.constructor===Object?e[r]=un(o):e[r]=o)}return e}function zt(t){const e=Ye(null),n=Ba(t);let i=n.length;for(;i--;)e[n[i]]=t[n[i]];return e}function Qa(t){switch(typeof t){case"string":return t;case"number":return Ya(t);case"boolean":return Va(t);case"bigint":return Wi?Wi(t):"0";case"symbol":return Gi?Gi(t):"Symbol()";case"undefined":return Ot(t);case"function":case"object":{if(t===null)return Ot(t);const e=t,n=Ae(e,"toString");if(typeof n=="function"){const i=n(e);return typeof i=="string"?i:Ot(i)}return Ot(t)}default:return Ot(t)}}function Ae(t,e){for(;t!==null;){const i=vr(t,e);if(i){if(i.get)return le(i.get);if(typeof i.value=="function")return le(i.value)}t=yr(t)}function n(){return null}return n}function Ja(t,e){for(;t!==null;){const n=vr(t,e);if(n)return n.get?le(n.get):null;t=yr(t)}return null}function es(t){if(!t)return!1;try{return fe(t,""),!0}catch{return!1}}const Zi=me(["a","abbr","acronym","address","area","article","aside","audio","b","bdi","bdo","big","blink","blockquote","body","br","button","canvas","caption","center","cite","code","col","colgroup","content","data","datalist","dd","decorator","del","details","dfn","dialog","dir","div","dl","dt","element","em","fieldset","figcaption","figure","font","footer","form","h1","h2","h3","h4","h5","h6","head","header","hgroup","hr","html","i","img","input","ins","kbd","label","legend","li","main","map","mark","marquee","menu","menuitem","meter","nav","nobr","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","shadow","slot","small","source","spacer","span","strike","strong","style","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","track","tt","u","ul","var","video","wbr"]),Pn=me(["svg","a","altglyph","altglyphdef","altglyphitem","animatecolor","animatemotion","animatetransform","circle","clippath","defs","desc","ellipse","filter","font","g","glyph","glyphref","hkern","image","line","lineargradient","marker","mask","metadata","mpath","path","pattern","polygon","polyline","radialgradient","rect","stop","style","switch","symbol","text","textpath","title","tref","tspan","view","vkern"]),$n=me(["feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence"]),ts=me(["animate","color-profile","cursor","discard","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","foreignobject","hatch","hatchpath","mesh","meshgradient","meshpatch","meshrow","missing-glyph","script","set","solidcolor","unknown","use"]),Bn=me(["math","menclose","merror","mfenced","mfrac","mglyph","mi","mlabeledtr","mmultiscripts","mn","mo","mover","mpadded","mphantom","mroot","mrow","ms","mspace","msqrt","mstyle","msub","msup","msubsup","mtable","mtd","mtext","mtr","munder","munderover","mprescripts"]),ns=me(["maction","maligngroup","malignmark","mlongdiv","mscarries","mscarry","msgroup","mstack","msline","msrow","semantics","annotation","annotation-xml","mprescripts","none"]),Yi=me(["#text"]),Vi=me(["accept","action","align","alt","autocapitalize","autocomplete","autopictureinpicture","autoplay","background","bgcolor","border","capture","cellpadding","cellspacing","checked","cite","class","clear","color","cols","colspan","command","commandfor","controls","controlslist","coords","crossorigin","datetime","decoding","default","dir","disabled","disablepictureinpicture","disableremoteplayback","download","draggable","enctype","enterkeyhint","exportparts","face","for","headers","height","hidden","high","href","hreflang","id","inert","inputmode","integrity","ismap","kind","label","lang","list","loading","loop","low","max","maxlength","media","method","min","minlength","multiple","muted","name","nonce","noshade","novalidate","nowrap","open","optimum","part","pattern","placeholder","playsinline","popover","popovertarget","popovertargetaction","poster","preload","pubdate","radiogroup","readonly","rel","required","rev","reversed","role","rows","rowspan","spellcheck","scope","selected","shape","size","sizes","slot","span","srclang","start","src","srcset","step","style","summary","tabindex","title","translate","type","usemap","valign","value","width","wrap","xmlns"]),Un=me(["accent-height","accumulate","additive","alignment-baseline","amplitude","ascent","attributename","attributetype","azimuth","basefrequency","baseline-shift","begin","bias","by","class","clip","clippathunits","clip-path","clip-rule","color","color-interpolation","color-interpolation-filters","color-profile","color-rendering","cx","cy","d","dx","dy","diffuseconstant","direction","display","divisor","dominant-baseline","dur","edgemode","elevation","end","exponent","fill","fill-opacity","fill-rule","filter","filterunits","flood-color","flood-opacity","font-family","font-size","font-size-adjust","font-stretch","font-style","font-variant","font-weight","fx","fy","g1","g2","glyph-name","glyphref","gradientunits","gradienttransform","height","href","id","image-rendering","in","in2","intercept","k","k1","k2","k3","k4","kerning","keypoints","keysplines","keytimes","lang","lengthadjust","letter-spacing","kernelmatrix","kernelunitlength","lighting-color","local","marker-end","marker-mid","marker-start","markerheight","markerunits","markerwidth","maskcontentunits","maskunits","max","mask","mask-type","media","method","mode","min","name","numoctaves","offset","operator","opacity","order","orient","orientation","origin","overflow","paint-order","path","pathlength","patterncontentunits","patterntransform","patternunits","pointer-events","points","preservealpha","preserveaspectratio","primitiveunits","r","rx","ry","radius","refx","refy","repeatcount","repeatdur","restart","result","rotate","scale","seed","shape-rendering","slope","specularconstant","specularexponent","spreadmethod","startoffset","stddeviation","stitchtiles","stop-color","stop-opacity","stroke-dasharray","stroke-dashoffset","stroke-linecap","stroke-linejoin","stroke-miterlimit","stroke-opacity","stroke","stroke-width","style","surfacescale","systemlanguage","tabindex","tablevalues","targetx","targety","transform","transform-origin","text-anchor","text-decoration","text-orientation","text-rendering","textlength","type","u1","u2","unicode","values","vector-effect","viewbox","visibility","version","vert-adv-y","vert-origin-x","vert-origin-y","width","word-spacing","wrap","writing-mode","xchannelselector","ychannelselector","x","x1","x2","xmlns","y","y1","y2","z","zoomandpan"]),Xi=me(["accent","accentunder","align","bevelled","close","columnalign","columnlines","columnspacing","columnspan","denomalign","depth","dir","display","displaystyle","encoding","fence","frame","height","href","id","largeop","length","linethickness","lquote","lspace","mathbackground","mathcolor","mathsize","mathvariant","maxsize","minsize","movablelimits","notation","numalign","open","rowalign","rowlines","rowspacing","rowspan","rspace","rquote","scriptlevel","scriptminsize","scriptsizemultiplier","selection","separator","separators","stretchy","subscriptshift","supscriptshift","symmetric","voffset","width","xmlns"]),an=me(["xlink:href","xml:id","xlink:title","xml:space","xmlns:xlink"]),is=pe(/{{[\w\W]*|^[\w\W]*}}/g),rs=pe(/<%[\w\W]*|^[\w\W]*%>/g),as=pe(/\${[\w\W]*/g),Ki=pe(/{{|}}|\${|<%|%>/),ss=pe(/[^\t\n\f\r ]/),Qi=pe(/\u0000/g),os=pe(/^data-[\-\w.\u00B7-\uFFFF]+$/),ls=pe(/^aria-[\-\w]+$/),Ji=pe(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),cs=pe(/^(?:\w+script|data):/i),us=pe(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),ps=pe(/^html$/i),ds=pe(/^[a-z][.\w]*(-[.\w]+)+$/i),Fn=pe(/<[/\w!]/g),hs=pe(/<[/\w]/g),fs=pe(/<[/\w]|^-?>|--!?>|<!-$/g),ms=pe(/<\/no(script|embed|frames)/i),er=pe(/\/>/i),gs=pe(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i),xs=pe(/^[\r\n\t ]+/),oe={element:1,text:3,processingInstruction:7,comment:8,document:9,documentFragment:11},bs=me(X({},["style","script","xmp","iframe","noembed","noframes","plaintext","noscript"])),_s=me(X({},["textarea","title"])),ks=me(X({},["area","base","basefont","bgsound","br","col","embed","frame","hr","img","input","keygen","link","meta","param","source","track","wbr"])),ws=function(){return typeof window>"u"?null:window},ys=function(e,n){if(typeof e!="object"||typeof e.createPolicy!="function")return null;let i=null;const r="data-tt-policy-suffix";n&&n.hasAttribute(r)&&(i=n.getAttribute(r));const o="dompurify"+(i?"#"+i:"");try{return e.createPolicy(o,{createHTML(l){return l},createScriptURL(l){return l}})}catch{return console.warn("TrustedTypes policy "+o+" could not be created."),null}},tr=function(){return{afterSanitizeAttributes:[],afterSanitizeElements:[],afterSanitizeShadowDOM:[],beforeSanitizeAttributes:[],beforeSanitizeElements:[],beforeSanitizeShadowDOM:[],uponSanitizeAttribute:[],uponSanitizeElement:[],uponSanitizeShadowNode:[]}},Ge=function(e,n,i,r){return ke(e,n)&&_t(e[n])?X(r.base?zt(r.base):{},e[n],r.transform):i},qn=function(e,n,i){const r=ke(e,n)?e[n]:void 0;return r&&typeof r=="object"?un(r):i};function Tr(){let t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:ws();const e=A=>Tr(A);if(e.version="3.5.1",e.removed=[],!t||!t.document||t.document.nodeType!==oe.document||!t.Element)return e.isSupported=!1,e;let n=t.document;const i=n,r=i.currentScript,o=t.HTMLTemplateElement,l=t.Node,c=t.Element,p=t.NodeFilter,m=t.DOMParser,h=t.MutationObserver,d=t.trustedTypes,S=c.prototype,f=Ae(S,"remove"),x=Ae(S,"removeChild"),v=Ae(S,"removeAttributeNode"),T=Ae(S,"nextSibling"),k=Ae(S,"childNodes"),_=Ae(S,"parentNode"),y=Ae(S,"shadowRoot"),j=Ae(S,"attributes"),I=l&&l.prototype?Ae(l.prototype,"nodeType"):null,N=l&&l.prototype?Ae(l.prototype,"nodeName"):null,F=l&&l.prototype?Ae(l.prototype,"ownerDocument"):null,M=function(s){return I?I(s):s.nodeType},U=function(s){return N?N(s):s.nodeName},K=Ja(S,"namespaceURI"),G=function(s){return K?K(s):s.namespaceURI},O=function(s){return M(s)===oe.element?j(s):null};if(typeof o=="function"){const A=n.createElement("template");A.content&&A.content.ownerDocument&&(n=A.content.ownerDocument)}let q,Z="",L,V=!1,B=0;const H=function(){if(B>0)throw Oe('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.')},Q=function(s){H(),B++;try{return q.createHTML(s)}finally{B--}},be=function(s){return q&&_n?Q(s):s},we=function(s){H(),B++;try{return q.createScriptURL(s)}finally{B--}},E=function(){return V||(L=ys(d,r),V=!0),L},P=n,Y=P.implementation,ce=P.createNodeIterator,he=P.createDocumentFragment,He=P.getElementsByTagName,mn=i.importNode;let ue=tr();e.isSupported=typeof wr=="function"&&typeof _=="function"&&Y&&Y.createHTMLDocument!==void 0;const gn=is,xn=rs,Ut=as,Ft=os,qt=ls,vt=cs,Ht=us,Me=ds;let Wt=Ji,re=null;const St=X({},[...Zi,...Pn,...$n,...Bn,...Yi]);let ae=null;const ze=X({},[...Vi,...Un,...Xi,...an]);let Te=null,Ve=null,C=null;const ie=Object.seal(Ye(null,{tagCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},attributeCheck:{writable:!0,configurable:!1,enumerable:!0,value:null}}));let ct=!0,Xe=!0,Tt=!1,ut=!0,Se=!1,Ke=!0,Qe=!1,Gt=!1,Zt=null,Yt=null,bn=!1,pt=!1,Vt=!1,_n=!1,di=!0,hi=!1;const fi="user-content-";let kn=!0,wn=!1,Pe=null,Je=null,dt=!1,et=null;const mi=X({},["annotation-xml","audio","colgroup","desc","foreignobject","head","iframe","math","mi","mn","mo","ms","mtext","noembed","noframes","noscript","plaintext","script","selectedcontent","style","svg","template","thead","title","video","xmp"]);let gi=null;const xi=X({},["audio","video","img","source","image","track"]);let bi=null;const _i=X({},["alt","class","for","id","label","name","pattern","placeholder","role","summary","title","value","style","xmlns"]),Xt="http://www.w3.org/1998/Math/MathML",Kt="http://www.w3.org/2000/svg",je="http://www.w3.org/1999/xhtml";let ht=je,yn=!1,ki=null;const Kr=X({},[Xt,Kt,je],Mn),Qr=me(X({},["mi","mo","mn","ms","mtext"]));let vn=null;const Jr=me(X({},["annotation-xml"]));let Sn=null;const ea=me(Ye(null)),ta=X({},["title","style","font","a","script"]);let ft=null;const na=["application/xhtml+xml","text/html"],ia="text/html";let de=null,At=null,Qt=null;const ra=n.createElement("form"),wi=function(s){return s instanceof RegExp||s instanceof Function},Jt=function(){let s=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};(!s||typeof s!="object")&&(s={}),s=un(s),ft=na.indexOf(s.PARSER_MEDIA_TYPE)===-1?ia:s.PARSER_MEDIA_TYPE,de=ft==="application/xhtml+xml"?Mn:qe,re=Ge(s,"ALLOWED_TAGS",St,{transform:de}),ae=Ge(s,"ALLOWED_ATTR",ze,{transform:de}),ki=Ge(s,"ALLOWED_NAMESPACES",Kr,{transform:Mn}),bi=Ge(s,"ADD_URI_SAFE_ATTR",_i,{transform:de,base:_i}),gi=Ge(s,"ADD_DATA_URI_TAGS",xi,{transform:de,base:xi}),et=Ge(s,"FORBID_CONTENTS",mi,{transform:de}),Ve=Ge(s,"FORBID_TAGS",Ye(null),{transform:de}),C=Ge(s,"FORBID_ATTR",Ye(null),{transform:de}),dt=ke(s,"USE_PROFILES")?s.USE_PROFILES&&typeof s.USE_PROFILES=="object"?un(s.USE_PROFILES):s.USE_PROFILES:!1,ct=s.ALLOW_ARIA_ATTR!==!1,Xe=s.ALLOW_DATA_ATTR!==!1,Tt=s.ALLOW_UNKNOWN_PROTOCOLS||!1,ut=s.ALLOW_SELF_CLOSE_IN_ATTR!==!1,Se=s.SAFE_FOR_TEMPLATES||!1,Ke=s.SAFE_FOR_XML!==!1,Qe=s.WHOLE_DOCUMENT||!1,pt=s.RETURN_DOM||!1,Vt=s.RETURN_DOM_FRAGMENT||!1,_n=s.RETURN_TRUSTED_TYPE||!1,bn=s.FORCE_BODY||!1,di=s.SANITIZE_DOM!==!1,hi=s.SANITIZE_NAMED_PROPS||!1,kn=s.KEEP_CONTENT!==!1,wn=s.IN_PLACE||!1,Wt=es(s.ALLOWED_URI_REGEXP)?s.ALLOWED_URI_REGEXP:Ji,ht=typeof s.NAMESPACE=="string"?s.NAMESPACE:je,vn=qn(s,"MATHML_TEXT_INTEGRATION_POINTS",Qr),Sn=qn(s,"HTML_INTEGRATION_POINTS",Jr);const u=qn(s,"CUSTOM_ELEMENT_HANDLING",ea);if(Te=Ye(null),ke(u,"tagNameCheck")&&wi(u.tagNameCheck)&&(Te.tagNameCheck=u.tagNameCheck),ke(u,"attributeNameCheck")&&wi(u.attributeNameCheck)&&(Te.attributeNameCheck=u.attributeNameCheck),ke(u,"allowCustomizedBuiltInElements")&&typeof u.allowCustomizedBuiltInElements=="boolean"&&(Te.allowCustomizedBuiltInElements=u.allowCustomizedBuiltInElements),pe(Te),Se&&(Xe=!1),Vt&&(pt=!0),dt&&((ke(s,"ALLOWED_TAGS")||ke(s,"ALLOWED_ATTR"))&&typeof console<"u"&&typeof console.warn=="function"&&console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."),re=X({},Yi),ae=Ye(null),dt.html===!0&&(X(re,Zi),X(ae,Vi)),dt.svg===!0&&(X(re,Pn),X(ae,Un),X(ae,an)),dt.svgFilters===!0&&(X(re,$n),X(ae,Un),X(ae,an)),dt.mathMl===!0&&(X(re,Bn),X(ae,Xi),X(ae,an))),ie.tagCheck=null,ie.attributeCheck=null,ke(s,"ADD_TAGS")&&(typeof s.ADD_TAGS=="function"?ie.tagCheck=s.ADD_TAGS:_t(s.ADD_TAGS)&&(re===St&&(re=zt(re)),X(re,s.ADD_TAGS,de))),ke(s,"ADD_ATTR")&&(typeof s.ADD_ATTR=="function"?ie.attributeCheck=s.ADD_ATTR:_t(s.ADD_ATTR)&&(ae===ze&&(ae=zt(ae)),X(ae,s.ADD_ATTR,de))),ke(s,"ADD_FORBID_CONTENTS")&&_t(s.ADD_FORBID_CONTENTS)&&(et===mi&&(et=zt(et)),X(et,s.ADD_FORBID_CONTENTS,de)),kn&&(re["#text"]=!0),Qe&&X(re,["html","head","body"]),re.table&&(re.tbody=!0,delete Ve.tbody),s.TRUSTED_TYPES_POLICY){if(typeof s.TRUSTED_TYPES_POLICY.createHTML!="function")throw Oe('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');if(typeof s.TRUSTED_TYPES_POLICY.createScriptURL!="function")throw Oe('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');const g=q;q=s.TRUSTED_TYPES_POLICY;try{Z=Q("")}catch(b){throw q=g,b}}else s.TRUSTED_TYPES_POLICY===null?(q=void 0,Z=""):(q===void 0&&(q=E()),q&&typeof Z=="string"&&(Z=Q("")));At=me(s)},yi=X({},[...Pn,...$n,...ts]),vi=X({},[...Bn,...ns]),aa=function(s,u,g){return u===je?s==="svg":u===Xt?s==="svg"&&(g==="annotation-xml"||vn[g]):!!yi[s]},sa=function(s,u,g){return u===je?s==="math":u===Kt?s==="math"&&Sn[g]:!!vi[s]},oa=function(s,u,g){return u===Kt&&!Sn[g]||u===Xt&&!vn[g]?!1:!vi[s]&&(ta[s]||!yi[s])},la=function(s){const u=G(s),g=qe(U(s)),b=_(s);let R=ht,D="template";return b&&M(b)===oe.element&&(R=G(b),D=qe(U(b))),ki[u]?u===Kt?aa(g,R,D):u===Xt?sa(g,R,D):u===je?oa(g,R,D):ft==="application/xhtml+xml":!1},We=function(s){Ct(e.removed,{element:s}),ji(s);try{_(s).removeChild(s)}catch{if(f(s),!_(s))throw Oe("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place")}},Si=function(s,u,g){try{v(s,u)}catch{try{s.removeAttribute(g)}catch{}}},ca=function(s){jt(s);const u=k(s);u&&ye(Fi(u),g=>{try{x(s,g)}catch{}}),M(s)===oe.element&&Tn(s,!1)},mt=function(s,u,g){if(!g)try{g=u.getAttributeNode(s)}catch{g=null}if(Ct(e.removed,{attribute:g||null,from:u}),g)Si(u,g,s);else try{u.removeAttribute(s)}catch{}if(s==="is")if(pt||Vt)try{We(u)}catch{}else try{u.setAttribute(s,"")}catch{}},Tn=function(s,u){const g=j(s);if(g)for(let b=g.length-1;b>=0;--b){const R=g[b],D=R&&R.name;typeof D=="string"&&!(u&&ae[de(D)])&&Si(s,R,D)}},An=function(s,u){let g=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1;const b=[s];for(;b.length>0;){const R=b.pop();if(u(R)===!1)continue;if(g&&M(R)===oe.element){const $=y(R);gt($)&&b.push($)}const D=k(R);if(D)for(let $=D.length-1;$>=0;--$)b.push(D[$])}},jt=function(s){An(s,u=>{M(u)===oe.element&&Tn(u,!0)})},jn=function(s){const u=[];return An(s,g=>{u.push(g)},!0),u},ua=function(s){let u=null;return h&&ye(s,g=>{M(g)===oe.element&&de(U(g))==="selectedcontent"&&(u=u||new h(()=>{}),u.observe(g,{childList:!0}))}),u},pa=function(s){ye(s.takeRecords(),u=>{ye(u.addedNodes,jt),ye(u.removedNodes,jt)}),s.disconnect()},da=function(s,u){const g=On();ye(jn(s),b=>{M(b)===oe.element&&Dn(g,b)}),ye(u,b=>{M(b)===oe.element&&!Lt(g,b)&&Tn(b,!0)})},Ti=function(s,u){let g=!1;return ye(e.removed,b=>{b.element&&(g=g||b.element===s,jt(b.element))}),da(s,u),g},En=function(s,u){ca(s),Ti(s,u)},Ai=8,ha=function(s,u){const g=Pe;let b=null;const R=()=>(b||(b=On(),ye(u,D=>{Dn(b,D)})),b);for(let D=0;;D++){const $=jn(s),se=[s];let $e=!1;if(ye($,Le=>{M(Le)===oe.documentFragment?Ct(se,Le):!$e&&!Lt(g,Le)&&($e=Lt(R(),Le))}),!$e)return;if(D>=Ai)throw Oe("the tree kept changing during in-place sanitization; refusing to return it");ye(se,(Le,Ie)=>{fa(Le,Ie>0,s,R())})}},fa=function(s,u,g,b){const R=en(s);let D;for(;D=R.nextNode();)!Lt(b,D)||Lt(Pe,D)||(u&&Ce(ue.uponSanitizeShadowNode,D,null),Cn(D,g))},ma=function(s){if(!Pe)return;Dn(Pe,s);const u=qi(Je,s);if(u!==void 0){if(u>=Ai)throw Oe("the tree kept changing during in-place sanitization; refusing to return it");Hi(Je,s,u+1)}},ji=function(s){Pe&&(Ha(Pe,s),qi(Je,s)===void 0&&Hi(Je,s,0))},Ei=function(s,u){return Ke?s==="patchsrc"?!0:s==="for"&&u!=="label"&&u!=="output":!1},ga=function(s){Ke&&An(s,u=>{const g=M(u);if(g===oe.processingInstruction||g===oe.comment&&fe(hs,u.data)){try{f(u)}catch{}return!1}if(g===oe.element){const b=u,R=de(U(u));try{b.hasAttribute&&b.hasAttribute("patchsrc")&&b.removeAttribute("patchsrc"),b.hasAttribute&&b.hasAttribute("for")&&Ei("for",R)&&b.removeAttribute("for")}catch{}}return!0})},Ri=function(s){let u=null,g=null;if(bn)s="<remove></remove>"+s;else{const D=Ga(s,xs);g=D&&D[0]}ft==="application/xhtml+xml"&&ht===je&&(s='<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>'+s+"</body></html>");const b=q?Q(s):s;if(ht===je)try{u=new m().parseFromString(b,ft)}catch{}if(!u||!u.documentElement){u=Y.createDocument(ht,"template",null);try{u.documentElement.innerHTML=yn?Z:b}catch{}}const R=u.body||u.documentElement;return s&&g&&R.insertBefore(n.createTextNode(g),R.childNodes[0]||null),ht===je?He.call(u,Qe?"html":"body")[0]:Qe?u.documentElement:R},en=function(s){let u=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1;const g=F?F(s):s.ownerDocument;return ce.call(g||s,s,(u?0:p.SHOW_ELEMENT)|p.SHOW_COMMENT|p.SHOW_TEXT|p.SHOW_PROCESSING_INSTRUCTION|p.SHOW_CDATA_SECTION,null)},tn=function(s){return s=It(s,gn," "),s=It(s,xn," "),s=It(s,Ut," "),s},Rn=function(s){var u;Nn(s);const g=(u=s.querySelectorAll)===null||u===void 0?void 0:u.call(s,"template");g&&ye(g,b=>{gt(b.content)&&Rn(b.content)})},xa="table,tbody,thead,tfoot,tr,colgroup",ba=X({},["caption","colgroup","col","thead","tbody","tfoot","tr","td","th","style","script","template"]),_a=function(s){var u;if(ft==="application/xhtml+xml")return;const g=(u=s.querySelectorAll)===null||u===void 0?void 0:u.call(s,xa);!g||g.length===0||ye(g,b=>{ye(Fi(k(b)),R=>{const D=M(R);if(!(D===oe.text?fe(ss,R.data):D===oe.element&&!ba[qe(U(R))]))return;let $=b;for(;$&&qe(U($))!=="table";)$=$===s?null:_($);const se=$&&$!==s?_($):null;if(se)try{se.insertBefore(R,$)}catch{}})})},Nn=function(s){_a(s),s.normalize();const u=en(s,!0);let g=null,b=u.nextNode();for(;b;){let R=b.data;if(fe(Qi,R)&&(R=It(R,Qi,""),b.data=R),fe(Ki,R)&&(R=tn(R),b.data=R),R&&M(b)===oe.text){if(g){const D=g.data,$=D[D.length-1]+R[0];fe(Ki,$)&&(g.data=tn(D+R[0]))}g=b}b=u.nextNode()}},nn=function(s){const u=N?N(s):null;return typeof u!="string"||de(u)!=="form"?!1:typeof s.nodeName!="string"||typeof s.textContent!="string"||typeof s.removeChild!="function"||s.attributes!==j(s)||typeof s.removeAttribute!="function"||typeof s.removeAttributeNode!="function"||typeof s.getAttributeNode!="function"||typeof s.setAttribute!="function"||typeof s.namespaceURI!="string"||typeof s.insertBefore!="function"||typeof s.hasChildNodes!="function"||s.nodeType!==I(s)||s.childNodes!==k(s)},Ni=function(s){if(!I||typeof s!="object"||s===null)return null;try{const u=I(s);return typeof u=="number"?u:null}catch{return null}},gt=function(s){return Ni(s)===oe.documentFragment},Et=function(s){return Ni(s)!==null};function Ce(A,s,u){A.length!==0&&ye(A,g=>{g.call(e,s,u,At)})}const ka=function(s,u){const g=!!ks[u],b=!!bs[u];return!g&&!b&&!_s[u]||G(s)!==je?!1:g?s.hasChildNodes():Et(s.firstElementChild)?!0:b&&typeof s.textContent=="string"&&fe(Fn,s.textContent)},wa=function(s,u,g,b){return!!(Ke&&g===oe.element&&!(u==="body"&&_(s)===b)&&s.hasChildNodes()&&!Et(s.firstElementChild)&&fe(Fn,s.textContent)&&fe(Fn,s.innerHTML)||Ke&&g===oe.element&&ka(s,u)||g===oe.processingInstruction||Ke&&g===oe.comment&&fe(fs,s.data))},rn=function(s,u){if(s instanceof RegExp)return fe(s,u);if(s instanceof Function){for(var g=arguments.length,b=new Array(g>2?g-2:0),R=2;R<g;R++)b[R-2]=arguments[R];return!!s(u,...b)}return!1},ya=function(s,u,g){if(!Ve[u]&&Ii(u)&&rn(Te.tagNameCheck,u))return!1;if(kn&&!et[u]&&!et[qe(u)]){const b=_(s),R=k(s);if(R&&b&&s!==g){const D=R.length;for(let $=D-1;$>=0;--$)b.insertBefore(R[$],T(s))}}return We(s),!0},Ci=function(s,u,g,b){return s.length===0?u:u===g||u===b?zt(u):u},Rt=function(s,u){return s===u||_(s)!==null?!1:(wn&&jt(s),ji(s),!0)},va=function(s,u){if(ma(s),Ce(ue.beforeSanitizeElements,s,null),Rt(s,u))return!0;if(nn(s))return We(s),!0;const g=de(U(s)),b=M(s);if(re=Ci(ue.uponSanitizeElement,re,St,Zt),Ce(ue.uponSanitizeElement,s,{tagName:g,allowedTags:re}),Rt(s,u))return!0;if(wa(s,g,b,u))return We(s),!0;if((Ve[g]||!(ie.tagCheck instanceof Function&&ie.tagCheck(g))&&!re[g])&&ya(s,g,u))return!0;if(b===oe.element&&!la(s)||(g==="noscript"||g==="noembed"||g==="noframes")&&fe(ms,s.innerHTML))return We(s),!0;if(Se&&b===oe.text){const R=s.textContent,D=tn(R);R!==D&&(Ct(e.removed,{element:s.cloneNode()}),s.textContent=D)}return Ce(ue.afterSanitizeElements,s,null),Rt(s,u)},Li=function(s,u,g){if(C[u]||Ei(u,s)||di&&(u==="id"||u==="name")&&(g in n||g in ra))return!1;const b=ae[u]||ie.attributeCheck instanceof Function&&ie.attributeCheck(u,s);if(Xe&&fe(Ft,u)||ct&&fe(qt,u))return!0;if(!b)return Ii(s)&&rn(Te.tagNameCheck,s)&&rn(Te.attributeNameCheck,u,s)||u==="is"&&Te.allowCustomizedBuiltInElements&&rn(Te.tagNameCheck,g);if(bi[u])return!0;const R=It(g,Ht,"");return fe(Wt,R)||(u==="src"||u==="xlink:href"||u==="href")&&s!=="script"&&zn(g,"data:")===0&&gi[s]||Tt&&!fe(vt,R)?!0:!g},Sa=X({},["annotation-xml","color-profile","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","missing-glyph"]),Ii=function(s){return!Sa[qe(s)]&&fe(Me,s)},Ta=function(s,u,g,b){if(q&&typeof d=="object"&&typeof d.getAttributeType=="function"&&!g)switch(d.getAttributeType(s,u)){case"TrustedHTML":return Q(b);case"TrustedScriptURL":return we(b)}return b},Aa=function(s,u,g,b){try{return g?s.setAttributeNS(g,u,b):s.setAttribute(u,b),nn(s)?(We(s),!1):!0}catch{return mt(u,s),!1}},Oi=function(s,u){return Ke&&fe(gs,u)?!0:qe(s)==="attributename"&&zn(u,"href")!==-1},ja=function(s,u){if(Ce(ue.beforeSanitizeAttributes,s,null),Rt(s,u))return;const g=O(s);if(!g||nn(s))return;ae=Ci(ue.uponSanitizeAttribute,ae,ze,Yt);const b={attrName:"",attrValue:"",keepAttr:!0,allowedAttributes:ae,forceKeepAttr:void 0};let R=g.length;const D=de(U(s));for(;R--;){const $=g[R];if(!$)continue;const se=$.name,$e=$.namespaceURI,Le=$.value,Ie=de(se),tt=Le;let ge=se==="value"?tt:Za(tt),_e=!1;if(b.attrName=Ie,b.attrValue=ge,b.keepAttr=!0,b.forceKeepAttr=void 0,Ce(ue.uponSanitizeAttribute,s,b),ge=b.attrValue,hi&&(Ie==="id"||Ie==="name")&&zn(ge,fi)!==0&&(mt(se,s,$),ge=fi+ge,_e=!0),Oi(se,ge)){mt(se,s,$);continue}if(!b.forceKeepAttr){if(!b.keepAttr){mt(se,s,$);continue}if(!ut&&fe(er,ge)){mt(se,s,$);continue}if(Se&&(ge=tn(ge)),!Li(D,Ie,ge)){mt(se,s,$);continue}ge=Ta(D,Ie,$e,ge),ge!==tt&&Aa(s,se,$e,ge)&&_e&&Ui(e.removed)}}Ce(ue.afterSanitizeAttributes,s,null),Rt(s,u)},Cn=function(s,u){va(s,u),ja(s,u),gt(s.content)&&Ln(s.content)},Ln=function(s){let u=null;const g=en(s);for(Ce(ue.beforeSanitizeShadowDOM,s,null);u=g.nextNode();)if(Ce(ue.uponSanitizeShadowNode,u,null),Cn(u,s),M(u)===oe.element){const b=y(u);gt(b)&&(In(b),Ln(b))}Se&&Nn(s),Ce(ue.afterSanitizeShadowDOM,s,null)},In=function(s){const u=[{node:s,shadow:null}];for(;u.length>0;){const g=u.pop();if(g.shadow){Ln(g.shadow);continue}const b=g.node,R=M(b)===oe.element,D=k(b);if(D)for(let $=D.length-1;$>=0;--$)u.push({node:D[$],shadow:null});if(R){const $=N?N(b):null;if(typeof $=="string"&&de($)==="template"){const se=b.content;gt(se)&&u.push({node:se,shadow:null})}}if(R){const $=y(b);gt($)&&u.push({node:null,shadow:$},{node:$,shadow:null})}}},Ea=function(s){let u=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},g=null,b=null,R=null,D=null;if(yn=!s,yn&&(s="<!-->"),typeof s!="string"&&!Et(s)&&(s=Qa(s),typeof s!="string"))throw Oe("dirty is not a string, aborting");if(!e.isSupported)return s;Gt?(re=Zt,ae=Yt):Jt(u),Qt=At,e.removed=[];const $=wn&&typeof s!="string"&&Et(s);let se=[];const $e=Pe,Le=Je;if($){ga(s),se=jn(s);const _e=U(s);if(typeof _e=="string"){const Nt=de(_e);if(!re[Nt]||Ve[Nt])throw En(s,se),Oe("root node is forbidden and cannot be sanitized in-place")}if(nn(s))throw En(s,se),Oe("root node is clobbered and cannot be sanitized in-place");Pe=On(),Je=Wa()}else if(Et(s)){g=Ri("<!---->");const _e=g.ownerDocument;b=_e.importNode(s,!0);const Nt=b.nodeType===oe.element&&G(b)===je;Nt&&_e.body&&b.nodeName==="BODY"?(_e.documentElement.replaceChild(b,_e.body),g=b):Nt&&b.nodeName==="HTML"?(_e.replaceChild(b,_e.documentElement),g=b):g.appendChild(b),In(g)}else{if(!pt&&!Se&&!Qe&&s.indexOf("<")===-1)return be(s);if(g=Ri(s),!g)return pt?null:_n?Z:""}g&&bn&&We(g.firstChild);const Ie=$?s:g;let tt=null;try{$&&(tt=ua(se),In(s));const _e=en(Ie);for(;R=_e.nextNode();)Cn(R,Ie);$&&ha(s,se)}catch(_e){throw $&&En(s,se),_e}finally{tt&&pa(tt),Pe=$e,Je=Le}if($){if(Ti(s,se))throw Oe("a node selected for removal could not be safely returned; refusing to sanitize in place");return Se&&Rn(s),s}if(pt){if(Se&&Rn(g),Vt)for(D=he.call(g.ownerDocument);g.firstChild;)D.appendChild(g.firstChild);else D=g;return(ae.shadowroot||ae.shadowrootmode)&&(D=mn.call(i,D,!0)),D}Se&&Nn(g);let ge=Qe?g.outerHTML:g.innerHTML;return Qe&&re["!doctype"]&&g.ownerDocument&&g.ownerDocument.doctype&&g.ownerDocument.doctype.name&&fe(ps,g.ownerDocument.doctype.name)&&(ge="<!DOCTYPE "+g.ownerDocument.doctype.name+`>
`+ge),be(ge)};return e.sanitize=function(A){let s=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};const u=Qt,g=re,b=ae,R=e.removed;Qt=null;try{return Ea(A,s)}finally{Qt=u,u&&(Gt||Jt(u),re=g,ae=b,e.removed=R)}},e.setConfig=function(){let A=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};Jt(A),Gt=!0,Zt=re,Yt=ae},e.clearConfig=function(){At=null,Gt=!1,Zt=null,Yt=null,q=L,Z=""},e.isValidAttribute=function(A,s,u){At||Jt({});const g=de(A),b=de(s);return typeof u=="string"&&(Oi(s,u)||!ut&&fe(er,u))?!1:Li(g,b,u)},e.addHook=function(A,s){typeof s=="function"&&ke(ue,A)&&Ct(ue[A],s)},e.removeHook=function(A,s){if(ke(ue,A)){if(s!==void 0){const u=Fa(ue[A],s);return u===-1?void 0:qa(ue[A],u,1)[0]}return Ui(ue[A])}},e.removeHooks=function(A){ke(ue,A)&&(ue[A]=[])},e.removeAllHooks=function(){ue=tr()},e}var Ar=Tr();function ti(){return{async:!1,breaks:!1,extensions:null,gfm:!0,hooks:null,pedantic:!1,renderer:null,silent:!1,tokenizer:null,walkTokens:null}}var lt=ti();function jr(t){lt=t}var rt={exec:()=>null};function nt(t){let e=[];return n=>{let i=Math.max(0,Math.min(3,n-1)),r=e[i];return r||(r=t(i),e[i]=r),r}}function z(t,e=""){let n=typeof t=="string"?t:t.source,i={replace:(r,o)=>{let l=typeof o=="string"?o:o.source;return l=l.replace(ee.caret,"$1"),n=n.replace(r,l),i},getRegex:()=>new RegExp(n,e)};return i}var Yn=((t="")=>{try{return!!new RegExp("(?<=1)(?<!1)"+t)}catch{return!1}})(),Er="^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)",ee={codeRemoveIndent:/^(?: {0,3}\t| {1,4})/gm,listInterruptsParagraph:/^ {0,3}(?:[*+-]|0{0,8}1[.)])[ \t]+[^ \t\n]/,outputLinkReplace:/\\([\[\]])/g,indentCodeCompensation:/^( {1,3})(?:`{3}|~{3})/,beginningSpace:/^[ \t]{1,3}/,endingHash:/#$/,startingSpaceChar:/^ /,endingSpaceChar:/ $/,endingSpaceTabChar:/[ \t]$/,nonSpaceChar:/[^ ]/,newLineCharGlobal:/\n/g,tabCharGlobal:/\t/g,leadingSpaceTab:/^[ \t]+/,multipleSpaceGlobal:/\s+/g,multipleSpaceTabGlobal:/[ \t\r\n]+/g,blankLine:/^[ \t]*$/,doubleBlankLine:/\n[ \t]*\n[ \t]*$/,textIndentedContinuation:/^(?:\n(?: {4}| {0,3}\t)[ \t]*[^ \t\n][^\n]*)+/,blockquoteStart:/^ {0,3}>/,blockquoteSetextReplace:/\n {0,3}((?:=+|-+)[ \t]*)(?=\n|$)/g,blockquoteSetextReplace2:/^ {0,3}>[ \t]?/gm,blockquoteMarkerWhitespace:/^( {0,3}>)(\t[ \t]*)/gm,blockquoteFenceOpen:/^ {0,3}(`{3,}(?=[^`]*$)|~{3,})/,blockquoteFenceClose:/^ {0,3}(`{3,}|~{3,})[ \t]*$/,blockquoteListItemStart:/^ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|$)/,nestedBlockMarker:/^ {0,3}(?:(?:[*+-]|\d{1,9}[.)])(?: |$)|> ?)/,listSetextUnderline:/^ {0,3}(?:=+|-+)[ \t]*$/,listReplaceNesting:/^ {1,4}(?=( {4})*[^ ])/g,listIsTask:/^\[[ xX]\][ \t]+\S/,listReplaceTask:/^\[[ xX]\][ \t]+/,listTaskCheckbox:/\[[ xX]\]/,anyLine:/\n.*\n/,hrefBrackets:/^<(.*)>$/,tableHeader:new RegExp(Er+"(?:\\n|$)"),tableDelimiter:/[:|]/,tableContent:/[^ \t\r\n]/,tableAlignChars:/^\||\| *$/g,tableRowBlankLine:/\n[ \t]*$/,tableAlignRight:/^ *-+: *$/,tableAlignCenter:/^ *:-+: *$/,tableAlignLeft:/^ *:-+ *$/,startATag:/^<a /i,endATag:/^<\/a>/i,startPreScriptTag:/^<(pre|code|kbd|script)(\s|>)/i,endPreScriptTag:/^<\/(pre|code|kbd|script)(\s|>)/i,startAngleBracket:/^</,endAngleBracket:/>$/,pedanticHrefTitle:/^([^'"]*[^\s])\s+(['"])(.*)\2/,unicodeAlphaNumeric:/[\p{L}\p{N}]/u,numericCharacterReference:/&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));/,numericCharacterReferenceOrAmpersand:/&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,escapeTest:/[&<>"']/,escapeReplace:/[&<>"']/g,escapeTestNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,escapeReplaceNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,caret:/(^|[^\[])\^/g,percentDecode:/%25/g,findPipe:/\|/g,splitPipe:/ \|/,slashPipe:/\\\|/g,carriageReturn:/\r\n|\r/g,spaceLine:/^ +$/gm,notSpaceStart:/^\S*/,endingNewline:/\n$/,listItemRegex:t=>new RegExp(`^( {0,3}${t})((?:[	 ][^\\n]*)?(?:\\n|$))`),nextBulletRegex:nt(t=>new RegExp(`^ {0,${t}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`)),hrRegex:nt(t=>new RegExp(`^ {0,${t}}((?:-[ 	]*){3,}|(?:_[ 	]*){3,}|(?:\\*[ 	]*){3,})(?:\\n+|$)`)),fencesBeginRegex:nt(t=>new RegExp(`^ {0,${t}}(?:\`{3,}(?=[^\`\\n]*(?:\\n|$))|~~~)`)),headingBeginRegex:nt(t=>new RegExp(`^ {0,${t}}#{1,6}(?:[ \\t\\n]|$)`)),pedanticHeadingBeginRegex:nt(t=>new RegExp(`^ {0,${t}}#`)),htmlBeginRegex:nt(t=>new RegExp(`^ {0,${t}}(?:</?(?:${ii})(?:[ \\t]+|\\n|$|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)`,"i")),blockquoteBeginRegex:nt(t=>new RegExp(`^ {0,${t}}>`)),nestedContainerMarkers:/^(?: {0,3}(?:(?:[*+-]|\d{1,9}[.)])[ \t]+|>[ \t]?))+/,listTextInterrupt:/^(?:[><]|#{1,6}(?:[ \t]|$)|```|~~~|(?:[*+-]|\d{1,9}[.)])(?:[ \t]|$)|(?:=+|-+)[ \t]*$|(?:[-*_][ \t]*){3,}$)|\|/},vs=/^(?:[ \t]*(?:\n|$))+/,Ss=/^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/,Ts=/^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}(?:(?=`)\1`*|(?=~)\1~*)[ \t]*(?=\n|$)|$)/,Pt=/^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,As=/^ {0,3}(#{1,6})(?=[ \t\n]|$)(.*)(?:\n+|$)/,$t=/ {0,3}#{1,6}(?:[ \t\n]|$)/,ni=/ {0,3}(?:[*+-]|\d{1,9}[.)])/,ii="address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul",Bt=z(" {0,3}(?:</?(?:tag)(?:[ \\t]+|\\n|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)").replace("tag",ii).getRegex(),Rr=/^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?![ \t]*\n|bull |fences|blockquote|heading|hr|html|table))+?)\n {0,3}(=+|-+)[ \t]*(?:\n+|$)/,Nr=t=>z(Rr).replace(/bull/g,ni).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}(?=[^`\n]*(?:\n|$))|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,t).replace(/hr/g,/ {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/\|table/g,"").replace(/html/g,Bt).getRegex(),nr=Nr($t),ir=z(Rr).replace(/bull/g,ni).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}(?=[^`\n]*(?:\n|$))|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,$t).replace(/hr/g,/ {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/table/g,/ {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).replace(/html/g,Bt).getRegex(),ri=/^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table|[ \t]+\n)[^\n]+)*)/,js=/^[^\n]+/,ai=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\\n]|\n(?![ \t]*\n))+/,Es=z(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<(?:\\.|[^\n<>\\])*>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label",ai).replace("title",/(?:"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\\n]|\n(?!\n))*'|\((?:\\[\s\S]|[^()\\])*\))/).getRegex(),Rs=z(/^(bull)([ \t][^\n]*?)?(?:\n|$)/).replace(/bull/g,ni).getRegex(),si=/<!--(?:-?>|[\s\S]*?(?:-->|$))/,Ns=z("^ {0,3}(?:<(script|pre|style|textarea)(?:[\\s>]|$)[\\s\\S]*?(?:</\\1>[^\\n]*\\n*|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>[^\\n]*\\n*|$)|<![A-Z][\\s\\S]*?(?:>[^\\n]*\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>[^\\n]*\\n*|$)|</?(tag)(?:[ \\t]+|\\n|/?>|$)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!(?:script|pre|style|textarea)(?![a-z0-9-]))([a-z][a-z0-9-]*)(?:attribute)*?[ \\t]*/?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</[a-z][a-z0-9-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))","i").replace("comment",si).replace("tag",ii).replace("attribute",/[ \t]+[a-zA-Z:_][\w.:-]*(?:[ \t]*=[ \t]*"[^"\n]*"|[ \t]*=[ \t]*'[^'\n]*'|[ \t]*=[ \t]*[^\s"'=<>`]+)?/).getRegex(),oi=(t,e=$t)=>z(ri).replace("hr",Pt).replace("heading",e).replace("|lheading","").replace("|table","").replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list",t).replace("html",Bt).getRegex(),Cs=oi(ee.listInterruptsParagraph),Cr=/ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|\n|$)/,Ls=oi(Cr),rr=/ {0,3}> ?(?:(?!blank)(paragraph)|[^\n]*)(?:\n|$)/,Lr=t=>z(/^(first)(?:next)*/).replace("first",z(rr).replace("blank",/[ \t]*(?:\n|$)| {4}/).getRegex()).replace("next",z(rr).replace("blank",/[ \t]*(?:\n|$)/).getRegex()).replace(/paragraph/g,t).getRegex(),Is=Lr(Ls),li={blockquote:Is,code:Ss,def:Es,fences:Ts,heading:As,hr:Pt,html:Ns,lheading:nr,lheadingAfterDef:z(nr).replace("(?: {4}| {0,3}\\t)|","").getRegex(),list:Rs,newline:vs,paragraph:Cs,table:rt,text:js},Os=z(Er+"(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr",Pt).replace("heading",$t).replace("blockquote"," {0,3}>").replace("code","(?: {4}| {0,3}	)[^\\n]").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list"," {0,3}(?:[*+-]|0{0,8}1[.)])[ \\t]").replace("html",Bt).getRegex(),Ds={...li,lheading:ir,lheadingAfterDef:z(ir).replace("(?: {4}| {0,3}\\t)|","").getRegex(),table:Os,paragraph:z(ri).replace("hr",Pt).replace("heading",$t).replace("|lheading","").replace("table",ee.tableHeader).replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list",ee.listInterruptsParagraph).replace("html",Bt).getRegex()},Ir=/ {0,3}#{1,6}(?:\s|$)/,Ms=Nr(Ir),zs={...li,blockquote:Lr(oi(Cr,Ir)),html:z(`^ *(?:comment(?: *\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1>(?: *\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?>(?: *\\n{2,}|\\s*$))`).replace("comment",si).replace(/tag/g,"(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),def:/^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,heading:/^(#{1,6})(.*)(?:\n+|$)/,fences:rt,lheading:/^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,paragraph:z(ri).replace("hr",Pt).replace("heading",` *#{1,6} *[^
]`).replace("|table","").replace("blockquote"," {0,3}>").replace("|fences","").replace("|list","").replace("|html","").replace("|tag","").replace("lheading",Ms).getRegex()},Ps=/^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,$s=/^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,Or=/^( {2,}|\\)\n(?!\s*$)[ \t]*/,Bs=/^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,De=/[\p{P}\p{S}]/u,wt=/[\s\p{P}\p{S}]/u,yt=/[^\s\p{P}\p{S}]/u,Us=z(/^((?![*_])punctSpace)/,"u").replace(/punctSpace/g,wt).getRegex(),Fs=/[\p{Pi}\p{Ps}"']/u,Dr=/(?!~)[\p{P}\p{S}]/u,qs=/(?!~)[\s\p{P}\p{S}]/u,Hs=/(?:[^\s\p{P}\p{S}]|~)/u,Ws=z(/link|precode-code|html/,"g").replace("link",/\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace("precode-",Yn?"(?<!`)()":"(^^|[^`])").replace("code",/(?<b>`+)[^`]+\k<b>(?!`)/).replace("html",/<(?! )[^<>]*?>/).getRegex(),Mr=/^(?:\*+(?:((?!\*)punct)|([^\s*]))?)|^_+(?:((?!_)punct)|([^\s_]))?/,Gs=z(Mr,"u").replace(/punct/g,De).getRegex(),Zs=z(Mr,"u").replace(/punct/g,Dr).getRegex(),Ys=/^(?:\*+(?:((?!\*)(?!openQuote)punct)|([^\s*]))?)|^_+(?:((?!_)(?!openQuote)punct)|([^\s_]))?/,Vs=z(Ys,"u").replace(/openQuote/g,Fs).replace(/punct/g,De).getRegex(),zr="^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)",Xs=z(zr,"gu").replace(/notPunctSpace/g,yt).replace(/punctSpace/g,wt).replace(/punct/g,De).getRegex(),Ks=z(zr,"gu").replace(/\(\?=\[\\s\]\|\$\)/g,"(?=~*(?:[\\s]|$))").replace(/\(\?=punctSpace\|\$\)/g,"(?=~*(?:punctSpace|$))").replace(/\(\?=notPunctSpace\)/g,`(?=~*${yt.source})`).replace(/\(\?=punct\)/g,"(?=~*punct)").replace(/notPunctSpace/g,Hs).replace(/punctSpace/g,qs).replace(/punct/g,Dr).getRegex(),Qs="^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)[\\s](\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|(?:(?!\\*)punct|notPunctSpace)(\\*+)(?!\\*)(?=notPunctSpace)",Js=z(Qs,"gu").replace(/notPunctSpace/g,yt).replace(/punctSpace/g,wt).replace(/punct/g,De).getRegex(),eo=z("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)","gu").replace(/notPunctSpace/g,yt).replace(/punctSpace/g,wt).replace(/punct/g,De).getRegex(),to="^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)[\\s](_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)|(?:(?!_)punct|notPunctSpace)(_+)(?!_)(?=notPunctSpace)",no=z(to,"gu").replace(/notPunctSpace/g,yt).replace(/punctSpace/g,wt).replace(/punct/g,De).getRegex(),io=z(/^~~?(?:((?!~)punct)|[^\s~])/,"u").replace(/punct/g,De).getRegex(),ro="^[^~]+(?=[^~])|(?!~)punct(~~?)(?=[\\s]|$)|notPunctSpace(~~?)(?!~)(?=punctSpace|$)|(?!~)punctSpace(~~?)(?=notPunctSpace)|[\\s](~~?)(?!~)(?=punct)|(?!~)punct(~~?)(?!~)(?=punct)|notPunctSpace(~~?)(?=notPunctSpace)",ao=z(ro,"gu").replace(/notPunctSpace/g,yt).replace(/punctSpace/g,wt).replace(/punct/g,De).getRegex(),so=z(/\\(punct)/,"gu").replace(/punct/g,De).getRegex(),oo=z(/(`+)(?:[^`]|[^`][\s\S]*?[^`])\1(?!`)|`+|\\(punct)/,"gu").replace(/punct/g,De).getRegex(),lo=z(/^<(scheme:[^ \x00-\x1f<>]*|email)>/).replace("scheme",/[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email",/[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),co=z(si).replace("(?:-->|$)","-->").getRegex(),uo=z("^comment|^</[a-zA-Z][a-zA-Z0-9-]*\\s*>|^<[a-zA-Z][a-zA-Z0-9-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment",co).replace("attribute",/\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),Pr=/\[(?:\\[\s\S]|[^\[\]\\])*\]/,pn=z(/(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\])|[^\[\]\\`])*?/).replace("brackets",Pr).getRegex(),fn=/\\[^ \t\n\x00-\x1f]|\\(?=[ \t\n])|[^ \t\n\x00-\x1f\\()]/,po=z(/\((?:char)*\)/).replace("char",fn).getRegex(),ho=z(/\((?:char|p1)*\)/).replace("char",fn).replace("p1",po).getRegex(),fo=z(/\((?:char|p2)*\)/).replace("char",fn).replace("p2",ho).getRegex(),mo=z(/(?!<)(?:char|p3)+/).replace("char",fn).replace("p3",fo).getRegex(),go=z(/^!?\[(label)\]\([ \t\n]*(href)(?:(?:[ \t]+(?:\n[ \t]*)?|\n[ \t]*)(title))?[ \t\n]*\)/).replace("label",pn).replace("href",z(/<(?:\\.|[^\n<>\\])*>|bareHref|(?=\))/).replace("bareHref",mo).getRegex()).replace("title",/"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|\((?:\\[\s\S]|[^()\\])*\)/).getRegex(),xo=z(/^!?\[(label)\]\[(ref)\]/).replace("label",pn).replace("ref",ai).getRegex(),bo=z(/^!?\[(ref)\](?:\[\])?/).replace("ref",ai).getRegex(),ar=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\]){1,999}/,_o=z(/(?:[^\[\]\\`]*(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\]))){0,999}?[^\[\]\\`]*?/).replace("brackets",Pr).getRegex(),ko=z("reflink|nolink(?!\\()","g").replace("reflink",z(/^!?\[(label)\]\[(ref)\]/).replace("label",_o).replace("ref",ar).getRegex()).replace("nolink",z(/^!?\[(ref)\](?:\[\])?/).replace("ref",ar).getRegex()).getRegex(),sr=/[hH][tT][tT][pP][sS]?|[fF][tT][pP]/,wo=/[A-Za-z0-9._+-]+@[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/,yo=z(/(?:mailto:email|xmpp:email(?:\/[A-Za-z0-9@.]+)?)/).replace(/email/g,wo).getRegex(),ci={_backpedal:rt,anyPunctuation:so,anyPunctuationOutsideCode:oo,autolink:lo,blockSkip:Ws,br:Or,code:$s,del:rt,delLDelim:rt,delRDelim:rt,emStrongLDelim:Gs,emStrongRDelimAst:Xs,emStrongRDelimUnd:eo,escape:Ps,link:go,nolink:bo,punctuation:Us,reflink:xo,reflinkSearch:ko,tag:uo,text:Bs,url:rt},vo={...ci,emStrongLDelim:Vs,emStrongRDelimAst:Js,emStrongRDelimUnd:no,link:z(/^!?\[(label)\]\((.*?)\)/).replace("label",pn).getRegex(),reflink:z(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label",pn).getRegex()},Vn={...ci,emStrongRDelimAst:Ks,emStrongLDelim:Zs,delLDelim:io,delRDelim:ao,url:z(/^emailProtocol|^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace("emailProtocol",yo).replace("protocol",sr).replace("email",/[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/).getRegex(),_backpedal:/(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,del:/^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/,text:z(/^(?:[A-Za-z0-9.+-]+(?=@)|[^a-zA-Z0-9](?=emailProtocol)|(`+|~+|[^`~])(?:(?=[`~])|(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocolStart(?:protocol):\/\/|wwwStart|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9](?=emailProtocol)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@))))/).replace("protocolStart",Yn?"(?<![a-zA-Z])":"").replace("protocol",sr).replace(/emailProtocol/g,/(?:mailto|xmpp):/).replace("wwwStart",Yn?"(?<![^\\s*_~(])www\\.":"www\\.").getRegex()},So={...Vn,br:z(Or).replace("{2,}","*").getRegex(),text:z(Vn.text).replace("\\b_","\\b_| {2,}\\n").replace(/\{2,\}/g,"*").getRegex()},sn={normal:li,gfm:Ds,pedantic:zs},Dt={normal:ci,gfm:Vn,breaks:So,pedantic:vo},To={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},or=t=>To[t];function ve(t,e){if(e){if(ee.escapeTest.test(t))return t.replace(ee.escapeReplace,or)}else if(ee.escapeTestNoEncode.test(t))return t.replace(ee.escapeReplaceNoEncode,or);return t}function Ao(t){return ee.numericCharacterReference.test(t)?t.replace(ee.numericCharacterReferenceOrAmpersand,(e,n,i)=>{if(n===void 0&&i===void 0)return"&amp;";let r=n===void 0?Number.parseInt(i,16):Number.parseInt(n,10);return r===0||r>1114111||r>=55296&&r<=57343?"�":r===38?"&amp;":String.fromCodePoint(r)}):t}function lr(t){try{t=encodeURI(t).replace(ee.percentDecode,"%")}catch{return null}return t}function Hn(t,e){let n=t.replace(ee.findPipe,(o,l,c)=>{let p=!1,m=l;for(;--m>=0&&c[m]==="\\";)p=!p;return p?"|":" |"}),i=n.split(ee.splitPipe),r=0;if(ee.tableContent.test(i[0])||i.shift(),i.length>0&&!ee.tableContent.test(i[i.length-1])&&i.pop(),e)if(i.length>e)i.splice(e);else for(;i.length<e;)i.push("");for(;r<i.length;r++){let o=i[r],l=o.search(ee.tableContent);if(l===-1){i[r]="";continue}let c=o.length;for(;!ee.tableContent.test(o[c-1]);)c--;i[r]=o.slice(l,c).replace(ee.slashPipe,"|")}return i}function Be(t,e,n){let i=t.length;if(i===0)return"";let r=0;for(;r<i&&t.charAt(i-r-1)===e;)r++;return t.slice(0,i-r)}function cr(t){let e=t.split(`
`),n=e.length-1;for(;n>=0&&ee.blankLine.test(e[n]);)n--;return e.length-n<=2?t:e.slice(0,n+1).join(`
`)}function dn(t,e=!1){let n=e?ee.multipleSpaceGlobal:ee.multipleSpaceTabGlobal;return t.trim().replace(n," ").toLowerCase().toUpperCase().toLowerCase()}function ur(t,e){if(t.indexOf(e[0])===-1&&t.indexOf(e[1])===-1)return-1;let n=0;for(let i=0;i<t.length;i++)if(t[i]==="\\")i++;else if(t[i]===e[0])n++;else if(t[i]===e[1]&&(n--,n<0))return i;return n>0?-2:-1}var kt=new WeakMap;function ui(t){let e={"*":-1,_:-1},n=-1,i=t.length;for(let r=0;r<i;r++){let o=t[r];if(o!=="*"&&o!=="_"&&o!=="~")continue;let l=r===0?`
`:t[r-1],c=r+1;for(;c<i&&t[c]===o;)c++;l!==" "&&l!=="	"&&l!==`
`&&l!=="\r"&&l!=="\f"&&(o==="~"?n=r:e[o]=r),r=c-1}return{maskedSrc:t,lastPossibleEmStrongCloserIndex:e,lastPossibleDelCloserIndex:n}}function jo(t,e){let n=ui(e),i=kt.get(t);i?i.push(n):kt.set(t,[n])}function Eo(t){let e=kt.get(t);e&&(e.pop(),e.length===0&&kt.delete(t))}function $r(t,e,n){var r;let i=(r=kt.get(t))==null?void 0:r.at(-1);return i&&i.maskedSrc===e?i.lastPossibleEmStrongCloserIndex[n]:ui(e).lastPossibleEmStrongCloserIndex[n]}function Br(t,e){var i;let n=(i=kt.get(t))==null?void 0:i.at(-1);return n&&n.maskedSrc===e?n.lastPossibleDelCloserIndex:ui(e).lastPossibleDelCloserIndex}function Mt(t,e=0){let n=e,i="";for(let r of t)if(r==="	"){let o=4-n%4;i+=" ".repeat(o),n+=o}else i+=r,n++;return i}function Ro(t){let e,n=!1;return t.map(i=>{var m,h;if(n)return i;let{depth:r,expanded:o,keptIndent:l,content:c}=No(i,(e==null?void 0:e.depth)??1/0);if((e==null?void 0:e.depth)!==r&&(e=void 0),e){let d=(m=ee.blockquoteFenceClose.exec(c))==null?void 0:m[1];return!d||d[0]!==e.marker[0]||d.length<e.marker.length?l:(e=void 0,o)}if(n=ee.blockquoteListItemStart.test(c),n)return i;let p=(h=ee.blockquoteFenceOpen.exec(c))==null?void 0:h[1];return p&&(e={marker:p,depth:r}),o}).join(`
`)}function No(t,e){let n=0,i=0,r=0,o=0,l="";for(;r<e;){let h=n,d=i;for(;t[h]===" "||t[h]==="	";)d+=pr(t[h],d),h++;if(t[h]!==">"||d-o>3)break;l+=" ".repeat(d-i)+">",r++,n=h+1,i=d+1,o=t[n]===" "||t[n]==="	"?i+1:i}if(r===0)return{depth:r,expanded:t,keptIndent:t,content:t};let c="",p="";for(;(t[n]===" "||t[n]==="	")&&i<o+4;){let h=pr(t[n],i);c+=" ".repeat(h),p+=i<o&&h>1?" ".repeat(h):t[n],i+=h,n++}let m=t.slice(n);return{depth:r,expanded:l+c+m,keptIndent:l+p+m,content:" ".repeat(Math.max(0,i-o))+m}}function pr(t,e){return t==="	"?4-e%4:1}function Co(t,e){let n="";for(let i=0;i<t.length;i++){if(t[i]==="`"){let r=e.inline.code.exec(t.slice(i));if(r){n+=r[0],i+=r[0].length-1;continue}}if(t[i]==="\\"&&(t[i+1]==="["||t[i+1]==="]")){n+=t[i+1],i++;continue}n+=t[i]}return n}function dr(t,e,n,i,r){let o=e.href,l=e.title||null,c=Co(t[1],r),p=t[0].charAt(0)==="!",m=i.state.inLink,h=i.state.linkEmitted,d=i.state.inRawBlock;i.state.inLink=!0,i.state.linkEmitted=!1;let S=i.inlineTokens(c),f=i.state.linkEmitted;if(i.state.linkEmitted=h,i.state.inLink=m,!p){if(f){i.state.inRawBlock=d;return}i.state.linkEmitted=!0}return{type:p?"image":"link",raw:n,href:o,title:l,text:c,tokens:S}}function Lo(t,e,n,i){let r=t.match(n.other.indentCodeCompensation);if(r===null)return e;let o=r[1].length;return e.split(`
`).map(l=>{let c=l.match(n.other.beginningSpace);if(c===null)return l;let[p]=c,m=p.indexOf("	");if(m!==-1&&m<o){if(i)return" ".repeat(4-o)+l.slice(m+1);if(t[o]==="~")return l}return l.slice(Math.min(p.length,o))}).join(`
`)}function hr(t,e,n){let i=t,r;for(;!e.test(i)&&(r=n.other.nestedBlockMarker.exec(i));)i=i.slice(r[0].length);return i}function fr(t,e,n,i){if(!e.includes("<"))return!1;for(let r=0;r<e.length;r++){if(e[r]==="\\"){r++;continue}if(e[r]==="`"){let c=i.inline.code.exec(e.slice(r));if(c){r+=c[0].length-1;continue}}if(e[r]!=="<")continue;let o=t.slice(n+r),l=i.inline.tag.exec(o)||i.inline.autolink.exec(o);if(l){if(l[0].length>e.length-r)return!0;r+=l[0].length-1}}return!1}var at=class{constructor(t){te(this,"options");te(this,"rules");te(this,"lexer");this.options=t||lt}space(t){let e=this.rules.block.newline.exec(t);if(e&&e[0].length>0)return{type:"space",raw:e[0]}}code(t){var n,i;if(!this.options.pedantic&&((i=(n=this.lexer)==null?void 0:n.state.lastToken)==null?void 0:i.type)==="def")return;let e=this.rules.block.code.exec(t);if(e){let r=this.options.pedantic?e[0]:cr(e[0]),o=r.replace(this.rules.other.codeRemoveIndent,"");return{type:"code",raw:r,codeBlockStyle:"indented",text:o}}}fences(t){let e=this.rules.block.fences.exec(t);if(e){let n=e[0],i=Lo(n,e[3]||"",this.rules,this.lexer.state.top&&!this.lexer.state.inBlockquote);e[3]!==void 0&&(i===""||i.endsWith(`
`))&&(i+=`
`);let r=e[2];if(r){let o=0,l=r.length;for(;o<l&&(r[o]===" "||r[o]==="	");)o++;for(;l>o&&(r[l-1]===" "||r[l-1]==="	");)l--;r=r.slice(o,l).replace(this.rules.inline.anyPunctuation,"$1")}return{type:"code",raw:n,lang:r,text:i}}}heading(t){let e=this.rules.block.heading.exec(t);if(e){let n=e[2].trim();if(this.rules.other.endingHash.test(n)){let i=Be(n,"#");(this.options.pedantic||!i||this.rules.other.endingSpaceTabChar.test(i))&&(n=i.trim())}return{type:"heading",raw:Be(e[0],`
`),depth:e[1].length,text:n,tokens:this.lexer.inline(n)}}}hr(t){let e=this.rules.block.hr.exec(t);if(e)return{type:"hr",raw:Be(e[0],`
`)}}blockquote(t){let e=this.rules.block.blockquote.exec(t);if(e){let n=Be(e[0],`
`).split(`
`),i="",r="",o=[];for(;n.length>0;){let l=!1,c=[],p;for(p=0;p<n.length;p++)if(this.rules.other.blockquoteStart.test(n[p]))c.push(n[p]),l=!0;else if(!l)c.push(n[p]);else break;n=n.slice(p);let m=c.join(`
`),h=(this.lexer.state.top&&!this.lexer.state.inBlockquote&&m.includes("	")?Ro(c):m).replace(this.rules.other.blockquoteMarkerWhitespace,(k,_,y)=>y.startsWith(" ")?_+" "+y.slice(1):_+Mt(y,_.length)).replace(this.rules.other.blockquoteSetextReplace,`
    $1`).replace(this.rules.other.blockquoteSetextReplace2,"");i=i?`${i}
${m}`:m,r=r?`${r}
${h}`:h;let d=this.lexer.state.top,S=this.lexer.state.inBlockquote,f=this.lexer.state.lastToken;if(this.lexer.state.top=!0,this.lexer.state.inBlockquote=!0,this.lexer.blockTokens(h,o,!0),this.lexer.state.top=d,this.lexer.state.inBlockquote=S,n.length===0)break;let x=o.length-1;for(;!this.options.pedantic&&x>=0&&o[x].type==="space";)x--;let v=o[x],T=o.slice(x+1).map(k=>k.raw).join("");if((v==null?void 0:v.type)==="code"||(v==null?void 0:v.type)==="heading"||(v==null?void 0:v.type)==="hr"||(v==null?void 0:v.type)==="html"||(v==null?void 0:v.type)==="table")break;if((v==null?void 0:v.type)==="blockquote"){let k=v,_=n.join(`
`),y=k.raw+T+`
`+_.replace(this.rules.other.blockquoteSetextReplace2,"");this.lexer.state.inBlockquote=!0,this.lexer.state.lastToken=o[x-1];let j=this.blockquote(y);this.lexer.state.inBlockquote=S,this.lexer.state.lastToken=f,o.splice(x,o.length-x,j);let I=y.substring(j.raw.length).replace(/^\n/,""),N=I?I.split(`
`).length:0,F=N?n.slice(0,-N):n;if(F.length>0&&(i=`${i}
${F.join(`
`)}`),r=r.substring(0,r.length-T.length-k.text.length)+j.text,n=n.slice(F.length),n.length>0&&this.rules.other.blockquoteStart.test(n[0]))continue;break}else if((v==null?void 0:v.type)==="list"){let k=v,_=k.raw+T+`
`+n.join(`
`);this.lexer.state.inBlockquote=!0,this.lexer.state.lastToken=o[x-1];let y=this.list(_);this.lexer.state.top=d,this.lexer.state.inBlockquote=S,this.lexer.state.lastToken=f,o.splice(x,o.length-x,y);let j=k.raw.length+T.length,I=y.raw.length>j?_.slice(j+1,y.raw.length).split(`
`).length:0;if(I>0){let N=n.slice(0,I).join(`
`);i=`${i}
${N}`,r=`${r}
${N}`}if(n=n.slice(I),n.length>0&&!this.rules.other.blockquoteStart.test(n[0]))break;continue}}return{type:"blockquote",raw:i,tokens:o,text:r}}}list(t){var n;let e=this.rules.block.list.exec(t);if(e){if(!this.options.pedantic&&((n=this.lexer.state.lastToken)==null?void 0:n.type)==="text"&&!this.rules.other.listInterruptsParagraph.test(t))return;let i=t,r=()=>i.length-t.length,o=e[1].trim(),l=o.length>1,c={type:"list",raw:"",ordered:l,start:l?+o.slice(0,-1):"",loose:!1,items:[]};o=l?`\\d{1,9}\\${o.slice(-1)}`:`\\${o}`,this.options.pedantic&&(o=l?o:"[*+-]");let p=this.rules.other.listItemRegex(o),m=!1;for(;t;){let f=!1,x="";if(!(e=p.exec(t))||this.rules.block.hr.test(t))break;let v=r();t=t.substring(e[0].length);let T=e[2].split(`
`,1)[0],k=e[1].length,_=this.options.pedantic?Mt(T,k):T.replace(this.rules.other.leadingSpaceTab,F=>Mt(F,k)),y=t.split(`
`,1)[0],j=!_.trim(),I=0;if(this.options.pedantic?(I=2,x=_.trimStart()):j?I=k+1:(I=_.search(this.rules.other.nonSpaceChar),I=I>4?1:I,x=_.slice(I),_=x,I+=k),j&&this.rules.other.blankLine.test(y)&&(t=t.substring(y.length+1),f=!0),!f){let F=this.rules.other.nextBulletRegex(I),M=this.rules.other.hrRegex(I),U=this.rules.other.fencesBeginRegex(I),K=this.options.pedantic?this.rules.other.pedanticHeadingBeginRegex(I):this.rules.other.headingBeginRegex(I),G=this.rules.other.htmlBeginRegex(I),O=this.rules.other.blockquoteBeginRegex(I),q=!1,Z=this.options.pedantic?-2:-1,L=0,V=0;for(;t;){let B=t.split(`
`,1)[0],H;if(y=B,this.options.pedantic?(y=y.replace(this.rules.other.listReplaceNesting,"  "),H=y):H=y.replace(this.rules.other.leadingSpaceTab,Q=>Mt(Q)),U.test(y)||K.test(y)||G.test(y)||O.test(y)||F.test(y)||M.test(y))break;if(H.search(this.rules.other.nonSpaceChar)>=I||!y.trim())x+=`
`+H.slice(I),q=!1;else{if(j)break;if(Z>-2&&V<=x.length){for(let P of x.slice(V).split(`
`)){let Y=P.search(this.rules.other.nonSpaceChar);if(Z>=0&&Y>=0&&(Y>=Z+4||!this.rules.other.listTextInterrupt.test(P.slice(Y))))continue;Z=-1;let ce=P.includes("	")?P:hr(P,M,this.rules),he=ce.search(this.rules.other.nonSpaceChar);if(he<0||he>3)continue;let He=ce.slice(he);if(!this.rules.other.listTextInterrupt.test(He))Z=P.length-He.length,L=ce===P?Z+4:0;else if("`~<".includes(He[0])){Z=-2;break}}V=x.length+1}let Q=_;if(!this.options.pedantic&&!x.includes(`
`)&&!_.includes("	")&&(Q=hr(_,M,this.rules),!Q.trim()))break;let be=Q.replace(this.rules.other.tabCharGlobal,"    ").search(this.rules.other.nonSpaceChar)>=4;if(be&&Z<0||U.test(Q)||K.test(Q)||G.test(Q)||M.test(Q))break;if(!this.options.pedantic&&!q){let P=_.replace(this.rules.other.nestedContainerMarkers,"");if(this.rules.block.fences.test(P)||this.rules.block.heading.test(P)||this.rules.block.hr.test(P))break}let we=!this.options.pedantic&&this.rules.other.listSetextUnderline.test(y)&&(be||!y.includes("	")&&this.rules.block.lheading.test(`${_}
${y}`))?" ".repeat(be?L:4)+y.trimStart():y,E=!this.options.pedantic&&!q&&H.startsWith("    ")?this.rules.block.list.exec(_):null;if(E!=null&&E[2]){let P=E[1].length,Y=E[2].replace(this.rules.other.leadingSpaceTab,he=>Mt(he,P)),ce=Y.search(this.rules.other.nonSpaceChar);ce>0&&ce<=4&&!this.rules.other.nestedBlockMarker.test(Y.slice(ce))&&H.search(this.rules.other.nonSpaceChar)>=P+ce&&this.rules.other.listInterruptsParagraph.test(H.slice(P+ce))&&(we=`    ${H}`)}x+=`
`+we,V=x.length+1,q=!0}j=!y.trim(),t=t.substring(B.length+1),_=H.slice(I)}}let N=i.slice(v,r());c.loose||(m?c.loose=!0:this.rules.other.doubleBlankLine.test(N)&&(m=!0)),c.items.push({type:"list_item",raw:N,task:!!this.options.gfm&&this.rules.other.listIsTask.test(x),loose:!1,text:x,tokens:[]})}let h=c.items.at(-1);if(h)h.raw=h.raw.trimEnd(),h.text=h.text.trimEnd();else return;c.raw=i.slice(0,r()).trimEnd();let d=[],S=this.lexer.state.top;for(let f of c.items)if(this.lexer.state.top=!1,d.push(this.lexer.inlineQueue.length),f.tokens=this.lexer.blockTokens(f.text,[]),!c.loose){let x=f.tokens.filter(T=>T.type==="space"),v=x.length>0&&x.some(T=>this.rules.other.anyLine.test(T.raw));c.loose=v}this.lexer.state.top=S;for(let f=0;f<c.items.length;f++){let x=c.items[f],v=x.tokens[0];if(x.task&&((v==null?void 0:v.type)==="text"||(v==null?void 0:v.type)==="paragraph")){x.text=x.text.replace(this.rules.other.listReplaceTask,""),v.raw=v.raw.replace(this.rules.other.listReplaceTask,""),v.text=v.text.replace(this.rules.other.listReplaceTask,"");let T=this.lexer.inlineQueue;for(let _=d[f];_<T.length;_++)if(T[_].tokens===v.tokens){T[_].src=T[_].src.replace(this.rules.other.listReplaceTask,"");break}let k=this.rules.other.listTaskCheckbox.exec(x.raw);if(k){let _={type:"checkbox",raw:k[0]+" ",checked:k[0]!=="[ ]"};x.checked=_.checked,c.loose?x.tokens[0]&&["paragraph","text"].includes(x.tokens[0].type)&&"tokens"in x.tokens[0]&&x.tokens[0].tokens?(x.tokens[0].raw=_.raw+x.tokens[0].raw,x.tokens[0].text=_.raw+x.tokens[0].text,x.tokens[0].tokens.unshift(_)):x.tokens.unshift({type:"paragraph",raw:_.raw,text:_.raw,tokens:[_]}):x.tokens.unshift(_)}}else x.task&&(x.task=!1)}if(c.loose)for(let f of c.items){f.loose=!0;for(let x of f.tokens)x.type==="text"&&(x.type="paragraph")}return c}}html(t){var n;let e=this.rules.block.html.exec(t);if(e){let i=(n=this.lexer.state.lastToken)==null?void 0:n.type;if(!this.options.pedantic&&(i==="paragraph"||i==="text")&&!this.rules.other.htmlBeginRegex(4).test(t))return;let r=cr(e[0]);return{type:"html",block:!0,raw:r,pre:e[1]==="pre"||e[1]==="script"||e[1]==="style",text:r}}}def(t){let e=this.rules.block.def.exec(t);if(e){if(!this.rules.other.startAngleBracket.test(e[2])&&ur(e[2],"()")!==-1)return;let n=dn(e[1],this.options.pedantic),i=e[2]?e[2].replace(this.rules.other.hrefBrackets,"$1").replace(this.rules.inline.anyPunctuation,"$1"):"",r=e[3]?e[3].substring(1,e[3].length-1).replace(this.rules.inline.anyPunctuation,"$1"):e[3];return{type:"def",tag:n,raw:Be(e[0],`
`),href:i,title:r}}}table(t){let e,n;if(this.options.gfm&&!this.options.pedantic){let l=this.rules.other.tableHeader.exec(t);if(!l||!this.rules.other.tableDelimiter.test(l[2])||(e=Hn(l[1]),n=l[2].replace(this.rules.other.tableAlignChars,"").split("|"),e.length!==n.length))return}let i=this.rules.block.table.exec(t);if(!i||!this.rules.other.tableDelimiter.test(i[2]))return;e??(e=Hn(i[1])),n??(n=i[2].replace(this.rules.other.tableAlignChars,"").split("|"));let r=this.rules.other.tableContent.test(i[3]??"")?i[3].replace(this.rules.other.tableRowBlankLine,"").split(`
`):[],o={type:"table",raw:Be(i[0],`
`),header:[],align:[],rows:[]};if(e.length===n.length){for(let l of n)this.rules.other.tableAlignRight.test(l)?o.align.push("right"):this.rules.other.tableAlignCenter.test(l)?o.align.push("center"):this.rules.other.tableAlignLeft.test(l)?o.align.push("left"):o.align.push(null);for(let l=0;l<e.length;l++)o.header.push({text:e[l],tokens:this.lexer.inline(e[l]),header:!0,align:o.align[l]});for(let l of r)o.rows.push(Hn(l,o.header.length).map((c,p)=>({text:c,tokens:this.lexer.inline(c),header:!1,align:o.align[p]})));return o}}lheading(t){var n,i;let e=(!this.options.pedantic&&((i=(n=this.lexer)==null?void 0:n.state.lastToken)==null?void 0:i.type)==="def"?this.rules.block.lheadingAfterDef:this.rules.block.lheading).exec(t);if(e){let r=e[1].trim();return{type:"heading",raw:Be(e[0],`
`),depth:e[2].charAt(0)==="="?1:2,text:r,tokens:this.lexer.inline(r)}}}paragraph(t){let e=this.rules.block.paragraph.exec(t);if(e){let n=e[1].charAt(e[1].length-1)===`
`?e[1].slice(0,-1):e[1];return{type:"paragraph",raw:e[0],text:n,tokens:this.lexer.inline(n)}}}text(t){let e=this.rules.block.text.exec(t);if(e){let n=e[0],i=e[0],r=this.rules.other.textIndentedContinuation.exec(t.slice(n.length));return r&&(n+=r[0],i+=r[0].replace(this.rules.other.codeRemoveIndent,"")),{type:"text",raw:n,text:i,tokens:this.lexer.inline(i)}}}escape(t){if(t.charCodeAt(0)!==92)return;let e=this.rules.inline.escape.exec(t);if(e)return{type:"escape",raw:e[0],text:e[1]}}tag(t){if(t.charCodeAt(0)!==60)return;let e=this.rules.inline.tag.exec(t);if(e)return!this.lexer.state.inLink&&this.rules.other.startATag.test(e[0])?this.lexer.state.inLink=!0:this.lexer.state.inLink&&this.rules.other.endATag.test(e[0])&&(this.lexer.state.inLink=!1),!this.lexer.state.inRawBlock&&this.rules.other.startPreScriptTag.test(e[0])?this.lexer.state.inRawBlock=!0:this.lexer.state.inRawBlock&&this.rules.other.endPreScriptTag.test(e[0])&&(this.lexer.state.inRawBlock=!1),{type:"html",raw:e[0],inLink:this.lexer.state.inLink,inRawBlock:this.lexer.state.inRawBlock,block:!1,text:e[0]}}link(t){if(this.lexer.state.linkParenPossible===!1)return;let e=t.charCodeAt(0);if(e!==91&&e!==33)return;let n=this.rules.inline.link.exec(t);if(n){let i=n[0].charAt(0)==="!"?2:1;if(!this.options.pedantic&&fr(t,n[1],i,this.rules))return;let r=n[2].trim();if(!this.options.pedantic&&this.rules.other.startAngleBracket.test(r)){if(!this.rules.other.endAngleBracket.test(r))return;let p=Be(r.slice(0,-1),"\\");if((r.length-p.length)%2===0)return}else{let p=ur(n[2],"()");if(p===-2)return;if(p>-1){let m=(n[0].indexOf("!")===0?5:4)+n[1].length+p;n[2]=n[2].substring(0,p),n[0]=n[0].substring(0,m).trim(),n[3]=""}}let o=Be(n[0].slice(0,-1),"\\");if((n[0].length-o.length)%2===0)return;let l=n[2],c="";if(this.options.pedantic){let p=this.rules.other.pedanticHrefTitle.exec(l);p&&(l=p[1],c=p[3])}else c=n[3]?n[3].slice(1,-1):"";return this.options.pedantic&&(l=l.trim()),this.rules.other.startAngleBracket.test(l)&&(this.options.pedantic&&!this.rules.other.endAngleBracket.test(r)?l=l.slice(1):l=l.slice(1,-1)),dr(n,{href:l&&l.replace(this.rules.inline.anyPunctuation,"$1"),title:c&&c.replace(this.rules.inline.anyPunctuation,"$1")},n[0],this.lexer,this.rules)}}reflink(t,e){let n=t.charCodeAt(0);if(n!==91&&n!==33)return;let i;if((i=this.rules.inline.reflink.exec(t))||(i=this.rules.inline.nolink.exec(t))){let r=i[0].charAt(0)==="!"?2:1;if(!this.options.pedantic&&fr(t,i[1],r,this.rules))return;let o=e[dn(i[2]||i[1],this.options.pedantic)];if(!o){let l=i[0].charAt(0);return{type:"text",raw:l,text:l}}return dr(i,o,i[0],this.lexer,this.rules)}}emStrong(t,e,n=""){let i=this.rules.inline.emStrongLDelim.exec(t);if(!i||!i[1]&&!i[2]&&!i[3]&&!i[4])return;let r=i[0][0],o=n===r,l=e.length-t.length,c=l;for(;!this.options.pedantic&&c>0&&e[c-1]===r;)c--;let p=[...e.slice(Math.max(0,c-2),c)].at(-1)??"",m=p==="*"||p==="_"||!!this.rules.inline.punctuation.exec(p);c<l&&(n=p);let h=c<l?m:n==="*"||n==="_"||!!this.rules.inline.punctuation.exec(n);if(i[4]&&n.match(this.rules.other.unicodeAlphaNumeric))return;let d=i[1]||i[3]||"";if(!d||!n||h){let S=[...i[0]].length-1,f,x,v=S,T=0,k=l-c+S,_=!this.options.pedantic&&!!p.trim()&&(!!d||r==="*"&&!m);if(r!=="*"&&r!=="_")return;let y=r==="*"?this.rules.inline.emStrongRDelimAst:this.rules.inline.emStrongRDelimUnd,j=$r(this,e,r),I=e.length-t.length+S;if(j<I)return;e=e.slice(-1*t.length+S);let N=j-I;for(y.lastIndex=0;(i=y.exec(e))!==null&&!(i.index>N);){if(f=i[1]||i[2]||i[3]||i[4]||i[5]||i[6],!f)continue;x=[...f].length;let F=x>v-S;if(i[3]||i[4]){v+=x;continue}else if((i[5]||i[6]||_&&F)&&k%3&&!((k+x)%3)){if(o&&(i[5]||i[6]))break;T+=x;continue}if(v-=x,v>0)continue;x=Math.min(x,x+v+T);let M=[...i[0]][0].length,U=t.slice(0,S+i.index+M+x);if(Math.min(S,x)%2){let G=U.slice(1,-1);return{type:"em",raw:U,text:G,tokens:this.lexer.inlineTokens(G)}}let K=U.slice(2,-2);return{type:"strong",raw:U,text:K,tokens:this.lexer.inlineTokens(K)}}}}codespan(t){if(t.charCodeAt(0)!==96)return;let e=this.rules.inline.code.exec(t);if(e){let n=e[2].replace(this.rules.other.newLineCharGlobal," "),i=this.rules.other.nonSpaceChar.test(n),r=this.rules.other.startingSpaceChar.test(n)&&this.rules.other.endingSpaceChar.test(n);return i&&r&&(n=n.substring(1,n.length-1)),{type:"codespan",raw:e[0],text:n}}}br(t){let e=t.charCodeAt(0);if(e!==32&&e!==92&&e!==10)return;let n=this.rules.inline.br.exec(t);if(n)return{type:"br",raw:n[0]}}del(t,e,n=""){if(t.charCodeAt(0)!==126)return;let i=this.rules.inline.delLDelim.exec(t);if(i&&(!i[1]||!n||this.rules.inline.punctuation.exec(n))){let r=[...i[0]].length-1,o,l,c=r,p=this.rules.inline.delRDelim,m=Br(this,e),h=e.length-t.length+r;if(m<h)return;e=e.slice(-1*t.length+r);let d=m-h;for(p.lastIndex=0;(i=p.exec(e))!==null&&!(i.index>d);){if(o=i[1]||i[2]||i[3]||i[4]||i[5]||i[6],!o||(l=[...o].length,l!==r))continue;if(i[3]||i[4]){c+=l;continue}if(c-=l,c>0)continue;l=Math.min(l,l+c);let S=[...i[0]][0].length,f=t.slice(0,r+i.index+S+l),x=f.slice(r,-r);return{type:"del",raw:f,text:x,tokens:this.lexer.inlineTokens(x)}}}}autolink(t){if(t.charCodeAt(0)!==60)return;let e=this.rules.inline.autolink.exec(t);if(e){let n,i;return e[2]==="@"?(n=e[1],i="mailto:"+n):(n=e[1],i=n),{type:"link",raw:e[0],text:n,href:i,autolink:!0,tokens:[{type:"text",raw:n,text:n}]}}}url(t){var n;let e;if(e=this.rules.inline.url.exec(t)){let i,r;if(e[2]==="@")i=e[0],r="mailto:"+i;else{let o;do o=e[0],e[0]=((n=this.rules.inline._backpedal.exec(e[0]))==null?void 0:n[0])??"";while(o!==e[0]);i=e[0],e[1]==="www."?r="http://"+e[0]:r=e[0]}return{type:"link",raw:e[0],text:i,href:r,autolink:!0,tokens:[{type:"text",raw:i,text:i}]}}}inlineText(t){let e=this.rules.inline.text.exec(t);if(e){let n=this.lexer.state.inRawBlock;return{type:"text",raw:e[0],text:n?e[0]:Ao(e[0]),escaped:n}}}},Ne,Ur,Xn,Fr,qr,st,Ee=(st=class{constructor(e){Mi(this,Ne);te(this,"tokens");te(this,"options");te(this,"state");te(this,"inlineQueue");te(this,"tokenizer");this.tokens=[],this.tokens.links=Object.create(null),this.options=e||lt,this.options.tokenizer=this.options.tokenizer||new at,this.tokenizer=this.options.tokenizer,this.tokenizer.options=this.options,this.tokenizer.lexer=this,this.inlineQueue=[],this.state={inLink:!1,inRawBlock:!1,linkEmitted:!1,linkParenPossible:!0,top:!0,inBlockquote:!1};let n={other:ee,block:sn.normal,inline:Dt.normal};this.options.pedantic?(n.block=sn.pedantic,n.inline=Dt.pedantic):this.options.gfm&&(n.block=sn.gfm,this.options.breaks?n.inline=Dt.breaks:n.inline=Dt.gfm),this.tokenizer.rules=n}static get rules(){return{block:sn,inline:Dt}}static lex(e,n){return new st(n).lex(e)}static lexInline(e,n){let i=new st(n);return e.includes("\r")&&(e=e.replace(ee.carriageReturn,`
`)),i.inlineTokens(e)}lex(e){e=e.replace(ee.carriageReturn,`
`),this.blockTokens(e,this.tokens);for(let n=0;n<this.inlineQueue.length;n++){let i=this.inlineQueue[n];this.state.inRawBlock=!1,this.inlineTokens(i.src,i.tokens)}return this.inlineQueue=[],this.tokens}blockTokens(e,n=[],i=!1){var p,m,h;this.tokenizer.lexer=this;let r=this.state.lastToken;this.options.pedantic&&(e=e.replace(ee.tabCharGlobal,"    ").replace(ee.spaceLine,""));let o=1/0,l,c=this.options.gfm&&!this.options.pedantic&&this.tokenizer.paragraph===at.prototype.paragraph;for(;e;){if(e.length<o)o=e.length;else{this.infiniteLoopError(e.charCodeAt(0));break}this.state.lastToken=n.at(-1);let d;if((m=(p=this.options.extensions)==null?void 0:p.block)!=null&&m.some(f=>(d=f.call({lexer:this},e,n))?(e=e.substring(d.raw.length),n.push(d),!0):!1))continue;if(d=this.tokenizer.space(e)){e=e.substring(d.raw.length);let f=n.at(-1);d.raw.length===1&&f!==void 0?f.raw+=`
`:n.push(d);continue}if(d=this.tokenizer.code(e)){e=e.substring(d.raw.length);let f=n.at(-1);(f==null?void 0:f.type)==="paragraph"||(f==null?void 0:f.type)==="text"?(f.raw+=(f.raw.endsWith(`
`)?"":`
`)+d.raw,f.text+=`
`+d.text,this.inlineQueue.at(-1).src=f.text):n.push(d);continue}if(d=this.tokenizer.fences(e)){e=e.substring(d.raw.length),n.push(d);continue}if(d=this.tokenizer.heading(e)){e=e.substring(d.raw.length),n.push(d);continue}if(d=this.tokenizer.hr(e)){e=e.substring(d.raw.length),n.push(d);continue}if(d=this.tokenizer.blockquote(e)){e=e.substring(d.raw.length),n.push(d);continue}if(d=this.tokenizer.list(e)){e=e.substring(d.raw.length),n.push(d);continue}if(d=this.tokenizer.html(e)){e=e.substring(d.raw.length),n.push(d);continue}if(d=this.tokenizer.def(e)){e=e.substring(d.raw.length);let f=n.at(-1);(f==null?void 0:f.type)==="paragraph"||(f==null?void 0:f.type)==="text"?(f.raw+=(f.raw.endsWith(`
`)?"":`
`)+d.raw,f.text+=`
`+d.raw,this.inlineQueue.at(-1).src=f.text):(this.tokens.links[d.tag]||(this.tokens.links[d.tag]={href:d.href,title:d.title}),n.push(d));continue}if(d=this.tokenizer.table(e)){e=e.substring(d.raw.length),n.push(d);continue}if(d=this.tokenizer.lheading(e)){e=e.substring(d.raw.length),n.push(d);continue}let S=e;if((h=this.options.extensions)!=null&&h.startBlock){let f=1/0,x=e.slice(1),v;this.options.extensions.startBlock.forEach(T=>{v=T.call({lexer:this},x),typeof v=="number"&&v>=0&&(f=Math.min(f,v))}),f<1/0&&f>=0&&(S=e.substring(0,f+1))}if(this.state.top&&(d=this.tokenizer.paragraph(S))){let f=n.at(-1);(i||f===l&&c)&&(f==null?void 0:f.type)==="paragraph"?(f.raw+=(f.raw.endsWith(`
`)?"":`
`)+d.raw,f.text+=`
`+d.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=f.text,l=f):(n.push(d),l=d),i=S.length!==e.length,e=e.substring(d.raw.length);continue}if(d=this.tokenizer.text(e)){e=e.substring(d.raw.length);let f=n.at(-1);(f==null?void 0:f.type)==="text"?(f.raw+=(f.raw.endsWith(`
`)?"":`
`)+d.raw,f.text+=`
`+d.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=f.text):n.push(d);continue}if(e){this.infiniteLoopError(e.charCodeAt(0));break}}return this.state.top=!0,this.state.lastToken=r,n}inline(e,n=[]){return this.inlineQueue.push({src:e,tokens:n}),n}linkInText(e){if(!e.includes("["))return!1;let n=this.tokenizer.rules.inline.link;for(let i of e.matchAll(this.tokenizer.rules.inline.blockSkip))if(n.test(i[0])&&e.charAt(i.index-1)!=="!")return!0;for(let i of e.matchAll(this.tokenizer.rules.inline.reflinkSearch)){let r=i[0],o=r.lastIndexOf("[");if(!(r.charAt(0)==="!"||!Object.hasOwn(this.tokens.links,dn(r.slice(o+1,-1),this.options.pedantic)))&&!(o>1&&this.linkInText(r.slice(1,o-1))))return!0}return!1}inlineTokens(e,n=[]){this.tokenizer.lexer=this;let i=this.state.linkParenPossible;this.state.linkParenPossible=e.includes(")");try{return xt(this,Ne,Ur).call(this,e,n)}finally{this.state.linkParenPossible=i}}infiniteLoopError(e){let n="Infinite loop on byte: "+e;if(this.options.silent)console.error(n);else throw new Error(n)}},Ne=new WeakSet,Ur=function(e,n){var o;let i=e.includes("*")||e.includes("_")||e.includes("~"),r=i||(o=this.options.hooks)!=null&&o.emStrongMask||this.tokenizer.emStrong!==at.prototype.emStrong||this.tokenizer.del!==at.prototype.del?xt(this,Ne,qr).call(this,e):e;if(!i)return xt(this,Ne,Xn).call(this,e,r,n);jo(this.tokenizer,r);try{return xt(this,Ne,Xn).call(this,e,r,n)}finally{Eo(this.tokenizer)}},Xn=function(e,n,i){var c,p,m;let r=!1,o="",l=1/0;for(;e;){if(e.length<l)l=e.length;else{this.infiniteLoopError(e.charCodeAt(0));break}r||(o=""),r=!1;let h;if((p=(c=this.options.extensions)==null?void 0:c.inline)!=null&&p.some(f=>(h=f.call({lexer:this},e,i))?(e=e.substring(h.raw.length),i.push(h),!0):!1))continue;if(h=this.tokenizer.escape(e)){e=e.substring(h.raw.length),i.push(h);continue}if(h=this.tokenizer.tag(e)){e=e.substring(h.raw.length),i.push(h);continue}if(h=this.tokenizer.link(e)){e=e.substring(h.raw.length),i.push(h);continue}if(h=this.tokenizer.reflink(e,this.tokens.links)){e=e.substring(h.raw.length);let f=i.at(-1);h.type==="text"&&(f==null?void 0:f.type)==="text"?(f.raw+=h.raw,f.text+=h.text):i.push(h);continue}let d=e[0];if(d==="*"||d==="_"){let f=n.length-e.length;if($r(this.tokenizer,n,d)<=f){let x=1;for(;x<e.length&&e.charCodeAt(x)===d.charCodeAt(0);)x++;let v=e.substring(0,x),T=i.at(-1);(T==null?void 0:T.type)==="text"&&!!T.escaped===this.state.inRawBlock?(T.raw+=v,T.text+=v):i.push({type:"text",raw:v,text:v,escaped:this.state.inRawBlock}),e=e.substring(x),o=d,r=!0;continue}}else if(d==="~"){let f=n.length-e.length;if(Br(this.tokenizer,n)<=f){let x=1;for(;x<e.length&&e.charCodeAt(x)===126;)x++;let v=e.substring(0,x),T=i.at(-1);(T==null?void 0:T.type)==="text"&&!!T.escaped===this.state.inRawBlock?(T.raw+=v,T.text+=v):i.push({type:"text",raw:v,text:v,escaped:this.state.inRawBlock}),e=e.substring(x),o=d,r=!0;continue}}if(h=this.tokenizer.emStrong(e,n,o)){e=e.substring(h.raw.length),i.push(h);continue}if(h=this.tokenizer.codespan(e)){e=e.substring(h.raw.length),i.push(h);continue}if(h=this.tokenizer.br(e)){e=e.substring(h.raw.length),i.push(h);continue}if(h=this.tokenizer.del(e,n,o)){e=e.substring(h.raw.length),i.push(h);continue}if(h=this.tokenizer.autolink(e)){e=e.substring(h.raw.length),i.push(h);continue}if(!this.state.inLink&&(h=this.tokenizer.url(e))){e=e.substring(h.raw.length),i.push(h);continue}let S=e;if((m=this.options.extensions)!=null&&m.startInline){let f=1/0,x=e.slice(1),v;this.options.extensions.startInline.forEach(T=>{v=T.call({lexer:this},x),typeof v=="number"&&v>=0&&(f=Math.min(f,v))}),f<1/0&&f>=0&&(S=e.substring(0,f+1))}if(h=this.tokenizer.inlineText(S)){e=e.substring(h.raw.length),h.raw.slice(-1)!=="_"&&(o=h.raw.slice(-1)),r=!0;let f=i.at(-1);(f==null?void 0:f.type)==="text"?(f.raw+=h.raw,f.text+=h.text):i.push(h);continue}if(e){this.infiniteLoopError(e.charCodeAt(0));break}}return i},Fr=function(e,n){let{blockSkip:i,tag:r,autolink:o}=this.tokenizer.rules.inline,l="",c=0,p;for(i.lastIndex=0;p=i.exec(e);){let m=p.index+(p[2]?p[2].length:0),h=p.index+p[0].length;if(e.charAt(m)==="<"){let d=n.slice(m),S=r.exec(d)||o.exec(d);if(!S){i.lastIndex=m+1;continue}h=m+S[0].length,i.lastIndex=h}l+=e.slice(c,m)+"["+"a".repeat(h-m-2)+"]",c=h}return l+e.slice(c)},qr=function(e){var i,r;let n=e;if(this.tokens.links&&e.includes("[")){let o=this.tokenizer.rules.inline.reflinkSearch,l=c=>{let p=c.lastIndexOf("[");if(!Object.hasOwn(this.tokens.links,dn(c.slice(p+1,-1),this.options.pedantic)))return c;if(p>1&&c.charAt(0)!=="!"){let m=c.slice(1,p-1);if(this.linkInText(m))return"["+m.replace(o,l)+"]["+"a".repeat(c.length-p-2)+"]"}return"["+"a".repeat(c.length-2)+"]"};n=n.replace(o,l)}return n=n.replace(this.tokenizer.rules.inline.anyPunctuationOutsideCode,(o,l,c)=>c?"+".repeat(o.length):l?l+o.slice(l.length,-l.length).replace(/`/g,"+")+l:o),n=xt(this,Ne,Fr).call(this,n,e),n=((r=(i=this.options.hooks)==null?void 0:i.emStrongMask)==null?void 0:r.call({lexer:this},n))??n,n},st);function Kn(t,e=!1){let n;for(let i=0;i<t.length;i++){let r=t[i],o=r;if(r.type==="codespan"||r.type==="escape"||e&&r.type==="text"){let l=ve(r.text,!0);l!==r.text&&(o={...r,text:l})}else if(r.type==="link"&&r.autolink){let l=ve(r.text,!0),c=r.tokens,p=c&&(c.length===1&&c[0].type==="text"&&c[0].text===r.text?l!==r.text?[{...c[0],text:l}]:c:Kn(c,!0));(l!==r.text||p!==c)&&(o=p!==c?{...r,text:l,tokens:p}:{...r,text:l})}else if("tokens"in r&&r.tokens){let l=Kn(r.tokens,e);l!==r.tokens&&(o={...r,tokens:l})}o!==r?(n||(n=t.slice(0,i)),n.push(o)):n&&n.push(r)}return n||t}var hn=class{constructor(t){te(this,"options");te(this,"parser");this.options=t||lt}space(t){return""}code({text:t,lang:e,escaped:n}){var o;let i=(o=(e||"").trim().match(ee.notSpaceStart))==null?void 0:o[0],r=t?t.replace(ee.endingNewline,"")+`
`:"";return i?'<pre><code class="language-'+ve(i)+'">'+(n?r:ve(r,!0))+`</code></pre>
`:"<pre><code>"+(n?r:ve(r,!0))+`</code></pre>
`}blockquote({tokens:t}){return`<blockquote>
${this.parser.parse(t)}</blockquote>
`}html({text:t}){return t}def(t){return""}heading({tokens:t,depth:e}){return`<h${e}>${this.parser.parseInline(t)}</h${e}>
`}hr(t){return`<hr>
`}list(t){let e=t.ordered,n=t.start,i="";for(let l=0;l<t.items.length;l++){let c=t.items[l];i+=this.listitem(c)}let r=e?"ol":"ul",o=e&&n!==1?' start="'+n+'"':"";return"<"+r+o+`>
`+i+"</"+r+`>
`}listitem(t){return`<li>${this.parser.parse(t.tokens)}</li>
`}checkbox({checked:t}){return"<input "+(t?'checked="" ':"")+'disabled="" type="checkbox"> '}paragraph({tokens:t}){return`<p>${this.parser.parseInline(t)}</p>
`}table(t){let e="",n="";for(let r=0;r<t.header.length;r++)n+=this.tablecell(t.header[r]);e+=this.tablerow({text:n});let i="";for(let r=0;r<t.rows.length;r++){let o=t.rows[r];n="";for(let l=0;l<o.length;l++)n+=this.tablecell(o[l]);i+=this.tablerow({text:n})}return i&&(i=`<tbody>${i}</tbody>`),`<table>
<thead>
`+e+`</thead>
`+i+`</table>
`}tablerow({text:t}){return`<tr>
${t}</tr>
`}tablecell(t){let e=this.parser.parseInline(t.tokens),n=t.header?"th":"td";return(t.align?`<${n} align="${t.align}">`:`<${n}>`)+e+`</${n}>
`}strong({tokens:t}){return`<strong>${this.parser.parseInline(t)}</strong>`}em({tokens:t}){return`<em>${this.parser.parseInline(t)}</em>`}codespan({text:t}){return`<code>${ve(t,!0)}</code>`}br(t){return"<br>"}del({tokens:t}){return`<del>${this.parser.parseInline(t)}</del>`}link({href:t,title:e,text:n,tokens:i,autolink:r}){let o=r?ve(n,!0):this.parser.parseInline(i),l=lr(t);if(l===null)return o;t=ve(l,r);let c='<a href="'+t+'"';return e&&(c+=' title="'+ve(e)+'"'),c+=">"+o+"</a>",c}image({href:t,title:e,text:n,tokens:i}){i&&(n=this.parser.parseInline(Kn(i),this.parser.textRenderer));let r=lr(t);if(r===null)return ve(n);t=r;let o=`<img src="${ve(t)}" alt="${ve(n)}"`;return e&&(o+=` title="${ve(e)}"`),o+=">",o}text(t){return"tokens"in t&&t.tokens?this.parser.parseInline(t.tokens):"escaped"in t&&t.escaped?t.text:ve(t.text)}},pi=class{constructor(){te(this,"parser")}strong({text:t,tokens:e}){return e?this.parser.parseInline(e,this):t}em({text:t,tokens:e}){return e?this.parser.parseInline(e,this):t}codespan({text:t}){return t}del({text:t,tokens:e}){return e?this.parser.parseInline(e,this):t}html({text:t}){return t}text({text:t}){return t}link({text:t,tokens:e}){return e?this.parser.parseInline(e,this):t}image({text:t,tokens:e}){return e?this.parser.parseInline(e,this):t}br(){return`
`}checkbox({raw:t}){return t}},Re=class Qn{constructor(e){te(this,"options");te(this,"renderer");te(this,"textRenderer");this.options=e||lt,this.options.renderer=this.options.renderer||new hn,this.renderer=this.options.renderer,this.renderer.options=this.options,this.renderer.parser=this,this.textRenderer=new pi,this.textRenderer.parser=this}static parse(e,n){return new Qn(n).parse(e)}static parseInline(e,n){return new Qn(n).parseInline(e)}parse(e){var i;this.renderer.parser=this;let n="";for(let r=0;r<e.length;r++){let o=e[r],l=(i=this.options.extensions)==null?void 0:i.renderers;if(l&&Object.hasOwn(l,o.type)&&l[o.type]){let p=o,m=l[p.type].call({parser:this},p);if(m!==!1||!["space","hr","heading","code","table","blockquote","list","checkbox","html","def","paragraph","text"].includes(p.type)){n+=m===!1?"":m??"";continue}}let c=o;switch(c.type){case"space":{n+=this.renderer.space(c);break}case"hr":{n+=this.renderer.hr(c);break}case"heading":{n+=this.renderer.heading(c);break}case"code":{n+=this.renderer.code(c);break}case"table":{n+=this.renderer.table(c);break}case"blockquote":{n+=this.renderer.blockquote(c);break}case"list":{n+=this.renderer.list(c);break}case"checkbox":{n+=this.renderer.checkbox(c);break}case"html":{n+=this.renderer.html(c);break}case"def":{n+=this.renderer.def(c);break}case"paragraph":{n+=this.renderer.paragraph(c);break}case"text":{n+=this.renderer.text(c);break}default:{let p='Token with "'+c.type+'" type was not found.';if(this.options.silent)return console.error(p),"";throw new Error(p)}}}return n}parseInline(e,n=this.renderer){var r;n.parser=this;let i="";for(let o=0;o<e.length;o++){let l=e[o],c=(r=this.options.extensions)==null?void 0:r.renderers;if(c&&Object.hasOwn(c,l.type)&&c[l.type]){let m=c[l.type].call({parser:this},l);if(m!==!1||!["escape","html","link","image","checkbox","strong","em","codespan","br","del","text"].includes(l.type)){i+=m===!1?"":m??"";continue}}let p=l;switch(p.type){case"escape":{i+=n.text(p);break}case"html":{i+=n.html(p);break}case"link":{i+=n.link(p);break}case"image":{i+=n.image(p);break}case"checkbox":{i+=n.checkbox(p);break}case"strong":{i+=n.strong(p);break}case"em":{i+=n.em(p);break}case"codespan":{i+=n.codespan(p);break}case"br":{i+=n.br(p);break}case"del":{i+=n.del(p);break}case"text":{i+=n.text(p);break}default:{let m='Token with "'+p.type+'" type was not found.';if(this.options.silent)return console.error(m),"";throw new Error(m)}}}return i}},ln,it=(ln=class{constructor(t){te(this,"options");te(this,"block");this.options=t||lt}preprocess(t){return t}postprocess(t){return t}processAllTokens(t){return t}emStrongMask(t){return t}provideLexer(t=this.block){return t?Ee.lex:Ee.lexInline}provideParser(t=this.block){return t?Re.parse:Re.parseInline}},te(ln,"passThroughHooks",new Set(["preprocess","postprocess","processAllTokens","emStrongMask"])),te(ln,"passThroughHooksRespectAsync",new Set(["preprocess","postprocess","processAllTokens"])),ln);function Ze(t,e){if(Array.isArray(e))for(let n=0;n<e.length;n++)t.push(e[n]);else t.push(e)}var Io=class{constructor(...t){te(this,"defaults",ti());te(this,"options",this.setOptions);te(this,"parse",this.parseMarkdown(!0));te(this,"parseInline",this.parseMarkdown(!1));te(this,"Parser",Re);te(this,"Renderer",hn);te(this,"TextRenderer",pi);te(this,"Lexer",Ee);te(this,"Tokenizer",at);te(this,"Hooks",it);this.use(...t)}walkTokens(t,e){var i,r;let n=[];for(let o of t)switch(Ze(n,e.call(this,o)),o.type){case"table":{let l=o;for(let c of l.header)Ze(n,this.walkTokens(c.tokens,e));for(let c of l.rows)for(let p of c)Ze(n,this.walkTokens(p.tokens,e));break}case"list":{let l=o;Ze(n,this.walkTokens(l.items,e));break}default:{let l=o;(r=(i=this.defaults.extensions)==null?void 0:i.childTokens)!=null&&r[l.type]?this.defaults.extensions.childTokens[l.type].forEach(c=>{if(l[c]){let p=l[c].flat(1/0);Ze(n,this.walkTokens(p,e))}}):l.tokens&&Ze(n,this.walkTokens(l.tokens,e))}}return n}use(...t){let e=this.defaults.extensions||{renderers:Object.create(null),childTokens:Object.create(null)};return t.forEach(n=>{let i={...n};if(i.async=this.defaults.async||i.async||!1,n.extensions&&(n.extensions.forEach(r=>{if(!r.name)throw new Error("extension name required");if("renderer"in r&&r.renderer){let o=r.renderer,l=e.renderers[r.name];l?e.renderers[r.name]=function(...c){let p=o.apply(this,c);return p===!1&&(p=l.apply(this,c)),p}:e.renderers[r.name]=o}if("tokenizer"in r&&r.tokenizer){if(!r.level||r.level!=="block"&&r.level!=="inline")throw new Error("extension level must be 'block' or 'inline'");let o=e[r.level];o?o.unshift(r.tokenizer):e[r.level]=[r.tokenizer],r.start&&(r.level==="block"?e.startBlock?e.startBlock.push(r.start):e.startBlock=[r.start]:r.level==="inline"&&(e.startInline?e.startInline.push(r.start):e.startInline=[r.start]))}"childTokens"in r&&r.childTokens&&(e.childTokens[r.name]=r.childTokens)}),i.extensions=e),n.renderer){let r=this.defaults.renderer||new hn(this.defaults);for(let o in n.renderer){if(!(o in r))throw new Error(`renderer '${o}' does not exist`);if(["options","parser"].includes(o))continue;let l=o,c=n.renderer[l];if(c===void 0)continue;let p=r[l];r[l]=(...m)=>{let h=c.apply(r,m);return h===!1&&(h=p.apply(r,m)),h===!1?"":h??""}}i.renderer=r}if(n.tokenizer){let r=this.defaults.tokenizer||new at(this.defaults);for(let o in n.tokenizer){if(!(o in r))throw new Error(`tokenizer '${o}' does not exist`);if(["options","rules","lexer"].includes(o))continue;let l=o,c=n.tokenizer[l];if(c===void 0)continue;let p=r[l];r[l]=(...m)=>{let h=c.apply(r,m);return h===!1&&(h=p.apply(r,m)),h}}i.tokenizer=r}if(n.hooks){let r=this.defaults.hooks||new it;for(let o in n.hooks){if(!(o in r))throw new Error(`hook '${o}' does not exist`);if(["options","block"].includes(o))continue;let l=o,c=n.hooks[l];if(c===void 0)continue;let p=r[l];if(it.passThroughHooks.has(o)){let m=it.passThroughHooksRespectAsync.has(o);r[l]=function(h){var f,x;let d=(this&&typeof this=="object"?"options"in this&&this.options?this:"lexer"in this?(x=(f=this.lexer)==null?void 0:f.options)==null?void 0:x.hooks:void 0:void 0)??r;if(m&&d.options.async)return(async()=>{let v=await c.call(d,h);return p.call(d,v)})();let S=c.call(d,h);return p.call(d,S)}}else r[l]=function(...m){let h=this&&typeof this=="object"&&this.options?this:r;if(h.options.async)return(async()=>{let S=await c.apply(h,m);return S===!1&&(S=await p.apply(h,m)),S})();let d=c.apply(h,m);return d===!1&&(d=p.apply(h,m)),d}}i.hooks=r}if(n.walkTokens){let r=this.defaults.walkTokens,o=n.walkTokens;i.walkTokens=function(l){let c=[];return Ze(c,o.call(this,l)),r&&Ze(c,r.call(this,l)),c}}this.defaults={...this.defaults,...i}}),this}setOptions(t){return this.defaults={...this.defaults,...t},this}lexer(t,e){return Ee.lex(t,e??this.defaults)}parser(t,e){return Re.parse(t,e??this.defaults)}parseMarkdown(t){return(e,n)=>{let i={...n},r={...this.defaults,...i},o=this.onError(!!r.silent,!!r.async);if(this.defaults.async===!0&&i.async===!1)return o(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));if(typeof e>"u"||e===null)return o(new Error("marked(): input parameter is undefined or null"));if(typeof e!="string")return o(new Error("marked(): input parameter is of type "+Object.prototype.toString.call(e)+", string expected"));if(r.hooks&&((r.async||r.hooks!==this.defaults.hooks)&&Object.getPrototypeOf(r.hooks)===it.prototype&&(r.hooks=Object.assign(Object.create(it.prototype),r.hooks)),r.hooks.options=r,r.hooks.block=t),r.async)return(async()=>{let l=r.hooks?await r.hooks.preprocess(e):e,c=await(r.hooks?await r.hooks.provideLexer(t):t?Ee.lex:Ee.lexInline)(l,r),p=r.hooks?await r.hooks.processAllTokens(c):c;r.walkTokens&&await Promise.all(this.walkTokens(p,r.walkTokens));let m=await(r.hooks?await r.hooks.provideParser(t):t?Re.parse:Re.parseInline)(p,r);return r.hooks?await r.hooks.postprocess(m):m})().catch(o);try{r.hooks&&(e=r.hooks.preprocess(e));let l=(r.hooks?r.hooks.provideLexer(t):t?Ee.lex:Ee.lexInline)(e,r);r.hooks&&(l=r.hooks.processAllTokens(l)),r.walkTokens&&this.walkTokens(l,r.walkTokens);let c=(r.hooks?r.hooks.provideParser(t):t?Re.parse:Re.parseInline)(l,r);return r.hooks&&(c=r.hooks.postprocess(c)),c}catch(l){return o(l)}}}onError(t,e){return n=>{let i=n instanceof Error?n:new Error(String(n)),r=i.message+`
Please report this to https://github.com/markedjs/marked.`;if(t){let o="<p>An error occurred:</p><pre>"+ve(r,!0)+"</pre>";return e?Promise.resolve(o):o}try{i.message=r}catch{}if(e)return Promise.reject(i);throw i}}},ot=new Io;function ne(t,e){return ot.parse(t,e)}function Oo(t,e){return ot.parseInline(t,e)}ne.options=ne.setOptions=function(t){return ot.setOptions(t),ne.defaults=ot.defaults,jr(ne.defaults),ne};ne.getDefaults=ti;ne.defaults=lt;function Do(...t){return ot.use(...t),ne.defaults=ot.defaults,jr(ne.defaults),ne}ne.use=Do;ne.walkTokens=function(t,e){return ot.walkTokens(t,e)};ne.parseInline=Oo;ne.Parser=Re;ne.parser=Re.parse;ne.Renderer=hn;ne.TextRenderer=pi;ne.Lexer=Ee;ne.lexer=Ee.lex;ne.Tokenizer=at;ne.Hooks=it;ne.parse=ne;ne.options;ne.setOptions;ne.walkTokens;ne.parseInline;Re.parse;Ee.lex;ne.setOptions({gfm:!0,breaks:!0});const Mo={ALLOWED_TAGS:["p","br","hr","strong","em","del","code","pre","blockquote","ul","ol","li","a","img","h1","h2","h3","h4","h5","h6","table","thead","tbody","tr","th","td","span"],ALLOWED_ATTR:["href","src","alt","title","class","align"]};Ar.addHook("afterSanitizeAttributes",t=>{t.tagName==="IMG"&&((t.getAttribute("src")||"").startsWith("/files/")?t.setAttribute("loading","lazy"):t.remove())});function zo(t){return Ar.sanitize(ne.parse(t??""),Mo).replace(/<a /g,'<a target="_blank" rel="noreferrer noopener" ')}function Po(t,e){let n,i;return{async load({job:r,epoch:o}){n==null||n.abort(),n=new AbortController;const{signal:l}=n,c=await xe.preview(t,r,o,l).catch(()=>null);l.aborted||(i&&URL.revokeObjectURL(i),i=c?URL.createObjectURL(c):"",e(i))},close(){n==null||n.abort(),i&&URL.revokeObjectURL(i),i=""}}}function $o(t){let e=!0,n=!1;const i=[];function r(){e||!i.length||(e=!0,t(i.shift()))}function o(c){if(n)return;c.kind==="finish"&&(n=!0);const p=i.at(-1);if(!(c.kind==="frame"&&(e||i.length))){if((p==null?void 0:p.kind)===c.kind&&p.origin===c.origin&&(c.kind==="move"&&i.pop(),c.kind==="scroll")){p.y+=c.y;return}i.push(c),r()}}function l(c,p=!1){for(p&&(n=!1),e=!1;i.length&&i[0].origin!==c&&!["finish","takeover"].includes(i[0].kind);)i.shift();return r(),!e&&!n}return{send:o,received:l}}function Bo({botId:t,frame:e}){const[n,i]=w.useState(null),[r]=w.useState(()=>Po(t,i));return w.useEffect(()=>r.close,[r]),w.useEffect(()=>{r.load(e)},[r,e]),n?a.jsx("img",{src:n,alt:"助手当前浏览的网页"}):a.jsx("p",{role:"status",children:n===null?"正在加载网页预览…":"暂时无法获取预览，请稍后重新打开。"})}function Uo({botId:t,mode:e,setMode:n}){const[i,r]=w.useState(""),[o,l]=w.useState(null),[c,p]=w.useState("正在启动浏览器…"),m=w.useRef(null),h=w.useRef(0),d=w.useRef(null),S=e==="agent";w.useEffect(()=>{if(!window.isSecureContext){p("请通过 HTTPS 或本机地址接管浏览器");return}const k=location.protocol==="https:"?"wss:":"ws:",_=new WebSocket(k+"//"+location.host+"/api/browser/control"),y=$o(M=>_.send(JSON.stringify(M)));let j="",I,N=!1;m.current=(M,U={})=>{N&&M!=="frame"&&M!=="takeover"||(clearTimeout(I),_.readyState===WebSocket.OPEN&&(y.send({kind:M,origin:j,...U}),M==="takeover"&&(N=!1,n("control"))))};function F(){clearTimeout(I),_.onopen=_.onmessage=_.onclose=null,_.close()}return _.onopen=()=>_.send(JSON.stringify({botId:t,token:Gn.token()})),_.onmessage=({data:M})=>{const U=JSON.parse(M);if(U.error){p(U.error),l(null),F();return}if(U.done){N=!0,n("agent"),y.received(j,!0),m.current("frame");return}l(U),p(U.warning||""),j=U.origin||"",clearTimeout(I),y.received(j)&&(U.image||N)&&(I=setTimeout(()=>m.current("frame"),750))},_.onclose=()=>{F(),l(null),p("连接已断开或超时，请关闭后重新接管")},F},[t,n]);const f=!!(o!=null&&o.image);w.useEffect(()=>{const k=d.current;if(!k||S)return;function _(y){y.preventDefault(),m.current("scroll",{y:Math.round(y.deltaY)})}return k.addEventListener("wheel",_,{passive:!1}),()=>k.removeEventListener("wheel",_)},[f,S]);function x(k,_){if(!k.isPrimary||k.button>0)return;const y=k.currentTarget;if(_==="down")y.setPointerCapture(k.pointerId),y.focus();else if(!y.hasPointerCapture(k.pointerId))return;if(_==="move"){if(k.timeStamp-h.current<100)return;h.current=k.timeStamp}const j=y.getBoundingClientRect();m.current(_,{x:Math.floor((k.clientX-j.left)*1080/j.width),y:Math.floor((k.clientY-j.top)*720/j.height)})}function v(k){if(k.ctrlKey||k.metaKey||k.nativeEvent.isComposing)return;const _=k.key;if(_.length===1)m.current("text",{text:_});else if(["Enter","Tab","Backspace","Delete","ArrowLeft","ArrowRight","ArrowDown","ArrowUp"].includes(_))m.current("key",{text:_});else return;k.preventDefault()}function T(k){k.preventDefault();const _=i.trim();_&&m.current("navigate",{text:/^https?:\/\//i.test(_)?_:"https://"+_})}return a.jsxs(a.Fragment,{children:[!S&&a.jsxs("form",{onSubmit:T,children:[f&&a.jsx(W,{variant:"ghost","aria-label":"刷新网页",icon:a.jsx(J,{name:"reload"}),onClick:()=>m.current("reload")}),a.jsx("input",{"aria-label":"网址",autoComplete:"off",placeholder:"输入网址，例如 x.com",value:i,onChange:k=>r(k.target.value),disabled:!o}),a.jsx(W,{type:"submit",disabled:!o||!i.trim(),children:"打开"})]}),f?a.jsxs(a.Fragment,{children:[a.jsx("p",{children:o.origin}),a.jsx("img",{ref:d,src:"data:image/jpeg;base64,"+o.image,inert:S,tabIndex:0,alt:"Agent 浏览器交互画面",draggable:!1,onPointerDown:k=>x(k,"down"),onPointerMove:k=>x(k,"move"),onPointerUp:k=>x(k,"up"),onPointerCancel:k=>x(k,"up"),onKeyDown:v,onPaste:k=>{k.preventDefault(),m.current("text",{text:k.clipboardData.getData("text")})}})]}):a.jsx("p",{role:"status",children:c||(S?"等待 Agent 打开网页":"输入网址开始浏览")}),o&&a.jsxs("footer",{children:[a.jsx("span",{children:S?"已交还当前页。发消息让 Agent 继续操作，关闭侧栏会结束共享。":"各 Bot 共用网站登录态，其他标签页也可能保存更改。关闭侧栏不会撤销登录。"}),a.jsx(W,{onClick:()=>m.current(S?"takeover":"finish"),children:S?"重新接管":"完成并交还"})]})]})}function Fo({botId:t,frame:e,mode:n,setMode:i}){return a.jsxs("aside",{id:"browser-panel",className:n,"aria-label":"浏览器",children:[a.jsxs("header",{children:[a.jsx(J,{name:"browser"}),a.jsx("strong",{children:n==="preview"?"只读预览":n==="agent"?"Agent 操作":"手动接管"}),n==="preview"&&a.jsx(W,{onClick:()=>i("control"),children:"接管浏览器"}),a.jsx(W,{variant:"ghost","aria-label":"关闭浏览器侧栏",icon:a.jsx(J,{name:"close"}),onClick:()=>i("")})]}),n==="preview"?a.jsx(Bo,{botId:t,frame:e},e.job+"/"+e.epoch):a.jsx(Uo,{botId:t,mode:n,setMode:i})]})}const Hr=new Intl.DateTimeFormat("zh-CN",{dateStyle:"short",timeStyle:"short"});function mr(t,e){const n=e.trim();if(!n)return{};if(t==="at"){const i=new Date(n);if(Number.isNaN(i.getTime()))throw new Error("请选择有效的日期时间");return{at:i.toISOString()}}return{[t]:n}}function qo(t){return t.enabled?{label:"启用",tone:"active"}:!t.cron&&Date.parse(t.next_run_at)<=Date.now()?{label:"已结束",tone:"muted"}:{label:"已暂停",tone:"muted"}}function Ho({sessions:t,activeId:e,refreshKey:n,onError:i}){var we;const[r,o]=w.useState([]),[l,c]=w.useState(!0),[p,m]=w.useState("all"),[h,d]=w.useState(!1),[S,f]=w.useState(0),[x,v]=w.useState(e||((we=t[0])==null?void 0:we.id)||""),[T,k]=w.useState(""),[_,y]=w.useState("delay"),[j,I]=w.useState("30m"),[N,F]=w.useState(0),[M,U]=w.useState(""),[K,G]=w.useState("keep"),[O,q]=w.useState("");w.useEffect(()=>{var E;e?v(e):!x&&((E=t[0])!=null&&E.id)&&v(t[0].id)},[e,t,x]),w.useEffect(()=>{!e&&p==="current"&&m("all")},[e,p]);const Z=w.useCallback(async()=>{c(!0),i("");try{const E=await xe.tasks.list(p==="current"&&e?e:"");o(E||[])}catch(E){if(E.status===401)return location.replace("/login");i(E.message)}finally{c(!1)}},[p,e,i]);w.useEffect(()=>{Z()},[Z,n]);const L=new Map(t.map(E=>[String(E.id),E.title]));async function V(E){E.preventDefault(),i("");const P=Number(x);if(!P)return i("请先新建一个对话，再创建定时提醒");try{const Y=mr(_,j);f(-1),await xe.tasks.create({bot_id:P,prompt:T.trim(),...Y}),k(""),d(!1),await Z()}catch(Y){if(Y.status===401)return location.replace("/login");i(Y.message)}finally{f(0)}}async function B(E){i(""),f(E.id);try{await xe.tasks.update(E.id,{enabled:!E.enabled}),await Z()}catch(P){if(P.status===401)return location.replace("/login");i(P.message)}finally{f(0)}}function H(E){F(E.id),U(E.prompt),G(E.cron?"cron":"keep"),q(E.cron||""),i("")}async function Q(E,P){E.preventDefault(),i(""),f(P.id);try{const Y={prompt:M.trim()};K!=="keep"&&O.trim()&&Object.assign(Y,mr(K,O)),await xe.tasks.update(P.id,Y),F(0),await Z()}catch(Y){if(Y.status===401)return location.replace("/login");i(Y.message)}finally{f(0)}}async function be(E){if(confirm(`确定删除提醒 #${E.id}？`)){i(""),f(E.id);try{await xe.tasks.remove(E.id),await Z()}catch(P){if(P.status===401)return location.replace("/login");i(P.message)}finally{f(0)}}}return a.jsxs(a.Fragment,{children:[a.jsxs("div",{className:"drawer-bar",children:[a.jsxs("div",{className:"drawer-pills",children:[a.jsx("button",{type:"button",className:p==="all"?"active":"",onClick:()=>m("all"),children:"全部对话"}),e&&a.jsx("button",{type:"button",className:p==="current"?"active":"",onClick:()=>m("current"),children:"当前对话"})]}),a.jsx(W,{size:"sm",variant:h?"ghost":"primary",icon:h?null:a.jsx(J,{name:"plus"}),onClick:()=>d(!h),children:h?"收起":"新建提醒"})]}),h&&a.jsxs("form",{className:"drawer-form",onSubmit:V,children:[a.jsxs("label",{children:[a.jsx("span",{children:"触发对话"}),a.jsx("select",{value:x,onChange:E=>v(E.target.value),disabled:!t.length,children:t.length?t.map(E=>a.jsx("option",{value:E.id,children:E.title},E.id)):a.jsx("option",{value:"",children:"请先创建对话"})})]}),a.jsxs("label",{children:[a.jsx("span",{children:"提醒内容"}),a.jsx("textarea",{rows:2,required:!0,placeholder:"到点要执行或提醒的内容，例如：每天早上汇总今日日程",value:T,onChange:E=>k(E.target.value)})]}),a.jsxs("div",{className:"drawer-row",children:[a.jsxs("select",{"aria-label":"时间类型",value:_,onChange:E=>{const P=E.target.value;y(P),I(P==="delay"?"30m":P==="cron"?"0 9 * * *":"")},children:[a.jsx("option",{value:"delay",children:"延迟"}),a.jsx("option",{value:"at",children:"定点"}),a.jsx("option",{value:"cron",children:"周期 (Cron)"})]}),a.jsx("input",{type:_==="at"?"datetime-local":"text",required:!0,"aria-label":"触发时间",placeholder:_==="delay"?"例如 30m / 2h":"例如 0 9 * * *",value:j,onChange:E=>I(E.target.value)})]}),a.jsxs("div",{className:"drawer-actions",children:[a.jsx(W,{size:"sm",variant:"ghost",onClick:()=>d(!1),children:"取消"}),a.jsx(W,{size:"sm",type:"submit",loading:S===-1,disabled:!t.length||!T.trim()||!j.trim(),children:"创建"})]})]}),l?a.jsx("p",{role:"status",children:"正在加载定时任务…"}):r.length?a.jsx("div",{className:"drawer-list",children:r.map(E=>{const P=qo(E),Y=N===E.id,ce=S===E.id;return a.jsxs("article",{className:"drawer-card",children:[a.jsxs("div",{className:"drawer-tags",children:[a.jsx("span",{className:"tag "+P.tone,children:P.label}),a.jsx("span",{className:"tag",children:E.cron?`周期 ${E.cron}`:"一次性"}),a.jsx("span",{className:"tag",children:L.get(String(E.bot_id))||`对话 #${E.bot_id}`})]}),Y?a.jsxs("form",{className:"drawer-inline-form",onSubmit:he=>Q(he,E),children:[a.jsx("textarea",{rows:2,required:!0,value:M,onChange:he=>U(he.target.value)}),a.jsxs("div",{className:"drawer-row",children:[a.jsxs("select",{"aria-label":"修改时间类型",value:K,onChange:he=>{G(he.target.value),q(he.target.value==="cron"?E.cron||"0 9 * * *":"")},children:[a.jsx("option",{value:"keep",children:"不改时间"}),a.jsx("option",{value:"delay",children:"改延迟"}),a.jsx("option",{value:"at",children:"改定点"}),a.jsx("option",{value:"cron",children:"改周期"})]}),K!=="keep"&&a.jsx("input",{type:K==="at"?"datetime-local":"text",required:!0,placeholder:K==="delay"?"30m / 2h":"0 9 * * *",value:O,onChange:he=>q(he.target.value)})]}),a.jsxs("div",{className:"drawer-actions",children:[a.jsx(W,{size:"sm",variant:"ghost",onClick:()=>F(0),children:"取消"}),a.jsx(W,{size:"sm",type:"submit",loading:ce,disabled:!M.trim(),children:"保存"})]})]}):a.jsxs(a.Fragment,{children:[a.jsx("p",{className:"drawer-text",children:E.prompt}),a.jsxs("div",{className:"drawer-card-foot",children:[a.jsxs("time",{children:["下次：",Hr.format(Date.parse(E.next_run_at))]}),a.jsxs("div",{className:"drawer-actions",children:[a.jsx(W,{size:"sm",variant:"ghost",disabled:ce,onClick:()=>B(E),children:E.enabled?"暂停":"启用"}),a.jsx(W,{size:"sm",variant:"ghost","aria-label":"编辑提醒",icon:a.jsx(J,{name:"edit"}),disabled:ce,onClick:()=>H(E)}),a.jsx(W,{size:"sm",variant:"ghost","aria-label":"删除提醒",icon:a.jsx(J,{name:"delete"}),disabled:ce,onClick:()=>be(E)})]})]})]})]},E.id)})}):a.jsx("p",{role:"status",children:"暂无定时任务。可以直接在对话里说「30 分钟后提醒我…」或点上方新建。"})]})}function Wo({refreshKey:t,onError:e}){const[n,i]=w.useState({soul:"",default_soul:"",is_custom_soul:!1,items:[]}),[r,o]=w.useState(!0),[l,c]=w.useState("all"),[p,m]=w.useState(""),[h,d]=w.useState(!1),[S,f]=w.useState(""),[x,v]=w.useState("user"),[T,k]=w.useState(""),[_,y]=w.useState(0),[j,I]=w.useState(""),N=w.useCallback(async()=>{o(!0),e("");try{const L=await xe.memories.list();i(L||{soul:"",default_soul:"",is_custom_soul:!1,items:[]})}catch(L){if(L.status===401)return location.replace("/login");e(L.message)}finally{o(!1)}},[e]);w.useEffect(()=>{N()},[N,t]);async function F(L){e(""),m("soul");try{const V=await xe.memories.updateSoul(L);i(B=>({...B,soul:V.soul,is_custom_soul:V.is_custom_soul})),d(!1)}catch(V){if(V.status===401)return location.replace("/login");e(V.message)}finally{m("")}}async function M(L){if(L.preventDefault(),!!T.trim()){e(""),m("add");try{await xe.memories.create(x,T.trim()),k(""),await N()}catch(V){if(V.status===401)return location.replace("/login");e(V.message)}finally{m("")}}}async function U(L,V){if(L.preventDefault(),!!j.trim()){e(""),m("item-"+V);try{await xe.memories.update(V,j.trim()),y(0),await N()}catch(B){if(B.status===401)return location.replace("/login");e(B.message)}finally{m("")}}}async function K(L){if(confirm(`确定删除记忆 #${L}？`)){e(""),m("item-"+L);try{await xe.memories.remove(L),await N()}catch(V){if(V.status===401)return location.replace("/login");e(V.message)}finally{m("")}}}const G=n.items||[],O=G.filter(L=>L.kind==="user").length,q=G.filter(L=>L.kind==="memory").length,Z=l==="all"?G:G.filter(L=>L.kind===l);return a.jsxs(a.Fragment,{children:[a.jsxs("section",{className:"drawer-card soul-card",children:[a.jsxs("div",{className:"drawer-card-foot",children:[a.jsxs("div",{className:"drawer-tags",children:[a.jsx("strong",{children:"助手人格 (SOUL)"}),a.jsx("span",{className:"tag "+(n.is_custom_soul?"active":"muted"),children:n.is_custom_soul?"自定义":"默认"})]}),!h&&a.jsx(W,{size:"sm",variant:"ghost",icon:a.jsx(J,{name:"edit"}),onClick:()=>{f(n.soul),d(!0)},children:"编辑"})]}),h?a.jsxs("form",{className:"drawer-inline-form",onSubmit:L=>{L.preventDefault(),F(S)},children:[a.jsx("textarea",{rows:5,value:S,onChange:L=>f(L.target.value),placeholder:"定义助手的语气、风格与原则…"}),a.jsxs("div",{className:"drawer-actions",children:[n.is_custom_soul&&a.jsx(W,{size:"sm",variant:"ghost",disabled:p==="soul",onClick:()=>F(""),children:"恢复默认"}),a.jsx(W,{size:"sm",variant:"ghost",onClick:()=>d(!1),children:"取消"}),a.jsx(W,{size:"sm",type:"submit",loading:p==="soul",disabled:!S.trim(),children:"保存"})]})]}):a.jsx("p",{className:"drawer-text clamp",children:n.soul})]}),a.jsx("form",{className:"drawer-form",onSubmit:M,children:a.jsxs("div",{className:"drawer-row",children:[a.jsxs("select",{"aria-label":"记忆分类",value:x,onChange:L=>v(L.target.value),children:[a.jsx("option",{value:"user",children:"用户画像"}),a.jsx("option",{value:"memory",children:"助手笔记"})]}),a.jsx("input",{placeholder:"手动新增一条长期记忆…",value:T,onChange:L=>k(L.target.value)}),a.jsx(W,{size:"sm",type:"submit",loading:p==="add",disabled:!T.trim(),children:"添加"})]})}),a.jsx("div",{className:"drawer-bar",children:a.jsxs("div",{className:"drawer-pills",children:[a.jsxs("button",{type:"button",className:l==="all"?"active":"",onClick:()=>c("all"),children:["全部 (",G.length,")"]}),a.jsxs("button",{type:"button",className:l==="user"?"active":"",onClick:()=>c("user"),children:["用户画像 (",O,")"]}),a.jsxs("button",{type:"button",className:l==="memory"?"active":"",onClick:()=>c("memory"),children:["助手笔记 (",q,")"]})]})}),r?a.jsx("p",{role:"status",children:"正在加载长期记忆…"}):Z.length?a.jsx("div",{className:"drawer-list",children:Z.map(L=>{const V=_===L.id,B=p==="item-"+L.id;return a.jsxs("article",{className:"drawer-card",children:[a.jsxs("div",{className:"drawer-tags",children:[a.jsxs("span",{className:"tag",children:["#",L.id]}),a.jsx("span",{className:"tag",children:L.kind==="user"?"用户画像":"助手笔记"})]}),V?a.jsxs("form",{className:"drawer-inline-form",onSubmit:H=>U(H,L.id),children:[a.jsx("textarea",{rows:2,required:!0,value:j,onChange:H=>I(H.target.value)}),a.jsxs("div",{className:"drawer-actions",children:[a.jsx(W,{size:"sm",variant:"ghost",onClick:()=>y(0),children:"取消"}),a.jsx(W,{size:"sm",type:"submit",loading:B,disabled:!j.trim(),children:"保存"})]})]}):a.jsxs(a.Fragment,{children:[a.jsx("p",{className:"drawer-text",children:L.content}),a.jsxs("div",{className:"drawer-card-foot",children:[a.jsx("time",{children:L.updated_at?Hr.format(Date.parse(L.updated_at)):""}),a.jsxs("div",{className:"drawer-actions",children:[a.jsx(W,{size:"sm",variant:"ghost","aria-label":"编辑记忆",icon:a.jsx(J,{name:"edit"}),disabled:B,onClick:()=>{y(L.id),I(L.content),e("")}}),a.jsx(W,{size:"sm",variant:"ghost","aria-label":"删除记忆",icon:a.jsx(J,{name:"delete"}),disabled:B,onClick:()=>K(L.id)})]})]})]})]},L.id)})}):a.jsx("p",{role:"status",children:"暂无记忆条目。聊天时助手会自动提炼，也可以手动添加或直接说「记住…」。"})]})}function Go({tab:t,setTab:e,onClose:n,sessions:i,activeId:r}){const[o,l]=w.useState(""),[c,p]=w.useState(0);function m(h){l(""),e(h)}return a.jsxs(a.Fragment,{children:[a.jsx("button",{type:"button",className:"drawer-scrim","aria-label":"关闭管理抽屉",onClick:n}),a.jsxs("aside",{id:"manage-drawer",role:"dialog","aria-label":"定时任务与长期记忆",children:[a.jsxs("header",{children:[a.jsxs("div",{className:"drawer-tabs",role:"tablist",children:[a.jsxs("button",{type:"button",role:"tab","aria-selected":t==="tasks",className:t==="tasks"?"active":"",onClick:()=>m("tasks"),children:[a.jsx(J,{name:"clock"}),a.jsx("span",{children:"定时任务"})]}),a.jsxs("button",{type:"button",role:"tab","aria-selected":t==="memories",className:t==="memories"?"active":"",onClick:()=>m("memories"),children:[a.jsx(J,{name:"memory"}),a.jsx("span",{children:"长期记忆"})]})]}),a.jsx(W,{variant:"ghost",size:"sm","aria-label":"刷新",icon:a.jsx(J,{name:"reload"}),onClick:()=>p(h=>h+1)}),a.jsx(W,{variant:"ghost",size:"sm","aria-label":"关闭",icon:a.jsx(J,{name:"close"}),onClick:n})]}),a.jsxs("div",{className:"drawer-body",children:[o&&a.jsx("p",{role:"alert",children:o}),t==="tasks"?a.jsx(Ho,{sessions:i,activeId:r,refreshKey:c,onError:l}):a.jsx(Wo,{refreshKey:c,onError:l})]})]})]})}const Zo=()=>{var t;return typeof window<"u"&&((t=window.matchMedia)==null?void 0:t.call(window,"(prefers-reduced-motion: reduce)").matches)};function on({id:t,children:e,className:n}){const i=w.useRef({id:t,node:e}),[r,o]=w.useState(t),[l,c]=w.useState(null);return r!==t&&(o(t),c(i.current)),i.current={id:t,node:e},w.useEffect(()=>{if(!l)return;const p=window.setTimeout(()=>c(null),300);return()=>window.clearTimeout(p)},[l]),a.jsxs("span",{className:["ui-mac__swap",n].filter(Boolean).join(" "),children:[l&&a.jsx("span",{className:"ui-mac__swap-item","data-out":"","aria-hidden":"true",children:l.node},`out-${l.id}`),a.jsx("span",{className:"ui-mac__swap-item",children:e},t)]})}const Ue=({d:t,solid:e})=>a.jsx("svg",{viewBox:"0 0 16 16",className:"ui-mac__glyph","data-solid":e||void 0,"aria-hidden":"true",children:a.jsx("path",{d:t})}),Yo=()=>a.jsxs("svg",{viewBox:"0 0 16 16",className:"ui-mac__glyph","aria-hidden":"true",children:[a.jsx("path",{className:"ui-mac__fill",d:"M7.4 3.2a.6.6 0 0 1 1 .46v8.68a.6.6 0 0 1-1 .46L4.6 10.5H3A1.5 1.5 0 0 1 1.5 9V7A1.5 1.5 0 0 1 3 5.5h1.6l2.8-2.3Z"}),a.jsx("path",{d:"M10.6 6.2a2.6 2.6 0 0 1 0 3.6M12.4 4.4a5.2 5.2 0 0 1 0 7.2"})]}),Fe={copy:"M5.5 2A1.5 1.5 0 0 0 4 3.5V4h5A3 3 0 0 1 12 7v5h.5a1.5 1.5 0 0 0 1.5-1.5v-7A1.5 1.5 0 0 0 12.5 2h-7ZM3.5 5A1.5 1.5 0 0 0 2 6.5v6A1.5 1.5 0 0 0 3.5 14H9a1.5 1.5 0 0 0 1.5-1.5v-6A1.5 1.5 0 0 0 9 5H3.5Z",check:"M1.5 8a6.5 6.5 0 1 1 13 0 6.5 6.5 0 0 1-13 0Zm8.9-1.2a.5.5 0 0 0-.8-.6L7.44 9.23 6.35 8.15a.5.5 0 1 0-.7.7l1.5 1.5a.5.5 0 0 0 .76-.06l2.5-3.5Z",tick:"M3.5 8.5 6.5 11.5 12.5 4.5",redo:"M13 8a5 5 0 1 1-1.46-3.54M13 2.5v2.5h-2.5",thumb:"M4.5 7v6.5H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h1.5Zm1 6.5h5.95a1.5 1.5 0 0 0 1.47-1.2l.86-4.3A1.5 1.5 0 0 0 12.31 6.2H9.5l.42-2.08A1.4 1.4 0 0 0 7.3 3.1L5.5 6.8v6.7Z",next:"M10.85 7.65a.5.5 0 0 1 0 .7L7.2 12a.5.5 0 0 1-.7-.7L9.79 8 6.5 4.7a.5.5 0 1 1 .7-.7l3.65 3.65Z",close:"m4.5 4.5 7 7m0-7-7 7"},Jn=["copy","regenerate","feedback","speak"],Vo=t=>Array.isArray(t)?[...new Set(t)].filter(e=>Jn.includes(e)):Jn,Wn=(t,e)=>typeof t=="number"&&Number.isFinite(t)?Math.floor(t):e,bt=t=>t.toLocaleString("en-US"),Xo=["Not accurate","Too long","Didn't follow instructions","Other"];function Ko({text:t,actions:e=Jn,versions:n,version:i,defaultVersion:r,onVersionChange:o,onCopy:l,onRegenerate:c,regenerating:p=!1,onFeedback:m,reasons:h=Xo,onSpeak:d,speaking:S,speakDuration:f,quiet:x=!0,label:v="Message actions",className:T}){const k=w.useId(),_=Vo(e),y=w.useRef(null);w.useEffect(()=>{const C=y.current,ie=x?C==null?void 0:C.closest("[data-ui-message]"):null;if(!C||!ie)return;let ct=!1;const Xe=()=>C.toggleAttribute("data-hot",ct||ie.contains(document.activeElement)),Tt=()=>(ct=!0,Xe()),ut=()=>(ct=!1,Xe()),Se=()=>requestAnimationFrame(Xe);return ie.addEventListener("pointerenter",Tt),ie.addEventListener("pointerleave",ut),ie.addEventListener("focusin",Se),ie.addEventListener("focusout",Se),()=>{ie.removeEventListener("pointerenter",Tt),ie.removeEventListener("pointerleave",ut),ie.removeEventListener("focusin",Se),ie.removeEventListener("focusout",Se),C.removeAttribute("data-hot")}},[x]);const j=Math.max(1,Wn(typeof n=="number"?n:Array.isArray(n)?n.length:1,1)),[I,N]=w.useState(()=>Math.min(j-1,Math.max(0,Wn(r,j-1)))),[F,M]=w.useState(j),[U,K]=w.useState(null),[G,O]=w.useState(!1),[q,Z]=w.useState(null),[L,V]=w.useState(""),[B,H]=w.useState(!1);F!==j&&(j>F&&(N(j-1),K(null),O(!1)),M(j));const Q=Math.min(j-1,Math.max(0,Wn(i,I))),be=C=>{const ie=Math.min(j-1,Math.max(0,C));ie!==Q&&(i===void 0&&N(ie),o==null||o(ie),P(`Version ${bt(ie+1)} of ${bt(j)}`))},[we,E]=w.useState(""),P=C=>E(ie=>ie===C?`${C} `:C),[Y,ce]=w.useState(0);w.useEffect(()=>{if(!Y)return;const C=window.setTimeout(()=>ce(0),1600);return()=>window.clearTimeout(C)},[Y]);const he=()=>{var C;try{t!==void 0&&((C=navigator.clipboard)==null||C.writeText(t).catch(()=>{}))}catch{}l==null||l(t),ce(Date.now()),P("Copied")},[He,mn]=w.useState(0),ue=()=>{mn(C=>C+1),c==null||c(),P("Regenerating")},gn=()=>{if(U==="up"){K(null),m==null||m(null);return}K("up"),O(!1),m==null||m("up"),P("Marked as good response")},xn=()=>{if(U==="down"){K(null),O(!1),m==null||m(null);return}K("down"),O(!0),H(!1),Z(null),V(""),m==null||m("down"),P("Marked as bad response. Tell us what went wrong below")},Ut=()=>{!q||B||(m==null||m("down",q==="Other"?L.trim()||"Other":q),H(!0),P("Thanks for the feedback"))};w.useEffect(()=>{if(!B)return;const C=window.setTimeout(()=>O(!1),Zo()?1200:1500);return()=>window.clearTimeout(C)},[B]);const Ft=w.useRef(null),qt=()=>{var C;O(!1),(C=Ft.current)==null||C.focus()},[vt,Ht]=w.useState(!1),Me=S??vt,Wt=t?t.trim().split(/\s+/).length:0,re=typeof f=="number"&&f>0?f:Math.max(2600,Wt*380);w.useEffect(()=>{if(S!==void 0||!vt)return;const C=window.setTimeout(()=>{Ht(!1),d==null||d(!1),P("Finished reading")},re);return()=>window.clearTimeout(C)},[vt,S,re]);const St=()=>{const C=!Me;S===void 0&&Ht(C),d==null||d(C),P(C?"Reading aloud":"Stopped reading")},ae=!!Y||G||Me||p,ze=C=>a.jsxs("span",{className:"ui-mac__item","data-flash":C.flash?"":void 0,children:[a.jsx("button",{ref:C.refEl,type:"button",className:`ui-mac__btn ui-mac__btn--${C.key}`,"aria-label":C.labelText,"aria-pressed":C.pressed,"aria-expanded":C.expanded,"aria-controls":C.controls,onClick:C.onClick,...C.extra,children:C.children}),a.jsx("span",{className:"ui-mac__tip","aria-hidden":"true",children:a.jsx(on,{id:C.tip,children:C.tip})})]},C.key),Te=_.map(C=>C==="copy"?ze({key:"copy",tip:Y?"Copied":"Copy",labelText:Y?"Copied":"Copy message",onClick:he,flash:!!Y,extra:{"data-done":Y?"":void 0},children:a.jsxs("span",{className:"ui-mac__icon ui-mac__morph",children:[a.jsx("span",{className:"ui-mac__layer","data-on":Y?void 0:"",children:a.jsx(Ue,{d:Fe.copy,solid:!0})}),a.jsx("span",{className:"ui-mac__layer ui-mac__layer--check","data-on":Y?"":void 0,children:a.jsx(Ue,{d:Fe.check,solid:!0})})]})}):C==="regenerate"?a.jsxs("span",{className:"ui-mac__regen",children:[ze({key:"regenerate",tip:p?"Writing…":"Regenerate",labelText:"Regenerate response",onClick:ue,extra:{"data-busy":p?"":void 0},children:a.jsx("span",{className:"ui-mac__icon",children:a.jsx("span",{className:"ui-mac__spin","data-spin":He?"":void 0,children:a.jsx(Ue,{d:Fe.redo})},He)})}),a.jsx("span",{className:"ui-mac__versions","data-open":j>1?"":void 0,inert:j<2,children:a.jsxs("span",{className:"ui-mac__versions-clip",role:"group","aria-label":"Versions",children:[a.jsx("button",{type:"button",className:"ui-mac__step","data-dir":"prev","aria-label":"Previous version",disabled:Q===0,onClick:()=>be(Q-1),children:a.jsx(Ue,{d:Fe.next,solid:!0})}),a.jsxs("span",{className:"ui-mac__count","aria-label":`Version ${bt(Q+1)} of ${bt(j)}`,children:[a.jsx(on,{id:String(Q),className:"ui-mac__count-now",children:bt(Q+1)}),a.jsx("span",{"aria-hidden":"true",children:"/"}),a.jsx(on,{id:String(j),children:bt(j)})]}),a.jsx("button",{type:"button",className:"ui-mac__step","data-dir":"next","aria-label":"Next version",disabled:Q>=j-1,onClick:()=>be(Q+1),children:a.jsx(Ue,{d:Fe.next,solid:!0})})]})})]},"regenerate"):C==="feedback"?a.jsxs(w.Fragment,{children:[ze({key:"up",tip:U==="up"?"Thanks!":"Good response",labelText:"Good response",pressed:U==="up",onClick:gn,children:a.jsx("span",{className:"ui-mac__icon ui-mac__thumb",children:a.jsx(Ue,{d:Fe.thumb,solid:!0})})}),ze({key:"down",tip:"Bad response",labelText:"Bad response",pressed:U==="down",expanded:G,controls:`${k}-feedback`,onClick:xn,refEl:Ft,children:a.jsx("span",{className:"ui-mac__icon ui-mac__thumb",children:a.jsx(Ue,{d:Fe.thumb,solid:!0})})})]},"feedback"):ze({key:"speak",tip:Me?"Stop":"Read aloud",labelText:Me?"Stop reading":"Read aloud",pressed:Me,onClick:St,children:a.jsxs("span",{className:"ui-mac__icon ui-mac__morph",children:[a.jsx("span",{className:"ui-mac__layer","data-on":Me?void 0:"",children:a.jsx(Yo,{})}),a.jsxs("span",{className:"ui-mac__layer ui-mac__eq","data-on":Me?"":void 0,children:[a.jsx("i",{}),a.jsx("i",{}),a.jsx("i",{}),a.jsx("i",{})]})]})})),Ve=C=>{C.key==="Escape"&&(C.stopPropagation(),qt())};return a.jsxs("div",{ref:y,className:["ui-mac",T].filter(Boolean).join(" "),"data-quiet":x?"":void 0,"data-active":ae?"":void 0,children:[a.jsx("style",{href:"ui-message-actions-clean",precedence:"default",children:Qo}),a.jsx("div",{className:"ui-mac__bar",role:"group","aria-label":v,children:Te}),_.includes("feedback")&&a.jsx("div",{id:`${k}-feedback`,className:"ui-mac__fold","data-open":G?"":void 0,inert:!G,children:a.jsx("div",{className:"ui-mac__clip",children:a.jsxs("div",{className:"ui-mac__panel",role:"group","aria-labelledby":`${k}-ask`,onKeyDown:Ve,children:[a.jsxs("div",{className:"ui-mac__panel-head",children:[a.jsx("span",{id:`${k}-ask`,className:"ui-mac__ask",children:"What went wrong?"}),a.jsx("button",{type:"button",className:"ui-mac__close","aria-label":"Close feedback",onClick:qt,children:a.jsx(Ue,{d:Fe.close})})]}),a.jsxs("div",{className:"ui-mac__chips",children:[(Array.isArray(h)?h:[]).map((C,ie)=>a.jsx("button",{type:"button",className:"ui-mac__chip","aria-pressed":q===C,disabled:B,onClick:()=>Z(q===C?null:C),title:C,dir:"auto",children:C},`${C}-${ie}`)),a.jsx("button",{type:"button",className:"ui-mac__send","data-sent":B?"":void 0,disabled:!q,"aria-disabled":B||void 0,onClick:Ut,children:a.jsx(on,{id:B?"sent":"send",children:B?a.jsxs(a.Fragment,{children:[a.jsx(Ue,{d:Fe.tick}),"Thanks!"]}):"Send"})})]}),Array.isArray(h)&&h.includes("Other")&&a.jsx("div",{className:"ui-mac__fold","data-open":q==="Other"&&!B?"":void 0,inert:q!=="Other"||B,children:a.jsx("div",{className:"ui-mac__clip",children:a.jsx("input",{className:"ui-mac__input",value:L,placeholder:"Tell us more (optional)",dir:"auto","aria-label":"What went wrong, in your words",onChange:C=>V(C.target.value),onKeyDown:C=>{C.key==="Enter"&&Ut()}})})})]})})}),a.jsx("span",{className:"ui-mac__sr","aria-live":"polite",children:we})]})}const Qo=`
/* Colors and motion as variables – override them on .ui-mac */
.ui-mac {
  --ui-mac-card: var(--aui-surface, #ffffff);
  --ui-mac-strong: var(--aui-ink, #000000);
  --ui-mac-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-mac-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-mac-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-mac-faint: rgba(0, 0, 0, 0.27);
  --ui-mac-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-mac-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-mac-fill: rgba(0, 0, 0, 0.06);
  --ui-mac-wash: var(--aui-subtle, rgba(0, 0, 0, 0.03));
  --ui-mac-solid: var(--aui-primary, rgba(0, 0, 0, 0.88));
  --ui-mac-solid-hover: rgba(0, 0, 0, 0.8);
  --ui-mac-on-solid: var(--aui-on-primary, #fcfcfc);
  --ui-mac-accent: rgba(0, 96, 226, 0.765);
  --ui-mac-ok: var(--aui-success, #1e8a4f);
  --ui-mac-ok-bg: color-mix(in srgb, var(--aui-green, #5fc88a) 8%, transparent);
  /* Strokes are shadows: a 0.5px hairline plus a soft lift */
  --ui-mac-shadow: var(--aui-shadow-card, 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05));
  --ui-mac-shadow-pop: var(--aui-shadow-popover, 0 0 0 0.5px rgba(0, 0, 0, 0.08), 0 12px 28px -10px rgba(0, 0, 0, 0.16), 0 1px 2px 0 rgba(0, 0, 0, 0.05));
  --ui-mac-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-mac-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  box-sizing: border-box;
  display: block;
  width: 100%;
  min-width: 0;
  container-type: inline-size;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  color: var(--ui-mac-ink);
  text-align: left;
  -webkit-font-smoothing: antialiased;
}
.ui-mac *, .ui-mac *::before, .ui-mac *::after { box-sizing: border-box; }
:where(.ui-mac) button { margin: 0; padding: 0; border: 0; background: none; font: inherit; color: inherit; text-align: inherit; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.ui-mac button:focus-visible { outline: 2px solid var(--ui-mac-focus); outline-offset: 2px; }
/* Typing in a field: no ring – the caret shows where you are, the edge only firms up a little */
.ui-mac .ui-mac__input:is(:focus, :focus-visible) { outline: none; box-shadow: var(--ui-mac-shadow), inset 0 0 0 0.5px var(--aui-border-strong, var(--ui-mac-faint)); }
.ui-mac svg { display: block; flex: none; }
.ui-mac__sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

/* ----- The bar: quiet until the message is hovered, something inside is focused or busy ----- */
/* Wraps to a second row in a very narrow message instead of running out of it */
.ui-mac__bar { display: flex; flex-wrap: wrap; align-items: center; gap: 2px; min-height: 28px; transition: opacity 240ms ease; }
.ui-mac[data-quiet] .ui-mac__bar { opacity: 0.6; }
.ui-mac[data-quiet]:hover .ui-mac__bar,
.ui-mac[data-quiet]:focus-within .ui-mac__bar,
.ui-mac[data-quiet][data-active] .ui-mac__bar,
.ui-mac[data-quiet][data-hot] .ui-mac__bar { opacity: 1; }

/* Ghost icon buttons; pressed takes the selected-tab look */
.ui-mac__item { position: relative; display: inline-flex; flex: none; }
.ui-mac__btn { display: grid; place-items: center; width: 28px; height: 28px; border-radius: calc(var(--aui-radius-sm, 5px) + 1px); color: var(--ui-mac-icon); transition: background-color 160ms ease, color 160ms ease, box-shadow 160ms ease; }
.ui-mac__btn:hover { background: var(--ui-mac-wash); color: var(--ui-mac-ink); }
.ui-mac__btn:active .ui-mac__icon { transform: scale(0.9); }
.ui-mac__btn[aria-pressed="true"],
.ui-mac__btn[aria-pressed="true"]:hover { background: var(--ui-mac-fill); box-shadow: inset 0 0 0 0.5px var(--ui-mac-line); color: var(--ui-mac-ink); }
.ui-mac__btn--copy[data-done] { color: var(--ui-mac-ok); }

.ui-mac__icon { position: relative; display: grid; place-items: center; width: 16px; height: 16px; transition: transform 160ms var(--ui-mac-ease); }
.ui-mac__glyph { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linecap: round; stroke-linejoin: round; }
.ui-mac__glyph[data-solid] { fill: currentColor; stroke: none; }
.ui-mac__fill { fill: currentColor; stroke: none; }

/* Two icons on top of each other – one blurs away while the other comes in */
.ui-mac__morph { display: grid; }
.ui-mac__layer { grid-area: 1 / 1; display: grid; place-items: center; opacity: 0; transform: scale(0.6); filter: blur(2px); transition: opacity 200ms ease, transform 300ms var(--ui-mac-ease), filter 200ms ease; }
.ui-mac__layer[data-on] { opacity: 1; transform: none; filter: none; }

/* Regenerate spins once per press, and keeps going while busy */
.ui-mac__spin { display: grid; place-items: center; }
.ui-mac__spin[data-spin] { animation: ui-mac-spin 640ms var(--ui-mac-ease); }
.ui-mac__btn[data-busy] { color: var(--ui-mac-ink); }
.ui-mac__btn[data-busy] .ui-mac__spin { animation: ui-mac-spin 900ms linear infinite; }

/* Thumbs: down is the same glyph turned upside down; a vote gives it a little pop */
.ui-mac__btn--down .ui-mac__glyph { transform: scaleY(-1); }
.ui-mac__btn[aria-pressed="true"] .ui-mac__thumb { animation: ui-mac-pop 420ms var(--ui-mac-ease); }

/* Read aloud: four bars in the accent blue that bounce while it plays */
.ui-mac__eq { display: flex; align-items: center; justify-content: center; gap: 2px; width: 16px; height: 16px; color: var(--ui-mac-accent); }
.ui-mac__eq i { display: block; width: 2px; height: 11px; border-radius: 1px; background: currentColor; transform: scaleY(0.3); }
.ui-mac__eq[data-on] i { animation: ui-mac-eq 900ms ease-in-out infinite; }
.ui-mac__eq[data-on] i:nth-child(2) { animation-delay: -300ms; animation-duration: 760ms; }
.ui-mac__eq[data-on] i:nth-child(3) { animation-delay: -520ms; animation-duration: 1000ms; }
.ui-mac__eq[data-on] i:nth-child(4) { animation-delay: -140ms; animation-duration: 820ms; }

/* ----- Tooltips: a small white popover above the button – on hover after a beat, on keyboard focus, and briefly after Copy ----- */
.ui-mac__tip { position: absolute; bottom: calc(100% + 6px); left: 50%; z-index: 3; display: block; width: max-content; padding: 2px 8px; border-radius: 6px; background: var(--aui-overlay, var(--ui-mac-card)); box-shadow: var(--ui-mac-shadow-pop); font-size: 12px; font-weight: 500; line-height: 20px; color: var(--ui-mac-ink); white-space: nowrap; pointer-events: none; opacity: 0; transform: translate(-50%, 3px); transition: opacity 140ms ease, transform 200ms var(--ui-mac-ease); }
.ui-mac__btn:focus-visible + .ui-mac__tip,
.ui-mac__item[data-flash] .ui-mac__tip { opacity: 1; transform: translate(-50%, 0); transition-delay: 0ms; }
@media (hover: hover) {
  .ui-mac__item:hover .ui-mac__tip { opacity: 1; transform: translate(-50%, 0); transition-delay: 380ms; }
}

/* ----- Version switcher: unfolds next to Regenerate once there are two versions ----- */
.ui-mac__regen { display: inline-flex; align-items: center; flex: none; }
.ui-mac__versions { display: grid; grid-template-columns: 0fr; opacity: 0; transition: grid-template-columns 420ms var(--ui-mac-ease), opacity 220ms ease; }
.ui-mac__versions[data-open] { grid-template-columns: 1fr; opacity: 1; transition: grid-template-columns 420ms var(--ui-mac-ease), opacity 320ms ease 100ms; }
.ui-mac__versions-clip { display: flex; align-items: center; min-width: 0; overflow: hidden; padding-right: 2px; }
.ui-mac__step { display: grid; flex: none; place-items: center; width: 20px; height: 28px; border-radius: calc(var(--aui-radius-sm, 5px) + 1px); color: var(--ui-mac-icon); transition: background-color 160ms ease, color 160ms ease, opacity 160ms ease; }
.ui-mac__step[data-dir="prev"] .ui-mac__glyph { transform: scaleX(-1); }
.ui-mac__step:hover:not(:disabled) { background: var(--ui-mac-wash); color: var(--ui-mac-ink); }
.ui-mac__step:disabled { cursor: default; opacity: 0.45; }
.ui-mac__count { display: inline-flex; align-items: center; gap: 2px; padding: 0 2px; font-size: 12px; line-height: 16px; color: var(--aui-placeholder, var(--ui-mac-faint)); white-space: nowrap; font-variant-numeric: tabular-nums; }
.ui-mac__count-now { color: var(--ui-mac-ink); font-weight: 500; }
.ui-mac__count > .ui-mac__swap:last-child { color: var(--ui-mac-muted); }

/* ----- Swapping text ----- */
.ui-mac__swap { display: inline-grid; min-width: 0; }
.ui-mac__swap-item { grid-area: 1 / 1; display: inline-flex; align-items: center; justify-content: center; gap: 4px; min-width: 0; animation: ui-mac-in 300ms ease backwards; }
.ui-mac__swap-item[data-out] { animation: ui-mac-out 220ms ease both; }

/* ----- Feedback row: unfolds below the bar, no card of its own – it sits in the card the bar sits in ----- */
.ui-mac__fold { display: grid; grid-template-rows: 0fr; opacity: 0; transition: grid-template-rows 420ms var(--ui-mac-ease), opacity 220ms ease; }
.ui-mac__fold[data-open] { grid-template-rows: 1fr; opacity: 1; transition: grid-template-rows 420ms var(--ui-mac-ease), opacity 320ms ease 80ms; }
.ui-mac__clip { min-height: 0; overflow: hidden; margin: -3px; padding: 3px; }  /* the 3px keep hairlines and focus rings from being clipped */
.ui-mac__panel { padding: 10px 8px 8px; }
.ui-mac__panel-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 24px; }
.ui-mac__ask { font-size: 13px; font-weight: 500; line-height: 20px; color: var(--ui-mac-strong); }
.ui-mac__close { display: grid; flex: none; place-items: center; width: 24px; height: 24px; margin-right: -4px; border-radius: calc(var(--aui-radius-sm, 5px) + 1px); color: var(--ui-mac-icon); transition: background-color 160ms ease, color 160ms ease; }
.ui-mac__close:hover { background: var(--ui-mac-wash); color: var(--ui-mac-ink); }
.ui-mac__chips { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 8px; }
/* Reasons: the tab-button look – a hairline, gray text; the picked one gets the gray fill */
.ui-mac__chip { max-width: 100%; overflow: hidden; text-overflow: ellipsis; height: 28px; padding: 4px 10px; border-radius: calc(var(--aui-radius-sm, 5px) + 1px); box-shadow: inset 0 0 0 0.5px var(--ui-mac-line); font-size: 13px; font-weight: 500; line-height: 20px; color: var(--ui-mac-text); white-space: nowrap; transition: background-color 140ms ease, color 140ms ease, opacity 200ms ease; }
.ui-mac__chip:hover:not(:disabled) { background: var(--ui-mac-wash); color: var(--ui-mac-ink); }
.ui-mac__chip[aria-pressed="true"], .ui-mac__chip[aria-pressed="true"]:hover:not(:disabled) { background: var(--ui-mac-fill); color: var(--ui-mac-ink); }
.ui-mac__chip:disabled { cursor: default; }
.ui-mac__chip:disabled:not([aria-pressed="true"]) { opacity: 0.45; }
/* Send: the dark chip; once sent a soft green fill */
.ui-mac__send { display: inline-flex; align-items: center; justify-content: center; min-width: 60px; height: 28px; margin-left: auto; padding: 0 10px; border-radius: calc(var(--aui-radius-sm, 5px) + 1px); background: var(--ui-mac-solid); font-size: 13px; font-weight: 500; line-height: 20px; color: var(--ui-mac-on-solid); white-space: nowrap; transition: background-color 220ms ease, color 220ms ease, opacity 200ms ease; }
.ui-mac__send:hover:not(:disabled):not([data-sent]) { background: var(--ui-mac-solid-hover); }
.ui-mac__send:disabled { cursor: default; opacity: 0.3; }
.ui-mac__send[data-sent] { cursor: default; background: var(--ui-mac-ok-bg); color: var(--ui-mac-ok); }
.ui-mac__send .ui-mac__glyph { width: 14px; height: 14px; stroke-width: 1.5; }
.ui-mac__input { display: block; width: 100%; height: 32px; margin-top: 8px; padding: 0 10px; border: 0; border-radius: calc(var(--aui-radius, 7px) - 1px); background: var(--ui-mac-card); box-shadow: var(--ui-mac-shadow); font: inherit; font-size: 13px; line-height: 20px; color: var(--ui-mac-ink); outline: none; }
.ui-mac__input::placeholder { color: var(--aui-placeholder, var(--ui-mac-faint)); }

/* ----- Message text that crossfades between versions (MessageText) ----- */
.ui-mac-text { overflow: hidden; transition: height 360ms var(--ui-mac-ease, var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1))); }
.ui-mac-text__swap { display: grid; }
.ui-mac-text__inner { min-width: 0; overflow-wrap: anywhere; }
.ui-mac-text__swap > .ui-mac__swap-item { display: block; animation: ui-mac-text-in 420ms ease backwards; }
.ui-mac-text__swap > .ui-mac__swap-item[data-out] { animation: ui-mac-out 260ms ease both; }

@keyframes ui-mac-in { from { opacity: 0; filter: blur(2px); } }
@keyframes ui-mac-text-in { from { opacity: 0; filter: blur(3px); } }
@keyframes ui-mac-out { from { opacity: 1; } to { opacity: 0; filter: blur(2px); } }
@keyframes ui-mac-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
@keyframes ui-mac-pop { 0% { transform: scale(1); } 40% { transform: scale(1.22) rotate(-8deg); } 100% { transform: scale(1); } }
@keyframes ui-mac-eq { 0%, 100% { transform: scaleY(0.3); } 50% { transform: scaleY(1); } }

/* Narrow: the feedback row stacks its send button under the reasons */
@container (max-width: 320px) {
  .ui-mac__send { flex-basis: 100%; }
}

@media (pointer: coarse) {
  .ui-mac[data-quiet] .ui-mac__bar { opacity: 1; }
  .ui-mac__btn { width: 36px; height: 36px; }
  .ui-mac__step { width: 28px; height: 36px; }
  .ui-mac__chip, .ui-mac__send { height: 34px; padding-top: 7px; padding-bottom: 7px; }
  .ui-mac__close { width: 32px; height: 32px; }
  .ui-mac__input { height: 38px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-mac *, .ui-mac *::before, .ui-mac *::after, .ui-mac-text, .ui-mac-text * { animation: none !important; transition: none !important; }
  .ui-mac__eq[data-on] i:nth-child(odd) { transform: scaleY(0.8); }
  .ui-mac__eq[data-on] i:nth-child(even) { transform: scaleY(0.5); }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-mac {
  --ui-mac-card: var(--aui-surface, #1c1c1e);
  --ui-mac-strong: var(--aui-ink, #ffffff);
  --ui-mac-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-mac-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-mac-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-mac-faint: rgba(255, 255, 255, 0.3);
  --ui-mac-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-mac-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-mac-fill: rgba(255, 255, 255, 0.08);
  --ui-mac-wash: var(--aui-subtle, rgba(255, 255, 255, 0.04));
  --ui-mac-solid: var(--aui-primary, rgba(255, 255, 255, 0.9));
  --ui-mac-solid-hover: rgba(255, 255, 255, 0.8);
  --ui-mac-on-solid: var(--aui-on-primary, #1c1c1e);
  --ui-mac-accent: var(--aui-blue, #4fb0fe);
  --ui-mac-ok: var(--aui-green, #5fc88a);
  --ui-mac-ok-bg: color-mix(in srgb, var(--aui-green, #7dcf9f) 14%, transparent);
  --ui-mac-shadow: var(--aui-shadow-card, 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4));
  --ui-mac-shadow-pop: var(--aui-shadow-popover, 0 0 0 0.5px rgba(255, 255, 255, 0.12), 0 12px 28px -10px rgba(0, 0, 0, 0.6));
  --ui-mac-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`,gr=["Thinking","Searching the web","Reading sources","Writing response"],Jo=Array.from({length:8},(t,e)=>e),el=t=>{if(t<60)return`${t}s`;const e=Math.floor(t/60);if(e<60)return`${e}m ${t%60}s`;const n=Math.floor(e/60);return n<24?`${n}h ${String(e%60).padStart(2,"0")}m`:`${Math.floor(n/24)}d ${n%24}h`};function tl({phases:t=gr,interval:e=2200,phase:n,loop:i=!1,done:r=!1,doneLabel:o=m=>`Thought for ${el(m)}`,size:l="md",variant:c="pill",className:p}){const m=Array.isArray(t)?t.map(B=>String(B??"")):[],h=m.length?m:gr.slice(0,1),d=Number.isFinite(e)&&e>0?Math.max(e,200):2200,[S,f]=w.useState(0),[x,v]=w.useState(()=>Date.now()),[T,k]=w.useState(null),_=T??Math.max(1,Math.round((Date.now()-x)/1e3));r&&T===null&&k(_),!r&&T!==null&&(k(null),v(Date.now()),f(0)),w.useEffect(()=>{if(r||n!==void 0&&Number.isFinite(n)||h.length<2)return;const B=window.setInterval(()=>{f(H=>H+1<h.length?H+1:i?0:H)},d);return()=>window.clearInterval(B)},[r,n,h.length,d,i]);const y=n!==void 0&&Number.isFinite(n)?Math.floor(n):S,j=Math.min(Math.max(y,0),Math.max(h.length-1,0)),I=String((r?typeof o=="function"?o(_):o:h[j])??""),[N,F]=w.useState({key:0,text:I}),[M,U]=w.useState(null);I!==N.text&&(U(N),F({key:N.key+1,text:I}));const K=w.useRef(null),G=w.useRef(null),O=w.useRef(null),q=w.useRef(!1),L=w.useRef(r).current&&r&&N.key===0,V=w.useRef(()=>{});return V.current=()=>{const B=K.current,H=G.current,Q=O.current;if(!B||!H||!Q)return;const be=Q.scrollWidth+1,we=B.parentElement,E={width:H.style.width,transition:H.style.transition};H.style.transition="none",H.style.width=`${be}px`;const P=we?getComputedStyle(we):null,Y=we&&P?we.clientWidth-parseFloat(P.paddingLeft)-parseFloat(P.paddingRight):0,ce=we?Math.floor(Y-(B.offsetWidth-H.offsetWidth)):be;H.style.width=E.width,H.getBoundingClientRect(),H.style.transition=E.transition;const he=ce>0&&be>ce;B.toggleAttribute("data-cut",he),H.style.width=`${he?ce:be}px`},w.useLayoutEffect(()=>{const B=G.current;!B||L||(q.current||(B.style.transition="none"),V.current(),q.current||(B.getBoundingClientRect(),B.style.transition="",q.current=!0))},[N.key,L]),w.useEffect(()=>{var Q;const B=(Q=K.current)==null?void 0:Q.parentElement;if(L||!B||typeof ResizeObserver>"u")return;const H=new ResizeObserver(()=>V.current());return H.observe(B),()=>H.disconnect()},[L]),a.jsxs("span",{ref:K,className:["ui-tlc",p].filter(Boolean).join(" "),"data-size":l,"data-variant":c,"data-done":r||void 0,"data-still":L||void 0,role:"status","aria-live":"polite",children:[a.jsx("style",{href:"ui-thinking-loader-clean",precedence:"default",children:nl}),a.jsxs("span",{className:"ui-tlc__icon","aria-hidden":"true",children:[a.jsx("svg",{className:"ui-tlc__spinner",viewBox:"0 0 16 16",children:Jo.map(B=>a.jsx("line",{x1:"8",y1:"1.75",x2:"8",y2:"4.75",transform:`rotate(${B*45} 8 8)`,style:{animationDelay:`${(B-8)*100}ms`}},B))}),a.jsx("svg",{className:"ui-tlc__check",viewBox:"0 0 16 16",children:a.jsx("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9",pathLength:1})})]}),a.jsxs("span",{ref:G,className:"ui-tlc__text",children:[M&&a.jsx("span",{className:"ui-tlc__label ui-tlc__label--out","aria-hidden":"true",dir:"auto",onAnimationEnd:()=>U(null),children:M.text},M.key),a.jsx("span",{ref:O,className:["ui-tlc__label",N.key>0&&"ui-tlc__label--in",!r&&"ui-tlc__shine"].filter(Boolean).join(" "),"data-text":N.text,title:N.text,dir:"auto",children:N.text},N.key)]})]})}const nl=`
.ui-tlc {
  --ui-tlc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tlc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-tlc-accent: rgba(0, 96, 226, 0.765);
  --ui-tlc-bg: var(--aui-surface, #ffffff);
  --ui-tlc-shadow: var(--aui-shadow-card, 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05));
  --ui-tlc-shine: rgba(255, 255, 255, 0.82);
  --ui-tlc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-tlc-h: 32px;
  --ui-tlc-font: 13px;
  --ui-tlc-lh: 20px;
  --ui-tlc-icon: 16px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  box-sizing: border-box;
  height: var(--ui-tlc-h);
  padding: 0 10px 0 8px;
  border-radius: calc(var(--aui-radius, 7px) + 1px);
  background: var(--ui-tlc-bg);
  box-shadow: var(--ui-tlc-shadow);
  color: var(--ui-tlc-text);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: var(--ui-tlc-font);
  font-weight: 500;
  line-height: var(--ui-tlc-lh);
  letter-spacing: -0.003em;
  max-width: 100%;
  vertical-align: middle;
  -webkit-font-smoothing: antialiased;
}
.ui-tlc[data-size="sm"] {
  --ui-tlc-h: 26px;
  --ui-tlc-font: 12px;
  --ui-tlc-lh: 16px;
  --ui-tlc-icon: 14px;
  gap: 5px;
  padding: 0 8px 0 6px;
  border-radius: calc(var(--aui-radius, 7px) - 1px);
}
.ui-tlc[data-variant="plain"] {
  height: auto;
  padding: 0;
  background: none;
  box-shadow: none;
}

/* Spinner and check share one square and swap with a little scale */
.ui-tlc__icon {
  position: relative;
  flex: none;
  width: var(--ui-tlc-icon);
  height: var(--ui-tlc-icon);
}
.ui-tlc__icon svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  transition: opacity 240ms ease, transform 420ms var(--ui-tlc-ease);
}
/* Thin rays in the accent blue – they fade one after another, so the spinner turns without rotating */
.ui-tlc__spinner line {
  stroke: var(--ui-tlc-accent);
  stroke-width: 1.1;
  stroke-linecap: round;
  opacity: 0.2;
  animation: ui-tlc-ray 800ms linear infinite;
}
.ui-tlc__check {
  opacity: 0;
  transform: scale(0.6);
  fill: none;
  stroke: var(--ui-tlc-accent);
  stroke-width: 1.2;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.ui-tlc__check path {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
}
.ui-tlc[data-done] .ui-tlc__spinner {
  opacity: 0;
  transform: scale(0.6) rotate(-45deg);
}
.ui-tlc[data-done] .ui-tlc__check {
  opacity: 1;
  transform: none;
}
.ui-tlc[data-done] .ui-tlc__check path {
  animation: ui-tlc-draw 360ms var(--ui-tlc-ease) 120ms forwards;
}

/* The text box glides to the width of the incoming label; labels roll through it */
/* min-width 0: in a narrow container the box gives way and the label ends in "…" */
.ui-tlc__text {
  position: relative;
  display: block;
  min-width: 0;
  height: var(--ui-tlc-lh);
  overflow: hidden;
  transition: width 460ms var(--ui-tlc-ease);
}
.ui-tlc__label {
  position: absolute;
  top: 0;
  left: 0;
  line-height: var(--ui-tlc-lh);
  white-space: nowrap;
}
/* Finished from the start: the label sits in the flow and CSS cuts it with "…" – no measuring */
.ui-tlc[data-still] .ui-tlc__text {
  width: auto;
  transition: none;
}
.ui-tlc[data-still] .ui-tlc__label {
  position: static;
  display: block;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ui-tlc[data-cut] .ui-tlc__label {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ui-tlc[data-done] .ui-tlc__label {
  color: var(--ui-tlc-ink);
}
.ui-tlc__label--in {
  animation: ui-tlc-in 460ms var(--ui-tlc-ease) both;
}
.ui-tlc__label--out {
  animation: ui-tlc-out 320ms var(--ui-tlc-ease) both;
}

/* A darker band sweeping through the gray label while it works */
.ui-tlc__shine::after {
  content: attr(data-text);
  content: attr(data-text) / "";
  position: absolute;
  inset: 0;
  white-space: nowrap;
  color: transparent;
  background: linear-gradient(90deg, transparent 38%, var(--ui-tlc-shine) 50%, transparent 62%) 100% 0 / 300% 100% no-repeat;
  -webkit-background-clip: text;
  background-clip: text;
  animation: ui-tlc-sweep 1.6s linear infinite;
  pointer-events: none;
}

@keyframes ui-tlc-ray {
  0% { opacity: 1; }
  100% { opacity: 0.2; }
}
@keyframes ui-tlc-in {
  from { opacity: 0; transform: translateY(70%); filter: blur(3px); }
  to { opacity: 1; transform: none; filter: none; }
}
@keyframes ui-tlc-out {
  from { opacity: 1; transform: none; filter: none; }
  to { opacity: 0; transform: translateY(-70%); filter: blur(3px); }
}
@keyframes ui-tlc-draw {
  to { stroke-dashoffset: 0; }
}
@keyframes ui-tlc-sweep {
  from { background-position: 100% 0; }
  to { background-position: 0% 0; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-tlc *,
  .ui-tlc *::after {
    animation-duration: 1ms !important;
    animation-delay: 0ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 1ms !important;
  }
  .ui-tlc__spinner line { opacity: 0.6; }
  .ui-tlc__shine::after { display: none; }
  .ui-tlc__check path { stroke-dashoffset: 0; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tlc {
  --ui-tlc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-tlc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-tlc-accent: var(--aui-blue, #4fb0fe);
  --ui-tlc-bg: var(--aui-surface, #1c1c1e);
  --ui-tlc-shadow: var(--aui-shadow-card, 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px rgba(0, 0, 0, 0.4));
  --ui-tlc-shine: #ffffff;
}
`;function il({name:t,summary:e,icon:n,status:i,args:r,result:o,error:l,startedAt:c,duration:p,defaultOpen:m=!1,open:h,onOpenChange:d,openOnError:S=!0,onRetry:f,maxCodeHeight:x=220,className:v}){const T=w.useId(),[k,_]=w.useState(m),y=h??k,j=O=>{h===void 0&&_(O),d==null||d(O)},[I,N]=w.useState(i),[F,M]=w.useState(!1);i!==I&&(N(i),h===void 0&&S&&(i==="error"&&!k?(_(!0),M(!0)):I==="error"&&F&&(_(!1),M(!1))));const U=Zr(i==="running",c,!1),K=i==="running"?U??0:p??U,G=i==="running"?`${t} running`:i==="success"?`${t} finished`:`${t} failed${l?`: ${l}`:""}`;return a.jsxs("div",{className:["ui-tclc",v].filter(Boolean).join(" "),"data-status":i,"data-open":y||void 0,children:[a.jsx("style",{href:"ui-tool-call-clean",precedence:"default",children:Vr}),a.jsx("span",{className:"ui-tclc-sr",role:"status","aria-live":"polite",children:G}),a.jsxs("button",{type:"button",className:"ui-tclc__head","aria-expanded":y,"aria-controls":`${T}-body`,onClick:()=>{M(!1),j(!y)},children:[a.jsx("span",{className:"ui-tclc__icon","aria-hidden":"true",children:n??a.jsx(Gr,{})}),a.jsxs("span",{className:"ui-tclc__main",children:[a.jsx("code",{className:"ui-tclc__name",title:t,children:t}),e!=null&&a.jsx("span",{className:"ui-tclc__summary",dir:"auto",title:typeof e=="string"?e:void 0,children:e})]}),a.jsxs("span",{className:"ui-tclc__status",children:[i==="running"&&a.jsx(sl,{}),i==="success"&&a.jsxs("svg",{className:"ui-tclc__ok",viewBox:"0 0 16 16","aria-hidden":"true",children:[a.jsx("circle",{cx:"8",cy:"8",r:"7"}),a.jsx("path",{d:"M5.1 8.2 7.1 10.1 10.9 6",pathLength:1})]}),i==="error"&&a.jsx(_r,{}),a.jsx("span",{className:"ui-tclc__time",children:i==="error"?"失败":K!=null?Yr(K,i==="running"):null})]},i),a.jsx(Wr,{})]}),a.jsx("div",{className:"ui-tclc__body",id:`${T}-body`,inert:!y,children:a.jsx("div",{className:"ui-tclc__clip",children:a.jsxs("div",{className:"ui-tclc__sections",children:[i==="error"&&a.jsxs("div",{className:"ui-tclc__error",children:[a.jsx(_r,{}),a.jsx("p",{className:"ui-tclc__error-text",dir:"auto",children:l??"The tool call failed."}),f&&a.jsxs("button",{type:"button",className:"ui-tclc__retry",onClick:f,children:[a.jsxs("svg",{viewBox:"0 0 16 16","aria-hidden":"true",children:[a.jsx("path",{d:"M2.75 8a5.25 5.25 0 1 0 1.6-3.77"}),a.jsx("path",{d:"M2.5 2.5v2.75h2.75"})]}),"Retry"]})]}),r!==void 0&&a.jsx(br,{label:"Arguments",value:r,cap:x}),o!==void 0?a.jsx(br,{label:"Result",value:o,cap:x}):i==="running"?a.jsxs("div",{className:"ui-tclc__section",children:[a.jsx("div",{className:"ui-tclc__section-head",children:a.jsx("span",{className:"ui-tclc__label",children:"Result"})}),a.jsx("p",{className:"ui-tclc__pending",children:"Waiting for result…"})]}):null,r===void 0&&o===void 0&&i==="success"&&a.jsx("p",{className:"ui-tclc__pending",children:"No arguments or result."})]})})})]})}function rl({children:t,label:e,runningLabel:n="Using tools…",duration:i,defaultOpen:r=!1,open:o,onOpenChange:l,className:c}){const p=w.useId(),[m,h]=w.useState(r),d=o??m,S=w.Children.toArray(t).filter(w.isValidElement).map(N=>N.props),f=S.some(N=>N.status==="running"),x=S.filter(N=>N.status==="error").length,v=S.reduce((N,F)=>F.status==="running"&&F.startedAt!=null&&(N==null||F.startedAt<N)?F.startedAt:N,void 0),T=Zr(f,v,!0),k=S.length&&S.every(N=>N.duration!=null)?S.reduce((N,F)=>N+(F.duration??0),0):null,_=f?T:i??k??T,y=`Used ${S.length.toLocaleString("en-US")} ${S.length===1?"tool":"tools"}`,j=f?n:e??y,I=S.slice(-3);return a.jsxs("div",{className:["ui-tclc-group",c].filter(Boolean).join(" "),"data-running":f||void 0,"data-open":d||void 0,children:[a.jsx("style",{href:"ui-tool-call-clean",precedence:"default",children:Vr}),a.jsx("span",{className:"ui-tclc-sr",role:"status","aria-live":"polite",children:f?n:`${y}${x?`, ${x} failed`:""}`}),a.jsxs("button",{type:"button",className:"ui-tclc-group__head","aria-expanded":d,"aria-controls":`${p}-list`,onClick:()=>{o===void 0&&h(!d),l==null||l(!d)},children:[a.jsx("span",{className:"ui-tclc-group__stack","aria-hidden":"true",children:I.map((N,F)=>a.jsx("span",{className:"ui-tclc__icon",children:N.icon??a.jsx(Gr,{})},S.length-I.length+F))}),a.jsxs("span",{className:"ui-tclc-group__title",children:[a.jsx("span",{className:f?"ui-tclc-group__label ui-tclc__shine":"ui-tclc-group__label","data-text":j,children:j}),!f&&x>0&&a.jsxs("span",{className:"ui-tclc-group__failed",children:["· ",x," 失败"]}),_!=null&&a.jsx("span",{className:"ui-tclc-group__time",children:Yr(_,f)})]},f?"busy":"done"),a.jsx(Wr,{})]}),a.jsx("div",{className:"ui-tclc__body",id:`${p}-list`,inert:!d,children:a.jsx("div",{className:"ui-tclc__clip",children:a.jsx("div",{className:"ui-tclc-group__list",children:t})})})]})}const xr=640;function br({label:t,value:e,cap:n}){const{text:i,json:r}=ol(e),o=w.useRef(null),[l,c]=w.useState(!1),[p,m]=w.useState(0);w.useLayoutEffect(()=>{const d=o.current,S=d==null?void 0:d.firstElementChild;if(!d||!S)return;const f=()=>m(d.scrollHeight);f();const x=new ResizeObserver(f);return x.observe(S),()=>x.disconnect()},[i]);const h=p>n+24;return a.jsxs("div",{className:"ui-tclc__section",children:[a.jsxs("div",{className:"ui-tclc__section-head",children:[a.jsx("span",{className:"ui-tclc__label",children:t}),a.jsx(al,{text:i,label:t.toLowerCase()})]}),a.jsx("pre",{ref:o,className:"ui-tclc__code","data-capped":h&&!l||void 0,"data-scroll":h&&l&&p>xr||void 0,style:h?{maxHeight:l?Math.min(p,xr):n}:void 0,children:a.jsx("code",{children:r?cl(i):i})}),h&&a.jsx("button",{type:"button",className:"ui-tclc__more","aria-expanded":l,onClick:()=>c(!l),children:l?"Show less":"Show all"})]})}function al({text:t,label:e}){const[n,i]=w.useState(!1);return w.useEffect(()=>{if(!n)return;const r=window.setTimeout(()=>i(!1),1400);return()=>window.clearTimeout(r)},[n]),a.jsxs("button",{type:"button",className:"ui-tclc__copy","data-copied":n||void 0,"aria-label":n?"Copied":`Copy ${e}`,title:n?"Copied":`Copy ${e}`,onClick:()=>ul(t).then(r=>r&&i(!0)),children:[a.jsxs("svg",{className:"ui-tclc__copy-icon",viewBox:"0 0 16 16","aria-hidden":"true",children:[a.jsx("rect",{x:"5.5",y:"5.5",width:"8.5",height:"8.5",rx:"2"}),a.jsx("path",{d:"M10.5 3.75v-.25A1.5 1.5 0 0 0 9 2H3.5A1.5 1.5 0 0 0 2 3.5V9a1.5 1.5 0 0 0 1.5 1.5h.25"})]}),a.jsx("svg",{className:"ui-tclc__copy-done",viewBox:"0 0 16 16","aria-hidden":"true",children:a.jsx("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9",pathLength:1})})]})}function sl(){return a.jsxs("svg",{className:"ui-tclc__spinner",viewBox:"0 0 16 16","aria-hidden":"true",children:[a.jsx("circle",{cx:"8",cy:"8",r:"6"}),a.jsx("path",{d:"M8 2a6 6 0 0 1 6 6"})]})}function _r(){return a.jsxs("svg",{className:"ui-tclc__err",viewBox:"0 0 16 16","aria-hidden":"true",children:[a.jsx("circle",{cx:"8",cy:"8",r:"7"}),a.jsx("path",{d:"M8 4.9v3.5M8 10.9v.1"})]})}function Wr(){return a.jsx("svg",{className:"ui-tclc__chevron",viewBox:"0 0 12 12","aria-hidden":"true",children:a.jsx("path",{d:"M3.5 5.25 6 7.75l2.5-2.5"})})}function Gr(){return a.jsx("svg",{viewBox:"0 0 16 16",children:a.jsx("path",{d:"M10.2 2.4a3.5 3.5 0 0 0-4.3 4.6L2.6 10.3a1.4 1.4 0 0 0 2 2L7.9 9a3.5 3.5 0 0 0 4.6-4.3l-2 2-1.6-.4-.4-1.6 1.7-2.3Z"})})}function Zr(t,e,n){const i=w.useRef(null),r=w.useRef(0),[o,l]=w.useState(null);return w.useEffect(()=>{if(!t){i.current!==null&&(r.current+=Date.now()-i.current,i.current=null,l(r.current));return}n||(r.current=0),i.current=e??Date.now();const c=()=>l(r.current+Date.now()-(i.current??Date.now()));c();const p=window.setInterval(c,100);return()=>window.clearInterval(p)},[t,e,n]),o}function Yr(t,e){if(!e&&t<1e3)return`${Math.max(1,Math.round(t))}ms`;if(t<6e4)return`${(Math.floor(t/100)/10).toFixed(1)}s`;const n=Math.floor(t/1e3);if(n<3600)return`${Math.floor(n/60)}m ${String(n%60).padStart(2,"0")}s`;const i=Math.floor(n/3600);return i<24?`${i}h ${String(Math.floor(n/60)%60).padStart(2,"0")}m`:`${Math.floor(i/24)}d ${i%24}h`}function ol(t){if(typeof t=="string"){const e=t.trim();if(e.startsWith("{")||e.startsWith("["))try{return{text:JSON.stringify(JSON.parse(e),null,2),json:!0}}catch{}return{text:t,json:!1}}try{const e=JSON.stringify(t,null,2);return e===void 0?{text:String(t),json:!1}:{text:e,json:!0}}catch{return{text:String(t),json:!1}}}const ll=/("(?:[^"\\]|\\.)*")(\s*:)?|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/g;function cl(t){const e=[],n=new RegExp(ll.source,"g");let i=0,r;for(;r=n.exec(t);){if(r.index>i&&e.push(t.slice(i,r.index)),r[1]&&r[2])e.push(a.jsx("span",{className:"ui-tclc__t-key",children:r[1]},r.index),r[2]);else{const o=r[1]?"str":/^[tfn]/.test(r[0])?"lit":"num";e.push(a.jsx("span",{className:`ui-tclc__t-${o}`,children:r[0]},r.index))}i=r.index+r[0].length}return i<t.length&&e.push(t.slice(i)),e}async function ul(t){try{return await navigator.clipboard.writeText(t),!0}catch{const e=document.createElement("textarea");e.value=t,e.style.cssText="position:fixed;opacity:0",document.body.appendChild(e),e.select();const n=document.execCommand("copy");return e.remove(),n}}const Vr=`
/* Colors and motion as variables – override them on .ui-tclc / .ui-tclc-group */
.ui-tclc,
.ui-tclc-group {
  --ui-tclc-card: #ffffff;
  --ui-tclc-strong: var(--aui-ink, #000000);
  --ui-tclc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tclc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-tclc-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-tclc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-tclc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-tclc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-tclc-wash: var(--aui-subtle, rgba(0, 0, 0, 0.03));
  --ui-tclc-wash-big: var(--aui-subtle, rgba(0, 0, 0, 0.015));
  /* The code panel: a 2% black frame, kept opaque so the fade of capped blocks can end on it */
  --ui-tclc-code: #fafafa;
  --ui-tclc-accent: rgba(0, 96, 226, 0.765);
  --ui-tclc-red: var(--aui-red, #f04438);
  --ui-tclc-red-bg: color-mix(in srgb, var(--aui-red, #f04438) 4%, transparent);
  --ui-tclc-red-line: color-mix(in srgb, var(--aui-red, #f04438) 14%, transparent);
  --ui-tclc-key: rgba(0, 0, 0, 0.88);
  --ui-tclc-str: color-mix(in srgb, var(--aui-cyan, #14b3f0) 90%, transparent);
  --ui-tclc-num: var(--aui-warning, #b25e00);
  --ui-tclc-lit: var(--aui-purple, #a651f0);
  --ui-tclc-shine: rgba(255, 255, 255, 0.82);
  /* Strokes are shadows: a 0.5px hairline plus a soft lift */
  --ui-tclc-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-tclc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tclc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-tclc-mono: var(--aui-font-mono, ui-monospace, "SF Mono", Menlo, monospace);
  box-sizing: border-box;
  container-type: inline-size;
  min-width: 0;
  color: var(--ui-tclc-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  -webkit-font-smoothing: antialiased;
}
.ui-tclc *,
.ui-tclc-group * { box-sizing: border-box; }

.ui-tclc {
  position: relative;
  border-radius: var(--aui-radius-lg, 10px);
  background: var(--aui-surface, var(--ui-tclc-card));
  box-shadow: var(--aui-shadow-card, var(--ui-tclc-shadow));
}
.ui-tclc-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

/* Header row: icon, name + summary, status, chevron – everything truncates before it overflows */
.ui-tclc__head {
  all: unset;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-height: 44px;
  padding: 0 14px;
  border-radius: var(--aui-radius-lg, 10px);
  cursor: pointer;
  transition: background-color 160ms ease, border-radius 0ms linear 380ms;
}
.ui-tclc[data-open] .ui-tclc__head {
  border-radius: var(--aui-radius-lg, 10px) var(--aui-radius-lg, 10px) 0 0;
  transition: background-color 160ms ease;
}
.ui-tclc__head:focus-visible,
.ui-tclc-group__head:focus-visible,
.ui-tclc__copy:focus-visible,
.ui-tclc__more:focus-visible,
.ui-tclc__retry:focus-visible {
  outline: 2px solid var(--ui-tclc-focus);
  outline-offset: 2px;
}
@media (hover: hover) {
  .ui-tclc__head:hover { background: var(--ui-tclc-wash-big); }
  .ui-tclc__head:hover .ui-tclc__chevron { stroke: var(--ui-tclc-ink); }
  .ui-tclc-group__head:hover { background: var(--ui-tclc-wash); color: var(--ui-tclc-ink); }
  .ui-tclc__copy:hover { background: var(--ui-tclc-wash-big); color: var(--ui-tclc-ink); }
  .ui-tclc__more:hover { color: var(--ui-tclc-ink); }
  .ui-tclc__retry:hover { background: var(--ui-tclc-wash-big); }
}

/* The tool's icon: a plain 16px glyph, no tile */
.ui-tclc__icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 16px;
  height: 16px;
  color: var(--ui-tclc-icon);
}
.ui-tclc__icon > svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 1.4; stroke-linecap: round; stroke-linejoin: round; }

.ui-tclc__main {
  display: flex;
  align-items: baseline;
  gap: 8px;
  flex: 1;
  min-width: 0;
}
.ui-tclc__name {
  flex: 0 1 auto;
  max-width: 55%;
  overflow: hidden;
  color: var(--ui-tclc-strong);
  font-family: var(--ui-tclc-mono);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ui-tclc__summary {
  flex: 1 1 0;
  min-width: 0;
  overflow: hidden;
  color: var(--ui-tclc-text);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ui-tclc__status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: none;
  color: var(--ui-tclc-muted);
  font-size: 12px;
  line-height: 16px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  animation: ui-tclc-in 360ms var(--ui-tclc-ease) backwards;
}
.ui-tclc[data-status="error"] .ui-tclc__status { color: var(--ui-tclc-red); font-weight: 500; }
.ui-tclc__status > svg { width: 14px; height: 14px; flex: none; fill: none; stroke-linecap: round; stroke-linejoin: round; }
.ui-tclc__spinner circle { stroke: var(--ui-tclc-line); stroke-width: 1.6; }
.ui-tclc__spinner path { stroke: var(--ui-tclc-accent); stroke-width: 1.6; }
.ui-tclc__spinner { animation: ui-tclc-spin 800ms linear infinite; }
/* Done: a solid blue dot whose white check draws itself */
.ui-tclc__ok { animation: ui-tclc-pop 460ms cubic-bezier(0.34, 1.56, 0.64, 1) both; }
.ui-tclc__ok circle { fill: var(--ui-tclc-accent); }
.ui-tclc__ok path { stroke: #fff; stroke-width: 1.5; stroke-dasharray: 1; stroke-dashoffset: 1; animation: ui-tclc-draw 360ms var(--ui-tclc-ease) 160ms forwards; }
.ui-tclc__err circle { fill: var(--ui-tclc-red); }
.ui-tclc__err path { stroke: #fff; stroke-width: 1.6; stroke-linecap: round; }

.ui-tclc__chevron {
  flex: none;
  width: 12px;
  height: 12px;
  fill: none;
  stroke: var(--ui-tclc-icon);
  stroke-width: 1.2;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform 360ms var(--ui-tclc-ease), stroke 160ms ease;
}
.ui-tclc[data-open] > .ui-tclc__head .ui-tclc__chevron,
.ui-tclc-group[data-open] > .ui-tclc-group__head .ui-tclc__chevron { transform: rotate(180deg); }

/* Body: grows from 0fr to 1fr, so the height animates without measuring */
.ui-tclc__body {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transition: grid-template-rows 380ms var(--ui-tclc-ease), opacity 240ms ease;
}
.ui-tclc[data-open] > .ui-tclc__body,
.ui-tclc-group[data-open] > .ui-tclc__body {
  grid-template-rows: 1fr;
  opacity: 1;
}
.ui-tclc__clip { min-height: 0; overflow: hidden; }
.ui-tclc__sections {
  display: grid;
  gap: 14px;
  padding: 12px 14px 14px;
  border-top: 0.5px solid var(--ui-tclc-line);
}

.ui-tclc__section { display: grid; gap: 6px; min-width: 0; }
.ui-tclc__section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 28px;
}
/* Tiny uppercase labels: "ARGUMENTS", "RESULT" */
.ui-tclc__label {
  color: var(--ui-tclc-muted);
  font-size: 10px;
  line-height: 16px;
  font-weight: 500;
  letter-spacing: 0.5px;
  text-transform: uppercase;
}
.ui-tclc__pending { margin: 0; color: var(--ui-tclc-muted); font-size: 12px; line-height: 16px; }

/* Copy: a small white icon button with the card's hairline */
.ui-tclc__copy {
  all: unset;
  position: relative;
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  background: var(--aui-surface, var(--ui-tclc-card));
  box-shadow: var(--ui-tclc-shadow);
  color: var(--ui-tclc-icon);
  cursor: pointer;
  transition: background-color 160ms ease, color 160ms ease;
}
.ui-tclc__copy svg {
  position: absolute;
  width: 16px;
  height: 16px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: opacity 200ms ease, transform 320ms var(--ui-tclc-ease), filter 200ms ease;
}
.ui-tclc__copy-icon rect { fill: currentColor; stroke: none; }
.ui-tclc__copy-done { opacity: 0; transform: scale(0.6); filter: blur(2px); stroke-width: 1.7; }
.ui-tclc__copy[data-copied] { color: var(--ui-tclc-accent); }
.ui-tclc__copy[data-copied] .ui-tclc__copy-icon { opacity: 0; transform: scale(0.6); filter: blur(2px); }
.ui-tclc__copy[data-copied] .ui-tclc__copy-done { opacity: 1; transform: none; filter: none; }

/* Code: a faint panel with a 0.5px frame; wraps instead of scrolling sideways, capped blocks fade out */
.ui-tclc__code {
  position: relative;
  margin: 0;
  padding: 10px 12px;
  overflow: hidden;
  border-radius: calc(var(--aui-radius-sm, 5px) + 3px);
  background: var(--ui-tclc-code);
  box-shadow: inset 0 0 0 0.5px var(--ui-tclc-line);
  color: var(--ui-tclc-muted);
  font-family: var(--ui-tclc-mono);
  font-size: 12px;
  line-height: 20px;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  tab-size: 2;
  transition: max-height 420ms var(--ui-tclc-ease);
}
.ui-tclc__code code { display: block; font: inherit; }
.ui-tclc__code::after {
  content: "";
  position: absolute;
  left: 0.5px;
  right: 0.5px;
  bottom: 0.5px;
  height: 56px;
  border-radius: 0 0 calc(var(--aui-radius-sm, 5px) + 2.5px) calc(var(--aui-radius-sm, 5px) + 2.5px);
  background: linear-gradient(to bottom, transparent, var(--ui-tclc-code));
  opacity: 0;
  transition: opacity 240ms ease;
  pointer-events: none;
}
.ui-tclc__code[data-capped]::after { opacity: 1; }
.ui-tclc__code[data-scroll] { overflow-y: auto; overscroll-behavior: contain; }
.ui-tclc__t-key { color: var(--ui-tclc-key); }
.ui-tclc__t-str { color: var(--ui-tclc-str); }
.ui-tclc__t-num { color: var(--ui-tclc-num); }
.ui-tclc__t-lit { color: var(--ui-tclc-lit); }

.ui-tclc__more {
  all: unset;
  justify-self: start;
  padding: 2px 4px;
  margin-left: -4px;
  border-radius: 6px;
  color: var(--ui-tclc-text);
  font-size: 12px;
  line-height: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: color 160ms ease;
}

/* Error: the message on a faint red panel and an optional white Retry button */
.ui-tclc__error {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding: 8px 8px 8px 12px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 3px);
  background: var(--ui-tclc-red-bg);
  box-shadow: inset 0 0 0 0.5px var(--ui-tclc-red-line);
}
.ui-tclc__error > .ui-tclc__err { flex: none; align-self: flex-start; width: 16px; height: 16px; margin-top: 6px; }
.ui-tclc__error-text {
  flex: 1;
  min-width: 0;
  /* A stack trace stops at 10 lines and scrolls, so Retry and the arguments stay close */
  max-height: 200px;
  margin: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  white-space: pre-line;
  color: var(--ui-tclc-red);
  font-size: 13px;
  line-height: 20px;
  overflow-wrap: anywhere;
}
.ui-tclc__retry {
  all: unset;
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: none;
  height: 28px;
  padding: 0 10px 0 6px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  background: var(--aui-surface, var(--ui-tclc-card));
  box-shadow: var(--ui-tclc-shadow);
  color: var(--ui-tclc-strong);
  font-size: 13px;
  line-height: 20px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 160ms ease;
}
.ui-tclc__retry svg { width: 16px; height: 16px; fill: none; stroke: var(--ui-tclc-icon); stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }
.ui-tclc__retry:active svg { transform: rotate(-60deg); transition: transform 200ms var(--ui-tclc-ease); }

/* Group: one quiet line with the tool icons stacked on small white tiles, the cards below */
.ui-tclc-group { display: grid; }
.ui-tclc-group__head {
  all: unset;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 8px;
  justify-self: start;
  max-width: 100%;
  min-height: 32px;
  margin-left: -6px;
  padding: 4px 10px 4px 6px;
  border-radius: calc(var(--aui-radius, 7px) + 1px);
  color: var(--ui-tclc-ink);
  cursor: pointer;
  transition: background-color 160ms ease, color 160ms ease;
}
.ui-tclc-group__stack { display: flex; flex: none; padding: 0.5px; }
.ui-tclc-group__stack .ui-tclc__icon {
  width: 22px;
  height: 22px;
  border-radius: 6px;
  background: var(--ui-tclc-card);
  box-shadow: var(--ui-tclc-shadow);
  animation: ui-tclc-pop 420ms var(--ui-tclc-ease) both;
}
.ui-tclc-group__stack .ui-tclc__icon + .ui-tclc__icon { margin-left: -4px; }
.ui-tclc-group__stack .ui-tclc__icon > svg { width: 12px; height: 12px; stroke-width: 1.5; }
.ui-tclc-group__title {
  display: flex;
  align-items: baseline;
  gap: 6px;
  min-width: 0;
  white-space: nowrap;
  animation: ui-tclc-in 360ms var(--ui-tclc-ease) backwards;
}
.ui-tclc-group__label {
  position: relative;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  color: inherit;
  font-weight: 500;
}
.ui-tclc-group__label.ui-tclc__shine { color: var(--ui-tclc-muted); }
.ui-tclc-group__failed { flex: none; color: var(--ui-tclc-red); }
.ui-tclc-group__time { flex: none; color: var(--ui-tclc-faint); font-variant-numeric: tabular-nums; }
.ui-tclc-group__list { display: grid; gap: 8px; padding: 6px 0 2px; }

/* A soft light sweeping over "Using tools…" */
.ui-tclc__shine::after {
  content: attr(data-text);
  content: attr(data-text) / "";
  position: absolute;
  inset: 0;
  white-space: nowrap;
  color: transparent;
  background: linear-gradient(90deg, transparent 38%, var(--ui-tclc-shine) 50%, transparent 62%) 100% 0 / 300% 100% no-repeat;
  -webkit-background-clip: text;
  background-clip: text;
  animation: ui-tclc-sweep 1.8s linear infinite;
  pointer-events: none;
}

@keyframes ui-tclc-in {
  from { opacity: 0; transform: translateY(3px); filter: blur(2px); }
  to { opacity: 1; transform: none; filter: none; }
}
@keyframes ui-tclc-pop {
  from { opacity: 0; transform: scale(0.6); }
  to { opacity: 1; transform: none; }
}
@keyframes ui-tclc-spin { to { transform: rotate(360deg); } }
@keyframes ui-tclc-draw { to { stroke-dashoffset: 0; } }
@keyframes ui-tclc-sweep {
  from { background-position: 100% 0; }
  to { background-position: 0% 0; }
}

/* Narrow (phones): a little less padding, the summary gives way first */
@container (max-width: 360px) {
  .ui-tclc__head { gap: 8px; padding: 0 12px; }
  .ui-tclc__sections { padding: 12px 12px 12px; }
}
/* Touch screens: bigger tap targets */
@media (pointer: coarse) {
  .ui-tclc__head { min-height: 52px; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-tclc *,
  .ui-tclc-group *,
  .ui-tclc *::after,
  .ui-tclc-group *::after {
    animation-duration: 1ms !important;
    animation-delay: 0ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 1ms !important;
  }
  .ui-tclc__shine::after { display: none; }
  .ui-tclc__ok path { stroke-dashoffset: 0; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tclc,
:where(.dark, [data-theme="dark"]) .ui-tclc-group {
  --ui-tclc-card: #1c1c1e;
  --ui-tclc-strong: var(--aui-ink, #ffffff);
  --ui-tclc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-tclc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-tclc-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-tclc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-tclc-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-tclc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-tclc-wash: var(--aui-subtle, rgba(255, 255, 255, 0.04));
  --ui-tclc-wash-big: var(--aui-subtle, rgba(255, 255, 255, 0.025));
  --ui-tclc-code: #212123;
  --ui-tclc-accent: var(--aui-blue, #4fb0fe);
  --ui-tclc-red: var(--aui-danger, #ff8a7a);
  --ui-tclc-red-bg: color-mix(in srgb, var(--aui-red, #ff6b5f) 7%, transparent);
  --ui-tclc-red-line: color-mix(in srgb, var(--aui-red, #ff6b5f) 18%, transparent);
  --ui-tclc-key: rgba(255, 255, 255, 0.9);
  --ui-tclc-str: var(--aui-cyan, #5cc6ee);
  --ui-tclc-num: var(--aui-orange, #f2a15c);
  --ui-tclc-lit: #cfaff5;
  --ui-tclc-shine: #ffffff;
  --ui-tclc-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tclc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`,Xr=["帮我打开 Hacker News 挑 3 条有意思的新闻","在沙箱里写个 Python 脚本算算今年还剩几天","设个 10 分钟后的提醒，喊我起来活动一下"],pl=[{icon:"terminal",title:"自带 Docker 小黑屋",desc:"每个对话都有独立沙箱，写脚本、改文件、跑测试随便折腾，搞炸了也不会波及你的本机。"},{icon:"browser",title:"会自己上网，随时让你抢方向盘",desc:"内置云端浏览器，翻文档、点按钮自己来；撞见登录或验证码时，点「接管浏览器」你来过关，完事再交还。"},{icon:"clock",title:"长了记性，还揣着小闹钟",desc:"聊多了会悄悄记住你的偏好，也能定一次性或周期任务——到点自动开工，关了网页照样给你办妥。"},{icon:"search",title:"顺手搜全网，拒绝一本正经胡说",desc:"拿不准的新鲜事直接联网查，查完再开口，省得你替我二次核对。"}],dl=new Intl.DateTimeFormat("zh-CN",{dateStyle:"short",timeStyle:"short"});function hl({hasSessions:t,disabled:e,onCreate:n,onPick:i}){return a.jsxs("section",{className:"overview",children:[a.jsx("img",{src:"/favicon.svg",alt:"",width:"48",height:"48"}),a.jsx("h2",{children:"嗨，我是 Swift"}),a.jsx("p",{className:"lead",children:"不只是陪聊的对话框——我自带代码沙箱、云端浏览器，还长了记性和小闹钟，随时准备替你跑腿。"}),a.jsx("div",{className:"cap-grid",children:pl.map(r=>a.jsxs("article",{className:"cap-card",children:[a.jsxs("div",{className:"cap-head",children:[a.jsx(J,{name:r.icon}),a.jsx("h3",{children:r.title})]}),a.jsx("p",{children:r.desc})]},r.title))}),a.jsxs("div",{className:"overview-cta",children:[a.jsx(W,{size:"lg",icon:a.jsx(J,{name:"plus"}),disabled:e,onClick:n,children:"新建一个对话"}),a.jsx("p",{children:t?"从左侧挑一位老搭档继续，或者直接在下面发一句话开新坑。":"还没建对话？点上面按钮，或者直接发一句话，我顺手帮你建好。"})]}),a.jsx("div",{className:"welcome-ideas",children:Xr.map(r=>a.jsxs("button",{disabled:e,onClick:()=>i(r),children:[r,a.jsx(J,{name:"arrow"})]},r))})]})}function fl(t=""){const e=t.toLowerCase();if(/shell|bash|exec|cmd|python|run/.test(e))return a.jsx(J,{name:"terminal"});if(/search|web|tavily/.test(e))return a.jsx(J,{name:"search"});if(/browser|浏览器/.test(e))return a.jsx(J,{name:"browser"});if(/remind|cron|task|schedule/.test(e))return a.jsx(J,{name:"clock"});if(/memory|file|read|write|publish|edit|list/.test(e))return a.jsx(J,{name:"memory"})}function ml(t){if(!(typeof t!="string"||!t.trim().startsWith("{")))try{const e=JSON.parse(t);for(const n of["path","cmd","command","query","url","prompt"])if(typeof e[n]=="string"&&e[n].trim())return e[n].trim().split(`
`)[0]}catch{}}function kr(t,e,n){var o;const i=(o=t.result)==null?void 0:o.startsWith("ERROR:"),r=t.result===void 0&&!n;return a.jsx(il,{name:t.name,icon:fl(t.name),summary:r?"暂无结果":ml(t.args),args:t.args,startedAt:t.at,duration:t.duration,openOnError:!1,status:i?"error":n?"running":"success",error:i?t.result:void 0,result:i?void 0:t.result},e)}function gl({messages:t,pending:e}){var o;const n=t.findLast(l=>l.type==="answer"),i=e&&((o=t.at(-1))==null?void 0:o.type)==="tool_call"&&t.at(-1).result===void 0,r=Oa(t);return a.jsxs("div",{className:"messages","aria-live":"polite",children:[r.map(l=>{var h;if(l.type==="tools"){const{items:d,startIndex:S}=l;if(d.length===1){const{message:x,index:v}=d[0];return kr(x,v,i&&v===t.length-1)}const f=(h=d.findLast(x=>i&&x.index===t.length-1))==null?void 0:h.message.name;return a.jsx(rl,{label:`已调用 ${d.length} 个工具`,runningLabel:f?`正在调用 ${f}（第 ${d.length} 步）…`:"正在调用工具…",children:d.map(({message:x,index:v})=>kr(x,v,i&&v===t.length-1))},"tools-"+S)}const{message:c,index:p}=l,m=a.jsx("time",{dateTime:new Date(c.at).toISOString(),children:dl.format(c.at)});return c.type==="user"?a.jsxs("article",{className:"user",children:[c.source==="cron"&&a.jsx("small",{children:"定时任务"}),a.jsx("p",{children:c.content}),c.failed&&a.jsx("span",{role:"alert",children:"未发送 · "}),m]},p):c.type==="error"?a.jsx("div",{role:"alert",children:c.content},p):a.jsxs("article",{"data-ui-message":"",className:"answer",children:[a.jsx("img",{width:"28",height:"28",src:"/favicon.svg",alt:"Agent"}),a.jsxs("div",{children:[a.jsx("div",{className:"md",dangerouslySetInnerHTML:{__html:zo(c.content||"（空回复）")}}),a.jsxs("div",{className:"meta",children:[c===n&&m,a.jsx(Ko,{text:c.content,actions:["copy"],label:"消息操作"})]})]})]},p)}),e&&!i&&a.jsx(tl,{variant:"plain",phases:["正在处理"]})]})}function _l(){const{sessions:t,active:e,loading:n,creating:i,notice:r,select:o,create:l,remove:c,send:p,stop:m}=Da(),[h,d]=w.useState(""),[S,f]=w.useState(""),[x,v]=w.useState(!1),[T,k]=w.useState(""),[_,y]=w.useState(""),j=w.useRef(null),I=w.useRef(null),N=(e==null?void 0:e.messages)||[],F=e==null?void 0:e.pending,M=n||i||F;w.useEffect(()=>{function O(q){var Z,L;q.key!=="Escape"||j.current.open||(S?f(""):x?v(!1):(h==="preview"||(L=(Z=q.target).closest)!=null&&L.call(Z,"#browser-panel"))&&d(""))}return window.addEventListener("keydown",O),()=>window.removeEventListener("keydown",O)},[S,x,h]),w.useLayoutEffect(()=>{I.current.scrollTop=I.current.scrollHeight},[e,N.length,F]),w.useEffect(()=>{(!e||h==="preview"&&!e.frame)&&d("")},[e,e==null?void 0:e.frame,h]);function U(){k(""),j.current.querySelector("form").reset(),j.current.showModal()}async function K(O){O.preventDefault();const q=new FormData(O.currentTarget).get("name").trim();if(!q)return k("请输入名称");try{await l(q),d(""),v(!1),y(""),j.current.close()}catch(Z){k(Z.message)}}function G(O){M||!O.trim()||(e||d(""),p(O.trim()),y(""))}return a.jsxs("div",{className:"workspace",children:[a.jsxs("aside",{className:"sidebar"+(x?" open":""),children:[a.jsx(La,{onHome:()=>{o(null),d(""),v(!1)}}),a.jsx(W,{size:"lg",icon:a.jsx(J,{name:"plus"}),disabled:n||i,onClick:U,children:"新对话"}),a.jsx("small",{children:"我的对话"}),a.jsx("nav",{"aria-label":"会话列表",children:t.map(O=>a.jsxs("div",{className:e===O?"selected":"",children:[a.jsxs("button",{className:"pick",title:O.title,"aria-current":e===O,onClick:()=>{e!==O&&(o(O),d(""),y("")),v(!1)},children:[a.jsx(J,{name:"chat"}),a.jsx("span",{children:O.title})]}),a.jsx(W,{variant:"ghost",size:"sm","aria-label":"删除 "+O.title,icon:a.jsx(J,{name:"delete"}),onClick:()=>{confirm("确定删除「"+O.title+"」及其聊天记录？")&&(e===O&&d(""),c(O))}})]},O.id))}),a.jsxs("footer",{children:[a.jsx(J,{name:"user"}),a.jsx("span",{children:Gn.name()}),a.jsx(W,{variant:"ghost","aria-label":"退出登录",title:"退出登录",icon:a.jsx(J,{name:"logout"}),onClick:()=>{Gn.clear(),location.replace("/login")}})]})]}),x&&a.jsx("button",{className:"scrim","aria-label":"收起侧栏",onClick:()=>v(!1)}),a.jsxs("main",{id:"main",children:[a.jsxs("header",{children:[a.jsx("button",{className:"menu","aria-label":"打开侧栏","aria-expanded":x,onClick:()=>v(!0),children:a.jsx(J,{name:"menu"})}),a.jsx("h1",{children:e?e.title:"Swift 概览"}),a.jsx(W,{className:"hdr-icon-mobile",variant:"ghost","aria-label":"定时任务",title:"定时任务",icon:a.jsx(J,{name:"clock"}),onClick:()=>f("tasks"),children:"定时"}),a.jsx(W,{className:"hdr-icon-mobile",variant:"ghost","aria-label":"长期记忆",title:"长期记忆",icon:a.jsx(J,{name:"memory"}),onClick:()=>f("memories"),children:"记忆"}),e&&!h&&e.frame&&a.jsx(W,{variant:"ghost",onClick:()=>d("preview"),children:"查看浏览器"}),e&&!h&&a.jsx(W,{className:"hdr-icon-mobile",variant:"secondary",disabled:n,"aria-label":"接管浏览器",title:"接管浏览器",icon:a.jsx(J,{name:"browser"}),onClick:()=>d("control"),children:"接管浏览器"})]}),a.jsx("div",{className:"scroll",ref:I,children:n?a.jsx("p",{role:"status",children:"正在加载对话…"}):e?N.length?a.jsx(gl,{messages:N,pending:F},e.id):a.jsxs("section",{className:"welcome",children:[a.jsx("img",{src:"/favicon.svg",alt:"",width:"46",height:"46"}),a.jsx("h2",{children:"今天想做什么？"}),a.jsx("div",{className:"welcome-ideas",children:Xr.map(O=>a.jsxs("button",{disabled:M,onClick:()=>G(O),children:[O,a.jsx(J,{name:"arrow"})]},O))})]}):a.jsx(hl,{hasSessions:t.length>0,disabled:M,onCreate:U,onPick:G})}),a.jsxs("div",{className:"dock",children:[(r||(e==null?void 0:e.disconnected))&&a.jsx("p",{role:"alert",children:r||"连接断开，正在重连…"}),a.jsxs("form",{className:"composer",onSubmit:O=>{O.preventDefault(),G(_)},children:[a.jsx("textarea",{"aria-label":"输入消息",rows:1,placeholder:e?"给 Agent 发送消息…":"随便说一句，立即开启一个新对话…",value:_,disabled:!!M,onChange:O=>y(O.target.value),onKeyDown:O=>{O.key==="Enter"&&!O.shiftKey&&!O.nativeEvent.isComposing&&(O.preventDefault(),G(_))}}),F?a.jsx(W,{size:"lg","aria-label":"停止",onClick:m,icon:a.jsx("span",{className:"stop"})},"stop"):a.jsx(W,{size:"lg",type:"submit",disabled:M||!_.trim(),"aria-label":"发送",icon:a.jsx(J,{name:"up"})},"send")]})]})]}),e&&h&&(h!=="preview"||e.frame)&&a.jsx(Fo,{botId:e.id,mode:h,setMode:d,frame:e.frame},e.id),S&&a.jsx(Go,{tab:S,setTab:f,onClose:()=>f(""),sessions:t,activeId:(e==null?void 0:e.id)||""}),a.jsx("dialog",{ref:j,"aria-labelledby":"dialog-title",children:a.jsxs("form",{onSubmit:K,children:[a.jsx("h2",{id:"dialog-title",children:"新建对话"}),a.jsx(Ia,{name:"name",required:!0,maxLength:64,label:"Bot 名称",autoComplete:"off",placeholder:"例如：Go 助手",error:T}),a.jsxs("div",{children:[a.jsx(W,{variant:"secondary",disabled:i,onClick:()=>j.current.close(),children:"取消"}),a.jsx(W,{type:"submit",loading:i,children:"创建"})]})]})})]})}export{_l as default};
