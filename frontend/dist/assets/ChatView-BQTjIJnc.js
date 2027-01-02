var va=Object.defineProperty;var Dn=t=>{throw TypeError(t)};var Sa=(t,e,i)=>e in t?va(t,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):t[e]=i;var ee=(t,e,i)=>Sa(t,typeof e!="symbol"?e+"":e,i),Ta=(t,e,i)=>e.has(t)||Dn("Cannot "+i);var Mn=(t,e,i)=>e.has(t)?Dn("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,i);var xt=(t,e,i)=>(Ta(t,e,"access private method"),i);import{r as w,a as xe,j as a,I as re,B as H,b as Wi,c as Aa,T as ja}from"./index-DZFLzlQ6.js";function zn(t,e){return{id:String(t),title:e||"新对话",messages:[],lastEventId:0}}function Pn(t,e,i=!0){const n=Number(e.id)||0;if(n&&n<=t.lastEventId)return;n&&(t.lastEventId=n);const r=e.payload||"",o=Date.parse(e.at)||Date.now(),l={id:n,type:e.type,source:e.source,at:o,content:r},c=t.messages.at(-1);switch(e.type){case"browser_preview":{if(!/^\d+\/\d+\/\d+$/.test(r))return;const[p,f,h]=r.split("/"),d=t.frame;if(d&&(BigInt(p)<BigInt(d.job)||p===d.job&&(+f<+d.epoch||f===d.epoch&&+h<=+d.seq)))return;t.frame={job:p,epoch:f,seq:h},t.pending=!0;return}case"user":{const p=t.messages.find(f=>f.type==="user"&&(n&&f.id===n||f.optimistic&&e.source!=="cron"));if(p){Object.assign(p,{id:n,at:o,optimistic:!1});return}t.pending=i;break}case"tool_call":{if(t.pending=i,r==="browser_close: {}"&&(t.frame=null),e.browser)return;const p=r.indexOf(": ");l.name=p<0?r:r.slice(0,p),p>=0&&(l.args=r.slice(p+2));break}case"tool_result":if(e.browser&&(!r.startsWith("ERROR:")||r.startsWith("ERROR: USER_REQUIRED")))return;if(!e.browser&&(c==null?void 0:c.type)==="tool_call"&&c.result===void 0){c.result=r,c.duration=Math.max(0,o-c.at);return}l.name=e.browser?"浏览器":"工具结果",l.result=r;break;case"answer":case"error":t.frame=null,t.pending=!1;break;default:return}t.messages.push(l)}function Ea(){const[t,e]=w.useState([]),[i,n]=w.useState(""),r=t.find(S=>S.id===i)||null,[o,l]=w.useState(""),[c,p]=w.useState(!0),[f,h]=w.useState(!1),d=w.useRef(new Map);w.useEffect(()=>()=>{for(const S of d.current.values())S.abort();d.current.clear()},[]);function A(S,k){S.status===401?location.replace("/login"):l(k+"："+S.message)}w.useEffect(()=>{let S=!1;return xe.bots.list().then(k=>{if(S)return;const _=(k||[]).map(y=>zn(y.id,y.name));e(_)}).catch(k=>A(k,"加载列表失败")).finally(()=>p(!1)),()=>{S=!0}},[]),w.useEffect(()=>{for(const[y,j]of d.current)y!==r&&!y.pending&&(j.abort(),d.current.delete(y));if(!r||d.current.has(r))return;const{id:S}=r,k=new AbortController;d.current.set(r,k);async function _(){if(!r.ready){try{const y=await xe.bots.history(S);if(k.signal.aborted)return;for(const j of y||[])Pn(r,j,!1)}catch(y){if(k.signal.aborted||(A(y,"加载历史失败"),y.status===401))return}r.ready=!0,e(y=>[...y])}for(;!k.signal.aborted;){try{await xe.stream(S,y=>{k.signal.aborted||(Pn(r,y),e(j=>[...j]))},k.signal,{afterId:r.lastEventId,onOpen(){r.disconnected&&(r.disconnected=!1,e(y=>[...y]))}})}catch(y){if(y.status===401)return A(y)}if(k.signal.aborted)return;r.frame=null,r.disconnected=!0,e(y=>[...y]),await new Promise(y=>setTimeout(y,2e3))}}_()},[r,t]);async function g(S){h(!0);try{const{id:k}=await xe.bots.create(S),_=zn(k,S);return _.ready=!0,e(y=>[_,...y]),n(_.id),l(""),_}catch(k){throw k.status===401&&A(k),k}finally{h(!1)}}async function b(S){var k;try{await xe.bots.remove(S.id)}catch(_){if(_.status!==404)return A(_,"删除失败")}(k=d.current.get(S))==null||k.abort(),d.current.delete(S),e(_=>_.filter(y=>y!==S))}async function v(S){let k=r;if(!k)try{k=await g(S.slice(0,20))}catch(y){return A(y,"新建失败")}const _={type:"user",content:S,at:Date.now(),optimistic:!0};k.messages.push(_),k.pending=!0,l(""),e(y=>[...y]);try{const y=await xe.sendMessage(k.id,S);y!=null&&y.id&&(_.id=Number(y.id),_.optimistic=!1)}catch(y){_.optimistic&&(_.optimistic=!1,_.failed=!0,k.pending=!1,e(j=>[...j])),A(y,"发送失败")}}return{sessions:t,active:r,notice:o,creating:f,loading:c||!!(r&&!r.ready),create:g,remove:b,send:v,select(S){n(S?S.id:""),l("")},stop(){xe.bots.stop(r.id).catch(S=>A(S,"停止失败"))}}}/*! @license DOMPurify 3.5.1 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.5.1/LICENSE */function $n(t,e){(e==null||e>t.length)&&(e=t.length);for(var i=0,n=Array(e);i<e;i++)n[i]=t[i];return n}function Ra(t,e){var i=t==null?null:typeof Symbol<"u"&&t[Symbol.iterator]||t["@@iterator"];if(Array.isArray(t)&&(i==null||i===(typeof Symbol<"u"&&[][Symbol.iterator])||i===[]["@@iterator"]))return t;if(i!=null){var n,r,o,l,c=[],p=!0,f=!1;try{if(o=(i=i.call(t)).next,e!==0)for(;!(p=(n=o.call(i)).done)&&(c.push(n.value),c.length!==e);p=!0);}catch(h){f=!0,r=h}finally{try{if(!p&&i.return!=null&&(l=i.return(),Object(l)!==l))return}finally{if(f)throw r}}return c}}function Na(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */function Ca(t,e){return Ra(t,e)||La(t,e)||Na()}function La(t,e){if(t){if(typeof t=="string")return $n(t,e);var i={}.toString.call(t).slice(8,-1);return i==="Object"&&t.constructor&&(i=t.constructor.name),i==="Map"||i==="Set"?Array.from(t):i==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i)?$n(t,e):void 0}}const kr=Object.entries,Oa=Object.keys,Bn=Object.setPrototypeOf,Ia=Object.isFrozen,wr=Object.getPrototypeOf,yr=Object.getOwnPropertyDescriptor;let me=Object.freeze,pe=Object.seal,Ye=Object.create,vr=typeof Reflect<"u"&&Reflect,li=vr.apply,Gi=vr.construct;me||(me=function(e){return e});pe||(pe=function(e){return e});li||(li=function(e,i){for(var n=arguments.length,r=new Array(n>2?n-2:0),o=2;o<n;o++)r[o-2]=arguments[o];return e.apply(i,r)});Gi||(Gi=function(e){for(var i=arguments.length,n=new Array(i>1?i-1:0),r=1;r<i;r++)n[r-1]=arguments[r];return new e(...n)});const ye=le(Array.prototype.forEach),Da=le(Array.prototype.lastIndexOf),Un=le(Array.prototype.pop),Ct=le(Array.prototype.push),Fn=le(Array.prototype.slice),Ma=le(Array.prototype.splice),_t=Array.isArray,Oi=Ji(Set),Ii=le(Set.prototype.add),Lt=le(Set.prototype.has),za=le(Set.prototype.delete),Pa=Ji(Map),qn=le(Map.prototype.get),Hn=le(Map.prototype.set),qe=le(String.prototype.toLowerCase),Di=le(String.prototype.toString),$a=le(String.prototype.match),Ot=le(String.prototype.replace),Mi=le(String.prototype.indexOf),Ba=le(String.prototype.trim),Ua=le(Number.prototype.toString),Fa=le(Boolean.prototype.toString),Wn=typeof BigInt>"u"?null:le(BigInt.prototype.toString),Gn=typeof Symbol>"u"?null:le(Symbol.prototype.toString),ke=le(Object.prototype.hasOwnProperty),It=le(Object.prototype.toString),qa=RegExp.prototype.test,fe=function(e,i){return e instanceof RegExp&&(e.lastIndex=0),li(qa,e,[i])},Ie=Ji(TypeError);function le(t){return function(e){for(var i=arguments.length,n=new Array(i>1?i-1:0),r=1;r<i;r++)n[r-1]=arguments[r];return li(t,e,n)}}function Ji(t){return function(){for(var e=arguments.length,i=new Array(e),n=0;n<e;n++)i[n]=arguments[n];return Gi(t,i)}}function X(t,e){let i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:qe;if(Bn&&Bn(t,null),!_t(e))return t;let n=e.length;for(;n--;){let r=e[n];if(typeof r=="string"){const o=i(r);o!==r&&(Ia(e)||(e[n]=o),r=o)}t[r]=!0}return t}function Ha(t){for(let e=0;e<t.length;e++)ke(t,e)||(t[e]=null);return t}function ci(t){const e=Ye(null);for(const n of kr(t)){var i=Ca(n,2);const r=i[0],o=i[1];ke(t,r)&&(_t(o)?e[r]=Ha(o):o&&typeof o=="object"&&o.constructor===Object?e[r]=ci(o):e[r]=o)}return e}function zt(t){const e=Ye(null),i=Oa(t);let n=i.length;for(;n--;)e[i[n]]=t[i[n]];return e}function Wa(t){switch(typeof t){case"string":return t;case"number":return Ua(t);case"boolean":return Fa(t);case"bigint":return Wn?Wn(t):"0";case"symbol":return Gn?Gn(t):"Symbol()";case"undefined":return It(t);case"function":case"object":{if(t===null)return It(t);const e=t,i=Ae(e,"toString");if(typeof i=="function"){const n=i(e);return typeof n=="string"?n:It(n)}return It(t)}default:return It(t)}}function Ae(t,e){for(;t!==null;){const n=yr(t,e);if(n){if(n.get)return le(n.get);if(typeof n.value=="function")return le(n.value)}t=wr(t)}function i(){return null}return i}function Ga(t,e){for(;t!==null;){const i=yr(t,e);if(i)return i.get?le(i.get):null;t=wr(t)}return null}function Za(t){if(!t)return!1;try{return fe(t,""),!0}catch{return!1}}const Zn=me(["a","abbr","acronym","address","area","article","aside","audio","b","bdi","bdo","big","blink","blockquote","body","br","button","canvas","caption","center","cite","code","col","colgroup","content","data","datalist","dd","decorator","del","details","dfn","dialog","dir","div","dl","dt","element","em","fieldset","figcaption","figure","font","footer","form","h1","h2","h3","h4","h5","h6","head","header","hgroup","hr","html","i","img","input","ins","kbd","label","legend","li","main","map","mark","marquee","menu","menuitem","meter","nav","nobr","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","shadow","slot","small","source","spacer","span","strike","strong","style","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","track","tt","u","ul","var","video","wbr"]),zi=me(["svg","a","altglyph","altglyphdef","altglyphitem","animatecolor","animatemotion","animatetransform","circle","clippath","defs","desc","ellipse","filter","font","g","glyph","glyphref","hkern","image","line","lineargradient","marker","mask","metadata","mpath","path","pattern","polygon","polyline","radialgradient","rect","stop","style","switch","symbol","text","textpath","title","tref","tspan","view","vkern"]),Pi=me(["feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence"]),Ya=me(["animate","color-profile","cursor","discard","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","foreignobject","hatch","hatchpath","mesh","meshgradient","meshpatch","meshrow","missing-glyph","script","set","solidcolor","unknown","use"]),$i=me(["math","menclose","merror","mfenced","mfrac","mglyph","mi","mlabeledtr","mmultiscripts","mn","mo","mover","mpadded","mphantom","mroot","mrow","ms","mspace","msqrt","mstyle","msub","msup","msubsup","mtable","mtd","mtext","mtr","munder","munderover","mprescripts"]),Va=me(["maction","maligngroup","malignmark","mlongdiv","mscarries","mscarry","msgroup","mstack","msline","msrow","semantics","annotation","annotation-xml","mprescripts","none"]),Yn=me(["#text"]),Vn=me(["accept","action","align","alt","autocapitalize","autocomplete","autopictureinpicture","autoplay","background","bgcolor","border","capture","cellpadding","cellspacing","checked","cite","class","clear","color","cols","colspan","command","commandfor","controls","controlslist","coords","crossorigin","datetime","decoding","default","dir","disabled","disablepictureinpicture","disableremoteplayback","download","draggable","enctype","enterkeyhint","exportparts","face","for","headers","height","hidden","high","href","hreflang","id","inert","inputmode","integrity","ismap","kind","label","lang","list","loading","loop","low","max","maxlength","media","method","min","minlength","multiple","muted","name","nonce","noshade","novalidate","nowrap","open","optimum","part","pattern","placeholder","playsinline","popover","popovertarget","popovertargetaction","poster","preload","pubdate","radiogroup","readonly","rel","required","rev","reversed","role","rows","rowspan","spellcheck","scope","selected","shape","size","sizes","slot","span","srclang","start","src","srcset","step","style","summary","tabindex","title","translate","type","usemap","valign","value","width","wrap","xmlns"]),Bi=me(["accent-height","accumulate","additive","alignment-baseline","amplitude","ascent","attributename","attributetype","azimuth","basefrequency","baseline-shift","begin","bias","by","class","clip","clippathunits","clip-path","clip-rule","color","color-interpolation","color-interpolation-filters","color-profile","color-rendering","cx","cy","d","dx","dy","diffuseconstant","direction","display","divisor","dominant-baseline","dur","edgemode","elevation","end","exponent","fill","fill-opacity","fill-rule","filter","filterunits","flood-color","flood-opacity","font-family","font-size","font-size-adjust","font-stretch","font-style","font-variant","font-weight","fx","fy","g1","g2","glyph-name","glyphref","gradientunits","gradienttransform","height","href","id","image-rendering","in","in2","intercept","k","k1","k2","k3","k4","kerning","keypoints","keysplines","keytimes","lang","lengthadjust","letter-spacing","kernelmatrix","kernelunitlength","lighting-color","local","marker-end","marker-mid","marker-start","markerheight","markerunits","markerwidth","maskcontentunits","maskunits","max","mask","mask-type","media","method","mode","min","name","numoctaves","offset","operator","opacity","order","orient","orientation","origin","overflow","paint-order","path","pathlength","patterncontentunits","patterntransform","patternunits","pointer-events","points","preservealpha","preserveaspectratio","primitiveunits","r","rx","ry","radius","refx","refy","repeatcount","repeatdur","restart","result","rotate","scale","seed","shape-rendering","slope","specularconstant","specularexponent","spreadmethod","startoffset","stddeviation","stitchtiles","stop-color","stop-opacity","stroke-dasharray","stroke-dashoffset","stroke-linecap","stroke-linejoin","stroke-miterlimit","stroke-opacity","stroke","stroke-width","style","surfacescale","systemlanguage","tabindex","tablevalues","targetx","targety","transform","transform-origin","text-anchor","text-decoration","text-orientation","text-rendering","textlength","type","u1","u2","unicode","values","vector-effect","viewbox","visibility","version","vert-adv-y","vert-origin-x","vert-origin-y","width","word-spacing","wrap","writing-mode","xchannelselector","ychannelselector","x","x1","x2","xmlns","y","y1","y2","z","zoomandpan"]),Xn=me(["accent","accentunder","align","bevelled","close","columnalign","columnlines","columnspacing","columnspan","denomalign","depth","dir","display","displaystyle","encoding","fence","frame","height","href","id","largeop","length","linethickness","lquote","lspace","mathbackground","mathcolor","mathsize","mathvariant","maxsize","minsize","movablelimits","notation","numalign","open","rowalign","rowlines","rowspacing","rowspan","rspace","rquote","scriptlevel","scriptminsize","scriptsizemultiplier","selection","separator","separators","stretchy","subscriptshift","supscriptshift","symmetric","voffset","width","xmlns"]),ri=me(["xlink:href","xml:id","xlink:title","xml:space","xmlns:xlink"]),Xa=pe(/{{[\w\W]*|^[\w\W]*}}/g),Ka=pe(/<%[\w\W]*|^[\w\W]*%>/g),Qa=pe(/\${[\w\W]*/g),Kn=pe(/{{|}}|\${|<%|%>/),Ja=pe(/[^\t\n\f\r ]/),Qn=pe(/\u0000/g),es=pe(/^data-[\-\w.\u00B7-\uFFFF]+$/),ts=pe(/^aria-[\-\w]+$/),Jn=pe(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),is=pe(/^(?:\w+script|data):/i),ns=pe(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),rs=pe(/^html$/i),as=pe(/^[a-z][.\w]*(-[.\w]+)+$/i),Ui=pe(/<[/\w!]/g),ss=pe(/<[/\w]/g),os=pe(/<[/\w]|^-?>|--!?>|<!-$/g),ls=pe(/<\/no(script|embed|frames)/i),er=pe(/\/>/i),cs=pe(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i),us=pe(/^[\r\n\t ]+/),oe={element:1,text:3,processingInstruction:7,comment:8,document:9,documentFragment:11},ps=me(X({},["style","script","xmp","iframe","noembed","noframes","plaintext","noscript"])),ds=me(X({},["textarea","title"])),hs=me(X({},["area","base","basefont","bgsound","br","col","embed","frame","hr","img","input","keygen","link","meta","param","source","track","wbr"])),fs=function(){return typeof window>"u"?null:window},ms=function(e,i){if(typeof e!="object"||typeof e.createPolicy!="function")return null;let n=null;const r="data-tt-policy-suffix";i&&i.hasAttribute(r)&&(n=i.getAttribute(r));const o="dompurify"+(n?"#"+n:"");try{return e.createPolicy(o,{createHTML(l){return l},createScriptURL(l){return l}})}catch{return console.warn("TrustedTypes policy "+o+" could not be created."),null}},tr=function(){return{afterSanitizeAttributes:[],afterSanitizeElements:[],afterSanitizeShadowDOM:[],beforeSanitizeAttributes:[],beforeSanitizeElements:[],beforeSanitizeShadowDOM:[],uponSanitizeAttribute:[],uponSanitizeElement:[],uponSanitizeShadowNode:[]}},Ge=function(e,i,n,r){return ke(e,i)&&_t(e[i])?X(r.base?zt(r.base):{},e[i],r.transform):n},Fi=function(e,i,n){const r=ke(e,i)?e[i]:void 0;return r&&typeof r=="object"?ci(r):n};function Sr(){let t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:fs();const e=T=>Sr(T);if(e.version="3.5.1",e.removed=[],!t||!t.document||t.document.nodeType!==oe.document||!t.Element)return e.isSupported=!1,e;let i=t.document;const n=i,r=n.currentScript,o=t.HTMLTemplateElement,l=t.Node,c=t.Element,p=t.NodeFilter,f=t.DOMParser,h=t.MutationObserver,d=t.trustedTypes,A=c.prototype,g=Ae(A,"remove"),b=Ae(A,"removeChild"),v=Ae(A,"removeAttributeNode"),S=Ae(A,"nextSibling"),k=Ae(A,"childNodes"),_=Ae(A,"parentNode"),y=Ae(A,"shadowRoot"),j=Ae(A,"attributes"),L=l&&l.prototype?Ae(l.prototype,"nodeType"):null,B=l&&l.prototype?Ae(l.prototype,"nodeName"):null,W=l&&l.prototype?Ae(l.prototype,"ownerDocument"):null,D=function(s){return L?L(s):s.nodeType},U=function(s){return B?B(s):s.nodeName},K=Ga(A,"namespaceURI"),G=function(s){return K?K(s):s.namespaceURI},O=function(s){return D(s)===oe.element?j(s):null};if(typeof o=="function"){const T=i.createElement("template");T.content&&T.content.ownerDocument&&(i=T.content.ownerDocument)}let F,Z="",C,V=!1,$=0;const q=function(){if($>0)throw Ie('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.')},Q=function(s){q(),$++;try{return F.createHTML(s)}finally{$--}},be=function(s){return F&&bi?Q(s):s},we=function(s){q(),$++;try{return F.createScriptURL(s)}finally{$--}},E=function(){return V||(C=ms(d,r),V=!0),C},z=i,Y=z.implementation,ce=z.createNodeIterator,he=z.createDocumentFragment,He=z.getElementsByTagName,fi=n.importNode;let ue=tr();e.isSupported=typeof kr=="function"&&typeof _=="function"&&Y&&Y.createHTMLDocument!==void 0;const mi=Xa,gi=Ka,Ut=Qa,Ft=es,qt=ts,vt=is,Ht=ns,Me=as;let Wt=Jn,ne=null;const St=X({},[...Zn,...zi,...Pi,...$i,...Yn]);let ae=null;const ze=X({},[...Vn,...Bi,...Xn,...ri]);let Te=null,Ve=null,N=null;const ie=Object.seal(Ye(null,{tagCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},attributeCheck:{writable:!0,configurable:!1,enumerable:!0,value:null}}));let ct=!0,Xe=!0,Tt=!1,ut=!0,Se=!1,Ke=!0,Qe=!1,Gt=!1,Zt=null,Yt=null,xi=!1,pt=!1,Vt=!1,bi=!1,dn=!0,hn=!1;const fn="user-content-";let _i=!0,ki=!1,Pe=null,Je=null,dt=!1,et=null;const mn=X({},["annotation-xml","audio","colgroup","desc","foreignobject","head","iframe","math","mi","mn","mo","ms","mtext","noembed","noframes","noscript","plaintext","script","selectedcontent","style","svg","template","thead","title","video","xmp"]);let gn=null;const xn=X({},["audio","video","img","source","image","track"]);let bn=null;const _n=X({},["alt","class","for","id","label","name","pattern","placeholder","role","summary","title","value","style","xmlns"]),Xt="http://www.w3.org/1998/Math/MathML",Kt="http://www.w3.org/2000/svg",je="http://www.w3.org/1999/xhtml";let ht=je,wi=!1,kn=null;const Wr=X({},[Xt,Kt,je],Di),Gr=me(X({},["mi","mo","mn","ms","mtext"]));let yi=null;const Zr=me(X({},["annotation-xml"]));let vi=null;const Yr=me(Ye(null)),Vr=X({},["title","style","font","a","script"]);let ft=null;const Xr=["application/xhtml+xml","text/html"],Kr="text/html";let de=null,At=null,Qt=null;const Qr=i.createElement("form"),wn=function(s){return s instanceof RegExp||s instanceof Function},Jt=function(){let s=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};(!s||typeof s!="object")&&(s={}),s=ci(s),ft=Xr.indexOf(s.PARSER_MEDIA_TYPE)===-1?Kr:s.PARSER_MEDIA_TYPE,de=ft==="application/xhtml+xml"?Di:qe,ne=Ge(s,"ALLOWED_TAGS",St,{transform:de}),ae=Ge(s,"ALLOWED_ATTR",ze,{transform:de}),kn=Ge(s,"ALLOWED_NAMESPACES",Wr,{transform:Di}),bn=Ge(s,"ADD_URI_SAFE_ATTR",_n,{transform:de,base:_n}),gn=Ge(s,"ADD_DATA_URI_TAGS",xn,{transform:de,base:xn}),et=Ge(s,"FORBID_CONTENTS",mn,{transform:de}),Ve=Ge(s,"FORBID_TAGS",Ye(null),{transform:de}),N=Ge(s,"FORBID_ATTR",Ye(null),{transform:de}),dt=ke(s,"USE_PROFILES")?s.USE_PROFILES&&typeof s.USE_PROFILES=="object"?ci(s.USE_PROFILES):s.USE_PROFILES:!1,ct=s.ALLOW_ARIA_ATTR!==!1,Xe=s.ALLOW_DATA_ATTR!==!1,Tt=s.ALLOW_UNKNOWN_PROTOCOLS||!1,ut=s.ALLOW_SELF_CLOSE_IN_ATTR!==!1,Se=s.SAFE_FOR_TEMPLATES||!1,Ke=s.SAFE_FOR_XML!==!1,Qe=s.WHOLE_DOCUMENT||!1,pt=s.RETURN_DOM||!1,Vt=s.RETURN_DOM_FRAGMENT||!1,bi=s.RETURN_TRUSTED_TYPE||!1,xi=s.FORCE_BODY||!1,dn=s.SANITIZE_DOM!==!1,hn=s.SANITIZE_NAMED_PROPS||!1,_i=s.KEEP_CONTENT!==!1,ki=s.IN_PLACE||!1,Wt=Za(s.ALLOWED_URI_REGEXP)?s.ALLOWED_URI_REGEXP:Jn,ht=typeof s.NAMESPACE=="string"?s.NAMESPACE:je,yi=Fi(s,"MATHML_TEXT_INTEGRATION_POINTS",Gr),vi=Fi(s,"HTML_INTEGRATION_POINTS",Zr);const u=Fi(s,"CUSTOM_ELEMENT_HANDLING",Yr);if(Te=Ye(null),ke(u,"tagNameCheck")&&wn(u.tagNameCheck)&&(Te.tagNameCheck=u.tagNameCheck),ke(u,"attributeNameCheck")&&wn(u.attributeNameCheck)&&(Te.attributeNameCheck=u.attributeNameCheck),ke(u,"allowCustomizedBuiltInElements")&&typeof u.allowCustomizedBuiltInElements=="boolean"&&(Te.allowCustomizedBuiltInElements=u.allowCustomizedBuiltInElements),pe(Te),Se&&(Xe=!1),Vt&&(pt=!0),dt&&((ke(s,"ALLOWED_TAGS")||ke(s,"ALLOWED_ATTR"))&&typeof console<"u"&&typeof console.warn=="function"&&console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."),ne=X({},Yn),ae=Ye(null),dt.html===!0&&(X(ne,Zn),X(ae,Vn)),dt.svg===!0&&(X(ne,zi),X(ae,Bi),X(ae,ri)),dt.svgFilters===!0&&(X(ne,Pi),X(ae,Bi),X(ae,ri)),dt.mathMl===!0&&(X(ne,$i),X(ae,Xn),X(ae,ri))),ie.tagCheck=null,ie.attributeCheck=null,ke(s,"ADD_TAGS")&&(typeof s.ADD_TAGS=="function"?ie.tagCheck=s.ADD_TAGS:_t(s.ADD_TAGS)&&(ne===St&&(ne=zt(ne)),X(ne,s.ADD_TAGS,de))),ke(s,"ADD_ATTR")&&(typeof s.ADD_ATTR=="function"?ie.attributeCheck=s.ADD_ATTR:_t(s.ADD_ATTR)&&(ae===ze&&(ae=zt(ae)),X(ae,s.ADD_ATTR,de))),ke(s,"ADD_FORBID_CONTENTS")&&_t(s.ADD_FORBID_CONTENTS)&&(et===mn&&(et=zt(et)),X(et,s.ADD_FORBID_CONTENTS,de)),_i&&(ne["#text"]=!0),Qe&&X(ne,["html","head","body"]),ne.table&&(ne.tbody=!0,delete Ve.tbody),s.TRUSTED_TYPES_POLICY){if(typeof s.TRUSTED_TYPES_POLICY.createHTML!="function")throw Ie('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');if(typeof s.TRUSTED_TYPES_POLICY.createScriptURL!="function")throw Ie('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');const m=F;F=s.TRUSTED_TYPES_POLICY;try{Z=Q("")}catch(x){throw F=m,x}}else s.TRUSTED_TYPES_POLICY===null?(F=void 0,Z=""):(F===void 0&&(F=E()),F&&typeof Z=="string"&&(Z=Q("")));At=me(s)},yn=X({},[...zi,...Pi,...Ya]),vn=X({},[...$i,...Va]),Jr=function(s,u,m){return u===je?s==="svg":u===Xt?s==="svg"&&(m==="annotation-xml"||yi[m]):!!yn[s]},ea=function(s,u,m){return u===je?s==="math":u===Kt?s==="math"&&vi[m]:!!vn[s]},ta=function(s,u,m){return u===Kt&&!vi[m]||u===Xt&&!yi[m]?!1:!vn[s]&&(Vr[s]||!yn[s])},ia=function(s){const u=G(s),m=qe(U(s)),x=_(s);let R=ht,I="template";return x&&D(x)===oe.element&&(R=G(x),I=qe(U(x))),kn[u]?u===Kt?Jr(m,R,I):u===Xt?ea(m,R,I):u===je?ta(m,R,I):ft==="application/xhtml+xml":!1},We=function(s){Ct(e.removed,{element:s}),jn(s);try{_(s).removeChild(s)}catch{if(g(s),!_(s))throw Ie("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place")}},Sn=function(s,u,m){try{v(s,u)}catch{try{s.removeAttribute(m)}catch{}}},na=function(s){jt(s);const u=k(s);u&&ye(Fn(u),m=>{try{b(s,m)}catch{}}),D(s)===oe.element&&Si(s,!1)},mt=function(s,u,m){if(!m)try{m=u.getAttributeNode(s)}catch{m=null}if(Ct(e.removed,{attribute:m||null,from:u}),m)Sn(u,m,s);else try{u.removeAttribute(s)}catch{}if(s==="is")if(pt||Vt)try{We(u)}catch{}else try{u.setAttribute(s,"")}catch{}},Si=function(s,u){const m=j(s);if(m)for(let x=m.length-1;x>=0;--x){const R=m[x],I=R&&R.name;typeof I=="string"&&!(u&&ae[de(I)])&&Sn(s,R,I)}},Ti=function(s,u){let m=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1;const x=[s];for(;x.length>0;){const R=x.pop();if(u(R)===!1)continue;if(m&&D(R)===oe.element){const P=y(R);gt(P)&&x.push(P)}const I=k(R);if(I)for(let P=I.length-1;P>=0;--P)x.push(I[P])}},jt=function(s){Ti(s,u=>{D(u)===oe.element&&Si(u,!0)})},Ai=function(s){const u=[];return Ti(s,m=>{u.push(m)},!0),u},ra=function(s){let u=null;return h&&ye(s,m=>{D(m)===oe.element&&de(U(m))==="selectedcontent"&&(u=u||new h(()=>{}),u.observe(m,{childList:!0}))}),u},aa=function(s){ye(s.takeRecords(),u=>{ye(u.addedNodes,jt),ye(u.removedNodes,jt)}),s.disconnect()},sa=function(s,u){const m=Oi();ye(Ai(s),x=>{D(x)===oe.element&&Ii(m,x)}),ye(u,x=>{D(x)===oe.element&&!Lt(m,x)&&Si(x,!0)})},Tn=function(s,u){let m=!1;return ye(e.removed,x=>{x.element&&(m=m||x.element===s,jt(x.element))}),sa(s,u),m},ji=function(s,u){na(s),Tn(s,u)},An=8,oa=function(s,u){const m=Pe;let x=null;const R=()=>(x||(x=Oi(),ye(u,I=>{Ii(x,I)})),x);for(let I=0;;I++){const P=Ai(s),se=[s];let $e=!1;if(ye(P,Le=>{D(Le)===oe.documentFragment?Ct(se,Le):!$e&&!Lt(m,Le)&&($e=Lt(R(),Le))}),!$e)return;if(I>=An)throw Ie("the tree kept changing during in-place sanitization; refusing to return it");ye(se,(Le,Oe)=>{la(Le,Oe>0,s,R())})}},la=function(s,u,m,x){const R=ei(s);let I;for(;I=R.nextNode();)!Lt(x,I)||Lt(Pe,I)||(u&&Ce(ue.uponSanitizeShadowNode,I,null),Ni(I,m))},ca=function(s){if(!Pe)return;Ii(Pe,s);const u=qn(Je,s);if(u!==void 0){if(u>=An)throw Ie("the tree kept changing during in-place sanitization; refusing to return it");Hn(Je,s,u+1)}},jn=function(s){Pe&&(za(Pe,s),qn(Je,s)===void 0&&Hn(Je,s,0))},En=function(s,u){return Ke?s==="patchsrc"?!0:s==="for"&&u!=="label"&&u!=="output":!1},ua=function(s){Ke&&Ti(s,u=>{const m=D(u);if(m===oe.processingInstruction||m===oe.comment&&fe(ss,u.data)){try{g(u)}catch{}return!1}if(m===oe.element){const x=u,R=de(U(u));try{x.hasAttribute&&x.hasAttribute("patchsrc")&&x.removeAttribute("patchsrc"),x.hasAttribute&&x.hasAttribute("for")&&En("for",R)&&x.removeAttribute("for")}catch{}}return!0})},Rn=function(s){let u=null,m=null;if(xi)s="<remove></remove>"+s;else{const I=$a(s,us);m=I&&I[0]}ft==="application/xhtml+xml"&&ht===je&&(s='<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>'+s+"</body></html>");const x=F?Q(s):s;if(ht===je)try{u=new f().parseFromString(x,ft)}catch{}if(!u||!u.documentElement){u=Y.createDocument(ht,"template",null);try{u.documentElement.innerHTML=wi?Z:x}catch{}}const R=u.body||u.documentElement;return s&&m&&R.insertBefore(i.createTextNode(m),R.childNodes[0]||null),ht===je?He.call(u,Qe?"html":"body")[0]:Qe?u.documentElement:R},ei=function(s){let u=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1;const m=W?W(s):s.ownerDocument;return ce.call(m||s,s,(u?0:p.SHOW_ELEMENT)|p.SHOW_COMMENT|p.SHOW_TEXT|p.SHOW_PROCESSING_INSTRUCTION|p.SHOW_CDATA_SECTION,null)},ti=function(s){return s=Ot(s,mi," "),s=Ot(s,gi," "),s=Ot(s,Ut," "),s},Ei=function(s){var u;Ri(s);const m=(u=s.querySelectorAll)===null||u===void 0?void 0:u.call(s,"template");m&&ye(m,x=>{gt(x.content)&&Ei(x.content)})},pa="table,tbody,thead,tfoot,tr,colgroup",da=X({},["caption","colgroup","col","thead","tbody","tfoot","tr","td","th","style","script","template"]),ha=function(s){var u;if(ft==="application/xhtml+xml")return;const m=(u=s.querySelectorAll)===null||u===void 0?void 0:u.call(s,pa);!m||m.length===0||ye(m,x=>{ye(Fn(k(x)),R=>{const I=D(R);if(!(I===oe.text?fe(Ja,R.data):I===oe.element&&!da[qe(U(R))]))return;let P=x;for(;P&&qe(U(P))!=="table";)P=P===s?null:_(P);const se=P&&P!==s?_(P):null;if(se)try{se.insertBefore(R,P)}catch{}})})},Ri=function(s){ha(s),s.normalize();const u=ei(s,!0);let m=null,x=u.nextNode();for(;x;){let R=x.data;if(fe(Qn,R)&&(R=Ot(R,Qn,""),x.data=R),fe(Kn,R)&&(R=ti(R),x.data=R),R&&D(x)===oe.text){if(m){const I=m.data,P=I[I.length-1]+R[0];fe(Kn,P)&&(m.data=ti(I+R[0]))}m=x}x=u.nextNode()}},ii=function(s){const u=B?B(s):null;return typeof u!="string"||de(u)!=="form"?!1:typeof s.nodeName!="string"||typeof s.textContent!="string"||typeof s.removeChild!="function"||s.attributes!==j(s)||typeof s.removeAttribute!="function"||typeof s.removeAttributeNode!="function"||typeof s.getAttributeNode!="function"||typeof s.setAttribute!="function"||typeof s.namespaceURI!="string"||typeof s.insertBefore!="function"||typeof s.hasChildNodes!="function"||s.nodeType!==L(s)||s.childNodes!==k(s)},Nn=function(s){if(!L||typeof s!="object"||s===null)return null;try{const u=L(s);return typeof u=="number"?u:null}catch{return null}},gt=function(s){return Nn(s)===oe.documentFragment},Et=function(s){return Nn(s)!==null};function Ce(T,s,u){T.length!==0&&ye(T,m=>{m.call(e,s,u,At)})}const fa=function(s,u){const m=!!hs[u],x=!!ps[u];return!m&&!x&&!ds[u]||G(s)!==je?!1:m?s.hasChildNodes():Et(s.firstElementChild)?!0:x&&typeof s.textContent=="string"&&fe(Ui,s.textContent)},ma=function(s,u,m,x){return!!(Ke&&m===oe.element&&!(u==="body"&&_(s)===x)&&s.hasChildNodes()&&!Et(s.firstElementChild)&&fe(Ui,s.textContent)&&fe(Ui,s.innerHTML)||Ke&&m===oe.element&&fa(s,u)||m===oe.processingInstruction||Ke&&m===oe.comment&&fe(os,s.data))},ni=function(s,u){if(s instanceof RegExp)return fe(s,u);if(s instanceof Function){for(var m=arguments.length,x=new Array(m>2?m-2:0),R=2;R<m;R++)x[R-2]=arguments[R];return!!s(u,...x)}return!1},ga=function(s,u,m){if(!Ve[u]&&On(u)&&ni(Te.tagNameCheck,u))return!1;if(_i&&!et[u]&&!et[qe(u)]){const x=_(s),R=k(s);if(R&&x&&s!==m){const I=R.length;for(let P=I-1;P>=0;--P)x.insertBefore(R[P],S(s))}}return We(s),!0},Cn=function(s,u,m,x){return s.length===0?u:u===m||u===x?zt(u):u},Rt=function(s,u){return s===u||_(s)!==null?!1:(ki&&jt(s),jn(s),!0)},xa=function(s,u){if(ca(s),Ce(ue.beforeSanitizeElements,s,null),Rt(s,u))return!0;if(ii(s))return We(s),!0;const m=de(U(s)),x=D(s);if(ne=Cn(ue.uponSanitizeElement,ne,St,Zt),Ce(ue.uponSanitizeElement,s,{tagName:m,allowedTags:ne}),Rt(s,u))return!0;if(ma(s,m,x,u))return We(s),!0;if((Ve[m]||!(ie.tagCheck instanceof Function&&ie.tagCheck(m))&&!ne[m])&&ga(s,m,u))return!0;if(x===oe.element&&!ia(s)||(m==="noscript"||m==="noembed"||m==="noframes")&&fe(ls,s.innerHTML))return We(s),!0;if(Se&&x===oe.text){const R=s.textContent,I=ti(R);R!==I&&(Ct(e.removed,{element:s.cloneNode()}),s.textContent=I)}return Ce(ue.afterSanitizeElements,s,null),Rt(s,u)},Ln=function(s,u,m){if(N[u]||En(u,s)||dn&&(u==="id"||u==="name")&&(m in i||m in Qr))return!1;const x=ae[u]||ie.attributeCheck instanceof Function&&ie.attributeCheck(u,s);if(Xe&&fe(Ft,u)||ct&&fe(qt,u))return!0;if(!x)return On(s)&&ni(Te.tagNameCheck,s)&&ni(Te.attributeNameCheck,u,s)||u==="is"&&Te.allowCustomizedBuiltInElements&&ni(Te.tagNameCheck,m);if(bn[u])return!0;const R=Ot(m,Ht,"");return fe(Wt,R)||(u==="src"||u==="xlink:href"||u==="href")&&s!=="script"&&Mi(m,"data:")===0&&gn[s]||Tt&&!fe(vt,R)?!0:!m},ba=X({},["annotation-xml","color-profile","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","missing-glyph"]),On=function(s){return!ba[qe(s)]&&fe(Me,s)},_a=function(s,u,m,x){if(F&&typeof d=="object"&&typeof d.getAttributeType=="function"&&!m)switch(d.getAttributeType(s,u)){case"TrustedHTML":return Q(x);case"TrustedScriptURL":return we(x)}return x},ka=function(s,u,m,x){try{return m?s.setAttributeNS(m,u,x):s.setAttribute(u,x),ii(s)?(We(s),!1):!0}catch{return mt(u,s),!1}},In=function(s,u){return Ke&&fe(cs,u)?!0:qe(s)==="attributename"&&Mi(u,"href")!==-1},wa=function(s,u){if(Ce(ue.beforeSanitizeAttributes,s,null),Rt(s,u))return;const m=O(s);if(!m||ii(s))return;ae=Cn(ue.uponSanitizeAttribute,ae,ze,Yt);const x={attrName:"",attrValue:"",keepAttr:!0,allowedAttributes:ae,forceKeepAttr:void 0};let R=m.length;const I=de(U(s));for(;R--;){const P=m[R];if(!P)continue;const se=P.name,$e=P.namespaceURI,Le=P.value,Oe=de(se),tt=Le;let ge=se==="value"?tt:Ba(tt),_e=!1;if(x.attrName=Oe,x.attrValue=ge,x.keepAttr=!0,x.forceKeepAttr=void 0,Ce(ue.uponSanitizeAttribute,s,x),ge=x.attrValue,hn&&(Oe==="id"||Oe==="name")&&Mi(ge,fn)!==0&&(mt(se,s,P),ge=fn+ge,_e=!0),In(se,ge)){mt(se,s,P);continue}if(!x.forceKeepAttr){if(!x.keepAttr){mt(se,s,P);continue}if(!ut&&fe(er,ge)){mt(se,s,P);continue}if(Se&&(ge=ti(ge)),!Ln(I,Oe,ge)){mt(se,s,P);continue}ge=_a(I,Oe,$e,ge),ge!==tt&&ka(s,se,$e,ge)&&_e&&Un(e.removed)}}Ce(ue.afterSanitizeAttributes,s,null),Rt(s,u)},Ni=function(s,u){xa(s,u),wa(s,u),gt(s.content)&&Ci(s.content)},Ci=function(s){let u=null;const m=ei(s);for(Ce(ue.beforeSanitizeShadowDOM,s,null);u=m.nextNode();)if(Ce(ue.uponSanitizeShadowNode,u,null),Ni(u,s),D(u)===oe.element){const x=y(u);gt(x)&&(Li(x),Ci(x))}Se&&Ri(s),Ce(ue.afterSanitizeShadowDOM,s,null)},Li=function(s){const u=[{node:s,shadow:null}];for(;u.length>0;){const m=u.pop();if(m.shadow){Ci(m.shadow);continue}const x=m.node,R=D(x)===oe.element,I=k(x);if(I)for(let P=I.length-1;P>=0;--P)u.push({node:I[P],shadow:null});if(R){const P=B?B(x):null;if(typeof P=="string"&&de(P)==="template"){const se=x.content;gt(se)&&u.push({node:se,shadow:null})}}if(R){const P=y(x);gt(P)&&u.push({node:null,shadow:P},{node:P,shadow:null})}}},ya=function(s){let u=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},m=null,x=null,R=null,I=null;if(wi=!s,wi&&(s="<!-->"),typeof s!="string"&&!Et(s)&&(s=Wa(s),typeof s!="string"))throw Ie("dirty is not a string, aborting");if(!e.isSupported)return s;Gt?(ne=Zt,ae=Yt):Jt(u),Qt=At,e.removed=[];const P=ki&&typeof s!="string"&&Et(s);let se=[];const $e=Pe,Le=Je;if(P){ua(s),se=Ai(s);const _e=U(s);if(typeof _e=="string"){const Nt=de(_e);if(!ne[Nt]||Ve[Nt])throw ji(s,se),Ie("root node is forbidden and cannot be sanitized in-place")}if(ii(s))throw ji(s,se),Ie("root node is clobbered and cannot be sanitized in-place");Pe=Oi(),Je=Pa()}else if(Et(s)){m=Rn("<!---->");const _e=m.ownerDocument;x=_e.importNode(s,!0);const Nt=x.nodeType===oe.element&&G(x)===je;Nt&&_e.body&&x.nodeName==="BODY"?(_e.documentElement.replaceChild(x,_e.body),m=x):Nt&&x.nodeName==="HTML"?(_e.replaceChild(x,_e.documentElement),m=x):m.appendChild(x),Li(m)}else{if(!pt&&!Se&&!Qe&&s.indexOf("<")===-1)return be(s);if(m=Rn(s),!m)return pt?null:bi?Z:""}m&&xi&&We(m.firstChild);const Oe=P?s:m;let tt=null;try{P&&(tt=ra(se),Li(s));const _e=ei(Oe);for(;R=_e.nextNode();)Ni(R,Oe);P&&oa(s,se)}catch(_e){throw P&&ji(s,se),_e}finally{tt&&aa(tt),Pe=$e,Je=Le}if(P){if(Tn(s,se))throw Ie("a node selected for removal could not be safely returned; refusing to sanitize in place");return Se&&Ei(s),s}if(pt){if(Se&&Ei(m),Vt)for(I=he.call(m.ownerDocument);m.firstChild;)I.appendChild(m.firstChild);else I=m;return(ae.shadowroot||ae.shadowrootmode)&&(I=fi.call(n,I,!0)),I}Se&&Ri(m);let ge=Qe?m.outerHTML:m.innerHTML;return Qe&&ne["!doctype"]&&m.ownerDocument&&m.ownerDocument.doctype&&m.ownerDocument.doctype.name&&fe(rs,m.ownerDocument.doctype.name)&&(ge="<!DOCTYPE "+m.ownerDocument.doctype.name+`>
`+ge),be(ge)};return e.sanitize=function(T){let s=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};const u=Qt,m=ne,x=ae,R=e.removed;Qt=null;try{return ya(T,s)}finally{Qt=u,u&&(Gt||Jt(u),ne=m,ae=x,e.removed=R)}},e.setConfig=function(){let T=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};Jt(T),Gt=!0,Zt=ne,Yt=ae},e.clearConfig=function(){At=null,Gt=!1,Zt=null,Yt=null,F=C,Z=""},e.isValidAttribute=function(T,s,u){At||Jt({});const m=de(T),x=de(s);return typeof u=="string"&&(In(s,u)||!ut&&fe(er,u))?!1:Ln(m,x,u)},e.addHook=function(T,s){typeof s=="function"&&ke(ue,T)&&Ct(ue[T],s)},e.removeHook=function(T,s){if(ke(ue,T)){if(s!==void 0){const u=Da(ue[T],s);return u===-1?void 0:Ma(ue[T],u,1)[0]}return Un(ue[T])}},e.removeHooks=function(T){ke(ue,T)&&(ue[T]=[])},e.removeAllHooks=function(){ue=tr()},e}var Tr=Sr();function en(){return{async:!1,breaks:!1,extensions:null,gfm:!0,hooks:null,pedantic:!1,renderer:null,silent:!1,tokenizer:null,walkTokens:null}}var lt=en();function Ar(t){lt=t}var rt={exec:()=>null};function it(t){let e=[];return i=>{let n=Math.max(0,Math.min(3,i-1)),r=e[n];return r||(r=t(n),e[n]=r),r}}function M(t,e=""){let i=typeof t=="string"?t:t.source,n={replace:(r,o)=>{let l=typeof o=="string"?o:o.source;return l=l.replace(J.caret,"$1"),i=i.replace(r,l),n},getRegex:()=>new RegExp(i,e)};return n}var Zi=((t="")=>{try{return!!new RegExp("(?<=1)(?<!1)"+t)}catch{return!1}})(),jr="^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)",J={codeRemoveIndent:/^(?: {0,3}\t| {1,4})/gm,listInterruptsParagraph:/^ {0,3}(?:[*+-]|0{0,8}1[.)])[ \t]+[^ \t\n]/,outputLinkReplace:/\\([\[\]])/g,indentCodeCompensation:/^( {1,3})(?:`{3}|~{3})/,beginningSpace:/^[ \t]{1,3}/,endingHash:/#$/,startingSpaceChar:/^ /,endingSpaceChar:/ $/,endingSpaceTabChar:/[ \t]$/,nonSpaceChar:/[^ ]/,newLineCharGlobal:/\n/g,tabCharGlobal:/\t/g,leadingSpaceTab:/^[ \t]+/,multipleSpaceGlobal:/\s+/g,multipleSpaceTabGlobal:/[ \t\r\n]+/g,blankLine:/^[ \t]*$/,doubleBlankLine:/\n[ \t]*\n[ \t]*$/,textIndentedContinuation:/^(?:\n(?: {4}| {0,3}\t)[ \t]*[^ \t\n][^\n]*)+/,blockquoteStart:/^ {0,3}>/,blockquoteSetextReplace:/\n {0,3}((?:=+|-+)[ \t]*)(?=\n|$)/g,blockquoteSetextReplace2:/^ {0,3}>[ \t]?/gm,blockquoteMarkerWhitespace:/^( {0,3}>)(\t[ \t]*)/gm,blockquoteFenceOpen:/^ {0,3}(`{3,}(?=[^`]*$)|~{3,})/,blockquoteFenceClose:/^ {0,3}(`{3,}|~{3,})[ \t]*$/,blockquoteListItemStart:/^ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|$)/,nestedBlockMarker:/^ {0,3}(?:(?:[*+-]|\d{1,9}[.)])(?: |$)|> ?)/,listSetextUnderline:/^ {0,3}(?:=+|-+)[ \t]*$/,listReplaceNesting:/^ {1,4}(?=( {4})*[^ ])/g,listIsTask:/^\[[ xX]\][ \t]+\S/,listReplaceTask:/^\[[ xX]\][ \t]+/,listTaskCheckbox:/\[[ xX]\]/,anyLine:/\n.*\n/,hrefBrackets:/^<(.*)>$/,tableHeader:new RegExp(jr+"(?:\\n|$)"),tableDelimiter:/[:|]/,tableContent:/[^ \t\r\n]/,tableAlignChars:/^\||\| *$/g,tableRowBlankLine:/\n[ \t]*$/,tableAlignRight:/^ *-+: *$/,tableAlignCenter:/^ *:-+: *$/,tableAlignLeft:/^ *:-+ *$/,startATag:/^<a /i,endATag:/^<\/a>/i,startPreScriptTag:/^<(pre|code|kbd|script)(\s|>)/i,endPreScriptTag:/^<\/(pre|code|kbd|script)(\s|>)/i,startAngleBracket:/^</,endAngleBracket:/>$/,pedanticHrefTitle:/^([^'"]*[^\s])\s+(['"])(.*)\2/,unicodeAlphaNumeric:/[\p{L}\p{N}]/u,numericCharacterReference:/&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));/,numericCharacterReferenceOrAmpersand:/&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,escapeTest:/[&<>"']/,escapeReplace:/[&<>"']/g,escapeTestNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,escapeReplaceNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,caret:/(^|[^\[])\^/g,percentDecode:/%25/g,findPipe:/\|/g,splitPipe:/ \|/,slashPipe:/\\\|/g,carriageReturn:/\r\n|\r/g,spaceLine:/^ +$/gm,notSpaceStart:/^\S*/,endingNewline:/\n$/,listItemRegex:t=>new RegExp(`^( {0,3}${t})((?:[	 ][^\\n]*)?(?:\\n|$))`),nextBulletRegex:it(t=>new RegExp(`^ {0,${t}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`)),hrRegex:it(t=>new RegExp(`^ {0,${t}}((?:-[ 	]*){3,}|(?:_[ 	]*){3,}|(?:\\*[ 	]*){3,})(?:\\n+|$)`)),fencesBeginRegex:it(t=>new RegExp(`^ {0,${t}}(?:\`{3,}(?=[^\`\\n]*(?:\\n|$))|~~~)`)),headingBeginRegex:it(t=>new RegExp(`^ {0,${t}}#{1,6}(?:[ \\t\\n]|$)`)),pedanticHeadingBeginRegex:it(t=>new RegExp(`^ {0,${t}}#`)),htmlBeginRegex:it(t=>new RegExp(`^ {0,${t}}(?:</?(?:${nn})(?:[ \\t]+|\\n|$|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)`,"i")),blockquoteBeginRegex:it(t=>new RegExp(`^ {0,${t}}>`)),nestedContainerMarkers:/^(?: {0,3}(?:(?:[*+-]|\d{1,9}[.)])[ \t]+|>[ \t]?))+/,listTextInterrupt:/^(?:[><]|#{1,6}(?:[ \t]|$)|```|~~~|(?:[*+-]|\d{1,9}[.)])(?:[ \t]|$)|(?:=+|-+)[ \t]*$|(?:[-*_][ \t]*){3,}$)|\|/},gs=/^(?:[ \t]*(?:\n|$))+/,xs=/^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/,bs=/^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}(?:(?=`)\1`*|(?=~)\1~*)[ \t]*(?=\n|$)|$)/,Pt=/^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,_s=/^ {0,3}(#{1,6})(?=[ \t\n]|$)(.*)(?:\n+|$)/,$t=/ {0,3}#{1,6}(?:[ \t\n]|$)/,tn=/ {0,3}(?:[*+-]|\d{1,9}[.)])/,nn="address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul",Bt=M(" {0,3}(?:</?(?:tag)(?:[ \\t]+|\\n|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)").replace("tag",nn).getRegex(),Er=/^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?![ \t]*\n|bull |fences|blockquote|heading|hr|html|table))+?)\n {0,3}(=+|-+)[ \t]*(?:\n+|$)/,Rr=t=>M(Er).replace(/bull/g,tn).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}(?=[^`\n]*(?:\n|$))|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,t).replace(/hr/g,/ {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/\|table/g,"").replace(/html/g,Bt).getRegex(),ir=Rr($t),nr=M(Er).replace(/bull/g,tn).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}(?=[^`\n]*(?:\n|$))|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,$t).replace(/hr/g,/ {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/table/g,/ {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).replace(/html/g,Bt).getRegex(),rn=/^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table|[ \t]+\n)[^\n]+)*)/,ks=/^[^\n]+/,an=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\\n]|\n(?![ \t]*\n))+/,ws=M(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<(?:\\.|[^\n<>\\])*>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label",an).replace("title",/(?:"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\\n]|\n(?!\n))*'|\((?:\\[\s\S]|[^()\\])*\))/).getRegex(),ys=M(/^(bull)([ \t][^\n]*?)?(?:\n|$)/).replace(/bull/g,tn).getRegex(),sn=/<!--(?:-?>|[\s\S]*?(?:-->|$))/,vs=M("^ {0,3}(?:<(script|pre|style|textarea)(?:[\\s>]|$)[\\s\\S]*?(?:</\\1>[^\\n]*\\n*|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>[^\\n]*\\n*|$)|<![A-Z][\\s\\S]*?(?:>[^\\n]*\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>[^\\n]*\\n*|$)|</?(tag)(?:[ \\t]+|\\n|/?>|$)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!(?:script|pre|style|textarea)(?![a-z0-9-]))([a-z][a-z0-9-]*)(?:attribute)*?[ \\t]*/?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</[a-z][a-z0-9-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))","i").replace("comment",sn).replace("tag",nn).replace("attribute",/[ \t]+[a-zA-Z:_][\w.:-]*(?:[ \t]*=[ \t]*"[^"\n]*"|[ \t]*=[ \t]*'[^'\n]*'|[ \t]*=[ \t]*[^\s"'=<>`]+)?/).getRegex(),on=(t,e=$t)=>M(rn).replace("hr",Pt).replace("heading",e).replace("|lheading","").replace("|table","").replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list",t).replace("html",Bt).getRegex(),Ss=on(J.listInterruptsParagraph),Nr=/ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|\n|$)/,Ts=on(Nr),rr=/ {0,3}> ?(?:(?!blank)(paragraph)|[^\n]*)(?:\n|$)/,Cr=t=>M(/^(first)(?:next)*/).replace("first",M(rr).replace("blank",/[ \t]*(?:\n|$)| {4}/).getRegex()).replace("next",M(rr).replace("blank",/[ \t]*(?:\n|$)/).getRegex()).replace(/paragraph/g,t).getRegex(),As=Cr(Ts),ln={blockquote:As,code:xs,def:ws,fences:bs,heading:_s,hr:Pt,html:vs,lheading:ir,lheadingAfterDef:M(ir).replace("(?: {4}| {0,3}\\t)|","").getRegex(),list:ys,newline:gs,paragraph:Ss,table:rt,text:ks},js=M(jr+"(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr",Pt).replace("heading",$t).replace("blockquote"," {0,3}>").replace("code","(?: {4}| {0,3}	)[^\\n]").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list"," {0,3}(?:[*+-]|0{0,8}1[.)])[ \\t]").replace("html",Bt).getRegex(),Es={...ln,lheading:nr,lheadingAfterDef:M(nr).replace("(?: {4}| {0,3}\\t)|","").getRegex(),table:js,paragraph:M(rn).replace("hr",Pt).replace("heading",$t).replace("|lheading","").replace("table",J.tableHeader).replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list",J.listInterruptsParagraph).replace("html",Bt).getRegex()},Lr=/ {0,3}#{1,6}(?:\s|$)/,Rs=Rr(Lr),Ns={...ln,blockquote:Cr(on(Nr,Lr)),html:M(`^ *(?:comment(?: *\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1>(?: *\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?>(?: *\\n{2,}|\\s*$))`).replace("comment",sn).replace(/tag/g,"(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),def:/^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,heading:/^(#{1,6})(.*)(?:\n+|$)/,fences:rt,lheading:/^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,paragraph:M(rn).replace("hr",Pt).replace("heading",` *#{1,6} *[^
]`).replace("|table","").replace("blockquote"," {0,3}>").replace("|fences","").replace("|list","").replace("|html","").replace("|tag","").replace("lheading",Rs).getRegex()},Cs=/^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,Ls=/^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,Or=/^( {2,}|\\)\n(?!\s*$)[ \t]*/,Os=/^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,De=/[\p{P}\p{S}]/u,wt=/[\s\p{P}\p{S}]/u,yt=/[^\s\p{P}\p{S}]/u,Is=M(/^((?![*_])punctSpace)/,"u").replace(/punctSpace/g,wt).getRegex(),Ds=/[\p{Pi}\p{Ps}"']/u,Ir=/(?!~)[\p{P}\p{S}]/u,Ms=/(?!~)[\s\p{P}\p{S}]/u,zs=/(?:[^\s\p{P}\p{S}]|~)/u,Ps=M(/link|precode-code|html/,"g").replace("link",/\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace("precode-",Zi?"(?<!`)()":"(^^|[^`])").replace("code",/(?<b>`+)[^`]+\k<b>(?!`)/).replace("html",/<(?! )[^<>]*?>/).getRegex(),Dr=/^(?:\*+(?:((?!\*)punct)|([^\s*]))?)|^_+(?:((?!_)punct)|([^\s_]))?/,$s=M(Dr,"u").replace(/punct/g,De).getRegex(),Bs=M(Dr,"u").replace(/punct/g,Ir).getRegex(),Us=/^(?:\*+(?:((?!\*)(?!openQuote)punct)|([^\s*]))?)|^_+(?:((?!_)(?!openQuote)punct)|([^\s_]))?/,Fs=M(Us,"u").replace(/openQuote/g,Ds).replace(/punct/g,De).getRegex(),Mr="^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)",qs=M(Mr,"gu").replace(/notPunctSpace/g,yt).replace(/punctSpace/g,wt).replace(/punct/g,De).getRegex(),Hs=M(Mr,"gu").replace(/\(\?=\[\\s\]\|\$\)/g,"(?=~*(?:[\\s]|$))").replace(/\(\?=punctSpace\|\$\)/g,"(?=~*(?:punctSpace|$))").replace(/\(\?=notPunctSpace\)/g,`(?=~*${yt.source})`).replace(/\(\?=punct\)/g,"(?=~*punct)").replace(/notPunctSpace/g,zs).replace(/punctSpace/g,Ms).replace(/punct/g,Ir).getRegex(),Ws="^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)[\\s](\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|(?:(?!\\*)punct|notPunctSpace)(\\*+)(?!\\*)(?=notPunctSpace)",Gs=M(Ws,"gu").replace(/notPunctSpace/g,yt).replace(/punctSpace/g,wt).replace(/punct/g,De).getRegex(),Zs=M("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)","gu").replace(/notPunctSpace/g,yt).replace(/punctSpace/g,wt).replace(/punct/g,De).getRegex(),Ys="^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)[\\s](_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)|(?:(?!_)punct|notPunctSpace)(_+)(?!_)(?=notPunctSpace)",Vs=M(Ys,"gu").replace(/notPunctSpace/g,yt).replace(/punctSpace/g,wt).replace(/punct/g,De).getRegex(),Xs=M(/^~~?(?:((?!~)punct)|[^\s~])/,"u").replace(/punct/g,De).getRegex(),Ks="^[^~]+(?=[^~])|(?!~)punct(~~?)(?=[\\s]|$)|notPunctSpace(~~?)(?!~)(?=punctSpace|$)|(?!~)punctSpace(~~?)(?=notPunctSpace)|[\\s](~~?)(?!~)(?=punct)|(?!~)punct(~~?)(?!~)(?=punct)|notPunctSpace(~~?)(?=notPunctSpace)",Qs=M(Ks,"gu").replace(/notPunctSpace/g,yt).replace(/punctSpace/g,wt).replace(/punct/g,De).getRegex(),Js=M(/\\(punct)/,"gu").replace(/punct/g,De).getRegex(),eo=M(/(`+)(?:[^`]|[^`][\s\S]*?[^`])\1(?!`)|`+|\\(punct)/,"gu").replace(/punct/g,De).getRegex(),to=M(/^<(scheme:[^ \x00-\x1f<>]*|email)>/).replace("scheme",/[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email",/[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),io=M(sn).replace("(?:-->|$)","-->").getRegex(),no=M("^comment|^</[a-zA-Z][a-zA-Z0-9-]*\\s*>|^<[a-zA-Z][a-zA-Z0-9-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment",io).replace("attribute",/\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),zr=/\[(?:\\[\s\S]|[^\[\]\\])*\]/,ui=M(/(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\])|[^\[\]\\`])*?/).replace("brackets",zr).getRegex(),hi=/\\[^ \t\n\x00-\x1f]|\\(?=[ \t\n])|[^ \t\n\x00-\x1f\\()]/,ro=M(/\((?:char)*\)/).replace("char",hi).getRegex(),ao=M(/\((?:char|p1)*\)/).replace("char",hi).replace("p1",ro).getRegex(),so=M(/\((?:char|p2)*\)/).replace("char",hi).replace("p2",ao).getRegex(),oo=M(/(?!<)(?:char|p3)+/).replace("char",hi).replace("p3",so).getRegex(),lo=M(/^!?\[(label)\]\([ \t\n]*(href)(?:(?:[ \t]+(?:\n[ \t]*)?|\n[ \t]*)(title))?[ \t\n]*\)/).replace("label",ui).replace("href",M(/<(?:\\.|[^\n<>\\])*>|bareHref|(?=\))/).replace("bareHref",oo).getRegex()).replace("title",/"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|\((?:\\[\s\S]|[^()\\])*\)/).getRegex(),co=M(/^!?\[(label)\]\[(ref)\]/).replace("label",ui).replace("ref",an).getRegex(),uo=M(/^!?\[(ref)\](?:\[\])?/).replace("ref",an).getRegex(),ar=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\]){1,999}/,po=M(/(?:[^\[\]\\`]*(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\]))){0,999}?[^\[\]\\`]*?/).replace("brackets",zr).getRegex(),ho=M("reflink|nolink(?!\\()","g").replace("reflink",M(/^!?\[(label)\]\[(ref)\]/).replace("label",po).replace("ref",ar).getRegex()).replace("nolink",M(/^!?\[(ref)\](?:\[\])?/).replace("ref",ar).getRegex()).getRegex(),sr=/[hH][tT][tT][pP][sS]?|[fF][tT][pP]/,fo=/[A-Za-z0-9._+-]+@[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/,mo=M(/(?:mailto:email|xmpp:email(?:\/[A-Za-z0-9@.]+)?)/).replace(/email/g,fo).getRegex(),cn={_backpedal:rt,anyPunctuation:Js,anyPunctuationOutsideCode:eo,autolink:to,blockSkip:Ps,br:Or,code:Ls,del:rt,delLDelim:rt,delRDelim:rt,emStrongLDelim:$s,emStrongRDelimAst:qs,emStrongRDelimUnd:Zs,escape:Cs,link:lo,nolink:uo,punctuation:Is,reflink:co,reflinkSearch:ho,tag:no,text:Os,url:rt},go={...cn,emStrongLDelim:Fs,emStrongRDelimAst:Gs,emStrongRDelimUnd:Vs,link:M(/^!?\[(label)\]\((.*?)\)/).replace("label",ui).getRegex(),reflink:M(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label",ui).getRegex()},Yi={...cn,emStrongRDelimAst:Hs,emStrongLDelim:Bs,delLDelim:Xs,delRDelim:Qs,url:M(/^emailProtocol|^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace("emailProtocol",mo).replace("protocol",sr).replace("email",/[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/).getRegex(),_backpedal:/(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,del:/^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/,text:M(/^(?:[A-Za-z0-9.+-]+(?=@)|[^a-zA-Z0-9](?=emailProtocol)|(`+|~+|[^`~])(?:(?=[`~])|(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocolStart(?:protocol):\/\/|wwwStart|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9](?=emailProtocol)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@))))/).replace("protocolStart",Zi?"(?<![a-zA-Z])":"").replace("protocol",sr).replace(/emailProtocol/g,/(?:mailto|xmpp):/).replace("wwwStart",Zi?"(?<![^\\s*_~(])www\\.":"www\\.").getRegex()},xo={...Yi,br:M(Or).replace("{2,}","*").getRegex(),text:M(Yi.text).replace("\\b_","\\b_| {2,}\\n").replace(/\{2,\}/g,"*").getRegex()},ai={normal:ln,gfm:Es,pedantic:Ns},Dt={normal:cn,gfm:Yi,breaks:xo,pedantic:go},bo={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},or=t=>bo[t];function ve(t,e){if(e){if(J.escapeTest.test(t))return t.replace(J.escapeReplace,or)}else if(J.escapeTestNoEncode.test(t))return t.replace(J.escapeReplaceNoEncode,or);return t}function _o(t){return J.numericCharacterReference.test(t)?t.replace(J.numericCharacterReferenceOrAmpersand,(e,i,n)=>{if(i===void 0&&n===void 0)return"&amp;";let r=i===void 0?Number.parseInt(n,16):Number.parseInt(i,10);return r===0||r>1114111||r>=55296&&r<=57343?"�":r===38?"&amp;":String.fromCodePoint(r)}):t}function lr(t){try{t=encodeURI(t).replace(J.percentDecode,"%")}catch{return null}return t}function qi(t,e){let i=t.replace(J.findPipe,(o,l,c)=>{let p=!1,f=l;for(;--f>=0&&c[f]==="\\";)p=!p;return p?"|":" |"}),n=i.split(J.splitPipe),r=0;if(J.tableContent.test(n[0])||n.shift(),n.length>0&&!J.tableContent.test(n[n.length-1])&&n.pop(),e)if(n.length>e)n.splice(e);else for(;n.length<e;)n.push("");for(;r<n.length;r++){let o=n[r],l=o.search(J.tableContent);if(l===-1){n[r]="";continue}let c=o.length;for(;!J.tableContent.test(o[c-1]);)c--;n[r]=o.slice(l,c).replace(J.slashPipe,"|")}return n}function Be(t,e,i){let n=t.length;if(n===0)return"";let r=0;for(;r<n&&t.charAt(n-r-1)===e;)r++;return t.slice(0,n-r)}function cr(t){let e=t.split(`
`),i=e.length-1;for(;i>=0&&J.blankLine.test(e[i]);)i--;return e.length-i<=2?t:e.slice(0,i+1).join(`
`)}function pi(t,e=!1){let i=e?J.multipleSpaceGlobal:J.multipleSpaceTabGlobal;return t.trim().replace(i," ").toLowerCase().toUpperCase().toLowerCase()}function ur(t,e){if(t.indexOf(e[0])===-1&&t.indexOf(e[1])===-1)return-1;let i=0;for(let n=0;n<t.length;n++)if(t[n]==="\\")n++;else if(t[n]===e[0])i++;else if(t[n]===e[1]&&(i--,i<0))return n;return i>0?-2:-1}var kt=new WeakMap;function un(t){let e={"*":-1,_:-1},i=-1,n=t.length;for(let r=0;r<n;r++){let o=t[r];if(o!=="*"&&o!=="_"&&o!=="~")continue;let l=r===0?`
`:t[r-1],c=r+1;for(;c<n&&t[c]===o;)c++;l!==" "&&l!=="	"&&l!==`
`&&l!=="\r"&&l!=="\f"&&(o==="~"?i=r:e[o]=r),r=c-1}return{maskedSrc:t,lastPossibleEmStrongCloserIndex:e,lastPossibleDelCloserIndex:i}}function ko(t,e){let i=un(e),n=kt.get(t);n?n.push(i):kt.set(t,[i])}function wo(t){let e=kt.get(t);e&&(e.pop(),e.length===0&&kt.delete(t))}function Pr(t,e,i){var r;let n=(r=kt.get(t))==null?void 0:r.at(-1);return n&&n.maskedSrc===e?n.lastPossibleEmStrongCloserIndex[i]:un(e).lastPossibleEmStrongCloserIndex[i]}function $r(t,e){var n;let i=(n=kt.get(t))==null?void 0:n.at(-1);return i&&i.maskedSrc===e?i.lastPossibleDelCloserIndex:un(e).lastPossibleDelCloserIndex}function Mt(t,e=0){let i=e,n="";for(let r of t)if(r==="	"){let o=4-i%4;n+=" ".repeat(o),i+=o}else n+=r,i++;return n}function yo(t){let e,i=!1;return t.map(n=>{var f,h;if(i)return n;let{depth:r,expanded:o,keptIndent:l,content:c}=vo(n,(e==null?void 0:e.depth)??1/0);if((e==null?void 0:e.depth)!==r&&(e=void 0),e){let d=(f=J.blockquoteFenceClose.exec(c))==null?void 0:f[1];return!d||d[0]!==e.marker[0]||d.length<e.marker.length?l:(e=void 0,o)}if(i=J.blockquoteListItemStart.test(c),i)return n;let p=(h=J.blockquoteFenceOpen.exec(c))==null?void 0:h[1];return p&&(e={marker:p,depth:r}),o}).join(`
`)}function vo(t,e){let i=0,n=0,r=0,o=0,l="";for(;r<e;){let h=i,d=n;for(;t[h]===" "||t[h]==="	";)d+=pr(t[h],d),h++;if(t[h]!==">"||d-o>3)break;l+=" ".repeat(d-n)+">",r++,i=h+1,n=d+1,o=t[i]===" "||t[i]==="	"?n+1:n}if(r===0)return{depth:r,expanded:t,keptIndent:t,content:t};let c="",p="";for(;(t[i]===" "||t[i]==="	")&&n<o+4;){let h=pr(t[i],n);c+=" ".repeat(h),p+=n<o&&h>1?" ".repeat(h):t[i],n+=h,i++}let f=t.slice(i);return{depth:r,expanded:l+c+f,keptIndent:l+p+f,content:" ".repeat(Math.max(0,n-o))+f}}function pr(t,e){return t==="	"?4-e%4:1}function So(t,e){let i="";for(let n=0;n<t.length;n++){if(t[n]==="`"){let r=e.inline.code.exec(t.slice(n));if(r){i+=r[0],n+=r[0].length-1;continue}}if(t[n]==="\\"&&(t[n+1]==="["||t[n+1]==="]")){i+=t[n+1],n++;continue}i+=t[n]}return i}function dr(t,e,i,n,r){let o=e.href,l=e.title||null,c=So(t[1],r),p=t[0].charAt(0)==="!",f=n.state.inLink,h=n.state.linkEmitted,d=n.state.inRawBlock;n.state.inLink=!0,n.state.linkEmitted=!1;let A=n.inlineTokens(c),g=n.state.linkEmitted;if(n.state.linkEmitted=h,n.state.inLink=f,!p){if(g){n.state.inRawBlock=d;return}n.state.linkEmitted=!0}return{type:p?"image":"link",raw:i,href:o,title:l,text:c,tokens:A}}function To(t,e,i,n){let r=t.match(i.other.indentCodeCompensation);if(r===null)return e;let o=r[1].length;return e.split(`
`).map(l=>{let c=l.match(i.other.beginningSpace);if(c===null)return l;let[p]=c,f=p.indexOf("	");if(f!==-1&&f<o){if(n)return" ".repeat(4-o)+l.slice(f+1);if(t[o]==="~")return l}return l.slice(Math.min(p.length,o))}).join(`
`)}function hr(t,e,i){let n=t,r;for(;!e.test(n)&&(r=i.other.nestedBlockMarker.exec(n));)n=n.slice(r[0].length);return n}function fr(t,e,i,n){if(!e.includes("<"))return!1;for(let r=0;r<e.length;r++){if(e[r]==="\\"){r++;continue}if(e[r]==="`"){let c=n.inline.code.exec(e.slice(r));if(c){r+=c[0].length-1;continue}}if(e[r]!=="<")continue;let o=t.slice(i+r),l=n.inline.tag.exec(o)||n.inline.autolink.exec(o);if(l){if(l[0].length>e.length-r)return!0;r+=l[0].length-1}}return!1}var at=class{constructor(t){ee(this,"options");ee(this,"rules");ee(this,"lexer");this.options=t||lt}space(t){let e=this.rules.block.newline.exec(t);if(e&&e[0].length>0)return{type:"space",raw:e[0]}}code(t){var i,n;if(!this.options.pedantic&&((n=(i=this.lexer)==null?void 0:i.state.lastToken)==null?void 0:n.type)==="def")return;let e=this.rules.block.code.exec(t);if(e){let r=this.options.pedantic?e[0]:cr(e[0]),o=r.replace(this.rules.other.codeRemoveIndent,"");return{type:"code",raw:r,codeBlockStyle:"indented",text:o}}}fences(t){let e=this.rules.block.fences.exec(t);if(e){let i=e[0],n=To(i,e[3]||"",this.rules,this.lexer.state.top&&!this.lexer.state.inBlockquote);e[3]!==void 0&&(n===""||n.endsWith(`
`))&&(n+=`
`);let r=e[2];if(r){let o=0,l=r.length;for(;o<l&&(r[o]===" "||r[o]==="	");)o++;for(;l>o&&(r[l-1]===" "||r[l-1]==="	");)l--;r=r.slice(o,l).replace(this.rules.inline.anyPunctuation,"$1")}return{type:"code",raw:i,lang:r,text:n}}}heading(t){let e=this.rules.block.heading.exec(t);if(e){let i=e[2].trim();if(this.rules.other.endingHash.test(i)){let n=Be(i,"#");(this.options.pedantic||!n||this.rules.other.endingSpaceTabChar.test(n))&&(i=n.trim())}return{type:"heading",raw:Be(e[0],`
`),depth:e[1].length,text:i,tokens:this.lexer.inline(i)}}}hr(t){let e=this.rules.block.hr.exec(t);if(e)return{type:"hr",raw:Be(e[0],`
`)}}blockquote(t){let e=this.rules.block.blockquote.exec(t);if(e){let i=Be(e[0],`
`).split(`
`),n="",r="",o=[];for(;i.length>0;){let l=!1,c=[],p;for(p=0;p<i.length;p++)if(this.rules.other.blockquoteStart.test(i[p]))c.push(i[p]),l=!0;else if(!l)c.push(i[p]);else break;i=i.slice(p);let f=c.join(`
`),h=(this.lexer.state.top&&!this.lexer.state.inBlockquote&&f.includes("	")?yo(c):f).replace(this.rules.other.blockquoteMarkerWhitespace,(k,_,y)=>y.startsWith(" ")?_+" "+y.slice(1):_+Mt(y,_.length)).replace(this.rules.other.blockquoteSetextReplace,`
    $1`).replace(this.rules.other.blockquoteSetextReplace2,"");n=n?`${n}
${f}`:f,r=r?`${r}
${h}`:h;let d=this.lexer.state.top,A=this.lexer.state.inBlockquote,g=this.lexer.state.lastToken;if(this.lexer.state.top=!0,this.lexer.state.inBlockquote=!0,this.lexer.blockTokens(h,o,!0),this.lexer.state.top=d,this.lexer.state.inBlockquote=A,i.length===0)break;let b=o.length-1;for(;!this.options.pedantic&&b>=0&&o[b].type==="space";)b--;let v=o[b],S=o.slice(b+1).map(k=>k.raw).join("");if((v==null?void 0:v.type)==="code"||(v==null?void 0:v.type)==="heading"||(v==null?void 0:v.type)==="hr"||(v==null?void 0:v.type)==="html"||(v==null?void 0:v.type)==="table")break;if((v==null?void 0:v.type)==="blockquote"){let k=v,_=i.join(`
`),y=k.raw+S+`
`+_.replace(this.rules.other.blockquoteSetextReplace2,"");this.lexer.state.inBlockquote=!0,this.lexer.state.lastToken=o[b-1];let j=this.blockquote(y);this.lexer.state.inBlockquote=A,this.lexer.state.lastToken=g,o.splice(b,o.length-b,j);let L=y.substring(j.raw.length).replace(/^\n/,""),B=L?L.split(`
`).length:0,W=B?i.slice(0,-B):i;if(W.length>0&&(n=`${n}
${W.join(`
`)}`),r=r.substring(0,r.length-S.length-k.text.length)+j.text,i=i.slice(W.length),i.length>0&&this.rules.other.blockquoteStart.test(i[0]))continue;break}else if((v==null?void 0:v.type)==="list"){let k=v,_=k.raw+S+`
`+i.join(`
`);this.lexer.state.inBlockquote=!0,this.lexer.state.lastToken=o[b-1];let y=this.list(_);this.lexer.state.top=d,this.lexer.state.inBlockquote=A,this.lexer.state.lastToken=g,o.splice(b,o.length-b,y);let j=k.raw.length+S.length,L=y.raw.length>j?_.slice(j+1,y.raw.length).split(`
`).length:0;if(L>0){let B=i.slice(0,L).join(`
`);n=`${n}
${B}`,r=`${r}
${B}`}if(i=i.slice(L),i.length>0&&!this.rules.other.blockquoteStart.test(i[0]))break;continue}}return{type:"blockquote",raw:n,tokens:o,text:r}}}list(t){var i;let e=this.rules.block.list.exec(t);if(e){if(!this.options.pedantic&&((i=this.lexer.state.lastToken)==null?void 0:i.type)==="text"&&!this.rules.other.listInterruptsParagraph.test(t))return;let n=t,r=()=>n.length-t.length,o=e[1].trim(),l=o.length>1,c={type:"list",raw:"",ordered:l,start:l?+o.slice(0,-1):"",loose:!1,items:[]};o=l?`\\d{1,9}\\${o.slice(-1)}`:`\\${o}`,this.options.pedantic&&(o=l?o:"[*+-]");let p=this.rules.other.listItemRegex(o),f=!1;for(;t;){let g=!1,b="";if(!(e=p.exec(t))||this.rules.block.hr.test(t))break;let v=r();t=t.substring(e[0].length);let S=e[2].split(`
`,1)[0],k=e[1].length,_=this.options.pedantic?Mt(S,k):S.replace(this.rules.other.leadingSpaceTab,W=>Mt(W,k)),y=t.split(`
`,1)[0],j=!_.trim(),L=0;if(this.options.pedantic?(L=2,b=_.trimStart()):j?L=k+1:(L=_.search(this.rules.other.nonSpaceChar),L=L>4?1:L,b=_.slice(L),_=b,L+=k),j&&this.rules.other.blankLine.test(y)&&(t=t.substring(y.length+1),g=!0),!g){let W=this.rules.other.nextBulletRegex(L),D=this.rules.other.hrRegex(L),U=this.rules.other.fencesBeginRegex(L),K=this.options.pedantic?this.rules.other.pedanticHeadingBeginRegex(L):this.rules.other.headingBeginRegex(L),G=this.rules.other.htmlBeginRegex(L),O=this.rules.other.blockquoteBeginRegex(L),F=!1,Z=this.options.pedantic?-2:-1,C=0,V=0;for(;t;){let $=t.split(`
`,1)[0],q;if(y=$,this.options.pedantic?(y=y.replace(this.rules.other.listReplaceNesting,"  "),q=y):q=y.replace(this.rules.other.leadingSpaceTab,Q=>Mt(Q)),U.test(y)||K.test(y)||G.test(y)||O.test(y)||W.test(y)||D.test(y))break;if(q.search(this.rules.other.nonSpaceChar)>=L||!y.trim())b+=`
`+q.slice(L),F=!1;else{if(j)break;if(Z>-2&&V<=b.length){for(let z of b.slice(V).split(`
`)){let Y=z.search(this.rules.other.nonSpaceChar);if(Z>=0&&Y>=0&&(Y>=Z+4||!this.rules.other.listTextInterrupt.test(z.slice(Y))))continue;Z=-1;let ce=z.includes("	")?z:hr(z,D,this.rules),he=ce.search(this.rules.other.nonSpaceChar);if(he<0||he>3)continue;let He=ce.slice(he);if(!this.rules.other.listTextInterrupt.test(He))Z=z.length-He.length,C=ce===z?Z+4:0;else if("`~<".includes(He[0])){Z=-2;break}}V=b.length+1}let Q=_;if(!this.options.pedantic&&!b.includes(`
`)&&!_.includes("	")&&(Q=hr(_,D,this.rules),!Q.trim()))break;let be=Q.replace(this.rules.other.tabCharGlobal,"    ").search(this.rules.other.nonSpaceChar)>=4;if(be&&Z<0||U.test(Q)||K.test(Q)||G.test(Q)||D.test(Q))break;if(!this.options.pedantic&&!F){let z=_.replace(this.rules.other.nestedContainerMarkers,"");if(this.rules.block.fences.test(z)||this.rules.block.heading.test(z)||this.rules.block.hr.test(z))break}let we=!this.options.pedantic&&this.rules.other.listSetextUnderline.test(y)&&(be||!y.includes("	")&&this.rules.block.lheading.test(`${_}
${y}`))?" ".repeat(be?C:4)+y.trimStart():y,E=!this.options.pedantic&&!F&&q.startsWith("    ")?this.rules.block.list.exec(_):null;if(E!=null&&E[2]){let z=E[1].length,Y=E[2].replace(this.rules.other.leadingSpaceTab,he=>Mt(he,z)),ce=Y.search(this.rules.other.nonSpaceChar);ce>0&&ce<=4&&!this.rules.other.nestedBlockMarker.test(Y.slice(ce))&&q.search(this.rules.other.nonSpaceChar)>=z+ce&&this.rules.other.listInterruptsParagraph.test(q.slice(z+ce))&&(we=`    ${q}`)}b+=`
`+we,V=b.length+1,F=!0}j=!y.trim(),t=t.substring($.length+1),_=q.slice(L)}}let B=n.slice(v,r());c.loose||(f?c.loose=!0:this.rules.other.doubleBlankLine.test(B)&&(f=!0)),c.items.push({type:"list_item",raw:B,task:!!this.options.gfm&&this.rules.other.listIsTask.test(b),loose:!1,text:b,tokens:[]})}let h=c.items.at(-1);if(h)h.raw=h.raw.trimEnd(),h.text=h.text.trimEnd();else return;c.raw=n.slice(0,r()).trimEnd();let d=[],A=this.lexer.state.top;for(let g of c.items)if(this.lexer.state.top=!1,d.push(this.lexer.inlineQueue.length),g.tokens=this.lexer.blockTokens(g.text,[]),!c.loose){let b=g.tokens.filter(S=>S.type==="space"),v=b.length>0&&b.some(S=>this.rules.other.anyLine.test(S.raw));c.loose=v}this.lexer.state.top=A;for(let g=0;g<c.items.length;g++){let b=c.items[g],v=b.tokens[0];if(b.task&&((v==null?void 0:v.type)==="text"||(v==null?void 0:v.type)==="paragraph")){b.text=b.text.replace(this.rules.other.listReplaceTask,""),v.raw=v.raw.replace(this.rules.other.listReplaceTask,""),v.text=v.text.replace(this.rules.other.listReplaceTask,"");let S=this.lexer.inlineQueue;for(let _=d[g];_<S.length;_++)if(S[_].tokens===v.tokens){S[_].src=S[_].src.replace(this.rules.other.listReplaceTask,"");break}let k=this.rules.other.listTaskCheckbox.exec(b.raw);if(k){let _={type:"checkbox",raw:k[0]+" ",checked:k[0]!=="[ ]"};b.checked=_.checked,c.loose?b.tokens[0]&&["paragraph","text"].includes(b.tokens[0].type)&&"tokens"in b.tokens[0]&&b.tokens[0].tokens?(b.tokens[0].raw=_.raw+b.tokens[0].raw,b.tokens[0].text=_.raw+b.tokens[0].text,b.tokens[0].tokens.unshift(_)):b.tokens.unshift({type:"paragraph",raw:_.raw,text:_.raw,tokens:[_]}):b.tokens.unshift(_)}}else b.task&&(b.task=!1)}if(c.loose)for(let g of c.items){g.loose=!0;for(let b of g.tokens)b.type==="text"&&(b.type="paragraph")}return c}}html(t){var i;let e=this.rules.block.html.exec(t);if(e){let n=(i=this.lexer.state.lastToken)==null?void 0:i.type;if(!this.options.pedantic&&(n==="paragraph"||n==="text")&&!this.rules.other.htmlBeginRegex(4).test(t))return;let r=cr(e[0]);return{type:"html",block:!0,raw:r,pre:e[1]==="pre"||e[1]==="script"||e[1]==="style",text:r}}}def(t){let e=this.rules.block.def.exec(t);if(e){if(!this.rules.other.startAngleBracket.test(e[2])&&ur(e[2],"()")!==-1)return;let i=pi(e[1],this.options.pedantic),n=e[2]?e[2].replace(this.rules.other.hrefBrackets,"$1").replace(this.rules.inline.anyPunctuation,"$1"):"",r=e[3]?e[3].substring(1,e[3].length-1).replace(this.rules.inline.anyPunctuation,"$1"):e[3];return{type:"def",tag:i,raw:Be(e[0],`
`),href:n,title:r}}}table(t){let e,i;if(this.options.gfm&&!this.options.pedantic){let l=this.rules.other.tableHeader.exec(t);if(!l||!this.rules.other.tableDelimiter.test(l[2])||(e=qi(l[1]),i=l[2].replace(this.rules.other.tableAlignChars,"").split("|"),e.length!==i.length))return}let n=this.rules.block.table.exec(t);if(!n||!this.rules.other.tableDelimiter.test(n[2]))return;e??(e=qi(n[1])),i??(i=n[2].replace(this.rules.other.tableAlignChars,"").split("|"));let r=this.rules.other.tableContent.test(n[3]??"")?n[3].replace(this.rules.other.tableRowBlankLine,"").split(`
`):[],o={type:"table",raw:Be(n[0],`
`),header:[],align:[],rows:[]};if(e.length===i.length){for(let l of i)this.rules.other.tableAlignRight.test(l)?o.align.push("right"):this.rules.other.tableAlignCenter.test(l)?o.align.push("center"):this.rules.other.tableAlignLeft.test(l)?o.align.push("left"):o.align.push(null);for(let l=0;l<e.length;l++)o.header.push({text:e[l],tokens:this.lexer.inline(e[l]),header:!0,align:o.align[l]});for(let l of r)o.rows.push(qi(l,o.header.length).map((c,p)=>({text:c,tokens:this.lexer.inline(c),header:!1,align:o.align[p]})));return o}}lheading(t){var i,n;let e=(!this.options.pedantic&&((n=(i=this.lexer)==null?void 0:i.state.lastToken)==null?void 0:n.type)==="def"?this.rules.block.lheadingAfterDef:this.rules.block.lheading).exec(t);if(e){let r=e[1].trim();return{type:"heading",raw:Be(e[0],`
`),depth:e[2].charAt(0)==="="?1:2,text:r,tokens:this.lexer.inline(r)}}}paragraph(t){let e=this.rules.block.paragraph.exec(t);if(e){let i=e[1].charAt(e[1].length-1)===`
`?e[1].slice(0,-1):e[1];return{type:"paragraph",raw:e[0],text:i,tokens:this.lexer.inline(i)}}}text(t){let e=this.rules.block.text.exec(t);if(e){let i=e[0],n=e[0],r=this.rules.other.textIndentedContinuation.exec(t.slice(i.length));return r&&(i+=r[0],n+=r[0].replace(this.rules.other.codeRemoveIndent,"")),{type:"text",raw:i,text:n,tokens:this.lexer.inline(n)}}}escape(t){if(t.charCodeAt(0)!==92)return;let e=this.rules.inline.escape.exec(t);if(e)return{type:"escape",raw:e[0],text:e[1]}}tag(t){if(t.charCodeAt(0)!==60)return;let e=this.rules.inline.tag.exec(t);if(e)return!this.lexer.state.inLink&&this.rules.other.startATag.test(e[0])?this.lexer.state.inLink=!0:this.lexer.state.inLink&&this.rules.other.endATag.test(e[0])&&(this.lexer.state.inLink=!1),!this.lexer.state.inRawBlock&&this.rules.other.startPreScriptTag.test(e[0])?this.lexer.state.inRawBlock=!0:this.lexer.state.inRawBlock&&this.rules.other.endPreScriptTag.test(e[0])&&(this.lexer.state.inRawBlock=!1),{type:"html",raw:e[0],inLink:this.lexer.state.inLink,inRawBlock:this.lexer.state.inRawBlock,block:!1,text:e[0]}}link(t){if(this.lexer.state.linkParenPossible===!1)return;let e=t.charCodeAt(0);if(e!==91&&e!==33)return;let i=this.rules.inline.link.exec(t);if(i){let n=i[0].charAt(0)==="!"?2:1;if(!this.options.pedantic&&fr(t,i[1],n,this.rules))return;let r=i[2].trim();if(!this.options.pedantic&&this.rules.other.startAngleBracket.test(r)){if(!this.rules.other.endAngleBracket.test(r))return;let p=Be(r.slice(0,-1),"\\");if((r.length-p.length)%2===0)return}else{let p=ur(i[2],"()");if(p===-2)return;if(p>-1){let f=(i[0].indexOf("!")===0?5:4)+i[1].length+p;i[2]=i[2].substring(0,p),i[0]=i[0].substring(0,f).trim(),i[3]=""}}let o=Be(i[0].slice(0,-1),"\\");if((i[0].length-o.length)%2===0)return;let l=i[2],c="";if(this.options.pedantic){let p=this.rules.other.pedanticHrefTitle.exec(l);p&&(l=p[1],c=p[3])}else c=i[3]?i[3].slice(1,-1):"";return this.options.pedantic&&(l=l.trim()),this.rules.other.startAngleBracket.test(l)&&(this.options.pedantic&&!this.rules.other.endAngleBracket.test(r)?l=l.slice(1):l=l.slice(1,-1)),dr(i,{href:l&&l.replace(this.rules.inline.anyPunctuation,"$1"),title:c&&c.replace(this.rules.inline.anyPunctuation,"$1")},i[0],this.lexer,this.rules)}}reflink(t,e){let i=t.charCodeAt(0);if(i!==91&&i!==33)return;let n;if((n=this.rules.inline.reflink.exec(t))||(n=this.rules.inline.nolink.exec(t))){let r=n[0].charAt(0)==="!"?2:1;if(!this.options.pedantic&&fr(t,n[1],r,this.rules))return;let o=e[pi(n[2]||n[1],this.options.pedantic)];if(!o){let l=n[0].charAt(0);return{type:"text",raw:l,text:l}}return dr(n,o,n[0],this.lexer,this.rules)}}emStrong(t,e,i=""){let n=this.rules.inline.emStrongLDelim.exec(t);if(!n||!n[1]&&!n[2]&&!n[3]&&!n[4])return;let r=n[0][0],o=i===r,l=e.length-t.length,c=l;for(;!this.options.pedantic&&c>0&&e[c-1]===r;)c--;let p=[...e.slice(Math.max(0,c-2),c)].at(-1)??"",f=p==="*"||p==="_"||!!this.rules.inline.punctuation.exec(p);c<l&&(i=p);let h=c<l?f:i==="*"||i==="_"||!!this.rules.inline.punctuation.exec(i);if(n[4]&&i.match(this.rules.other.unicodeAlphaNumeric))return;let d=n[1]||n[3]||"";if(!d||!i||h){let A=[...n[0]].length-1,g,b,v=A,S=0,k=l-c+A,_=!this.options.pedantic&&!!p.trim()&&(!!d||r==="*"&&!f);if(r!=="*"&&r!=="_")return;let y=r==="*"?this.rules.inline.emStrongRDelimAst:this.rules.inline.emStrongRDelimUnd,j=Pr(this,e,r),L=e.length-t.length+A;if(j<L)return;e=e.slice(-1*t.length+A);let B=j-L;for(y.lastIndex=0;(n=y.exec(e))!==null&&!(n.index>B);){if(g=n[1]||n[2]||n[3]||n[4]||n[5]||n[6],!g)continue;b=[...g].length;let W=b>v-A;if(n[3]||n[4]){v+=b;continue}else if((n[5]||n[6]||_&&W)&&k%3&&!((k+b)%3)){if(o&&(n[5]||n[6]))break;S+=b;continue}if(v-=b,v>0)continue;b=Math.min(b,b+v+S);let D=[...n[0]][0].length,U=t.slice(0,A+n.index+D+b);if(Math.min(A,b)%2){let G=U.slice(1,-1);return{type:"em",raw:U,text:G,tokens:this.lexer.inlineTokens(G)}}let K=U.slice(2,-2);return{type:"strong",raw:U,text:K,tokens:this.lexer.inlineTokens(K)}}}}codespan(t){if(t.charCodeAt(0)!==96)return;let e=this.rules.inline.code.exec(t);if(e){let i=e[2].replace(this.rules.other.newLineCharGlobal," "),n=this.rules.other.nonSpaceChar.test(i),r=this.rules.other.startingSpaceChar.test(i)&&this.rules.other.endingSpaceChar.test(i);return n&&r&&(i=i.substring(1,i.length-1)),{type:"codespan",raw:e[0],text:i}}}br(t){let e=t.charCodeAt(0);if(e!==32&&e!==92&&e!==10)return;let i=this.rules.inline.br.exec(t);if(i)return{type:"br",raw:i[0]}}del(t,e,i=""){if(t.charCodeAt(0)!==126)return;let n=this.rules.inline.delLDelim.exec(t);if(n&&(!n[1]||!i||this.rules.inline.punctuation.exec(i))){let r=[...n[0]].length-1,o,l,c=r,p=this.rules.inline.delRDelim,f=$r(this,e),h=e.length-t.length+r;if(f<h)return;e=e.slice(-1*t.length+r);let d=f-h;for(p.lastIndex=0;(n=p.exec(e))!==null&&!(n.index>d);){if(o=n[1]||n[2]||n[3]||n[4]||n[5]||n[6],!o||(l=[...o].length,l!==r))continue;if(n[3]||n[4]){c+=l;continue}if(c-=l,c>0)continue;l=Math.min(l,l+c);let A=[...n[0]][0].length,g=t.slice(0,r+n.index+A+l),b=g.slice(r,-r);return{type:"del",raw:g,text:b,tokens:this.lexer.inlineTokens(b)}}}}autolink(t){if(t.charCodeAt(0)!==60)return;let e=this.rules.inline.autolink.exec(t);if(e){let i,n;return e[2]==="@"?(i=e[1],n="mailto:"+i):(i=e[1],n=i),{type:"link",raw:e[0],text:i,href:n,autolink:!0,tokens:[{type:"text",raw:i,text:i}]}}}url(t){var i;let e;if(e=this.rules.inline.url.exec(t)){let n,r;if(e[2]==="@")n=e[0],r="mailto:"+n;else{let o;do o=e[0],e[0]=((i=this.rules.inline._backpedal.exec(e[0]))==null?void 0:i[0])??"";while(o!==e[0]);n=e[0],e[1]==="www."?r="http://"+e[0]:r=e[0]}return{type:"link",raw:e[0],text:n,href:r,autolink:!0,tokens:[{type:"text",raw:n,text:n}]}}}inlineText(t){let e=this.rules.inline.text.exec(t);if(e){let i=this.lexer.state.inRawBlock;return{type:"text",raw:e[0],text:i?e[0]:_o(e[0]),escaped:i}}}},Ne,Br,Vi,Ur,Fr,st,Ee=(st=class{constructor(e){Mn(this,Ne);ee(this,"tokens");ee(this,"options");ee(this,"state");ee(this,"inlineQueue");ee(this,"tokenizer");this.tokens=[],this.tokens.links=Object.create(null),this.options=e||lt,this.options.tokenizer=this.options.tokenizer||new at,this.tokenizer=this.options.tokenizer,this.tokenizer.options=this.options,this.tokenizer.lexer=this,this.inlineQueue=[],this.state={inLink:!1,inRawBlock:!1,linkEmitted:!1,linkParenPossible:!0,top:!0,inBlockquote:!1};let i={other:J,block:ai.normal,inline:Dt.normal};this.options.pedantic?(i.block=ai.pedantic,i.inline=Dt.pedantic):this.options.gfm&&(i.block=ai.gfm,this.options.breaks?i.inline=Dt.breaks:i.inline=Dt.gfm),this.tokenizer.rules=i}static get rules(){return{block:ai,inline:Dt}}static lex(e,i){return new st(i).lex(e)}static lexInline(e,i){let n=new st(i);return e.includes("\r")&&(e=e.replace(J.carriageReturn,`
`)),n.inlineTokens(e)}lex(e){e=e.replace(J.carriageReturn,`
`),this.blockTokens(e,this.tokens);for(let i=0;i<this.inlineQueue.length;i++){let n=this.inlineQueue[i];this.state.inRawBlock=!1,this.inlineTokens(n.src,n.tokens)}return this.inlineQueue=[],this.tokens}blockTokens(e,i=[],n=!1){var p,f,h;this.tokenizer.lexer=this;let r=this.state.lastToken;this.options.pedantic&&(e=e.replace(J.tabCharGlobal,"    ").replace(J.spaceLine,""));let o=1/0,l,c=this.options.gfm&&!this.options.pedantic&&this.tokenizer.paragraph===at.prototype.paragraph;for(;e;){if(e.length<o)o=e.length;else{this.infiniteLoopError(e.charCodeAt(0));break}this.state.lastToken=i.at(-1);let d;if((f=(p=this.options.extensions)==null?void 0:p.block)!=null&&f.some(g=>(d=g.call({lexer:this},e,i))?(e=e.substring(d.raw.length),i.push(d),!0):!1))continue;if(d=this.tokenizer.space(e)){e=e.substring(d.raw.length);let g=i.at(-1);d.raw.length===1&&g!==void 0?g.raw+=`
`:i.push(d);continue}if(d=this.tokenizer.code(e)){e=e.substring(d.raw.length);let g=i.at(-1);(g==null?void 0:g.type)==="paragraph"||(g==null?void 0:g.type)==="text"?(g.raw+=(g.raw.endsWith(`
`)?"":`
`)+d.raw,g.text+=`
`+d.text,this.inlineQueue.at(-1).src=g.text):i.push(d);continue}if(d=this.tokenizer.fences(e)){e=e.substring(d.raw.length),i.push(d);continue}if(d=this.tokenizer.heading(e)){e=e.substring(d.raw.length),i.push(d);continue}if(d=this.tokenizer.hr(e)){e=e.substring(d.raw.length),i.push(d);continue}if(d=this.tokenizer.blockquote(e)){e=e.substring(d.raw.length),i.push(d);continue}if(d=this.tokenizer.list(e)){e=e.substring(d.raw.length),i.push(d);continue}if(d=this.tokenizer.html(e)){e=e.substring(d.raw.length),i.push(d);continue}if(d=this.tokenizer.def(e)){e=e.substring(d.raw.length);let g=i.at(-1);(g==null?void 0:g.type)==="paragraph"||(g==null?void 0:g.type)==="text"?(g.raw+=(g.raw.endsWith(`
`)?"":`
`)+d.raw,g.text+=`
`+d.raw,this.inlineQueue.at(-1).src=g.text):(this.tokens.links[d.tag]||(this.tokens.links[d.tag]={href:d.href,title:d.title}),i.push(d));continue}if(d=this.tokenizer.table(e)){e=e.substring(d.raw.length),i.push(d);continue}if(d=this.tokenizer.lheading(e)){e=e.substring(d.raw.length),i.push(d);continue}let A=e;if((h=this.options.extensions)!=null&&h.startBlock){let g=1/0,b=e.slice(1),v;this.options.extensions.startBlock.forEach(S=>{v=S.call({lexer:this},b),typeof v=="number"&&v>=0&&(g=Math.min(g,v))}),g<1/0&&g>=0&&(A=e.substring(0,g+1))}if(this.state.top&&(d=this.tokenizer.paragraph(A))){let g=i.at(-1);(n||g===l&&c)&&(g==null?void 0:g.type)==="paragraph"?(g.raw+=(g.raw.endsWith(`
`)?"":`
`)+d.raw,g.text+=`
`+d.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=g.text,l=g):(i.push(d),l=d),n=A.length!==e.length,e=e.substring(d.raw.length);continue}if(d=this.tokenizer.text(e)){e=e.substring(d.raw.length);let g=i.at(-1);(g==null?void 0:g.type)==="text"?(g.raw+=(g.raw.endsWith(`
`)?"":`
`)+d.raw,g.text+=`
`+d.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=g.text):i.push(d);continue}if(e){this.infiniteLoopError(e.charCodeAt(0));break}}return this.state.top=!0,this.state.lastToken=r,i}inline(e,i=[]){return this.inlineQueue.push({src:e,tokens:i}),i}linkInText(e){if(!e.includes("["))return!1;let i=this.tokenizer.rules.inline.link;for(let n of e.matchAll(this.tokenizer.rules.inline.blockSkip))if(i.test(n[0])&&e.charAt(n.index-1)!=="!")return!0;for(let n of e.matchAll(this.tokenizer.rules.inline.reflinkSearch)){let r=n[0],o=r.lastIndexOf("[");if(!(r.charAt(0)==="!"||!Object.hasOwn(this.tokens.links,pi(r.slice(o+1,-1),this.options.pedantic)))&&!(o>1&&this.linkInText(r.slice(1,o-1))))return!0}return!1}inlineTokens(e,i=[]){this.tokenizer.lexer=this;let n=this.state.linkParenPossible;this.state.linkParenPossible=e.includes(")");try{return xt(this,Ne,Br).call(this,e,i)}finally{this.state.linkParenPossible=n}}infiniteLoopError(e){let i="Infinite loop on byte: "+e;if(this.options.silent)console.error(i);else throw new Error(i)}},Ne=new WeakSet,Br=function(e,i){var o;let n=e.includes("*")||e.includes("_")||e.includes("~"),r=n||(o=this.options.hooks)!=null&&o.emStrongMask||this.tokenizer.emStrong!==at.prototype.emStrong||this.tokenizer.del!==at.prototype.del?xt(this,Ne,Fr).call(this,e):e;if(!n)return xt(this,Ne,Vi).call(this,e,r,i);ko(this.tokenizer,r);try{return xt(this,Ne,Vi).call(this,e,r,i)}finally{wo(this.tokenizer)}},Vi=function(e,i,n){var c,p,f;let r=!1,o="",l=1/0;for(;e;){if(e.length<l)l=e.length;else{this.infiniteLoopError(e.charCodeAt(0));break}r||(o=""),r=!1;let h;if((p=(c=this.options.extensions)==null?void 0:c.inline)!=null&&p.some(g=>(h=g.call({lexer:this},e,n))?(e=e.substring(h.raw.length),n.push(h),!0):!1))continue;if(h=this.tokenizer.escape(e)){e=e.substring(h.raw.length),n.push(h);continue}if(h=this.tokenizer.tag(e)){e=e.substring(h.raw.length),n.push(h);continue}if(h=this.tokenizer.link(e)){e=e.substring(h.raw.length),n.push(h);continue}if(h=this.tokenizer.reflink(e,this.tokens.links)){e=e.substring(h.raw.length);let g=n.at(-1);h.type==="text"&&(g==null?void 0:g.type)==="text"?(g.raw+=h.raw,g.text+=h.text):n.push(h);continue}let d=e[0];if(d==="*"||d==="_"){let g=i.length-e.length;if(Pr(this.tokenizer,i,d)<=g){let b=1;for(;b<e.length&&e.charCodeAt(b)===d.charCodeAt(0);)b++;let v=e.substring(0,b),S=n.at(-1);(S==null?void 0:S.type)==="text"&&!!S.escaped===this.state.inRawBlock?(S.raw+=v,S.text+=v):n.push({type:"text",raw:v,text:v,escaped:this.state.inRawBlock}),e=e.substring(b),o=d,r=!0;continue}}else if(d==="~"){let g=i.length-e.length;if($r(this.tokenizer,i)<=g){let b=1;for(;b<e.length&&e.charCodeAt(b)===126;)b++;let v=e.substring(0,b),S=n.at(-1);(S==null?void 0:S.type)==="text"&&!!S.escaped===this.state.inRawBlock?(S.raw+=v,S.text+=v):n.push({type:"text",raw:v,text:v,escaped:this.state.inRawBlock}),e=e.substring(b),o=d,r=!0;continue}}if(h=this.tokenizer.emStrong(e,i,o)){e=e.substring(h.raw.length),n.push(h);continue}if(h=this.tokenizer.codespan(e)){e=e.substring(h.raw.length),n.push(h);continue}if(h=this.tokenizer.br(e)){e=e.substring(h.raw.length),n.push(h);continue}if(h=this.tokenizer.del(e,i,o)){e=e.substring(h.raw.length),n.push(h);continue}if(h=this.tokenizer.autolink(e)){e=e.substring(h.raw.length),n.push(h);continue}if(!this.state.inLink&&(h=this.tokenizer.url(e))){e=e.substring(h.raw.length),n.push(h);continue}let A=e;if((f=this.options.extensions)!=null&&f.startInline){let g=1/0,b=e.slice(1),v;this.options.extensions.startInline.forEach(S=>{v=S.call({lexer:this},b),typeof v=="number"&&v>=0&&(g=Math.min(g,v))}),g<1/0&&g>=0&&(A=e.substring(0,g+1))}if(h=this.tokenizer.inlineText(A)){e=e.substring(h.raw.length),h.raw.slice(-1)!=="_"&&(o=h.raw.slice(-1)),r=!0;let g=n.at(-1);(g==null?void 0:g.type)==="text"?(g.raw+=h.raw,g.text+=h.text):n.push(h);continue}if(e){this.infiniteLoopError(e.charCodeAt(0));break}}return n},Ur=function(e,i){let{blockSkip:n,tag:r,autolink:o}=this.tokenizer.rules.inline,l="",c=0,p;for(n.lastIndex=0;p=n.exec(e);){let f=p.index+(p[2]?p[2].length:0),h=p.index+p[0].length;if(e.charAt(f)==="<"){let d=i.slice(f),A=r.exec(d)||o.exec(d);if(!A){n.lastIndex=f+1;continue}h=f+A[0].length,n.lastIndex=h}l+=e.slice(c,f)+"["+"a".repeat(h-f-2)+"]",c=h}return l+e.slice(c)},Fr=function(e){var n,r;let i=e;if(this.tokens.links&&e.includes("[")){let o=this.tokenizer.rules.inline.reflinkSearch,l=c=>{let p=c.lastIndexOf("[");if(!Object.hasOwn(this.tokens.links,pi(c.slice(p+1,-1),this.options.pedantic)))return c;if(p>1&&c.charAt(0)!=="!"){let f=c.slice(1,p-1);if(this.linkInText(f))return"["+f.replace(o,l)+"]["+"a".repeat(c.length-p-2)+"]"}return"["+"a".repeat(c.length-2)+"]"};i=i.replace(o,l)}return i=i.replace(this.tokenizer.rules.inline.anyPunctuationOutsideCode,(o,l,c)=>c?"+".repeat(o.length):l?l+o.slice(l.length,-l.length).replace(/`/g,"+")+l:o),i=xt(this,Ne,Ur).call(this,i,e),i=((r=(n=this.options.hooks)==null?void 0:n.emStrongMask)==null?void 0:r.call({lexer:this},i))??i,i},st);function Xi(t,e=!1){let i;for(let n=0;n<t.length;n++){let r=t[n],o=r;if(r.type==="codespan"||r.type==="escape"||e&&r.type==="text"){let l=ve(r.text,!0);l!==r.text&&(o={...r,text:l})}else if(r.type==="link"&&r.autolink){let l=ve(r.text,!0),c=r.tokens,p=c&&(c.length===1&&c[0].type==="text"&&c[0].text===r.text?l!==r.text?[{...c[0],text:l}]:c:Xi(c,!0));(l!==r.text||p!==c)&&(o=p!==c?{...r,text:l,tokens:p}:{...r,text:l})}else if("tokens"in r&&r.tokens){let l=Xi(r.tokens,e);l!==r.tokens&&(o={...r,tokens:l})}o!==r?(i||(i=t.slice(0,n)),i.push(o)):i&&i.push(r)}return i||t}var di=class{constructor(t){ee(this,"options");ee(this,"parser");this.options=t||lt}space(t){return""}code({text:t,lang:e,escaped:i}){var o;let n=(o=(e||"").trim().match(J.notSpaceStart))==null?void 0:o[0],r=t?t.replace(J.endingNewline,"")+`
`:"";return n?'<pre><code class="language-'+ve(n)+'">'+(i?r:ve(r,!0))+`</code></pre>
`:"<pre><code>"+(i?r:ve(r,!0))+`</code></pre>
`}blockquote({tokens:t}){return`<blockquote>
${this.parser.parse(t)}</blockquote>
`}html({text:t}){return t}def(t){return""}heading({tokens:t,depth:e}){return`<h${e}>${this.parser.parseInline(t)}</h${e}>
`}hr(t){return`<hr>
`}list(t){let e=t.ordered,i=t.start,n="";for(let l=0;l<t.items.length;l++){let c=t.items[l];n+=this.listitem(c)}let r=e?"ol":"ul",o=e&&i!==1?' start="'+i+'"':"";return"<"+r+o+`>
`+n+"</"+r+`>
`}listitem(t){return`<li>${this.parser.parse(t.tokens)}</li>
`}checkbox({checked:t}){return"<input "+(t?'checked="" ':"")+'disabled="" type="checkbox"> '}paragraph({tokens:t}){return`<p>${this.parser.parseInline(t)}</p>
`}table(t){let e="",i="";for(let r=0;r<t.header.length;r++)i+=this.tablecell(t.header[r]);e+=this.tablerow({text:i});let n="";for(let r=0;r<t.rows.length;r++){let o=t.rows[r];i="";for(let l=0;l<o.length;l++)i+=this.tablecell(o[l]);n+=this.tablerow({text:i})}return n&&(n=`<tbody>${n}</tbody>`),`<table>
<thead>
`+e+`</thead>
`+n+`</table>
`}tablerow({text:t}){return`<tr>
${t}</tr>
`}tablecell(t){let e=this.parser.parseInline(t.tokens),i=t.header?"th":"td";return(t.align?`<${i} align="${t.align}">`:`<${i}>`)+e+`</${i}>
`}strong({tokens:t}){return`<strong>${this.parser.parseInline(t)}</strong>`}em({tokens:t}){return`<em>${this.parser.parseInline(t)}</em>`}codespan({text:t}){return`<code>${ve(t,!0)}</code>`}br(t){return"<br>"}del({tokens:t}){return`<del>${this.parser.parseInline(t)}</del>`}link({href:t,title:e,text:i,tokens:n,autolink:r}){let o=r?ve(i,!0):this.parser.parseInline(n),l=lr(t);if(l===null)return o;t=ve(l,r);let c='<a href="'+t+'"';return e&&(c+=' title="'+ve(e)+'"'),c+=">"+o+"</a>",c}image({href:t,title:e,text:i,tokens:n}){n&&(i=this.parser.parseInline(Xi(n),this.parser.textRenderer));let r=lr(t);if(r===null)return ve(i);t=r;let o=`<img src="${ve(t)}" alt="${ve(i)}"`;return e&&(o+=` title="${ve(e)}"`),o+=">",o}text(t){return"tokens"in t&&t.tokens?this.parser.parseInline(t.tokens):"escaped"in t&&t.escaped?t.text:ve(t.text)}},pn=class{constructor(){ee(this,"parser")}strong({text:t,tokens:e}){return e?this.parser.parseInline(e,this):t}em({text:t,tokens:e}){return e?this.parser.parseInline(e,this):t}codespan({text:t}){return t}del({text:t,tokens:e}){return e?this.parser.parseInline(e,this):t}html({text:t}){return t}text({text:t}){return t}link({text:t,tokens:e}){return e?this.parser.parseInline(e,this):t}image({text:t,tokens:e}){return e?this.parser.parseInline(e,this):t}br(){return`
`}checkbox({raw:t}){return t}},Re=class Ki{constructor(e){ee(this,"options");ee(this,"renderer");ee(this,"textRenderer");this.options=e||lt,this.options.renderer=this.options.renderer||new di,this.renderer=this.options.renderer,this.renderer.options=this.options,this.renderer.parser=this,this.textRenderer=new pn,this.textRenderer.parser=this}static parse(e,i){return new Ki(i).parse(e)}static parseInline(e,i){return new Ki(i).parseInline(e)}parse(e){var n;this.renderer.parser=this;let i="";for(let r=0;r<e.length;r++){let o=e[r],l=(n=this.options.extensions)==null?void 0:n.renderers;if(l&&Object.hasOwn(l,o.type)&&l[o.type]){let p=o,f=l[p.type].call({parser:this},p);if(f!==!1||!["space","hr","heading","code","table","blockquote","list","checkbox","html","def","paragraph","text"].includes(p.type)){i+=f===!1?"":f??"";continue}}let c=o;switch(c.type){case"space":{i+=this.renderer.space(c);break}case"hr":{i+=this.renderer.hr(c);break}case"heading":{i+=this.renderer.heading(c);break}case"code":{i+=this.renderer.code(c);break}case"table":{i+=this.renderer.table(c);break}case"blockquote":{i+=this.renderer.blockquote(c);break}case"list":{i+=this.renderer.list(c);break}case"checkbox":{i+=this.renderer.checkbox(c);break}case"html":{i+=this.renderer.html(c);break}case"def":{i+=this.renderer.def(c);break}case"paragraph":{i+=this.renderer.paragraph(c);break}case"text":{i+=this.renderer.text(c);break}default:{let p='Token with "'+c.type+'" type was not found.';if(this.options.silent)return console.error(p),"";throw new Error(p)}}}return i}parseInline(e,i=this.renderer){var r;i.parser=this;let n="";for(let o=0;o<e.length;o++){let l=e[o],c=(r=this.options.extensions)==null?void 0:r.renderers;if(c&&Object.hasOwn(c,l.type)&&c[l.type]){let f=c[l.type].call({parser:this},l);if(f!==!1||!["escape","html","link","image","checkbox","strong","em","codespan","br","del","text"].includes(l.type)){n+=f===!1?"":f??"";continue}}let p=l;switch(p.type){case"escape":{n+=i.text(p);break}case"html":{n+=i.html(p);break}case"link":{n+=i.link(p);break}case"image":{n+=i.image(p);break}case"checkbox":{n+=i.checkbox(p);break}case"strong":{n+=i.strong(p);break}case"em":{n+=i.em(p);break}case"codespan":{n+=i.codespan(p);break}case"br":{n+=i.br(p);break}case"del":{n+=i.del(p);break}case"text":{n+=i.text(p);break}default:{let f='Token with "'+p.type+'" type was not found.';if(this.options.silent)return console.error(f),"";throw new Error(f)}}}return n}},oi,nt=(oi=class{constructor(t){ee(this,"options");ee(this,"block");this.options=t||lt}preprocess(t){return t}postprocess(t){return t}processAllTokens(t){return t}emStrongMask(t){return t}provideLexer(t=this.block){return t?Ee.lex:Ee.lexInline}provideParser(t=this.block){return t?Re.parse:Re.parseInline}},ee(oi,"passThroughHooks",new Set(["preprocess","postprocess","processAllTokens","emStrongMask"])),ee(oi,"passThroughHooksRespectAsync",new Set(["preprocess","postprocess","processAllTokens"])),oi);function Ze(t,e){if(Array.isArray(e))for(let i=0;i<e.length;i++)t.push(e[i]);else t.push(e)}var Ao=class{constructor(...t){ee(this,"defaults",en());ee(this,"options",this.setOptions);ee(this,"parse",this.parseMarkdown(!0));ee(this,"parseInline",this.parseMarkdown(!1));ee(this,"Parser",Re);ee(this,"Renderer",di);ee(this,"TextRenderer",pn);ee(this,"Lexer",Ee);ee(this,"Tokenizer",at);ee(this,"Hooks",nt);this.use(...t)}walkTokens(t,e){var n,r;let i=[];for(let o of t)switch(Ze(i,e.call(this,o)),o.type){case"table":{let l=o;for(let c of l.header)Ze(i,this.walkTokens(c.tokens,e));for(let c of l.rows)for(let p of c)Ze(i,this.walkTokens(p.tokens,e));break}case"list":{let l=o;Ze(i,this.walkTokens(l.items,e));break}default:{let l=o;(r=(n=this.defaults.extensions)==null?void 0:n.childTokens)!=null&&r[l.type]?this.defaults.extensions.childTokens[l.type].forEach(c=>{if(l[c]){let p=l[c].flat(1/0);Ze(i,this.walkTokens(p,e))}}):l.tokens&&Ze(i,this.walkTokens(l.tokens,e))}}return i}use(...t){let e=this.defaults.extensions||{renderers:Object.create(null),childTokens:Object.create(null)};return t.forEach(i=>{let n={...i};if(n.async=this.defaults.async||n.async||!1,i.extensions&&(i.extensions.forEach(r=>{if(!r.name)throw new Error("extension name required");if("renderer"in r&&r.renderer){let o=r.renderer,l=e.renderers[r.name];l?e.renderers[r.name]=function(...c){let p=o.apply(this,c);return p===!1&&(p=l.apply(this,c)),p}:e.renderers[r.name]=o}if("tokenizer"in r&&r.tokenizer){if(!r.level||r.level!=="block"&&r.level!=="inline")throw new Error("extension level must be 'block' or 'inline'");let o=e[r.level];o?o.unshift(r.tokenizer):e[r.level]=[r.tokenizer],r.start&&(r.level==="block"?e.startBlock?e.startBlock.push(r.start):e.startBlock=[r.start]:r.level==="inline"&&(e.startInline?e.startInline.push(r.start):e.startInline=[r.start]))}"childTokens"in r&&r.childTokens&&(e.childTokens[r.name]=r.childTokens)}),n.extensions=e),i.renderer){let r=this.defaults.renderer||new di(this.defaults);for(let o in i.renderer){if(!(o in r))throw new Error(`renderer '${o}' does not exist`);if(["options","parser"].includes(o))continue;let l=o,c=i.renderer[l];if(c===void 0)continue;let p=r[l];r[l]=(...f)=>{let h=c.apply(r,f);return h===!1&&(h=p.apply(r,f)),h===!1?"":h??""}}n.renderer=r}if(i.tokenizer){let r=this.defaults.tokenizer||new at(this.defaults);for(let o in i.tokenizer){if(!(o in r))throw new Error(`tokenizer '${o}' does not exist`);if(["options","rules","lexer"].includes(o))continue;let l=o,c=i.tokenizer[l];if(c===void 0)continue;let p=r[l];r[l]=(...f)=>{let h=c.apply(r,f);return h===!1&&(h=p.apply(r,f)),h}}n.tokenizer=r}if(i.hooks){let r=this.defaults.hooks||new nt;for(let o in i.hooks){if(!(o in r))throw new Error(`hook '${o}' does not exist`);if(["options","block"].includes(o))continue;let l=o,c=i.hooks[l];if(c===void 0)continue;let p=r[l];if(nt.passThroughHooks.has(o)){let f=nt.passThroughHooksRespectAsync.has(o);r[l]=function(h){var g,b;let d=(this&&typeof this=="object"?"options"in this&&this.options?this:"lexer"in this?(b=(g=this.lexer)==null?void 0:g.options)==null?void 0:b.hooks:void 0:void 0)??r;if(f&&d.options.async)return(async()=>{let v=await c.call(d,h);return p.call(d,v)})();let A=c.call(d,h);return p.call(d,A)}}else r[l]=function(...f){let h=this&&typeof this=="object"&&this.options?this:r;if(h.options.async)return(async()=>{let A=await c.apply(h,f);return A===!1&&(A=await p.apply(h,f)),A})();let d=c.apply(h,f);return d===!1&&(d=p.apply(h,f)),d}}n.hooks=r}if(i.walkTokens){let r=this.defaults.walkTokens,o=i.walkTokens;n.walkTokens=function(l){let c=[];return Ze(c,o.call(this,l)),r&&Ze(c,r.call(this,l)),c}}this.defaults={...this.defaults,...n}}),this}setOptions(t){return this.defaults={...this.defaults,...t},this}lexer(t,e){return Ee.lex(t,e??this.defaults)}parser(t,e){return Re.parse(t,e??this.defaults)}parseMarkdown(t){return(e,i)=>{let n={...i},r={...this.defaults,...n},o=this.onError(!!r.silent,!!r.async);if(this.defaults.async===!0&&n.async===!1)return o(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));if(typeof e>"u"||e===null)return o(new Error("marked(): input parameter is undefined or null"));if(typeof e!="string")return o(new Error("marked(): input parameter is of type "+Object.prototype.toString.call(e)+", string expected"));if(r.hooks&&((r.async||r.hooks!==this.defaults.hooks)&&Object.getPrototypeOf(r.hooks)===nt.prototype&&(r.hooks=Object.assign(Object.create(nt.prototype),r.hooks)),r.hooks.options=r,r.hooks.block=t),r.async)return(async()=>{let l=r.hooks?await r.hooks.preprocess(e):e,c=await(r.hooks?await r.hooks.provideLexer(t):t?Ee.lex:Ee.lexInline)(l,r),p=r.hooks?await r.hooks.processAllTokens(c):c;r.walkTokens&&await Promise.all(this.walkTokens(p,r.walkTokens));let f=await(r.hooks?await r.hooks.provideParser(t):t?Re.parse:Re.parseInline)(p,r);return r.hooks?await r.hooks.postprocess(f):f})().catch(o);try{r.hooks&&(e=r.hooks.preprocess(e));let l=(r.hooks?r.hooks.provideLexer(t):t?Ee.lex:Ee.lexInline)(e,r);r.hooks&&(l=r.hooks.processAllTokens(l)),r.walkTokens&&this.walkTokens(l,r.walkTokens);let c=(r.hooks?r.hooks.provideParser(t):t?Re.parse:Re.parseInline)(l,r);return r.hooks&&(c=r.hooks.postprocess(c)),c}catch(l){return o(l)}}}onError(t,e){return i=>{let n=i instanceof Error?i:new Error(String(i)),r=n.message+`
Please report this to https://github.com/markedjs/marked.`;if(t){let o="<p>An error occurred:</p><pre>"+ve(r,!0)+"</pre>";return e?Promise.resolve(o):o}try{n.message=r}catch{}if(e)return Promise.reject(n);throw n}}},ot=new Ao;function te(t,e){return ot.parse(t,e)}function jo(t,e){return ot.parseInline(t,e)}te.options=te.setOptions=function(t){return ot.setOptions(t),te.defaults=ot.defaults,Ar(te.defaults),te};te.getDefaults=en;te.defaults=lt;function Eo(...t){return ot.use(...t),te.defaults=ot.defaults,Ar(te.defaults),te}te.use=Eo;te.walkTokens=function(t,e){return ot.walkTokens(t,e)};te.parseInline=jo;te.Parser=Re;te.parser=Re.parse;te.Renderer=di;te.TextRenderer=pn;te.Lexer=Ee;te.lexer=Ee.lex;te.Tokenizer=at;te.Hooks=nt;te.parse=te;te.options;te.setOptions;te.walkTokens;te.parseInline;Re.parse;Ee.lex;te.setOptions({gfm:!0,breaks:!0});const Ro={ALLOWED_TAGS:["p","br","hr","strong","em","del","code","pre","blockquote","ul","ol","li","a","img","h1","h2","h3","h4","h5","h6","table","thead","tbody","tr","th","td","span"],ALLOWED_ATTR:["href","src","alt","title","class","align"]};Tr.addHook("afterSanitizeAttributes",t=>{t.tagName==="IMG"&&((t.getAttribute("src")||"").startsWith("/files/")?t.setAttribute("loading","lazy"):t.remove())});function No(t){return Tr.sanitize(te.parse(t??""),Ro).replace(/<a /g,'<a target="_blank" rel="noreferrer noopener" ')}function Co(t,e){let i,n;return{async load({job:r,epoch:o}){i==null||i.abort(),i=new AbortController;const{signal:l}=i,c=await xe.preview(t,r,o,l).catch(()=>null);l.aborted||(n&&URL.revokeObjectURL(n),n=c?URL.createObjectURL(c):"",e(n))},close(){i==null||i.abort(),n&&URL.revokeObjectURL(n),n=""}}}function Lo(t){let e=!0,i=!1;const n=[];function r(){e||!n.length||(e=!0,t(n.shift()))}function o(c){if(i)return;c.kind==="finish"&&(i=!0);const p=n.at(-1);if(!(c.kind==="frame"&&(e||n.length))){if((p==null?void 0:p.kind)===c.kind&&p.origin===c.origin&&(c.kind==="move"&&n.pop(),c.kind==="scroll")){p.y+=c.y;return}n.push(c),r()}}function l(c,p=!1){for(p&&(i=!1),e=!1;n.length&&n[0].origin!==c&&!["finish","takeover"].includes(n[0].kind);)n.shift();return r(),!e&&!i}return{send:o,received:l}}function Oo({botId:t,frame:e}){const[i,n]=w.useState(null),[r]=w.useState(()=>Co(t,n));return w.useEffect(()=>r.close,[r]),w.useEffect(()=>{r.load(e)},[r,e]),i?a.jsx("img",{src:i,alt:"助手当前浏览的网页"}):a.jsx("p",{role:"status",children:i===null?"正在加载网页预览…":"暂时无法获取预览，请稍后重新打开。"})}function Io({botId:t,mode:e,setMode:i}){const[n,r]=w.useState(""),[o,l]=w.useState(null),[c,p]=w.useState("正在启动浏览器…"),f=w.useRef(null),h=w.useRef(0),d=w.useRef(null),A=e==="agent";w.useEffect(()=>{if(!window.isSecureContext){p("请通过 HTTPS 或本机地址接管浏览器");return}const k=location.protocol==="https:"?"wss:":"ws:",_=new WebSocket(k+"//"+location.host+"/api/browser/control"),y=Lo(D=>_.send(JSON.stringify(D)));let j="",L,B=!1;f.current=(D,U={})=>{B&&D!=="frame"&&D!=="takeover"||(clearTimeout(L),_.readyState===WebSocket.OPEN&&(y.send({kind:D,origin:j,...U}),D==="takeover"&&(B=!1,i("control"))))};function W(){clearTimeout(L),_.onopen=_.onmessage=_.onclose=null,_.close()}return _.onopen=()=>_.send(JSON.stringify({botId:t,token:Wi.token()})),_.onmessage=({data:D})=>{const U=JSON.parse(D);if(U.error){p(U.error),l(null),W();return}if(U.done){B=!0,i("agent"),y.received(j,!0),f.current("frame");return}l(U),p(U.warning||""),j=U.origin||"",clearTimeout(L),y.received(j)&&(U.image||B)&&(L=setTimeout(()=>f.current("frame"),750))},_.onclose=()=>{W(),l(null),p("连接已断开或超时，请关闭后重新接管")},W},[t,i]);const g=!!(o!=null&&o.image);w.useEffect(()=>{const k=d.current;if(!k||A)return;function _(y){y.preventDefault(),f.current("scroll",{y:Math.round(y.deltaY)})}return k.addEventListener("wheel",_,{passive:!1}),()=>k.removeEventListener("wheel",_)},[g,A]);function b(k,_){if(!k.isPrimary||k.button>0)return;const y=k.currentTarget;if(_==="down")y.setPointerCapture(k.pointerId),y.focus();else if(!y.hasPointerCapture(k.pointerId))return;if(_==="move"){if(k.timeStamp-h.current<100)return;h.current=k.timeStamp}const j=y.getBoundingClientRect();f.current(_,{x:Math.floor((k.clientX-j.left)*1080/j.width),y:Math.floor((k.clientY-j.top)*720/j.height)})}function v(k){if(k.ctrlKey||k.metaKey||k.nativeEvent.isComposing)return;const _=k.key;if(_.length===1)f.current("text",{text:_});else if(["Enter","Tab","Backspace","Delete","ArrowLeft","ArrowRight","ArrowDown","ArrowUp"].includes(_))f.current("key",{text:_});else return;k.preventDefault()}function S(k){k.preventDefault();const _=n.trim();_&&f.current("navigate",{text:/^https?:\/\//i.test(_)?_:"https://"+_})}return a.jsxs(a.Fragment,{children:[!A&&a.jsxs("form",{onSubmit:S,children:[g&&a.jsx(H,{variant:"ghost","aria-label":"刷新网页",icon:a.jsx(re,{name:"reload"}),onClick:()=>f.current("reload")}),a.jsx("input",{"aria-label":"网址",autoComplete:"off",placeholder:"输入网址，例如 x.com",value:n,onChange:k=>r(k.target.value),disabled:!o}),a.jsx(H,{type:"submit",disabled:!o||!n.trim(),children:"打开"})]}),g?a.jsxs(a.Fragment,{children:[a.jsx("p",{children:o.origin}),a.jsx("img",{ref:d,src:"data:image/jpeg;base64,"+o.image,inert:A,tabIndex:0,alt:"Agent 浏览器交互画面",draggable:!1,onPointerDown:k=>b(k,"down"),onPointerMove:k=>b(k,"move"),onPointerUp:k=>b(k,"up"),onPointerCancel:k=>b(k,"up"),onKeyDown:v,onPaste:k=>{k.preventDefault(),f.current("text",{text:k.clipboardData.getData("text")})}})]}):a.jsx("p",{role:"status",children:c||(A?"等待 Agent 打开网页":"输入网址开始浏览")}),o&&a.jsxs("footer",{children:[a.jsx("span",{children:A?"已交还当前页。发消息让 Agent 继续操作，关闭侧栏会结束共享。":"各 Bot 共用网站登录态，其他标签页也可能保存更改。关闭侧栏不会撤销登录。"}),a.jsx(H,{onClick:()=>f.current(A?"takeover":"finish"),children:A?"重新接管":"完成并交还"})]})]})}function Do({botId:t,frame:e,mode:i,setMode:n}){return a.jsxs("aside",{id:"browser-panel",className:i,"aria-label":"浏览器",children:[a.jsxs("header",{children:[a.jsx(re,{name:"browser"}),a.jsx("strong",{children:i==="preview"?"只读预览":i==="agent"?"Agent 操作":"手动接管"}),i==="preview"&&a.jsx(H,{onClick:()=>n("control"),children:"接管浏览器"}),a.jsx(H,{variant:"ghost","aria-label":"关闭浏览器侧栏",icon:a.jsx(re,{name:"close"}),onClick:()=>n("")})]}),i==="preview"?a.jsx(Oo,{botId:t,frame:e},e.job+"/"+e.epoch):a.jsx(Io,{botId:t,mode:i,setMode:n})]})}const qr=new Intl.DateTimeFormat("zh-CN",{dateStyle:"short",timeStyle:"short"});function mr(t,e){const i=e.trim();if(!i)return{};if(t==="at"){const n=new Date(i);if(Number.isNaN(n.getTime()))throw new Error("请选择有效的日期时间");return{at:n.toISOString()}}return{[t]:i}}function Mo(t){return t.enabled?{label:"启用",tone:"active"}:!t.cron&&Date.parse(t.next_run_at)<=Date.now()?{label:"已结束",tone:"muted"}:{label:"已暂停",tone:"muted"}}function zo({sessions:t,activeId:e,refreshKey:i,onError:n}){var we;const[r,o]=w.useState([]),[l,c]=w.useState(!0),[p,f]=w.useState("all"),[h,d]=w.useState(!1),[A,g]=w.useState(0),[b,v]=w.useState(e||((we=t[0])==null?void 0:we.id)||""),[S,k]=w.useState(""),[_,y]=w.useState("delay"),[j,L]=w.useState("30m"),[B,W]=w.useState(0),[D,U]=w.useState(""),[K,G]=w.useState("keep"),[O,F]=w.useState("");w.useEffect(()=>{var E;e?v(e):!b&&((E=t[0])!=null&&E.id)&&v(t[0].id)},[e,t,b]),w.useEffect(()=>{!e&&p==="current"&&f("all")},[e,p]);const Z=w.useCallback(async()=>{c(!0),n("");try{const E=await xe.tasks.list(p==="current"&&e?e:"");o(E||[])}catch(E){if(E.status===401)return location.replace("/login");n(E.message)}finally{c(!1)}},[p,e,n]);w.useEffect(()=>{Z()},[Z,i]);const C=new Map(t.map(E=>[String(E.id),E.title]));async function V(E){E.preventDefault(),n("");const z=Number(b);if(!z)return n("请先新建一个对话，再创建定时提醒");try{const Y=mr(_,j);g(-1),await xe.tasks.create({bot_id:z,prompt:S.trim(),...Y}),k(""),d(!1),await Z()}catch(Y){if(Y.status===401)return location.replace("/login");n(Y.message)}finally{g(0)}}async function $(E){n(""),g(E.id);try{await xe.tasks.update(E.id,{enabled:!E.enabled}),await Z()}catch(z){if(z.status===401)return location.replace("/login");n(z.message)}finally{g(0)}}function q(E){W(E.id),U(E.prompt),G(E.cron?"cron":"keep"),F(E.cron||""),n("")}async function Q(E,z){E.preventDefault(),n(""),g(z.id);try{const Y={prompt:D.trim()};K!=="keep"&&O.trim()&&Object.assign(Y,mr(K,O)),await xe.tasks.update(z.id,Y),W(0),await Z()}catch(Y){if(Y.status===401)return location.replace("/login");n(Y.message)}finally{g(0)}}async function be(E){if(confirm(`确定删除提醒 #${E.id}？`)){n(""),g(E.id);try{await xe.tasks.remove(E.id),await Z()}catch(z){if(z.status===401)return location.replace("/login");n(z.message)}finally{g(0)}}}return a.jsxs(a.Fragment,{children:[a.jsxs("div",{className:"drawer-bar",children:[a.jsxs("div",{className:"drawer-pills",children:[a.jsx("button",{type:"button",className:p==="all"?"active":"",onClick:()=>f("all"),children:"全部对话"}),e&&a.jsx("button",{type:"button",className:p==="current"?"active":"",onClick:()=>f("current"),children:"当前对话"})]}),a.jsx(H,{size:"sm",variant:h?"ghost":"primary",icon:h?null:a.jsx(re,{name:"plus"}),onClick:()=>d(!h),children:h?"收起":"新建提醒"})]}),h&&a.jsxs("form",{className:"drawer-form",onSubmit:V,children:[a.jsxs("label",{children:[a.jsx("span",{children:"触发对话"}),a.jsx("select",{value:b,onChange:E=>v(E.target.value),disabled:!t.length,children:t.length?t.map(E=>a.jsx("option",{value:E.id,children:E.title},E.id)):a.jsx("option",{value:"",children:"请先创建对话"})})]}),a.jsxs("label",{children:[a.jsx("span",{children:"提醒内容"}),a.jsx("textarea",{rows:2,required:!0,placeholder:"到点要执行或提醒的内容，例如：每天早上汇总今日日程",value:S,onChange:E=>k(E.target.value)})]}),a.jsxs("div",{className:"drawer-row",children:[a.jsxs("select",{"aria-label":"时间类型",value:_,onChange:E=>{const z=E.target.value;y(z),L(z==="delay"?"30m":z==="cron"?"0 9 * * *":"")},children:[a.jsx("option",{value:"delay",children:"延迟"}),a.jsx("option",{value:"at",children:"定点"}),a.jsx("option",{value:"cron",children:"周期 (Cron)"})]}),a.jsx("input",{type:_==="at"?"datetime-local":"text",required:!0,"aria-label":"触发时间",placeholder:_==="delay"?"例如 30m / 2h":"例如 0 9 * * *",value:j,onChange:E=>L(E.target.value)})]}),a.jsxs("div",{className:"drawer-actions",children:[a.jsx(H,{size:"sm",variant:"ghost",onClick:()=>d(!1),children:"取消"}),a.jsx(H,{size:"sm",type:"submit",loading:A===-1,disabled:!t.length||!S.trim()||!j.trim(),children:"创建"})]})]}),l?a.jsx("p",{role:"status",children:"正在加载定时任务…"}):r.length?a.jsx("div",{className:"drawer-list",children:r.map(E=>{const z=Mo(E),Y=B===E.id,ce=A===E.id;return a.jsxs("article",{className:"drawer-card",children:[a.jsxs("div",{className:"drawer-tags",children:[a.jsx("span",{className:"tag "+z.tone,children:z.label}),a.jsx("span",{className:"tag",children:E.cron?`周期 ${E.cron}`:"一次性"}),a.jsx("span",{className:"tag",children:C.get(String(E.bot_id))||`对话 #${E.bot_id}`})]}),Y?a.jsxs("form",{className:"drawer-inline-form",onSubmit:he=>Q(he,E),children:[a.jsx("textarea",{rows:2,required:!0,value:D,onChange:he=>U(he.target.value)}),a.jsxs("div",{className:"drawer-row",children:[a.jsxs("select",{"aria-label":"修改时间类型",value:K,onChange:he=>{G(he.target.value),F(he.target.value==="cron"?E.cron||"0 9 * * *":"")},children:[a.jsx("option",{value:"keep",children:"不改时间"}),a.jsx("option",{value:"delay",children:"改延迟"}),a.jsx("option",{value:"at",children:"改定点"}),a.jsx("option",{value:"cron",children:"改周期"})]}),K!=="keep"&&a.jsx("input",{type:K==="at"?"datetime-local":"text",required:!0,placeholder:K==="delay"?"30m / 2h":"0 9 * * *",value:O,onChange:he=>F(he.target.value)})]}),a.jsxs("div",{className:"drawer-actions",children:[a.jsx(H,{size:"sm",variant:"ghost",onClick:()=>W(0),children:"取消"}),a.jsx(H,{size:"sm",type:"submit",loading:ce,disabled:!D.trim(),children:"保存"})]})]}):a.jsxs(a.Fragment,{children:[a.jsx("p",{className:"drawer-text",children:E.prompt}),a.jsxs("div",{className:"drawer-card-foot",children:[a.jsxs("time",{children:["下次：",qr.format(Date.parse(E.next_run_at))]}),a.jsxs("div",{className:"drawer-actions",children:[a.jsx(H,{size:"sm",variant:"ghost",disabled:ce,onClick:()=>$(E),children:E.enabled?"暂停":"启用"}),a.jsx(H,{size:"sm",variant:"ghost","aria-label":"编辑提醒",icon:a.jsx(re,{name:"edit"}),disabled:ce,onClick:()=>q(E)}),a.jsx(H,{size:"sm",variant:"ghost","aria-label":"删除提醒",icon:a.jsx(re,{name:"delete"}),disabled:ce,onClick:()=>be(E)})]})]})]})]},E.id)})}):a.jsx("p",{role:"status",children:"暂无定时任务。可以直接在对话里说「30 分钟后提醒我…」或点上方新建。"})]})}function Po({refreshKey:t,onError:e}){const[i,n]=w.useState({soul:"",default_soul:"",is_custom_soul:!1,items:[]}),[r,o]=w.useState(!0),[l,c]=w.useState("all"),[p,f]=w.useState(""),[h,d]=w.useState(!1),[A,g]=w.useState(""),[b,v]=w.useState("user"),[S,k]=w.useState(""),[_,y]=w.useState(0),[j,L]=w.useState(""),B=w.useCallback(async()=>{o(!0),e("");try{const C=await xe.memories.list();n(C||{soul:"",default_soul:"",is_custom_soul:!1,items:[]})}catch(C){if(C.status===401)return location.replace("/login");e(C.message)}finally{o(!1)}},[e]);w.useEffect(()=>{B()},[B,t]);async function W(C){e(""),f("soul");try{const V=await xe.memories.updateSoul(C);n($=>({...$,soul:V.soul,is_custom_soul:V.is_custom_soul})),d(!1)}catch(V){if(V.status===401)return location.replace("/login");e(V.message)}finally{f("")}}async function D(C){if(C.preventDefault(),!!S.trim()){e(""),f("add");try{await xe.memories.create(b,S.trim()),k(""),await B()}catch(V){if(V.status===401)return location.replace("/login");e(V.message)}finally{f("")}}}async function U(C,V){if(C.preventDefault(),!!j.trim()){e(""),f("item-"+V);try{await xe.memories.update(V,j.trim()),y(0),await B()}catch($){if($.status===401)return location.replace("/login");e($.message)}finally{f("")}}}async function K(C){if(confirm(`确定删除记忆 #${C}？`)){e(""),f("item-"+C);try{await xe.memories.remove(C),await B()}catch(V){if(V.status===401)return location.replace("/login");e(V.message)}finally{f("")}}}const G=i.items||[],O=G.filter(C=>C.kind==="user").length,F=G.filter(C=>C.kind==="memory").length,Z=l==="all"?G:G.filter(C=>C.kind===l);return a.jsxs(a.Fragment,{children:[a.jsxs("section",{className:"drawer-card soul-card",children:[a.jsxs("div",{className:"drawer-card-foot",children:[a.jsxs("div",{className:"drawer-tags",children:[a.jsx("strong",{children:"助手人格 (SOUL)"}),a.jsx("span",{className:"tag "+(i.is_custom_soul?"active":"muted"),children:i.is_custom_soul?"自定义":"默认"})]}),!h&&a.jsx(H,{size:"sm",variant:"ghost",icon:a.jsx(re,{name:"edit"}),onClick:()=>{g(i.soul),d(!0)},children:"编辑"})]}),h?a.jsxs("form",{className:"drawer-inline-form",onSubmit:C=>{C.preventDefault(),W(A)},children:[a.jsx("textarea",{rows:5,value:A,onChange:C=>g(C.target.value),placeholder:"定义助手的语气、风格与原则…"}),a.jsxs("div",{className:"drawer-actions",children:[i.is_custom_soul&&a.jsx(H,{size:"sm",variant:"ghost",disabled:p==="soul",onClick:()=>W(""),children:"恢复默认"}),a.jsx(H,{size:"sm",variant:"ghost",onClick:()=>d(!1),children:"取消"}),a.jsx(H,{size:"sm",type:"submit",loading:p==="soul",disabled:!A.trim(),children:"保存"})]})]}):a.jsx("p",{className:"drawer-text clamp",children:i.soul})]}),a.jsx("form",{className:"drawer-form",onSubmit:D,children:a.jsxs("div",{className:"drawer-row",children:[a.jsxs("select",{"aria-label":"记忆分类",value:b,onChange:C=>v(C.target.value),children:[a.jsx("option",{value:"user",children:"用户画像"}),a.jsx("option",{value:"memory",children:"助手笔记"})]}),a.jsx("input",{placeholder:"手动新增一条长期记忆…",value:S,onChange:C=>k(C.target.value)}),a.jsx(H,{size:"sm",type:"submit",loading:p==="add",disabled:!S.trim(),children:"添加"})]})}),a.jsx("div",{className:"drawer-bar",children:a.jsxs("div",{className:"drawer-pills",children:[a.jsxs("button",{type:"button",className:l==="all"?"active":"",onClick:()=>c("all"),children:["全部 (",G.length,")"]}),a.jsxs("button",{type:"button",className:l==="user"?"active":"",onClick:()=>c("user"),children:["用户画像 (",O,")"]}),a.jsxs("button",{type:"button",className:l==="memory"?"active":"",onClick:()=>c("memory"),children:["助手笔记 (",F,")"]})]})}),r?a.jsx("p",{role:"status",children:"正在加载长期记忆…"}):Z.length?a.jsx("div",{className:"drawer-list",children:Z.map(C=>{const V=_===C.id,$=p==="item-"+C.id;return a.jsxs("article",{className:"drawer-card",children:[a.jsxs("div",{className:"drawer-tags",children:[a.jsxs("span",{className:"tag",children:["#",C.id]}),a.jsx("span",{className:"tag",children:C.kind==="user"?"用户画像":"助手笔记"})]}),V?a.jsxs("form",{className:"drawer-inline-form",onSubmit:q=>U(q,C.id),children:[a.jsx("textarea",{rows:2,required:!0,value:j,onChange:q=>L(q.target.value)}),a.jsxs("div",{className:"drawer-actions",children:[a.jsx(H,{size:"sm",variant:"ghost",onClick:()=>y(0),children:"取消"}),a.jsx(H,{size:"sm",type:"submit",loading:$,disabled:!j.trim(),children:"保存"})]})]}):a.jsxs(a.Fragment,{children:[a.jsx("p",{className:"drawer-text",children:C.content}),a.jsxs("div",{className:"drawer-card-foot",children:[a.jsx("time",{children:C.updated_at?qr.format(Date.parse(C.updated_at)):""}),a.jsxs("div",{className:"drawer-actions",children:[a.jsx(H,{size:"sm",variant:"ghost","aria-label":"编辑记忆",icon:a.jsx(re,{name:"edit"}),disabled:$,onClick:()=>{y(C.id),L(C.content),e("")}}),a.jsx(H,{size:"sm",variant:"ghost","aria-label":"删除记忆",icon:a.jsx(re,{name:"delete"}),disabled:$,onClick:()=>K(C.id)})]})]})]})]},C.id)})}):a.jsx("p",{role:"status",children:"暂无记忆条目。聊天时助手会自动提炼，也可以手动添加或直接说「记住…」。"})]})}function $o({tab:t,setTab:e,onClose:i,sessions:n,activeId:r}){const[o,l]=w.useState(""),[c,p]=w.useState(0);function f(h){l(""),e(h)}return a.jsxs(a.Fragment,{children:[a.jsx("button",{type:"button",className:"drawer-scrim","aria-label":"关闭管理抽屉",onClick:i}),a.jsxs("aside",{id:"manage-drawer",role:"dialog","aria-label":"定时任务与长期记忆",children:[a.jsxs("header",{children:[a.jsxs("div",{className:"drawer-tabs",role:"tablist",children:[a.jsxs("button",{type:"button",role:"tab","aria-selected":t==="tasks",className:t==="tasks"?"active":"",onClick:()=>f("tasks"),children:[a.jsx(re,{name:"clock"}),a.jsx("span",{children:"定时任务"})]}),a.jsxs("button",{type:"button",role:"tab","aria-selected":t==="memories",className:t==="memories"?"active":"",onClick:()=>f("memories"),children:[a.jsx(re,{name:"memory"}),a.jsx("span",{children:"长期记忆"})]})]}),a.jsx(H,{variant:"ghost",size:"sm","aria-label":"刷新",icon:a.jsx(re,{name:"reload"}),onClick:()=>p(h=>h+1)}),a.jsx(H,{variant:"ghost",size:"sm","aria-label":"关闭",icon:a.jsx(re,{name:"close"}),onClick:i})]}),a.jsxs("div",{className:"drawer-body",children:[o&&a.jsx("p",{role:"alert",children:o}),t==="tasks"?a.jsx(zo,{sessions:n,activeId:r,refreshKey:c,onError:l}):a.jsx(Po,{refreshKey:c,onError:l})]})]})]})}const Bo=()=>{var t;return typeof window<"u"&&((t=window.matchMedia)==null?void 0:t.call(window,"(prefers-reduced-motion: reduce)").matches)};function si({id:t,children:e,className:i}){const n=w.useRef({id:t,node:e}),[r,o]=w.useState(t),[l,c]=w.useState(null);return r!==t&&(o(t),c(n.current)),n.current={id:t,node:e},w.useEffect(()=>{if(!l)return;const p=window.setTimeout(()=>c(null),300);return()=>window.clearTimeout(p)},[l]),a.jsxs("span",{className:["ui-mac__swap",i].filter(Boolean).join(" "),children:[l&&a.jsx("span",{className:"ui-mac__swap-item","data-out":"","aria-hidden":"true",children:l.node},`out-${l.id}`),a.jsx("span",{className:"ui-mac__swap-item",children:e},t)]})}const Ue=({d:t,solid:e})=>a.jsx("svg",{viewBox:"0 0 16 16",className:"ui-mac__glyph","data-solid":e||void 0,"aria-hidden":"true",children:a.jsx("path",{d:t})}),Uo=()=>a.jsxs("svg",{viewBox:"0 0 16 16",className:"ui-mac__glyph","aria-hidden":"true",children:[a.jsx("path",{className:"ui-mac__fill",d:"M7.4 3.2a.6.6 0 0 1 1 .46v8.68a.6.6 0 0 1-1 .46L4.6 10.5H3A1.5 1.5 0 0 1 1.5 9V7A1.5 1.5 0 0 1 3 5.5h1.6l2.8-2.3Z"}),a.jsx("path",{d:"M10.6 6.2a2.6 2.6 0 0 1 0 3.6M12.4 4.4a5.2 5.2 0 0 1 0 7.2"})]}),Fe={copy:"M5.5 2A1.5 1.5 0 0 0 4 3.5V4h5A3 3 0 0 1 12 7v5h.5a1.5 1.5 0 0 0 1.5-1.5v-7A1.5 1.5 0 0 0 12.5 2h-7ZM3.5 5A1.5 1.5 0 0 0 2 6.5v6A1.5 1.5 0 0 0 3.5 14H9a1.5 1.5 0 0 0 1.5-1.5v-6A1.5 1.5 0 0 0 9 5H3.5Z",check:"M1.5 8a6.5 6.5 0 1 1 13 0 6.5 6.5 0 0 1-13 0Zm8.9-1.2a.5.5 0 0 0-.8-.6L7.44 9.23 6.35 8.15a.5.5 0 1 0-.7.7l1.5 1.5a.5.5 0 0 0 .76-.06l2.5-3.5Z",tick:"M3.5 8.5 6.5 11.5 12.5 4.5",redo:"M13 8a5 5 0 1 1-1.46-3.54M13 2.5v2.5h-2.5",thumb:"M4.5 7v6.5H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h1.5Zm1 6.5h5.95a1.5 1.5 0 0 0 1.47-1.2l.86-4.3A1.5 1.5 0 0 0 12.31 6.2H9.5l.42-2.08A1.4 1.4 0 0 0 7.3 3.1L5.5 6.8v6.7Z",next:"M10.85 7.65a.5.5 0 0 1 0 .7L7.2 12a.5.5 0 0 1-.7-.7L9.79 8 6.5 4.7a.5.5 0 1 1 .7-.7l3.65 3.65Z",close:"m4.5 4.5 7 7m0-7-7 7"},Qi=["copy","regenerate","feedback","speak"],Fo=t=>Array.isArray(t)?[...new Set(t)].filter(e=>Qi.includes(e)):Qi,Hi=(t,e)=>typeof t=="number"&&Number.isFinite(t)?Math.floor(t):e,bt=t=>t.toLocaleString("en-US"),qo=["Not accurate","Too long","Didn't follow instructions","Other"];function Ho({text:t,actions:e=Qi,versions:i,version:n,defaultVersion:r,onVersionChange:o,onCopy:l,onRegenerate:c,regenerating:p=!1,onFeedback:f,reasons:h=qo,onSpeak:d,speaking:A,speakDuration:g,quiet:b=!0,label:v="Message actions",className:S}){const k=w.useId(),_=Fo(e),y=w.useRef(null);w.useEffect(()=>{const N=y.current,ie=b?N==null?void 0:N.closest("[data-ui-message]"):null;if(!N||!ie)return;let ct=!1;const Xe=()=>N.toggleAttribute("data-hot",ct||ie.contains(document.activeElement)),Tt=()=>(ct=!0,Xe()),ut=()=>(ct=!1,Xe()),Se=()=>requestAnimationFrame(Xe);return ie.addEventListener("pointerenter",Tt),ie.addEventListener("pointerleave",ut),ie.addEventListener("focusin",Se),ie.addEventListener("focusout",Se),()=>{ie.removeEventListener("pointerenter",Tt),ie.removeEventListener("pointerleave",ut),ie.removeEventListener("focusin",Se),ie.removeEventListener("focusout",Se),N.removeAttribute("data-hot")}},[b]);const j=Math.max(1,Hi(typeof i=="number"?i:Array.isArray(i)?i.length:1,1)),[L,B]=w.useState(()=>Math.min(j-1,Math.max(0,Hi(r,j-1)))),[W,D]=w.useState(j),[U,K]=w.useState(null),[G,O]=w.useState(!1),[F,Z]=w.useState(null),[C,V]=w.useState(""),[$,q]=w.useState(!1);W!==j&&(j>W&&(B(j-1),K(null),O(!1)),D(j));const Q=Math.min(j-1,Math.max(0,Hi(n,L))),be=N=>{const ie=Math.min(j-1,Math.max(0,N));ie!==Q&&(n===void 0&&B(ie),o==null||o(ie),z(`Version ${bt(ie+1)} of ${bt(j)}`))},[we,E]=w.useState(""),z=N=>E(ie=>ie===N?`${N} `:N),[Y,ce]=w.useState(0);w.useEffect(()=>{if(!Y)return;const N=window.setTimeout(()=>ce(0),1600);return()=>window.clearTimeout(N)},[Y]);const he=()=>{var N;try{t!==void 0&&((N=navigator.clipboard)==null||N.writeText(t).catch(()=>{}))}catch{}l==null||l(t),ce(Date.now()),z("Copied")},[He,fi]=w.useState(0),ue=()=>{fi(N=>N+1),c==null||c(),z("Regenerating")},mi=()=>{if(U==="up"){K(null),f==null||f(null);return}K("up"),O(!1),f==null||f("up"),z("Marked as good response")},gi=()=>{if(U==="down"){K(null),O(!1),f==null||f(null);return}K("down"),O(!0),q(!1),Z(null),V(""),f==null||f("down"),z("Marked as bad response. Tell us what went wrong below")},Ut=()=>{!F||$||(f==null||f("down",F==="Other"?C.trim()||"Other":F),q(!0),z("Thanks for the feedback"))};w.useEffect(()=>{if(!$)return;const N=window.setTimeout(()=>O(!1),Bo()?1200:1500);return()=>window.clearTimeout(N)},[$]);const Ft=w.useRef(null),qt=()=>{var N;O(!1),(N=Ft.current)==null||N.focus()},[vt,Ht]=w.useState(!1),Me=A??vt,Wt=t?t.trim().split(/\s+/).length:0,ne=typeof g=="number"&&g>0?g:Math.max(2600,Wt*380);w.useEffect(()=>{if(A!==void 0||!vt)return;const N=window.setTimeout(()=>{Ht(!1),d==null||d(!1),z("Finished reading")},ne);return()=>window.clearTimeout(N)},[vt,A,ne]);const St=()=>{const N=!Me;A===void 0&&Ht(N),d==null||d(N),z(N?"Reading aloud":"Stopped reading")},ae=!!Y||G||Me||p,ze=N=>a.jsxs("span",{className:"ui-mac__item","data-flash":N.flash?"":void 0,children:[a.jsx("button",{ref:N.refEl,type:"button",className:`ui-mac__btn ui-mac__btn--${N.key}`,"aria-label":N.labelText,"aria-pressed":N.pressed,"aria-expanded":N.expanded,"aria-controls":N.controls,onClick:N.onClick,...N.extra,children:N.children}),a.jsx("span",{className:"ui-mac__tip","aria-hidden":"true",children:a.jsx(si,{id:N.tip,children:N.tip})})]},N.key),Te=_.map(N=>N==="copy"?ze({key:"copy",tip:Y?"Copied":"Copy",labelText:Y?"Copied":"Copy message",onClick:he,flash:!!Y,extra:{"data-done":Y?"":void 0},children:a.jsxs("span",{className:"ui-mac__icon ui-mac__morph",children:[a.jsx("span",{className:"ui-mac__layer","data-on":Y?void 0:"",children:a.jsx(Ue,{d:Fe.copy,solid:!0})}),a.jsx("span",{className:"ui-mac__layer ui-mac__layer--check","data-on":Y?"":void 0,children:a.jsx(Ue,{d:Fe.check,solid:!0})})]})}):N==="regenerate"?a.jsxs("span",{className:"ui-mac__regen",children:[ze({key:"regenerate",tip:p?"Writing…":"Regenerate",labelText:"Regenerate response",onClick:ue,extra:{"data-busy":p?"":void 0},children:a.jsx("span",{className:"ui-mac__icon",children:a.jsx("span",{className:"ui-mac__spin","data-spin":He?"":void 0,children:a.jsx(Ue,{d:Fe.redo})},He)})}),a.jsx("span",{className:"ui-mac__versions","data-open":j>1?"":void 0,inert:j<2,children:a.jsxs("span",{className:"ui-mac__versions-clip",role:"group","aria-label":"Versions",children:[a.jsx("button",{type:"button",className:"ui-mac__step","data-dir":"prev","aria-label":"Previous version",disabled:Q===0,onClick:()=>be(Q-1),children:a.jsx(Ue,{d:Fe.next,solid:!0})}),a.jsxs("span",{className:"ui-mac__count","aria-label":`Version ${bt(Q+1)} of ${bt(j)}`,children:[a.jsx(si,{id:String(Q),className:"ui-mac__count-now",children:bt(Q+1)}),a.jsx("span",{"aria-hidden":"true",children:"/"}),a.jsx(si,{id:String(j),children:bt(j)})]}),a.jsx("button",{type:"button",className:"ui-mac__step","data-dir":"next","aria-label":"Next version",disabled:Q>=j-1,onClick:()=>be(Q+1),children:a.jsx(Ue,{d:Fe.next,solid:!0})})]})})]},"regenerate"):N==="feedback"?a.jsxs(w.Fragment,{children:[ze({key:"up",tip:U==="up"?"Thanks!":"Good response",labelText:"Good response",pressed:U==="up",onClick:mi,children:a.jsx("span",{className:"ui-mac__icon ui-mac__thumb",children:a.jsx(Ue,{d:Fe.thumb,solid:!0})})}),ze({key:"down",tip:"Bad response",labelText:"Bad response",pressed:U==="down",expanded:G,controls:`${k}-feedback`,onClick:gi,refEl:Ft,children:a.jsx("span",{className:"ui-mac__icon ui-mac__thumb",children:a.jsx(Ue,{d:Fe.thumb,solid:!0})})})]},"feedback"):ze({key:"speak",tip:Me?"Stop":"Read aloud",labelText:Me?"Stop reading":"Read aloud",pressed:Me,onClick:St,children:a.jsxs("span",{className:"ui-mac__icon ui-mac__morph",children:[a.jsx("span",{className:"ui-mac__layer","data-on":Me?void 0:"",children:a.jsx(Uo,{})}),a.jsxs("span",{className:"ui-mac__layer ui-mac__eq","data-on":Me?"":void 0,children:[a.jsx("i",{}),a.jsx("i",{}),a.jsx("i",{}),a.jsx("i",{})]})]})})),Ve=N=>{N.key==="Escape"&&(N.stopPropagation(),qt())};return a.jsxs("div",{ref:y,className:["ui-mac",S].filter(Boolean).join(" "),"data-quiet":b?"":void 0,"data-active":ae?"":void 0,children:[a.jsx("style",{href:"ui-message-actions-clean",precedence:"default",children:Wo}),a.jsx("div",{className:"ui-mac__bar",role:"group","aria-label":v,children:Te}),_.includes("feedback")&&a.jsx("div",{id:`${k}-feedback`,className:"ui-mac__fold","data-open":G?"":void 0,inert:!G,children:a.jsx("div",{className:"ui-mac__clip",children:a.jsxs("div",{className:"ui-mac__panel",role:"group","aria-labelledby":`${k}-ask`,onKeyDown:Ve,children:[a.jsxs("div",{className:"ui-mac__panel-head",children:[a.jsx("span",{id:`${k}-ask`,className:"ui-mac__ask",children:"What went wrong?"}),a.jsx("button",{type:"button",className:"ui-mac__close","aria-label":"Close feedback",onClick:qt,children:a.jsx(Ue,{d:Fe.close})})]}),a.jsxs("div",{className:"ui-mac__chips",children:[(Array.isArray(h)?h:[]).map((N,ie)=>a.jsx("button",{type:"button",className:"ui-mac__chip","aria-pressed":F===N,disabled:$,onClick:()=>Z(F===N?null:N),title:N,dir:"auto",children:N},`${N}-${ie}`)),a.jsx("button",{type:"button",className:"ui-mac__send","data-sent":$?"":void 0,disabled:!F,"aria-disabled":$||void 0,onClick:Ut,children:a.jsx(si,{id:$?"sent":"send",children:$?a.jsxs(a.Fragment,{children:[a.jsx(Ue,{d:Fe.tick}),"Thanks!"]}):"Send"})})]}),Array.isArray(h)&&h.includes("Other")&&a.jsx("div",{className:"ui-mac__fold","data-open":F==="Other"&&!$?"":void 0,inert:F!=="Other"||$,children:a.jsx("div",{className:"ui-mac__clip",children:a.jsx("input",{className:"ui-mac__input",value:C,placeholder:"Tell us more (optional)",dir:"auto","aria-label":"What went wrong, in your words",onChange:N=>V(N.target.value),onKeyDown:N=>{N.key==="Enter"&&Ut()}})})})]})})}),a.jsx("span",{className:"ui-mac__sr","aria-live":"polite",children:we})]})}const Wo=`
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
`,gr=["Thinking","Searching the web","Reading sources","Writing response"],Go=Array.from({length:8},(t,e)=>e),Zo=t=>{if(t<60)return`${t}s`;const e=Math.floor(t/60);if(e<60)return`${e}m ${t%60}s`;const i=Math.floor(e/60);return i<24?`${i}h ${String(e%60).padStart(2,"0")}m`:`${Math.floor(i/24)}d ${i%24}h`};function Yo({phases:t=gr,interval:e=2200,phase:i,loop:n=!1,done:r=!1,doneLabel:o=f=>`Thought for ${Zo(f)}`,size:l="md",variant:c="pill",className:p}){const f=Array.isArray(t)?t.map($=>String($??"")):[],h=f.length?f:gr.slice(0,1),d=Number.isFinite(e)&&e>0?Math.max(e,200):2200,[A,g]=w.useState(0),[b,v]=w.useState(()=>Date.now()),[S,k]=w.useState(null),_=S??Math.max(1,Math.round((Date.now()-b)/1e3));r&&S===null&&k(_),!r&&S!==null&&(k(null),v(Date.now()),g(0)),w.useEffect(()=>{if(r||i!==void 0&&Number.isFinite(i)||h.length<2)return;const $=window.setInterval(()=>{g(q=>q+1<h.length?q+1:n?0:q)},d);return()=>window.clearInterval($)},[r,i,h.length,d,n]);const y=i!==void 0&&Number.isFinite(i)?Math.floor(i):A,j=Math.min(Math.max(y,0),Math.max(h.length-1,0)),L=String((r?typeof o=="function"?o(_):o:h[j])??""),[B,W]=w.useState({key:0,text:L}),[D,U]=w.useState(null);L!==B.text&&(U(B),W({key:B.key+1,text:L}));const K=w.useRef(null),G=w.useRef(null),O=w.useRef(null),F=w.useRef(!1),C=w.useRef(r).current&&r&&B.key===0,V=w.useRef(()=>{});return V.current=()=>{const $=K.current,q=G.current,Q=O.current;if(!$||!q||!Q)return;const be=Q.scrollWidth+1,we=$.parentElement,E={width:q.style.width,transition:q.style.transition};q.style.transition="none",q.style.width=`${be}px`;const z=we?getComputedStyle(we):null,Y=we&&z?we.clientWidth-parseFloat(z.paddingLeft)-parseFloat(z.paddingRight):0,ce=we?Math.floor(Y-($.offsetWidth-q.offsetWidth)):be;q.style.width=E.width,q.getBoundingClientRect(),q.style.transition=E.transition;const he=ce>0&&be>ce;$.toggleAttribute("data-cut",he),q.style.width=`${he?ce:be}px`},w.useLayoutEffect(()=>{const $=G.current;!$||C||(F.current||($.style.transition="none"),V.current(),F.current||($.getBoundingClientRect(),$.style.transition="",F.current=!0))},[B.key,C]),w.useEffect(()=>{var Q;const $=(Q=K.current)==null?void 0:Q.parentElement;if(C||!$||typeof ResizeObserver>"u")return;const q=new ResizeObserver(()=>V.current());return q.observe($),()=>q.disconnect()},[C]),a.jsxs("span",{ref:K,className:["ui-tlc",p].filter(Boolean).join(" "),"data-size":l,"data-variant":c,"data-done":r||void 0,"data-still":C||void 0,role:"status","aria-live":"polite",children:[a.jsx("style",{href:"ui-thinking-loader-clean",precedence:"default",children:Vo}),a.jsxs("span",{className:"ui-tlc__icon","aria-hidden":"true",children:[a.jsx("svg",{className:"ui-tlc__spinner",viewBox:"0 0 16 16",children:Go.map($=>a.jsx("line",{x1:"8",y1:"1.75",x2:"8",y2:"4.75",transform:`rotate(${$*45} 8 8)`,style:{animationDelay:`${($-8)*100}ms`}},$))}),a.jsx("svg",{className:"ui-tlc__check",viewBox:"0 0 16 16",children:a.jsx("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9",pathLength:1})})]}),a.jsxs("span",{ref:G,className:"ui-tlc__text",children:[D&&a.jsx("span",{className:"ui-tlc__label ui-tlc__label--out","aria-hidden":"true",dir:"auto",onAnimationEnd:()=>U(null),children:D.text},D.key),a.jsx("span",{ref:O,className:["ui-tlc__label",B.key>0&&"ui-tlc__label--in",!r&&"ui-tlc__shine"].filter(Boolean).join(" "),"data-text":B.text,title:B.text,dir:"auto",children:B.text},B.key)]})]})}const Vo=`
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
`;function Xo({name:t,summary:e,icon:i,status:n,args:r,result:o,error:l,startedAt:c,duration:p,defaultOpen:f=!1,open:h,onOpenChange:d,openOnError:A=!0,onRetry:g,maxCodeHeight:b=220,className:v}){const S=w.useId(),[k,_]=w.useState(f),y=h??k,j=O=>{h===void 0&&_(O),d==null||d(O)},[L,B]=w.useState(n),[W,D]=w.useState(!1);n!==L&&(B(n),h===void 0&&A&&(n==="error"&&!k?(_(!0),D(!0)):L==="error"&&W&&(_(!1),D(!1))));const U=tl(n==="running",c,!1),K=n==="running"?U??0:p??U,G=n==="running"?`${t} running`:n==="success"?`${t} finished`:`${t} failed${l?`: ${l}`:""}`;return a.jsxs("div",{className:["ui-tclc",v].filter(Boolean).join(" "),"data-status":n,"data-open":y||void 0,children:[a.jsx("style",{href:"ui-tool-call-clean",precedence:"default",children:ol}),a.jsx("span",{className:"ui-tclc-sr",role:"status","aria-live":"polite",children:G}),a.jsxs("button",{type:"button",className:"ui-tclc__head","aria-expanded":y,"aria-controls":`${S}-body`,onClick:()=>{D(!1),j(!y)},children:[a.jsx("span",{className:"ui-tclc__icon","aria-hidden":"true",children:i??a.jsx(el,{})}),a.jsxs("span",{className:"ui-tclc__main",children:[a.jsx("code",{className:"ui-tclc__name",title:t,children:t}),e!=null&&a.jsx("span",{className:"ui-tclc__summary",dir:"auto",title:typeof e=="string"?e:void 0,children:e})]}),a.jsxs("span",{className:"ui-tclc__status",children:[n==="running"&&a.jsx(Qo,{}),n==="success"&&a.jsxs("svg",{className:"ui-tclc__ok",viewBox:"0 0 16 16","aria-hidden":"true",children:[a.jsx("circle",{cx:"8",cy:"8",r:"7"}),a.jsx("path",{d:"M5.1 8.2 7.1 10.1 10.9 6",pathLength:1})]}),n==="error"&&a.jsx(_r,{}),a.jsx("span",{className:"ui-tclc__time",children:n==="error"?"Failed":K!=null?il(K,n==="running"):null})]},n),a.jsx(Jo,{})]}),a.jsx("div",{className:"ui-tclc__body",id:`${S}-body`,inert:!y,children:a.jsx("div",{className:"ui-tclc__clip",children:a.jsxs("div",{className:"ui-tclc__sections",children:[n==="error"&&a.jsxs("div",{className:"ui-tclc__error",children:[a.jsx(_r,{}),a.jsx("p",{className:"ui-tclc__error-text",dir:"auto",children:l??"The tool call failed."}),g&&a.jsxs("button",{type:"button",className:"ui-tclc__retry",onClick:g,children:[a.jsxs("svg",{viewBox:"0 0 16 16","aria-hidden":"true",children:[a.jsx("path",{d:"M2.75 8a5.25 5.25 0 1 0 1.6-3.77"}),a.jsx("path",{d:"M2.5 2.5v2.75h2.75"})]}),"Retry"]})]}),r!==void 0&&a.jsx(br,{label:"Arguments",value:r,cap:b}),o!==void 0?a.jsx(br,{label:"Result",value:o,cap:b}):n==="running"?a.jsxs("div",{className:"ui-tclc__section",children:[a.jsx("div",{className:"ui-tclc__section-head",children:a.jsx("span",{className:"ui-tclc__label",children:"Result"})}),a.jsx("p",{className:"ui-tclc__pending",children:"Waiting for result…"})]}):null,r===void 0&&o===void 0&&n==="success"&&a.jsx("p",{className:"ui-tclc__pending",children:"No arguments or result."})]})})})]})}const xr=640;function br({label:t,value:e,cap:i}){const{text:n,json:r}=nl(e),o=w.useRef(null),[l,c]=w.useState(!1),[p,f]=w.useState(0);w.useLayoutEffect(()=>{const d=o.current,A=d==null?void 0:d.firstElementChild;if(!d||!A)return;const g=()=>f(d.scrollHeight);g();const b=new ResizeObserver(g);return b.observe(A),()=>b.disconnect()},[n]);const h=p>i+24;return a.jsxs("div",{className:"ui-tclc__section",children:[a.jsxs("div",{className:"ui-tclc__section-head",children:[a.jsx("span",{className:"ui-tclc__label",children:t}),a.jsx(Ko,{text:n,label:t.toLowerCase()})]}),a.jsx("pre",{ref:o,className:"ui-tclc__code","data-capped":h&&!l||void 0,"data-scroll":h&&l&&p>xr||void 0,style:h?{maxHeight:l?Math.min(p,xr):i}:void 0,children:a.jsx("code",{children:r?al(n):n})}),h&&a.jsx("button",{type:"button",className:"ui-tclc__more","aria-expanded":l,onClick:()=>c(!l),children:l?"Show less":"Show all"})]})}function Ko({text:t,label:e}){const[i,n]=w.useState(!1);return w.useEffect(()=>{if(!i)return;const r=window.setTimeout(()=>n(!1),1400);return()=>window.clearTimeout(r)},[i]),a.jsxs("button",{type:"button",className:"ui-tclc__copy","data-copied":i||void 0,"aria-label":i?"Copied":`Copy ${e}`,title:i?"Copied":`Copy ${e}`,onClick:()=>sl(t).then(r=>r&&n(!0)),children:[a.jsxs("svg",{className:"ui-tclc__copy-icon",viewBox:"0 0 16 16","aria-hidden":"true",children:[a.jsx("rect",{x:"5.5",y:"5.5",width:"8.5",height:"8.5",rx:"2"}),a.jsx("path",{d:"M10.5 3.75v-.25A1.5 1.5 0 0 0 9 2H3.5A1.5 1.5 0 0 0 2 3.5V9a1.5 1.5 0 0 0 1.5 1.5h.25"})]}),a.jsx("svg",{className:"ui-tclc__copy-done",viewBox:"0 0 16 16","aria-hidden":"true",children:a.jsx("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9",pathLength:1})})]})}function Qo(){return a.jsxs("svg",{className:"ui-tclc__spinner",viewBox:"0 0 16 16","aria-hidden":"true",children:[a.jsx("circle",{cx:"8",cy:"8",r:"6"}),a.jsx("path",{d:"M8 2a6 6 0 0 1 6 6"})]})}function _r(){return a.jsxs("svg",{className:"ui-tclc__err",viewBox:"0 0 16 16","aria-hidden":"true",children:[a.jsx("circle",{cx:"8",cy:"8",r:"7"}),a.jsx("path",{d:"M8 4.9v3.5M8 10.9v.1"})]})}function Jo(){return a.jsx("svg",{className:"ui-tclc__chevron",viewBox:"0 0 12 12","aria-hidden":"true",children:a.jsx("path",{d:"M3.5 5.25 6 7.75l2.5-2.5"})})}function el(){return a.jsx("svg",{viewBox:"0 0 16 16",children:a.jsx("path",{d:"M10.2 2.4a3.5 3.5 0 0 0-4.3 4.6L2.6 10.3a1.4 1.4 0 0 0 2 2L7.9 9a3.5 3.5 0 0 0 4.6-4.3l-2 2-1.6-.4-.4-1.6 1.7-2.3Z"})})}function tl(t,e,i){const n=w.useRef(null),r=w.useRef(0),[o,l]=w.useState(null);return w.useEffect(()=>{if(!t){n.current!==null&&(r.current+=Date.now()-n.current,n.current=null,l(r.current));return}r.current=0,n.current=e??Date.now();const c=()=>l(r.current+Date.now()-(n.current??Date.now()));c();const p=window.setInterval(c,100);return()=>window.clearInterval(p)},[t,e,i]),o}function il(t,e){if(!e&&t<1e3)return`${Math.max(1,Math.round(t))}ms`;if(t<6e4)return`${(Math.floor(t/100)/10).toFixed(1)}s`;const i=Math.floor(t/1e3);if(i<3600)return`${Math.floor(i/60)}m ${String(i%60).padStart(2,"0")}s`;const n=Math.floor(i/3600);return n<24?`${n}h ${String(Math.floor(i/60)%60).padStart(2,"0")}m`:`${Math.floor(n/24)}d ${n%24}h`}function nl(t){if(typeof t=="string"){const e=t.trim();if(e.startsWith("{")||e.startsWith("["))try{return{text:JSON.stringify(JSON.parse(e),null,2),json:!0}}catch{}return{text:t,json:!1}}try{const e=JSON.stringify(t,null,2);return e===void 0?{text:String(t),json:!1}:{text:e,json:!0}}catch{return{text:String(t),json:!1}}}const rl=/("(?:[^"\\]|\\.)*")(\s*:)?|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/g;function al(t){const e=[],i=new RegExp(rl.source,"g");let n=0,r;for(;r=i.exec(t);){if(r.index>n&&e.push(t.slice(n,r.index)),r[1]&&r[2])e.push(a.jsx("span",{className:"ui-tclc__t-key",children:r[1]},r.index),r[2]);else{const o=r[1]?"str":/^[tfn]/.test(r[0])?"lit":"num";e.push(a.jsx("span",{className:`ui-tclc__t-${o}`,children:r[0]},r.index))}n=r.index+r[0].length}return n<t.length&&e.push(t.slice(n)),e}async function sl(t){try{return await navigator.clipboard.writeText(t),!0}catch{const e=document.createElement("textarea");e.value=t,e.style.cssText="position:fixed;opacity:0",document.body.appendChild(e),e.select();const i=document.execCommand("copy");return e.remove(),i}}const ol=`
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
`,Hr=["帮我打开 Hacker News 挑 3 条有意思的新闻","在沙箱里写个 Python 脚本算算今年还剩几天","设个 10 分钟后的提醒，喊我起来活动一下"],ll=[{icon:"terminal",title:"自带 Docker 小黑屋",desc:"每个对话都有独立沙箱，写脚本、改文件、跑测试随便折腾，搞炸了也不会波及你的本机。"},{icon:"browser",title:"会自己上网，随时让你抢方向盘",desc:"内置云端浏览器，翻文档、点按钮自己来；撞见登录或验证码时，点「接管浏览器」你来过关，完事再交还。"},{icon:"clock",title:"长了记性，还揣着小闹钟",desc:"聊多了会悄悄记住你的偏好，也能定一次性或周期任务——到点自动开工，关了网页照样给你办妥。"},{icon:"search",title:"顺手搜全网，拒绝一本正经胡说",desc:"拿不准的新鲜事直接联网查，查完再开口，省得你替我二次核对。"}],cl=new Intl.DateTimeFormat("zh-CN",{dateStyle:"short",timeStyle:"short"});function ul({hasSessions:t,disabled:e,onCreate:i,onPick:n}){return a.jsxs("section",{className:"overview",children:[a.jsx("img",{src:"/favicon.svg",alt:"",width:"48",height:"48"}),a.jsx("h2",{children:"嗨，我是 Swift"}),a.jsx("p",{className:"lead",children:"不只是陪聊的对话框——我自带代码沙箱、云端浏览器，还长了记性和小闹钟，随时准备替你跑腿。"}),a.jsx("div",{className:"cap-grid",children:ll.map(r=>a.jsxs("article",{className:"cap-card",children:[a.jsxs("div",{className:"cap-head",children:[a.jsx(re,{name:r.icon}),a.jsx("h3",{children:r.title})]}),a.jsx("p",{children:r.desc})]},r.title))}),a.jsxs("div",{className:"overview-cta",children:[a.jsx(H,{size:"lg",icon:a.jsx(re,{name:"plus"}),disabled:e,onClick:i,children:"新建一个对话"}),a.jsx("p",{children:t?"从左侧挑一位老搭档继续，或者直接在下面发一句话开新坑。":"还没建对话？点上面按钮，或者直接发一句话，我顺手帮你建好。"})]}),a.jsx("div",{className:"welcome-ideas",children:Hr.map(r=>a.jsxs("button",{disabled:e,onClick:()=>n(r),children:[r,a.jsx(re,{name:"arrow"})]},r))})]})}function pl({messages:t,pending:e}){var r;const i=t.findLast(o=>o.type==="answer"),n=e&&((r=t.at(-1))==null?void 0:r.type)==="tool_call"&&t.at(-1).result===void 0;return a.jsxs("div",{className:"messages","aria-live":"polite",children:[t.map((o,l)=>{var p;const c=a.jsx("time",{dateTime:new Date(o.at).toISOString(),children:cl.format(o.at)});if(o.type==="user")return a.jsxs("article",{className:"user",children:[o.source==="cron"&&a.jsx("small",{children:"定时任务"}),a.jsx("p",{children:o.content}),o.failed&&a.jsx("span",{role:"alert",children:"未发送 · "}),c]},l);if(o.type==="tool_call"||o.type==="tool_result"){const f=(p=o.result)==null?void 0:p.startsWith("ERROR:");return o.result===void 0&&!(n&&l===t.length-1)?a.jsxs("details",{children:[a.jsxs("summary",{children:[o.name," · 暂无结果"]}),a.jsx("pre",{children:o.args})]},l):a.jsx(Xo,{name:o.name,args:o.args,startedAt:o.at,duration:o.duration,status:f?"error":o.result===void 0?"running":"success",error:f?o.result:void 0,result:f?void 0:o.result},l)}return o.type==="error"?a.jsx("div",{role:"alert",children:o.content},l):a.jsxs("article",{"data-ui-message":"",className:"answer",children:[a.jsx("img",{width:"28",height:"28",src:"/favicon.svg",alt:"Agent"}),a.jsxs("div",{children:[a.jsx("div",{className:"md",dangerouslySetInnerHTML:{__html:No(o.content||"（空回复）")}}),a.jsxs("div",{className:"meta",children:[o===i&&c,a.jsx(Ho,{text:o.content,actions:["copy"],label:"消息操作"})]})]})]},l)}),e&&!n&&a.jsx(Yo,{variant:"plain",phases:["正在处理"]})]})}function fl(){const{sessions:t,active:e,loading:i,creating:n,notice:r,select:o,create:l,remove:c,send:p,stop:f}=Ea(),[h,d]=w.useState(""),[A,g]=w.useState(""),[b,v]=w.useState(!1),[S,k]=w.useState(""),[_,y]=w.useState(""),j=w.useRef(null),L=w.useRef(null),B=(e==null?void 0:e.messages)||[],W=e==null?void 0:e.pending,D=i||n||W;w.useEffect(()=>{function O(F){var Z,C;F.key!=="Escape"||j.current.open||(A?g(""):b?v(!1):(h==="preview"||(C=(Z=F.target).closest)!=null&&C.call(Z,"#browser-panel"))&&d(""))}return window.addEventListener("keydown",O),()=>window.removeEventListener("keydown",O)},[A,b,h]),w.useLayoutEffect(()=>{L.current.scrollTop=L.current.scrollHeight},[e,B.length,W]),w.useEffect(()=>{(!e||h==="preview"&&!e.frame)&&d("")},[e,e==null?void 0:e.frame,h]);function U(){k(""),j.current.querySelector("form").reset(),j.current.showModal()}async function K(O){O.preventDefault();const F=new FormData(O.currentTarget).get("name").trim();if(!F)return k("请输入名称");try{await l(F),d(""),v(!1),y(""),j.current.close()}catch(Z){k(Z.message)}}function G(O){D||!O.trim()||(e||d(""),p(O.trim()),y(""))}return a.jsxs("div",{className:"workspace",children:[a.jsxs("aside",{className:"sidebar"+(b?" open":""),children:[a.jsx(Aa,{onHome:()=>{o(null),d(""),v(!1)}}),a.jsx(H,{size:"lg",icon:a.jsx(re,{name:"plus"}),disabled:i||n,onClick:U,children:"新对话"}),a.jsx("small",{children:"我的对话"}),a.jsx("nav",{"aria-label":"会话列表",children:t.map(O=>a.jsxs("div",{className:e===O?"selected":"",children:[a.jsxs("button",{className:"pick",title:O.title,"aria-current":e===O,onClick:()=>{e!==O&&(o(O),d(""),y("")),v(!1)},children:[a.jsx(re,{name:"chat"}),a.jsx("span",{children:O.title})]}),a.jsx(H,{variant:"ghost",size:"sm","aria-label":"删除 "+O.title,icon:a.jsx(re,{name:"delete"}),onClick:()=>{confirm("确定删除「"+O.title+"」及其聊天记录？")&&(e===O&&d(""),c(O))}})]},O.id))}),a.jsxs("footer",{children:[a.jsx(re,{name:"user"}),a.jsx("span",{children:Wi.name()}),a.jsx(H,{variant:"ghost","aria-label":"退出登录",title:"退出登录",icon:a.jsx(re,{name:"logout"}),onClick:()=>{Wi.clear(),location.replace("/login")}})]})]}),b&&a.jsx("button",{className:"scrim","aria-label":"收起侧栏",onClick:()=>v(!1)}),a.jsxs("main",{id:"main",children:[a.jsxs("header",{children:[a.jsx("button",{className:"menu","aria-label":"打开侧栏","aria-expanded":b,onClick:()=>v(!0),children:a.jsx(re,{name:"menu"})}),a.jsx("h1",{children:e?e.title:"Swift 概览"}),a.jsx(H,{className:"hdr-icon-mobile",variant:"ghost","aria-label":"定时任务",title:"定时任务",icon:a.jsx(re,{name:"clock"}),onClick:()=>g("tasks"),children:"定时"}),a.jsx(H,{className:"hdr-icon-mobile",variant:"ghost","aria-label":"长期记忆",title:"长期记忆",icon:a.jsx(re,{name:"memory"}),onClick:()=>g("memories"),children:"记忆"}),e&&!h&&e.frame&&a.jsx(H,{variant:"ghost",onClick:()=>d("preview"),children:"查看浏览器"}),e&&!h&&a.jsx(H,{className:"hdr-icon-mobile",variant:"secondary",disabled:i,"aria-label":"接管浏览器",title:"接管浏览器",icon:a.jsx(re,{name:"browser"}),onClick:()=>d("control"),children:"接管浏览器"})]}),a.jsx("div",{className:"scroll",ref:L,children:i?a.jsx("p",{role:"status",children:"正在加载对话…"}):e?B.length?a.jsx(pl,{messages:B,pending:W},e.id):a.jsxs("section",{className:"welcome",children:[a.jsx("img",{src:"/favicon.svg",alt:"",width:"46",height:"46"}),a.jsx("h2",{children:"今天想做什么？"}),a.jsx("div",{className:"welcome-ideas",children:Hr.map(O=>a.jsxs("button",{disabled:D,onClick:()=>G(O),children:[O,a.jsx(re,{name:"arrow"})]},O))})]}):a.jsx(ul,{hasSessions:t.length>0,disabled:D,onCreate:U,onPick:G})}),a.jsxs("div",{className:"dock",children:[(r||(e==null?void 0:e.disconnected))&&a.jsx("p",{role:"alert",children:r||"连接断开，正在重连…"}),a.jsxs("form",{className:"composer",onSubmit:O=>{O.preventDefault(),G(_)},children:[a.jsx("textarea",{"aria-label":"输入消息",rows:1,placeholder:e?"给 Agent 发送消息…":"随便说一句，立即开启一个新对话…",value:_,disabled:!!D,onChange:O=>y(O.target.value),onKeyDown:O=>{O.key==="Enter"&&!O.shiftKey&&!O.nativeEvent.isComposing&&(O.preventDefault(),G(_))}}),W?a.jsx(H,{size:"lg","aria-label":"停止",onClick:f,icon:a.jsx("span",{className:"stop"})},"stop"):a.jsx(H,{size:"lg",type:"submit",disabled:D||!_.trim(),"aria-label":"发送",icon:a.jsx(re,{name:"up"})},"send")]})]})]}),e&&h&&(h!=="preview"||e.frame)&&a.jsx(Do,{botId:e.id,mode:h,setMode:d,frame:e.frame},e.id),A&&a.jsx($o,{tab:A,setTab:g,onClose:()=>g(""),sessions:t,activeId:(e==null?void 0:e.id)||""}),a.jsx("dialog",{ref:j,"aria-labelledby":"dialog-title",children:a.jsxs("form",{onSubmit:K,children:[a.jsx("h2",{id:"dialog-title",children:"新建对话"}),a.jsx(ja,{name:"name",required:!0,maxLength:64,label:"Bot 名称",autoComplete:"off",placeholder:"例如：Go 助手",error:S}),a.jsxs("div",{children:[a.jsx(H,{variant:"secondary",disabled:n,onClick:()=>j.current.close(),children:"取消"}),a.jsx(H,{type:"submit",loading:n,children:"创建"})]})]})})]})}export{fl as default};
