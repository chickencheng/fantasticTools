const starryScrollCSS=`@media (forced-colors:none){
:host::-webkit-scrollbar,
*::-webkit-scrollbar{width:8px!important;height:8px!important;background:transparent!important;box-shadow:none!important}
:host::-webkit-scrollbar-button,
*::-webkit-scrollbar-button{display:none!important;width:0!important;height:0!important}
:host::-webkit-scrollbar-track,
*::-webkit-scrollbar-track{background:transparent!important;border:0!important;box-shadow:none!important}
:host::-webkit-scrollbar-track-piece,
*::-webkit-scrollbar-track-piece{background:transparent!important;border:0!important}
:host::-webkit-scrollbar-corner,
*::-webkit-scrollbar-corner{background:transparent!important;border:0!important}
:host::-webkit-scrollbar-thumb,
*::-webkit-scrollbar-thumb{border:2px solid transparent!important;background:color-mix(in srgb,var(--orbit-secondary,#a7aed1) 32%,transparent) padding-box!important;border-radius:10px!important;box-shadow:none!important;min-height:24px;min-width:24px}
:host::-webkit-scrollbar-thumb:hover,
*::-webkit-scrollbar-thumb:hover{border-width:1px!important;background-color:color-mix(in srgb,var(--orbit-primary,#99b9ea) 65%,transparent)!important}
:host::-webkit-scrollbar-thumb:active,
*::-webkit-scrollbar-thumb:active{background-color:var(--orbit-primary,#99b9ea)!important}
}
`
const {requestUrl,getIcon,getIconIds,Menu,Plugin,ItemView,PluginSettingTab,Setting,Notice,TFile,TFolder,Modal,FuzzySuggestModal,normalizePath}=require('obsidian')
const skin="\n*{box-sizing:border-box}:host{margin:0;background:#f6f6fa;color:#2c2b40;font:14px \"Segoe UI\",\"Microsoft YaHei\",sans-serif}main{width:min(1120px,92%);margin:auto;padding:25px 0 50px}header,.row,nav,button,label,a{display:flex;align-items:center;gap:12px}header,.row{justify-content:space-between}header{margin-bottom:22px}strong{font-size:17px}button,input,textarea{font:inherit;color:inherit}button,a{border:0;background:none;cursor:pointer;text-decoration:none;color:inherit}svg{width:19px;height:19px;flex:none}.logo{width:28px;height:34px}small,time,.muted{color:#85849a;font-size:13px}header button{background:white;border:1px solid #e5e4ed;border-radius:10px;padding:9px 14px;color:#797890;width:235px}kbd{margin-left:auto;font:12px Arial;background:#f4f3f9;padding:3px 6px;border-radius:4px}\n.hero{position:relative;overflow:hidden;border-radius:22px;background:#deddf8;padding:40px 44px;height:213px}.hero>svg{position:absolute;inset:0;width:100%;height:100%}.intro{position:relative;color:#363153}.date{font-size:14px;letter-spacing:1px}h1{font-size:36px;letter-spacing:2px;margin:14px 0 9px}.intro p{margin:0;color:#696585;letter-spacing:1px}\nnav{margin:18px 0;display:grid;grid-template-columns:repeat(5,1fr);gap:14px}nav a,section{background:white;border-radius:17px;border:1px solid #eae9f1;box-shadow:0 3px 9px #30225903}nav a{padding:16px;font-weight:600;transition:.2s}nav a:hover{transform:translateY(-3px);box-shadow:0 6px 15px #49397612}i{display:grid;place-items:center;width:38px;height:38px;border-radius:12px;background:#efebff;color:#7855cd}nav a>svg{margin-left:auto;width:15px;color:#aaa8bb}.grid{display:grid;grid-template-columns:1.1fr 1fr;gap:18px}section{padding:22px 25px;min-width:0}h2{display:flex;gap:10px;align-items:center;font-size:18px;margin:0}h2 svg,.accent{color:#795bd2}.pill{background:#f1edfc;color:#7356c6;padding:4px 10px;border-radius:20px;font-size:12px}label,article a{min-height:46px;border-bottom:1px solid #f1f0f6}label span,article a span{flex:1}label{cursor:pointer}input[type=checkbox]{appearance:none;width:17px;height:17px;border:1.5px solid #c9c6d9;border-radius:5px;margin:0;cursor:pointer}input:checked{background:#9175db;border-color:#9175db}input:checked:before{content:'✓';color:white;display:block;text-align:center;line-height:14px}input:checked+span{text-decoration:line-through;color:#a2a0b1}.list,article{margin-top:10px}.add{padding:13px 0 0;color:#817599}textarea{resize:none;width:100%;height:106px;border:none;background:none;outline:none;line-height:1.8}.paper{background:#f8f7fc;border:1px solid #eeedf6;border-radius:12px;margin-top:18px;padding:13px 15px 10px}.save{color:white;background:#795bd2;border-radius:9px;padding:8px 17px}.save:hover{background:#6746c4}.paper:focus-within{border-color:#bdadef}article a:last-child{border:0}article a:hover,button:hover{color:#795bd2}article svg{color:#9287b4}.note{padding:14px 0;border-bottom:1px solid #f1f0f6;line-height:1.7;overflow-wrap:anywhere}.note small{display:block;margin-top:5px}.note:last-child{border:none;padding-bottom:0}dialog{border:none;border-radius:16px;width:min(420px,90%);padding:24px;color:inherit}dialog::backdrop{background:#29244355}dialog input{padding:12px;width:100%;border:1px solid #ddd9ed;border-radius:9px;margin:16px 0}footer{text-align:center;color:#9995ac;margin:22px;font-size:12px}\n@container(max-width:900px){nav a{flex-direction:column;padding:12px 2px;font-size:12px}nav a>svg{display:none}}@container(max-width:680px){.grid{grid-template-columns:1fr}.hero{padding:30px 22px;height:185px}h1{font-size:27px}.intro p{font-size:12px}header button{width:auto}kbd,header button span{display:none}nav{gap:5px}nav a{font-size:11px;gap:6px}section{padding:19px}}\n\n\n:host{background:radial-gradient(ellipse at 65% 0%,#102447,transparent 65%),#060b15;color:#def3ff}main{padding-top:20px}header{margin-bottom:17px}strong{letter-spacing:2px}.logo{filter:hue-rotate(-63deg) brightness(1.4)}small,time,.muted,footer{color:#829fba}header button,kbd,dialog,.paper{background:#091426;color:#b1cada;border-color:#203954}kbd{background:#142943}.hero,section,nav a{border-radius:8px;border:1px solid #203953;background:linear-gradient(120deg,#101f34eb,#0a1425);box-shadow:inset 0 1px #ffffff05}.hero{background:#040c1b;border-color:#275172;height:238px;padding:39px 44px}canvas{position:absolute;inset:0;width:100%;height:100%}.intro{color:#effaff}.date,.add,.accent,h2 svg,article svg,button:hover,article a:hover{color:#5feaff}.date{font-family:Consolas,monospace}.intro p{color:#a3bed5}h1{font-size:38px;text-shadow:0 0 22px #68dbff50}.intro:after{content:\"SYS. 01   /   ORBITAL ARCHIVE\";display:block;font:11px Consolas;letter-spacing:3px;color:#53c8e4;margin-top:25px}.hero:after{content:\"✧   KEPLER   /   07\";position:absolute;bottom:16px;right:23px;color:#acdaf6;font:11px Consolas;letter-spacing:2px}\nnav a:hover,section:hover,.paper:focus-within{border-color:#4086a6;box-shadow:0 0 18px #1ba6fc12}nav i{background:#112f45!important;color:#66edff!important;border-radius:6px}nav a:nth-child(odd) i{color:#b4a0ff!important;background:#252544!important}nav a>svg{color:#597c9d}section{position:relative}section:before{content:\"\";position:absolute;top:-1px;left:22px;width:42px;height:2px;background:#55eaff;box-shadow:0 0 10px #39eaff}section:nth-child(even):before{background:#aa87ff;box-shadow:0 0 10px #8865ff}.pill{background:#103247;color:#69eaff}.save{background:#60e5ff;color:#061629;font-weight:bold;border-radius:5px}.save:hover{background:#a5f3ff;color:#071325}input[type=checkbox]{border-color:#48708e;border-radius:3px}input:checked{background:#298999;border-color:#58f5fa}input:checked+span,textarea::placeholder{color:#7791ab}label,article a,.note{border-color:#1b3047}dialog input{background:#102239;border-color:#34618b}dialog::backdrop{background:#010711bb}\n@container(max-width:680px){.hero{padding:30px 18px;height:200px}h1{font-size:26px}.hero:after{display:none}.intro:after{font-size:9px}.intro{text-shadow:0 1px 5px black}.intro p{color:white}}\n\n\n:host{background:#16171c;color:#e7e4dc}main{padding-top:28px}header{margin-bottom:20px}.logo{filter:grayscale(1) brightness(1.5)}strong{font-weight:500;letter-spacing:3px}small,time,.muted,footer,textarea::placeholder,input:checked+span{color:#a09d94}header button,kbd,dialog,.paper,dialog input{background:transparent;color:#c4c0b6;border-color:#504e47;border-radius:0}dialog{background:#16171c}header button{border-width:0 0 1px}kbd{border:1px solid #504e47}section,nav a,.hero,section:hover,nav a:hover{border:0;background:none;box-shadow:none;border-radius:0;transform:none}.hero{border-block:1px solid #726c60;height:226px;padding:42px 12px}.hero:after,.intro:after,section:before{display:none}.intro,h1{color:#ebe7dd;text-shadow:none}h1{font-weight:400;font-size:36px;letter-spacing:3px}.intro p{color:#aba79c}.date,.add,.accent,h2 svg,article svg,button:hover,article a:hover,nav a:hover{color:var(--ink)}nav{gap:0;margin:0;border-bottom:1px solid #726c60;padding:18px 0}nav a{padding:3px 24px;font-weight:400;letter-spacing:1px}nav a:first-child{padding-left:12px}nav a+a{border-left:1px solid #484740}nav a i,nav a:nth-child(odd) i{background:none!important;color:#d9d5ca!important;width:23px;height:24px}nav a>svg{color:#8e897f}svg{stroke-width:1.35}.grid{gap:0;grid-template-columns:1fr 1fr;border-bottom:1px solid #726c60}section{padding:26px 32px 24px 12px}section:nth-child(even){border-left:1px solid #504e47;padding:26px 12px 24px 32px}section:nth-child(n+3){border-top:1px solid #726c60}section:nth-child(3):after{content:\"\";position:absolute;right:-5px;top:-5px;width:9px;height:9px;background:linear-gradient(var(--ink),var(--ink)) center/100% 1px no-repeat,linear-gradient(var(--ink),var(--ink)) center/1px 100% no-repeat;z-index:1}h2{font-weight:500;font-size:17px;letter-spacing:2px}.pill{background:none;color:#b3ada0;padding:0}.paper{border:0;padding:0;margin-top:16px}textarea{height:132px;line-height:33px;background:repeating-linear-gradient(transparent 0 32px,#373631 32px 33px);padding:0}.paper .row{margin-top:10px}.save{border:1px solid var(--ink);color:var(--ink);background:none;border-radius:0;font-weight:400}.save:hover{background:var(--ink);color:#16171c}label,article a,.note{border-color:#373631}input[type=checkbox]{border:1px solid #847e71;border-radius:0}input:checked{background:none;border-color:var(--ink)}input:checked:before{color:var(--ink)}article svg{color:#a6a093}footer{letter-spacing:1px}\n@container(max-width:900px){nav a,nav a:first-child{padding:3px 0}}@container(max-width:680px){.grid{grid-template-columns:1fr}section,section:nth-child(even){border-left:none;border-bottom:1px solid #504e47;border-top:none;padding:22px 4px}section:nth-child(3):after{display:none}.hero{padding:30px 3px;height:180px}h1{font-size:24px}.intro{text-shadow:none}.intro p{max-width:160px;line-height:1.8}.date{font-size:12px}}\n\n\n:host{--ink:#86aaff;color-scheme:dark}:host([data-tone=\"violet\"]){--ink:#b89aff}\n:host,dialog{background:#16171c;color:#e1e3eb}.intro,h1{color:#edf0fa}.intro p,small,time,.muted,footer,textarea::placeholder,input:checked+span,header button{color:#989eaf}\n.hero,nav,.grid,section:nth-child(even),section:nth-child(n+3),header button,nav a+a,kbd{border-color:#464957}label,article a,.note,section{border-color:#323541}textarea{background:repeating-linear-gradient(transparent 0 32px,#323541 32px 33px)}\nnav a i,nav a:nth-child(odd) i{color:var(--ink)!important}.logo{filter:none}.logo path{fill:var(--ink)}.logo path:nth-child(2){fill:#fff;opacity:.55}.logo path:nth-child(3){fill:#000;opacity:.42}.logo path:nth-child(4){fill:#000;opacity:.22}\n.tools,.tones,.tones button{display:flex;align-items:center}.tools{gap:24px}.tones{gap:14px}.tones button{padding:8px 1px;gap:6px;border:none;border-bottom:1px solid transparent;width:auto;font-size:13px}.tones button:before{content:'';width:8px;height:8px;border-radius:50%;background:#86aaff}.tones button+button:before{background:#b89aff}.tones button[aria-pressed=true]{color:var(--ink);border-color:currentColor}\n@container(max-width:680px){.tools{gap:10px}.tones{gap:10px}header small{display:none}header button{padding:6px}.tools>button{border:none}header strong{font-size:15px}}\n\n@container(max-width:900px){nav a,nav a:first-child,nav a:hover{padding:3px 0;min-width:0}nav{grid-template-columns:repeat(5,minmax(0,1fr))}}:host{--ink:#88abff;--purple:#bc99ff}.logo path:first-child,.logo path:nth-child(3){fill:var(--purple)}section:nth-child(even) h2 svg,.save,.more{color:var(--purple)}.save{border-color:var(--purple)}.save:hover{background:var(--purple);color:#16171c}header strong{background:linear-gradient(100deg,var(--ink),var(--purple));background-clip:text;color:transparent}section:nth-child(even) textarea:focus-visible{outline-color:var(--purple)}\n:is(#docs,#shortcuts){display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;margin-top:32px;touch-action:pan-y}\n:is(#docs,#shortcuts) a{flex-direction:column;align-items:center;justify-content:start;gap:10px;border:0;font-size:13px;min-width:0;text-align:center;padding:4px 0}\n:is(#docs,#shortcuts) i{width:48px;height:48px;border-radius:10px;background:none;border:1px solid #415071;color:var(--ink)}\n:is(#docs,#shortcuts) a:nth-child(even) i{border-color:#584b72;color:var(--purple)}\n:is(#docs,#shortcuts) i svg{width:24px;height:24px;color:inherit}\n:is(#docs,#shortcuts) a:hover i{border-color:currentColor;transform:translateY(-2px)}\n:is(#docs,#shortcuts) span{width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n:is(#docs,#shortcuts) .new{grid-column:5;color:#a8a6bc}:is(#docs,#shortcuts) .new i{border:1px dashed #625979;color:var(--purple)}\n.paging{display:flex;align-items:center;gap:6px;font:13px Consolas;color:#aaaec5}.paging button{padding:0 6px;font-size:19px}.paging button:disabled{opacity:.28;cursor:default}\n#picker input{background:#16171c;border-color:#424559}#picker button{padding:8px}#picker .row{margin:12px 0}#reader pre{max-height:44vh;overflow:auto;white-space:pre-wrap;overflow-wrap:anywhere}dialog{border:1px solid #464957}\n@container(max-width:500px){:is(#docs,#shortcuts) i{width:39px;height:39px}:is(#docs,#shortcuts) a{font-size:11px}}\n\n\n.hero{height:264px;padding-top:58px}.intro{pointer-events:none}#land{cursor:grab;touch-action:pan-y}#land:active{cursor:grabbing}#motion{position:absolute;right:10px;bottom:14px;font:12px \"Microsoft Yahei\";color:#a9b3d3;letter-spacing:1px;padding:5px}\n.strip{position:relative;padding:34px 0 12px;border-bottom:1px solid #464957}\n:is(#docs,#shortcuts){margin:0;grid-template-columns:repeat(9,minmax(0,1fr));gap:12px}\n:is(#docs,#shortcuts) .new{grid-column:-2}:is(#docs,#shortcuts) i{width:60px;height:60px;border-radius:14px}:is(#docs,#shortcuts) i svg{width:29px;height:29px}:is(#docs,#shortcuts) a{font-size:14px;gap:12px}:is(#docs,#shortcuts) i{transition:.18s}:is(#docs,#shortcuts) a:hover i{transform:translateY(-4px)}\n.paging{justify-content:center;margin-top:8px;gap:12px}.paging button{font-size:22px;padding:1px 12px}\n.paper{display:flex;align-items:center;gap:8px;border-bottom:1px solid #484b61;margin:12px 0 4px}.paper textarea{height:48px;line-height:24px;padding:12px 0;background:none}.paper .row{margin:0}.save{white-space:nowrap;padding:5px 11px}.note{padding:13px 0}.note small{font-size:12px}#notes{max-height:208px;overflow:auto}.grid section{padding-top:23px}\n@container(max-width:860px){:is(#docs,#shortcuts){grid-template-columns:repeat(5,minmax(0,1fr))}.hero{height:225px;padding-top:34px}h1{font-size:27px}.intro p{max-width:245px}}\n@container(max-width:580px){:is(#docs,#shortcuts){grid-template-columns:repeat(4,minmax(0,1fr));gap:14px 4px}:is(#docs,#shortcuts) i{width:46px;height:46px}:is(#docs,#shortcuts) a{font-size:12px}.hero{height:310px;padding-top:14px}.intro p{max-width:100%}h1{margin:6px 0;font-size:23px}#motion{font-size:10px;bottom:3px;right:0}.strip{padding-top:20px}}\n\n\n[hidden]{display:none!important}header{position:relative}.switcher{position:absolute;left:50%;transform:translateX(-50%);display:flex;gap:24px;white-space:nowrap}.switcher button{border:none;border-bottom:2px solid transparent;background:none;width:auto;border-radius:0;padding:9px 4px;color:#989eb6}.switcher button.on{color:#b7bfff;border-color:#aa9aff}.switcher button:hover{color:white}\n#widgets{border-block:1px solid #464957}.whead{display:flex;align-items:center;justify-content:space-between;padding:30px 10px}.whead h1{margin:0;font-size:26px}.whead small{letter-spacing:2px;color:#a69bdc}.board{display:grid;grid-template-columns:1fr 1fr}.unit{border-top:1px solid #444855;padding:24px 32px;min-width:0}.unit:nth-child(odd){border-right:1px solid #444855}.unit:nth-child(even) h2 svg{color:var(--purple)}.unit h2{font-size:17px;display:flex;align-items:center;gap:10px}.dial{width:188px;height:188px;border-radius:50%;margin:20px auto;display:grid;place-content:center;text-align:center;background:radial-gradient(circle closest-side,#16171c 92%,transparent 93%),conic-gradient(#91baff,#bb9cff var(--angle,360deg),#373947 0)}#remaining{font:36px Consolas;letter-spacing:2px}.dial small{margin-top:6px}.controls{display:flex;justify-content:center;gap:20px}.controls button{border:1px solid #515574;padding:7px 18px;color:#b3c6ff}.controls button:hover{border-color:#ad9fff}#days{display:grid;grid-template-columns:repeat(7,1fr);text-align:center;gap:5px;margin-top:20px;font:14px Consolas}#days span{padding:8px 0}#days .today{color:#cbbaff;outline:1px solid #ae96ff;border-radius:6px}#days small{padding:7px}#scratch{width:100%;height:132px;line-height:33px;padding:0;margin:14px 0 0;background:repeating-linear-gradient(transparent 0 32px,#383947 32px 33px)}.track{height:3px;background:#353847;margin:20px 0}.track div{background:linear-gradient(90deg,#86adff,#bc99ff);height:100%}#brief{display:grid;gap:12px;max-height:132px;overflow:auto}#brief button{text-align:left;overflow-wrap:anywhere}.jump{color:#b0adfa;font-size:13px}.unit .row{gap:7px}.unit button:hover{color:#bda6ff}\n@container(max-width:820px){header{flex-wrap:wrap}.switcher{position:static;transform:none;order:3;width:100%;justify-content:center}.board{grid-template-columns:1fr}.unit:nth-child(odd){border-right:0}.unit{padding:20px 6px}.whead{padding:20px 4px}.whead h1{font-size:20px}.whead small{font-size:11px}}\n\n#deck{overflow:hidden;touch-action:pan-y;overscroll-behavior-x:contain}#rail{display:flex;align-items:flex-start;transition:transform .36s cubic-bezier(.2,.7,.2,1)}#rail>div{flex:none;width:100%;min-width:0}#widgets{min-height:630px;border:0;--unit:clamp(125px,13vw,156px);--gap:clamp(16px,2.6vw,34px)}.sky{height:275px;position:relative;display:grid;align-content:center;text-align:center;gap:9px;border-top:1px solid #474956;background:radial-gradient(ellipse at center,#20223b,transparent 68%)}#stars{position:absolute;width:100%;height:100%;pointer-events:none}#bigTime{font:64px/1 Consolas,monospace;letter-spacing:5px;z-index:1}#widgetDate{letter-spacing:3px;color:#bdc3df;z-index:1}\n.modules{display:grid;grid-template-columns:calc(2 * var(--unit) + var(--gap)) var(--unit) 1fr;gap:var(--gap);align-items:start}.module{text-align:center;font-size:15px}.todoBox,.focusBox{height:var(--unit);border-radius:18px;overflow:hidden;margin-bottom:10px;background:#212330;border:1px solid #3b3e51}.todoBox{display:flex;text-align:left}.num{width:30%;flex:none;display:grid;justify-items:start;align-content:center;gap:6px;padding-left:6%;background:#2c3042}.num strong{font:32px Consolas}.num button,.dial button{display:grid;place-items:center;background:#6884ed;color:white;width:34px;height:34px;border-radius:50%;font-size:21px;padding:0}#brief{display:flex;flex-direction:column;gap:10px;max-height:none;flex:1;padding:15px 10px;font-size:13px}#brief button{padding:0;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:none}\n.focusBox{position:relative;display:grid;place-items:center;background:radial-gradient(ellipse at 10% 90%,#3b548a,transparent 65%),linear-gradient(135deg,#252c49,#453962)}.dial{width:76%;height:auto;aspect-ratio:1;margin:0;background:radial-gradient(circle closest-side,#303652 93%,transparent 95%),conic-gradient(#abcbff,#c3acff var(--angle,360deg),#505573 0);gap:7px;justify-items:center}#remaining{font:bold clamp(21px,2.25vw,29px) Consolas;letter-spacing:0}#begin{background:#ffffff20;border:1px solid #c3c9ef;font-size:14px;width:28px;height:28px}#mode,#resetTime{position:absolute;bottom:6px;left:3px;font-size:18px}#resetTime{left:auto;right:3px}\n#shortcuts{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:10px 8px;align-content:start}#shortcuts button{display:grid;justify-items:center;gap:6px;min-width:0;padding:0}#shortcuts span{font-size:13px;white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:ellipsis}#shortcuts button:hover i{transform:translateY(-3px)}#shortcuts svg{width:48%;height:48%}.dots{display:flex;justify-content:center;gap:10px;margin-top:54px}.dots button{padding:0;width:7px;height:7px;border-radius:9px;background:#555971}.dots button+button{background:#afadff;width:21px}.x{margin-left:auto;font-size:22px}dialog .unit{padding:10px;border:0}#days{gap:1px}#pad,#cal{background:#1d1f2b}\n@container(max-width:1000px){.modules{grid-template-columns:2fr 1fr;max-width:580px;margin:auto}#shortcuts{grid-column:1/-1}.sky{height:205px}#widgets{--unit:150px}}\n@container(max-width:540px){#widgets{--unit:116px;--gap:10px}.sky{height:165px}#bigTime{font-size:48px}.num{padding-left:6px}.num strong{font-size:23px}#brief{padding:12px 4px;font-size:11px}#shortcuts{grid-template-columns:repeat(4,minmax(0,1fr));margin-top:18px;row-gap:18px}#shortcuts i{width:50px;height:50px}.module{font-size:12px}#remaining{font-size:19px}.dots{margin-top:27px}}\n@media(prefers-reduced-motion:reduce){#rail{transition:none}}\n\n#widgets{min-height:0;padding:34px 0 12px;border-bottom:1px solid #464957}\n#widgets #shortcuts{grid-template-columns:repeat(6,minmax(0,1fr));gap:12px 6px}\n#widgets #shortcuts .new{grid-column:auto}\n#widgets #shortcuts a{font-size:13px;gap:8px}\n#widgets #shortcuts i{width:52px;height:52px;border-radius:12px}\n#widgets #shortcuts svg{width:26px;height:26px}\n.todoBox,.focusBox{border:1px solid #424b69;background:transparent;border-radius:14px;height:157px;margin-bottom:13px}\n.focusBox{border-color:#574b74}.num{background:none;border-right:1px solid #41475d;color:#aaaec4;font-size:13px}.num strong{color:var(--ink)}\n.num button,#begin{border:1px solid #615780;color:var(--purple);background:none;border-radius:9px}\n#begin{border-radius:50%}.dial{background:radial-gradient(circle closest-side,#16171c 94%,transparent 96%),conic-gradient(#8ab7ff,#bf9bff var(--angle,360deg),#373947 0)}\n.module{font-size:14px}#brief button{line-height:1.7}#mode,#resetTime{color:#b6b4da}.modules{align-items:start}#widgets .paging{margin-top:15px}\n@container(max-width:1000px){#widgets #shortcuts{grid-column:1/-1}.modules{max-width:690px}}\n@container(max-width:580px){#widgets #shortcuts{grid-template-columns:repeat(4,minmax(0,1fr))}#widgets #shortcuts i{width:46px;height:46px}#widgets .modules{grid-template-columns:minmax(0,2fr) minmax(0,1fr)}.todoBox,.focusBox{height:121px}#widgets{padding-top:20px}.num button{width:26px;height:26px}#brief{min-width:0}.num{font-size:11px}.num strong{letter-spacing:0}#remaining{font-size:16px}#mode,#resetTime{font-size:14px;bottom:0;padding:2px}}\n\n.hero{height:144px;padding:22px 12px}.intro h1{font-size:27px;margin:8px 0 5px}.intro p,.date{font-size:13px}#motion{font-size:11px;bottom:5px;right:2px}.strip,#widgets{padding:23px 0}.grid,#widgets{border-bottom:none}#docs .new{grid-column:auto}#docs{row-gap:17px}#widgets #shortcuts{row-gap:18px}#docs i{width:52px;height:52px;border-radius:12px}#docs a{gap:8px;font-size:13px}#docs i svg{width:26px;height:26px}\n@container(max-width:820px){.hero{height:126px;padding:17px 4px}.intro h1{font-size:22px}.intro p{font-size:12px}#motion{font-size:0}#motion:after{content:'旋转 / 暂停';font-size:10px}}\n@container(max-width:670px){.hero{height:112px;padding:15px 3px}.intro h1{font-size:18px}.intro p{max-width:50%;font-size:11px;line-height:1.4}.date{font-size:10px;letter-spacing:0}#motion{display:none}#docs i{width:44px;height:44px}#docs a{font-size:12px}}\n#brief{min-width:0}#brief button{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#docs a,#shortcuts a{text-decoration:none}.x{color:#ccc}dialog{color:#ddd}#deck{touch-action:pan-y}#rail{user-select:none}textarea{user-select:text}"
const markup="<main><div class=\"hero\"><canvas id=\"land\" aria-label=\"星球\"></canvas><div class=\"intro\"><div class=\"date\" id=\"date\"></div><h1>今天，写点什么？</h1><p>把零散的想法，慢慢整理成知识。</p></div></div><div id=\"deck\"><div id=\"rail\"><div id=\"homePage\">\n\n\n<div class=\"strip\"><article id=\"docs\"></article></div><div class=\"grid\">\n<section><div class=\"row\"><h2><b data-i=\"check\"></b>今日待办</h2><span id=\"count\" class=\"pill\"></span></div><div class=\"list\" id=\"tasks\"></div><button class=\"add\">＋　添加待办</button></section>\n<section><div class=\"row\"><h2><b data-i=\"pen\"></b>随记</h2></div><div class=\"paper\"><textarea id=\"memo\" placeholder=\"记下灵感、问题，或一个待验证的想法…\"></textarea><div class=\"row\"><button class=\"save\">保存</button></div></div><div id=\"notes\"></div></section>\n\n\n</div></div>\n\n<div id=\"widgets\">\n\n<div class=\"modules\">\n<div class=\"module\"><div class=\"todoBox\"><div class=\"num\"><strong id=\"leftNum\"></strong>待办<button aria-label=\"添加待办\">＋</button></div><div id=\"brief\"></div></div>待办事项</div>\n<div class=\"module\"><div class=\"focusBox\"><div class=\"dial\"><div id=\"remaining\">25:00</div><button id=\"begin\" aria-label=\"开始或暂停\"></button></div><button id=\"mode\" title=\"切换专注和休息\">◷</button><button id=\"resetTime\" title=\"重置\">↺</button></div><span id=\"phase\">番茄钟</span></div>\n<article id=\"shortcuts\"></article>\n</div>\n\n</div></div></div>\n<dialog id=\"cal\"><button class=\"x\">×</button><div class=\"unit\"><div class=\"row\"><h2><b data-i=\"file\"></b><span id=\"monthName\"></span></h2><div class=\"row\"><button id=\"earlier\" aria-label=\"上月\">‹</button><button id=\"nowMonth\">今天</button><button id=\"later\" aria-label=\"下月\">›</button></div></div><div id=\"days\"></div></div></dialog>\n<dialog id=\"pad\"><button class=\"x\">×</button><div class=\"unit\"><div class=\"row\"><h2><b data-i=\"pen\"></b>便签</h2><button class=\"jump\" id=\"toMemo\">存入主页随记 ↗</button></div><textarea id=\"scratch\" placeholder=\"临时记点什么…\"></textarea></div></dialog>\n</main>"
const paths={search:'M17 17l5 5M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0',check:'M20 12v8H3V3H15M8 10l4 4L22 3',pen:'M3 21l5-1L22 6l-4-4L4 16Z M15 5l4 4',file:'M5 2h9l5 5v15H5Z M14 2v6h5M9 12h6M9 16h5',clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',arrow:'M5 19L19 5M6 5h13v13',code:'M2 7l3-2 13 11V8L5 19l-3-2L18 2l4 2v16l-4 2Z',gem:'M2 17L6 6 15 1 22 11 18 23 8 21Z M2 17l9-5 4-11M11 12l7 11',web:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2Q2 12 12 22Q22 12 12 2',ai:'M10 3Q10 13 1 13Q10 13 10 23Q10 13 19 13Q10 13 10 3M19 1v7M16 4h6',git:'M9 22v-4c-5 2-5-3-7-3M15 22v-4q0-1-1-2Q23 15 20 6V2l-5 2H9L4 2v4Q1 15 10 16l-1 2'}
const icon=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'
Object.assign(paths,{book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',chip:'M5 5h14v14H5ZM9 9h6v6H9ZM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3',plus:'M4 12h16M12 4v16',chart:'M4 3v17h17M8 15v-4m5 4V5m5 10V8'})
function mountLayout(view,root,host,flip){
 const q=view.q,p=view.p,board=q('.modules'),deck=q('#deck')
 const style=document.createElement('style')
 style.textContent=`
 .modules{display:flex!important;align-items:flex-start;flex-wrap:wrap;max-width:none!important;row-gap:22px}
 .modules>[data-block]{position:relative;padding-top:25px;min-width:0}
 [data-block=tasks]{flex:2 1 280px}
 [data-block=timer]{flex:0 0 var(--unit)}
 [data-block=files]{flex:3 1 390px}
 #widgets{padding-top:12px}
 #widgets #shortcuts{margin-top:0;grid-template-columns:repeat(auto-fill,minmax(72px,1fr))}
 .grip{position:absolute;top:0;left:50%;transform:translateX(-50%);height:22px;width:52px;padding:0;display:grid;place-items:center;color:#7c84a6;cursor:grab;touch-action:none}
 .grip:hover{color:#c6baff}
 .grip:before{content:"";width:27px;height:11px;background:radial-gradient(currentColor 1.2px,transparent 1.6px) 0 0/7px 5px}
 [data-pin]{touch-action:none;cursor:grab;user-select:none;-webkit-user-drag:none}
 .moving{opacity:.36}.over{outline:1px dashed #bea6ff;outline-offset:4px;border-radius:10px}
 .float{position:fixed;z-index:10000;pointer-events:none;white-space:nowrap;padding:8px 14px;background:#202439;border:1px solid #948aec;color:white;border-radius:9px;box-shadow:0 5px 16px #0005}
 @container(max-width:570px){[data-block=tasks]{flex:1 1 145px}[data-block=files]{flex-basis:100%}#widgets #shortcuts{grid-template-columns:repeat(auto-fill,minmax(60px,1fr))}}
 `
 root.append(style)
 function arrange(el,key,order){
 const nodes=Array.from(el.children).filter(x=>x.dataset[key])
 const rank=x=>{const i=order.indexOf(x.dataset[key]);return i<0?Infinity:i}
 nodes.sort((a,b)=>rank(a)-rank(b))
 for(const node of nodes)el.insertBefore(node,el.querySelector(':scope > .new'))
 }

 view.arrangePins=el=>{
 const scope=el.cat||p.s
 arrange(el,'pin',scope.pinOrder||[])
 for(const node of el.querySelectorAll('[data-pin]')){
 node.dataset.baseIcon=node.querySelector('i').innerHTML
 stylePin(node,scope)
 }
 }
 acceptLinks(root,p)
 sidebar(view,root,host,flip)
 let drag=null,ignore=0
 root.addEventListener('click',e=>{if(performance.now()<ignore&&e.target.closest('[data-pin],.grip')){e.preventDefault();e.stopImmediatePropagation()}},true)
 deck.addEventListener('pointerdown',e=>{
 if(e.button||!e.isPrimary)return
 const grip=e.target.closest('.grip'),node=grip?grip.parentElement:e.target.closest('[data-pin]')
 if(!node)return
 drag={node,key:grip?'block':'pin',title:grip?.dataset.name||node.title,id:e.pointerId,x:e.clientX,y:e.clientY}
 },true)
 deck.addEventListener('pointermove',e=>{
 const d=drag
 if(!d||e.pointerId!==d.id)return
 if(!d.ghost){
 if(Math.hypot(e.clientX-d.x,e.clientY-d.y)<6)return
 deck.setPointerCapture(e.pointerId)
 d.ghost=document.createElement('div');d.ghost.className='float';d.ghost.textContent=d.title;root.append(d.ghost);d.node.classList.add('moving')
 }
 d.ghost.style.left=e.clientX+10+'px';d.ghost.style.top=e.clientY+9+'px'
 const el=Array.from(d.node.parentElement.querySelectorAll('[data-pin]')).map(node=>{
 const r=node.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2)
 return {node,distance:Math.abs(dx)<=r.width/2+10&&Math.abs(dy)<=r.height/2+10?dx*dx+dy*dy:Infinity}
 }).filter(t=>isFinite(t.distance)).sort((a,b)=>a.distance-b.distance)[0]?.node
 d.over?.classList.remove('over')
 d.over=el&&el!==d.node&&el.parentElement===d.node.parentElement?el:null
 d.over?.classList.add('over')
 })
 function finish(e){
 const d=drag
 if(!d||e.pointerId!==d.id)return
 drag=null
 if(!d.ghost)return
 ignore=performance.now()+150
 d.ghost.remove();d.node.classList.remove('moving');d.over?.classList.remove('over')
 if(!d.over||e.type!=='pointerup'||!d.node.isConnected)return
 const keys=Array.from(d.node.parentElement.children).map(x=>x.dataset[d.key]).filter(Boolean)
 const i=keys.indexOf(d.node.dataset[d.key]),j=keys.indexOf(d.over.dataset[d.key])
 if(i<0||j<0)return
 keys.splice(j,0,keys.splice(i,1)[0])
 if(d.key==='block'){const parent=d.node.parentElement;p.s[parent===board?'blocks':'homeBlocks']=keys;arrange(parent,'block',keys)}
 else {
 const scope=d.node.parentElement.cat||p.s,visible=new Set(keys),old=scope.pinOrder||[]
 const queue=keys.slice()
 scope.pinOrder=old.map(x=>visible.has(x)?queue.shift():x).concat(queue)
 }
 p.persist()
 }
 for(const name of ['pointerup','pointercancel','lostpointercapture'])deck.addEventListener(name,finish)
 let last=0,total=0,lock=0
 host.addEventListener('wheel',e=>{
 // Do not turn a widget's scroll boundary into a page gesture.
 if(e.composedPath().some(node=>node.matches?.('.panel,.side,dialog,input,textarea,select,[contenteditable=true]'))){
 total=0;last=0
 return
 }
 if(e.ctrlKey||e.metaKey||drag||view.busy()||q('dialog[open]'))return
 const horizontal=e.shiftKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)
 const delta=(horizontal&&!e.shiftKey?e.deltaX:e.deltaY)*(e.deltaMode?18:1)
 if(!delta)return
 const now=performance.now()
 if(now<lock){e.preventDefault();return}
 if(!horizontal){
 for(let el=e.composedPath()[0];el;el=el.parentElement){
 if(/auto|scroll/.test(getComputedStyle(el).overflowY)&&canScroll(el,delta))return
 }
 if(canScroll(host,delta))return
 }
 const second=delta>0
 if((second&&view.current===q('#rail').childElementCount-1)||(!second&&!view.current))return
 e.preventDefault()
 if(now-last>200||total*delta<0)total=0
 last=now;total+=delta
 if(Math.abs(total)>=36){total=0;lock=now+480;view.step(second?1:-1)}
 },{passive:false})
 function canScroll(el,delta){return delta>0?el.scrollHeight-el.clientHeight-el.scrollTop>2:el.scrollTop>2}
}


