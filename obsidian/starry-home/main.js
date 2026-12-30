const {Menu,Plugin,ItemView,PluginSettingTab,Setting,Notice,TFile,TFolder,Modal,FuzzySuggestModal,normalizePath}=require('obsidian')
const skin="\n*{box-sizing:border-box}:host{margin:0;background:#f6f6fa;color:#2c2b40;font:14px \"Segoe UI\",\"Microsoft YaHei\",sans-serif}main{width:min(1120px,92%);margin:auto;padding:25px 0 50px}header,.row,nav,button,label,a{display:flex;align-items:center;gap:12px}header,.row{justify-content:space-between}header{margin-bottom:22px}strong{font-size:17px}button,input,textarea{font:inherit;color:inherit}button,a{border:0;background:none;cursor:pointer;text-decoration:none;color:inherit}svg{width:19px;height:19px;flex:none}.logo{width:28px;height:34px}small,time,.muted{color:#85849a;font-size:13px}header button{background:white;border:1px solid #e5e4ed;border-radius:10px;padding:9px 14px;color:#797890;width:235px}kbd{margin-left:auto;font:12px Arial;background:#f4f3f9;padding:3px 6px;border-radius:4px}\n.hero{position:relative;overflow:hidden;border-radius:22px;background:#deddf8;padding:40px 44px;height:213px}.hero>svg{position:absolute;inset:0;width:100%;height:100%}.intro{position:relative;color:#363153}.date{font-size:14px;letter-spacing:1px}h1{font-size:36px;letter-spacing:2px;margin:14px 0 9px}.intro p{margin:0;color:#696585;letter-spacing:1px}\nnav{margin:18px 0;display:grid;grid-template-columns:repeat(5,1fr);gap:14px}nav a,section{background:white;border-radius:17px;border:1px solid #eae9f1;box-shadow:0 3px 9px #30225903}nav a{padding:16px;font-weight:600;transition:.2s}nav a:hover{transform:translateY(-3px);box-shadow:0 6px 15px #49397612}i{display:grid;place-items:center;width:38px;height:38px;border-radius:12px;background:#efebff;color:#7855cd}nav a>svg{margin-left:auto;width:15px;color:#aaa8bb}.grid{display:grid;grid-template-columns:1.1fr 1fr;gap:18px}section{padding:22px 25px;min-width:0}h2{display:flex;gap:10px;align-items:center;font-size:18px;margin:0}h2 svg,.accent{color:#795bd2}.pill{background:#f1edfc;color:#7356c6;padding:4px 10px;border-radius:20px;font-size:12px}label,article a{min-height:46px;border-bottom:1px solid #f1f0f6}label span,article a span{flex:1}label{cursor:pointer}input[type=checkbox]{appearance:none;width:17px;height:17px;border:1.5px solid #c9c6d9;border-radius:5px;margin:0;cursor:pointer}input:checked{background:#9175db;border-color:#9175db}input:checked:before{content:'✓';color:white;display:block;text-align:center;line-height:14px}input:checked+span{text-decoration:line-through;color:#a2a0b1}.list,article{margin-top:10px}.add{padding:13px 0 0;color:#817599}textarea{resize:none;width:100%;height:106px;border:none;background:none;outline:none;line-height:1.8}.paper{background:#f8f7fc;border:1px solid #eeedf6;border-radius:12px;margin-top:18px;padding:13px 15px 10px}.save{color:white;background:#795bd2;border-radius:9px;padding:8px 17px}.save:hover{background:#6746c4}.paper:focus-within{border-color:#bdadef}article a:last-child{border:0}article a:hover,button:hover{color:#795bd2}article svg{color:#9287b4}.note{padding:14px 0;border-bottom:1px solid #f1f0f6;line-height:1.7;overflow-wrap:anywhere}.note small{display:block;margin-top:5px}.note:last-child{border:none;padding-bottom:0}dialog{border:none;border-radius:16px;width:min(420px,90%);padding:24px;color:inherit}dialog::backdrop{background:#29244355}dialog input{padding:12px;width:100%;border:1px solid #ddd9ed;border-radius:9px;margin:16px 0}footer{text-align:center;color:#9995ac;margin:22px;font-size:12px}\n@container(max-width:900px){nav a{flex-direction:column;padding:12px 2px;font-size:12px}nav a>svg{display:none}}@container(max-width:680px){.grid{grid-template-columns:1fr}.hero{padding:30px 22px;height:185px}h1{font-size:27px}.intro p{font-size:12px}header button{width:auto}kbd,header button span{display:none}nav{gap:5px}nav a{font-size:11px;gap:6px}section{padding:19px}}\n\n\n:host{background:radial-gradient(ellipse at 65% 0%,#102447,transparent 65%),#060b15;color:#def3ff}main{padding-top:20px}header{margin-bottom:17px}strong{letter-spacing:2px}.logo{filter:hue-rotate(-63deg) brightness(1.4)}small,time,.muted,footer{color:#829fba}header button,kbd,dialog,.paper{background:#091426;color:#b1cada;border-color:#203954}kbd{background:#142943}.hero,section,nav a{border-radius:8px;border:1px solid #203953;background:linear-gradient(120deg,#101f34eb,#0a1425);box-shadow:inset 0 1px #ffffff05}.hero{background:#040c1b;border-color:#275172;height:238px;padding:39px 44px}canvas{position:absolute;inset:0;width:100%;height:100%}.intro{color:#effaff}.date,.add,.accent,h2 svg,article svg,button:hover,article a:hover{color:#5feaff}.date{font-family:Consolas,monospace}.intro p{color:#a3bed5}h1{font-size:38px;text-shadow:0 0 22px #68dbff50}.intro:after{content:\"SYS. 01   /   ORBITAL ARCHIVE\";display:block;font:11px Consolas;letter-spacing:3px;color:#53c8e4;margin-top:25px}.hero:after{content:\"✧   KEPLER   /   07\";position:absolute;bottom:16px;right:23px;color:#acdaf6;font:11px Consolas;letter-spacing:2px}\nnav a:hover,section:hover,.paper:focus-within{border-color:#4086a6;box-shadow:0 0 18px #1ba6fc12}nav i{background:#112f45!important;color:#66edff!important;border-radius:6px}nav a:nth-child(odd) i{color:#b4a0ff!important;background:#252544!important}nav a>svg{color:#597c9d}section{position:relative}section:before{content:\"\";position:absolute;top:-1px;left:22px;width:42px;height:2px;background:#55eaff;box-shadow:0 0 10px #39eaff}section:nth-child(even):before{background:#aa87ff;box-shadow:0 0 10px #8865ff}.pill{background:#103247;color:#69eaff}.save{background:#60e5ff;color:#061629;font-weight:bold;border-radius:5px}.save:hover{background:#a5f3ff;color:#071325}input[type=checkbox]{border-color:#48708e;border-radius:3px}input:checked{background:#298999;border-color:#58f5fa}input:checked+span,textarea::placeholder{color:#7791ab}label,article a,.note{border-color:#1b3047}dialog input{background:#102239;border-color:#34618b}dialog::backdrop{background:#010711bb}\n@container(max-width:680px){.hero{padding:30px 18px;height:200px}h1{font-size:26px}.hero:after{display:none}.intro:after{font-size:9px}.intro{text-shadow:0 1px 5px black}.intro p{color:white}}\n\n\n:host{background:#16171c;color:#e7e4dc}main{padding-top:28px}header{margin-bottom:20px}.logo{filter:grayscale(1) brightness(1.5)}strong{font-weight:500;letter-spacing:3px}small,time,.muted,footer,textarea::placeholder,input:checked+span{color:#a09d94}header button,kbd,dialog,.paper,dialog input{background:transparent;color:#c4c0b6;border-color:#504e47;border-radius:0}dialog{background:#16171c}header button{border-width:0 0 1px}kbd{border:1px solid #504e47}section,nav a,.hero,section:hover,nav a:hover{border:0;background:none;box-shadow:none;border-radius:0;transform:none}.hero{border-block:1px solid #726c60;height:226px;padding:42px 12px}.hero:after,.intro:after,section:before{display:none}.intro,h1{color:#ebe7dd;text-shadow:none}h1{font-weight:400;font-size:36px;letter-spacing:3px}.intro p{color:#aba79c}.date,.add,.accent,h2 svg,article svg,button:hover,article a:hover,nav a:hover{color:var(--ink)}nav{gap:0;margin:0;border-bottom:1px solid #726c60;padding:18px 0}nav a{padding:3px 24px;font-weight:400;letter-spacing:1px}nav a:first-child{padding-left:12px}nav a+a{border-left:1px solid #484740}nav a i,nav a:nth-child(odd) i{background:none!important;color:#d9d5ca!important;width:23px;height:24px}nav a>svg{color:#8e897f}svg{stroke-width:1.35}.grid{gap:0;grid-template-columns:1fr 1fr;border-bottom:1px solid #726c60}section{padding:26px 32px 24px 12px}section:nth-child(even){border-left:1px solid #504e47;padding:26px 12px 24px 32px}section:nth-child(n+3){border-top:1px solid #726c60}section:nth-child(3):after{content:\"\";position:absolute;right:-5px;top:-5px;width:9px;height:9px;background:linear-gradient(var(--ink),var(--ink)) center/100% 1px no-repeat,linear-gradient(var(--ink),var(--ink)) center/1px 100% no-repeat;z-index:1}h2{font-weight:500;font-size:17px;letter-spacing:2px}.pill{background:none;color:#b3ada0;padding:0}.paper{border:0;padding:0;margin-top:16px}textarea{height:132px;line-height:33px;background:repeating-linear-gradient(transparent 0 32px,#373631 32px 33px);padding:0}.paper .row{margin-top:10px}.save{border:1px solid var(--ink);color:var(--ink);background:none;border-radius:0;font-weight:400}.save:hover{background:var(--ink);color:#16171c}label,article a,.note{border-color:#373631}input[type=checkbox]{border:1px solid #847e71;border-radius:0}input:checked{background:none;border-color:var(--ink)}input:checked:before{color:var(--ink)}article svg{color:#a6a093}footer{letter-spacing:1px}\n@container(max-width:900px){nav a,nav a:first-child{padding:3px 0}}@container(max-width:680px){.grid{grid-template-columns:1fr}section,section:nth-child(even){border-left:none;border-bottom:1px solid #504e47;border-top:none;padding:22px 4px}section:nth-child(3):after{display:none}.hero{padding:30px 3px;height:180px}h1{font-size:24px}.intro{text-shadow:none}.intro p{max-width:160px;line-height:1.8}.date{font-size:12px}}\n\n\n:host{--ink:#86aaff;color-scheme:dark}:host([data-tone=\"violet\"]){--ink:#b89aff}\n:host,dialog{background:#16171c;color:#e1e3eb}.intro,h1{color:#edf0fa}.intro p,small,time,.muted,footer,textarea::placeholder,input:checked+span,header button{color:#989eaf}\n.hero,nav,.grid,section:nth-child(even),section:nth-child(n+3),header button,nav a+a,kbd{border-color:#464957}label,article a,.note,section{border-color:#323541}textarea{background:repeating-linear-gradient(transparent 0 32px,#323541 32px 33px)}\nnav a i,nav a:nth-child(odd) i{color:var(--ink)!important}.logo{filter:none}.logo path{fill:var(--ink)}.logo path:nth-child(2){fill:#fff;opacity:.55}.logo path:nth-child(3){fill:#000;opacity:.42}.logo path:nth-child(4){fill:#000;opacity:.22}\n.tools,.tones,.tones button{display:flex;align-items:center}.tools{gap:24px}.tones{gap:14px}.tones button{padding:8px 1px;gap:6px;border:none;border-bottom:1px solid transparent;width:auto;font-size:13px}.tones button:before{content:'';width:8px;height:8px;border-radius:50%;background:#86aaff}.tones button+button:before{background:#b89aff}.tones button[aria-pressed=true]{color:var(--ink);border-color:currentColor}\n@container(max-width:680px){.tools{gap:10px}.tones{gap:10px}header small{display:none}header button{padding:6px}.tools>button{border:none}header strong{font-size:15px}}\n\n@container(max-width:900px){nav a,nav a:first-child,nav a:hover{padding:3px 0;min-width:0}nav{grid-template-columns:repeat(5,minmax(0,1fr))}}:host{--ink:#88abff;--purple:#bc99ff}.logo path:first-child,.logo path:nth-child(3){fill:var(--purple)}section:nth-child(even) h2 svg,.save,.more{color:var(--purple)}.save{border-color:var(--purple)}.save:hover{background:var(--purple);color:#16171c}header strong{background:linear-gradient(100deg,var(--ink),var(--purple));background-clip:text;color:transparent}section:nth-child(even) textarea:focus-visible{outline-color:var(--purple)}\n:is(#docs,#shortcuts){display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;margin-top:32px;touch-action:pan-y}\n:is(#docs,#shortcuts) a{flex-direction:column;align-items:center;justify-content:start;gap:10px;border:0;font-size:13px;min-width:0;text-align:center;padding:4px 0}\n:is(#docs,#shortcuts) i{width:48px;height:48px;border-radius:10px;background:none;border:1px solid #415071;color:var(--ink)}\n:is(#docs,#shortcuts) a:nth-child(even) i{border-color:#584b72;color:var(--purple)}\n:is(#docs,#shortcuts) i svg{width:24px;height:24px;color:inherit}\n:is(#docs,#shortcuts) a:hover i{border-color:currentColor;transform:translateY(-2px)}\n:is(#docs,#shortcuts) span{width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n:is(#docs,#shortcuts) .new{grid-column:5;color:#a8a6bc}:is(#docs,#shortcuts) .new i{border:1px dashed #625979;color:var(--purple)}\n.paging{display:flex;align-items:center;gap:6px;font:13px Consolas;color:#aaaec5}.paging button{padding:0 6px;font-size:19px}.paging button:disabled{opacity:.28;cursor:default}\n#picker input{background:#16171c;border-color:#424559}#picker button{padding:8px}#picker .row{margin:12px 0}#reader pre{max-height:44vh;overflow:auto;white-space:pre-wrap;overflow-wrap:anywhere}dialog{border:1px solid #464957}\n@container(max-width:500px){:is(#docs,#shortcuts) i{width:39px;height:39px}:is(#docs,#shortcuts) a{font-size:11px}}\n\n\n.hero{height:264px;padding-top:58px}.intro{pointer-events:none}#land{cursor:grab;touch-action:pan-y}#land:active{cursor:grabbing}#motion{position:absolute;right:10px;bottom:14px;font:12px \"Microsoft Yahei\";color:#a9b3d3;letter-spacing:1px;padding:5px}\n.strip{position:relative;padding:34px 0 12px;border-bottom:1px solid #464957}\n:is(#docs,#shortcuts){margin:0;grid-template-columns:repeat(9,minmax(0,1fr));gap:12px}\n:is(#docs,#shortcuts) .new{grid-column:-2}:is(#docs,#shortcuts) i{width:60px;height:60px;border-radius:14px}:is(#docs,#shortcuts) i svg{width:29px;height:29px}:is(#docs,#shortcuts) a{font-size:14px;gap:12px}:is(#docs,#shortcuts) i{transition:.18s}:is(#docs,#shortcuts) a:hover i{transform:translateY(-4px)}\n.paging{justify-content:center;margin-top:8px;gap:12px}.paging button{font-size:22px;padding:1px 12px}\n.paper{display:flex;align-items:center;gap:8px;border-bottom:1px solid #484b61;margin:12px 0 4px}.paper textarea{height:48px;line-height:24px;padding:12px 0;background:none}.paper .row{margin:0}.save{white-space:nowrap;padding:5px 11px}.note{padding:13px 0}.note small{font-size:12px}#notes{max-height:208px;overflow:auto}.grid section{padding-top:23px}\n@container(max-width:860px){:is(#docs,#shortcuts){grid-template-columns:repeat(5,minmax(0,1fr))}.hero{height:225px;padding-top:34px}h1{font-size:27px}.intro p{max-width:245px}}\n@container(max-width:580px){:is(#docs,#shortcuts){grid-template-columns:repeat(4,minmax(0,1fr));gap:14px 4px}:is(#docs,#shortcuts) i{width:46px;height:46px}:is(#docs,#shortcuts) a{font-size:12px}.hero{height:310px;padding-top:14px}.intro p{max-width:100%}h1{margin:6px 0;font-size:23px}#motion{font-size:10px;bottom:3px;right:0}.strip{padding-top:20px}}\n\n\n[hidden]{display:none!important}header{position:relative}.switcher{position:absolute;left:50%;transform:translateX(-50%);display:flex;gap:24px;white-space:nowrap}.switcher button{border:none;border-bottom:2px solid transparent;background:none;width:auto;border-radius:0;padding:9px 4px;color:#989eb6}.switcher button.on{color:#b7bfff;border-color:#aa9aff}.switcher button:hover{color:white}\n#widgets{border-block:1px solid #464957}.whead{display:flex;align-items:center;justify-content:space-between;padding:30px 10px}.whead h1{margin:0;font-size:26px}.whead small{letter-spacing:2px;color:#a69bdc}.board{display:grid;grid-template-columns:1fr 1fr}.unit{border-top:1px solid #444855;padding:24px 32px;min-width:0}.unit:nth-child(odd){border-right:1px solid #444855}.unit:nth-child(even) h2 svg{color:var(--purple)}.unit h2{font-size:17px;display:flex;align-items:center;gap:10px}.dial{width:188px;height:188px;border-radius:50%;margin:20px auto;display:grid;place-content:center;text-align:center;background:radial-gradient(circle closest-side,#16171c 92%,transparent 93%),conic-gradient(#91baff,#bb9cff var(--angle,360deg),#373947 0)}#remaining{font:36px Consolas;letter-spacing:2px}.dial small{margin-top:6px}.controls{display:flex;justify-content:center;gap:20px}.controls button{border:1px solid #515574;padding:7px 18px;color:#b3c6ff}.controls button:hover{border-color:#ad9fff}#days{display:grid;grid-template-columns:repeat(7,1fr);text-align:center;gap:5px;margin-top:20px;font:14px Consolas}#days span{padding:8px 0}#days .today{color:#cbbaff;outline:1px solid #ae96ff;border-radius:6px}#days small{padding:7px}#scratch{width:100%;height:132px;line-height:33px;padding:0;margin:14px 0 0;background:repeating-linear-gradient(transparent 0 32px,#383947 32px 33px)}.track{height:3px;background:#353847;margin:20px 0}.track div{background:linear-gradient(90deg,#86adff,#bc99ff);height:100%}#brief{display:grid;gap:12px;max-height:132px;overflow:auto}#brief button{text-align:left;overflow-wrap:anywhere}.jump{color:#b0adfa;font-size:13px}.unit .row{gap:7px}.unit button:hover{color:#bda6ff}\n@container(max-width:820px){header{flex-wrap:wrap}.switcher{position:static;transform:none;order:3;width:100%;justify-content:center}.board{grid-template-columns:1fr}.unit:nth-child(odd){border-right:0}.unit{padding:20px 6px}.whead{padding:20px 4px}.whead h1{font-size:20px}.whead small{font-size:11px}}\n\n#deck{overflow:hidden;touch-action:pan-y;overscroll-behavior-x:contain}#rail{display:flex;align-items:flex-start;transition:transform .36s cubic-bezier(.2,.7,.2,1)}#rail>div{flex:none;width:100%;min-width:0}#widgets{min-height:630px;border:0;--unit:clamp(125px,13vw,156px);--gap:clamp(16px,2.6vw,34px)}.sky{height:275px;position:relative;display:grid;align-content:center;text-align:center;gap:9px;border-top:1px solid #474956;background:radial-gradient(ellipse at center,#20223b,transparent 68%)}#stars{position:absolute;width:100%;height:100%;pointer-events:none}#bigTime{font:64px/1 Consolas,monospace;letter-spacing:5px;z-index:1}#widgetDate{letter-spacing:3px;color:#bdc3df;z-index:1}\n.modules{display:grid;grid-template-columns:calc(2 * var(--unit) + var(--gap)) var(--unit) 1fr;gap:var(--gap);align-items:start}.module{text-align:center;font-size:15px}.todoBox,.focusBox{height:var(--unit);border-radius:18px;overflow:hidden;margin-bottom:10px;background:#212330;border:1px solid #3b3e51}.todoBox{display:flex;text-align:left}.num{width:30%;flex:none;display:grid;justify-items:start;align-content:center;gap:6px;padding-left:6%;background:#2c3042}.num strong{font:32px Consolas}.num button,.dial button{display:grid;place-items:center;background:#6884ed;color:white;width:34px;height:34px;border-radius:50%;font-size:21px;padding:0}#brief{display:flex;flex-direction:column;gap:10px;max-height:none;flex:1;padding:15px 10px;font-size:13px}#brief button{padding:0;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:none}\n.focusBox{position:relative;display:grid;place-items:center;background:radial-gradient(ellipse at 10% 90%,#3b548a,transparent 65%),linear-gradient(135deg,#252c49,#453962)}.dial{width:76%;height:auto;aspect-ratio:1;margin:0;background:radial-gradient(circle closest-side,#303652 93%,transparent 95%),conic-gradient(#abcbff,#c3acff var(--angle,360deg),#505573 0);gap:7px;justify-items:center}#remaining{font:bold clamp(21px,2.25vw,29px) Consolas;letter-spacing:0}#begin{background:#ffffff20;border:1px solid #c3c9ef;font-size:14px;width:28px;height:28px}#mode,#resetTime{position:absolute;bottom:6px;left:3px;font-size:18px}#resetTime{left:auto;right:3px}\n#shortcuts{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:10px 8px;align-content:start}#shortcuts button{display:grid;justify-items:center;gap:6px;min-width:0;padding:0}#shortcuts span{font-size:13px;white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:ellipsis}#shortcuts button:hover i{transform:translateY(-3px)}#shortcuts svg{width:48%;height:48%}.dots{display:flex;justify-content:center;gap:10px;margin-top:54px}.dots button{padding:0;width:7px;height:7px;border-radius:9px;background:#555971}.dots button+button{background:#afadff;width:21px}.x{margin-left:auto;font-size:22px}dialog .unit{padding:10px;border:0}#days{gap:1px}#pad,#cal{background:#1d1f2b}\n@container(max-width:1000px){.modules{grid-template-columns:2fr 1fr;max-width:580px;margin:auto}#shortcuts{grid-column:1/-1}.sky{height:205px}#widgets{--unit:150px}}\n@container(max-width:540px){#widgets{--unit:116px;--gap:10px}.sky{height:165px}#bigTime{font-size:48px}.num{padding-left:6px}.num strong{font-size:23px}#brief{padding:12px 4px;font-size:11px}#shortcuts{grid-template-columns:repeat(4,minmax(0,1fr));margin-top:18px;row-gap:18px}#shortcuts i{width:50px;height:50px}.module{font-size:12px}#remaining{font-size:19px}.dots{margin-top:27px}}\n@media(prefers-reduced-motion:reduce){#rail{transition:none}}\n\n#widgets{min-height:0;padding:34px 0 12px;border-bottom:1px solid #464957}\n#widgets #shortcuts{grid-template-columns:repeat(6,minmax(0,1fr));gap:12px 6px}\n#widgets #shortcuts .new{grid-column:auto}\n#widgets #shortcuts a{font-size:13px;gap:8px}\n#widgets #shortcuts i{width:52px;height:52px;border-radius:12px}\n#widgets #shortcuts svg{width:26px;height:26px}\n.todoBox,.focusBox{border:1px solid #424b69;background:transparent;border-radius:14px;height:157px;margin-bottom:13px}\n.focusBox{border-color:#574b74}.num{background:none;border-right:1px solid #41475d;color:#aaaec4;font-size:13px}.num strong{color:var(--ink)}\n.num button,#begin{border:1px solid #615780;color:var(--purple);background:none;border-radius:9px}\n#begin{border-radius:50%}.dial{background:radial-gradient(circle closest-side,#16171c 94%,transparent 96%),conic-gradient(#8ab7ff,#bf9bff var(--angle,360deg),#373947 0)}\n.module{font-size:14px}#brief button{line-height:1.7}#mode,#resetTime{color:#b6b4da}.modules{align-items:start}#widgets .paging{margin-top:15px}\n@container(max-width:1000px){#widgets #shortcuts{grid-column:1/-1}.modules{max-width:690px}}\n@container(max-width:580px){#widgets #shortcuts{grid-template-columns:repeat(4,minmax(0,1fr))}#widgets #shortcuts i{width:46px;height:46px}#widgets .modules{grid-template-columns:minmax(0,2fr) minmax(0,1fr)}.todoBox,.focusBox{height:121px}#widgets{padding-top:20px}.num button{width:26px;height:26px}#brief{min-width:0}.num{font-size:11px}.num strong{letter-spacing:0}#remaining{font-size:16px}#mode,#resetTime{font-size:14px;bottom:0;padding:2px}}\n\n.hero{height:144px;padding:22px 12px}.intro h1{font-size:27px;margin:8px 0 5px}.intro p,.date{font-size:13px}#motion{font-size:11px;bottom:5px;right:2px}.strip,#widgets{padding:23px 0}.grid,#widgets{border-bottom:none}#docs .new{grid-column:auto}#docs{row-gap:17px}#widgets #shortcuts{row-gap:18px}#docs i{width:52px;height:52px;border-radius:12px}#docs a{gap:8px;font-size:13px}#docs i svg{width:26px;height:26px}\n@container(max-width:820px){.hero{height:126px;padding:17px 4px}.intro h1{font-size:22px}.intro p{font-size:12px}#motion{font-size:0}#motion:after{content:'旋转 / 暂停';font-size:10px}}\n@container(max-width:670px){.hero{height:112px;padding:15px 3px}.intro h1{font-size:18px}.intro p{max-width:50%;font-size:11px;line-height:1.4}.date{font-size:10px;letter-spacing:0}#motion{display:none}#docs i{width:44px;height:44px}#docs a{font-size:12px}}\n#brief{min-width:0}#brief button{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#docs a,#shortcuts a{text-decoration:none}.x{color:#ccc}dialog{color:#ddd}#deck{touch-action:pan-y}#rail{user-select:none}textarea{user-select:text}"
const markup="<main><header><div class=\"row\"><svg class=\"logo\" viewBox=\"0 0 30 36\"><path fill=\"#8960e9\" d=\"M2 26 6 10 19 1 28 16 23 34 10 32Z\"/><path fill=\"#b59aff\" d=\"M6 10 19 1 14 18 2 26Z\"/><path fill=\"#5636a7\" d=\"M14 18 28 16 23 34Z\"/><path fill=\"#7250c3\" d=\"M2 26 14 18 10 32Z\"/></svg><strong>starry-home</strong><small> /　个人主页</small></div><div class=\"tools\"><button><b data-i=\"search\"></b><span>搜索主页</span><kbd>Ctrl K</kbd></button></div><div class=\"switcher\"><button id=\"homeTab\" class=\"on\">主页</button><button id=\"widgetTab\">小组件</button></div></header><div class=\"hero\"><canvas id=\"land\" aria-label=\"拖动旋转星球，点击暂停或继续\"></canvas><button id=\"motion\"></button><div class=\"intro\"><div class=\"date\" id=\"date\"></div><h1>今天，写点什么？</h1><p>把零散的想法，慢慢整理成知识。</p></div></div><div id=\"deck\"><div id=\"rail\"><div id=\"homePage\">\n\n\n<div class=\"strip\"><article id=\"docs\"></article></div><div class=\"grid\">\n<section><div class=\"row\"><h2><b data-i=\"check\"></b>今日待办</h2><span id=\"count\" class=\"pill\"></span></div><div class=\"list\" id=\"tasks\"></div><button class=\"add\">＋　添加待办</button></section>\n<section><div class=\"row\"><h2><b data-i=\"pen\"></b>随记</h2><small>Ctrl + Enter 保存</small></div><div class=\"paper\"><textarea id=\"memo\" placeholder=\"记下灵感、问题，或一个待验证的想法…\"></textarea><div class=\"row\"><button class=\"save\">保存</button></div></div><div id=\"notes\"></div></section>\n\n\n</div></div>\n\n<div id=\"widgets\">\n\n<div class=\"modules\">\n<div class=\"module\"><div class=\"todoBox\"><div class=\"num\"><strong id=\"leftNum\"></strong>待办<button aria-label=\"添加待办\">＋</button></div><div id=\"brief\"></div></div>待办事项</div>\n<div class=\"module\"><div class=\"focusBox\"><div class=\"dial\"><div id=\"remaining\">25:00</div><button id=\"begin\" aria-label=\"开始或暂停\"></button></div><button id=\"mode\" title=\"切换专注和休息\">◷</button><button id=\"resetTime\" title=\"重置\">↺</button></div><span id=\"phase\">番茄钟</span></div>\n<article id=\"shortcuts\"></article>\n</div>\n\n</div></div></div>\n<dialog id=\"cal\"><button class=\"x\">×</button><div class=\"unit\"><div class=\"row\"><h2><b data-i=\"file\"></b><span id=\"monthName\"></span></h2><div class=\"row\"><button id=\"earlier\" aria-label=\"上月\">‹</button><button id=\"nowMonth\">今天</button><button id=\"later\" aria-label=\"下月\">›</button></div></div><div id=\"days\"></div></div></dialog>\n<dialog id=\"pad\"><button class=\"x\">×</button><div class=\"unit\"><div class=\"row\"><h2><b data-i=\"pen\"></b>便签</h2><button class=\"jump\" id=\"toMemo\">存入主页随记 ↗</button></div><textarea id=\"scratch\" placeholder=\"临时记点什么…\"></textarea></div></dialog>\n</main>"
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

 view.arrangePins=el=>arrange(el,'pin',(el.cat||p.s).pinOrder||[])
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
 function button(label,k,fn,tool=false){
 const b=document.createElement('button');b.innerHTML=icon(k);b.title=label;b.setAttribute('aria-label',label)
 if(tool)b.className='tool';else{const t=document.createElement('span');t.textContent=label;b.append(t)}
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
 const m=new Modal(view.app);m.setTitle('管理 · '+cat.name)
 new Setting(m.contentEl).addButton(b=>b.setButtonText('删除页面').onClick(()=>{m.close();confirmPage(cat.name)}))
 for(const [key,rows] of [['docs',cat.docs],['links',cat.links]])rows.forEach((v,i)=>new Setting(m.contentEl).setName(v.name||v).addButton(b=>b.setButtonText('移除图标').onClick(()=>{rows.splice(i,1);p.persist();m.close()})))
 new Setting(m.contentEl).addButton(b=>b.setButtonText('添加图标').onClick(()=>{m.close();new AddLink(p,cat,()=>manage(cat)).open()}))
 m.open()
 }
 function build(){
 side.replaceChildren();buttons.length=0;pages.filter(el=>el.cat).forEach(el=>el.remove());pages.splice(0,pages.length,home,widgets);catNodes.clear()
 buttons.push(button('主页','home',()=>go(0)),button('生产力','tools',()=>go(1)))
 for(const cat of p.s.categories)category(cat)
 const all=buttons.map((b,i)=>({b,page:pages[i]}))
 const entries=all.filter(({b})=>!p.s.removedPages?.includes(b.title))
 if(!entries.length){p.s.removedPages=[];entries.push(...all)}
 pages.length=buttons.length=0;rail.replaceChildren();side.replaceChildren()
 const storage=document.createElement('div');storage.hidden=true;root.querySelector('.offstage')?.remove();storage.className='offstage';root.append(storage)
 for(const item of all)if(!entries.includes(item))storage.append(item.page)
 const order=p.s.navOrder||['主页',p.s.categories[0]?.name,'生产力']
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
 function go(i){
 current=Math.max(0,Math.min(i,pages.length-1))
 pages.forEach((el,j)=>{el.inert=j!==current;buttons[j].classList.toggle('active',j===current);buttons[j].setAttribute('aria-pressed',String(j===current))})
 const cat=pages[current].cat
 view.mountPage(pages[current],cat,catNodes.get(cat),manage)
 rail.style.transform='translateX(-'+current*100+'%)';deck.style.height=pages[current].offsetHeight+'px';host.scrollTop=0
 resize.disconnect();resize.observe(pages[current])
 view.current=current;if(buttons[current].offsetTop<side.scrollTop||buttons[current].offsetTop+buttons[current].offsetHeight>side.scrollTop+side.clientHeight)side.scrollTop=buttons[current].offsetTop
 view.heading()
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
 for(const l of cat.links)tile(l.name,'web',()=>{if(/^(https?|obsidian):\/\//i.test(l.url))window.open(l.url,'_blank','noopener')},'item:'+l.url)
 tile('添加','plus',()=>new AddLink(p,cat,()=>manage(cat)).open()).className='new'
 target.cat=cat;view.arrangePins(target)
 }}
 view.goHome=()=>go(Math.max(0,pages.indexOf(home)))
 const undoPins=[]
 function refreshNav(target){
 build();go(Math.max(0,buttons.findIndex(b=>b.title===target)));p.persist()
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
 if((p.s.hiddenTools??=[]).includes(name))return
 p.s.hiddenTools.push(name)
 undoPins.push(()=>{p.s.hiddenTools=p.s.hiddenTools.filter(x=>x!==name)})
 }else{
 const value=key.slice(5)
 const rows=scope.docs.includes(value)?scope.docs:scope.links
 const pos=rows.findIndex(x=>(x.url||x)===value)
 if(pos<0)return
 const entry=rows.splice(pos,1)[0]
 undoPins.push(()=>{if(!rows.some(x=>(x.url||x)===value))rows.splice(pos,0,entry)})
 }
 if(undoPins.length>30)undoPins.shift()
 p.persist()
 new Notice('已移除「'+name+'」。右键可撤销。')
 }
 root.addEventListener('contextmenu',e=>{
 const el=e.target
 if(el.closest('input,textarea,[contenteditable=true],dialog'))return
 const pin=el.closest('[data-pin]'),panel=el.closest('.panel'),nav=el.closest('[data-page]')
 if(!el.closest('.side,.surface,.actions'))return
 const menu=new Menu()
 let n=0
 function action(label,symbol,cb){
 n++;menu.addItem(item=>item.setTitle(label).setIcon(symbol).onClick(run(cb)))
 }
 if(pin){
 const shared=!pin.parentElement.cat&&pin.dataset.pin.startsWith('item:')
 action(shared?'移除图标（主页和生产力）':'移除图标','unlink',()=>removePin(pin))
 }
 if(panel){
 const label=panel.querySelector('.handle span').textContent
 action('移除「'+label+'」组件','square-minus',()=>view.removeBlock(panel))
 }
 if(!el.closest('.side')){
 if(view.hasBlockUndo())action('撤销上次布局操作','undo-2',view.undoBlock)
 if(undoPins.length)action('撤销移除图标','rotate-ccw',()=>{undoPins.pop()?.();p.persist()})
 if(!pin)action('添加小组件','plus',()=>pages[current].querySelector('.actions button').click())
 if(pages[current]===widgets)for(const name of p.s.hiddenTools||[])action('恢复「'+name+'」图标','plus',()=>{p.s.hiddenTools=p.s.hiddenTools.filter(x=>x!==name);p.persist()})
 }
 if(nav)action('删除「'+nav.title+'」页面','trash-2',()=>confirmPage(nav.title))
 if(el.closest('.side')&&p.s.removedPages?.length)action('恢复已删除的页面','archive-restore',view.restorePages)
 if(n){e.preventDefault();e.stopPropagation();menu.showAtMouseEvent(e)}
 },true)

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

function mountBoards(view,root,host){
 const q=view.q,p=view.p,deck=q('#deck'),rail=q('#rail')
 const css=document.createElement('style')
 css.textContent=`
 #rail>div{display:block!important;padding:0!important;min-height:0;border:0}
 .actions{display:flex;align-items:center;gap:16px;padding:13px 2px;color:#a7a9c0;font-size:13px}
 .actions button:first-child{color:#b6bcff;margin-right:auto}
 .surface{position:relative;width:100%;min-height:184px;touch-action:pan-y}
 .surface.editing{background-image:radial-gradient(#606487 1px,transparent 1px);background-size:var(--step) 48px}
 .panel{position:absolute;display:flex;flex-direction:column;min-width:0;border:1px solid rgba(166,175,232,.155);border-radius:10px;background:transparent;overflow:hidden}

 .handle{height:32px;flex:none;display:flex;align-items:center;gap:8px;cursor:grab;touch-action:none;color:#969fbd;padding:0 10px;font-size:12px}
 .handle:before{content:'';width:17px;height:12px;background:radial-gradient(#969fbd 1px,transparent 1.6px) 0 0/6px 6px}
 .handle button{margin-left:auto;padding:0 4px;font-size:18px;color:#949bb5}
 .handle button:hover{color:#e9a7bd}
 .inside{overflow:auto;scrollbar-width:thin;min-height:0;flex:1;padding:0 12px 12px;overscroll-behavior:contain}
 .inside>section,.inside>.unit,.inside>.strip{padding:0!important;border:none!important;margin:0}
 .inside section:after{display:none}.inside section h2{font-size:15px}.inside section>.row,.inside #scratch{margin-top:0}.inside section>.row h2,.inside [id=toMemo]~span,.inside .unit h2:has([data-i=pen]){display:none}.inside section>.row{justify-content:flex-end}.panel[data-widget=pad] h2{display:none}.inside .paper{margin-top:0}.inside #tasks{margin-top:0}.inside .list{max-height:none}.panel[data-widget=timer] #phase,.panel[data-widget=tasks] .todoBox+span{display:none}.handle{color:#bfc7df;font-size:13px}
 .inside :is(#docs,#shortcuts,.category){display:grid!important;grid-template-columns:repeat(auto-fill,minmax(68px,1fr))!important;gap:12px 6px!important;margin:0!important}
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
 const parts={icons:q('.strip'),todo:q('#tasks').closest('section'),notes:q('#notes').closest('section'),tasks:q('#brief').closest('.module'),timer:q('#begin').closest('.module'),files:q('#shortcuts'),pad:q('#pad .unit'),cal:q('#cal .unit')}
 const defs={icons:['快捷图标',6,4],todo:['今日待办',5,6],notes:['随记',6,7],tasks:['待办概览',4,5],timer:['番茄钟',3,5],pad:['便签',4,5],cal:['日历',5,8]}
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
 page.querySelector('.undo').disabled=!undo.length
 if(!layout.length){const text=document.createElement('div');text.className='emptyBoard';text.textContent='点击「添加小组件」布置此页';area.append(text)}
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
 view.undoBlock=()=>page.querySelector('.undo').click()
 view.hasBlockUndo=()=>undo.length>0
 view.removeBlock=panel=>{if(boxes.get(panel.dataset.widget)===panel)save(layout.filter(t=>t.k!==panel.dataset.widget))}
 view.mountPage=(el,cat,article,manage)=>{
 if(drag)cancel()
 if(page===el&&area.isConnected)return
 release();watcher.disconnect();undo=[];page=el;scope=cat||layouts;catIcons=article
 layout=scope[pageKey()]??=defaults()
 page.innerHTML='<div class="actions"><button>＋ 添加小组件</button><button class="undo">撤销</button><button class="reset">恢复默认</button><button class="manage">管理图标</button></div><div class="surface"></div>'
 area=page.querySelector('.surface')
 page.querySelector('.actions button').onclick=pick
 page.querySelector('.manage').onclick=()=>cat?manage(cat):p.settings()
 page.querySelector('.reset').onclick=()=>save(defaults())
 page.querySelector('.undo').onclick=()=>{if(undo.length){scope[pageKey()]=layout=undo.pop();render();p.saveData(p.s)}}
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
function dueDate(text){
 const raw=(text.match(/📅\s*(\d{4}-\d\d-\d\d)/)||text.match(/(?:^|\s|\[)(\d{4}-\d\d-\d\d)(?=\s|$|\])/))?.[1]
 if(!raw)return ''
 const date=new Date(raw+'T12:00:00')
 return stamp(date)===raw?raw:''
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
 q('#monthName').textContent=y+'年'+(m+1)+'月'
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
 detail.querySelector('span').textContent=(chosen?chosen.slice(5).replace('-','/'):'未排期')+(holiday?' · '+(holiday==='班'?'调休上班':holiday+'假期'):'')+' · '+(counts.get(chosen)||0)+' 项'
 const noDate=detail.querySelector('.unscheduled');noDate.textContent=chosen?'未排期 '+(counts.get('')||0):'返回月历';noDate.onclick=()=>select(chosen?'':prefix+'01')
 detail.querySelector('.plan').onclick=()=>view.addTask(chosen)
 for(const t of pending.filter(t=>t.due===chosen)){
 const l=document.createElement('label'),b=document.createElement('input');b.type='checkbox'
 b.onchange=()=>{b.disabled=true;t.check.click()}
 l.append(b,document.createTextNode(t.text.replace(/📅\s*\d{4}-\d\d-\d\d/,'').trim()||t.text));detail.lastChild.append(l)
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
 .panel .inside label,.panel .inside .note,.panel .inside a span,.panel .inside #brief button,.panel .inside textarea{color:var(--fg)}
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
class AddLink extends Modal{
 constructor(p,scope=p.s,manage=null){super(p.app);this.scope=scope;this.p=p;this.manage=manage}
 onOpen(){
 const p=this.p
 this.setTitle('添加快捷图标')
 new Setting(this.contentEl).setName('知识库文件').addButton(b=>b.setButtonText('选择文件').setCta().onClick(()=>{this.close();new Pick(p,this.scope).open()}))
 const name=this.contentEl.createEl('input',{placeholder:'链接名称（可选）'})
 const url=this.contentEl.createEl('input',{placeholder:'https:// 或 obsidian:// 链接'})
 for(const el of [name,url])el.style.cssText='width:100%;margin:6px 0'
 new Setting(this.contentEl).addButton(b=>b.setButtonText('管理图标').onClick(()=>{this.close();if(this.manage)this.manage();else p.settings()})).addButton(b=>b.setButtonText('添加链接').onClick(run(()=>{
 const address=url.value.trim()
 if(!/^(https?|obsidian):\/\//i.test(address))throw Error('请填写网页或 Obsidian 链接')
 const u=new URL(address)
 if(this.scope.links.some(l=>l.url===address))throw Error('此链接已存在')
 this.scope.links.push({name:name.value.trim()||u.hostname,url:address});p.persist();this.close()
 })))
 }
}
class Options extends PluginSettingTab{
 display(){
 const p=this.plugin,s=p.s,c=this.containerEl;c.empty()
 const row=n=>new Setting(c).setName(n)
 row('starry-theme').addButton(b=>b.setButtonText('打开配色面板').onClick(()=>{this.app.setting.close();p.openColors()}))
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
 root.innerHTML='<style>'+skin+' :host{line-height:1.5;letter-spacing:normal}button{box-shadow:none}a{cursor:pointer}.note{cursor:pointer;white-space:pre-wrap;overflow-wrap:anywhere}.note:hover{color:var(--ink)}.note small{white-space:normal}.list span,article span{overflow-wrap:anywhere}.list{max-height:330px;overflow:auto}.more{margin-top:10px;color:var(--ink)}.empty{padding:18px 0;color:#989eaf}button:focus-visible,textarea:focus-visible{outline:1px solid var(--ink)}@container(max-width:480px){header .row strong{font-size:13px;letter-spacing:0}header{gap:4px}.logo{width:20px}.row{gap:5px}.tools{gap:3px}nav a{font-size:10px}}</style>'+markup
 const q=this.q=sel=>root.querySelector(sel)
 root.querySelectorAll('b').forEach(b=>b.outerHTML=icon(b.dataset.i))
 const canvas=q('canvas'),ctx=canvas.getContext('2d')

 const {homePage,widgets,rail,deck,homeTab,widgetTab,motion,days,monthName,earlier,later,nowMonth,begin,phase,remaining,resetTime,mode,scratch,pad,cal,toMemo}=Object.fromEntries(Array.from(root.querySelectorAll('[id]'),el=>[el.id,el]))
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
function status(){motion.textContent='拖动旋转　'+(play?'Ⅱ 暂停':'▷ 继续')}
function toggle(){play=!play;spin=pitch=0;last=performance.now();status()}
motion.onclick=toggle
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
status();draw();this.frame=requestAnimationFrame(tick)

function flip(second){
homePage.inert=second;widgets.inert=!second;rail.style.transform=second?'translateX(-100%)':'translateX(0)';deck.style.height=(second?widgets:homePage).offsetHeight+'px'
for(const tab of [homeTab,widgetTab]){const active=(tab===widgetTab)===second;tab.classList.toggle('on',active);tab.setAttribute('aria-pressed',active)}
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
deck.onpointerdown=e=>{if(e.button||e.target.closest('canvas#land,textarea,input,button,a,label'))return;swipe={x:e.clientX,y:e.clientY,second:homePage.inert};block=false}
deck.onpointermove=e=>{if(!swipe)return;let dx=e.clientX-swipe.x,dy=e.clientY-swipe.y;if(!block&&Math.abs(dy)>Math.abs(dx)&&Math.abs(dy)>7){swipe=null;return}if(Math.abs(dx)<6&&!block)return;block=true;deck.setPointerCapture(e.pointerId);rail.style.transition='none';rail.style.transform='translateX('+Math.min(0,Math.max(-deck.clientWidth*(rail.childElementCount-1),dx-this.current*deck.clientWidth))+'px)';getSelection().removeAllRanges()}
deck.onpointerup=deck.onpointercancel=e=>{if(!swipe)return;let d=e.clientX-swipe.x;rail.style.transition='';if(block)this.step(e.type==='pointerup'&&Math.abs(d)>Math.min(68,deck.clientWidth*.16)?(d<0?1:-1):0);swipe=null}
flip(false)

 this.shortcuts=q('#shortcuts');mountLayout(this,root,host,flip)
 resizeDeck.disconnect();this.resizeDeck=resizeDeck
 this.registerInterval(window.setInterval(()=>{if(deadline)displayTimer()},250))
 homeTab.onclick=()=>flip(false);widgetTab.onclick=()=>flip(true)
 q('.num button').onclick=()=>this.addTask()
 for(const dlg of [pad,cal])dlg.querySelector('.x').onclick=()=>dlg.close()
 this.registerDomEvent(document,'keydown',e=>{
 if(this.busy()||this.app.workspace.activeLeaf!==this.leaf||root.querySelector('dialog[open]')||document.querySelector('.modal-container')||e.composedPath()[0]?.closest?.('input,textarea,[contenteditable=true]')||e.ctrlKey||e.altKey||e.metaKey||e.shiftKey)return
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
 q('.tools>button').onclick=search
 root.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();e.stopPropagation();search()}})
 q('.add').onclick=()=>this.addTask()
 const memo=q('#memo'),save=q('.save')
 memo.value=p.draft||'';memo.oninput=()=>p.draft=memo.value
 save.onclick=run(async()=>{let text=memo.value.trim();if(!text||save.disabled)return
 const d=new Date(),date=stamp(d)
 save.disabled=true;memo.readOnly=true
 try{await append(this.app.vault,safePath(p.s.folder)+'/'+date+'.md',date,'## '+two(d.getHours())+':'+two(d.getMinutes())+'\n'+text+'\n')
 p.draft=memo.value='';p.refresh();new Notice('随记已保存')}finally{save.disabled=false;memo.readOnly=false}})
 memo.onkeydown=e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)&&!e.isComposing){e.preventDefault();save.click()}}
 this.registerInterval(window.setInterval(()=>{this.date();this.heading();calendar()},60000))
 await this.refresh()
 }
 date(){this.q('#date').textContent=new Date().toLocaleDateString('zh-CN',{year:'numeric',month:'long',day:'numeric',weekday:'long'})}
 addTask(day=stamp()){
 const m=new Modal(this.app),p=this.p
 m.setTitle('添加待办')
 const input=m.contentEl.createEl('input',{type:'text',placeholder:'输入任务，按回车添加'});input.style.width='100%'
 const due=m.contentEl.createEl('input',{type:'date'});due.value=day;due.style.margin='10px 0';due.setAttribute('aria-label','待办日期')
 m.contentEl.createEl('small',{text:'　清空日期即为未排期'})
 new Setting(m.contentEl).addButton(b=>{b.setButtonText('添加').setCta().onClick(run(async()=>{
 if(!input.value.trim()||input.disabled)return
 input.disabled=true
 try{await append(this.app.vault,p.s.task,'待办事项','- [ ] '+input.value.trim()+(due.value&&!dueDate(input.value)?' 📅 '+due.value:''));m.close();p.refresh()}finally{input.disabled=false}
 }));input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)b.buttonEl.click()}})
 m.open();input.focus()
 }
 async refresh(){
 const n=++this.seq,q=this.q,s=this.p.s,v=this.app.vault
 if(!q)return
 this.paint();this.date();q('strong').textContent=s.title;this.heading();this.drawCategories()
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
 for(const l of s.links)tile(l.name,'web',()=>{if(/^(https?|obsidian):\/\//i.test(l.url))window.open(l.url,'_blank','noopener')},l.url)
 if(target===shortcuts){if(!s.hiddenTools?.includes('备忘录'))tile('备忘录','pen',()=>this.focusPart('pad',()=>q('#pad').showModal()));if(!s.hiddenTools?.includes('日历'))tile('日历','clock',this.showCalendar)}
 tile('添加','plus',()=>new AddLink(this.p).open()).className='new';this.arrangePins(target)
 }
 const file=v.getAbstractFileByPath(s.task),raw=file instanceof TFile?await v.cachedRead(file):''
 if(n!==this.seq)return
 let fenced=false
 const items=raw.split('\n').map((line,index)=>{
 if(/^\s*(?:```|~~~)/.test(line))fenced=!fenced
 const match=!fenced&&line.match(/^(\s*[-*+] \[)([ xX])\]\s+(.+)/)
 return match?{index,line,done:match[2]!==' ',text:match[3]}:null
 }).filter(Boolean)
 const list=q('#tasks');list.replaceChildren()
 q('#count').textContent=items.filter(t=>t.done).length+' / '+items.length+' 已完成'
 items.sort((a,b)=>a.done-b.done||b.index-a.index)
 const brief=q('#brief');brief.replaceChildren()
 const pending=items.filter(t=>!t.done);q('#leftNum').textContent=pending.length
 if(!pending.length)brief.textContent='暂无待办'
 for(const t of items){
 const row=document.createElement('label'),check=document.createElement('input'),span=document.createElement('span')
 t.check=check;t.due=dueDate(t.text);check.type='checkbox';check.checked=t.done;span.textContent=t.text
 check.onchange=run(async()=>{check.disabled=true
 try{await v.process(file,data=>{const lines=data.split('\n')
 if(lines[t.index]!==t.line)throw Error('任务已变动，请重试')
 lines[t.index]=t.line.replace(/\[[ xX]\]/,check.checked?'[x]':'[ ]');return lines.join('\n')})}finally{this.p.refresh()}})
 if(!t.done){const b=document.createElement('button');b.textContent='○　'+t.text;b.title=t.text;b.onclick=()=>check.click();brief.append(b)}
 if(list.children.length<s.limit){row.append(check,span);list.append(row)}}
 this.calendar(items)
 if(!items.length)this.empty(list,'暂无待办')
 if(file)this.button(list,'打开待办文件 ↗',()=>this.p.openFile(file))
 const notes=[],dir=v.getAbstractFileByPath(s.folder)
 for(const f of (dir?.children||[]).filter(f=>/^\d{4}-\d{2}-\d{2}\.md$/.test(f.name)).sort((a,b)=>b.name.localeCompare(a.name))){
 const data=await v.cachedRead(f)
 if(n!==this.seq)return
 const parts=data.split(/^## (\d\d:\d\d)\s*?\r?\n/m)
 for(let i=parts.length-1;i>=2&&notes.length<s.recent;i-=2)notes.push({f,text:parts[i].trim(),time:parts[i-1]})
 if(notes.length>=s.recent)break}
 const box=q('#notes');box.replaceChildren()
 if(!notes.length)this.empty(box,'保存第一条随记后，会显示在这里。')
 for(const {f,text,time} of notes){
 const a=document.createElement('a');a.className='note';a.style.display='block';a.href='#';a.textContent=text.length>140?text.slice(0,140)+'…':text
 const date=document.createElement('small');date.textContent=f.basename+'  '+time;a.append(date)
 a.onclick=run(e=>{e.preventDefault();return this.p.openFile(f)});box.append(a)}
 }
 empty(parent,msg){let el=document.createElement('div');el.className='empty';el.textContent=msg;parent.append(el)}
 button(parent,msg,fn){let el=document.createElement('button');el.className='more';el.textContent=msg;el.onclick=run(fn);parent.append(el)}
 async onClose(){this.seq++;cancelAnimationFrame(this.frame);this.resizeDeck?.disconnect();this.observer?.disconnect();this.q=null;this.contentEl.empty()}
}
module.exports=class Dashboard extends Plugin{
 async onload(){
 this.s={...defaults,...await this.loadData()}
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