function sidebar(view,root,host,flip){
 const q=view.q,p=view.p,home=q('#homePage'),widgets=q('#widgets'),rail=q('#rail'),deck=q('#deck')
 const css=document.createElement('style')
 css.textContent=`
 :host{display:grid!important;grid-template-columns:minmax(0,1fr) 67px;align-items:start}
 .switcher{display:none!important}main{margin:0 auto;min-width:0;width:min(1120px,94%);grid-column:1;grid-row:1}
 .side{min-width:0;grid-column:2;grid-row:1;position:sticky;top:0;height:100%;max-height:none;background:#11131d;border-left:1px solid #353747;display:flex;flex-direction:column;overflow:auto;scrollbar-width:none;padding:12px 0}
 .side button{color:#a5abbe;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:5px;min-height:66px;padding:7px 0;font-size:13px;width:100%;position:relative}
 .side button:hover{color:#dddfff;background:#1d2130}.side button.active{background:#242839;color:#b7caff;box-shadow:inset 2px 0 #a696ff}.side svg{width:23px;height:23px}
 .side [data-page]{touch-action:none;user-select:none;cursor:grab}
 .side [data-page].lift{opacity:.38;cursor:grabbing}
 .side .before:after,.side .after:after{content:"";position:absolute;height:2px;border-radius:2px;left:5px;right:5px;background:#b3a5ff;z-index:3}
 .side .before:after{top:0}.side .after:after{bottom:0}
 .side .bottom{margin-top:auto}.side .tool{min-height:48px}
 #homePage{display:flex;flex-wrap:wrap;align-items:stretch;column-gap:18px}
 #homePage>[data-block]{position:relative;padding:30px 12px 18px;border:none;border-bottom:1px solid #404354;min-width:0;flex:1 1 320px}
 #homePage>.strip{flex-basis:100%}#homePage>.strip:nth-child(2){flex-basis:320px}
 #homePage .grip{top:3px}#homePage #docs,.category{grid-template-columns:repeat(auto-fill,minmax(84px,1fr));display:grid;gap:12px}
 #homePage>.strip:nth-child(2) #docs{grid-template-columns:repeat(auto-fill,minmax(70px,1fr))}
 .catHead{display:flex;align-items:center;justify-content:space-between;margin:25px 0}.catHead button{color:#a2b8ff}
 .category a{flex-direction:column;gap:8px;border:none;text-align:center;min-width:0;font-size:13px}
 .category i{border-radius:12px;width:52px;height:52px;background:none;color:#91b5ff;border:1px solid #45547b}
 .category i svg{color:inherit;width:24px;height:24px}.category a:nth-child(even) i{color:#c3a4ff;border-color:#615481}
 .category span{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
 .category .new i{border-style:dashed}.category a:hover i{border-color:currentColor}
 @container(max-width:650px){:host .side button{font-size:11px;min-height:53px}.side svg{width:19px;height:19px}#homePage>[data-block]{padding-inline:3px}#homePage #docs,.category{grid-template-columns:repeat(auto-fill,minmax(61px,1fr))}}
 `
 root.append(css)
 const side=document.createElement('aside');side.className='side';root.prepend(side)
 const size=new ResizeObserver(()=>{side.style.height=host.clientHeight+'px';host.style.gridTemplateColumns='minmax(0,1fr) '+(host.clientWidth<650?49:67)+'px'})
 size.observe(host);view.register(()=>size.disconnect())
 const symbols={home:'M3 9 12 2l9 7v11H3Z M8 14q4 4 8 0',game:'M7 6h10q4 0 5 12-1 4-6-2H8q-5 6-6 2Q3 6 7 6ZM6 11h4M8 9v4m7-1h.4m2-2h.4',tools:'M4 3l5 5-2 2-5-5q-2 9 8 8l8 8q4 1 3-3l-8-8Q14 1 4 3Z',study:'M1 9l11-5 11 5-11 5ZM6 12v5q6 4 12 0v-5m4-3v10',coffee:'M3 9h14v6q0 6-7 6t-7-6ZM17 10h3q5 4-3 6M7 6Q4 4 8 2m4 4q-3-2 1-4',gear:'M12 2l9 5v10l-9 5-9-5V7ZM16 12a4 4 0 11-8 0 4 4 0 118 0'}
 Object.assign(paths,symbols)
 mountBoards(view,root,host)
 const pages=[home,widgets],buttons=[]
 let current=0
 const resize=new ResizeObserver(()=>{deck.style.height=pages[current].offsetHeight+'px'})
 view.register(()=>resize.disconnect())
 function applyNavIcon(b){
 const id=new Map(p.s.navIcons||[]).get(b.title)
 const svg=id&&getIcon(id)
 b.querySelector('svg')?.remove()
 if(svg){svg.setAttribute('aria-hidden','true');b.prepend(svg)}
 else b.insertAdjacentHTML('afterbegin',icon(b.dataset.original))
 }
 view.updateNavIcons=()=>buttons.forEach(applyNavIcon)
 function pickNavIcon(nav){
 const name=nav.title,selected=new Map(p.s.navIcons||[]).get(name)
 const groups=[
 ['常用','house 主页|layout-dashboard 工作台|compass 导航|star 星标|heart 喜爱|bookmark 收藏|flag 旗帜|inbox 收件箱|folder 文件夹|archive 归档|search 搜索|settings 设置'],
 ['工作','briefcase 工作|wrench 工具|hammer 锤子|list-checks 待办|calendar-days 日历|clock 时钟|timer 计时|target 目标|clipboard-list 清单|kanban 看板|trending-up 趋势|lightbulb 灵感'],
 ['学习','graduation-cap 毕业学习|book-open 阅读|library 图书馆|notebook 笔记|pencil 铅笔|pen-tool 钢笔|school 学校|brain 大脑|flask-conical 实验|atom 原子|languages 语言|calculator 计算器'],
 ['科技','bot 机器人 AI|sparkles 星光 AI|cpu 芯片|circuit-board 电路|terminal 终端|code 编程|database 数据库|network 网络|monitor 电脑|laptop 笔记本|server 服务器|git-branch 分支'],
 ['娱乐','gamepad-2 游戏娱乐|music 音乐|headphones 耳机|film 电影|camera 摄影|image 图片|palette 调色板|brush 画笔|tv 电视|mic 话筒|dice-5 骰子|trophy 奖杯'],
 ['生活','coffee 咖啡|utensils 餐饮|shopping-bag 购物|wallet 钱包|bike 骑行|car 汽车|plane 旅行|map 地图|dumbbell 健身|gift 礼物|cat 猫|dog 狗'],
 ['自然','orbit 星轨|rocket 火箭|globe 地球|moon 月亮|sun 太阳|cloud 云|snowflake 雪花|flame 火焰|zap 闪电|mountain 山峰|leaf 树叶|flower 花朵']
 ]
 const modal=new Modal(view.app)
 modal.setTitle('更换图标 · '+name)
 const box=modal.contentEl.createDiv({cls:'starry-icon-picker'})
 box.createEl('style',{text:`
 @media (forced-colors:none){
.starry-icon-picker .picker-list::-webkit-scrollbar{width:8px!important;height:8px!important;background:transparent!important;box-shadow:none!important}
.starry-icon-picker .picker-list::-webkit-scrollbar-button{display:none!important;width:0!important;height:0!important}
.starry-icon-picker .picker-list::-webkit-scrollbar-track{background:transparent!important;border:0!important;box-shadow:none!important}
.starry-icon-picker .picker-list::-webkit-scrollbar-track-piece{background:transparent!important;border:0!important}
.starry-icon-picker .picker-list::-webkit-scrollbar-corner{background:transparent!important;border:0!important}
.starry-icon-picker .picker-list::-webkit-scrollbar-thumb{border:2px solid transparent!important;background:color-mix(in srgb,var(--orbit-secondary,#a7aed1) 32%,transparent) padding-box!important;border-radius:10px!important;box-shadow:none!important;min-height:24px;min-width:24px}
.starry-icon-picker .picker-list::-webkit-scrollbar-thumb:hover{border-width:1px!important;background-color:color-mix(in srgb,var(--orbit-primary,#99b9ea) 65%,transparent)!important}
.starry-icon-picker .picker-list::-webkit-scrollbar-thumb:active{background-color:var(--orbit-primary,#99b9ea)!important}
}
.starry-icon-picker .picker-bar{display:flex;gap:10px;margin:6px 0 14px}
 .starry-icon-picker input{min-width:0;flex:1}
 .starry-icon-picker .picker-list{max-height:52vh;overflow:auto;padding-right:5px}
 .starry-icon-picker .picker-label{font-size:12px;color:var(--text-muted);margin:12px 0 6px}
 .starry-icon-picker .picker-group{display:grid;grid-template-columns:repeat(auto-fill,minmax(39px,1fr));gap:5px}
 .starry-icon-picker .picker-group button{box-shadow:none;background:transparent;color:var(--text-normal);border:1px solid transparent;padding:0;height:40px;display:grid;place-items:center}
 .starry-icon-picker .picker-group button:hover{background:var(--background-modifier-hover);color:var(--text-accent)}
 .starry-icon-picker .picker-group button[aria-pressed=true]{border-color:var(--text-accent);color:var(--text-accent);background:var(--background-modifier-hover)}
 .starry-icon-picker svg{height:21px;width:21px;stroke-width:1.7}
 `})
 const bar=box.createDiv({cls:'picker-bar'})
 const input=bar.createEl('input',{type:'search',placeholder:'搜索图标 · 中文或英文'})
 const reset=bar.createEl('button',{text:'恢复默认'})
 const list=box.createDiv({cls:'picker-list'})
 const resolve=id=>getIcon(id)?id:getIcon('lucide-'+id)?'lucide-'+id:null
 const entries=groups.map(([group,str])=>[group,str.split('|').map(item=>{
 const [key,...words]=item.split(' ');return [resolve(key),words.join(' ')]
 }).filter(([id])=>id)])
 const more=typeof getIconIds==='function'?getIconIds():[]
 async function choose(id){
 const icons=new Map(p.s.navIcons||[])
 if(id)icons.set(name,id);else icons.delete(name)
 p.s.navIcons=[...icons]
 for(const leaf of p.app.workspace.getLeavesOfType(ID))leaf.view.updateNavIcons?.()
 modal.close()
 await p.saveData(p.s)
 }
 reset.onclick=run(()=>choose(null))
 function draw(){
 list.replaceChildren();list.scrollTop=0
 const query=input.value.toLowerCase().trim()
 const seen=new Set()
 function section(title,items){
 let grid
 for(const [id,label] of items){
 const key=id.replace(/^lucide-/,'')
 if(seen.has(key)||!(title+' '+label+' '+key).toLowerCase().includes(query))continue
 const svg=getIcon(id);if(!svg)continue
 seen.add(key)
 if(!grid){list.createDiv({cls:'picker-label',text:title});grid=list.createDiv({cls:'picker-group'})}
 const b=grid.createEl('button');b.append(svg);b.title=label||key;b.setAttribute('aria-label',b.title)
 b.setAttribute('aria-pressed',String(selected===id));b.onclick=run(()=>choose(id))
 }
 }
 for(const [group,items] of entries)section(group,items)
 if(query)section('更多',more.map(id=>[id,'']))
 if(!seen.size)list.createDiv({cls:'picker-label',text:'没有匹配的图标'})
 }
 input.oninput=draw;draw();modal.open();input.focus()
 }
 function button(label,k,fn,tool=false){
 const b=document.createElement('button');b.innerHTML=icon(k);b.title=label;b.setAttribute('aria-label',label)
 if(tool)b.className='tool';else{b.dataset.original=k;applyNavIcon(b);const t=document.createElement('span');t.textContent=label;b.append(t)}
 b.onclick=fn;side.append(b);return b
 }
 function category(cat){
 const el=document.createElement('div'),idx=pages.length;el.cat=cat;pages.push(el);rail.append(el)
 el.innerHTML='<div class="catHead"><h2></h2><button>管理</button></div><article class="category"></article>'
 el.querySelector('h2').textContent=cat.name;el.querySelector('button').onclick=()=>manage(cat)
 catNodes.set(cat,el.querySelector('article'))
 buttons.push(button(cat.name,cat.symbol,()=>go(idx)))
 }
 const catNodes=new Map()
 function manage(cat){
 const m=new Modal(view.app);m.setTitle(cat===p.s?'管理共享图标':'管理 · '+cat.name)

 for(const [key,rows] of [['docs',cat.docs],['links',cat.links]])rows.forEach((v,i)=>new Setting(m.contentEl).setName(v.name||v).addButton(b=>b.setButtonText('移除图标').onClick(()=>{if(cat.pinStyles)delete cat.pinStyles['item:'+(v.url||v)];rows.splice(i,1);p.persist();m.close()})))
 new Setting(m.contentEl).addButton(b=>b.setButtonText('添加图标').onClick(()=>{m.close();new AddLink(p,cat,()=>manage(cat)).open()}))
 m.open()
 }
 function build(){
 side.replaceChildren();buttons.length=0;pages.filter(el=>el.cat).forEach(el=>el.remove());pages.splice(0,pages.length,home,widgets);catNodes.clear()
 buttons.push(button(p.s.homeName||'主页','home',()=>go(0)),button(p.s.workName||'生产力','tools',()=>go(1)))
 for(const cat of p.s.categories)category(cat)
 const all=buttons.map((b,i)=>({b,page:pages[i]}))
 const entries=all.filter(({b})=>!p.s.removedPages?.includes(b.title))
 if(!entries.length){p.s.removedPages=[];entries.push(...all)}
 pages.length=buttons.length=0;rail.replaceChildren();side.replaceChildren()
 const storage=document.createElement('div');storage.hidden=true;root.querySelector('.offstage')?.remove();storage.className='offstage';root.append(storage)
 for(const item of all)if(!entries.includes(item))storage.append(item.page)
 const order=p.s.navOrder||[p.s.homeName||'主页',p.s.categories[0]?.name,p.s.workName||'生产力']
 const rank=e=>order.includes(e.b.title)?order.indexOf(e.b.title):Infinity
 entries.sort((a,b)=>rank(a)-rank(b))
 entries.forEach(({b,page},i)=>{
 buttons[i]=b;pages[i]=page;b.dataset.page=b.title;b.onclick=()=>go(buttons.indexOf(b))
 side.append(b);rail.append(page)
 })
 button('新建分类','plus',()=>{
 const m=new Modal(view.app);m.setTitle('新建分类')
 if(p.s.removedPages?.length)new Setting(m.contentEl).addButton(b=>b.setButtonText('恢复已删除的页面').onClick(()=>{m.close();view.restorePages()}))
 const input=m.contentEl.createEl('input',{placeholder:'分类名称'});input.maxLength=8
 const add=()=>{const name=input.value.trim();if(!name||buttons.some(b=>b.title===name)||p.s.removedPages?.includes(name))return new Notice('请输入不同的分类名')
 p.s.categories.push({name,symbol:'book',docs:[],links:[]});m.close();build();go(buttons.findIndex(b=>b.title===name));p.persist()}
 new Setting(m.contentEl).addButton(b=>b.setButtonText('新建').onClick(add));input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)add()};m.open();input.focus()
 },true)
 button('设置','gear',()=>p.settings(),true).classList.add('bottom')
 }
 const hero=q('.hero');const foldStyle=document.createElement('style');foldStyle.textContent='.hero[hidden]{display:none!important}';root.append(foldStyle)






 function syncHero(){
 const folded=p.s.foldedHeaders?.includes(buttons[current].title)||false
 hero.hidden=folded



 if(!folded)view.paint?.()
 }
 const toggleHero=run(async()=>{
 const names=new Set(p.s.foldedHeaders||[]),name=buttons[current].title
 if(hero.hidden)names.delete(name);else names.add(name)
 p.s.foldedHeaders=[...names];syncHero();await p.saveData(p.s)
 })
 function go(i){
 current=Math.max(0,Math.min(i,pages.length-1))
 pages.forEach((el,j)=>{el.inert=j!==current;buttons[j].classList.toggle('active',j===current);buttons[j].setAttribute('aria-pressed',String(j===current))})
 const cat=pages[current].cat
 view.mountPage(pages[current],cat,catNodes.get(cat),manage)
 rail.style.transform='translateX(-'+current*100+'%)';deck.style.height=pages[current].offsetHeight+'px';host.scrollTop=0
 resize.disconnect();resize.observe(pages[current])
 view.current=current;if(buttons[current].offsetTop<side.scrollTop||buttons[current].offsetTop+buttons[current].offsetHeight>side.scrollTop+side.clientHeight)side.scrollTop=buttons[current].offsetTop
 view.heading();syncHero()
 }
 const verse=installVerse(root,q)
 const picks=new Map()
 let today=''
 view.heading=(refresh=false)=>{
 const now=new Date(),key=now.toDateString()
 if(today!==key){today=key;picks.clear()}
 const names=buttons.map(b=>b.title)
 for(const name of picks.keys())if(!names.includes(name))picks.delete(name)
 const start=verses.indexOf(dailyVerse(now))
 names.forEach((name,i)=>{
 if(picks.has(name))return
 let n=(start+i)%verses.length
 const used=new Set(picks.values())
 while(used.size<verses.length&&used.has(n))n=(n+1)%verses.length
 picks.set(name,n)
 })
 const title=names[current]
 if(refresh){
 const used=new Set(picks.values()),old=picks.get(title)
 let n=(old+1)%verses.length
 while(used.size<verses.length&&used.has(n))n=(n+1)%verses.length
 picks.set(title,n)
 }
 verse(p.s.dailyVerse!==false,title,pages[current]===widgets?'安排待办，开始一段专注时间。':p.s.slogan,verses[picks.get(title)])
 }
 q('.refreshVerse').onclick=()=>view.heading(true)
 view.go=go
 view.step=n=>{if(!view.busy())go(current+n)}
 view.drawCategories=()=>{
 for(const [cat,target] of catNodes){
 target.replaceChildren()
 const tile=(name,k,fn,key)=>{const a=document.createElement('a');a.href='#';a.draggable=false;a.title=name;a.innerHTML='<i>'+icon(k)+'</i><span></span>';a.lastChild.textContent=name;a.onclick=run(e=>{e.preventDefault();return fn()});if(key)a.dataset.pin=key;target.append(a);return a}
 for(const path of cat.docs){const f=view.app.vault.getAbstractFileByPath(path);tile(f?.basename||path,'book',()=>f?view.p.openFile(f):manage(cat),'item:'+path)}
 for(const l of cat.links)linkTile(tile(l.name,'web',()=>{if(/^(https?|obsidian):\/\//i.test(l.url))window.open(l.url,'_blank','noopener')},'item:'+l.url),l)
 tile('添加','plus',()=>new AddLink(p,cat,()=>manage(cat)).open()).className='new'
 target.cat=cat;view.arrangePins(target)
 }}
 view.goHome=()=>go(Math.max(0,pages.indexOf(home)))
 const undoPins=[]
 function refreshNav(target){
 build();go(Math.max(0,buttons.findIndex(b=>b.title===target)));p.persist()
 }
 function pageOptions(nav){
 const target=pages[buttons.indexOf(nav)],old=nav.title
 const m=new Modal(view.app);m.setTitle('页面设置 · '+old)
 const input=m.contentEl.createEl('input',{type:'text',value:old,placeholder:'页面名称'})
 input.value=old;input.maxLength=8;input.style.width='100%'
 let folded=p.s.foldedHeaders?.includes(old)||false
 new Setting(m.contentEl).setName('收起页头').addToggle(t=>t.setValue(folded).onChange(v=>folded=v))
 function commit(next){
 const name=input.value.trim()
 if(!name||name.length>8)return new Notice('请输入 1 至 8 个字符')
 if(name!==old&&(buttons.some(b=>b.title===name)||p.s.removedPages?.includes(name)))return new Notice('已有同名页面')
 if(name!==old){
 if(target===home)p.s.homeName=name
 else if(target===widgets)p.s.workName=name
 else target.cat.name=name
 p.s.navOrder=(p.s.navOrder||buttons.map(b=>b.title)).map(x=>x===old?name:x)
 if(p.s.navIcons)p.s.navIcons=p.s.navIcons.map(([n,id])=>[n===old?name:n,id])
 if(picks.has(old)){picks.set(name,picks.get(old));picks.delete(old)}
 nav.title=nav.dataset.page=name;nav.setAttribute('aria-label',name);nav.querySelector('span').textContent=name
 }
 const names=new Set(p.s.foldedHeaders||[]);names.delete(old)
 if(folded)names.add(name);else names.delete(name)
 p.s.foldedHeaders=[...names]
 m.close();syncHero();view.heading();p.persist();next?.()
 }
 new Setting(m.contentEl).setName('导航图标').addButton(b=>b.setButtonText('更换图标').onClick(()=>commit(()=>pickNavIcon(nav))))
 new Setting(m.contentEl).setName('快捷入口').addButton(b=>b.setButtonText('管理图标').onClick(()=>commit(()=>manage(target.cat||p.s))))
 new Setting(m.contentEl).addButton(b=>b.setButtonText('取消').onClick(()=>m.close())).addButton(b=>b.setCta().setButtonText('保存').onClick(()=>commit()))
 input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)commit()}
 m.open();input.focus();input.select()
 }
 function confirmPage(name){
 if(buttons.length<2)return new Notice('请至少保留一个页面。')
 const m=new Modal(view.app)
 m.setTitle('删除「'+name+'」页面？')
 m.contentEl.createEl('p',{text:'此页将从导航栏移除，布局和快捷链接会保留。不会删除文件、待办或随记。右键导航栏可恢复此页。'})
 new Setting(m.contentEl).addButton(b=>b.setButtonText('取消').onClick(()=>m.close())).addButton(b=>b.setWarning().setButtonText('删除页面').onClick(()=>{
 const index=buttons.findIndex(b=>b.title===name)
 m.close()
 if(index<0||buttons.length<2)return
 const target=buttons[current===index?(index+1<pages.length?index+1:index-1):current].title
 p.s.navOrder??=buttons.map(b=>b.title)
 ;(p.s.removedPages??=[]).push(name)
 refreshNav(target)
 }))
 m.open()
 }
 view.restorePages=()=>{
 if(!p.s.removedPages?.length)return new Notice('没有已删除的页面。')
 const m=new Modal(view.app);m.setTitle('恢复已删除的页面')
 for(const name of p.s.removedPages)new Setting(m.contentEl).setName(name).addButton(b=>b.setButtonText('恢复').onClick(()=>{m.close();p.s.removedPages=p.s.removedPages.filter(n=>n!==name);refreshNav(name)}))
 m.open()
 }
 function removePin(pin){
 const scope=pin.parentElement?.cat||p.s
 const key=pin.dataset.pin,name=pin.lastChild.textContent
 if(key.startsWith('widget:')){
 if((p.s.hiddenTools??=[]).includes(key.slice(7)))return
 p.s.hiddenTools.push(key.slice(7))
 undoPins.push(()=>{p.s.hiddenTools=p.s.hiddenTools.filter(x=>x!==key.slice(7))})
 }else{
 const value=key.slice(5)
 const rows=scope.docs.includes(value)?scope.docs:scope.links
 const pos=rows.findIndex(x=>(x.url||x)===value)
 if(pos<0)return
 const entry=rows.splice(pos,1)[0],appearance=scope.pinStyles?.[key]
 if(appearance)delete scope.pinStyles[key]
 undoPins.push(()=>{if(!rows.some(x=>(x.url||x)===value)){rows.splice(pos,0,entry);if(appearance)scope.pinStyles[key]=appearance}})
 }
 if(undoPins.length>30)undoPins.shift()
 p.persist()
 new Notice('已移除「'+name+'」。右键可撤销。')
 }
 view.currentPageOptions=()=>pageOptions(buttons[current])
 function pageMenu(e){
 const el=e.target
 const item=el.closest('[data-task-row],.checkRow')
 if(item){
 const menu=new Menu()
 const add=(name,id,fn)=>menu.addItem(i=>i.setTitle(name).setIcon(id).onClick(run(fn)))
 if(item.entry){
 const t=item.entry
 add('修改待办与排期','pencil',()=>view.addTask(t.due||'',t))
 add('新增待办','plus',()=>view.addTask())
 add('删除待办','trash-2',()=>view.deleteTask(t))
 }else{
 const h=item.habit
 add('修改打卡','pencil',()=>view.editCheckin(h))
 add('新增打卡','plus',()=>view.editCheckin())
 add('删除打卡','trash-2',()=>view.deleteCheckin(h))
 }
 e.preventDefault();e.stopPropagation()
 item.closest('dialog[open]')?.close()
 menu.showAtMouseEvent(e);return
 }
 if(el.closest('input,textarea,[contenteditable=true],dialog'))return
 const pin=el.closest('[data-pin]'),panel=el.closest('.panel'),nav=el.closest('[data-page]')
 if(e.composedPath().some(x=>x.matches?.('input,textarea,dialog,[contenteditable=true]')))return
 if(el.matches('.weekly-schedule')&&view.scheduleMenu?.(e))return
 if(!el.closest('.side,.surface,.hero')&&el.closest('a,button'))return
 const menu=new Menu()
 let n=0
 function action(label,symbol,cb){
 n++;menu.addItem(item=>item.setTitle(label).setIcon(symbol).onClick(run(cb)))
 }
 const memo=el.closest('.note')?.memo
 if(memo){
 const pinned=pinIndex(p.s,memo)>=0
 action(pinned?'取消置顶':'置顶',pinned?'pin-off':'pin',()=>{
 const pins=p.s.memoPins??=[],i=pinIndex(p.s,memo)
 if(i>=0)pins.splice(i,1)
 else pins.unshift({day:memo.f.basename,time:memo.time,index:memo.index})
 return p.persist()
 })
 action('编辑随记','pencil',()=>memoDialog(p,memo,false))
 action('删除随记','trash-2',()=>memoDialog(p,memo,true))
 }else if(pin){
 return pinMenu(e,p,pin,()=>removePin(pin),()=>pageOptions(buttons[current]))
 }



 else if(panel){
 const k=panel.dataset.widget
 if(k==='checkins')action('新增打卡','plus',()=>view.editCheckin())
 if(k==='todo'||k==='tasks')action('新增待办','plus',()=>view.addTask())
 if(k==='icons'){
 action('管理图标','layout-grid',view.manageIcons)
 if(undoPins.length)action('撤销移除图标','rotate-ccw',()=>{undoPins.pop()?.();p.persist()})
 if(pages[current]===widgets)for(const name of p.s.hiddenTools||[])action('恢复「'+name+'」图标','plus',()=>{p.s.hiddenTools=p.s.hiddenTools.filter(x=>x!==name);p.persist()})
 }
 const day=el.closest('[data-date]')
 if(k==='cal')action('新增待办','plus',()=>view.addTask(day?.dataset.date||stamp()))
 if(!day)action('移除「'+panel.querySelector('.handle span').textContent+'」组件','square-minus',()=>view.removeBlock(panel))
 }else if(el.closest('.hero')){
 action('收起页头','chevron-up',toggleHero)
 action('刷新诗词','refresh-cw',()=>view.heading(true))
 }else if(!el.closest('.side')){
 action('添加小组件','plus',view.addBlock)
 if(view.hasBlockUndo())action('撤销上次布局操作','undo-2',view.undoBlock)
 action('恢复默认布局','rotate-ccw',view.resetBlocks)
 action(hero.hidden?'展开页头':'收起页头','panel-top',toggleHero)
 action('页面设置','settings',()=>pageOptions(buttons[current]))
 }
















 if(nav)action('页面设置 · '+nav.title,'settings',()=>pageOptions(nav))
 if(nav)action('更换图标','shapes',()=>pickNavIcon(nav))

 if(!nav&&el.closest('.side'))action('新建页面','plus',()=>side.querySelector('.tool').click())
 if(nav)action('删除「'+nav.title+'」页面','trash-2',()=>confirmPage(nav.title))
 if(!nav&&el.closest('.side')&&p.s.removedPages?.length)action('恢复已删除的页面','archive-restore',view.restorePages)
 if(n){e.preventDefault();e.stopPropagation();menu.showAtMouseEvent(e)}
 }
 root.addEventListener('contextmenu',pageMenu,true)
 host.addEventListener('contextmenu',e=>{if(e.composedPath()[0]===host)pageMenu(e)})

 let drag=null
 function clearMarks(){for(const b of buttons)b.classList.remove('before','after','lift')}
 side.addEventListener('pointerdown',e=>{

 const b=e.target.closest('[data-page]')
 if(!b||e.button||!e.isPrimary)return
 drag={b,id:e.pointerId,y:e.clientY,from:buttons.indexOf(b)}
 side.setPointerCapture(e.pointerId)
 })
 side.addEventListener('pointermove',e=>{
 if(!drag||drag.id!==e.pointerId)return
 if(!drag.ghost&&Math.abs(e.clientY-drag.y)<6)return
 if(!drag.ghost){

 drag.ghost=document.createElement('div');drag.ghost.className='float';drag.ghost.textContent=drag.b.title;root.append(drag.ghost)
 }
 const rect=side.getBoundingClientRect()
 if(e.clientY<rect.top+22)side.scrollTop-=12
 if(e.clientY>rect.bottom-22)side.scrollTop+=12
 clearMarks();drag.b.classList.add('lift')
 drag.ghost.style.left=Math.max(0,rect.left-drag.ghost.offsetWidth-10)+'px'
 drag.ghost.style.top=e.clientY-15+'px'
 const others=buttons.filter(b=>b!==drag.b)
 const index=others.findIndex(b=>{const r=b.getBoundingClientRect();return e.clientY<r.top+r.height/2})
 drag.to=index<0?others.length:index
 if(index<0)others.at(-1).classList.add('after');else others[index].classList.add('before')
 })
 function end(e){
 if(!drag||e.pointerId!==drag.id)return
 const d=drag;drag=null;clearMarks();d.ghost?.remove()
 if(e.type!=='pointerup')return
 if(!d.ghost){d.b.click();return}
 if(d.from===d.to)return
 const active=pages[current],scroll=host.scrollTop
 for(const list of [buttons,pages])list.splice(d.to,0,list.splice(d.from,1)[0])
 const plus=side.querySelector('.tool')
 side.insertBefore(d.b,buttons[d.to+1]||plus)
 rail.insertBefore(pages[d.to],pages[d.to+1]||null)
 rail.style.transition='none';go(pages.indexOf(active));host.scrollTop=scroll
 void rail.offsetWidth;rail.style.transition=''
 p.s.navOrder=buttons.map(b=>b.title)
 p.saveData(p.s).catch(err=>new Notice(err.message))
 }
 for(const name of ['pointerup','pointercancel','lostpointercapture'])side.addEventListener(name,end)
 side.addEventListener('click',e=>{if(e.detail&&e.target.closest('[data-page]')){e.preventDefault();e.stopPropagation()}},true)
 view.registerDomEvent(document,'keydown',e=>{if(e.key==='Escape'&&drag)end({pointerId:drag.id,type:'cancel'})})
 build();view.goHome()
}


function createWeeklySchedule(view){
 const p=view.p,state=p.s.schedule||{}
 const host=document.createElement('div')
 host.className='weekly-schedule'
 const root=host.attachShadow({mode:'open'})
 root.innerHTML=`<style>${starryScrollCSS}
*{box-sizing:border-box}:host{margin:0;color-scheme:inherit;--bg:var(--orbit-bg,#181a20);--fg:var(--orbit-fg,#f2f4f9);--blue:var(--orbit-primary,#99b9ea);--purple:var(--orbit-secondary,#b5aadf);--pink:var(--orbit-accent,#e1a4b9);--line:color-mix(in srgb,var(--fg) 9%,transparent);--muted:color-mix(in srgb,var(--fg) 62%,var(--bg));background:var(--bg);color:var(--fg);font:14px "Segoe UI","Microsoft YaHei",sans-serif;display:block;height:100%;min-width:0}
button,input,select{font:inherit;color:inherit}button{display:inline-flex;align-items:center;justify-content:center;cursor:pointer;border:none;background:none;padding:6px 9px;border-radius:6px;color:var(--muted)}button:hover{background:var(--line);color:var(--fg)}button:focus-visible{outline:1px solid var(--blue)}svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.65;stroke-linecap:round;stroke-linejoin:round}
main{width:min(1320px,100%);min-width:0;border:1px solid color-mix(in srgb,var(--fg) 14%,transparent);border-radius:12px;overflow:hidden;container-type:inline-size;--row:48px}
header{display:flex;align-items:center;padding:16px 20px;gap:6px;border-bottom:1px solid var(--line)}header>svg{color:var(--blue);width:21px;height:21px;margin-right:4px}h1{font-size:16px;font-weight:550;margin:0 8px 0 0}#range{margin-right:auto;color:var(--muted);font-size:13px;font-variant-numeric:tabular-nums}#add{color:var(--blue);margin-left:4px}#today{color:var(--blue);font-size:13px}#scroll{height:clamp(345px,calc(100dvh - 160px),638px);overflow:auto;}
#grid{display:grid;grid-template-columns:58px repeat(7,minmax(0,1fr))}
.head,.all,.day{border-left:1px solid var(--line)}.head,.all{position:sticky;top:0;z-index:2;background:var(--bg);height:58px;display:flex;align-items:center;justify-content:center;gap:8px;color:var(--muted);font-size:12px;border-bottom:1px solid var(--line)}.head b{font-size:17px;font-weight:500;color:var(--fg);font-variant-numeric:tabular-nums}.now.head b{color:var(--blue)}.now.head{box-shadow:inset 0 -2px var(--blue);color:var(--blue)}.all{top:58px;height:38px;flex-direction:column;gap:2px;overflow:auto;justify-content:start;padding:4px;cursor:pointer}.all.label{justify-content:center;font-size:11px;cursor:default}.label{border-left:0}.now{background-color:color-mix(in srgb,var(--blue) 5%,var(--bg))}
.day,.time{height:calc(24 * var(--row));position:relative}.day{background-image:linear-gradient(var(--line) 1px,transparent 1px);background-size:100% var(--row);cursor:crosshair}.time span{position:absolute;right:10px;transform:translateY(-50%);color:var(--muted);font-size:11px;font-variant-numeric:tabular-nums}
.event{border-radius:4px;color:var(--c);background:color-mix(in srgb,var(--c) 12%,var(--bg));border-left:2px solid var(--c);font-size:13px;line-height:1.4;overflow:hidden;display:flex;justify-content:start;align-items:start;flex-direction:column;text-align:left;gap:3px;overflow-wrap:anywhere}.event:hover{background:color-mix(in srgb,var(--c) 22%,var(--bg));color:var(--fg)}.day .event{position:absolute}.all .event{min-height:28px;width:100%;padding:5px 7px;display:block;text-overflow:ellipsis;white-space:nowrap}.event small{font-size:11px;white-space:var(--small-space,nowrap);opacity:.85}
dialog{background:var(--bg);color:var(--fg);border:1px solid var(--line);border-radius:14px;width:min(390px,94vw);padding:24px}dialog::backdrop{background:#04051188}form{display:grid;gap:15px}form h2{font-size:17px;margin:0}form input:not([type=checkbox]),form select{width:100%;min-width:0;padding:10px;border:1px solid var(--line);border-radius:6px;background:var(--bg)}form div{display:flex;gap:12px}#remove{color:var(--pink)}#cancel{margin-left:auto}.primary{background:var(--blue);color:#171822;padding:7px 14px}
.narrow{padding:12px}.narrow h3{font-size:13px;font-weight:500;margin:12px 5px 7px;color:var(--muted)}.narrow h3.today{color:var(--blue)}.narrow button{width:100%;justify-content:start;margin:3px 0;padding:9px;flex-direction:row;gap:12px}.narrow time{min-width:82px;font-size:12px}
@container(max-width:940px){.event{font-size:12px}.head{gap:4px}.event small{font-size:10px}}
@container(max-width:540px){header{padding:12px 8px;gap:0;flex-wrap:wrap}header>svg{margin-right:7px}header button{padding:6px}h1{font-size:14px;margin-right:auto}#range{order:5;width:100%;padding-left:5px;font-size:12px;margin-top:4px}}
[hidden]{display:none!important}

.layout{display:grid;grid-template-columns:225px minmax(0,1fr)}
aside{padding:19px 16px;border-right:1px solid var(--line);background:#ffffff02}
.monthbar,.category{display:flex;align-items:center;gap:5px}
#monthName{margin-right:auto;font-weight:550}
#month{display:grid;grid-template-columns:repeat(7,1fr);margin:8px 0 22px;text-align:center}
#month>*{font-size:12px;height:29px;padding:5px 0}
#month span{color:var(--muted)}
#month .other{opacity:.45}
#month .selected{background:#99b9ea18;color:var(--blue);border-radius:0}
#month .today{font-weight:bold;color:var(--bg);background:var(--blue);border-radius:50%}
aside h3{font-size:13px;font-weight:500;border-top:1px solid var(--line);padding-top:18px;margin:14px 0 8px}
.category{height:40px}.category input{width:18px;height:20px;padding:0;background:none;border:0;cursor:pointer}
.category input::-webkit-color-swatch{border:none;border-radius:3px}
.category button{flex:1;justify-content:space-between;color:var(--fg)}.category .off{opacity:.4;text-decoration:line-through}
.category small{color:var(--muted)}
#grid{position:relative}.day,.time{height:var(--height);background-image:none}
.rule{position:absolute;width:100%;border-top:1px solid var(--line);pointer-events:none}
.gap{position:absolute;left:0;width:100%;height:26px;background:#1c1f27;color:var(--muted);font-size:11px;letter-spacing:.4px;border-radius:0;border-block:1px solid var(--line);z-index:1}
.gap:hover{background:#252936;color:var(--blue)}.time span{transform:translateY(2px)}
.event.tiny{font-size:11px;white-space:nowrap;display:block;padding:0 3px!important;text-overflow:ellipsis;line-height:1}
#times label{min-width:0;color:var(--muted);font-size:12px;flex:1}#times input{margin-top:6px;font-size:15px;color:var(--fg)}
#sideToggle{display:none}
@container(max-width:990px){.layout{grid-template-columns:1fr;position:relative}aside{display:none;position:absolute;inset:0 auto 0 0;width:225px;overflow:auto;z-index:5;background:var(--bg);box-shadow:10px 0 28px #0004}.open aside{display:block}#sideToggle{display:flex}header>svg{display:none}}

#scroll.stretch{cursor:ns-resize}

aside{max-height:clamp(345px,calc(100dvh - 160px),638px);overflow:auto;}
#checksTitle,.habitEdit{display:flex;align-items:center;justify-content:space-between}
#checksTitle{padding-top:10px;margin-bottom:4px}
#newHabit{font-size:18px;color:var(--purple);padding:0 6px}
.habitEdit{width:100%;color:var(--fg);padding:6px 1px;font-size:13px;gap:4px}
.habitEdit span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.habitEdit small{font-size:11px;white-space:nowrap;color:var(--muted)}
#deleteHabit{color:var(--pink)}#cancelHabit{margin-left:auto}
.head.folded{flex-direction:column;gap:0;font-size:10px;cursor:pointer;border-radius:0}
.folded.head b{font-size:13px;color:var(--muted)}.folded.head:after{content:'↔';color:var(--blue)}
.folded.day,.folded.all{background:repeating-linear-gradient(135deg,#ffffff03 0 2px,transparent 2px 7px);cursor:pointer}
button.head:hover{background:#252936}button.head:not(.folded){border-radius:0;padding:0}
#collapse{font-size:12px;color:var(--blue);padding:5px}
.day .event>span{display:block;max-width:100%;white-space:nowrap;text-overflow:ellipsis;overflow:hidden;flex-shrink:1;min-height:0}
.day .event small{flex:none;line-height:1.15;font-variant-numeric:tabular-nums}
.day .event.slim small{font-size:10px;white-space:pre-line}

main{display:flex;flex-direction:column;width:100%;height:100%;border:0;border-radius:0}
header{padding:8px 12px}
.layout{flex:1;min-height:0;grid-template-rows:minmax(0,1fr)}
aside,#scroll{height:100%;max-height:none;min-height:0;overscroll-behavior:contain}
.timeline{display:flex;flex-direction:column;min-height:0;min-width:0;overflow:hidden}
#grid{min-width:700px}
#inbox{min-height:44px;box-sizing:border-box;overscroll-behavior:contain}
#inbox.over{background:color-mix(in srgb,var(--purple) 19%,var(--bg));outline:1px dashed var(--purple);outline-offset:-3px}
#inbox .pending,.event,.pending button,.day .event{touch-action:none;cursor:grab;user-select:none}
.day .event:before,.day .event:after{content:"";position:absolute;left:0;right:0;height:7px;cursor:ns-resize;z-index:1}
.day .event:before{top:0}.day .event:after{bottom:0}
.day .event:hover:after,.day .event:hover:before{background:linear-gradient(currentColor,currentColor) center/20px 2px no-repeat;opacity:.65}
.timeline.moving{cursor:grabbing;user-select:none}
.timeline.moving .event,.timeline.moving .band,.timeline.moving .pending{pointer-events:none}
.timeline.moving .source{opacity:.2}
.day .ghost,.all .ghost{position:absolute;left:2px;top:0;z-index:2;min-width:108px;display:flex;flex-direction:column;gap:2px;padding:3px 6px;pointer-events:none;border:1px solid var(--c);border-radius:5px;color:var(--c);background:color-mix(in srgb,var(--c) 18%,var(--bg));font-size:12px;overflow:hidden}
.ghost span{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.ghost small{white-space:nowrap}
#zoomValue{color:var(--muted);font-size:11px;padding:2px}
#scroll{overflow-anchor:none;flex:1;min-height:0}
#inbox{display:flex;align-items:center;flex-wrap:wrap;gap:7px;max-height:28%;overflow:auto;padding:10px 12px;border-top:1px dashed var(--line);background:color-mix(in srgb,var(--purple) 4%,var(--bg))}
#inbox:empty{display:none}
#inbox strong{font-size:12px;font-weight:500;color:var(--purple);margin-right:6px}
#inbox .pending{border:1px dashed color-mix(in srgb,var(--purple) 55%,transparent);display:flex;align-items:center;padding:2px 8px;border-radius:7px;max-width:100%;gap:4px}
.pending button{padding:4px 2px;display:block;text-align:left;white-space:nowrap;text-overflow:ellipsis;overflow:hidden;color:var(--fg);font-size:13px}
.pending input{accent-color:var(--purple);cursor:pointer}
.pending.finished button{text-decoration:line-through;color:var(--muted)}
#inbox .moreDone{font-size:11px}

.band{position:absolute;z-index:1;left:58px;right:0;height:32px;display:flex;gap:14px;align-items:center;justify-content:start;background:color-mix(in srgb,var(--purple) 9%,var(--bg));border:1px dashed color-mix(in srgb,var(--purple) 40%,transparent);color:var(--purple);border-radius:4px;padding:4px 12px}
.band:hover{background:color-mix(in srgb,var(--purple) 16%,var(--bg))}
.band span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.band small{margin-left:auto;white-space:nowrap}
.narrow .band{position:static;width:100%;margin:4px 0}
.day .event{cursor:pointer;justify-content:start}
.day .event .caption{position:absolute;left:4px;right:3px;display:flex;flex-direction:column;gap:2px;text-align:left;overflow:hidden;white-space:nowrap}
.caption span{overflow:hidden;text-overflow:ellipsis}
.time span{font-size:10px}
@container(max-width:450px){#range{display:none}header{gap:0;padding:4px;flex-wrap:wrap}#collapse{font-size:11px}h1{font-size:12px}.narrow time{min-width:62px}.narrow button{gap:6px}}
.day,.all{cursor:default}.folded{cursor:pointer}
#detail{width:min(350px,92vw);user-select:text}
.detailTitle{display:flex;justify-content:space-between;align-items:center;color:var(--blue);font-size:13px}
#closeDetail{font-size:21px;line-height:1;padding:0 5px}
#detailName{font-size:19px;line-height:1.5;margin:14px 0;overflow-wrap:anywhere}
#detailFields{border-top:1px solid var(--line);padding-top:15px;margin:0;display:grid;grid-template-columns:65px 1fr;gap:12px}
#detailFields dt{color:var(--muted)}#detailFields dd{margin:0}
.category .swatch{width:15px;height:13px;border-radius:4px;padding:0;flex:none}
</style>
<main><header><button id="sideToggle" title="分类与日历">☰</button><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4m8-4v4M8 15h2m4 0h2"/></svg><h1>日程图</h1><span id="range"></span>
<button id="collapse" hidden>收起空白</button><button id="zoomValue" title="重置缩放" hidden></button><button id="prev" title="上一周" data-icon="left"></button><button id="today">今天</button><button id="next" title="下一周" data-icon="right"></button></header><div class="layout" id="layout"><aside>
<div class="monthbar"><span id="monthName"></span><button id="backMonth" data-icon="left" title="上月"></button><button id="forwardMonth" data-icon="right" title="下月"></button></div>
<div id="month"></div><h3>日程分类</h3><div id="categories"></div>
<h3 id="checksTitle">固定打卡</h3><div id="habits"></div></aside><div class="timeline"><div id="scroll"></div><div id="inbox"></div></div></div></main>
<dialog id="detail"><div class="detailTitle"><strong id="detailKind"></strong><button id="closeDetail" aria-label="关闭">×</button></div><h2 id="detailName"></h2><dl id="detailFields"></dl></dialog>
<dialog id="habitDialog"><form id="habitForm"><h2 id="habitTitle"></h2>
<input id="habitName" placeholder="打卡名称" maxlength="32" required>
<select id="frequency"><option value="daily">每日</option><option value="work">工作日（周一至周五）</option></select>
<input id="habitTime" type="time" required aria-label="固定时间">
<div><button type="button" id="deleteHabit">删除</button><button type="button" id="cancelHabit">取消</button><button class="primary">保存</button></div></form></dialog>
<dialog id="editor"><form id="form"><h2 id="heading"></h2><textarea rows="2" style="width:100%;resize:vertical;background:transparent;color:inherit;border:1px solid var(--line)" required id="nameField" placeholder="输入日程名称" aria-label="名称"></textarea><input type="date" id="dateField"><label><input type="checkbox" id="whole"> 全天</label><div id="times"><label>开始<input type="time" id="start" required></label><label>结束<input type="time" id="end" required></label></div><select id="type"></select><label id="doneRow" hidden><input id="taskDone" type="checkbox"> 已完成</label><div><button type="button" id="remove">删除</button><button type="button" id="cancel">取消</button><button class="primary">保存</button></div></form></dialog>
`
 for(const event of ['wheel','pointerdown','keydown','click'])host.addEventListener(event,e=>e.stopPropagation())
const $=id=>root.getElementById(id),paths={plus:'M12 4v16M4 12h16',left:'m15 6-6 6 6 6',right:'m9 6 6 6-6 6'}
root.querySelectorAll('[data-icon]').forEach(b=>b.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 24 24"><path d="'+paths[b.dataset.icon]+'"/></svg>'))
const cats=['学习','工作','娱乐'],colors=state.colors||['#b5aadf','#99b9ea','#e1a4b9'],pad=n=>String(n).padStart(2,'0'),key=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()),plus=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n),mon=d=>plus(d,-((d.getDay()+6)%7)),clock=n=>pad(Math.floor(n/60))+':'+pad(n%60),mins=s=>+s.slice(0,2)*60 + +s.slice(3),date=s=>new Date(s+'T12:00:00')
let focusDay=new Date(),row=p.s.scheduleZoom||48,editID,week=mon(focusDay)

let scheduled=[],unplanned=[],activeTask=null,showFinished=false
function details(entry,habit){
 const dialog=$('detail'),fields=$('detailFields')
 const task=entry?.task
 $('detailKind').textContent=habit?'固定打卡':entry.d?'日程详情':'未排期待办'
 $('detailName').style.whiteSpace='pre-line';$('detailName').textContent=habit?.name??task.label
 fields.replaceChildren()
 function field(name,value){el(fields,'dt','',name);el(fields,'dd','',value)}
 if(habit){
 field('重复',habit.freq==='daily'?'每日':'工作日（周一至周五）')
 field('时间',habit.time)
 }else{
 field('日期',entry.d?entry.d+'  周'+'日一二三四五六'[date(entry.d).getDay()]:'未排期')
 if(entry.d)field('时间',entry.b?clock(entry.a)+' – '+clock(entry.b):'全天')
 field('分类',cats[entry.c])
 field('状态',task.done?'已完成':'未完成')
 }
 dialog.showModal()
}
$('closeDetail').onclick=()=>$('detail').close()
$('detail').onclick=ev=>{
 if(ev.target!==$('detail'))return
 const r=ev.target.getBoundingClientRect()
 if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)ev.target.close()
}
view.showItem=(task,h)=>{
 const m=new Modal(view.app)
 m.setTitle(h?'打卡详情':'待办详情')
 const title=m.contentEl.createEl('h3',{text:h?h.name:task.label})
 title.style.whiteSpace='pre-line'
 title.style.overflowWrap='anywhere'
 const field=(name,value)=>new Setting(m.contentEl).setName(name).setDesc(value)
 if(h){
 field('重复',h.freq==='daily'?'每日':'工作日（周一至周五）')
 field('固定时间',h.time)
 field('今日状态',h.days?.includes(stamp())?'已打卡':'未打卡')
 field('累计打卡',(h.days?.length||0)+' 天')
 }else{
 field('日期',task.due||'未排期')
 if(task.due)field('时间',task.b?clock(task.a)+' – '+clock(task.b):'全天')
 field('分类',cats[task.category])
 field('状态',task.done?'已完成':'未完成')
 }
 m.open()
}
function renderInbox(){
 const rootBox=$('inbox');rootBox.replaceChildren()

 const completed=unplanned.filter(t=>t.done).length
 el(rootBox,'strong','','未排期 · '+(unplanned.length-completed))
 for(const task of unplanned){
 if(task.done&&!showFinished)continue
 const row=el(rootBox,'div','pending'+(task.done?' finished':''))
 row.entry={task,c:task.category,d:"",a:0,b:0,t:task.label}
 const b=el(row,'button','',task.label);b.title=task.label
 row.onclick=()=>details(row.entry)
 }
 if(completed)el(rootBox,'button','moreDone',showFinished?'收起已完成':'已完成 '+completed).onclick=()=>{showFinished=!showFinished;renderInbox()}
}
view.localSchedule=()=>data.map(e=>({local:e,index:e.id,done:!!e.done,label:e.t,category:e.c,due:e.d,a:e.a,b:e.b,text:(e.example?'[示例] ':'')+e.t+' 📅 '+e.d+(e.b?' '+clock(e.a)+'-'+clock(e.b):'')}))
view.deleteLocal=id=>{data=data.filter(e=>e.id!==id);persist()}
view.saveLocal=persist

view.syncTasks=items=>{
 unplanned=items.filter(t=>!t.due)
 scheduled=items.filter(t=>t.due).map(t=>({task:t,d:t.due,t:t.label,c:t.category,a:t.a,b:t.b}))
 render()
}
let data=state.events||[],habits=state.habits||[],editingHabit
const openDays=new Set()
function persist(){
 p.s.schedule={events:data,habits,colors};drawChecks()
 p.saveData(p.s).catch(e=>new Notice(e.message))
}
function el(parent,tag,cls,text){let x=document.createElement(tag);x.className=cls||'';x.textContent=text||'';parent.append(x);return x}
function save(){persist();$('editor').close();render()}

let minuteAt=y=>y*60/row
let compact=false,expanded=new Set(),hidden=new Set(),month=focusDay,position=m=>m/60*row
const closeSide=()=>$('layout').classList.remove('open')
$('sideToggle').onclick=()=>$('layout').classList.toggle('open')
$('scroll').addEventListener('click',closeSide)
for(const [id,n] of [['backMonth',-1],['forwardMonth',1]])$(id).onclick=()=>{month=new Date(month.getFullYear(),month.getMonth()+n,1);sidebar()}

const checkBox=view.checkinBox=document.createElement('section')
checkBox.className='checkinBox'
let lastCheckDay=''
function drawChecks(){
 const today=new Date(),day=lastCheckDay=stamp(today)
 const active=habits.filter(h=>h.freq==='daily'||(today.getDay()>0&&today.getDay()<6)).sort((a,b)=>a.time.localeCompare(b.time))
 checkBox.replaceChildren()
 const head=el(checkBox,'div','row')
 const heading=el(head,'h2');heading.innerHTML=icon('clock');heading.append('今日打卡')
 el(head,'small','',active.filter(h=>h.days?.includes(day)).length+' / '+active.length)
 for(const h of active){
 const line=el(checkBox,'div','checkRow');line.habit=h
 const check=el(line,'input')
 check.type='checkbox';check.checked=h.days?.includes(day)||false
 check.setAttribute('aria-label','打卡 · '+h.name)
 const detail=el(line,'button','entryDetail')
 el(detail,'span','',h.name);el(detail,'time','checkTime',h.time)
 line.onclick=e=>{if(e.target!==check)view.showItem(null,h)}
 check.onchange=()=>{
 if(stamp()!==day){drawChecks();return}
 const done=new Set(h.days||[])
 if(check.checked)done.add(day);else done.delete(day)
 h.days=[...done];delete h.example;persist();render()
 }
 }
 if(!active.length)el(checkBox,'div','empty','今天暂无打卡项')
 const add=el(checkBox,'button','checkAdd','＋　新增打卡')
 add.onclick=()=>view.editCheckin()
}
view.editCheckin=h=>{
 const m=new Modal(view.app)
 m.setTitle(h?'编辑打卡':'新增打卡')
 const input=m.contentEl.createEl('input',{placeholder:'打卡名称'})
 input.maxLength=32;input.value=h?.name||'';input.style.width='100%'
 let freq=h?.freq||'daily'
 new Setting(m.contentEl).setName('重复').addDropdown(d=>d.addOption('daily','每日').addOption('work','工作日（周一至周五）').setValue(freq).onChange(v=>freq=v))
 const time=new Setting(m.contentEl).setName('固定时间').controlEl.createEl('input',{type:'time'})
 time.value=h?.time||'08:00'
 time.onwheel=e=>{if(e.deltaY&&!e.ctrlKey&&time.value){e.preventDefault();time.value=clock(clamp(mins(time.value)+(e.deltaY>0?15:-15),0,1439))}}
 function submit(){
 const name=input.value.trim()
 if(!name||!time.value)return new Notice('请填写打卡名称和时间')
 const item=h||{};delete item.example;Object.assign(item,{name,time:time.value,freq})
 if(!h)habits.push(item)
 storeHabits();m.close()
 }
 const controls=new Setting(m.contentEl)
 if(h)controls.addButton(b=>b.setWarning().setButtonText('删除').onClick(()=>{
 if(!confirm('删除该打卡项及其打卡记录？'))return
 habits=habits.filter(x=>x!==h);storeHabits();m.close()
 }))
 controls.addButton(b=>b.setButtonText('取消').onClick(()=>m.close())).addButton(b=>b.setCta().setButtonText('保存').onClick(submit))
 input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)submit()}
 m.open();input.focus()
}
drawChecks()
view.registerInterval(window.setInterval(()=>{if(stamp()!==lastCheckDay)drawChecks()},30000))
function storeHabits(){persist();render()}
function recurrence(h){return h.freq==='daily'?'每日':'工作日'}
function drawHabits(){
 $('habits').replaceChildren()
 for(const h of habits.sort((a,b)=>a.time.localeCompare(b.time))){
 const b=el($('habits'),'button','habitEdit')
 el(b,'span','',h.name);el(b,'small','',recurrence(h)+'  '+h.time)
 b.habit=h;b.onclick=()=>details(null,h)
 }
}
function habitBand(parent,h){
 const b=el(parent,'button','band')
 el(b,'time','',h.time);el(b,'span','',h.name);el(b,'small','',recurrence(h))
 b.habit=h;b.onclick=()=>details(null,h)
 return b
}
function editHabit(h){
 editingHabit=h;$('habitTitle').textContent=h?'编辑打卡':'新建打卡'
 $('habitName').value=h?.name||'';$('frequency').value=h?.freq||'daily'
 $('habitTime').value=h?.time||'08:00';$('deleteHabit').hidden=!h;$('habitDialog').showModal()
}

$('cancelHabit').onclick=()=>$('habitDialog').close()
$('deleteHabit').onclick=()=>{if(confirm('删除该打卡项及其打卡记录？')){habits=habits.filter(h=>h!==editingHabit);storeHabits();$('habitDialog').close()}}
$('habitForm').onsubmit=ev=>{
 ev.preventDefault();const name=$('habitName').value.trim();if(!name)return
 const h=editingHabit||{};delete h.example;Object.assign(h,{name,freq:$('frequency').value,time:$('habitTime').value})
 if(!editingHabit)habits.push(h);storeHabits();$('habitDialog').close()
}
$('habitTime').onwheel=ev=>{if(ev.deltaY&&ev.target.value&&!ev.ctrlKey){ev.preventDefault();ev.target.value=clock(clamp(mins(ev.target.value)+(ev.deltaY>0?15:-15),0,1439))}}
$('collapse').onclick=()=>{openDays.clear();expanded.clear();render(true)}
function sidebar(){
 drawHabits()

 const first=new Date(month.getFullYear(),month.getMonth(),1),begin=mon(first),weekStart=mon(focusDay)
 $('monthName').textContent=(first.getFullYear()===new Date().getFullYear()?'':first.getFullYear()+' 年 ')+(first.getMonth()+1)+' 月'
 $('month').replaceChildren()
 for(const c of '一二三四五六日')el($('month'),'span','',c)
 for(let i=0;i<42;i++){
 const d=plus(begin,i),b=el($('month'),'button','',d.getDate())
 b.classList.toggle('other',d.getMonth()!==month.getMonth())
 b.classList.toggle('selected',key(mon(d))===key(weekStart))
 b.classList.toggle('today',key(d)===key(new Date()))
 b.onclick=()=>{focusDay=month=d;expanded.clear();openDays.clear();closeSide();render(true)}
 }
 cats.forEach((name,i)=>{
 const b=$('cat'+i);b.classList.toggle('off',hidden.has(i))
 b.querySelector('small').textContent=scheduled.filter(e=>e.c===i&&key(mon(date(e.d)))===key(weekStart)).length
 })
}
cats.forEach((name,i)=>{
 const wrap=el($('categories'),'div','category'),input=el(wrap,'input'),b=el(wrap,'button','',name)
 input.type='color';input.value=colors[i];input.hidden=true
 const swatch=el(wrap,'button','swatch');wrap.insertBefore(swatch,b);swatch.style.background=colors[i]
 swatch.title=name;swatch.onclick=()=>b.click()
 input.onchange=()=>{swatch.style.background=colors[i]=input.value;persist();render()}
 b.id='cat'+i;el(b,'small');b.onclick=()=>{hidden.has(i)?hidden.delete(i):hidden.add(i);expanded.clear();openDays.clear();render(true)}
})
for(const id of ['start','end'])$(id).addEventListener('wheel',ev=>{
 if(!ev.deltaY||ev.ctrlKey||!$(id).value)return
 ev.preventDefault()
 const next=mins($(id).value)+(ev.deltaY>0?15:-15)
 if(next>=0&&next<=1439)$(id).value=clock(next)
},{passive:false})

const clamp=(v,lo,hi)=>Math.min(hi,Math.max(lo,v))
function clearExamples(){
 if(!confirm('仅清除未编辑的示例日程和示例打卡项？'))return
 data=data.filter(e=>!e.example);habits=habits.filter(h=>!h.example)
 expanded.clear();persist();p.refresh();render(true)
}
const timeline=root.querySelector('.timeline'),scroll=$('scroll'),inbox=$('inbox')
let gesture=null,endPosition=position,saving=false
function confirmDelete(label,fn,message='日程图和待办中的对应记录将一并删除。'){
 const m=new Modal(view.app)
 m.setTitle('删除「'+label+'」？')
 new Setting(m.contentEl).setDesc(message)
 .addButton(b=>b.setButtonText('取消').onClick(()=>m.close()))
 .addButton(b=>b.setWarning().setButtonText('删除').onClick(run(async()=>{m.close();await fn()})))
 m.open()
}
view.deleteTask=t=>confirmDelete(t.label,()=>removeTask(t))
view.deleteCheckin=h=>confirmDelete(h.name,()=>{
 habits=habits.filter(x=>x!==h);storeHabits()
},'该打卡项及其打卡记录将一并删除。')
async function removeTask(t){
 if(t.local){view.deleteLocal(t.local.id);p.refresh();return}
 if(t.file?.path!==p.s.task)throw Error('待办文件已改变，请重试')
 await view.app.vault.process(t.file,raw=>{
 const lines=raw.split('\n')
 if(lines[t.index]!==t.line)throw Error('待办内容已改变，请重试')
 lines.splice(t.index,1);return lines.join('\n')
 })
 p.refresh()
}
async function moveTask(e,d,a,b){
 const task=e.task
 if(saving||!task||(e.d===d&&e.a===a&&e.b===b))return
 saving=true
 try{
 if(d)hidden.delete(task.category)
 if(!d&&task.done)showFinished=true
 await view.writeTask(task,task.label,d,a,b,task.category,task.done)
 if(d&&b){
 const top=position(a)
 if(top<scroll.scrollTop||top>scroll.scrollTop+scroll.clientHeight-138)scroll.scrollTop=Math.max(0,top-55)
 }
 }finally{saving=false}
}
view.scheduleMenu=ev=>{
 const target=ev.composedPath().find(x=>x?.nodeType===1)
 const block=target?.closest('.event,.pending,.band,.habitEdit'),col=target?.closest('.day,.all'),category=target?.closest('.category')
 if(!target||target.closest('dialog'))return false
 const menu=new Menu()
 const add=(label,symbol,fn)=>menu.addItem(item=>item.setTitle(label).setIcon(symbol).onClick(run(fn)))
 if(category){
 add('修改分类颜色','palette',()=>category.querySelector('input').click())
 }else if(block?.habit){
 const h=block.habit
 add('修改打卡项','pencil',()=>editHabit(h))
 add('新增打卡项','plus',()=>editHabit(null))
 add('删除打卡项','trash-2',()=>view.deleteCheckin(h))
 }else if(block?.entry){
 const e=block.entry
 add('修改','pencil',()=>edit(e))
 add('新增','plus',()=>e.d?edit(null,date(e.d),Math.min(1425,e.b||540),!e.b):view.addTask(''))
 if(e.d)add('移回未排期','inbox',()=>moveTask(e,'',0,0))
 add('删除','trash-2',()=>view.deleteTask(e.task))
 }else if(target.closest('#checksTitle,#habits')){
 add('新增打卡项','plus',()=>editHabit(null))
 }else if(target.closest('#inbox')){
 add('新增未排期待办','inbox',()=>view.addTask(''))
 }else if(!col?.dateKey){
 add('新增日程','plus',()=>edit(null,focusDay,540,false))
 if(data.some(e=>e.example)||habits.some(h=>h.example))add('清除示例','eraser',clearExamples)
 add('移除「日程图」组件','square-minus',()=>view.removeBlock(host.closest('.panel')))
 }else{
 const all=col?.classList.contains('all')
 const start=!col?.dateKey?540:all?0:clamp(Math.floor(minuteAt(ev.clientY-col.getBoundingClientRect().top)/15)*15,0,1425)
 add('新增日程','plus',()=>edit(null,col?.dateKey?date(col.dateKey):focusDay,start,!!all))










 }
 ev.preventDefault();ev.stopPropagation();menu.showAtMouseEvent(ev);return true
}
function updateZoom(){
 $('zoomValue').hidden=row===48
 $('zoomValue').textContent=Math.round(row/48*100)+'%'
}
function zoom(next,clientY){
 if(gesture||next===row)return
 const t=scroll.querySelector('.time'),y=clientY-t.getBoundingClientRect().top
 const minute=Math.round(minuteAt(y)),anchor=position(minute)
 row=p.s.scheduleZoom=next
 updateZoom();render()
 if(anchor&&position(minute))scroll.scrollTop+=position(minute)-anchor
 p.saveData(p.s).catch(err=>new Notice(err.message))
}
updateZoom()
$('zoomValue').onclick=()=>zoom(48,scroll.getBoundingClientRect().top+140)
root.addEventListener('wheel',ev=>{
 if(ev.ctrlKey||ev.metaKey){
 ev.stopPropagation();ev.preventDefault()
 if(ev.deltaY)zoom(clamp(row+(ev.deltaY>0?-8:8),24,144),ev.clientY)
 }else if(gesture?.active){ev.stopPropagation();ev.preventDefault()}
},{passive:false,capture:true})
function preview(){
 const g=gesture
 if(!g?.active)return
 const e=g.entry,r=scroll.getBoundingClientRect(),ir=inbox.getBoundingClientRect()
 const inside=g.x>=r.left&&g.x<r.right,over=inside&&g.y>=ir.top&&g.y<ir.bottom&&g.mode==='move'&&!!e.d
 inbox.classList.toggle('over',over)
 g.ghost.remove();g.next=null
 if(over){g.next=['',0,0];return}
 if(!inside||g.y<r.top+58||g.y>=r.bottom)return
 const cols=[...scroll.querySelectorAll('.day')]
 const idx=g.mode==='move'?cols.findIndex(col=>{const cr=col.getBoundingClientRect();return g.x>=cr.left&&g.x<cr.right}):cols.findIndex(col=>col.dateKey===e.d)
 if(idx<0)return
 const col=cols[idx],cr=col.getBoundingClientRect()
 const all=g.y<r.top+96&&g.mode==='move'
 let a=0,b=0
 if(!all){
 const snapped=Math.round(minuteAt(g.y-cr.top-g.offset)/15)*15
 if(g.mode==='start'){a=clamp(snapped,0,e.b-15);b=e.b}
 else if(g.mode==='end'){a=e.a;b=clamp(snapped,a+15,1439)}
 else{
 const len=e.b?e.b-e.a:60
 a=clamp(snapped,0,1425);b=Math.min(a+len,1439)
 if(e.b&&a+len>1439){a=Math.max(0,Math.floor((1439-len)/15)*15);b=a+len}
 }
 }
 g.next=[col.dateKey,a,b]
 const dst=all?scroll.querySelectorAll('.all:not(.label)')[idx]:col
 dst.append(g.ghost);g.ghost.replaceChildren()
 const height=all?32:Math.max(23,endPosition(b)-position(a)-2)
 Object.assign(g.ghost.style,{top:(all?1:position(a))+'px',height:height+'px',width:Math.max(108,cr.width-4)+'px',left:idx>=5?'auto':'2px',right:idx>=5?'2px':'auto'})
 if(height>=42)el(g.ghost,'span','',e.task.label)
 el(g.ghost,'small','',all?'全天':clock(a)+' – '+clock(b))
}
function pan(){
 const g=gesture;if(!g?.active)return
 const r=scroll.getBoundingClientRect()
 if(g.x>=r.left&&g.x<r.right&&g.y>r.top+96&&g.y<r.bottom){
 
 const dy=g.y<r.top+123?-6:g.y>r.bottom-26?6:0
 const dx=g.x<r.left+40?-6:g.x>r.right-30?6:0
 if(!dx&&!dy)g.panReady=true
 if(g.panReady&&(dx||dy)){scroll.scrollBy(dx,dy);preview()}
 }
 g.frame=requestAnimationFrame(pan)
}
timeline.addEventListener('pointerdown',ev=>{
 const b=ev.target.closest('.event,.pending')
 if(!b?.entry||gesture||saving||ev.button||!ev.isPrimary)return
 const r=b.getBoundingClientRect(),edge=b.closest('.day')?7:0
 const mode=edge&&ev.clientY-r.top<edge?'start':edge&&r.bottom-ev.clientY<edge?'end':'move'
 gesture={panReady:!!b.entry.d,entry:b.entry,id:ev.pointerId,mode,x0:ev.clientX,y0:ev.clientY,offset:edge?ev.clientY-(mode==='end'?r.bottom+3:r.top):0,scroll:scroll.scrollTop}
 b.setPointerCapture(ev.pointerId)
})
timeline.addEventListener('pointermove',ev=>{
 const g=gesture;if(!g||g.id!==ev.pointerId)return
 g.x=ev.clientX;g.y=ev.clientY
 if(!g.active){
 if(Math.hypot(g.x-g.x0,g.y-g.y0)<5)return

 const firstTick=[...scroll.querySelectorAll('.time span')].find(t=>t.offsetTop>=g.scroll)
 const minute=g.entry.b?g.entry.a:firstTick?mins(firstTick.textContent):480
 const anchor=position(minute)||0
 g.active=true;timeline.setPointerCapture(g.id)
 timeline.classList.add('moving')
 render()
 scroll.scrollTop=Math.max(0,anchor?g.scroll+position(minute)-anchor:position(minute)-20)
 for(const el of timeline.querySelectorAll('.event,.pending'))if(el.entry.task===g.entry.task)el.classList.add('source')
 g.ghost=el(timeline,'div','ghost');g.ghost.style.setProperty('--c',colors[g.entry.c])
 g.frame=requestAnimationFrame(pan)
 }
 preview()
})
function finishDrag(commit){
 const g=gesture;gesture=null
 if(!g?.active)return
 cancelAnimationFrame(g.frame);timeline.classList.remove('moving');inbox.classList.remove('over')
 if(timeline.hasPointerCapture(g.id))timeline.releasePointerCapture(g.id)
 g.ghost.remove();render();scroll.scrollTop=g.scroll
 if(commit&&g.next)run(()=>moveTask(g.entry,...g.next))()
}
view.registerDomEvent(window,'pointerup',ev=>{if(gesture?.id===ev.pointerId){if(gesture.active){gesture.x=ev.clientX;gesture.y=ev.clientY;preview()}finishDrag(true)}})
view.registerDomEvent(window,'pointercancel',ev=>{if(gesture?.id===ev.pointerId)finishDrag(false)})
view.registerDomEvent(window,'blur',()=>finishDrag(false))
view.registerDomEvent(window,'keydown',ev=>{if(ev.key==='Escape')finishDrag(false)})
view.register(()=>{if(gesture?.frame)cancelAnimationFrame(gesture.frame)})
function render(reset=false){

 const box=$('scroll'),old=box.scrollTop,base=mon(focusDay),ds=Array.from({length:7},(_,i)=>plus(base,i))
 renderInbox();sidebar();const list=scheduled.filter(e=>!hidden.has(e.c)).sort((a,b)=>a.a-b.a),fmt=d=>(d.getMonth()+1)+'月'+d.getDate()+'日'
 $('range').textContent=shortDay(key(base))+' – '+(key(base).slice(0,7)===key(ds[6]).slice(0,7)?ds[6].getDate()+'日':shortDay(key(ds[6])))
 box.replaceChildren()
 compact=false
 const now=d=>key(d)===key(new Date())?' now':'',events=d=>list.filter(e=>e.d===key(d))
 function card(parent,e){let b=el(parent,'button','event',e.t);b.entry=e;b.style.setProperty('--c',colors[e.c]);if(e.task?.done){b.style.opacity='.65';b.style.textDecoration='line-through'}b.title=cats[e.c]+' · '+e.t+(e.b?' '+clock(e.a)+' – '+clock(e.b):'');b.onclick=ev=>{ev.stopPropagation();details(e)};return b}

 const emptyDay=d=>!events(d).length,folded=d=>emptyDay(d)&&!openDays.has(key(d))
 function toggleDay(d){const k=key(d);if(openDays.has(k))openDays.delete(k);else openDays.add(k);render()}
 $('collapse').hidden=!expanded.size&&!ds.some(d=>emptyDay(d)&&!folded(d))
 const grid=el(box,'div');grid.id='grid'
 const allEmpty=ds.every(folded)
 grid.style.gridTemplateColumns='58px '+ds.map(d=>folded(d)&&!allEmpty?'42px':'minmax(0,1fr)').join(' ')
 el(grid,'div','head label')
 for(let d of ds){let x=el(grid,emptyDay(d)?'button':'div','head'+now(d)+(folded(d)?' folded':''));
 if(emptyDay(d)){x.onclick=()=>toggleDay(d);x.title=folded(d)?'展开日期':'收起日期';if(!folded(d))el(x,'span','','↤')}
 el(x,'span','','周'+'日一二三四五六'[d.getDay()]);el(x,'b','',pad(d.getDate()))}
 el(grid,'div','all label','全天')
 for(let d of ds){let x=el(grid,'div','all'+now(d));x.dateKey=key(d);if(folded(d)){x.classList.add('folded');x.onclick=()=>toggleDay(d);continue}events(d).filter(e=>!e.b).forEach(e=>card(x,e))}
 const slots=d=>events(d).filter(e=>e.b).sort((a,b)=>a.a-b.a||b.b-a.b)
 const timed=ds.flatMap(slots),ticks=[],gaps=[]
 // Map time to pixels once per week. Reserve readable heights without modifying durations.
 const scale=new Float64Array(1440).fill(row/60)
 for(const e of [...timed].sort((a,b)=>(a.b-a.a)-(b.b-b.a))){
 const length=e.b-e.a
 if(length<=0)continue
 const overlap=timed.some(t=>t!==e&&t.d===e.d&&t.a<e.b&&t.b>e.a)
 const minimum=overlap||box.clientWidth<850?56:44
 let actual=0

 const cuts=[e.a,...habits.map(h=>mins(h.time)).filter(m=>m>e.a&&m<e.b),e.b]
 let start=e.a,finish=e.a
 for(let i=1;i<cuts.length;i++)if(cuts[i]-cuts[i-1]>finish-start){start=cuts[i-1];finish=cuts[i]}
 actual=0
 for(let m=start;m<finish;m++)actual+=scale[m]
 if(actual<minimum)for(let m=start;m<finish;m++)scale[m]+=(minimum-actual)/(finish-start)
 }
 const startPx=new Float64Array(1441),endPx=new Float64Array(1441)

 const bands=habits.map(h=>({h,at:mins(h.time)}))
 let y=0
 const empty=h=>!bands.some(b=>Math.floor(b.at/60)===h)&&!timed.some(e=>e.a<(h+1)*60&&e.b>h*60)
 for(let i=0;i<24;){
 let end=i
 if(!gesture?.active)while(end<24&&empty(end))end++
 const id=i+'-'+end
 if(end>i){
 const open=expanded.has(id);gaps.push({i,end,y,id,open});y+=26;if(!open){i=end;continue}
 }
 for(let h=i;h<Math.max(i+1,end);h++){
 const tick={h,y};ticks.push(tick)
 for(let m=h*60;m<(h+1)*60;m++){for(const band of bands)if(band.at===m){band.y=y;y+=36}
 startPx[m]=y;y+=scale[m];endPx[m+1]=y}
 tick.end=y
 }
 i=Math.max(i+1,end)
 }
 grid.style.setProperty('--height',y+'px')
 position=m=>m===1440?endPx[m]:startPx[m]
 minuteAt=pixel=>{
 const t=ticks.find(t=>t.y<=pixel&&pixel<t.end)
 if(!t)return pixel<=0?0:1440
 let m=t.h*60
 while(m<t.h*60+59&&endPx[m+1]<=pixel)m++
 return m+Math.max(0,pixel-startPx[m])/scale[m]
 }
 endPosition=m=>endPx[m]
 const time=el(grid,'div','time')
 for(const t of ticks)el(time,'span','',pad(t.h)+':00').style.top=t.y+'px'
 for(const band of bands){
 const b=habitBand(grid,band.h)
 b.style.top=(96+band.y+2)+'px'
 }
 for(const g of gaps){
 const btn=el(grid,'button','gap',clock(g.i*60)+' – '+clock(g.end*60)+(g.open?'　收起 ⌃':'　⌄'))
 btn.gap=g;btn.style.top=(96+g.y)+'px';btn.onclick=()=>{if(g.open)expanded.delete(g.id);else expanded.add(g.id);render()}
 }
 for(let d of ds){let x=el(grid,'div','day'+now(d));x.dateKey=key(d)
 for(const t of ticks)el(x,'div','rule').style.top=t.y+'px'
 if(folded(d)){x.classList.add('folded');x.onclick=()=>toggleDay(d)}

 let groups=[];for(let e of slots(d)){let group=groups.at(-1);if(!group||group.end<=e.a){group={end:0,cols:[],items:[]};groups.push(group)}let j=group.cols.findIndex(end=>end<=e.a);if(j<0)j=group.cols.length;group.cols[j]=e.b;group.items.push([e,j]);group.end=Math.max(group.end,e.b)}
 for(const g of groups)for(const [e,j] of g.items){
 const w=100/g.cols.length,h=endPx[e.b]-position(e.a)
 const b=card(x,e)
 Object.assign(b.style,{left:'calc('+j*w+'% + 2px)',top:position(e.a)+'px',width:'calc('+w+'% - 4px)',height:Math.max(1,h-3)+'px'})
 // Keep the event caption clear of full-width recurring rows.
 let from=position(e.a),best=from,space=0
 for(const band of bands){
 if(band.at<=e.a||band.at>=e.b)continue
 if(band.y-from>space){best=from;space=band.y-from}
 from=band.y+36
 }
 if(endPx[e.b]-from>space)best=from
 b.replaceChildren()
 const cap=el(b,'div','caption')
 cap.style.top=(best-position(e.a)+3)+'px'
 el(cap,'span','',e.t)
 const slim=b.clientWidth<87
 b.classList.toggle('slim',slim)
 el(cap,'small','',clock(e.a)+(slim?' –\n':' – ')+clock(e.b))

 }

 }

 box.scrollTop=reset?0:old
}
cats.forEach((c,i)=>el($('type'),'option','',c).value=i)
function edit(e,d=focusDay,a=540,all=false){activeTask=e?.task||null

 $('taskDone').checked=!!activeTask?.done;$('doneRow').hidden=false
 $('remove').textContent=activeTask?'取消排期':'删除'
 editID=e?.id;$('heading').textContent=activeTask?'编辑待办':e?'编辑日程':'新建日程';$('remove').hidden=!e||!e.d;$('nameField').value=activeTask?.label||e?.t||'';$('dateField').value=e?.d??key(d);$('whole').checked=e?!e.b:all;$('times').hidden=$('whole').checked;$('start').value=clock(e?.b?e.a:a||540);if(!e&&!all)$('start').value=clock(a);$('end').value=clock(e?.b||Math.min(1439,(e||all?540:a)+60));$('type').value=e?.c??0;if(!$('type').value)$('type').value=0;$('editor').showModal();$('nameField').focus()}
$('whole').onchange=()=>{$('times').hidden=$('whole').checked;if(!$('whole').checked&&$('end').value<=$('start').value)$('end').value='10:00'}
$('nameField').onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();$('form').requestSubmit()}}
$('form').onsubmit=async ev=>{
 ev.preventDefault()
 const d=$('dateField').value,all=!d||$('whole').checked,a=all?0:mins($('start').value),b=all?0:mins($('end').value),t=$('nameField').value.trim(),c=+$('type').value
 if(!t||(!all&&b<=a))return new Notice('请填写名称，并确保结束时间晚于开始时间。')
 const submit=$('form').querySelector('.primary')
 if(submit.disabled)return
 submit.disabled=true
 try{
 await view.writeTask(activeTask,t,d,a,b,c,$('taskDone').checked)
 if(d)focusDay=month=date(d)
 hidden.delete(c);$('editor').close();render()
 if(!all&&!compact)$('scroll').scrollTop=Math.max(0,position(a)-2*row)
 }catch(err){new Notice(err.message)}finally{submit.disabled=false}
}
$('remove').onclick=run(async()=>{
 if(activeTask){
 await view.writeTask(activeTask,activeTask.label,'',0,0,activeTask.category,activeTask.done)
 $('editor').close();return
 }
 if(confirm('删除这条日程？')){data=data.filter(e=>e.id!==editID);save()}
})
$('cancel').onclick=()=>$('editor').close()
for(const [id,delta] of [['prev',-7],['next',7]])$(id).onclick=()=>{month=focusDay=plus(focusDay,delta);expanded.clear();openDays.clear();render(true)}
$('today').onclick=()=>{month=focusDay=new Date();expanded.clear();openDays.clear();render(true)}
render(true)

let lastWidth=-1
const observer=new ResizeObserver(()=>{
 const width=$('scroll').clientWidth
 if(!gesture&&width&&width!==lastWidth){lastWidth=width;render()}
})
observer.observe($('scroll'))
view.register(()=>observer.disconnect())
return host
}

function mountBoards(view,root,host){
 const q=view.q,p=view.p,deck=q('#deck'),rail=q('#rail')
 const css=document.createElement('style')
 css.textContent=`
 #rail>div{display:block!important;padding:0!important;min-height:0;border:0}
 .actions{display:flex;align-items:center;gap:16px;padding:13px 2px;color:#a7a9c0;font-size:13px}
 .actions button:first-child{color:#b6bcff;margin-right:auto}
 .checkinBox .checkRow{display:flex;align-items:center;border-bottom:1px solid var(--edge);gap:6px}
 .taskEntry,.checkinBox .checkRow{display:flex;align-items:center;gap:10px;min-height:46px;border-bottom:1px solid var(--edge);cursor:pointer}
 .taskEntry>input,.checkRow>input{flex:none;cursor:pointer}
 .entryDetail{flex:1;min-width:0;padding:7px 0;justify-content:space-between;text-align:left;color:var(--fg);overflow-wrap:anywhere}
 .entryDetail:hover{color:var(--ink)}
 input:checked+.entryDetail>span{color:var(--muted);text-decoration:line-through}
 .panel[data-widget="tasks"] .inside{overflow:hidden;padding:0 6px 0 0}.panel[data-widget="tasks"] .todoBox{min-height:0} .todoBox,.todoBox>*{min-width:0}
 #brief{overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain}
 #brief .taskEntry{flex:none;width:100%;min-width:0;min-height:26px;border:0;gap:8px;align-items:flex-start}
 #brief .taskEntry input{margin-top:4px}
 #brief button.entryDetail{flex:1 1 0%;min-width:0;display:block;white-space:normal;line-height:1.55;padding:2px 0;text-overflow:clip}
 #brief .entryDetail span{display:block;white-space:normal;overflow-wrap:anywhere;word-break:normal}
 .agendaList .taskEntry{min-height:26px;font-size:12px;gap:6px}
 .agendaList .taskEntry button{padding:4px 0}

 .checkinBox .checkRow span{overflow-wrap:anywhere}
 .checkinBox .checkTime{padding:4px;font-size:12px;color:var(--muted)}
 .checkinBox .checkTime:hover,.checkinBox .checkAdd{color:var(--ink)}
 .checkinBox .checkAdd{padding:13px 0}.checkinBox .row{margin-bottom:8px}
 .surface{position:relative;width:100%;min-height:184px;touch-action:pan-y}
 .panel[data-widget="schedule"] .inside{padding:0;overflow:hidden}.surface.editing{background-image:radial-gradient(#606487 1px,transparent 1px);background-size:var(--step) 48px}
 .panel{position:absolute;display:flex;flex-direction:column;min-width:0;border:1px solid rgba(166,175,232,.155);border-radius:10px;background:transparent;overflow:hidden}

 .handle{height:32px;flex:none;display:flex;align-items:center;gap:8px;cursor:grab;touch-action:none;color:#969fbd;padding:0 10px;font-size:12px}
 .handle:before{content:'';width:17px;height:12px;background:radial-gradient(#969fbd 1px,transparent 1.6px) 0 0/6px 6px}
 .handle button{margin-left:auto;padding:0 4px;font-size:18px;color:#949bb5}
 .handle button:hover{color:#e9a7bd}
 .inside{overflow:auto;min-height:0;flex:1;padding:0 12px 12px;overscroll-behavior:contain}
 .inside>section,.inside>.unit,.inside>.strip{padding:0!important;border:none!important;margin:0}
 .inside section:after{display:none}.inside section h2{font-size:15px}.inside section>.row,.inside #scratch{margin-top:0}.inside section>.row h2,.inside [id=toMemo]~span,.inside .unit h2:has([data-i=pen]){display:none}.inside section>.row{justify-content:flex-end}.panel[data-widget=pad] h2{display:none}.inside .paper{margin-top:0}.inside #tasks{margin-top:0}.inside .list{max-height:none}.panel[data-widget=timer] #phase,.panel[data-widget=tasks] .todoBox+span{display:none}.handle{color:#bfc7df;font-size:13px}
 .inside :is(#docs,#shortcuts,.category){display:grid!important;grid-template-columns:repeat(auto-fill,minmax(68px,1fr))!important;gap:12px 6px!important;margin:0!important}
 .panel[data-widget=icons] .inside{container-type:inline-size}
 .panel.dropPin{outline:1px solid var(--ink);background:color-mix(in srgb,var(--ink) 8%,transparent)}
 .inside :is(#docs,#shortcuts,.category){grid-auto-rows:minmax(76px,auto);--pin-cols:1}
 @container(min-width:142px){.inside :is(#docs,#shortcuts,.category){--pin-cols:2}}
 @container(min-width:216px){.inside :is(#docs,#shortcuts,.category){--pin-cols:3}}
 @container(min-width:290px){.inside :is(#docs,#shortcuts,.category){--pin-cols:4}}
 .inside [data-pin]{grid-column:span min(var(--pin-cols),var(--pin-w));min-width:0;align-self:stretch;justify-content:center}
 .inside [data-pin].largePin{display:flex!important;flex-direction:column;align-items:center;width:100%;height:100%;background:color-mix(in srgb,var(--ink) 5%,transparent);border-radius:10px}
 .inside [data-pin].largePin i{width:46px!important;height:46px!important}
 .inside [data-pin] i.graphicPin{grid-template:100% / 100%;width:52px!important;height:52px!important;display:grid;place-items:center;border:1px solid color-mix(in srgb,currentColor 40%,transparent);border-radius:12px;background:none;transition:none}

 .inside [data-pin] i.graphicPin>:is(span,img){margin:0!important;padding:0!important}
 .inside [data-pin]:nth-child(even) i.graphicPin{--pin-ink:var(--orbit-secondary,#b5aadf)}
 .inside [data-pin]:nth-child(odd) i.graphicPin{--pin-ink:var(--orbit-primary,#99b9ea)}
 .inside [data-pin]:hover i.graphicPin{border-color:currentColor}

.note.pinned:before{content:'置顶';color:var(--ink);font-size:11px;margin-right:8px}


 .panel[data-widget=icons] .inside{container-name:pinGrid}
 .inside :is(#docs,#shortcuts,.category){--frame:52px;--caption:14px;--glyph:26px;grid-template-columns:repeat(auto-fill,minmax(min(68px,100%),1fr))!important}
 @container pinGrid (max-width:420px){
 .inside :is(#docs,#shortcuts,.category){--frame:44px;--caption:12px;--glyph:23px}
 }
 .inside :is(#docs,#shortcuts,.category)>a{
 display:flex!important;flex-direction:column;align-items:center!important;justify-content:center!important;gap:8px!important;padding:0!important;min-width:0;align-self:stretch
 }
 .inside :is(#docs,#shortcuts,.category)>a>i{
 width:min(var(--frame),100%)!important;height:auto!important;aspect-ratio:1;flex:none;box-sizing:border-box;border-radius:12px!important
 }
 .inside :is(#docs,#shortcuts,.category)>a>i>svg{width:var(--glyph)!important;height:var(--glyph)!important}
 .inside :is(#docs,#shortcuts,.category)>a>span{
 flex:none;width:100%;display:block;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;text-align:center;font-size:var(--caption)!important;line-height:18px!important
 }
 .inside :is(#docs,#shortcuts,.category)>a,.inside :is(#docs,#shortcuts,.category)>a>i{
 transform:none!important;transition:none!important;animation:none!important
 }
 .inside #shortcuts .new{grid-column:auto}
 .inside>.module{font-size:0;height:100%;display:grid;place-items:center}
 .inside .focusBox,.inside .todoBox{height:100%;width:100%;margin:0;min-height:118px;border:none;background:transparent;display:flex;align-items:stretch;font-size:14px}
 .inside .focusBox{container-type:size;display:grid;place-items:center}
 .inside .dial{width:min(92cqw,95cqh);min-width:96px}
 .inside #remaining{font-size:clamp(18px,20cqmin,44px)}
 .inside .num{padding-left:4%}
 .inside #days{margin-top:12px;gap:2px}.inside #scratch{height:calc(100% - 52px);min-height:82px}.inside .unit{height:100%}
 .resize{position:absolute;right:1px;bottom:1px;width:25px;height:25px;touch-action:none;cursor:nwse-resize;padding:0;background:none}.resize:after{content:"";position:absolute;inset:4px 2px 2px 4px;background:repeating-linear-gradient(135deg,transparent 0 3px,#9197bc 3px 4px);clip-path:polygon(100% 12%,100% 100%,12% 100%)}

 .panel .handle,.panel .resize{transition:opacity .15s;opacity:0}
 .panel:hover .handle,.panel:hover .resize,.panel:focus-within .handle,.panel:focus-within .resize,.panel.activeDrag .handle,.panel.activeDrag .resize{opacity:1}
 @media(hover:none){.panel .handle,.panel .resize{opacity:1}}
 .panel .handle span{font-size:13px;color:#b6bdd6}
 .panel .inside .num,.panel .inside .focusBox,.panel .inside .todoBox,.panel .inside .unit{border:0!important;background:transparent!important;box-shadow:none}
 .panel .inside section>.row h2,.panel .inside .unit h2{display:flex}
 .panel .inside section>.row{justify-content:space-between}
 .panel .inside .unit h2{font-size:15px}
 .panel .inside #tasks,.panel .inside .paper{margin-top:10px}
 .panel .inside #days{border:none}
 .panel .handle{justify-content:center}
 .panel .handle span{display:none}
 .panel .handle button{position:absolute;right:8px}
 .panel .handle:before{width:30px}
 .panel:hover{border-color:rgba(166,175,232,.30)}.panel.activeDrag{outline:2px solid #a79afb;outline-offset:-2px;z-index:5;background:#22253a;opacity:.92}
 .surface.editing .panel:not(.activeDrag){transition:left .12s,top .12s}
 .palette{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin-top:14px}
 .palette button{justify-content:center;border:1px solid #464e6c;border-radius:8px;padding:14px 4px}
 .palette button:disabled{opacity:.44;cursor:default}
 .emptyBoard{padding:55px 0;text-align:center;color:#8f96b0;border:0}
 .actions button:disabled{opacity:.35}
 @container(max-width:500px){.actions{gap:5px;font-size:12px}.actions button{padding-inline:3px}.inside{padding-inline:8px}}
 `
 root.append(css)
 const park=document.createElement('div');park.hidden=true;root.append(park)
 const parts={schedule:createWeeklySchedule(view),checkins:view.checkinBox,icons:q('.strip'),todo:q('#tasks').closest('section'),notes:q('#notes').closest('section'),tasks:q('#brief').closest('.module'),timer:q('#begin').closest('.module'),files:q('#shortcuts'),pad:q('#pad .unit'),cal:q('#cal .unit')}
 const defs={icons:['快捷图标',6,4],todo:['今日待办',5,6],notes:['随记',6,7],tasks:['待办概览',4,5],timer:['番茄钟',3,5],pad:['便签',4,5],cal:['日历',5,8],schedule:['日程图',12,15],checkins:['打卡',4,6]}
 const dialog=document.createElement('dialog')
 dialog.innerHTML='<div class="row"><strong>添加小组件</strong><button>关闭</button></div><div class="palette"></div>'
 dialog.querySelector('button').onclick=()=>dialog.close();root.append(dialog)
 const home=q('#homePage'),work=q('#widgets')
 park.append(...Object.values(parts));home.replaceChildren();work.replaceChildren()
 const layouts=p.s.layouts??={}
 const step=48,gap=12
 let page,area,layout,scope,catIcons,drag=null,boxes=new Map(),undo=[],lastWidth=0
 const size=()=>Math.max(1,(area.clientWidth+gap)/12)
 const copy=rows=>rows.map(x=>({...x}))
 const clash=(a,b)=>a.x<b.x+b.w&&b.x<a.x+a.w&&a.y<b.y+b.h&&b.y<a.y+a.h
 function free(r,others){while(others.some(o=>clash(r,o)))r.y++}
 function defaults(){
 if(scope!==layouts)return [{k:'icons',x:0,y:0,w:12,h:5}]
 const first=page===home
 const keys=first?(p.s.homeBlocks||['icons','todo','notes']):(p.s.blocks||['tasks','timer','files']).map(x=>x==='files'?'icons':x)
 let x=0
 return keys.map((k,i)=>{
 if(first&&keys.indexOf('icons')!==1)return k==='icons'?{k,x:0,y:i?7:0,w:12,h:4}:{k,x:(i-(keys[0]==='icons'?1:0))*6,y:keys[0]==='icons'?4:0,w:6,h:7}
 const w=first?4:({tasks:4,timer:3,icons:5})[k]
 const r={k,x,y:0,w,h:first?7:5};x+=w;return r
 })
 }
 const minWidth=k=>Math.min(12,Math.ceil(((k==='timer'?128:k==='icons'?100:238)+gap)/size()))
 function responsive(rows){
 const placed=[]
 const ordered=[...rows].sort((a,b)=>a.y-b.y||a.x-b.x)
 if(area.clientWidth<520||ordered.some(t=>t.w<minWidth(t.k))){
 // Reflow copies only. Keep the saved grid intact across viewport changes.
 let y=0
 for(let i=0;i<ordered.length;){
 const first=ordered[i],group=[first];i++
 while(i<ordered.length&&ordered[i].y===first.y)group.push(ordered[i++])
 const columns=Math.max(1,Math.floor((area.clientWidth+gap)/260))
 while(group.length){
 const row=group.splice(0,columns)
 row.forEach((t,j)=>{
 const x=Math.round(12*j/row.length)
 placed.push({...t,x,y,w:Math.round(12*(j+1)/row.length)-x})
 })
 y+=Math.max(...row.map(t=>t.h))
 }
 }
 return placed
 }
 for(const t of ordered){
 const r={...t,w:Math.min(12,Math.max(minWidth(t.k),t.w))}
 r.x=Math.max(0,Math.min(12-r.w,r.x));free(r,placed);placed.push(r)
 }
 return placed
 }
 function paint(rows){
 let end=0
 for(const r of rows){
 const el=boxes.get(r.k)
 Object.assign(el.style,{left:r.x*size()+'px',top:r.y*step+'px',width:r.w*size()-gap+'px',height:r.h*step-gap+'px'})
 end=Math.max(end,r.y+r.h)
 }
 area.style.setProperty('--step',size()+'px')
 area.style.height=Math.max(184,end*step+(drag?110:0))+'px'
 deck.style.height=page.offsetHeight+'px'
 }
 const watcher=new ResizeObserver(()=>{if(area&&!drag&&area.clientWidth!==lastWidth){lastWidth=area.clientWidth;paint(responsive(layout))}})
 view.register(()=>watcher.disconnect())
 function save(next){
 undo.push(copy(layout));if(undo.length>25)undo.shift()
 scope[pageKey()]=layout=next;render();p.saveData(p.s).catch(e=>new Notice(e.message))
 }
 function pageKey(){return scope===layouts?(page===home?'home':'work'):'layout'}
 function pick(){
 const list=dialog.querySelector('.palette');list.replaceChildren()
 for(const [k,[name,w,h]] of Object.entries(defs)){
 const b=document.createElement('button');b.disabled=layout.some(r=>r.k===k);b.textContent=name+(b.disabled?' ✓':'')
 b.onclick=()=>{
 const rows=responsive(layout),r={k,x:0,y:0,w:Math.max(w,minWidth(k)),h}
 outer:for(;;r.y++)for(r.x=0;r.x<=12-r.w;r.x++)if(!rows.some(x=>clash(x,r)))break outer
 dialog.close();save([...layout,r]);boxes.get(k).scrollIntoView({block:'nearest'})
 };list.append(b)
 }
 dialog.showModal()
 }
 function release(){
 park.append(...Object.values(parts))
 q('#cal').append(parts.cal);q('#pad').append(parts.pad)
 if(catIcons)catIcons.remove()
 }
 function render(){
 release();boxes.clear();area.replaceChildren()

 if(!layout.length){const text=document.createElement('div');text.className='emptyBoard';text.textContent='右键添加小组件';area.append(text)}
 for(const {k} of layout){
 const panel=document.createElement('div');panel.className='panel';panel.dataset.block=k;panel.dataset.widget=k
 panel.innerHTML='<div class="handle"><span></span><button title="从本页移除，不删除数据">×</button></div><div class="inside"></div><button class="resize" title="拖动调整大小" aria-label="调整大小"></button>'
 panel.querySelector('span').textContent=defs[k][0];panel.querySelector('.handle').title='拖动 · '+defs[k][0]
 panel.querySelector('.handle button').onclick=()=>save(layout.filter(t=>t.k!==k))
 const content=k==='icons'?(catIcons||(page===work?parts.files:parts.icons)):parts[k]
 panel.querySelector('.inside').append(content)
 area.append(panel);boxes.set(k,panel)
 }
 paint(responsive(layout))
 }
 view.focusPart=(k,open)=>{const panel=boxes.get(k);if(!panel)return open()
 panel.scrollIntoView({block:'nearest'});panel.animate([{borderColor:'#baa7ff'},{borderColor:'#393c50'}],700)
 if(k==='pad')q('#scratch').focus()}
 view.addBlock=pick
 view.undoBlock=()=>{if(undo.length){scope[pageKey()]=layout=undo.pop();render();p.saveData(p.s).catch(e=>new Notice(e.message))}}
 view.resetBlocks=()=>save(defaults())
 view.hasBlockUndo=()=>undo.length>0
 view.removeBlock=panel=>{if(boxes.get(panel.dataset.widget)===panel)save(layout.filter(t=>t.k!==panel.dataset.widget))}
 view.mountPage=(el,cat,article,manage)=>{
 if(drag)cancel()
 if(page===el&&area.isConnected)return
 release();watcher.disconnect();undo=[];page=el;scope=cat||layouts;catIcons=article
 layout=scope[pageKey()]??=defaults()
 page.innerHTML='<div class="surface"></div>'
 area=page.querySelector('.surface')
 view.manageIcons=()=>manage(cat||p.s)
 render();watcher.observe(area)
 }
 function cancel(){
 if(!drag)return
 drag.panel.classList.remove('activeDrag');area.classList.remove('editing');drag=null;paint(responsive(layout))
 }
 deck.addEventListener('pointerdown',e=>{
 if(!e.isPrimary||e.button||e.target.closest('.handle button'))return
 const control=e.target.closest('.handle,.resize')
 if(!control)return
 e.stopImmediatePropagation();e.preventDefault()
 const panel=control.closest('.panel'),all=responsive(layout),from=all.find(r=>r.k===panel.dataset.widget)
 const rect=area.getBoundingClientRect()
 drag={panel,all,from,id:e.pointerId,x:e.clientX-rect.left,y:e.clientY-rect.top,resize:control.classList.contains('resize')}
 deck.setPointerCapture(e.pointerId)
 },true)
 function move(e){
 const d=drag;if(!d||e.pointerId!==d.id)return
 const rect=area.getBoundingClientRect(),r={...d.from}
 const dx=Math.round((e.clientX-rect.left-d.x)/size()),dy=Math.round((e.clientY-rect.top-d.y)/step)
 if(d.resize){r.w=Math.min(12-r.x,Math.max(minWidth(r.k),r.w+dx));r.h=Math.max(3,r.h+dy)}
 else{r.x=Math.max(0,Math.min(12-r.w,r.x+dx));r.y=Math.max(0,r.y+dy)}
 const next=copy(d.all),others=next.filter(t=>t.k!==r.k)
 Object.assign(next.find(t=>t.k===r.k),r)
 const fixed=[r,...others.filter(t=>!clash(r,t))]
 for(const t of others.filter(t=>clash(r,t))){
 const swap={...t,x:d.from.x,y:d.from.y}
 if(!d.resize&&swap.x+swap.w<=12&&!fixed.some(o=>clash(o,swap)))Object.assign(t,swap)
 else free(t,fixed)
 fixed.push(t)
 }
 d.next=next;d.changed=['x','y','w','h'].some(key=>r[key]!==d.from[key])
 d.panel.classList.add('activeDrag');area.classList.add('editing');paint(next)
 }
 deck.addEventListener('pointermove',e=>{
 if(!drag)return
 const bounds=host.getBoundingClientRect()
 if(e.clientY>bounds.bottom-25)host.scrollTop+=12
 if(e.clientY<bounds.top+25)host.scrollTop-=12
 move(e)
 })
 deck.addEventListener('pointerup',e=>{
 if(!drag||drag.id!==e.pointerId)return
 move(e);const {changed,next}=drag;cancel();if(changed)save(next)
 })
 deck.addEventListener('pointercancel',cancel);deck.addEventListener('lostpointercapture',cancel)
 view.registerDomEvent(document,'keydown',e=>{if(drag&&e.key==='Escape')cancel()})
 view.busy=()=>!!drag
}

const holidayMap=new Map()
for(const [year,ranges,work] of [
 [2026,[[1,1,3],[2,15,23],[4,4,6],[5,1,5],[6,19,21],[9,25,27],[10,1,7]],['01-04','02-14','02-28','05-09','09-20','10-10']],
 [2027,[[1,1,3],[2,5,13],[4,3,5],[5,1,5],[6,9,9],[9,15,15],[10,1,7]],['01-31','02-14','05-08','09-26','10-09']]
]){
 ranges.forEach(([m,start,end],i)=>{
 for(let d=start;d<=end;d++)holidayMap.set(year+'-'+String(m).padStart(2,'0')+'-'+String(d).padStart(2,'0'),['元旦','春节','清明','劳动节','端午','中秋','国庆'][i])
 })
 for(const d of work)holidayMap.set(year+'-'+d,'班')
}
function shortDay(day,today=stamp()){
 if(!day)return ''
 if(day.slice(0,4)!==today.slice(0,4))return day
 if(day.slice(0,7)!==today.slice(0,7))return day.slice(5)
 return Number(day.slice(8))+'日'
}
function parseTask(t){
 const meta=t.text.match(/\s*<!--starry-category:([012])-->\s*$/)
 t.category=meta?Number(meta[1]):1
 if(meta)t.text=t.text.slice(0,meta.index)
 t.text=t.text.replace(/<br\s*\/?>/gi,'\n')
 t.due=dueDate(t.text)
 const range=t.text.match(/(?:^|\s)(?:⏰\s*)?([01]?\d|2[0-3]):([0-5]\d)\s*[-–~至]\s*([01]?\d|2[0-3]):([0-5]\d)(?=\s|$)/)
 t.a=t.b=0
 let label=t.text
 if(range){
 const a=Number(range[1])*60+Number(range[2]),b=Number(range[3])*60+Number(range[4])
 if(b>a){t.a=a;t.b=b;label=label.replace(range[0],' ')}
 }
 if(t.due){
 const token=label.match(/📅\s*\d{4}-\d\d-\d\d/)
 label=label.replace(token?.[0]||(label.includes('['+t.due+']')?'['+t.due+']':t.due),' ')
 }
 t.label=label.trim()||'待办'
 return t
}
function dueDate(text){
 const raw=(text.match(/📅\s*(\d{4}-\d\d-\d\d)/)||text.match(/(?:^|\s|\[)(\d{4}-\d\d-\d\d)(?=\s|$|\])/))?.[1]
 if(!raw)return ''
 const date=new Date(raw+'T12:00:00')
 return stamp(date)===raw?raw:''
}
function makeTaskEntry(view,t,mode){
 const row=document.createElement('div'),check=document.createElement('input'),button=document.createElement('button'),span=document.createElement('span')
 row.className='taskEntry';row.dataset.taskRow=String(t.index);row.entry=t
 check.type='checkbox';check.checked=t.done;check.setAttribute('aria-label','完成 · '+t.label)
 button.type='button';button.className='entryDetail';button.title=t.label
 const display=mode==='calendar'?t.text.replace(/📅\s*/,'').replace(t.due,'').trim():t.text.replace(t.due,shortDay(t.due))
 span.textContent=display||t.label;span.style.whiteSpace='pre-line';button.title=t.text
 button.append(span);row.append(check,button)
 row.onclick=e=>{
 if(e.target===check)return
 row.closest('dialog[open]')?.close()
 view.showItem(t)
 }
 check.onchange=run(async()=>{
 check.disabled=true
 try{
 if(t.local){t.local.done=check.checked;view.saveLocal();return}
 if(t.file?.path!==view.p.s.task)throw Error('待办文件已更改，请重试')
 await view.app.vault.process(t.file,raw=>{
 const lines=raw.split('\n')
 if(lines[t.index]!==t.line)throw Error('任务已变动，请重试')
 lines[t.index]=t.line.replace(/\[[ xX]\]/,check.checked?'[x]':'[ ]')
 return lines.join('\n')
 })
 }finally{view.p.refresh()}
 })
 return row
}
function monthPanel(view,root){
 const q=view.q,unit=q('#cal .unit'),days=q('#days')
 const css=document.createElement('style')
 css.textContent=`
 #cal{width:min(420px,95vw)}.monthUnit{container-type:inline-size}
 .monthUnit .row{gap:3px}.monthUnit h2{letter-spacing:0;font-size:15px;white-space:nowrap}
 .monthUnit button{padding:3px 5px}
 .monthUnit #days{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:2px;margin:7px 0 5px}
 .monthUnit #days small{padding:1px 0;color:#9b9db6}
 #days .day{position:relative;justify-content:center;font:14px Consolas;color:#dce0f4;background:none;height:34px;padding:0 0 8px;border:0;border-radius:5px}
 #days .day:hover,#days .chosen{background:#30334d}#days .day.today{outline:1px solid #9e9aec;outline-offset:-1px;color:#cabbff}
 #days .day.off{color:#c4a6ff}#days .day.work{color:#efb78e}
 #days .day em{position:absolute;bottom:0;left:2px;font:10px "Microsoft YaHei";color:inherit}
 #days .day b{position:absolute;bottom:0;right:2px;font:600 11px Consolas;color:#93baff}
 .agendaLine{display:flex;align-items:center;justify-content:space-between;font-size:12px;gap:4px;flex-wrap:wrap;color:#bfc8e1}
 .agendaLine button{font-size:12px;color:#b09cff;padding:3px 0}
 .agendaLine .unscheduled{color:#9dbfff}
 .agendaList label{font-size:12px;min-height:26px;gap:6px;overflow-wrap:anywhere}.agendaList input{flex:none}
 .monthUnit .footnote{font-size:11px;color:#959cb8}
 @container(max-width:275px){.monthUnit h2 svg{display:none}.monthUnit #days .day em{font-size:9px}.monthUnit #days .day b{font-size:10px}.monthUnit h2{font-size:13px}}
 `
 root.append(css);unit.classList.add('monthUnit')
 const detail=document.createElement('div');unit.append(detail)
 let chosen=stamp(),base=new Date(),items=[]
 base.setDate(1)
 function select(date){chosen=date;render()}
 function render(next){
 if(Array.isArray(next))items=next
 const y=base.getFullYear(),m=base.getMonth(),today=stamp(),prefix=y+'-'+two(m+1)+'-'
 const pending=items.filter(t=>!t.done),counts=new Map()
 for(const t of pending)counts.set(t.due,(counts.get(t.due)||0)+1)
 q('#monthName').textContent=(y===new Date().getFullYear()?'':y+'年')+(m+1)+'月'
 days.innerHTML=[...'一二三四五六日'].map(s=>'<small>'+s+'</small>').join('')+'<div></div>'.repeat((base.getDay()+6)%7)
 for(let i=1;i<=new Date(y,m+1,0).getDate();i++){
 const key=prefix+two(i),name=holidayMap.get(key),num=counts.get(key)||0,btn=document.createElement('button')
 btn.dataset.date=key
 btn.className='day'+(key===today?' today':'')+(key===chosen?' chosen':'')+(name==='班'?' work':name?' off':'')
 btn.textContent=i;btn.title=key+'  '+(name==='班'?'调休上班':name?name+'放假':'')+'  '+num+' 项未完成'
 btn.setAttribute('aria-label',btn.title);btn.onclick=()=>select(key)
 if(name){const tag=document.createElement('em');tag.textContent=name==='班'?'班':'休';btn.append(tag)}
 if(num){const badge=document.createElement('b');badge.textContent=num;btn.append(badge)}
 days.append(btn)
 }
 detail.innerHTML='<div class="agendaLine"><span></span><button class="unscheduled"></button><button class="plan">＋ 待办</button></div><div class="agendaList"></div>'
 const holiday=holidayMap.get(chosen)
 detail.querySelector('span').textContent=(chosen?shortDay(chosen):'未排期')+(holiday?' · '+(holiday==='班'?'调休上班':holiday+'假期'):'')+' · '+(counts.get(chosen)||0)+' 项'
 const noDate=detail.querySelector('.unscheduled');noDate.textContent=chosen?'未排期 '+(counts.get('')||0):'返回月历';noDate.onclick=()=>select(chosen?'':prefix+'01')
 detail.querySelector('.plan').onclick=()=>view.addTask(chosen)
 for(const t of pending.filter(t=>t.due===chosen)){
 detail.lastChild.append(makeTaskEntry(view,t,'calendar'))
 }
 if(y!==2026&&y!==2027){const f=document.createElement('div');f.className='footnote';f.textContent='该年度暂未收录放假调休安排';detail.append(f)}
 }
 function shift(n){base.setMonth(base.getMonth()+n);select(stamp(base))}
 q('#earlier').onclick=()=>shift(-1);q('#later').onclick=()=>shift(1)
 q('#nowMonth').onclick=()=>{base=new Date();base.setDate(1);select(stamp())}
 return render
}


function setupColors(p){
 p.openColors=()=>{
 const theme=p.app.plugins.getPlugin('starry-theme')
 if(theme)return run(theme.openColors)()
 new Notice('请在第三方插件中启用 starry-theme')
 }
 p.registerEvent(p.app.workspace.on('css-change',()=>{
 for(const leaf of p.app.workspace.getLeavesOfType(ID))leaf.view.syncColors?.()
 }))
}
function connectColors(view,root,host){
 const style=document.createElement('style')
 style.textContent=`
 :host{--ink:var(--orbit-primary,var(--text-accent));--purple:var(--orbit-secondary,var(--text-accent));--pink:var(--orbit-accent,var(--text-accent));--paper:var(--background-primary);--muted:var(--text-muted);--edge:var(--background-modifier-border);--fg:var(--text-normal);--selected:var(--orbit-pick,var(--background-modifier-hover));color:var(--fg);background:var(--paper)!important;color-scheme:light dark}
 .intro,h1,h2,.note,textarea,dialog,.side button:hover,header strong,.inside,.module,#remaining,.actions,.num,.handle,.catHead h2,#days .day{color:var(--fg)}
 header strong{color:transparent}.side,dialog,.palette button,.float,kbd{background:var(--background-secondary);color:var(--fg)}
 .side button,small,time,.muted,footer,textarea::placeholder,.intro p,.agendaLine,.actions,.side .tool,.handle,.handle button,#days small,.monthUnit .footnote,.pill,.note small,input:checked+span,header button,#motion,.empty,.emptyBoard,.num,#mode,#resetTime{color:var(--muted)}
 .panel .inside label,.panel .inside .note,.panel .inside a > span,.panel .inside #brief button,.panel .inside textarea{color:var(--fg)}
 .side button.active,.side button:hover,#days .day.chosen,#days .day:hover,.palette button:hover,.panel.activeDrag{background:var(--selected);color:var(--ink)}
 .side button.active{box-shadow:inset 2px 0 var(--purple)}
 .side .before:after,.side .after:after{background:var(--purple)}
 .hero,.side,.paper,.panel,.palette button,.note,label,header button,kbd,dialog input,.num,.actions,.strip,dialog{border-color:var(--edge)}
 .panel:hover,.panel:focus-within{border-color:color-mix(in srgb,var(--ink) 36%,transparent)}
 .panel.activeDrag,.over{outline-color:var(--purple)}
 .save,.num button,#begin,.actions button:first-child,.jump,.agendaLine button,.more,.catHead button,.category a:nth-child(even) i,#days .day.off{color:var(--purple)}
 .save,.num button,#begin{border-color:var(--purple)}.save:hover{background:var(--purple);color:var(--paper)}
 .side button:hover,.add,.num strong,.agendaLine .unscheduled,#days .day b,#days .day.today,.category i,.date,.handle button:hover{color:var(--ink)}
 #days .day.today{outline-color:var(--ink)}#days .day.work,.handle button:hover{color:var(--pink)}
 #docs i,#shortcuts i,.category a i,#widgets #shortcuts i{border-color:color-mix(in srgb,currentColor 40%,transparent)}
 :is(#docs,#shortcuts) .new{color:var(--muted)}
 .dial,.inside .dial{background:radial-gradient(circle closest-side,var(--paper) 93%,transparent 95%),conic-gradient(var(--ink),var(--purple) var(--angle,360deg),var(--edge) 0)}
 .handle:before{background:radial-gradient(var(--muted) 1px,transparent 1.6px) 0 0/6px 6px}
 .resize:after{background:repeating-linear-gradient(135deg,transparent 0 3px,var(--muted) 3px 4px)}
 #scratch,textarea{background:none}input[type=checkbox]{border-color:var(--muted)}input:checked{border-color:var(--ink)}input:checked:before{color:var(--ink)}
 button:focus-visible,textarea:focus-visible{outline-color:var(--ink)}
 `
 root.append(style)
 view.syncColors=()=>{
 const css=getComputedStyle(host),read=(name,fallback)=>css.getPropertyValue(name).trim()||fallback
 view.orbit=[read('--orbit-bg',read('--background-primary','#181A20')),read('--orbit-primary',read('--text-accent','#99B9EA')),read('--orbit-secondary',read('--text-accent','#B5AADF')),read('--orbit-accent',read('--text-accent','#E1A4B9'))]
 host.style.colorScheme=css.getPropertyValue('--op-shade').trim()==='96%'||(!css.getPropertyValue('--op-shade').trim()&&document.body.classList.contains('theme-light'))?'light':'dark'
 view.paint?.()
 }
 view.syncColors()
}

const verses=[
['海上生明月，天涯共此时。','张九龄','望月怀远'],
['行到水穷处，坐看云起时。','王维','终南别业'],
['星垂平野阔，月涌大江流。','杜甫','旅夜书怀'],
['春水碧于天，画船听雨眠。','韦庄','菩萨蛮·人人尽说江南好'],
['长风破浪会有时，直挂云帆济沧海。','李白','行路难·其一'],
['山随平野尽，江入大荒流。','李白','渡荆门送别'],
['明月松间照，清泉石上流。','王维','山居秋暝'],
['几处早莺争暖树，谁家新燕啄春泥。','白居易','钱塘湖春行'],
['小楼一夜听春雨，深巷明朝卖杏花。','陆游','临安春雨初霁'],
['微微风簇浪，散作满河星。','查慎行','舟夜书所见'],
['采菊东篱下，悠然见南山。','陶渊明','饮酒·其五'],
['天街小雨润如酥，草色遥看近却无。','韩愈','早春呈水部张十八员外·其一'],
['潮平两岸阔，风正一帆悬。','王湾','次北固山下'],
['大漠孤烟直，长河落日圆。','王维','使至塞上'],
['疏影横斜水清浅，暗香浮动月黄昏。','林逋','山园小梅·其一'],
['野旷天低树，江清月近人。','孟浩然','宿建德江'],
['晚来天欲雪，能饮一杯无？','白居易','问刘十九'],
['山光悦鸟性，潭影空人心。','常建','题破山寺后禅院'],
['江流天地外，山色有无中。','王维','汉江临泛'],
['水光潋滟晴方好，山色空蒙雨亦奇。','苏轼','饮湖上初晴后雨·其二'],
['荷笠带斜阳，青山独归远。','刘长卿','送灵澈上人'],
['落木千山天远大，澄江一道月分明。','黄庭坚','登快阁'],
['独坐幽篁里，弹琴复长啸。','王维','竹里馆'],
['两岸青山相对出，孤帆一片日边来。','李白','望天门山'],
['兴来每独往，胜事空自知。','王维','终南别业'],
['春潮带雨晚来急，野渡无人舟自横。','韦应物','滁州西涧'],
['浮云游子意，落日故人情。','李白','送友人'],
['醉后不知天在水，满船清梦压星河。','唐温如','题龙阳县青草湖'],
['人闲桂花落，夜静春山空。','王维','鸟鸣涧'],
['一水护田将绿绕，两山排闼送青来。','王安石','书湖阴先生壁·其一'],
['欲穷千里目，更上一层楼。','王之涣','登鹳雀楼'],
['细雨鱼儿出，微风燕子斜。','杜甫','水槛遣心·其一']
]
function dailyVerse(d){
 const day=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000)
 return verses[(day%verses.length+verses.length)%verses.length]
}
function installVerse(root,q){
 const style=document.createElement('style')
 style.textContent=`
 .hero:has(.poetry){display:flex;align-items:center;height:auto;min-height:144px;padding-block:12px}
 .intro.poetry{width:64%;min-width:0}
 .intro.poetry .date{font-size:12px;color:var(--muted);letter-spacing:0}
 .intro.poetry h1{display:flex;align-items:center;gap:8px;margin:4px 0;font-size:clamp(18px,2.2cqw,26px);font-weight:550;line-height:1.3}
 .intro h1 span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
 .refreshVerse{pointer-events:auto;padding:4px;color:var(--muted);flex:none}
 .refreshVerse:hover{color:var(--ink)}.refreshVerse svg{width:15px;height:15px}
 .intro.poetry p{max-width:100%;white-space:normal;letter-spacing:0;line-height:1.45;margin:0}
 .poetry p span{font:17px/1.45 STKaiti,KaiTi,serif;color:var(--fg);display:inline-block}
 .poetry p small{display:inline-block;font-size:12px;color:var(--muted);margin-left:10px}
 @container(max-width:850px){.poetry p small{display:block;margin:2px 0 0}.poetry p span{font-size:15px}}
 @container(max-width:600px){.intro.poetry{width:65%}.poetry p span{font-size:13px}.poetry p small,.intro.poetry .date{font-size:11px}.hero:has(.poetry){min-height:132px;padding-block:7px}}
 `
 root.append(style)
 const h=q('.intro h1'),credit=q('.intro p'),name=document.createElement('span'),btn=document.createElement('button')
 btn.className='refreshVerse';btn.title='换一句';btn.setAttribute('aria-label',btn.title)
 btn.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10a8 8 0 1 0-1 6M20 4v6h-6"/></svg>'
 h.replaceChildren(name,btn)
 return (enabled,title,desc,entry)=>{
 q('.intro').classList.toggle('poetry',enabled)
 name.textContent=title;btn.style.display=enabled?'flex':'none'
 if(!enabled){credit.textContent=desc;credit.title='';return}
 const [line,author,work]=entry
 credit.replaceChildren()
 for(const text of line.split(/(?<=，)/)){const part=document.createElement('span');part.textContent=text;credit.append(part)}
 const source=document.createElement('small');source.textContent='— '+author+'《'+work+'》';credit.append(source);credit.title=line+' '+source.textContent
 }
}

const ID='starry-home'
const defaults={links:[],startup:true,title:'starry-home',slogan:'把零散的想法，慢慢整理成知识。',task:'日志/待办.md',folder:'日志/随记',docs:[],limit:5,recent:3}
const two=n=>String(n).padStart(2,'0')
function stamp(d=new Date()){return [d.getFullYear(),two(d.getMonth()+1),two(d.getDate())].join('-')}
function safePath(path){
 if(!path.trim()||/[:*?"<>|]/.test(path)||path.split(/[\\/]/).some(p=>p.startsWith('.')))throw Error('请设置库内有效路径')
 return normalizePath(path.trim())
}
function run(fn){return async(...args)=>{try{return await fn(...args)}catch(e){new Notice('starry-home · '+e.message);console.error(e)}}}
async function ensure(v,path){
 if(!v.getAbstractFileByPath(path)) await v.createFolder(path)
 if(!(v.getAbstractFileByPath(path) instanceof TFolder))throw Error('目录与文件重名')
}
async function append(v,path,heading,block){
 path=safePath(path)
 if(!/\.md$/i.test(path))throw Error('请选择 Markdown 文件')
 if(path.includes('/'))await ensure(v,path.slice(0,path.lastIndexOf('/')))
 const file=v.getAbstractFileByPath(path)
 if(!file)return v.create(path,'# '+heading+'\n\n'+block+'\n')
 if(!(file instanceof TFile))throw Error('路径被目录占用')
 await v.process(file,s=>s+(s.endsWith('\n')?'':'\n')+block+'\n')
}
class Pick extends FuzzySuggestModal{
 constructor(p,scope=p.s){super(p.app);this.scope=scope;this.p=p;this.setPlaceholder('选择常用文档')}
 getItems(){return this.app.vault.getFiles().filter(f=>!this.scope.docs.includes(f.path))}
 getItemText(f){return f.path}
 onChooseItem(f){this.scope.docs.push(f.path);this.p.persist();this.p.tab.display()}
}

function splitMemos(f,raw){
 const result=[],seen=new Map()
 let active=null,fence=''
 for(const m of raw.matchAll(/^(.*?)(\r?\n|$)/gm)){
 const line=m[1]
 if(fence){if(line.trim().startsWith(fence)&&!line.trim().slice(fence.length).replace(new RegExp(fence[0],'g'),'').trim())fence='';continue}
 const marker=line.match(/^ {0,3}(`{3,}|~{3,})/)
 if(marker){fence=marker[1];continue}
 if(!/^#{1,2}(?:\s|$)/.test(line))continue
 if(active)active.end=m.index
 active=null
 const t=line.match(/^## (\d\d:\d\d)\s*$/)
 if(!t)continue
 const time=t[1],index=seen.get(time)||0
 seen.set(time,index+1)
 active={f,time,index,start:m.index,body:m.index+m[0].length,end:raw.length,raw}
 result.push(active)
 }
 for(const n of result)n.text=raw.slice(n.body,n.end).trim()
 return result
}
function sameMinute(a,n){return a.day===n.f.basename&&a.time===n.time}
function pinIndex(s,n){return (s.memoPins||[]).findIndex(x=>sameMinute(x,n)&&x.index===n.index)}
async function updateMemo(p,n,text){
 const remove=text===null
 if(!remove&&(!text.trim()||splitMemos(n.f,'## 00:00\n'+text).at(0)?.end!==9+text.length))throw Error('随记不能为空，正文请使用三级或更小的标题')
 await p.app.vault.process(n.f,raw=>{
 if(raw!==n.raw)throw Error('随记文件已变化，请重新打开')
 const nl=raw.includes('\r\n')?'\r\n':'\n'
 return remove?raw.slice(0,n.start)+raw.slice(n.end):raw.slice(0,n.body)+(n.body&&!raw.slice(0,n.body).endsWith('\n')?nl:'')+text.replace(/\r?\n/g,nl)+nl+nl+raw.slice(n.end)
 })
 if(remove&&p.s.memoPins){
 const i=pinIndex(p.s,n)
 if(i>=0)p.s.memoPins.splice(i,1)
 for(const x of p.s.memoPins)if(sameMinute(x,n)&&x.index>n.index)x.index--
 await p.persist()
 }else p.refresh()
}
function memoDialog(p,n,remove){
 const m=new Modal(p.app)
 m.setTitle(remove?'删除这条随记？':'编辑随记')
 const box=m.contentEl.createEl(remove?'p':'textarea')
 if(remove){box.textContent=n.text;box.style.cssText='white-space:pre-wrap;max-height:40vh;overflow:auto'}
 else{box.value=n.text;box.style.cssText='width:100%;min-height:180px;resize:vertical'}
 let busy=false
 const submit=run(async()=>{
 if(busy)return
 busy=true
 try{await updateMemo(p,n,remove?null:box.value);m.close()}finally{busy=false}
 })
 new Setting(m.contentEl).addButton(b=>b.setButtonText('取消').onClick(()=>m.close())).addButton(b=>(remove?b.setWarning():b.setCta()).setButtonText(remove?'删除':'保存').onClick(submit))
 if(!remove)box.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing&&!e.shiftKey){e.preventDefault();submit()}}
 m.open();if(!remove)box.focus()
}
const pinSizes=['1x1','2x1','1x2','2x2','4x2']
function stylePin(node,scope){
 const key=node.dataset.pin,opt=scope.pinStyles?.[key]||{}
 const [w,h]=(pinSizes.includes(opt.size)?opt.size:'1x1').split('x')
 node.style.setProperty('--pin-w',w);node.style.gridRow='span '+h
 node.classList.toggle('largePin',w+h!=='11')
 const icon=node.querySelector('i')
 node.customName=!!opt.label;node.customPin=opt.mode==="text"||opt.mode==="upload";if(opt.label)node.lastChild.textContent=opt.label
 if(opt.mode==='text'){
 icon.textContent=opt.text||Array.from(node.lastChild.textContent)[0]
 icon.style.cssText='background:'+opt.color+';color:'+inkFor(opt.color)+';font:600 18px system-ui'
 }else if(opt.mode==='upload'&&opt.image){
 graphicPin(icon,opt.image,'',opt.mono)
 }
 node.followTheme=!!opt.mono;if(opt.mono)followPin(icon)
}
function inkFor(hex){
 const rgb=hex.match(/[a-f0-9]{2}/ig).map(x=>parseInt(x,16))
 return rgb[0]*.299+rgb[1]*.587+rgb[2]*.114>150?'#111':'#fff'
}


const iconCache=new Map()
const themeInk='var(--pin-ink,var(--orbit-primary,var(--text-accent,#99b9ea)))'
function followPin(icon){
 icon.style.color=themeInk
 if(!icon.classList.contains('graphicPin'))icon.style.background='color-mix(in srgb,'+themeInk+' 12%,transparent)'
}
function makePinCanvas(w,h){let c=document.createElement('canvas');c.width=w;c.height=h;return c}
function cropPin(c){
 const w=c.width,h=c.height,a=c.getContext('2d').getImageData(0,0,w,h).data
 let l=w,t=h,r=-1,b=-1
 for(let i=0;i<w*h;i++)if(a[i*4+3]>32){let x=i%w,y=i/w|0;l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y)}
 if(l>r)throw Error('图标为空')
 const out=makePinCanvas(r-l+1,b-t+1);out.getContext('2d').drawImage(c,-l,-t);return out
}
async function analyzePin(src,name){
 const img=new Image();img.src=src;await img.decode()
 const k=256/Math.max(img.naturalWidth,img.naturalHeight),buf=makePinCanvas(Math.max(1,Math.round(img.naturalWidth*k)),Math.max(1,Math.round(img.naturalHeight*k)))
 const brush=buf.getContext('2d');brush.imageSmoothingQuality='high';brush.drawImage(img,0,0,buf.width,buf.height)
 const c=cropPin(buf),original=c.toDataURL(),w=c.width,h=c.height,n=w*h,ctx=c.getContext('2d'),im=ctx.getImageData(0,0,w,h),a=im.data
 const hist=new Map(),rim=[],light=new Float32Array(n)
 let area=0,white=0,core=0
 for(let j=0;j<n;j++){
 const i=j*4,x=j%w,y=j/w|0
 if(a[i+3]<80)continue
 area++
 const d=Math.min(x/w,y/h,1-x/w,1-y/h)
 const v=Math.min(a[i],a[i+1],a[i+2])
 light[j]=v
 if(v>220){white++;if(d>.14)core++}
 if(Math.hypot(x/w-.5,y/h-.5)>.392&&a[i+3]>175){
 rim.push(i)
 const key=(a[i]>>5)*64+(a[i+1]>>5)*8+(a[i+2]>>5)
 if(!hist.has(key))hist.set(key,[])
 hist.get(key).push(i)
 }
 }
 const cluster=[...hist.values()].sort((a,b)=>b.length-a.length)[0]||[]
 let method='透明轮廓'
 const quant=(arr,q)=>arr.sort((a,b)=>a-b)[Math.floor(arr.length*q)]
 if(white/area>.012&&white/area<.095&&core>white*.93){
 method='保留内层留白'
 for(let j=0;j<n;j++)a[j*4+3]*=Math.max(0,Math.min(1,(218-light[j])/115))
 }else if(area/n>.68&&cluster.length>rim.length*.40){
 const bg=[0,1,2].map(ch=>quant(cluster.map(i=>a[i+ch]),.5))
 const delta=i=>Math.hypot(a[i]-bg[0],a[i+1]-bg[1],a[i+2]-bg[2])
 const noise=Math.max(22,quant(rim.map(delta),.59)*1.35)
 const peak=quant(Array.from({length:n},(_,j)=>a[4*j+3]>120?delta(j*4):0),.96)
 if(peak>noise+30){
 method='提取前景'
 for(let i=0;i<a.length;i+=4)a[i+3]*=Math.min(1,Math.max(0,(delta(i)-noise)/(peak*.78-noise*.78)))
 }
 }else if(white>area*.035&&white<area*.7&&core>white*.88){
 method='保留内层留白'
 for(let j=0;j<n;j++)a[j*4+3]*=Math.max(0,Math.min(1,(245-light[j])/60))
 }

 // Identify dominant opaque colours, then separate regions along shared edges.
 if(white<area*.02){
 const bins=new Map()
 for(let i=0;i<a.length;i+=4)if(a[i+3]>245){
 const key=(a[i]>>4)*256+(a[i+1]>>4)*16+(a[i+2]>>4)
 const b=bins.get(key)||[0,0,0,0]
 for(let k=0;k<3;k++)b[k]+=a[i+k]
 b[3]++;bins.set(key,b)
 }
 const colors=[]
 const dist=(x,y)=>Math.hypot(x[0]-y[0],x[1]-y[1],x[2]-y[2])
 for(const b of [...bins.values()].sort((x,y)=>y[3]-x[3])){
 if(b[3]<area*.035)break
 const rgb=b.slice(0,3).map(x=>x/b[3])
 if(colors.every(c=>dist(c,rgb)>55))colors.push(rgb)
 }
 if(colors.length>=2&&colors.length<=9){
 const labels=new Uint8Array(n)
 for(let j=0;j<n;j++)if(a[j*4+3]>120){
 const p=a.subarray(j*4,j*4+3)
 let min=Infinity
 colors.forEach((c,k)=>{const d=dist(p,c);if(d<min){min=d;labels[j]=k+1}})
 }
 const originalLabels=labels.slice()
 for(let j=0;j<n;j++)if(originalLabels[j]){
 const votes=new Uint16Array(colors.length+1)
 for(let y=-4;y<=4;y++)for(let x=-4;x<=4;x++){
 const label=originalLabels[j+y*w+x]
 if(label)votes[label]++
 }
 const most=Math.max(...votes)
 if(votes[labels[j]]<most)labels[j]=votes.indexOf(most)
 }
 const seam=new Uint8Array(n);let edges=0,sharp=0
 for(let j=0;j<n;j++)if(labels[j]){
 for(const k of [j+1,j+w])if(labels[k]&&labels[k]!==labels[j]&&(k!==j+1||k%w)){
 edges++;const step=k-j;const p=j-3*step,q=k+3*step;if(p>=0&&q<n&&dist(a.subarray(4*p,4*p+3),a.subarray(4*q,4*q+3))>48)sharp++;seam[k]=seam[j]=1
 }
 }
 const r=Math.max(2,Math.round(Math.sqrt(area)*.010))
 let changed=0
 for(let j=0;j<n;j++)if(sharp>edges*.65&&labels[j]){
 for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++){
 if(x*x+y*y>r*r||j%w+x<0||j%w+x>=w)continue
 const k=j+y*w+x;if(labels[k]===labels[j])continue;const index=4*j+3
 if(a[index]){a[index]=0;changed++}
 }
 }
 if(changed){method='分离相邻色块';for(let j=0;j<n;j++)if(!labels[j])a[4*j+3]=0}
 }
 }
 // Smooth low-resolution stair steps in the alpha field before reconstructing edges.
 const radius=Math.min(5,Math.max(1,Math.round(100/Math.max(img.naturalWidth,img.naturalHeight))))
 const tmp=new Float32Array(n)
 for(let pass=0;pass<2;pass++){
 for(let j=0;j<n;j++){
 let sum=0,weight=0
 for(let t=-radius;t<=radius;t++){
 if(!pass&&(j%w+t<0||j%w+t>=w))continue
 const k=j+t*(pass?w:1)
 if(k<0||k>=n)continue
 const wt=radius+1-Math.abs(t)
 sum+=wt*(pass?tmp[k]:a[4*k+3]);weight+=wt
 }
 if(pass)a[4*j+3]=Math.max(0,Math.min(255,(sum/weight-100)*5))
 else tmp[j]=sum/weight
 }
 }
 ctx.putImageData(im,0,0)
 return {name,original,mask:(()=>{try{return cropPin(c).toDataURL()}catch{return original}})(),method,res:img.naturalWidth+' × '+img.naturalHeight}
}
let allowBrandLookup=false,cacheDir='',cacheAdapter=null
function brandURL(u){
 const parts=u.hostname.toLowerCase().split('.')
 if(!/^[a-z]{2,}$/.test(parts.at(-1))||parts.length<2||/^(local|internal|localhost|lan|test|home|invalid)$/.test(parts.at(-1)))return ''
 const key=parts.at(parts.length>2&&/^(co|com|org|net)$/.test(parts.at(-2))?-3:-2)
 return /^[a-z][a-z0-9-]*$/.test(key)?'https://cdn.simpleicons.org/'+key:''
}
function brandPath(url){
 return cacheDir&&/^https:\/\/cdn\.simpleicons\.org\/[a-z0-9-]+$/.test(url)?cacheDir+'/'+url.split('/').pop()+'.svg':''
}
async function svgPin(text){
 const doc=new DOMParser().parseFromString(text,'image/svg+xml')
 const root=doc.documentElement
 if(root.localName!=='svg'||doc.querySelector('parsererror,script,foreignObject'))throw Error('无效 SVG')
 const original=await new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(new Blob([text],{type:'image/svg+xml'}))})
 const im=new Image();im.src=original;await im.decode()
 const vb=root.viewBox?.baseVal
 const ratio=vb?.height?vb.width/vb.height:im.width/im.height
 return {original,mask:original,wide:ratio>1.65}
}
function pinImage(src){
 if(iconCache.has(src))return iconCache.get(src)
 const job=(async()=>{
 let url=src
 const path=brandPath(src)
 if(path&&cacheAdapter)try{if(await cacheAdapter.exists(path))return await svgPin(await cacheAdapter.read(path))}catch{}
 if(path&&!allowBrandLookup)throw Error('未开启第三方查询')
 if(/^https?:\/\//i.test(src)){
 const response=await requestUrl({url:src})
 const bytes=response.arrayBuffer
 if(!bytes||bytes.byteLength>5242880)throw Error()
 const type=response.headers['content-type']?.split(';')[0]||''
 const svg=type==='image/svg+xml'||/<svg[\s>]/i.test(new TextDecoder().decode(bytes.slice(0,512)))
 if(svg){
 const text=new TextDecoder().decode(bytes)
 const result=await svgPin(text)
 if(path&&cacheAdapter)try{if(!await cacheAdapter.exists(cacheDir))await cacheAdapter.mkdir(cacheDir);await cacheAdapter.write(path,text)}catch{}
 return result
 }
 if(/\.svg(?:[?#]|$)/i.test(src)||type.includes('html'))throw Error('无效图标')
 url=URL.createObjectURL(new Blob([bytes],{type}))
 }else if(!/^data:image\//i.test(src))throw Error()
 try{
 return await analyzePin(url,"")
 }finally{if(url!==src)URL.revokeObjectURL(url)}
 })()
 if(iconCache.size>=100)iconCache.delete(iconCache.keys().next().value)
 iconCache.set(src,job);job.catch(()=>iconCache.delete(src));return job
}
function graphicPin(icon,src,link,follow,choices=[],label=''){
 const token=icon.pendingIcon={}




 const ready=()=>{
 icon.classList.add('graphicPin')
 icon.style.cssText='display:grid;place-items:center;grid-template:100% / 100%;padding:0;background:transparent!important;transition:none;color:'+themeInk
 if(follow)followPin(icon)
 }
 if(!src&&!webAddress(link))return
 const urls=[...new Set([src,...(choices||[]),webAddress(link)?new URL(link).origin+'/favicon.ico':null].filter(Boolean))]
 const fallback=()=>{
 if(icon.pendingIcon!==token)return
 ready()
 const word=label.trim()||new URL(link).hostname.replace(/^www\./,'')
 icon.textContent=Array.from(word)[0]?.toUpperCase()||'?'
 icon.style.font='600 26px system-ui'
 if(!follow)icon.style.color='var(--text-normal)'
 }
 async function load(){
 for(const address of urls){
 if(icon.pendingIcon!==token)return
 try{
 const result=await Promise.race([pinImage(address),new Promise((_,reject)=>setTimeout(reject,4500))])
 if(icon.pendingIcon!==token)return
 if(icon.parentElement?.dataset.pin&&webAddress(link))icon.parentElement.actualIcon=address
 const {original,mask}=result;const px=result.wide?32:26














 if(icon.pendingIcon!==token)return
 ready()
 if(follow){
 const shape=document.createElement('span')
 shape.style.cssText='display:block;width:'+px+'px;height:'+px+'px;color:inherit;background:'+themeInk+';mask:center/contain no-repeat url("'+mask+'")'
 icon.replaceChildren(shape)
 }else{
 const img=new Image();img.src=original;img.alt='';img.draggable=false
 img.style.cssText='width:'+px+'px!important;height:'+px+'px!important;max-width:none;max-height:none;object-fit:contain'
 
 icon.replaceChildren(img)
 }
 return
 }catch{}
 }
 fallback()
 }
 load()






}





function webAddress(value){
 try{const u=new URL(value);if(/^https?:$/.test(u.protocol)&&!u.username&&!u.password)return u.href}catch{}
}
function acceptLinks(root,p){
 const find=e=>e.target.closest('.panel[data-widget="icons"]')
 root.addEventListener('dragover',e=>{
 const panel=find(e)
 if(!panel||!Array.from(e.dataTransfer.types).some(t=>['text/uri-list','text/plain','text/html'].includes(t)))return
 e.preventDefault();e.stopPropagation();e.dataTransfer.dropEffect='copy';panel.classList.add('dropPin')
 },true)
 root.addEventListener('dragleave',e=>{const panel=find(e);if(panel&&!panel.contains(e.relatedTarget))panel.classList.remove('dropPin')},true)
 root.addEventListener('drop',run(async e=>{
 const panel=find(e);if(!panel)return
 panel.classList.remove('dropPin')
 e.preventDefault();e.stopPropagation()
 const dt=e.dataTransfer,scope=panel.querySelector('article,#docs,#shortcuts,.category')?.cat||p.s
 const template=document.createElement('template');template.innerHTML=dt.getData('text/html')
 const address=webAddress(dt.getData('text/uri-list').split(/\r?\n/).find(x=>x&&!x.startsWith('#')))||webAddress(dt.getData('text/plain').trim())||webAddress(template.content.querySelector('a[href]')?.getAttribute('href'))
 if(!address)throw Error('请拖入网页链接')
 const exists=()=>scope.links.some(x=>webAddress(x.url)===address)
 if(exists())throw Error('此链接已存在')
 const u=new URL(address)
 const info=await Promise.race([readLink(address),new Promise(r=>setTimeout(()=>r({}),3500))])
 if(exists())return
 scope.links.push({url:address,name:info.name||u.hostname,choices:info.choices,iconVersion:4,icon:info.icon||u.origin+'/favicon.ico'})
 await p.persist()
 }),true)
}

function pinMenu(e,p,node,remove,editPage){
 e.preventDefault();e.stopPropagation()
 const doc=node.ownerDocument,scope=node.parentElement.cat||p.s,key=node.dataset.pin
 const opt=scope.pinStyles?.[key]||{}
 const box=doc.createElement('div');box.popover='auto'
 box.style.cssText='position:fixed;inset:auto;margin:0;padding:10px;width:204px;max-height:90vh;overflow:auto;background:var(--background-secondary);color:var(--text-normal);border:1px solid var(--background-modifier-border);border-radius:12px;box-shadow:0 8px 30px #0004'
 box.innerHTML='<div style="padding:4px 8px 9px">布局</div><div style="display:flex;flex-wrap:wrap;gap:5px;padding:0 6px 10px"></div>'
 const close=()=>{box.hidePopover();box.remove()}
 box.ontoggle=ev=>{if(ev.newState==='closed')box.remove()}
 function button(parent,title,fn){
 const b=doc.createElement('button');parent.append(b);b.textContent=title;b.style.cssText='box-shadow:none;border-radius:8px;cursor:pointer'
 b.onclick=run(()=>{close();return fn()});return b
 }
 for(const size of pinSizes){
 const b=button(box.lastChild,size.replace('x','×'),()=>{(scope.pinStyles??={})[key]={...opt,size};return p.persist()})
 b.style.width='51px'
 if(size===(opt.size||'1x1')){b.style.background='var(--interactive-accent)';b.style.color='var(--text-on-accent)'}
 }
 for(const [name,id,fn] of [['编辑图标','pencil',()=>editPin(p,node,scope,key)],['编辑主页','settings',editPage],['删除图标','trash-2',remove]]){
 const b=button(box,name,fn);b.style.cssText+=';width:100%;height:36px;justify-content:flex-start;gap:10px;box-shadow:none;background:transparent'
 const svg=getIcon(id);if(svg)b.prepend(svg)
 b.onmouseenter=()=>b.style.background='var(--background-modifier-hover)'
 b.onmouseleave=()=>b.style.background='transparent'
 }
 doc.body.append(box);box.showPopover()
 box.style.left=Math.max(4,Math.min(e.clientX,doc.documentElement.clientWidth-box.offsetWidth-6))+'px'
 box.style.top=Math.max(4,Math.min(e.clientY,doc.documentElement.clientHeight-box.offsetHeight-6))+'px'
}
function editPin(p,node,scope,key){
 const m=new Modal(p.app),c=m.contentEl
 m.setTitle('编辑图标')
 const link=scope.links.find(l=>'item:'+l.url===key)
 const opt={mode:'original',color:'#617cc2',...scope.pinStyles?.[key]}
 let icon=node.actualIcon||link?.icon,source=link?.url,busy=false,choices=node.choices||link?.choices||[]
 c.innerHTML='<style>.starryEdit{display:grid;gap:12px}.starryEdit label{display:grid;gap:6px}.starryEdit input:not([type=color]){width:100%;min-width:0}.starryEdit section{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.starryEdit button{box-shadow:none}.starryEdit button.active{outline:2px solid var(--interactive-accent)}.starryEdit i{width:54px;height:54px;border-radius:12px;display:grid;place-items:center;background:var(--background-secondary);font:600 22px system-ui}.starryEdit .graphicPin{grid-template:100% / 100%}.starryEdit img{max-width:85%;max-height:45px;object-fit:contain;border-radius:6px}</style><div class="starryEdit"><label>网址<section style="flex-wrap:nowrap"><input type="url"><button>获取图标</button></section></label><label>名称<input type="text"></label><section><i></i><button>原图标</button><button>文字图标</button><button>上传</button><input hidden type="file" accept="image/png,image/jpeg,image/webp,image/x-icon"></section><label>图标文字<input maxlength="6"></label><section class="swatches"><input type="color"></section><section><button>保留原色</button><button>跟随主题</button></section><section style="justify-content:flex-end"><button>取消</button><button class="mod-cta">保存</button></section></div>'
 const [url,name,file,text,color]=c.querySelectorAll('input')
 const [fetchIcon,original,letters,upload,normal,mono,cancel,save]=c.querySelectorAll('button')
 const preview=c.querySelector('i')
 url.closest('label').hidden=!link
 if(!link)url.closest('label').style.display='none'
 url.value=source||'';name.value=node.fullLabel||node.lastChild.textContent
 text.value=opt.text||'';color.value=opt.color
 const list=document.createElement('section')
 preview.parentElement.after(list)
 function candidates(){
 list.replaceChildren()
 if(!link||choices.length<2)return
 for(const src of choices){
 const b=document.createElement('button')
 b.title=src;b.style.cssText='width:44px;height:44px;padding:5px'
 b.classList.toggle('active',src===icon)
 b.onclick=()=>{icon=src;opt.mode='original';paint();candidates()}
 list.append(b)
 pinImage(src).then(({original})=>{const img=new Image();img.src=original;img.style.cssText='width:100%;height:100%;object-fit:contain';b.append(img)}).catch(()=>b.remove())
 }
 }
 candidates()
 function paint(){

 preview.pendingIcon=null;preview.replaceChildren();preview.classList.remove('graphicPin');preview.style.cssText=''
 for(const [button,on] of [[original,opt.mode==='original'],[letters,opt.mode==='text'],[upload,opt.mode==='upload'],[normal,!opt.mono],[mono,opt.mono]])button.classList.toggle('active',on)
 text.parentElement.style.display=color.parentElement.style.display=opt.mode==='text'?'':'none'
 if(opt.mode==='text'){
 preview.textContent=text.value||Array.from(name.value)[0]||'A'
 preview.style.background=color.value;preview.style.color=inkFor(color.value)
 }else{
 const src=opt.mode==='upload'?opt.image:icon
 preview.innerHTML=node.dataset.baseIcon||'';graphicPin(preview,src,opt.mode==='upload'?'':source,opt.mono,choices,name.value)

 }
 if(opt.mono)followPin(preview)
 }
 for(const value of ['#427ade','#8b74cb','#ca799b','#c45552','#dc924e','#59906e','#364058','#eeeeee']){
 const b=document.createElement('button');b.style.cssText='border-radius:50%;width:19px;height:19px;padding:0;background:'+value;b.title=value
 b.onclick=()=>{color.value=value;paint()};color.before(b)
 }
 normal.onclick=()=>{opt.mono=false;paint()};mono.onclick=()=>{opt.mono=true;paint()}
 name.oninput=text.oninput=color.oninput=paint
 original.onclick=()=>{opt.mode='original';paint()}
 letters.onclick=()=>{opt.mode='text';paint();text.focus()}
 upload.onclick=()=>file.click()
 file.onchange=run(async()=>{
 const f=file.files[0];if(!f)return
 if(f.size>5242880)throw Error('请选择 5 MB 以内的图片')
 const bitmap=await createImageBitmap(f),canvas=document.createElement('canvas')
 const scale=Math.min(1,128/Math.max(bitmap.width,bitmap.height))
 canvas.width=Math.max(1,Math.round(bitmap.width*scale));canvas.height=Math.max(1,Math.round(bitmap.height*scale))
 canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height);bitmap.close()
 opt.image=canvas.toDataURL('image/png');opt.mode='upload';paint()
 })
 async function lookup(){
 const address=url.value.trim()
 if(!webAddress(address)&&!/^obsidian:\/\//i.test(address))throw Error('网址无效')
 const info=await Promise.race([readLink(address),new Promise(r=>setTimeout(()=>r({}),3500))])
 if(url.value.trim()!==address)throw Error('网址已更改，请重新获取')
 if(!name.value.trim()||name.value===link.name&&(address!==source||name.value.length>18&&info.name))name.value=info.name||new URL(address).hostname
 icon=info.icon||(!/^obsidian:/i.test(address)?new URL(address).origin+'/favicon.ico':undefined);source=address
 choices=info.choices||[];candidates()


 }
 fetchIcon.onclick=run(async()=>{fetchIcon.disabled=save.disabled=true;try{await lookup();opt.mode='original';paint()}finally{fetchIcon.disabled=save.disabled=false}})
 cancel.onclick=()=>m.close()
 save.onclick=run(async()=>{
 if(busy)return
 busy=true;save.disabled=fetchIcon.disabled=true
 try{
 if(link&&source!==url.value.trim())await lookup()
 if(!c.isConnected)return
 const label=name.value.trim()
 if(!label)throw Error('请填写名称')
 let next=key
 if(link){
 if(!scope.links.includes(link))throw Error('图标已移除')
 if(scope.links.some(l=>l!==link&&(l.url===source||webAddress(source)&&webAddress(l.url)===webAddress(source))))throw Error('此链接已存在')
 next='item:'+source
 Object.assign(link,{url:source,name:label,icon,choices,iconVersion:4,keepLabel:link.keepLabel||label!==(node.fullLabel||node.lastChild.textContent)})
 if(next!==key&&scope.pinOrder)scope.pinOrder=scope.pinOrder.filter(x=>x!==next).map(x=>x===key?next:x)
 }
 const styles=scope.pinStyles??={}
 delete styles[key]
 styles[next]={...opt,label,text:text.value.trim(),color:color.value}
 await p.persist();m.close()
 }finally{busy=false;save.disabled=fetchIcon.disabled=false}
 })
 c.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing&&[url,name,text].includes(e.target)){e.preventDefault();save.click()}}
 paint();m.open()
}


const linkInfo=new Map()
async function readLink(address){
 const u=new URL(address)
 if(u.protocol==='obsidian:'){
 const file=u.searchParams.get('file')||u.searchParams.get('path')
 return {name:file?.split('/').pop()?.replace(/\.md$/i,'')||u.hostname||'Obsidian'}
 }
 if(!/^https?:$/.test(u.protocol)||u.username||u.password)return {}
 const fallback={name:u.hostname,icon:u.origin+'/favicon.ico'}
 try{
 const res=await requestUrl({url:address,headers:{Accept:'text/html','User-Agent':navigator.userAgent.replace(/Obsidian\/[^ ]+|Electron\/[^ ]+/gi,'')}})
 if(res.headers['content-type']&&!res.headers['content-type'].includes('html'))return fallback
 const template=document.createElement('template')
 template.innerHTML=res.text.slice(0,262144)
 const head=template.content
 const title=(head.querySelector('title')?.textContent||head.querySelector('meta[property="og:title"]')?.content||'').trim().replace(/\s+/g,' ')
 const site=head.querySelector('meta[property="og:site_name"],meta[name="application-name"]')?.content
 const name=(u.pathname==='/'?(site||title.split(/\s+[|–—-]\s+|[_丨]|[（(](?=[^a-zA-Z0-9])/)[0]):title).trim()
 if(name)fallback.name=name.slice(0,90)
 const candidates=[]
 for(const el of head.querySelectorAll('link[rel][href]')){
 const rel=el.rel.toLowerCase().split(/\s+/)
 const standard=rel.includes('icon')
 if(!standard&&!rel.some(x=>x.startsWith('apple-touch-icon')||x==='mask-icon'))continue
 try{
 const url=new URL(el.getAttribute('href'),u)
 if(!webAddress(url.href))continue
 const vector=/\.svg$/i.test(url.pathname)||el.type==='image/svg+xml'
 const sizes=(el.getAttribute('sizes')||'').split(/\s+/).map(x=>parseInt(x)||0)
 const resolution=Math.max(0,...sizes.slice(0,30))||Number(url.pathname.match(/(\d{2,4})x\d{2,4}/)?.[1])||32
 const score=(standard?80:0)+(vector?5000:Math.min(1024,resolution))
 candidates.push({url:url.href,score})
 }catch{}
 }
 const manifest=head.querySelector('link[rel~="manifest" i][href]')
 if(manifest)try{
 const base=new URL(manifest.getAttribute('href'),u)
 if(webAddress(base.href)){
 const r=await Promise.race([requestUrl({url:base.href}),new Promise((_,reject)=>setTimeout(reject,1300))])
 for(const item of (JSON.parse(r.text).icons||[]).slice(0,24)){
 if(!item.src)continue
 const url=new URL(item.src,base)
 if(webAddress(url.href))candidates.push({url:url.href,score:60+(/\.svg$/i.test(url.pathname)||item.type==='image/svg+xml'?5000:Math.min(1024,parseInt(item.sizes)||32))})
 }
 }
 }catch{}
 candidates.push({url:fallback.icon,score:5})
 fallback.choices=[...new Set(candidates.sort((a,b)=>b.score-a.score).map(x=>x.url))].slice(0,6)
 fallback.icon=fallback.choices[0]







 }catch{}
 const brand=brandURL(u),path=brandPath(brand)
 let cached=false
 if(path&&cacheAdapter)try{cached=await cacheAdapter.exists(path)}catch{}
 const urls=fallback.choices||[fallback.icon]
 const vectors=urls.filter(x=>/\.svg(?:[?#]|$)/i.test(x))
 const probe=u.origin+'/favicon.svg'
 const extra=brand&&(allowBrandLookup||cached)?[brand]:[]
 if(!vectors.length&&cacheAdapter)try{await Promise.race([pinImage(probe),new Promise((_,reject)=>setTimeout(reject,1100))]);vectors.push(probe)}catch{}
 fallback.choices=[...new Set([...vectors,...extra,...urls])]
 fallback.icon=fallback.choices[0]
 return fallback
}
function linkTile(a,l){
 const icon=a.querySelector('i')
 if(/^obsidian:/i.test(l.url)){
 const svg=getIcon('vault')||getIcon('book-open')
 if(svg)icon.replaceChildren(svg)
 }
 function apply(info){
  if(!a.customName&&(!l.name||l.name===new URL(l.url).hostname))a.lastChild.textContent=info.name||l.name
 a.choices=info.choices||[]
 a.actualIcon=info.icon
 queueMicrotask(()=>{
 const label=a.lastChild.textContent
 if(label.length>10&&!l.keepLabel&&webAddress(l.url)&&new URL(l.url).pathname==='/'){
 const short=label.split(/\s+[|–—-]\s+|[_丨]|\s*[(（](?=[^a-zA-Z0-9])/)[0].trim()
 if(short.length>=2&&short.length<label.length){
 a.fullLabel=label;a.title=label+' · '+l.url;a.lastChild.textContent=short
 }
 }
 if(!a.customPin)graphicPin(icon,info.icon,l.url,a.followTheme,a.choices,a.lastChild.textContent)
 })
 }
 const lowRes=l.iconVersion===2&&webAddress(l.url)&&(!l.icon||/favicon(\.ico|[_-](16|32)x\d+\.png)([?#]|$)/i.test(l.icon))&&(!l.choices?.length||l.icon===l.choices[0])
 if((l.iconVersion>=4&&!lowRes)||!webAddress(l.url)||l.icon?.startsWith('data:')||/\.svg(?:[?#]|$)/i.test(l.icon||'')||l.choices?.length&&l.icon&&l.choices[0]!==l.icon)apply(l)
 else{
 const origin=new URL(l.url).origin
 if(!linkInfo.has(origin))linkInfo.set(origin,Promise.race([readLink(origin+'/'),new Promise(r=>setTimeout(()=>r({}),3500))]))
 linkInfo.get(origin).then(info=>{
 const choices=[...new Set([...(info.choices||[]),l.icon,...(l.choices||[])].filter(Boolean))]
 apply({...l,icon:info.choices?.length?info.icon:l.icon||info.icon,choices})
 })












 }
}
class AddLink extends Modal{
 constructor(p,scope=p.s,manage=null){super(p.app);this.scope=scope;this.p=p;this.manage=manage}
 onOpen(){
 const p=this.p
 this.setTitle('添加快捷图标')
 new Setting(this.contentEl).setName('知识库文件').addButton(b=>b.setButtonText('选择文件').setCta().onClick(()=>{this.close();new Pick(p,this.scope).open()}))
 const name=this.contentEl.createEl('input',{placeholder:'名称（留空自动获取）'})
 const url=this.contentEl.createEl('input',{placeholder:'https:// 或 obsidian:// 链接'})
 for(const el of [url,name])el.style.cssText='width:100%;margin:6px 0'
 let submitLink;new Setting(this.contentEl).addButton(b=>b.setButtonText('管理图标').onClick(()=>{this.close();if(this.manage)this.manage();else p.settings()})).addButton(b=>(submitLink=b.buttonEl,b).setButtonText('添加链接').onClick(run(async()=>{
 const address=url.value.trim()
 if(!/^(https?|obsidian):\/\//i.test(address))throw Error('请填写网页或 Obsidian 链接')
 const u=new URL(address)
 if(this.scope.links.some(l=>l.url===address))throw Error('此链接已存在')
 if(url.disabled)return
 url.disabled=true
 try{
 const info=await Promise.race([readLink(address),new Promise(resolve=>setTimeout(()=>resolve({}),3500))])
 if(!url.isConnected||this.scope.links.some(l=>l.url===address))return
 this.scope.links.push({name:name.value.trim()||info.name||u.hostname,url:address,icon:info.icon,choices:info.choices,iconVersion:4})
 p.persist();this.close()
 }finally{url.disabled=false}
 })))
 for(const input of [name,url])input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)submitLink.click()}
 }
}
class Options extends PluginSettingTab{
 display(){
 const p=this.plugin,s=p.s,c=this.containerEl;c.empty()
 const row=n=>new Setting(c).setName(n)
 row('starry-theme').addButton(b=>b.setButtonText('打开配色面板').onClick(()=>{this.app.setting.close();p.openColors()}))
 row('Simple Icons').setDesc('允许按域名中的品牌名查询 SVG。已缓存的图标可离线使用。').addToggle(t=>t.setValue(allowBrandLookup).onChange(v=>{s.simpleIcons=allowBrandLookup=v;linkInfo.clear();iconCache.clear();p.persist()}))
 row('所有页面显示诗词').addToggle(t=>t.setValue(s.dailyVerse!==false).onChange(v=>{s.dailyVerse=v;p.persist()}))
 row('启动时打开主页').addToggle(t=>t.setValue(s.startup).onChange(v=>{s.startup=v;p.persist()}))

 for(const [k,n] of Object.entries({title:'主页标题',slogan:'主页标语',task:'待办文件 · 库内 .md 路径',folder:'随记目录 · 库内路径'})){
 row(n).addText(t=>{t.setValue(s[k]);t.inputEl.onchange=run(()=>{let v=t.getValue().trim()
 if(['task','folder'].includes(k))v=safePath(v)
 if(k==='task'&&!/\.md$/i.test(v))throw Error('待办路径应以 .md 结尾')

 s[k]=v;p.persist()})})}
 for(const [k,n] of [['limit','待办显示数量'],['recent','随记显示数量']])row(n).addSlider(t=>t.setLimits(1,20,1).setValue(s[k]).setDynamicTooltip().onChange(v=>{s[k]=v;p.persist()}))
 row('快捷图标').addButton(b=>b.setButtonText('添加链接').onClick(()=>new AddLink(p).open()))
 s.links.forEach((l,i)=>row(l.name).addButton(b=>b.setButtonText('移除链接').onClick(()=>{s.links.splice(i,1);p.persist();this.display()})))
 row('常用文档').addButton(b=>b.setButtonText('添加文档').onClick(()=>new Pick(p).open()))
 s.docs.forEach((path,i)=>row(path).addButton(b=>b.setButtonText('取消置顶').onClick(()=>{s.docs.splice(i,1);p.persist();this.display()})))
 }
}
class Desk extends ItemView{
 constructor(leaf,p){super(leaf);this.p=p;this.seq=0}
 getViewType(){return ID}
 getDisplayText(){return this.p.s.title||'个人主页'}
 getIcon(){return 'layout-dashboard'}
 async onOpen(){
 const p=this.p,host=this.contentEl.createDiv()
 this.contentEl.style.padding='0'
 host.style.cssText='display:block;height:100%;width:100%;min-width:0;overflow-x:hidden;overflow-y:auto;container-type:inline-size;background:#16171c'
 const root=host.attachShadow({mode:'open'})
 root.innerHTML='<style>'+starryScrollCSS+skin+' :host{line-height:1.5;letter-spacing:normal}button{box-shadow:none}a{cursor:pointer}.note{cursor:pointer;white-space:pre-wrap;overflow-wrap:anywhere}.note:hover{color:var(--ink)}.note small{white-space:normal}.list span,article span{overflow-wrap:anywhere}.list{max-height:330px;overflow:auto}.more{margin-top:10px;color:var(--ink)}.empty{padding:18px 0;color:#989eaf}button:focus-visible,textarea:focus-visible{outline:1px solid var(--ink)}@container(max-width:480px){header .row strong{font-size:13px;letter-spacing:0}header{gap:4px}.logo{width:20px}.row{gap:5px}.tools{gap:3px}nav a{font-size:10px}}</style>'+markup
 const q=this.q=sel=>root.querySelector(sel)
 root.querySelectorAll('b').forEach(b=>b.outerHTML=icon(b.dataset.i))
 const canvas=q('canvas'),ctx=canvas.getContext('2d')

 const {homePage,widgets,rail,deck,days,monthName,earlier,later,nowMonth,begin,phase,remaining,resetTime,mode,scratch,pad,cal,toMemo}=Object.fromEntries(Array.from(root.querySelectorAll('[id]'),el=>[el.id,el]))
 const orbitColors=()=>this.orbit||["#181A20","#99B9EA","#B5AADF","#E1A4B9"]
 let a=0,tilt=.29,drag=null,play=!matchMedia('(prefers-reduced-motion: reduce)').matches,last=0
const pi=Math.PI,T=pi*2,c=ctx
function draw(){if(!canvas.clientWidth)return;
const w=canvas.clientWidth,h=canvas.clientHeight,d=Math.max(2,devicePixelRatio),mobile=w<=610
if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)}
c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,w,h)
let x=w*(mobile?.79:.735),y=h*.5,r=mobile?Math.min(36,w*.09):Math.min(48,w*.08),left=mobile?w*.54:w*.42
c.save();c.beginPath();c.rect(left,0,w-left,h);c.clip()
function stroke(col,width=.8){c.strokeStyle=col;c.lineWidth=width;c.stroke()}
function line(x,y,u,v,col='#53596e'){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);stroke(col)}
function arc(x,y,r,col){c.beginPath();c.arc(x,y,r,0,T);stroke(col)}
let seed=37,rand=()=> (seed=seed*16807%2147483647)/2147483647
for(let i=0;i<130;i++){c.fillStyle='#828ca9';c.fillRect(left+rand()*(w-left),rand()*h,1,1)}
for(let i=0;i<w-left;i+=10){let k=i%50?4:9;line(i+left,0,i+left,k);line(i+left,h,i+left,h-k)}
c.setLineDash([4,5]);line(left,y,w,y);line(x,0,x,h);c.setLineDash([])
c.translate(x,y)
for(let i=0;i<120;i++){let t=T*i/120,b=r+12,e=b+(i%10?3:8);line(b*Math.cos(t),b*Math.sin(t),e*Math.cos(t),e*Math.sin(t),i%10?'#62647a':'#9facc5')}
function rings(t){c.save();c.rotate(-.23);for(let j of [2.2,2.54,3.33]){c.beginPath();c.ellipse(0,0,r*j,r*j*.174,0,t,t+pi);stroke(j===2.54?'#bd9eff':'#8e9ce4b0',1)}
let f=2.24+a*1.7;if((Math.sin(f)>0)===(t===0)){arc(r*2.54*Math.cos(f),r*2.54*.174*Math.sin(f),4,'#aabfff');c.fillStyle='#92b4ff';c.fill()}c.restore()}
rings(pi);arc(0,0,r,'#c4ceff');c.fillStyle='#16171c';c.fill()
c.save();c.rotate(.32);c.clip()
const S=Math.sin(tilt),C=Math.cos(tilt)
function curve(lon,v){c.beginPath();let prev=false
for(let j=0;j<=144;j++){const b=lon?pi*(j/144-.5):v,t=lon?v:T*j/144,p=Math.cos(b),z=p*Math.cos(t),u=r*p*Math.sin(t),m=r*(Math.sin(b)*C+z*S),front=z*C-Math.sin(b)*S>=-.001
if(front){if(prev)c.lineTo(u,m);else c.moveTo(u,m)}prev=front}
stroke(lon?'#91b4ff':'#bea3ff',.92)}
for(let j=0;j<20;j++)curve(true,a+T*j/20)
for(let j=-7;j<=7;j++)curve(false,j*pi/16)
c.restore();arc(0,0,r,'#ccd4ff');rings(0)
c.font='11px Consolas';c.fillStyle='#b5bdd6'
if(!mobile){c.fillText('FIG. 01',left-x+6,-y+30);c.fillText('ORBIT / 07',r*.96,-r-7);line(r*.6,-r*.64,r*.92,-r,'#a5b6fb');line(r*.92,-r,r*1.8,-r,'#a5b6fb');c.fillText('23.4°',-r*2,r*.99)}
c.restore()
}
let spin=0,pitch=0
const coast=610,cruise=.00012,clamp=(v,max)=>Math.max(-max,Math.min(max,v))
function toggle(){play=!play;spin=pitch=0;last=performance.now()}


canvas.style.touchAction='none'
canvas.onpointerdown=e=>{
 if(e.button!==0||drag||!e.isPrimary)return
 spin=pitch=0
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,a,tilt,moved:false,points:[[e.timeStamp,a,tilt]]}
 canvas.setPointerCapture(e.pointerId)
}
function track(e){
 if(!drag||drag.id!==e.pointerId)return
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y
 if(!drag.moved&&Math.hypot(dx,dy)<4)return
 drag.moved=true
 a=drag.a+dx*.012;tilt=clamp(drag.tilt+dy*.01,1.4)
 const pts=drag.points
 pts.push([e.timeStamp,a,tilt])
 while(pts.length>2&&pts[1][0]<e.timeStamp-85)pts.shift()
 draw()
}
canvas.onpointermove=track
canvas.onpointerup=e=>{
 if(!drag||drag.id!==e.pointerId)return
 const prev=drag.points.at(-1)
 track(e)
 if(!drag.moved)toggle()
 else if(play){
 const [t,x,y]=drag.points[0],dt=Math.max(16,e.timeStamp-t)
 const fade=Math.max(0,1-Math.max(0,e.timeStamp-prev[0]-35)/80)
 spin=clamp((a-x)/dt,.006)*fade
 pitch=clamp((tilt-y)/dt,.003)*fade
 }
 drag=null;last=performance.now()
}
canvas.onpointercancel=canvas.onlostpointercapture=e=>{if(drag?.id===e.pointerId){drag=null;spin=pitch=0}}
const tick=t=>{
 if(!this.q)return
 const elapsed=t-last
 if(elapsed>=(Math.abs(spin)+Math.abs(pitch)>.00005?12:40)){
 if(play&&!drag&&canvas.clientWidth){
 const dt=Math.min(65,elapsed),decay=Math.exp(-dt/coast)
 if(elapsed>500)spin=pitch=0
 a+=cruise*dt+spin*coast*(1-decay)
 tilt=clamp(tilt+pitch*coast*(1-decay),1.4)
 spin*=decay;pitch=Math.abs(tilt)>=1.4?0:pitch*decay
 draw()
 }
 last=t
 }
 this.frame=requestAnimationFrame(tick)
}
draw();this.frame=requestAnimationFrame(tick)

function flip(second){
homePage.inert=second;widgets.inert=!second;rail.style.transform=second?'translateX(-100%)':'translateX(0)';deck.style.height=(second?widgets:homePage).offsetHeight+'px'

if(second){calendar()}
q('.intro h1').textContent=second?'小组件':'今天，写点什么？'
q('.intro p').textContent=second?'安排待办，开始一段专注时间。':p.s.slogan
host.scrollTop=0
}
const calendar=this.calendar=monthPanel(this,root)
let rest=false,seconds=1500,deadline=0
function displayTimer(){
if(deadline)seconds=Math.max(0,Math.ceil((deadline-Date.now())/1000))
if(!seconds&&deadline){deadline=0;new Notice(rest?'休息结束':'专注时间结束')}
begin.textContent=deadline?'Ⅱ':'▶'
phase.textContent=seconds?(rest?'休息时间':'番茄钟'):'计时结束'
remaining.textContent=[Math.floor(seconds/60),seconds%60].map(x=>String(x).padStart(2,'0')).join(':')
q('.dial').style.setProperty('--angle',360*seconds/(rest?300:1500)+'deg')
}
begin.onclick=()=>{if(!seconds)seconds=rest?300:1500;deadline=deadline?0:Date.now()+seconds*1000;displayTimer()}
resetTime.onclick=()=>{deadline=0;seconds=rest?300:1500;displayTimer()}
mode.onclick=()=>{rest=!rest;mode.title=rest?'切换到专注':'切换到休息';resetTime.click()}
displayTimer()
const resizeDeck=new ResizeObserver(()=>{deck.style.height=(homePage.inert?widgets:homePage).offsetHeight+'px'});resizeDeck.observe(homePage);resizeDeck.observe(widgets)
let swipe,block=false
deck.onpointerdown=e=>{if(e.button||e.target.closest('.panel,canvas#land,textarea,input,button,a,label'))return;swipe={x:e.clientX,y:e.clientY,second:homePage.inert};block=false}
deck.onpointermove=e=>{if(!swipe)return;let dx=e.clientX-swipe.x,dy=e.clientY-swipe.y;if(!block&&Math.abs(dy)>Math.abs(dx)&&Math.abs(dy)>7){swipe=null;return}if(Math.abs(dx)<6&&!block)return;block=true;deck.setPointerCapture(e.pointerId);rail.style.transition='none';rail.style.transform='translateX('+Math.min(0,Math.max(-deck.clientWidth*(rail.childElementCount-1),dx-this.current*deck.clientWidth))+'px)';getSelection().removeAllRanges()}
deck.onpointerup=deck.onpointercancel=e=>{if(!swipe)return;let d=e.clientX-swipe.x;rail.style.transition='';if(block)this.step(e.type==='pointerup'&&Math.abs(d)>Math.min(68,deck.clientWidth*.16)?(d<0?1:-1):0);swipe=null}
flip(false)

 this.shortcuts=q('#shortcuts');mountLayout(this,root,host,flip)
 resizeDeck.disconnect();this.resizeDeck=resizeDeck
 this.registerInterval(window.setInterval(()=>{if(deadline)displayTimer()},250))

 q('.num button').onclick=()=>this.addTask()
 for(const dlg of [pad,cal])dlg.querySelector('.x').onclick=()=>dlg.close()
 this.registerDomEvent(document,'keydown',e=>{
 if(e.composedPath().some(el=>el.classList?.contains('weekly-schedule'))||this.busy()||this.app.workspace.activeLeaf!==this.leaf||root.querySelector('dialog[open]')||document.querySelector('.modal-container')||e.composedPath()[0]?.closest?.('input,textarea,[contenteditable=true]')||e.ctrlKey||e.altKey||e.metaKey||e.shiftKey)return
 if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();this.step(e.key==='ArrowRight'?1:-1)}
 })
 scratch.value=p.s.scratch||''
 scratch.oninput=()=>{p.s.scratch=scratch.value;clearTimeout(p.scratchTimer);p.scratchTimer=setTimeout(()=>p.saveData(p.s),400)}
 toMemo.onclick=run(async()=>{
 if(!scratch.value.trim()||toMemo.disabled)return
 const d=new Date(),day=stamp(d);toMemo.disabled=true;scratch.readOnly=true
 try{
 await append(this.app.vault,safePath(p.s.folder)+'/'+day+'.md',day,'## '+two(d.getHours())+':'+two(d.getMinutes())+'\n'+scratch.value.trim()+'\n')
 scratch.value=p.s.scratch='';await p.persist();pad.close();this.goHome();new Notice('已存入随记')
 }finally{toMemo.disabled=false;scratch.readOnly=false}
 })
 calendar();this.showCalendar=()=>{calendar();this.focusPart("cal",()=>cal.showModal())}

 this.paint=()=>{if(canvas.clientWidth)draw()}
 connectColors(this,root,host)
 this.observer=new ResizeObserver(this.paint);this.observer.observe(canvas)

 const search=()=>this.app.commands.executeCommandById('global-search:open')

 root.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();e.stopPropagation();search()}})
 q('.add').onclick=()=>this.addTask()
 const memo=q('#memo'),save=q('.save')
 memo.value=p.draft||'';memo.oninput=()=>p.draft=memo.value
 save.onclick=run(async()=>{let text=memo.value.trim();if(!text||save.disabled)return
 const d=new Date(),date=stamp(d)
 save.disabled=true;memo.readOnly=true
 try{await append(this.app.vault,safePath(p.s.folder)+'/'+date+'.md',date,'## '+two(d.getHours())+':'+two(d.getMinutes())+'\n'+text+'\n')
 p.draft=memo.value='';p.refresh();new Notice('随记已保存')}finally{save.disabled=false;memo.readOnly=false}})
 for(const [input,button] of [[memo,save],[scratch,toMemo]])input.onkeydown=e=>{
 if(e.key!=='Enter'||e.shiftKey||e.isComposing||e.keyCode===229)return
 e.preventDefault();e.stopPropagation();if(!e.repeat)button.click()
 }
 this.registerInterval(window.setInterval(()=>{this.date();this.heading();calendar()},60000))
 await this.refresh()
 }
 date(){this.q('#date').textContent=new Date().toLocaleDateString('zh-CN',{day:'numeric',weekday:'long'})}
 async writeTask(task,name,day,a,b,category,done){
 const vault=this.app.vault,path=this.p.s.task
 const hhmm=n=>two(Math.floor(n/60))+':'+two(n%60)
 const text=name.trim().replace(/\r?\n/g,'<br>')+(day?' 📅 '+day:'')+(day&&b?' ⏰ '+hhmm(a)+'-'+hhmm(b):'')+(category!==1?' <!--starry-category:'+category+'-->':'')
 const status=done?'[x]':'[ ]'
 if(task&&!task.local){
 if(task.file?.path!==path)throw Error('待办文件已更改，请重新打开')
 await vault.process(task.file,raw=>{
 const lines=raw.split('\n')
 if(lines[task.index]!==task.line)throw Error('待办已更改，请重新打开')
 const prefix=task.line.match(/^\s*[-*+] /)[0]
 lines[task.index]=prefix+status+' '+text+(task.line.endsWith('\r')?'\r':'')
 return lines.join('\n')
 })
 }else{
 await append(vault,path,'待办事项','- '+status+' '+text)
 if(task?.local)this.deleteLocal(task.local.id)
 }
 await this.refresh()
 for(const leaf of this.app.workspace.getLeavesOfType(ID))if(leaf.view!==this&&leaf.view instanceof Desk)leaf.view.refresh()

 }
 addTask(day=stamp(),task=null){
 const m=new Modal(this.app)
 m.setTitle(task?'编辑待办与排期':'添加待办')
 const input=m.contentEl.createEl('textarea',{rows:2,placeholder:'输入任务，按回车保存'})
 input.style.width='100%';input.value=task?.label||''
 const due=new Setting(m.contentEl).setName('日期').setDesc('清空日期即为未排期').controlEl.createEl('input',{type:'date'})
 due.value=day
 const line=new Setting(m.contentEl).setName('时间').setDesc('留空为全天')
 const fields=[task?.a,task?.b].map(v=>{
 const x=line.controlEl.createEl('input',{type:'time'})
 if(task?.b)x.value=two(Math.floor(v/60))+':'+two(v%60)
 x.onwheel=e=>{if(!e.ctrlKey&&e.deltaY&&x.value){e.preventDefault();const n=Math.max(0,Math.min(1439,x.valueAsNumber/60000+(e.deltaY>0?15:-15)));x.value=two(Math.floor(n/60))+':'+two(n%60)}}
 return x
 })
 let category=task?.category??1
 new Setting(m.contentEl).setName('分类').addDropdown(d=>d.addOption('0','学习').addOption('1','工作').addOption('2','娱乐').setValue(String(category)).onChange(v=>category=Number(v)))
 const submit=run(async()=>{
 if(!input.value.trim()||input.disabled)return
 const date=dueDate(input.value)||due.value
 const [a,b]=fields.map(t=>t.valueAsNumber/60000)
 if(date&&fields.some(x=>x.value)&&!(b>a))return new Notice('请填写有效的开始和结束时间')
 input.disabled=true
 try{await this.writeTask(task,dueDate(input.value)?parseTask({text:input.value}).label:input.value,date,a||0,b||0,category,task?.done||false);m.close()}finally{input.disabled=false}
 })
 new Setting(m.contentEl).addButton(b=>b.setButtonText('保存').setCta().onClick(submit))
 input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing&&!e.shiftKey){e.preventDefault();submit()}}
 m.open();input.focus()
 }
 async refresh(){
 const n=++this.seq,q=this.q,s=this.p.s,v=this.app.vault
 if(!q)return
 this.paint();this.date();this.heading();this.drawCategories()
 const docs=q('#docs'),shortcuts=q('#shortcuts')
 for(const target of [docs,shortcuts]){
 target.replaceChildren()
 const tile=(name,k,fn,title=name)=>{
 const a=document.createElement('a');a.href='#';a.title=title;a.draggable=false;if(k!=='plus')a.dataset.pin=(k==='clock'||k==='pen'?'widget:':'item:')+title
 a.innerHTML='<i>'+icon(k)+'</i><span></span>';a.lastChild.textContent=name
 a.onclick=run(e=>{e.preventDefault();return fn()});target.append(a);return a}
 for(const path of s.docs){
 const f=v.getAbstractFileByPath(path)
 const k=({md:'book',csv:'chart',xlsx:'chart',js:'code',ts:'code',canvas:'gem'})[f?.extension]||'file'
 tile(f?.basename||path,k,()=>f?this.p.openFile(f):this.p.settings(),path)}
 for(const l of s.links)linkTile(tile(l.name,'web',()=>{if(/^(https?|obsidian):\/\//i.test(l.url))window.open(l.url,'_blank','noopener')},l.url),l)
 if(target===shortcuts){if(!s.hiddenTools?.includes('备忘录'))tile('备忘录','pen',()=>this.focusPart('pad',()=>q('#pad').showModal()));if(!s.hiddenTools?.includes('日历'))tile('日历','clock',this.showCalendar)}
 tile('添加','plus',()=>new AddLink(this.p,s,()=>this.manageIcons()).open()).className='new';this.arrangePins(target)
 }
 const file=v.getAbstractFileByPath(s.task),raw=file instanceof TFile?await v.cachedRead(file):''
 if(n!==this.seq)return
 let fenced=false
 const items=raw.split('\n').map((line,index)=>{
 if(/^\s*(?:```|~~~)/.test(line))fenced=!fenced
 const match=!fenced&&line.match(/^(\s*[-*+] \[)([ xX])\]\s+(.+)/)
 return match?parseTask({file,index,line,done:match[2]!==' ',text:match[3]}):null
 }).filter(Boolean)
 items.push(...this.localSchedule())
 const list=q('#tasks');list.replaceChildren()
 q('#count').textContent=items.filter(t=>t.done).length+' / '+items.length+' 已完成'
 items.sort((a,b)=>Number(!!a.local)-Number(!!b.local)||a.done-b.done||b.index-a.index)
 const brief=q('#brief');brief.replaceChildren()
 const pending=items.filter(t=>!t.done);q('#leftNum').textContent=pending.length
 if(!pending.length)brief.textContent='暂无待办'
 for(const t of items){
 if(!t.done)brief.append(makeTaskEntry(this,t,'brief'))
 if(this.allTasks||list.children.length<s.limit)list.append(makeTaskEntry(this,t,'list'))
 }
 if(items.length>s.limit)this.button(list,this.allTasks?'收起':'查看全部待办（'+items.length+'）',()=>{this.allTasks=!this.allTasks;this.refresh()})
 this.calendar(items);this.syncTasks?.(items)
 if(!items.length)this.empty(list,'暂无待办')
 if(file)this.button(list,'打开待办文件 ↗',()=>this.p.openFile(file))
 const notes=[],pinned=[],dir=v.getAbstractFileByPath(s.folder)
 const wanted=new Set((s.memoPins||[]).map(x=>x.day))
 for(const f of (dir?.children||[]).filter(f=>/^\d{4}-\d{2}-\d{2}\.md$/.test(f.name)).sort((a,b)=>b.name.localeCompare(a.name))){
 if(notes.length>=s.recent&&!wanted.has(f.basename))continue
 const raw=await v.cachedRead(f)
 if(n!==this.seq)return
 for(const memo of splitMemos(f,raw).reverse()){
 const i=pinIndex(s,memo)
 if(i>=0)pinned[i]=memo
 else if(notes.length<s.recent)notes.push(memo)
 }
 }
 const box=q('#notes');box.replaceChildren()
 const visible=pinned.filter(Boolean).concat(notes)
 if(!visible.length)this.empty(box,'保存第一条随记后，会显示在这里。')
 for(const memo of visible){
 const {f,text,time}=memo
 const a=document.createElement('a');a.memo=memo;a.className='note'+(pinIndex(s,memo)>=0?' pinned':'');a.style.display='block';a.href='#';a.textContent=text.length>140?text.slice(0,140)+'…':text
 a.title=f.basename+' '+time
 a.onclick=run(e=>{e.preventDefault();return this.p.openFile(f)});box.append(a)}
 }













 empty(parent,msg){let el=document.createElement('div');el.className='empty';el.textContent=msg;parent.append(el)}
 button(parent,msg,fn){let el=document.createElement('button');el.className='more';el.textContent=msg;el.onclick=run(fn);parent.append(el)}
 async onClose(){this.seq++;cancelAnimationFrame(this.frame);this.resizeDeck?.disconnect();this.observer?.disconnect();this.q=null;this.contentEl.empty()}
}
module.exports=class Dashboard extends Plugin{
 async onload(){
 this.s={...defaults,...await this.loadData()}
 allowBrandLookup=!!this.s.simpleIcons;cacheAdapter=this.app.vault.adapter;cacheDir=this.manifest.dir+'/icon-cache'
 this.s.categories??=[['娱乐','game'],['学习','study'],['AI','ai']].map(([name,symbol])=>({name,symbol,docs:[],links:[]}))
 if('tone' in this.s){delete this.s.tone;await this.saveData(this.s)}
 this.addCommand({id:'restore-pages',name:'恢复已删除的页面',callback:run(async()=>{await this.open();this.app.workspace.getLeavesOfType(ID)[0]?.view.restorePages?.()})})
 this.registerView(ID,l=>new Desk(l,this))
 setupColors(this)
 this.tab=new Options(this.app,this);this.tab.plugin=this;this.addSettingTab(this.tab)
 this.addRibbonIcon('layout-dashboard','打开个人主页',run(()=>this.open()))
 this.addCommand({id:'open',name:'打开个人主页',hotkeys:[{modifiers:['Mod','Shift'],key:'h'}],callback:run(()=>this.open())})
 this.addCommand({id:'settings',name:'主页设置',callback:()=>this.settings()})
 this.registerDomEvent(document,'keydown',e=>{if(this.app.workspace.activeLeaf?.view instanceof Desk && !document.querySelector('.modal-container') && (e.ctrlKey||e.metaKey)&&!e.shiftKey&&!e.altKey&&e.key.toLowerCase()==='k'){e.preventDefault();e.stopImmediatePropagation();this.app.commands.executeCommandById('global-search:open')}},true)
 this.app.workspace.onLayoutReady(()=>{if(this.s.startup)run(()=>this.open())()})
 for(const event of ['modify','delete','create','rename'])this.registerEvent(this.app.vault.on(event,(f,old)=>{
 if(old){
 const move=path=>path===old||path.startsWith(old+'/')?f.path+path.slice(old.length):path
 let changed=false
 for(const scope of [this.s,...this.s.categories])for(const path of scope.docs){const key='item:'+path;if(scope.pinStyles?.[key]&&path!==move(path)){scope.pinStyles['item:'+move(path)]=scope.pinStyles[key];delete scope.pinStyles[key]}}
 for(const cat of this.s.categories){cat.docs=cat.docs.map(path=>{const m=move(path);if(m!==path)changed=true;return m});cat.pinOrder=(cat.pinOrder||[]).map(k=>k.startsWith('item:')?'item:'+move(k.slice(5)):k)}
 const {task,folder,docs}=this.s,next=[task,folder,...docs].map(move)
 if(changed||[task,folder,...docs].some((x,i)=>x!==next[i])){
 this.s.pinOrder=(this.s.pinOrder||[]).map(k=>k.startsWith('item:')?'item:'+move(k.slice(5)):k);this.s.task=next[0];this.s.folder=next[1];this.s.docs=next.slice(2);this.persist();return}}
 if([old,f.path].some(x=>x&&(x===this.s.task||x===this.s.folder||x.startsWith(this.s.folder+'/')||this.s.docs.includes(x)))){
 clearTimeout(this.timer);this.timer=setTimeout(()=>this.refresh(),150)}
 }))
 this.register(()=>{clearTimeout(this.timer);clearTimeout(this.scratchTimer)})
 }
 settings(){this.app.setting.open();this.app.setting.openTabById(ID)}
 async open(){
 const w=this.app.workspace
 let leaf=w.getLeavesOfType(ID)[0]
 if(!leaf){leaf=w.getLeaf('tab');await leaf.setViewState({type:ID,active:true})}
 await w.revealLeaf(leaf)
 }
 openFile(f){return this.app.workspace.getLeaf('tab').openFile(f)}
 refresh(){for(const l of this.app.workspace.getLeavesOfType(ID))if(l.view instanceof Desk)run(()=>l.view.refresh())()}
 persist(){this.refresh();return run(()=>this.saveData(this.s))()}
}
