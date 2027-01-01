// ==UserScript==
// @name         Heizung Handy-Ansicht v2
// @match        http://192.168.1.199/panel/*
// @run-at       document-idle
// @grant        none
// ==/UserScript==
(function(){
if(window.__hz2){window.__hz2.toggle();return;}
var D=document,H=D.documentElement;
var VM=D.querySelector('meta[name=viewport]'),VO=VM?VM.getAttribute('content'):null;
function vp(){if(H.classList.contains('hz2-on')){if(!VM){VM=D.createElement('meta');VM.name='viewport';D.head.appendChild(VM);}VM.setAttribute('content','width=device-width, initial-scale=1, minimum-scale=1');}else if(VM){if(VO===null){VM.remove();VM=null;}else VM.setAttribute('content',VO);}}
var css=`
html.hz2-on,html.hz2-on body{overflow:hidden!important}
html.hz2-on body{position:fixed!important;top:0!important;left:0!important;right:0!important;bottom:0!important;margin:0!important}
#hz2,#hz2-ed{-webkit-text-size-adjust:100%;text-size-adjust:100%;touch-action:manipulation}
#hz2,#hz2-fab,#hz2-ed{display:none}
html.hz2-on #hz2{display:block;position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147483000;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;background:#f4f2ee;color:#1f2328;font:16px/1.35 system-ui,-apple-system,Roboto,"Segoe UI",sans-serif;padding:0 0 40px;box-sizing:border-box;text-align:left}
#hz2 *,#hz2-ed *{box-sizing:border-box}
html:not(.hz2-on) #hz2-fab{display:block;position:fixed;right:12px;bottom:12px;z-index:2147483000;font:600 15px system-ui,Roboto,sans-serif;background:#1f2328;color:#fff;border:0;border-radius:14px;padding:12px 16px;box-shadow:0 4px 16px rgba(0,0,0,.3)}
#hz2-bd{display:none}
html.hz2-on.hz2-dlg #hz2-bd{display:block;position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(20,20,20,.45);z-index:2147483500}
#hz2 header{position:sticky;top:0;display:flex;align-items:center;gap:8px;padding:14px 12px 10px;background:#f4f2ee;z-index:2}
#hz2 h1{font-size:22px;font-weight:700;margin:0;flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#hz2 button,#hz2-ed button{font:inherit;font-size:15px;border:0;background:#fff;color:#1f2328;border-radius:12px;min-width:44px;height:44px;padding:0 14px;box-shadow:0 1px 2px rgba(0,0,0,.08);cursor:pointer}
#hz2 .bk{font-size:28px;line-height:1;padding:0 12px 4px}
#hz2 .chips{display:flex;gap:8px;overflow-x:auto;padding:2px 12px 6px;scrollbar-width:none}
#hz2 .chip{flex:none;background:#fff;border-radius:14px;padding:8px 12px;font-size:12px;color:#5c636a}
#hz2 .chip b{display:block;font-size:17px;color:#1f2328;font-weight:600}
#hz2 h2{font-size:12px;text-transform:uppercase;letter-spacing:.07em;color:#6a6f75;margin:20px 16px 8px;font-weight:700}
#hz2 .plan{display:flex;align-items:center;gap:14px;margin:8px 12px 0;background:#1f2328;color:#fff;border-radius:18px;padding:14px 18px;min-height:62px}
#hz2 .plan b{display:block;font-size:17px}#hz2 .plan small{color:#c9cdd2;font-size:13px}
#hz2 .grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:0 12px}
#hz2 .t{background:#fff;border-radius:18px;padding:12px;display:flex;flex-direction:column;gap:9px;box-shadow:0 1px 3px rgba(0,0,0,.07)}
#hz2 .t .nm{font-size:14px;font-weight:600;line-height:1.25;min-height:35px}
#hz2 .tp{font-size:30px;font-weight:700;letter-spacing:-.02em;line-height:1}
#hz2 .tp small,#hz2 .big small{font-size:15px;font-weight:500;color:#6a6f75;margin-left:2px}
#hz2 .cold{color:#1c6fd1}#hz2 .warm{color:#c2410c}
#hz2 .sw{display:flex;align-items:center;justify-content:space-between;width:100%;height:44px;border-radius:12px;padding:0 10px 0 12px;font-weight:700;box-shadow:none}
#hz2 .sw.on{background:#fff0e3;color:#b33e0b}#hz2 .sw.off{background:#eceef0;color:#4a5056}
#hz2 .trk{width:40px;height:24px;border-radius:12px;display:flex;align-items:center;padding:0 3px;background:#b8bdc3;justify-content:flex-start}
#hz2 .on .trk{background:#d9480f;justify-content:flex-end}
#hz2 .trk i{width:18px;height:18px;border-radius:9px;background:#fff;display:block}
#hz2 .big-sw{height:64px;border-radius:16px;padding:0 14px 0 18px}
#hz2 .big-sw .trk{width:56px;height:32px;border-radius:16px;padding:0 4px}#hz2 .big-sw .trk i{width:24px;height:24px;border-radius:12px}
#hz2 .badge{align-self:flex-start;display:inline-flex;align-items:center;gap:4px;border-radius:8px;padding:3px 8px;font-size:12px;font-weight:700;background:#fff0e3;color:#b33e0b}
#hz2 .hand{background:#fff1d6;color:#8a4b00}
#hz2 .pill{display:inline-block;border-radius:999px;padding:4px 11px;font-size:13px;font-weight:600;background:#eceef0;color:#4a5056;white-space:nowrap}
#hz2 .pill.on{background:#e3f6e8;color:#1e6b30}
#hz2 .list{margin:0 12px;background:#fff;border-radius:18px;overflow:hidden;box-shadow:0 1px 3px rgba(0,0,0,.07)}
#hz2 .row{display:flex;align-items:center;gap:10px;padding:10px 16px;min-height:54px;border-top:1px solid #f0eee9}
#hz2 .row:first-child{border-top:0}
#hz2 .row .nm{flex:1;min-width:0}
#hz2 .sub{display:block;font-size:13px;color:#5c636a}
#hz2 .chev{color:#8a9096;font-size:22px;line-height:1}
#hz2 [data-a],#hz2 [data-i]{cursor:pointer;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}
#hz2 [data-a]:active,#hz2 [data-i]:active{opacity:.65}
#hz2 .card{margin:10px 12px 0;background:#fff;border-radius:22px;padding:18px;display:flex;flex-direction:column;gap:14px;box-shadow:0 1px 3px rgba(0,0,0,.07)}
#hz2 .lbl{font-size:13px;color:#5c636a}
#hz2 .big{font-size:58px;font-weight:700;letter-spacing:-.03em;line-height:1.05}
#hz2 .step{display:flex;align-items:center;justify-content:space-between}
#hz2 .step button{width:56px;height:56px;border-radius:28px;background:#eef0f2;font-size:28px;box-shadow:none;padding:0}
#hz2 .step b{font-size:34px;display:block;text-align:center;line-height:1}
#hz2 .go{height:54px;background:#d9480f!important;color:#fff!important;font-weight:700;font-size:17px!important;box-shadow:none!important}
#hz2 .run{display:flex;align-items:center;gap:12px;background:#fff0e3;border-radius:14px;padding:12px 14px;color:#b33e0b}
#hz2 .note{background:#fff1d6;color:#7a4300;border-radius:14px;padding:12px 14px;font-size:14px}
#hz2 .warn{margin:4px 12px 6px;background:#fff1d6;color:#7a4300;border-radius:14px;padding:10px 12px;display:flex;align-items:center;gap:10px;font-size:14px}
#hz2 .warn span{flex:1}
#hz2 .muted{color:#6a6f75;padding:30px 16px;text-align:center}
#hz2 select{font:inherit;font-size:16px;width:100%;height:52px;border-radius:14px;border:0;background:#fff;padding:0 14px;box-shadow:0 1px 3px rgba(0,0,0,.07);color:#1f2328}
#hz2 .day{padding:12px 16px;border-top:1px solid #f0eee9}#hz2 .day:first-child{border-top:0}
#hz2 .dh{display:flex;align-items:center;gap:10px;margin-bottom:8px}#hz2 .dh b{width:28px}
#hz2 .bar{flex:1;height:14px;border-radius:5px;background:#eceef0;position:relative;overflow:hidden}
#hz2 .bar i{position:absolute;top:0;bottom:0;border-radius:3px}
#hz2 .ph,#hz2-ed .ph{display:flex;flex-wrap:wrap;gap:6px}
#hz2 .ph span,#hz2-ed .ph span{display:inline-flex;align-items:center;gap:6px;border-radius:10px;padding:0 10px;height:36px;font-size:14px;font-weight:600}
#hz2 .add{height:36px!important;font-size:14px!important;background:#f4f2ee!important;box-shadow:none!important;color:#1f2328}
#hz2 .v5,#hz2-ed .v5{background:#fff0e3;color:#b33e0b}#hz2 .v4,#hz2-ed .v4{background:#efeafd;color:#5f3dc4}#hz2 .v3,#hz2-ed .v3{background:#e9ecff;color:#3b4cc0}#hz2 .v2,#hz2-ed .v2{background:#e5f0fb;color:#1864ab}
#hz2 .busy{position:fixed;left:0;right:0;bottom:0;top:0;background:rgba(244,242,238,.82);display:flex;align-items:center;justify-content:center;z-index:5}
#hz2 .busy div{background:#1f2328;color:#fff;border-radius:16px;padding:16px 20px;font-weight:600;display:flex;gap:12px;align-items:center}
#hz2 .spin{width:20px;height:20px;border-radius:50%;border:3px solid rgba(255,255,255,.3);border-top-color:#fff;animation:hz2s .8s linear infinite}
@keyframes hz2s{to{transform:rotate(360deg)}}
#hz2 .toast{position:fixed;left:12px;right:12px;bottom:16px;background:#1f2328;color:#fff;border-radius:14px;padding:14px 16px;z-index:6;font-size:15px}
html.hz2-on #hz2-ed.open{display:flex;position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147483300;background:rgba(20,20,20,.45);align-items:flex-end;font:16px/1.35 system-ui,-apple-system,Roboto,sans-serif;color:#1f2328}
#hz2-ed .sh{background:#fff;width:100%;border-radius:22px 22px 0 0;padding:18px 16px 22px;display:flex;flex-direction:column;gap:14px;max-height:92vh;overflow:auto}
#hz2-ed h3{margin:0;font-size:20px}
#hz2-ed .days{display:grid;grid-template-columns:repeat(7,1fr);gap:6px}
#hz2-ed .days button{padding:0;height:44px;background:#eef0f2;box-shadow:none;font-weight:700;font-size:14px}
#hz2-ed .days button.sel{background:#1f2328;color:#fff}
#hz2-ed label{display:flex;flex-direction:column;gap:6px;font-size:14px;color:#5c636a;flex:1}
#hz2-ed input,#hz2-ed select{font:inherit;font-size:20px;height:52px;border:1px solid #d0d4d9;border-radius:12px;padding:0 12px;color:#1f2328;background:#fff;width:100%}
#hz2-ed .r{display:flex;gap:10px}
#hz2-ed .ok{background:#1f2328;color:#fff;font-weight:700}
#hz2-ed .del{background:#fdecec;color:#a61b1b}
#hz2-ed #hz2-cx{background:#eef0f2}
#hz2-ed .r button{flex:1;height:54px;box-shadow:none}
#hz2-ed .err{color:#a61b1b;font-size:14px}
html.hz2-on .hz2-sheet{position:fixed!important;left:10px!important;right:10px!important;bottom:10px!important;top:auto!important;width:auto!important;height:auto!important;max-height:85vh!important;overflow:auto!important;z-index:2147483601!important;border-radius:22px!important;padding:18px!important;box-sizing:border-box!important;font-size:18px!important;background:#fff!important;box-shadow:0 10px 40px rgba(0,0,0,.35)!important;margin:0!important;border:0!important}
html.hz2-on .hz2-lift{z-index:2147483601!important}
html.hz2-on .login-wrapper.hz2-lift{background:transparent!important;border:0!important;box-shadow:none!important}
html.hz2-on .hz2-sheet .dialog-title{font-size:20px!important;font-weight:700!important;margin-bottom:12px!important}
html.hz2-on .hz2-sheet .operation-button{display:inline-flex!important;align-items:center!important;justify-content:center!important;min-height:54px!important;font-size:18px!important;border-radius:14px!important;box-sizing:border-box!important}
html.hz2-on .hz2-sheet .commandable-ok{background:#1f2328!important;color:#fff!important}
html.hz2-on .hz2-sheet .dialog-commandable-operation{display:flex!important;float:none!important;width:auto!important;position:static!important}
html.hz2-on .hz2-sheet .dialog-commandable-area{width:auto!important}
html.hz2-on .hz2-sheet .dialog-commandable-operation .right{display:flex!important;gap:10px!important;width:100%!important;float:none!important}
html.hz2-on .hz2-sheet .dialog-commandable-operation .operation-button{flex:1 1 0!important;min-width:0!important;margin:14px 0 0!important}
html.hz2-on .hz2-sheet .dialog-commandable-selection .wrapper{display:flex!important;align-items:center!important;gap:10px!important;width:auto!important}
html.hz2-on .hz2-sheet .selection-display{flex:1!important;width:auto!important;float:none!important}
html.hz2-on .hz2-sheet .selection-text{font-size:20px!important;font-weight:600!important}
html.hz2-on .hz2-sheet .selection-operation{float:none!important;width:auto!important}
html.hz2-on .hz2-sheet .selection-button,html.hz2-on .hz2-sheet .text-radiobutton{min-height:50px!important;min-width:50px!important;font-size:17px!important;padding:12px 16px!important;border-radius:12px!important;display:inline-flex!important;align-items:center!important}
html.hz2-on .hz2-sheet .value-button{width:58px!important;height:58px!important;border-radius:50%!important;background:#eef0f2!important;position:relative!important;display:inline-block!important;margin:4px!important}
html.hz2-on .hz2-sheet .value-button:after{position:absolute;top:0;left:0;right:0;bottom:0;display:flex;align-items:center;justify-content:center;font-size:32px;color:#1f2328}
html.hz2-on .hz2-sheet .value-button.minus:after{content:"\\2212"}
html.hz2-on .hz2-sheet .value-button.plus:after{content:"+"}
html.hz2-on .hz2-sheet input{font-size:22px!important;height:52px!important}
html.hz2-on .hz2-sheet .value-display .label{display:none!important}
html.hz2-on .hz2-list{position:fixed!important;left:10px!important;right:10px!important;bottom:10px!important;top:auto!important;width:auto!important;height:auto!important;z-index:2147483602!important;background:#fff!important;border-radius:22px!important;box-shadow:0 10px 40px rgba(0,0,0,.35)!important;padding:8px 0!important;overflow:hidden!important}
html.hz2-on .hz2-list .selection-viewport,html.hz2-on .hz2-list ul{position:static!important;height:auto!important;max-height:70vh!important;overflow:auto!important;top:0!important;width:auto!important;margin:0!important}
html.hz2-on .hz2-list li a{display:block!important;padding:17px 22px!important;font-size:19px!important}
html.hz2-on .hz2-list .scroller{display:none!important}
html.hz2-on .hz2-sheet .input-row,html.hz2-on .hz2-sheet .button-wrapper,html.hz2-on .hz2-sheet .message-wrapper{height:auto!important;position:static!important;float:none!important;width:auto!important}
html.hz2-on .hz2-sheet .input-row{display:flex!important;flex-direction:column!important;gap:6px!important;margin-bottom:12px!important}
html.hz2-on .hz2-sheet .input-row label{font-size:15px!important;color:#5c636a!important;width:auto!important;float:none!important;text-align:left!important;position:static!important;height:auto!important}
html.hz2-on .hz2-sheet .input-row input{width:100%!important;position:static!important;box-sizing:border-box!important;border:1px solid #d0d4d9!important;border-radius:12px!important;padding:0 14px!important;font-size:20px!important;float:none!important}
html.hz2-on .hz2-sheet .button-wrapper{display:flex!important;gap:10px!important;margin-top:6px!important}
html.hz2-on .hz2-sheet .login-button{flex:1 1 0!important;height:54px!important;border:0!important;border-radius:14px!important;font-size:18px!important;background:#e9ecef!important;color:#1f2328!important;margin:0!important;float:none!important}
html.hz2-on .hz2-sheet .login-button.button-ok{background:#1f2328!important;color:#fff!important}
html.hz2-busy .ui-widget-dialog,html.hz2-busy .selection-whole-list,html.hz2-busy .login-wrapper{opacity:0!important;pointer-events:none!important}
#hz2-ed .chk{flex-direction:row;align-items:center;gap:10px;color:#1f2328;font-size:16px}
#hz2-ed .chk input{width:24px;height:24px}
#hz2-ed .sec{font-weight:700;font-size:15px;margin-top:4px;color:#1f2328}
#hz2 .forget{display:block;margin:18px auto 0;background:transparent;box-shadow:none;color:#5c636a;font-size:14px;text-decoration:underline}
html.hz2-on #hz2{background:#eef2f9}
#hz2 header{background:#eef2f9;padding:16px 14px 10px}
#hz2 h1{font-size:28px;letter-spacing:-.01em}
#hz2 h2{font-size:18px;text-transform:none;letter-spacing:0;color:#1b1c1f;margin:22px 16px 10px}
#hz2 .chips{gap:10px;padding:4px 12px 8px}
#hz2 .chip{display:flex;align-items:center;gap:10px;border-radius:18px;padding:10px 14px;font-size:12px}
#hz2 .chip .ce{font-size:22px;line-height:1}
#hz2 .chip b{font-size:17px;color:inherit}
#hz2 .c-b{background:#d8e8ff;color:#0b4fb3}#hz2 .c-y{background:#fff1bd;color:#7a5200}#hz2 .c-g{background:#d5f3e0;color:#11663a}#hz2 .c-o{background:#ffe2cf;color:#9a3c0a}#hz2 .c-p{background:#ebe4ff;color:#4b3596}
#hz2 .plan{background:linear-gradient(135deg,#4f6ef7,#8b5cf6);border-radius:24px;min-height:76px;margin:10px 12px 0;box-shadow:0 8px 18px rgba(79,110,247,.28)}
#hz2 .plan .pi{width:46px;height:46px;border-radius:23px;background:rgba(255,255,255,.22);display:flex;align-items:center;justify-content:center;flex:none}
#hz2 .plan small{color:rgba(255,255,255,.85)}
#hz2 .rgrid,#hz2 .dgrid{display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:0 12px}
#hz2 .rt{border-radius:26px;padding:14px;display:flex;flex-direction:column;gap:10px;color:#1b1c1f;box-shadow:0 2px 8px rgba(30,40,70,.08)}
#hz2 .rt .tap{display:flex;flex-direction:column;gap:4px;flex:1}
#hz2 .rt.cold{background:#d9e9ff}#hz2 .rt.mild{background:#d9f2e4}#hz2 .rt.warm{background:#ffe6d3}
#hz2 .rt.on{background:linear-gradient(150deg,#ffa24c,#ff5b3a);color:#fff;box-shadow:0 8px 18px rgba(255,91,58,.35)}
#hz2 .rt .top{display:flex;align-items:center;justify-content:space-between;margin-bottom:4px}
#hz2 .ic{width:46px;height:46px;border-radius:23px;background:rgba(255,255,255,.8);display:flex;align-items:center;justify-content:center;font-size:24px;line-height:1;flex:none}
#hz2 .rt.on .ic,#hz2 .dt.on .ic{background:rgba(255,255,255,.25)}
#hz2 .rt .more{font-size:24px;opacity:.55;line-height:1}
#hz2 .rt .rn{font-size:15px;font-weight:700;line-height:1.2}
#hz2 .rt .deg{font-size:36px;font-weight:700;letter-spacing:-.02em;line-height:1.05}
#hz2 .rt .deg small{font-size:16px;font-weight:600;opacity:.75;margin-left:2px}
#hz2 .rt .st{font-size:13px;font-weight:600;opacity:.85}
#hz2 .tg{display:flex;align-items:center;justify-content:space-between;width:100%;height:46px;border-radius:23px;padding:0 8px 0 16px;font-weight:800;box-shadow:none;background:rgba(255,255,255,.75);color:#1b1c1f}
#hz2 .rt.on .tg{background:rgba(255,255,255,.22);color:#fff}
#hz2 .rt.on .tg .trk{background:#fff}#hz2 .rt.on .tg .trk i{background:#ff6a3d}
#hz2 .dt{background:#fff;border-radius:22px;padding:14px;min-height:118px;display:flex;flex-direction:column;gap:6px;box-shadow:0 2px 8px rgba(30,40,70,.08)}
#hz2 .dt .ic{background:#eef2f9}
#hz2 .dt.on{background:linear-gradient(150deg,#3ccf91,#1aa39a);color:#fff;box-shadow:0 8px 18px rgba(26,163,154,.3)}
#hz2 .dt .dn{font-size:14px;font-weight:700;line-height:1.2;margin-top:auto}
#hz2 .dt .ds{font-size:13px;font-weight:600;opacity:.8}
#hz2 .hero.on{background:linear-gradient(150deg,#ffa24c,#ff5b3a);color:#fff}
#hz2 .hero.on .lbl,#hz2 .hero.on .big,#hz2 .hero.on .big small{color:#fff}
#hz2 .hero.on .sw.on{background:rgba(255,255,255,.22);color:#fff}
#hz2 .hero.on .on .trk{background:#fff}#hz2 .hero.on .on .trk i{background:#ff6a3d}
#hz2 .rt.t-c,#hz2 .hero.t-c{background:linear-gradient(150deg,#d3e5ffd9,#aecdffd9)}
#hz2 .rt.t-m,#hz2 .hero.t-m{background:linear-gradient(150deg,#d2f3dfd9,#a9e2c3d9)}
#hz2 .rt.t-w,#hz2 .hero.t-w{background:linear-gradient(150deg,#ffe1cbd9,#ffc39cd9)}
#hz2 .rt.heat{box-shadow:inset 0 0 0 3px #ff7a3d,0 6px 14px rgba(255,122,61,.25)}
#hz2 .rt.heat .st{color:#c2410c;opacity:1}
#hz2 .ic{overflow:hidden}
#hz2 .ic img{width:100%;height:100%;border-radius:50%;object-fit:cover;display:block}
#hz2 .ic.big{width:72px;height:72px;border-radius:36px;font-size:38px;background:rgba(255,255,255,.85)}
#hz2 .dt.on{background:linear-gradient(150deg,#e3f8ec,#c6eed8);color:#11663a;box-shadow:0 2px 8px rgba(30,40,70,.08)}
#hz2 .dt.on .ic{background:#fff}
#hz2 .hero.heat{box-shadow:inset 0 0 0 3px #ff7a3d}
#hz2 .hero .big{color:#1b1c1f}
#hz2 .hero .hrow{display:flex;align-items:center;gap:14px}
#hz2 .hero .pics{display:flex;gap:8px;margin-top:-6px}
#hz2 .lnk{height:34px!important;min-width:0!important;padding:0 12px!important;border-radius:17px!important;font-size:13px!important;background:rgba(255,255,255,.7)!important;box-shadow:none!important;font-weight:600}
#hz2 .hero .sw{background:rgba(255,255,255,.75)!important;color:#1b1c1f!important}
#hz2 .hero .sw.on{color:#c2410c!important}
#hz2 .boost{background:linear-gradient(150deg,#fff3e8,#ffdcc2)}
#hz2 .boost .step button{background:#fff}
#hz2 .plink{background:linear-gradient(135deg,#4f6ef7,#8b5cf6);color:#fff}
#hz2 .plink .row{border:0}
#hz2 .plink .chev{color:#fff}
#hz2 .stl{background:#eaf1ff}
#hz2 .stl .row{border-top-color:#d9e5fb}
#hz2 .rsel{background:linear-gradient(135deg,#ece6ff,#dcd2ff);color:#3b2a85;font-weight:700}
#hz2 .wk{background:#f3efff}
#hz2 .wk .day{border-top-color:#e4dcfb}
#hz2 .wk .dh b{display:inline-flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:17px;background:#7c5ce0;color:#fff;font-size:13px}
#hz2 .wk .bar{background:#fff}
#hz2 .wk .add{background:#fff!important}
#hz2 .dh .cp{height:36px;min-width:0;padding:0 12px;font-size:14px;color:#5f3dc4;box-shadow:none;background:#fff!important}
#hz2-ed .qk{display:flex;gap:8px}#hz2-ed .qk .all{flex:1;margin-top:8px}
#hz2 .exl{background:#fff6d6}
#hz2 .exl .row{border-top-color:#f3e6b0}
#hz2-ed .all{width:100%;margin-top:8px;height:42px;background:#efeafd;color:#5f3dc4;font-weight:700;box-shadow:none;font-size:14px}
#hz2-ed .days button.sel{background:#7c5ce0;color:#fff}
#hz2 .rt.t-y,#hz2 .hero.t-y{background:linear-gradient(150deg,#fff4c7d9,#ffe08ad9)}
#hz2 .rt.t-p,#hz2 .hero.t-p{background:linear-gradient(150deg,#ffe3eed9,#ffc4dad9)}
#hz2 .hero .mode{display:flex;align-items:center;justify-content:space-between;gap:10px;background:rgba(255,255,255,.75);border-radius:14px;padding:10px 12px;font-weight:700;font-size:15px;min-height:50px}
#hz2 .hero .mode button{height:38px;min-width:0;padding:0 12px;font-size:14px;font-weight:700}
#hz2 .lt{display:flex;align-items:center;gap:12px;margin:12px 12px 0;padding:14px;border-radius:22px;background:#fff;box-shadow:0 2px 8px rgba(30,40,70,.08)}
#hz2 .lt.on{background:linear-gradient(150deg,#fff6cc,#ffe07a)}
#hz2 .lt .ic{background:#fff3c4}
#hz2 .lt.on .ic{background:rgba(255,255,255,.85)}
#hz2 .lt .dn{font-size:17px;font-weight:800}
#hz2 .lt .ds{font-size:13px;font-weight:600;opacity:.8}
#hz2 .lt .tg{width:auto;min-width:112px;background:rgba(255,255,255,.85)}
#hz2 .hero .corr{background:rgba(255,255,255,.6);font-weight:600}
#hz2 .tcard,#hz2 .tlink{background:linear-gradient(135deg,#14b8a6,#0ea5e9);box-shadow:0 8px 18px rgba(14,165,233,.25)}
#hz2 .plan .pi{font-size:22px}
#hz2 .seg{display:flex;gap:8px;padding:10px 12px 0}
#hz2 .seg button{flex:1;height:42px;border-radius:21px;font-weight:700;background:#fff}
#hz2 .seg button.sel{background:#0ea5e9;color:#fff}
#hz2 .tchart{gap:10px}
#hz2 .tchart svg{display:block;width:100%;height:auto}
#hz2 .tstat{display:flex;flex-wrap:wrap;gap:8px}
#hz2 .tstat span{background:#eef6fd;color:#0b4f7a;border-radius:12px;padding:6px 10px;font-size:13px;font-weight:700}
#hz2 .tcw{position:relative}
#hz2 .tcw svg{display:block;width:100%;height:auto;touch-action:pan-y}
#hz2 .ttip{position:absolute;top:2px;flex-direction:column;align-items:center;background:#1f2328;color:#fff;border-radius:10px;padding:6px 10px;font-size:12px;pointer-events:none;white-space:nowrap;box-shadow:0 4px 12px rgba(0,0,0,.25)}
#hz2 .ttip b{font-size:16px}
#hz2 .seg.in{padding:0}
#hz2 .tchart.ld .tcw,#hz2 .tchart.ld .tstat{opacity:.45}
#hz2 .hero .mode .mt{flex:1}
#hz2 .hero .mode .wr{font-size:14px;font-weight:700;color:#4a5056;white-space:nowrap}
#hz2 .cp{font-size:12px;font-weight:700;padding:3px 8px;border-radius:10px;background:rgba(0,0,0,.06);color:#4a5056;white-space:nowrap}
#hz2 .cp.hd{background:#fff1d6;color:#8a4b00}
#hz2 .hero .big-sw{height:auto;min-height:64px;padding-top:8px;padding-bottom:8px}
#hz2 .tcw{display:flex;align-items:flex-start}
#hz2 .tcw svg.tax{flex:0 0 9.84%;width:9.84%;height:auto}
#hz2 .tsc{flex:1 1 auto;min-width:0;overflow-x:auto;overflow-y:hidden;-webkit-overflow-scrolling:touch;scrollbar-width:none;scroll-behavior:auto}
#hz2 .tsc::-webkit-scrollbar{display:none}
#hz2 .tin{position:relative}
#hz2 .tcw svg.tpl{width:100%;touch-action:pan-x pan-y}
#hz2 .hl{font-weight:700;padding:0 12px}
#hz2 .hl.on{background:linear-gradient(150deg,#fff6cc,#ffd95a)!important}
#hz2 [data-k]{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}
#hz2 [data-k] img{-webkit-user-drag:none;-webkit-touch-callout:none}
#hz2 [data-k].lift{position:relative;z-index:20;pointer-events:none;transition:box-shadow .15s ease;box-shadow:0 16px 36px rgba(20,30,60,.30),0 2px 6px rgba(20,30,60,.12)!important;opacity:1!important;will-change:transform}
#hz2 .rt.heat.lift{box-shadow:inset 0 0 0 3px #ff7a3d,0 16px 36px rgba(20,30,60,.30)!important}
#hz2 .chip.lift{box-shadow:0 6px 14px rgba(20,30,60,.22)!important}
html.hz2-drag #hz2 [data-a]:active,html.hz2-drag #hz2 [data-i]:active{opacity:1}
html.hz2-drag #hz2,html.hz2-drag #hz2 *{cursor:grabbing!important}
#hz2 .rt.t-l,#hz2 .hero.t-l{background:linear-gradient(150deg,#ece6ffd9,#d2c6ffd9)}
#hz2 .rt.t-t,#hz2 .hero.t-t{background:linear-gradient(150deg,#d4f5f1d9,#a8e7dfd9)}
#hz2 .rt.t-g,#hz2 .hero.t-g{background:linear-gradient(150deg,#eef0f4d9,#d7dce4d9)}
#hz2 .sws{display:grid;grid-template-columns:repeat(6,1fr);gap:10px;justify-items:center;margin-top:12px}
#hz2 .sws .std{grid-column:1/-1;justify-self:start}
#hz2 .sws button{width:38px!important;height:38px!important;min-width:0!important;border-radius:19px!important;padding:0!important;border:2px solid rgba(255,255,255,.9)!important;box-shadow:0 1px 4px rgba(20,30,60,.18)!important}
#hz2 .sws button.sel{box-shadow:0 0 0 3px #1b1c1f!important}
#hz2 .sws .std{width:auto!important;padding:0 14px!important;font-size:13px!important;font-weight:600;background:rgba(255,255,255,.8)!important;color:#1b1c1f}
#hz2 .sws .t-m{background:linear-gradient(150deg,#d2f3df,#a9e2c3)!important}#hz2 .sws .t-y{background:linear-gradient(150deg,#fff4c7,#ffe08a)!important}#hz2 .sws .t-p{background:linear-gradient(150deg,#ffe3ee,#ffc4da)!important}#hz2 .sws .t-c{background:linear-gradient(150deg,#d3e5ff,#aecdff)!important}
#hz2 .sws .t-w{background:linear-gradient(150deg,#ffe1cb,#ffc39c)!important}#hz2 .sws .t-l{background:linear-gradient(150deg,#ece6ff,#d2c6ff)!important}#hz2 .sws .t-t{background:linear-gradient(150deg,#d4f5f1,#a8e7df)!important}#hz2 .sws .t-g{background:linear-gradient(150deg,#eef0f4,#d7dce4)!important}
#hz2 .rt.t-n,#hz2 .hero.t-n{background:linear-gradient(150deg,#effad2d9,#d4ef96d9)}
#hz2 .rt.t-s,#hz2 .hero.t-s{background:linear-gradient(150deg,#d9f3ffd9,#a8dcfbd9)}
#hz2 .rt.t-o,#hz2 .hero.t-o{background:linear-gradient(150deg,#ffe0d9d9,#ffb4a5d9)}
#hz2 .rt.t-b,#hz2 .hero.t-b{background:linear-gradient(150deg,#f6eee2d9,#e6d4bad9)}
#hz2 .sws .t-n{background:linear-gradient(150deg,#effad2,#d4ef96)!important}#hz2 .sws .t-s{background:linear-gradient(150deg,#d9f3ff,#a8dcfb)!important}#hz2 .sws .t-o{background:linear-gradient(150deg,#ffe0d9,#ffb4a5)!important}#hz2 .sws .t-b{background:linear-gradient(150deg,#f6eee2,#e6d4ba)!important}
#hz2.editing [data-k]{touch-action:none;animation:hzwig .34s ease-in-out infinite alternate}
#hz2.editing [data-k]:nth-child(2n){animation-delay:-.17s}
@keyframes hzwig{from{rotate:-.6deg}to{rotate:.6deg}}
#hz2.editing [data-k].lift{animation:none}
#hz2.editing .tg{opacity:.4;pointer-events:none}
#hz2.editing .rt .more{font-size:0;opacity:.55}#hz2.editing .rt .more::after{content:'⠿';font-size:22px}
#hz2.editing [data-a]:active,#hz2.editing [data-i]:active{opacity:1}
#hz2 .ehint{margin:0 16px 6px;padding:10px 14px;border-radius:14px;background:#1b1c1f;color:#fff;font-size:13px;font-weight:600}
#hz2 header .done{background:#1b1c1f!important;color:#fff!important}
@media (prefers-reduced-motion:reduce){#hz2.editing [data-k]{animation:none}}
#hz2 .ver{text-align:center;font-size:11px;color:#8a9099;margin:10px 0 28px}
#hz2 .ohint{text-align:center;margin:16px 16px 0;font-size:12px;color:#6b7280}
#hz2 .ohint button{background:none;border:0;box-shadow:none;padding:6px 8px;font-size:13px;color:#4f6ef7;font-weight:600}
#hz2-ptr{display:none}
html.hz2-on #hz2-ptr{display:flex;position:fixed;left:50%;top:0;z-index:2147483001;transform:translate(-50%,-60px);align-items:center;gap:8px;background:#fff;color:#1f2328;border-radius:20px;padding:8px 14px;font:600 14px system-ui,-apple-system,Roboto,sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.15);pointer-events:none;opacity:0;white-space:nowrap}
#hz2-ptr.anim{transition:transform .2s,opacity .2s}
#hz2-ptr i{display:inline-block;font-style:normal;transition:transform .15s}
#hz2-ptr.go i{transform:rotate(180deg)}
#hz2-ed button:disabled{opacity:.35}
#hz2-ed .hint{font-size:13px;color:#5c636a}
#hz2 .toast{left:50%;right:auto;transform:translateX(-50%);width:max-content;max-width:calc(100% - 32px);padding:9px 16px;border-radius:20px;font-size:13px;text-align:center;box-shadow:0 6px 18px rgba(0,0,0,.25)}
#hz2 .toast.err{background:#a61b1b}
#hz2 .kh{width:100%;height:40px;min-width:0;padding:0 8px;border-radius:20px;font-size:13px;font-weight:700;background:rgba(255,255,255,.75);box-shadow:none}
#hz2 .kh.run{background:#d9480f!important;color:#fff!important}
#hz2.editing .kh{opacity:.4;pointer-events:none}
#hz2-ed .qm{display:flex;align-items:center;justify-content:space-between;text-align:center}
#hz2-ed .qm button{width:60px;height:60px;border-radius:30px;font-size:28px;background:#eef0f2;box-shadow:none;padding:0}
#hz2-ed .qm b{display:block;font-size:40px;line-height:1}
#hz2 .seg.th{margin-top:18px}#hz2 .seg.th button{height:40px;min-width:0;padding:0 4px;font-size:13px}
#hz2 .orig{text-align:center;margin:14px 12px 24px}
#hz2 .ver{margin-bottom:0}
#hz2 .lhead{display:flex;align-items:center;gap:6px;margin:18px 12px 8px}#hz2 .lhead h2{flex:1;margin:0 4px}
#hz2 .lhead button{height:34px;min-width:34px;padding:0 12px;border-radius:17px;font-size:13px;font-weight:700}
#hz2 .lgrid{margin-bottom:12px}
#hz2 .lt2{position:relative;background:#fff}#hz2 .lt2.on{background:linear-gradient(150deg,color-mix(in srgb,var(--c) 38%,#fff),color-mix(in srgb,var(--c) 14%,#fff));color:#1b1c1f;box-shadow:0 8px 18px color-mix(in srgb,var(--c) 35%,transparent)}
#hz2 .lt2 .pw{position:absolute;top:12px;right:12px;width:44px;height:44px;border-radius:22px;padding:0;font-size:20px;background:#eef0f2;box-shadow:none}#hz2 .lt2.on .pw{background:#f08c00;color:#fff}
#hz2 .lp{gap:22px;padding:20px 16px}
#hz2 .slh{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:10px}#hz2 .slh span{font-size:22px;font-weight:700}
#hz2 .sl input{-webkit-appearance:none;appearance:none;display:block;width:100%;height:64px;margin:0;border-radius:22px;touch-action:pan-y;background:linear-gradient(90deg,#ff9f1c,#ffd54d) 0/var(--p) 100% no-repeat,#e9ecf2}
#hz2 .sl.w input{background:linear-gradient(90deg,#bfe0ff,#fff4e0,#ffb055)}
#hz2 .sl input::-webkit-slider-thumb{-webkit-appearance:none;width:22px;height:64px;border-radius:11px;background:#fff;border:1px solid #c9ced6;box-shadow:0 2px 8px rgba(0,0,0,.3)}
#hz2 .lsw{display:grid;grid-template-columns:repeat(5,1fr);gap:14px;justify-items:center}#hz2 .lsw button{width:48px;height:48px;min-width:0;padding:0;border-radius:24px;border:2px solid rgba(255,255,255,.9)}#hz2 .lsw button.sel{box-shadow:0 0 0 3px #1b1c1f}
#hz2 .lpw{height:56px;border-radius:20px;font-weight:700;font-size:17px;background:#eef0f2;box-shadow:none}#hz2 .lpw.on{background:#f08c00;color:#fff}
#hz2 .nmr{display:flex;gap:8px}#hz2 .nmr input{flex:1;min-width:0;font:inherit;height:48px;border-radius:14px;border:1px solid #d0d4d9;padding:0 12px;background:#fff;color:#1b1c1f}#hz2 .nmr button{height:48px;font-weight:700}
#hz2 .dgrid.small{grid-template-columns:repeat(3,1fr);gap:8px}#hz2 .dgrid.small .dt{min-height:0;padding:10px;gap:3px;border-radius:18px}#hz2 .dgrid.small .ic{width:32px;height:32px;border-radius:16px;font-size:17px}#hz2 .dgrid.small .dn{font-size:12px;margin-top:4px}#hz2 .dgrid.small .ds{font-size:11px}
#hz2 .swipe{text-align:center;margin:2px 12px 8px}#hz2 .swipe b{display:block;font-size:20px}#hz2 .swipe small{font-size:11px;color:#8a9099}
#hz2 .dots{display:flex;justify-content:center;gap:6px;margin:6px 0 4px}#hz2 .dots i{width:7px;height:7px;border-radius:4px;background:#c5cbd6}#hz2 .dots i.sel{width:20px;background:#7c5ce0}
/* Optik v33: Vorgabe aus dem Agenten-Büro */
html{--glow:1;--glas:.5;--b1:#bdbcc2;--b2:#cdccd2;--b3:#b8b7bd;--tag:#fff}
html.hz2-on #hz2{color:#111216;font-family:Inter,-apple-system,system-ui,Roboto,sans-serif;background:radial-gradient(720px 480px at 50% -10%,color-mix(in srgb,var(--ag,transparent) calc(42% * var(--glow)),transparent),transparent 72%),radial-gradient(700px 520px at 100% 100%,color-mix(in srgb,var(--ag,transparent) calc(22% * var(--glow)),transparent),transparent 70%),radial-gradient(620px 420px at 100% 0,color-mix(in srgb,var(--tag) calc(55% * var(--glow)),transparent),transparent 70%),radial-gradient(900px 640px at 86% -6%,color-mix(in srgb,#f6f5f8 calc(50% + 50% * var(--glow)),transparent),transparent 68%),radial-gradient(820px 640px at 2% 104%,color-mix(in srgb,#f0eff3 calc(50% + 50% * var(--glow)),transparent),transparent 66%),linear-gradient(160deg,var(--b1),var(--b2) 55%,var(--b3));scrollbar-width:none}
#hz2::-webkit-scrollbar,#hz2 *::-webkit-scrollbar{display:none}
#hz2,#hz2 *,#hz2-ed,#hz2-ed *{font-weight:400!important}
#hz2 button,#hz2-ed button,#hz2 input,#hz2-ed input,#hz2-ed select{font-family:Inter,-apple-system,system-ui,Roboto,sans-serif}
#hz2 header{background:color-mix(in srgb,var(--b2) 62%,transparent);-webkit-backdrop-filter:blur(calc(48px * var(--glas))) saturate(1.2);backdrop-filter:blur(calc(48px * var(--glas))) saturate(1.2)}
#hz2 h1{font-size:60px;line-height:1.2;letter-spacing:-1.5px;color:#111216}
#hz2 .bk~h1{font-size:34px;letter-spacing:-1px}
#hz2 h2,#hz2 .swipe b,#hz2-ed h3{font-size:25px;letter-spacing:-.4px;color:#111216}
#hz2 h2{margin:30px 18px 12px}
#hz2 .lbl,#hz2 .sub,#hz2 .muted,#hz2 .ohint,#hz2 .ver,#hz2 .swipe small,#hz2 .lswl small{color:#8a8d94}
#hz2 .card,#hz2 .list,#hz2 .list.plink,#hz2 .list.tlink,#hz2 .list.tcard,#hz2 .list.wk,#hz2 .list.stl,#hz2 .list.exl,#hz2 .plan,#hz2 .chip,#hz2 .rt[class],#hz2 .dt[class],#hz2 .hero[class]{border-radius:28px;border:1px solid #fff;color:#111216;background:linear-gradient(150deg,color-mix(in srgb,#fff calc(100% - 24% * var(--glas)),transparent) 0%,color-mix(in srgb,#f5f4f7 calc(100% - 46% * var(--glas)),transparent) 45%,color-mix(in srgb,#e9e8ed calc(100% - 56% * var(--glas)),transparent) 100%);-webkit-backdrop-filter:blur(calc(48px * var(--glas))) saturate(1.2);backdrop-filter:blur(calc(48px * var(--glas))) saturate(1.2);box-shadow:inset 0 1px 0 #fff,0 26px 54px #22202c24,0 4px 12px #22202c12}
#hz2 .t-m{--ag:#4aa878}#hz2 .t-n{--ag:#8fb83a}#hz2 .t-t{--ag:#3aa6a0}#hz2 .t-s{--ag:#4aa3d6}#hz2 .t-c{--ag:#4a7fd6}#hz2 .t-l{--ag:#9a6cc4}#hz2 .t-p{--ag:#d66a9a}#hz2 .t-o{--ag:#e0705a}#hz2 .t-w{--ag:#e8934d}#hz2 .t-y{--ag:#e3b53c}#hz2 .t-b{--ag:#b9a489}#hz2 .t-g{--ag:#7b8494}
#hz2 .rt[class],#hz2 .hero[class]{box-shadow:inset 0 1px 0 #fff,0 22px 48px color-mix(in srgb,var(--ag,#7b8494) calc(34% * var(--glow)),transparent)}
#hz2 .rt .ic,#hz2 .hero .ic{background:color-mix(in srgb,var(--ag,#7b8494) 18%,#fff)}
#hz2 .rt.heat[class],#hz2 .hero.heat[class]{animation:hzglow 3.2s ease-in-out infinite}
@keyframes hzglow{0%,100%{box-shadow:inset 0 1px 0 #fff,0 0 14px color-mix(in srgb,#e8934d calc(25% * var(--glow)),transparent)}50%{box-shadow:inset 0 1px 0 #fff,0 0 40px color-mix(in srgb,#e8934d calc(60% * var(--glow)),transparent)}}
#hz2 .rt.heat .st{color:#9d5314}
#hz2 .rt::before,#hz2 .lt2::before{content:none}
#hz2 .hero .big,#hz2 .hero .big small,#hz2 .hero.on .lbl,#hz2 .hero.on .big,#hz2 .hero.on .big small{color:#111216}
#hz2 .chip{color:#111216}#hz2 .chip.c-b{color:#2a5bb0}#hz2 .chip.c-o{color:#9d5314}#hz2 .chip.c-p{color:#6d4296}#hz2 .chip.c-y{color:#9d5314}#hz2 .chip.c-g{color:#48505f}
#hz2 .dt.on[class]{--ag:#4a7fd6;box-shadow:0 0 0 2px var(--ag),0 0 calc(24px * var(--glow)) color-mix(in srgb,var(--ag) calc(55% * var(--glow)),transparent)}
#hz2 .dt.lt2.on[class]{--ag:var(--c)}
#hz2 .lp[style]{--ag:var(--c)}
#hz2 button,#hz2-ed button{border-radius:30px;background:#ececee;color:#111216;box-shadow:none}
#hz2 .seg{gap:0;margin:18px 12px 0;padding:4px;border-radius:30px;background:#e9e9eb}
#hz2 .seg.in{margin:0}
#hz2 .seg button,#hz2 .seg button:not(.sel){background:transparent;color:#111216;box-shadow:none}
#hz2 .seg button.sel{background:#fff;color:#111216;box-shadow:0 2px 8px #0000001f}
#hz2 .seg.th{margin-top:26px}
#hz2 header button,#hz2 .lhead button,#hz2 .orig button{background:#ececee}
#hz2 header .done,#hz2-ed .ok,#hz2-ed .days button.sel{background:#111216!important;color:#fff!important}
#hz2 .go{background:#111216!important}
#hz2 .tg,#hz2 .rt.on .tg,#hz2 .hero .sw,#hz2 .hero .mode,#hz2 .step button,#hz2 .nmr input{background:#fff!important;box-shadow:0 6px 18px #0000000a}
#hz2 .hero .sw,#hz2 .hero .mode,#hz2 .run,#hz2 .note,#hz2 .warn{border-radius:22px}
#hz2 .kh{background:#ececee}
#hz2 .kh.run{background:#111216!important}
#hz2 .hl.on{background:linear-gradient(150deg,#fff2d8,#ffdc8a)!important}
#hz2 .plink .row,#hz2 .plink .chev,#hz2 .plan small{color:#111216}
#hz2 .plan .pi{background:#fff;color:#111216}
#hz2 .plan small{color:#8a8d94}
#hz2 .dt .ic{background:#fff}
#hz2 .dt.lt2.on[class]{color:#111216;background:radial-gradient(120% 90% at 85% 0,color-mix(in srgb,var(--c) calc(55% * var(--glow)),transparent),transparent 70%),color-mix(in srgb,#fff calc(100% - 30% * var(--glas)),transparent)}
#hz2 .lpw{background:#ececee}
#hz2 .lt2.on .pw,#hz2 .lpw.on{background:linear-gradient(150deg,#ffb23e,#f07800);color:#fff}
#hz2-ed .sh{background:color-mix(in srgb,#f5f4f7 calc(100% - 20% * var(--glas)),transparent)}
#hz2-ed input,#hz2-ed select{border:0;border-radius:18px;box-shadow:0 6px 18px #0000000a}
#hz2 .lt2 .pw{display:flex;align-items:center;justify-content:center;z-index:1}
#hz2 .lpw{display:flex;align-items:center;justify-content:center;gap:10px;height:58px}
#hz2 .sl input{border-radius:32px;box-shadow:inset 0 2px 6px rgba(20,20,40,.14)}
#hz2 .sl.br input{background:linear-gradient(90deg,color-mix(in srgb,var(--c) 55%,#fff),var(--c)) 0/var(--p) 100% no-repeat,rgba(120,125,150,.16);box-shadow:inset 0 2px 6px rgba(20,20,40,.14),0 10px 30px -10px color-mix(in srgb,var(--c) calc(80% * var(--glow)),transparent)}
#hz2 .sl input::-webkit-slider-thumb{border:0;background:#fff}
#hz2 .lswl{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:-10px}#hz2 .lswl small{font-size:11px}
#hz2 .lsw{display:grid;grid-template-columns:none;grid-template-rows:48px 48px;grid-auto-flow:column;grid-auto-columns:calc((100% - 56px)/5);gap:14px;overflow-x:auto;scroll-snap-type:x mandatory;padding:6px;margin:0 -6px;scroll-padding:0 6px}
#hz2 .lsw button{scroll-snap-align:start;box-shadow:inset 0 2px 4px rgba(255,255,255,.5),0 6px 16px -6px rgba(0,0,0,.45)}#hz2 .lsw button.sel{box-shadow:0 0 0 3px #111216}
#hz2 .toast{background:#111216;color:#fff}#hz2 .toast.err{background:#a61b1b}
#hz2 .look{margin-top:14px;gap:16px}
#hz2 .moods{display:flex;gap:12px;justify-content:space-between}#hz2 .moods button{width:44px;height:44px;min-width:0;padding:0;border-radius:22px;border:2px solid #fff}#hz2 .moods button.sel{box-shadow:0 0 0 2px #111216}
#hz2 .look label{display:block}#hz2 .look label span{display:flex;justify-content:space-between;margin-bottom:6px}#hz2 .look input{width:100%;accent-color:#111216;height:32px}
#hz2 [data-a]{transition:transform .15s}
@media (hover:hover){#hz2 .rt:hover,#hz2 .dt:hover,#hz2 button:hover,#hz2 .plan:hover{transform:translateY(-2px)}}
#hz2.in>*:not(header):not(.toast):not(.busy){animation:hzin .32s ease-out}
@keyframes hzin{from{opacity:0;transform:translateY(8px)}}
@media (min-width:800px){#hz2 .rgrid{grid-template-columns:repeat(auto-fill,minmax(230px,1fr))}#hz2 .lgrid{grid-template-columns:repeat(auto-fill,minmax(260px,1fr))}#hz2 .dgrid.small{grid-template-columns:repeat(auto-fill,minmax(150px,1fr))}#hz2>*:not(header):not(.toast):not(.busy):not(.ehint){max-width:1100px;margin-left:auto;margin-right:auto}}
@media (prefers-reduced-motion:reduce){#hz2 *,#hz2 .rt.heat[class],#hz2.in>*{animation:none!important;transition:none!important}}
`;
var MAP={'OG Kinderzimmer1':['Kind 1 Heizpanel'],'OG Schlafzimm M&A':['M&A Heizpanel'],'OG Schlafzimm T&K':['T&K Heizpanel'],'Wohnen Essen':['Freigabe FBH1 Fenster SW','Freigabe FBH2 Fenster SO','Freigabe FBH3 Essen','Freigabe FBH4 Wohnzimmer'],'OG Badezimmer':['OG Bad Nachtspeicher'],'EG Badezimmer':['EG Bad FBH'],'OG Kind 2 Gäste':['Kind 2 Heizpanel'],'Beauty Nail Studio':['Heizpanel Büro 1','Heizpanel Büro 2'],'EG Vorzimmer':['FBH Vorzi']};
var ALLH=[].concat.apply([],Object.keys(MAP).map(function(k){return MAP[k];}));
var DN=['Mo','Di','Mi','Do','Fr','Sa','So'],DL=['Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag','Sonntag'];
var NM={'OG Schlafzimm T&K':'SZ & Büro','OG Kinderzimmer1':'Zimmer DA','OG Kind 2 Gäste':'Zimmer Ismail','OG Schlafzimm M&A':'Kleiderzimmer'};
function nm(n){return NM[n]||n;}
function tcls(v){var t=parseFloat(v);return isNaN(t)?'t-m':t<18?'t-c':t>=21?'t-w':'t-m';}
function imgs(){try{return JSON.parse(localStorage.getItem('hz2_img')||'{}');}catch(e){return{};}}
function icon(n){var p=imgs()[n];return p?'<img src="'+p+'" alt="">':ico(n);}
function cord(n){return /gollackner/i.test(n)?0:/au(ss|ß)en/i.test(n)?1:/sonne/i.test(n)?2:/strom/i.test(n)?3:9;}
function cnm(n){return /gollackner/i.test(n)?'Heizleistung Haus':/au(ss|ß)en/i.test(n)?'Temperatur':n;}
var RC={'OG Schlafzimm T&K':'t-c','OG Kinderzimmer1':'t-w','OG Kind 2 Gäste':'t-l','OG Schlafzimm M&A':'t-g','Wohnen Essen':'t-w','OG Badezimmer':'t-c','EG Badezimmer':'t-g','EG Vorzimmer':'t-l'};
function cols(){try{return JSON.parse(localStorage.getItem('hz2_col')||'{}')||{};}catch(e){return {};}}
var SWS=[['t-m','Grün'],['t-n','Limette'],['t-t','Türkis'],['t-s','Himmelblau'],['t-c','Blau'],['t-l','Lila'],['t-p','Rosa'],['t-o','Koralle'],['t-w','Pfirsich'],['t-y','Gelb'],['t-b','Sand'],['t-g','Grau']];
function rcls(n,v){return cols()[n]||RC[n]||tcls(v);}
var DNM={'Kind 1 Heizpanel':'Heizpanel Zimmer DA','Kind 2 Heizpanel':'Heizpanel Zimmer Ismail','T&K Heizpanel':'Heizpanel SZ & Büro','M&A Heizpanel':'Heizpanel Kleiderzimmer'};
function dn(n){return DNM[n]||n;}
var HIDE=['Beauty Nail Studio'];
var ORDER=['OG Schlafzimm T&K','OG Kinderzimmer1','OG Kind 2 Gäste','OG Badezimmer','OG Schlafzimm M&A','Wohnen Essen','EG Badezimmer','EG Vorzimmer'];
function ords(){try{return JSON.parse(localStorage.getItem('hz2_ord')||'{}')||{};}catch(e){return {};}}
function osort(l,g,f){var o=ords()[g]||[];return l.slice().sort(function(x,y){var i=o.indexOf(x.d),j=o.indexOf(y.d);return (i<0?1000+f(x):i)-(j<0?1000+f(y):j);});}
function ordr(n){var i=ORDER.indexOf(n);return i<0?99:i;}
function ico(n){return /M&A/.test(n)?'👗':/schlaf/i.test(n)?'🛏️':/kind/i.test(n)?'🧸':/bad/i.test(n)?'🛁':/wohn|ess/i.test(n)?'🛋️':/vorz|flur|diele/i.test(n)?'🚪':'🏠';}
function dico(n){return /boiler/i.test(n)?'💧':/handtuch/i.test(n)?'🧺':/licht|taster/i.test(n)?'💡':/fbh|freigabe/i.test(n)?'♨️':'⚙️';}
function chipK(n){return /temp/i.test(n)?['c-b','🌡️']:/sonne/i.test(n)?['c-y','☀️']:/strom/i.test(n)?['c-g','⚡']:/heiz|leistung/i.test(n)?['c-o','🔥']:['c-p','ℹ️'];}
var st=D.createElement('style');st.textContent=css+darkCss();D.head.appendChild(st);
/* Darstellung: automatisch nach dem Handy, oder fest hell/dunkel. */
function theme(){try{return localStorage.getItem('hz2_theme')||'auto';}catch(e){return 'auto';}}
var MQ=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)');
function applyTheme(){var t=theme();H.classList.toggle('hz2-dk',t==='dark'||(t==='auto'&&!!MQ&&MQ.matches));if(typeof MOODS!=='undefined')applyLook();}
if(MQ&&MQ.addEventListener)MQ.addEventListener('change',applyTheme);
function darkCss(){var n='html.hz2-on.hz2-dk:not(.hz2-led)',l='html.hz2-on.hz2-dk.hz2-led ',back='filter:invert(1) hue-rotate(180deg)';
return '\n'+n+'{filter:invert(.93) hue-rotate(180deg);background:#d2d1d6}'
+'\n'+['#hz2 img','#hz2-ed img','#hz2 .ic','#hz2 .ce','#hz2 .lsw button','#hz2 .sws button','#hz2 .sl input','#hz2 .lt2.on .pw','#hz2 .lpw.on','#hz2 .toast.err','#hz2 .moods button'].map(function(q){return n+' '+q;}).join(',')+'{'+back+'}'
+'\n'+n+' #hz2 .ic[class]{background:rgba(255,255,255,.14)}'+n+' #hz2 .ic img{filter:none}'
/* Auf der LED-Seite nicht umkehren, sonst sind die Farben verfaelscht. */
+'\n'+l+'#hz2{--b1:#222228!important;--b2:#27272e!important;--b3:#2c2c33!important;--tag:#3a3c4a!important;color:#ececef;background:radial-gradient(720px 480px at 50% -10%,color-mix(in srgb,var(--ag,transparent) calc(30% * var(--glow)),transparent),transparent 72%),linear-gradient(160deg,#222228,#2c2c33)}'
+l+'#hz2 header{background:rgba(34,34,40,.6)}'+l+'#hz2 h1,'+l+'#hz2 .card{color:#ececef}'
+l+'#hz2 .card{background:rgba(23,24,28,.8);border-color:rgba(255,255,255,.09);box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 26px 54px rgba(0,0,0,.35)}'
+l+'#hz2 button:not(.lpw),'+l+'#hz2 .lsw button{border-color:rgba(255,255,255,.85)}'+l+'#hz2 header button,'+l+'#hz2 .nmr button,'+l+'#hz2 .orig button,'+l+'#hz2 .lpw:not(.on){background:#2a2b31;color:#ececef}'
+l+'#hz2 .lsw button.sel{box-shadow:0 0 0 3px #fff}'+l+'#hz2 .nmr input{background:#1f2025!important;color:#ececef}';}
/* Aussehen: Farbstimmung, Leuchten und Milchglas (hell und dunkel getrennt). */
var MOODS=[['Silber','#bdbcc2','#cdccd2','#b8b7bd'],['Sand','#c6bbab','#d8cfc0','#c0b2a0'],['Salbei','#adbfb2','#c5d3c8','#a5b8ab'],['Meer','#a9bbcd','#c2d1df','#a1b3c8'],['Rosé','#c9b0b8','#dac7cd','#c2a7b1']];
function look(){var l={};try{l=JSON.parse(localStorage.getItem('hz2_look')||'{}')||{};}catch(e){}l.light=l.light||{glow:1,glas:.5};l.dark=l.dark||{glow:1,glas:.5};l.mood=l.mood||0;return l;}
function saveLook(l){try{localStorage.setItem('hz2_look',JSON.stringify(l));}catch(e){}applyLook();}
function applyLook(){var l=look(),v=l[H.classList.contains('hz2-dk')?'dark':'light'],m=MOODS[l.mood]||MOODS[0],h=new Date().getHours();
[['--glow',v.glow],['--glas',v.glas],['--b1',m[1]],['--b2',m[2]],['--b3',m[3]],['--tag',h<11?'#e2ecff':h<17?'#ffffff':h<21?'#dcd6f7':'#b9c2f0']].forEach(function(p){H.style.setProperty(p[0],p[1]);});}
function lookView(){var l=look(),dk=H.classList.contains('hz2-dk'),v=l[dk?'dark':'light'];
function sl(k,n,max){return '<label><span>'+n+'<span data-lv="'+k+'">'+Math.round(v[k]*100)+' %</span></span><input type="range" min="0" max="'+max+'" step="5" value="'+Math.round(v[k]*100)+'" data-look="'+k+'"></label>';}
return '<div class="card look"><div class="lbl">Darstellung · '+(dk?'dunkel':'hell')+'</div><div class="moods">'+MOODS.map(function(m,i){return '<button data-a="mood" data-i="'+i+'" aria-label="'+m[0]+'" title="'+m[0]+'" style="background:'+m[2]+'"'+(l.mood===i?' class="sel"':'')+'></button>';}).join('')+'</div>'+sl('glow','Leuchten',200)+sl('glas','Milchglas',100)+'</div>';}
applyTheme();
applyLook();
var FL=D.createElement('link');FL.rel='stylesheet';FL.href='https://cdn.jsdelivr.net/npm/@fontsource/inter@5/latin-400.css';D.head.appendChild(FL);
function mk(id,tag){var e=D.createElement(tag||'div');e.id=id;D.body.appendChild(e);return e;}
var R=mk('hz2'),BD=mk('hz2-bd'),ED=mk('hz2-ed'),PT=mk('hz2-ptr'),F=mk('hz2-fab','button');F.textContent='Handy-Ansicht';
var PI=D.createElement('input');PI.type='file';PI.accept='image/*';PI.style.display='none';D.body.appendChild(PI);
PI.onchange=function(){var f=PI.files&&PI.files[0],room=S.room;if(!f||!room){PI.value='';return;}var rd=new FileReader();rd.onload=function(){var im=new Image();im.onload=function(){var w=im.naturalWidth,h=im.naturalHeight,s,cx,cy;if(h>w*1.15){s=w*0.64;cx=w/2;cy=h*0.41;}else{s=Math.min(w,h);cx=w/2;cy=h/2;}var x=Math.max(0,Math.min(w-s,cx-s/2)),y=Math.max(0,Math.min(h-s,cy-s/2)),c=D.createElement('canvas');c.width=c.height=160;c.getContext('2d').drawImage(im,x,y,s,s,0,0,160,160);var all=imgs();all[room]=c.toDataURL('image/jpeg',0.85);try{localStorage.setItem('hz2_img',JSON.stringify(all));toast('Bild gespeichert.');}catch(e){toast('Bild konnte nicht gespeichert werden.');}};im.src=rd.result;};rd.readAsDataURL(f);PI.value='';};
H.classList.add('hz2-on');vp();
var S={screen:'main',room:'',busy:'',toast:'',mins:15,rooms:[],planRoom:'',fix:0};
var VER=33,APPV=/; wv\)/.test(navigator.userAgent);
var cache=(function(){try{return JSON.parse(localStorage.getItem('hz2_hs')||'{}')||{};}catch(e){return {};}})(),cur=[],last='',tT=0;
function saveCache(){try{localStorage.setItem('hz2_hs',JSON.stringify(cache));}catch(e){}}
window.__hz2={form:function(){loginForm();},toggle:function(){S.page='';H.classList.toggle('hz2-on');vp();last='';tick();},stop:function(){clearInterval(IV);H.classList.remove('hz2-on','hz2-dlg','hz2-busy');vp();[R,BD,ED,F,st,FL,PI].forEach(function(e){e.remove();});window.__hz2=null;}};
var IV=0;
F.onclick=window.__hz2.toggle;
var W=function(ms){return new Promise(function(r){setTimeout(r,ms);});};
async function until(f,t){var s=Date.now();t=t||8000;while(Date.now()-s<t){try{var v=f();if(v)return v;}catch(e){}await W(40);}return null;}
var vis=function(e){return !!(e&&(e.offsetWidth||e.offsetHeight));};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
var isNum=function(v){return /^-?\d+([.,]\d+)?\s*\S*$/.test(v);};
var isTemp=function(v){return /°C$/.test(v)&&isNum(v);};
var isOn=function(v){return /^(on|ein|yes|enable|an)$/i.test(v);};
var TR={On:'An',Off:'Aus',Yes:'Ja',No:'Nein',Enable:'Freigegeben',Disable:'Gesperrt'};
var tr=function(v){return v==='#COM'?'…':(TR[v]||v);};
var tc=function(v){var t=parseFloat(v);return isNaN(t)?'':t<17?'cold':t>=21?'warm':'';};
var tmp=function(v){return isTemp(v)?esc(v.replace(/\s*°C$/,''))+'<small>°C</small>':esc(tr(v));};
var hm=function(s){s=Math.round(s/60);return ('0'+Math.floor(s/60)%25).slice(-2)+':'+('0'+s%60).slice(-2);};
/* Fehlernummern aus dem Programm des Panels (Result_Code). */
var ERR={2:'Das Panel verlangt die Standort-Anmeldung. Bitte neu anmelden.',3:'Diesen Eintrag kennt die Anlage nicht (mehr). Bitte nach unten ziehen und noch einmal versuchen.',4:'Du bist am Panel abgemeldet. Bitte neu anmelden.',5:'Die Anmeldedaten stimmen nicht.',7:'Diesen Wert lässt die Anlage nicht zu.',8:'Die Anlage konnte den Zeitplan nicht ändern.',11:'Die Anlage findet den Eintrag nicht.',12:'Die Anlage ist noch nicht bereit. Bitte kurz warten und noch einmal versuchen.',13:'Für diesen Tag sind schon zu viele Zeiten eingetragen. Bitte zuerst eine löschen.',14:'Der Ausnahme-Kalender ist voll. Im Zeitplan dieses Raums unten auf „Alte Ausnahmen löschen“ tippen.',15:'Die Anlage meldet einen internen Fehler.'};
function plain(e){if(e instanceof Error)return 'Das Panel hat nicht wie erwartet reagiert. Bitte nach unten ziehen und noch einmal versuchen. (Technisch: '+e.message+')';return String(e).replace(/Fehlercode (\d+)/g,function(x,c){return (ERR[c]||'Die Anlage meldet einen Fehler.')+' (Fehlercode '+c+')';});}
function isErr(m){return /^Hat nicht/.test(m);}
function toast(m){S.toast=m;clearTimeout(tT);tT=setTimeout(function(){S.toast='';last='';tick();},isErr(m)?7000:3000);last='';tick();}
function txt(n,s){var e=n.querySelector(s);return e?e.textContent.trim():'';}
function widgets(){return [].slice.call(D.querySelectorAll('.pvwidget > .info-node')).filter(vis).map(function(n){var c=n.className,r=n.getBoundingClientRect();return{n:n,d:txt(n,'.description'),v:txt(n,'.value'),t:/link-object/.test(c)?'L':/commandable/.test(c)?'C':'R',h:!!n.querySelector('.indicator.operating-overridden:not(.hidden),.indicator.operating-system-operator:not(.hidden)'),x:r.left+r.width/2,y:r.top+r.height/2,r:r};});}
function pair(a){var lab=a.filter(function(o){return o.d;}),un=a.filter(function(o){return !o.d;}),pr=[];un.forEach(function(u){lab.forEach(function(l){var dx=Math.max(l.r.left-u.x,0,u.x-l.r.right),dy=Math.max(l.r.top-u.y,0,u.y-l.r.bottom);pr.push([dx*dx+dy*dy*1.5,u,l]);});});pr.sort(function(p,q){return p[0]-q[0];});pr.forEach(function(p){if(!p[1].p&&p[2].e==null&&p[0]<60000){p[1].p=1;p[2].e=p[1].v;}});return lab.concat(un.filter(function(u){return !u.p;}));}
var isRoot=function(){return widgets().some(function(o){return o.t==='L';});};
function coreSel(c){var l=D.querySelector('li.'+c);return !!(l&&l.classList.contains('selected'));}
function user(){var u=D.querySelector('#status-bar .username');return u?u.textContent.trim():'';}
function svw(){return jQuery('.scheduler-view').data('schedulerView');}
function model(){var v=svw();return v&&v._getCurrentSchedulerModel&&v._getCurrentSchedulerModel();}
function selTitle(){var t=D.querySelector('.menu-view .selected-item .title-bar');return t?t.textContent.trim():'';}
function now(){var t=(D.querySelector('#status-bar .time')||{}).textContent||'',m=t.match(/(\d{1,2}):(\d{2})\s+(\d{1,2})\.(\d{1,2})\.(\d{4})/),d=new Date();if(m)return{sec:(+m[1])*3600+(+m[2])*60,y:+m[5],m:+m[4],d:+m[3]};return{sec:d.getHours()*3600+d.getMinutes()*60,y:d.getFullYear(),m:d.getMonth()+1,d:d.getDate()};}
function heaters(room,a){var nm=MAP[room];return a.filter(function(o){return o.t==='C'&&(nm?nm.indexOf(o.d)>=0:(!isNum(o.v)&&/heizpanel|fbh|nachtspeicher/i.test(o.d)));});}
function hstate(hs){return{on:hs.some(function(h){return isOn(h.v);}),hand:hs.some(function(h){return h.h;}),handOff:hs.some(function(h){return h.h&&!isOn(h.v);}),t:Date.now()};}
function boosts(){try{return JSON.parse(localStorage.getItem('hz2_boost')||'{}');}catch(e){return{};}}
function setBoost(room,b){var all=boosts();if(b)all[room]=b;else delete all[room];try{localStorage.setItem('hz2_boost',JSON.stringify(all));}catch(e){}}
function boostLeft(room){var b=boosts()[room];if(!b)return 0;var l=Math.round((b.until-Date.now())/60000);return l>0?l:0;}
async function toPlant(){S.page='';if(!coreSel('plantview')){D.querySelector('li.plantview a').click();await until(function(){return coreSel('plantview')&&widgets().length;},7000);}if(!isRoot()){var t=D.querySelector('.main-view .title-bar');if(t)t.click();if(!await until(isRoot,7000))throw 'Übersicht lädt nicht';}}
async function toRoom(nm,re){if(!re&&S.page===nm&&coreSel('plantview')&&!isRoot()&&widgets().length)return;S.page='';await toPlant();var o=widgets().find(function(x){return x.t==='L'&&x.d===nm;});if(!o)throw 'Raum nicht gefunden';o.n.click();await until(function(){return !isRoot()&&widgets().length;},7000);await until(function(){return !widgets().some(function(x){return x.v==='#COM';});},5000);if(!isRoot())S.page=nm;}
async function toPlan(nm){if(coreSel('scheduler')&&selTitle()===nm&&S.plan===nm){var m0=model();if(m0&&m0.weekdays&&m0.weekdays.length===7)return;}S.plan='';S.page='';if(!coreSel('scheduler')){D.querySelector('li.scheduler a').click();await until(function(){return coreSel('scheduler')&&svw();},7000);}if(selTitle()!==nm){D.querySelector('.menu-view .selected-item').click();var li=await until(function(){return [].slice.call(D.querySelectorAll('.menu-view .whole-list li')).find(function(l){return vis(l)&&l.textContent.trim()===nm;});},3000);if(!li)throw 'Kein Zeitplan für '+nm;(li.querySelector('a')||li).click();await until(function(){return selTitle()===nm;},7000);}if(!await until(function(){var m=model();return m&&m.weekdays&&m.weekdays.length===7;},7000))throw 'Zeitplan lädt nicht';await W(500);S.plan=nm;}
function closeDialogs(){D.querySelectorAll('.commandable-cancel').forEach(function(c){if(vis(c))c.click();});}
/* Befehl geben: wartet nur so lange, bis der Dialog wirklich so weit ist (keine festen Pausen). */
async function cmd(name,mode){var o=widgets().find(function(x){return x.t==='C'&&x.d===name;});if(!o)throw name+' nicht gefunden';o.n.click();var d=await until(function(){return [].slice.call(D.querySelectorAll('.ui-widget-dialog')).find(function(x){return vis(x)&&x.querySelector('.commandable-ok');});},5000);if(!d)throw 'Dialog fehlt';
var ct=function(){return ((d.querySelector('.selection-text')||{}).textContent||'').trim();};await until(ct,500);
var au=d.querySelector('a.text-radiobutton.auto'),ma=d.querySelector('a.text-radiobutton.manual');
if(mode==='auto'){if(au){au.click();await W(120);}}
else{if(ma){ma.click();await W(120);}var want=wants(mode);if(!want.test(ct())){var fa=function(){return [].slice.call(d.querySelectorAll('.selection-whole-list li a')).find(function(x){return want.test(x.textContent.trim());});},va=function(){var x=fa();return vis(x)&&x;},a=null;
for(var i=0;i<2&&!a;i++){d.querySelector('.selection-button').click();a=await until(va,700);}a=a||fa();if(!a)throw 'Option fehlt';a.click();await until(function(){return want.test(ct());},700);}}
d.querySelector('.commandable-ok').click();if(!await until(function(){return !vis(d);},5000))throw 'Befehl wurde nicht angenommen';}
function wants(mode){return mode==='on'?/^(on|ein|an|enable|yes)$/i:/^(off|aus|disable|no)$/i;}
/* Erst fertig, wenn die Anlage den neuen Zustand selbst meldet. */
async function confirmed(names,mode){var ok=await until(function(){var w=widgets();return names.every(function(n){var o=w.find(function(x){return x.t==='C'&&x.d===n;});return o&&o.v!=='#COM'&&(mode==='auto'?!o.h:wants(mode).test(o.v));});},8000);if(!ok)throw 'Die Anlage hat den Befehl nicht bestätigt';}
function creds(){try{var c=JSON.parse(localStorage.getItem('hz2_login')||'null');return c&&(c.un||c.ln)?c:null;}catch(e){return null;}}
function hookLogin(){var w=window.jQuery&&jQuery.ba&&jQuery.ba.webServiceClient;if(!w||w.__hzHook||typeof w.onLoginDecideLoginType!=='function')return;var o=w.onLoginDecideLoginType;w.__hzHook=1;w.onLoginDecideLoginType=function(mode,n,p,ok,er){return o.call(this,mode,n,p,function(){try{if(n){var c=creds()||{};if(/location/.test(mode)){c.ln=n;c.lp=p;}else{c.un=n;c.up=p;}localStorage.setItem('hz2_login',JSON.stringify(c));}}catch(x){}if(ok)return ok.apply(this,arguments);},er);};}
function am(){return window.jQuery&&jQuery.ba&&jQuery.ba.authManager;}
function lg(mode,n,p){return new Promise(function(res,rej){jQuery.ba.webServiceClient.onLoginDecideLoginType(mode,n,p,function(){res();},function(e){rej(e);return true;});});}
async function ensureLogin(c){var a=am();if(!a||!c)return false;
if(!a.locationBound){if(!c.ln)throw 'Standort';await lg('location-binding',c.ln,c.lp||'');await until(function(){return am().locationBound;},6000);}
if(!user()){if(!c.un)throw 'Benutzer';await lg('user-dialog',c.un,c.up||'');if(!await until(function(){return user();},8000))throw 'Benutzer';}
var ld=jQuery('#login-dialog').data('loginDialog');if(ld&&ld.destroy){try{ld.destroy();}catch(e){}}return true;}
async function doLogin(c,fromForm){if(S.busy)return;c=c||creds();if(!c){loginForm();return;}S.busy='Melde an …';H.classList.add('hz2-busy');last='';tick();
try{await ensureLogin(c);if(fromForm&&c.rm){var k=creds()||{};['ln','lp','un','up'].forEach(function(x){if(c[x])k[x]=c[x];});try{localStorage.setItem('hz2_login',JSON.stringify(k));}catch(e){}}}
catch(e){S.lf=(S.lf||0)+1;S.busy='';H.classList.remove('hz2-busy');last='';if(!fromForm&&S.lf<3){S.lt=Date.now()-20000;tick();return;}S.lt=Date.now()+1e12;tick();loginForm(true);return;}
S.lt=0;S.lf=0;
S.busy='';H.classList.remove('hz2-busy');last='';tick();}
function loginForm(err){var c=creds()||{},a=am()||{};
ED.innerHTML='<form class="sh" id="hz2-lf" autocomplete="on"><h3>Anmelden</h3><div style="font-size:14px;color:#5c636a">Einmal eingeben. Auf Wunsch merkt sich nur dieses Gerät den Zugang.</div>'+
'<div class="sec">1. Standort'+(a.locationBound?' <span style="font-weight:400;color:#5c636a">(nur nötig, wenn er abgefragt wird)</span>':'')+'</div><label>Standortname<input id="hz2-ln" autocomplete="off" value="'+esc(c.ln||'')+'"></label><label>Passwort<input id="hz2-lp" type="password" autocomplete="off"></label>'+
'<div class="sec">2. Benutzer</div><label>Benutzername<input id="hz2-un" autocomplete="username" value="'+esc(c.un||'')+'"></label><label>Passwort<input id="hz2-up" type="password" autocomplete="current-password"></label>'+
'<div style="font-size:13px;color:#5c636a">Wird auf diesem Gerät gespeichert. Du gibst es nur einmal ein.</div>'+(err?'<div class="err">Anmeldung hat nicht geklappt. Bitte Namen und Passwörter prüfen.</div>':'')+
'<div class="r"><button type="button" id="hz2-cx">Abbrechen</button><button type="submit" class="ok">Anmelden</button></div></form>';
ED.classList.add('open');var close=function(){ED.classList.remove('open');ED.innerHTML='';};
ED.querySelector('#hz2-cx').onclick=close;ED.onclick=function(e){if(e.target===ED)close();};
ED.querySelector('#hz2-lf').onsubmit=function(e){e.preventDefault();var g=function(id){return ED.querySelector(id).value;},o={ln:g('#hz2-ln').trim(),lp:g('#hz2-lp'),un:g('#hz2-un').trim(),up:g('#hz2-up'),rm:true};
if(!o.lp&&c.lp&&o.ln===c.ln)o.lp=c.lp;if(!o.up&&c.up&&o.un===c.un)o.up=c.up;close();doLogin(o,true);};}
async function run(label,fn){if(S.busy)return;if(!user()){if(creds()){await doLogin();if(!user())return;}else{loginForm();return;}}S.busy=label;H.classList.add('hz2-busy');last='';tick();try{closeDialogs();await fn();}catch(e){toast('Hat nicht geklappt: '+plain(e));}finally{closeDialogs();S.busy='';H.classList.remove('hz2-busy');last='';tick();}}
function wsc(){return jQuery.ba.webServiceClient;}
/* done(): meldet, dass die Anlage die Aenderung zeigt. Ohne done wird wie frueher 2,5 s gewartet. */
function call(fn,done_){return new Promise(function(res,rej){var done=0;fn(function(c){if(!done){done=1;rej('Fehlercode '+c);}},function(x){if(!done){done=1;res(x);}});var t0=Date.now();(function chk(){if(done)return;var y=0;try{y=done_&&done_();}catch(e){}if(y||Date.now()-t0>2500){done=1;res();return;}setTimeout(chk,40);})();});}
function dayOf(d){return ((model()||{}).weekdays||[]).find(function(x){return x.weekday===d;});}
function hasPh(o,s,e,v){if(!o)return false;var t=s;(o.phases||[]).slice().sort(function(a,b){return a.startTime-b.startTime;}).forEach(function(p){if(p.value===v&&p.startTime<=t&&(p.endTime||86400)>t)t=p.endTime||86400;});return t>=e;}
async function allDays(ds,f){if(!await until(function(){return ds.every(function(d){return f(dayOf(d));});},3000))throw 'Die Anlage hat die Änderung nicht für alle Tage bestätigt';}
function noPh(o,s){var dv=(model()||{}).defaultValue;return !!o&&!(o.phases||[]).some(function(p){return p.startTime===s&&p.value!==dv;});}
/* Abgelaufene Einmal-Ausnahmen (Datum vor heute). Sie wirken nicht mehr, belegen aber Plaetze im Kalender der Anlage. */
function oldEx(m){var n=now(),today=n.y*10000+n.m*100+n.d;return (m.exceptions||[]).filter(function(e){return e.period===0&&e.date&&e.date.year*10000+e.date.month*100+e.date.day<today;});}
function dstr(d){return ('0'+d.day).slice(-2)+'.'+('0'+d.month).slice(-2)+'.'+d.year;}
function delOld(){var m=model(),old=m?oldEx(m):[];if(!old.length)return;var ds=old.map(function(e){return e.date;}).sort(function(a,b){return (a.year-b.year)||(a.month-b.month)||(a.day-b.day);});
if(!window.confirm(old.length+' abgelaufene Ausnahme(n) in diesem Zeitplan löschen?\nVom '+dstr(ds[0])+' bis '+dstr(ds[ds.length-1])+'.\nDas lässt sich nicht rückgängig machen.'))return;
var ids=old.map(function(e){return e.id;});return planWrite('Lösche alte Ausnahmen …',async function(id){var gone=function(x){return !((model()||{}).exceptions||[]).some(function(e){return e.id===x;});};
for(var i=0;i<ids.length;i++){var x=ids[i];S.busy='Lösche alte Ausnahmen ('+(i+1)+' von '+ids.length+') …';tick();await call(function(err){wsc().deleteSpecialEvent(id,x,err);},function(){return gone(x);});if(!await until(function(){return gone(x);},5000))throw 'Die Anlage hat das Löschen nicht bestätigt';}toast(ids.length+' alte Ausnahme(n) gelöscht.');});}
function comfort(m){var s=m.states||[],i;for(i=s.length-1;i>0;i--)if(s[i]&&/^komfort$/i.test(s[i].name))return i;return s.length-1;}
async function switchRoom(room,mode,stay){await run(mode==='auto'?'Automatik …':'Schalte '+(mode==='on'?'AN':'AUS')+' …',async function(){tm0();await T('o',toRoom(room));var hs=heaters(room,widgets()).filter(function(h){return mode!=='auto'||h.h;}).map(function(h){return h.d;}),err=null;if(!hs.length&&mode!=='auto')throw 'Kein Heizpanel in '+room;
try{for(var i=0;i<hs.length;i++)await T('c',cmd(hs[i],mode));await T('b',confirmed(hs,mode));}catch(e){err=e;closeDialogs();}
var now_=heaters(room,widgets());if(now_.length){cache[room]=hstate(now_);saveCache();}if(!stay){await T('z',toPlant());S.screen='main';}tm1();if(err)throw err;});}
/* ---------- Luefter: steht entweder auf der Uebersicht oder in einem Raum. Fundort wird gemerkt (hz2_fan). ---------- */
var FANR=/l(ü|ue)fter|l(ü|ue)ftung|ventilator|abluft/i;
function fanIn(a){return a.find(function(o){return o.t==='C'&&FANR.test(o.d||'')&&!isNum(o.v);});}
var fan=(function(){try{return JSON.parse(localStorage.getItem('hz2_fan')||'null');}catch(e){return null;}})();
function fanSee(room,a){var o=fanIn(a);if(!o||o.v==='#COM')return;var ch=!fan||fan.room!==room||fan.d!==o.d||fan.v!==o.v||Date.now()-fan.t>60000;if(ch||fan.h!==o.h){fan={room:room,d:o.d,v:o.v,h:o.h,t:Date.now()};try{localStorage.setItem('hz2_fan',JSON.stringify(fan));}catch(e){}}}
/* Dauer der einzelnen Schritte des letzten Befehls, steht unten auf der Startseite. */
async function T(k,p){var t=Date.now();try{return await p;}finally{if(S.tm)S.tm[k]=(S.tm[k]||0)+Date.now()-t;}}
function tmTxt(){var m=S.tmL;if(!m)return '';var f=function(x){return ((x||0)/1000).toFixed(1).replace('.',',');};return 'Letzter Befehl: '+f(m.all)+' s (Öffnen '+f(m.o)+' · Befehl '+f(m.c)+' · Bestätigung '+f(m.b)+' · Zurück '+f(m.z)+')';}
function tm0(){S.tm={t:Date.now()};}
function tm1(){if(S.tm){S.tm.all=Date.now()-S.tm.t;S.tmL=S.tm;S.tm=null;}}
async function switchFan(mode){if(!fan)return;var f=fan;await run('Lüfter '+(mode==='on'?'an':'aus')+' …',async function(){var err=null;tm0();await T('o',f.room?toRoom(f.room):toPlant());
try{await T('c',cmd(f.d,mode));await T('b',confirmed([f.d],mode));}catch(e){err=e;closeDialogs();}fanSee(f.room,widgets());if(f.room)await T('z',toPlant());S.screen='main';tm1();if(err)throw err;});}
/* Vor jedem Kurz heizen: abgelaufene Einmal-Ausnahmen entfernen, damit der Kalender nicht voll wird. Klappt das nicht, wird trotzdem geheizt. */
async function cleanOld(id){var ids=oldEx(model()||{}).map(function(e){return e.id;});if(!ids.length)return;var label=S.busy;
for(var i=0;i<ids.length;i++){var x=ids[i],gone=function(){return !((model()||{}).exceptions||[]).some(function(e){return e.id===x;});};S.busy='Räume alte Ausnahmen auf ('+(i+1)+' von '+ids.length+') …';tick();
try{await call(function(err){wsc().deleteSpecialEvent(id,x,err);},gone);if(!await until(gone,3000))break;}catch(e){break;}}S.busy=label;tick();}
async function startBoost(room,home){var mins=S.mins;await run('Starte Kurz heizen …',async function(){await toPlan(room);await cleanOld(svw().getCurrentSchedulerId());var v=svw(),m=model(),id=v.getCurrentSchedulerId(),n=now(),start=n.sec,end=Math.min(start+mins*60,86400),val=comfort(m);
var ex=(m.exceptions||[]).find(function(e){return e.period===0&&e.date&&e.date.year===n.y&&e.date.month===n.m&&e.date.day===n.d;});var eid;
var fail=null,has=function(x){return hasPh(((model()||{}).exceptions||[]).find(function(e){return e.id===x;}),start,end,val);};
if(ex){eid=ex.id;await call(function(err){wsc().setPhaseForSpecialEvent(id,ex.id,start,end,val,function(c){fail=c;err(c);});},function(){return has(ex.id);});}
else{eid=await call(function(err,ok){wsc().createDateException(id,{year:n.y,month:n.m,day:n.d},start,end,val,function(c){fail=c;err(c);},function(x){eid=x;ok(x);});},function(){return eid!=null;})||eid;}
/* Erst Erfolg melden, wenn die Anlage die Ausnahme selbst zeigt. */
if(!await until(function(){return fail!=null||(eid!=null&&has(eid));},8000)||fail!=null)throw fail!=null?'Fehlercode '+fail:'Die Anlage hat Kurz heizen nicht bestätigt';
setBoost(room,{id:eid,start:start,end:end,y:n.y,m:n.m,d:n.d,until:Date.now()+(end-start)*1000});await W(200);await toRoom(room);if(home){await leaveRoom(room);toast('Kurz heizen läuft bis '+hm(end)+' Uhr.');}});
if(home&&S.screen==='main'&&!isRoot())await goMain();}
async function stopBoost(room,home){var b=boosts()[room];if(!b){return;}await run('Stoppe …',async function(){await toPlan(room);var v=svw(),m=model(),id=v.getCurrentSchedulerId();var ex=(m.exceptions||[]).find(function(e){return e.id===b.id;});
if(ex){if((ex.phases||[]).length<=1)await call(function(err){wsc().deleteSpecialEvent(id,ex.id,err);});else await call(function(err){wsc().deletePhaseForSpecialEvent(id,ex.id,b.start,err);});}
setBoost(room,null);await W(200);await toRoom(room);if(home)await leaveRoom(room);});
if(home&&S.screen==='main'&&!isRoot())await goMain();}
/* Von der Startseite aus: Zustand des Raums merken und zurueck zur Uebersicht. */
async function leaveRoom(room){var hs=heaters(room,widgets());if(hs.length){cache[room]=hstate(hs);saveCache();}await toPlant();S.screen='main';}
function quickBoost(room){var c=cache[room];if(c&&c.handOff){toast('Hat nicht geklappt: '+nm(room)+' ist von Hand auf AUS. Zuerst im Raum auf „Automatik“ tippen.');return;}
var close=function(){ED.classList.remove('open');ED.innerHTML='';},draw=function(){var end=Math.min(now().sec+S.mins*60,86400);
ED.innerHTML='<div class="sh"><h3>🔥 Kurz heizen · '+esc(nm(room))+'</h3><div class="qm"><button data-q="-15" aria-label="15 Minuten weniger">−</button><div><b>'+S.mins+'</b><span>Minuten</span></div><button data-q="15" aria-label="15 Minuten mehr">+</button></div><div class="r"><button id="hz2-cx">Abbrechen</button><button class="ok" id="hz2-ok">Starten · bis '+hm(end)+' Uhr</button></div></div>';
ED.querySelectorAll('[data-q]').forEach(function(b){b.onclick=function(e){e.stopPropagation();S.mins=Math.max(15,Math.min(240,S.mins+(+b.getAttribute('data-q'))));draw();};});
ED.querySelector('#hz2-cx').onclick=close;ED.querySelector('#hz2-ok').onclick=function(){close();var go=function(){startBoost(room,true);};if(S.crawl){S.crawlStop=1;S.crawl.then(go);}else go();};};
draw();ED.classList.add('open');ED.onclick=function(e){if(e.target===ED)close();};}
async function openRoom(room){S.room=room;S.colOpen=false;await run('Öffne '+nm(room)+' …',async function(){await toRoom(room);S.screen='room';R.scrollTop=0;});S.rtrOpen=false;}
async function loadRoomTrend(room,days){if(!TRM[room])return;S.rtrL=1;last='';try{var id=TRP+TRM[room],nl=Math.floor(Date.now()/1000)-new Date().getTimezoneOffset()*60,st=nl-days*86400,r;try{await tlog(id,st,nl+3600,true);}catch(e){}await W(2000);r=await tlog(id,st,nl+3600,false);if(r.length&&r[r.length-1].timeStamp<nl-7200){await W(2000);r=await tlog(id,st,nl+3600,false);}S.rtr={room:room,days:days,at:Date.now(),pts:r.filter(function(x){return x.timeStamp>=st;}).map(function(x){return {t:x.timeStamp,v:+x.value};}).filter(function(p){return !isNaN(p.v);})};}catch(e){S.rtr={room:room,days:days,at:Date.now(),pts:[]};}S.rtrDays=days;S.rtrL=0;last='';tick();}

async function openPlan(room){room=room||S.planRoom||S.room||S.rooms[0];if(!room)return;await run('Lade Zeitplan …',async function(){await toPlan(room);S.planRoom=room;S.screen='plan';R.scrollTop=0;});}
async function goMain(){await run('Lade Übersicht …',async function(){await toPlant();S.screen='main';});}
async function planWrite(label,fn,same){await run(label,async function(){await toPlan(S.planRoom);var v=svw(),m=model(),id=v.getCurrentSchedulerId(),before=JSON.stringify(m.weekdays)+JSON.stringify((m.exceptions||[]).map(function(e){return e.id;}));await fn(id,m);var chg=await until(function(){var mm=model();return same||mm&&(JSON.stringify(mm.weekdays)+JSON.stringify((mm.exceptions||[]).map(function(e){return e.id;})))!==before;},5000);S.screen='plan';if(!chg)throw 'Die Anlage hat die Änderung nicht bestätigt';});}
/* ---------- Editor ---------- */
/* Startzeiten der Heizzeiten eines Tages, die [s,e) ueberschneiden (plus die bearbeitete Zeit ph). Die Anlage legt neue Zeiten sonst nur in freie Luecken. */
function ovl(m,d,s,e,ph){var w=(m.weekdays||[]).find(function(x){return x.weekday===d;}),out=[];(w&&w.phases||[]).forEach(function(p){if(p.value===m.defaultValue)return;var pe=p.endTime||86400;if((ph&&p.startTime===ph.startTime&&p.endTime===ph.endTime)||(p.startTime<e&&pe>s))out.push(p.startTime);});return out.filter(function(x,i){return out.indexOf(x)===i;});}
function openEditor(day,ph){var m=model();if(!m)return;var opts='';(m.states||[]).forEach(function(s,i){if(s&&i!==m.defaultValue)opts+='<option value="'+i+'"'+((ph?ph.value===i:i===comfort(m))?' selected':'')+'>'+esc(s.name)+'</option>';});
var dv=m.defaultValue,same=function(d){var w=m.weekdays.find(function(x){return x.weekday===d;});return !!(ph&&w&&(w.phases||[]).some(function(p){return p.value!==dv&&p.startTime===ph.startTime&&p.endTime===ph.endTime;}));},alls=[1,2,3,4,5,6,7].filter(same),sel=[day];
ED.innerHTML='<div class="sh"><h3>'+(ph?'Zeit ändern':'Heizzeit hinzufügen')+'</h3><div><div style="font-size:14px;color:#5c636a;margin-bottom:6px">Tage</div><div class="days">'+DN.map(function(n,i){return '<button data-d="'+(i+1)+'">'+n+'</button>';}).join('')+'</div>'+(ph&&alls.length>1?'<button class="all" id="hz2-all">Alle Tage mit '+hm(ph.startTime)+'–'+hm(ph.endTime)+' wählen ('+alls.length+')</button>':'')+'</div>'+
'<div class="r"><label>Von<input type="time" id="hz2-s" step="300" value="'+(ph?hm(ph.startTime):'06:00')+'"></label><label>Bis<input type="time" id="hz2-e" step="300" value="'+(ph?hm(ph.endTime%86400):'08:00')+'"></label></div>'+
'<label>Betrieb<select id="hz2-v">'+opts+'</select></label><div class="hint">Überschneidende Zeiten an den gewählten Tagen werden ersetzt.</div><div class="err" id="hz2-er"></div><div class="r">'+(ph?'<button class="del" id="hz2-del">Löschen</button>':'')+'<button id="hz2-cx">Abbrechen</button><button class="ok" id="hz2-ok">Speichern</button></div></div>';
ED.classList.add('open');
var upd=function(){ED.querySelectorAll('[data-d]').forEach(function(b){b.classList.toggle('sel',sel.indexOf(+b.getAttribute('data-d'))>=0);});var dl=ED.querySelector('#hz2-del'),nd=sel.filter(same).length;if(dl)dl.textContent=nd>1?'Löschen ('+nd+' Tage)':'Löschen';ED.querySelector('#hz2-ok').textContent=sel.length>1?'Speichern ('+sel.length+' Tage)':'Speichern';};
ED.querySelectorAll('[data-d]').forEach(function(b){b.onclick=function(){var d=+b.getAttribute('data-d'),i=sel.indexOf(d);if(i>=0){if(sel.length>1)sel.splice(i,1);}else sel.push(d);upd();};});
var ab=ED.querySelector('#hz2-all');if(ab)ab.onclick=function(){sel=alls.slice();upd();};
var close=function(){ED.classList.remove('open');ED.innerHTML='';};
ED.querySelector('#hz2-cx').onclick=close;ED.onclick=function(e){if(e.target===ED)close();};
var tsec=function(id){var v=(ED.querySelector(id).value||'').split(':');return v.length<2?NaN:(+v[0])*3600+(+v[1])*60;};
if(ph)ED.querySelector('#hz2-del').onclick=function(){var ds=sel.filter(same).sort();if(!ds.length){ED.querySelector('#hz2-er').textContent='An den gewählten Tagen gibt es diese Zeit nicht.';return;}close();planWrite('Lösche …',async function(id){for(var i=0;i<ds.length;i++){var d=ds[i];await call(function(err){wsc().deletePhaseForDay(id,d,ph.startTime,err);},function(){return noPh(dayOf(d),ph.startTime);});}await allDays(ds,function(o){return noPh(o,ph.startTime);});});};
ED.querySelector('#hz2-ok').onclick=function(){var s=tsec('#hz2-s'),e=tsec('#hz2-e'),v=+ED.querySelector('#hz2-v').value;if(e===0)e=86400;var same0=sel.every(function(d){return hasPh(dayOf(d),s,e,v);});if(isNaN(s)||isNaN(e)||e<=s){ED.querySelector('#hz2-er').textContent='Bitte gültige Zeiten wählen (Bis nach Von).';return;}close();
planWrite('Speichere …',async function(id,mm){var ds=sel.slice().sort();for(var i=0;i<ds.length;i++){var d=ds[i],rm=ovl(mm,d,s,e,ph&&same(d)?ph:null);for(var j=0;j<rm.length;j++){var st0=rm[j];await call(function(err){wsc().deletePhaseForDay(id,d,st0,err);},function(){return noPh(dayOf(d),st0);});}await call(function(err){wsc().setPhaseForDay(id,d,s,e,v,err);},function(){return hasPh(dayOf(d),s,e,v);});}await allDays(ds,function(o){return hasPh(o,s,e,v);});},same0);};
upd();}
/* ---------- Ganzen Tag auf andere Tage uebertragen ---------- */
/* Heizzeiten eines Tages, sortiert, direkt anschliessende gleiche Zeiten zusammengefasst (so sind zwei Tage vergleichbar). */
function dayPh(o){var dv=(model()||{}).defaultValue,out=[];(o&&o.phases||[]).filter(function(p){return p.value!==dv;}).map(function(p){return {s:p.startTime,e:p.endTime||86400,v:p.value};}).sort(function(a,b){return a.s-b.s;}).forEach(function(p){var l=out[out.length-1];if(l&&l.v===p.v&&p.s<=l.e)l.e=Math.max(l.e,p.e);else out.push(p);});return out;}
function isDay(d,ps){var o=dayOf(d);return !!o&&JSON.stringify(dayPh(o))===JSON.stringify(ps);}
async function setDay(id,d,ps){if(isDay(d,ps))return;var rm=ovl(model(),d,0,86400);
for(var i=0;i<rm.length;i++){var s0=rm[i];await call(function(err){wsc().deletePhaseForDay(id,d,s0,err);},function(){return noPh(dayOf(d),s0);});}
for(var j=0;j<ps.length;j++){var p=ps[j];await call(function(err){wsc().setPhaseForDay(id,d,p.s,p.e,p.v,err);},function(){return hasPh(dayOf(d),p.s,p.e,p.v);});}
if(!await until(function(){return isDay(d,ps);},3000))throw 'nicht bestätigt';}
/* Tag fuer Tag. Klappt ein Tag nicht, bekommt er seine alten Zeiten zurueck und es wird abgebrochen. */
function copyDay(from,ds,ps){var same=ds.every(function(d){return isDay(d,ps);});return planWrite('Übertrage …',async function(id){for(var i=0;i<ds.length;i++){var d=ds[i],old=dayPh(dayOf(d));S.busy='Übertrage auf '+DL[d-1]+(ds.length>1?' ('+(i+1)+' von '+ds.length+')':'')+' …';tick();
try{await setDay(id,d,ps);}catch(e){var back=1;try{await setDay(id,d,old);}catch(x){back=0;}throw DL[d-1]+(back?' blieb unverändert':': bitte Zeiten prüfen')+' ('+(e&&e.message||e)+').'+(i?' Übertragen: '+ds.slice(0,i).map(function(x){return DN[x-1];}).join(', ')+'.':'');}}
toast(DL[from-1]+' übertragen auf '+ds.map(function(x){return DN[x-1];}).join(', ')+'.');},same);}
function openCopy(from){var m=model(),src=dayOf(from);if(!m||!src)return;var ps=dayPh(src),oth=[1,2,3,4,5,6,7].filter(function(d){return d!==from;}),wd=oth.filter(function(d){return d<6;}),sel=[];
var list=ps.map(function(p){return '<span class="v'+p.v+'">'+hm(p.s)+'–'+hm(p.e)+(p.v===5?'':' · '+esc((m.states[p.v]||{}).name))+'</span>';}).join('');
ED.innerHTML='<div class="sh"><h3>'+DL[from-1]+' kopieren</h3><div class="ph">'+(list||'<span class="v2">Keine Heizzeiten</span>')+'</div><div><div style="font-size:14px;color:#5c636a;margin-bottom:6px">Auf diese Tage übertragen</div><div class="days">'+DN.map(function(n,i){return '<button data-d="'+(i+1)+'"'+(i+1===from?' disabled':'')+'>'+n+'</button>';}).join('')+'</div><div class="qk"><button class="all" data-q="wd">Mo–Fr</button><button class="all" data-q="all">Alle Tage</button></div></div>'+
'<div class="hint">'+(ps.length?'Die bisherigen Zeiten der gewählten Tage werden komplett ersetzt.':'Achtung: An den gewählten Tagen werden alle Heizzeiten gelöscht.')+'</div><div class="r"><button id="hz2-cx">Abbrechen</button><button class="ok" id="hz2-ok"></button></div></div>';
ED.classList.add('open');
var upd=function(){ED.querySelectorAll('[data-d]').forEach(function(b){b.classList.toggle('sel',sel.indexOf(+b.getAttribute('data-d'))>=0);});var ok=ED.querySelector('#hz2-ok');ok.disabled=!sel.length;ok.textContent=sel.length?'Übertragen ('+sel.length+')':'Übertragen';};
ED.querySelectorAll('[data-d]').forEach(function(b){b.onclick=function(){var d=+b.getAttribute('data-d'),i=sel.indexOf(d);if(i>=0)sel.splice(i,1);else sel.push(d);upd();};});
ED.querySelectorAll('[data-q]').forEach(function(b){b.onclick=function(){sel=(b.getAttribute('data-q')==='wd'?wd:oth).slice();upd();};});
var close=function(){ED.classList.remove('open');ED.innerHTML='';};
ED.querySelector('#hz2-cx').onclick=close;ED.onclick=function(e){if(e.target===ED)close();};
ED.querySelector('#hz2-ok').onclick=function(){if(!sel.length)return;var ds=sel.slice().sort();close();copyDay(from,ds,ps);};
upd();}
/* ---------- Verlauf ---------- */
var TRP='35652609:',TRM={'OG Schlafzimm T&K':'83886111','OG Kinderzimmer1':'83886101','OG Kind 2 Gäste':'83886102','OG Badezimmer':'83886109','Wohnen Essen':'83886113','EG Badezimmer':'83886108'};
function tlog(id,st,en,rb){return new Promise(function(res,rej){var d=0;wsc().getTrendLog({trendId:id,startTime:st,endTime:en,maxNrOfLogEntries:0,refreshLogBuffer:rb},function(r){if(!d){d=1;res(r||[]);}},function(e){if(!d){d=1;rej('Fehlercode '+e);}return true;});setTimeout(function(){if(!d){d=1;res([]);}},12000);});}
async function openTrend(room,days){var rooms=ORDER.filter(function(r){return TRM[r];});room=room&&TRM[room]?room:(S.trRoom||rooms[0]);days=days||S.trDays||1;await run('Lade Verlauf …',async function(){var id=TRP+TRM[room],nl=Math.floor(Date.now()/1000)-new Date().getTimezoneOffset()*60,st=nl-days*86400,r;try{await tlog(id,st,nl+3600,true);}catch(e){}await W(2000);r=await tlog(id,st,nl+3600,false);if(r.length&&r[r.length-1].timeStamp<nl-7200){await W(2000);r=await tlog(id,st,nl+3600,false);}S.tr={room:room,days:days,pts:r.filter(function(x){return x.timeStamp>=st;}).map(function(x){return {t:x.timeStamp,v:+x.value};}).filter(function(p){return !isNaN(p.v);})};S.trRoom=room;S.trDays=days;S.screen='trend';R.scrollTop=0;});}
var CH=null,TSK='',TSL=0;
function svgChart(pts,days){CH=null;if(pts.length<2)return '<div class="muted">Keine Daten in diesem Zeitraum.</div>';var F=2,PW=330*F,AX=36,H0=260,T=46,B=40,Rr=12,t0=pts[0].t,t1=pts[pts.length-1].t,vs=pts.map(function(p){return p.v;}),mn=Math.floor(Math.min.apply(null,vs)-0.5),mx=Math.ceil(Math.max.apply(null,vs)+0.5);if(t1<=t0)t1=t0+1;if(mx<=mn)mx=mn+1;
var X=function(t){return 6+(t-t0)/(t1-t0)*(PW-6-Rr);},Y=function(v){return T+(mx-v)/(mx-mn)*(H0-T-B);},yb=H0-B,o='',ax='';
var minor=days<=1?3600:days<=7?6*3600:86400,major=days<=1?2*3600:86400;
var ys=mx-mn<=6?1:2;for(var y=mn;y<=mx;y+=ys){var yy=Y(y).toFixed(1);o+='<line x1="0" x2="'+PW+'" y1="'+yy+'" y2="'+yy+'" stroke="#e3e7ec" stroke-width="1"/>';ax+='<text x="'+(AX-6)+'" y="'+(Y(y)+4).toFixed(1)+'" text-anchor="end" font-size="11" fill="#4a5056">'+y+'°</text>';}
for(var t=Math.ceil(t0/minor)*minor;t<=t1;t+=minor){var dt=new Date(t*1000),mid=t%86400===0,maj=days>7?dt.getUTCDay()===1&&mid:t%major===0,x=X(t).toFixed(1),col=mid&&days<=7?'#aab3bf':maj?'#d3d9e0':'#edf0f4';
o+='<line x1="'+x+'" x2="'+x+'" y1="'+T+'" y2="'+yb+'" stroke="'+col+'" stroke-width="'+(mid&&days<=7?1.5:1)+'"/>';
if(maj||(days>7&&mid)){var dd=DN[(dt.getUTCDay()+6)%7]+' '+dt.getUTCDate()+'.'+(dt.getUTCMonth()+1)+'.',r1=days<=1?('0'+dt.getUTCHours()).slice(-2)+':00':days<=7?DN[(dt.getUTCDay()+6)%7]:dt.getUTCDate()+'.',r2=days<=1?(mid?dd:''):days<=7?dt.getUTCDate()+'.'+(dt.getUTCMonth()+1)+'.':(maj?DN[0]:'');
o+='<text x="'+x+'" y="'+(yb+16)+'" text-anchor="middle" font-size="11" fill="#4a5056">'+r1+'</text>'+(r2?'<text x="'+x+'" y="'+(yb+31)+'" text-anchor="middle" font-size="10" font-weight="700" fill="#4a5056">'+r2+'</text>':'');}}
var d=pts.map(function(p,i){return (i?'L':'M')+X(p.t).toFixed(1)+','+Y(p.v).toFixed(1);}).join(''),lp=pts[pts.length-1];
o+='<path d="'+d+'L'+X(t1).toFixed(1)+','+yb+'L'+X(t0).toFixed(1)+','+yb+'Z" fill="rgba(14,165,233,.10)"/><path d="'+d+'" fill="none" stroke="#0ea5e9" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>';
o+='<circle cx="'+X(lp.t).toFixed(1)+'" cy="'+Y(lp.v).toFixed(1)+'" r="4" fill="#0ea5e9" stroke="#fff" stroke-width="2"/>';
o+='<line class="xh" x1="0" x2="0" y1="'+T+'" y2="'+yb+'" stroke="#1f2328" stroke-width="1" style="visibility:hidden"/><circle class="xd" cx="0" cy="0" r="5" fill="#0ea5e9" stroke="#fff" stroke-width="2" style="visibility:hidden"/>';
CH={pts:pts,PW:PW,X:X,Y:Y,key:t0+'-'+t1+'-'+days,t0:t0,t1:t1};
return '<div class="tcw"><svg class="tax" viewBox="0 0 '+AX+' '+H0+'" aria-hidden="true">'+ax+'</svg><div class="tsc"><div class="tin" style="width:'+(F*100)+'%"><svg class="tpl" viewBox="0 0 '+PW+' '+H0+'" role="img" aria-label="Temperaturverlauf">'+o+'</svg><div class="ttip" style="display:none"></div></div></div></div>';}
function bindChart(){var tc=R.querySelector('.tcw');if(!tc||!CH)return;var sv=tc.querySelector('.tpl'),sc=tc.querySelector('.tsc'),xh=sv.querySelector('.xh'),xd=sv.querySelector('.xd'),tt=tc.querySelector('.ttip');
if(CH.key!==TSK){TSK=CH.key;TSL=sc.scrollWidth;}sc.scrollLeft=TSL;sc.addEventListener('scroll',function(){TSL=sc.scrollLeft;},{passive:true});
var mv=function(ev){var r=sv.getBoundingClientRect(),sx=(ev.clientX-r.left)/r.width*CH.PW,best=CH.pts[0],bd=1e18;CH.pts.forEach(function(p){var q=Math.abs(CH.X(p.t)-sx);if(q<bd){bd=q;best=p;}});
var px=CH.X(best.t),py=CH.Y(best.v),dt=new Date(best.t*1000);xh.setAttribute('x1',px);xh.setAttribute('x2',px);xh.style.visibility='visible';xd.setAttribute('cx',px);xd.setAttribute('cy',py);xd.style.visibility='visible';
tt.textContent='';var b=D.createElement('b');b.textContent=best.v.toFixed(1).replace('.',',')+' °C';var sm=D.createElement('span');sm.textContent=DN[(dt.getUTCDay()+6)%7]+' '+dt.getUTCDate()+'.'+(dt.getUTCMonth()+1)+'. · '+('0'+dt.getUTCHours()).slice(-2)+':'+('0'+dt.getUTCMinutes()).slice(-2)+' Uhr';tt.appendChild(b);tt.appendChild(sm);tt.style.display='flex';
var lx=px/CH.PW*r.width;tt.style.left=Math.max(2,Math.min(r.width-tt.offsetWidth-2,lx-tt.offsetWidth/2))+'px';};
sv.addEventListener('click',mv);sv.addEventListener('mousemove',mv);}
function trendView(){var tr=S.tr;if(!tr)return {h:'<div class="muted">Lade Verlauf …</div>',title:'Verlauf',back:true};var rooms=ORDER.filter(function(r){return TRM[r];}),pts=tr.pts,vs=pts.map(function(p){return p.v;}),f=function(x){return x.toFixed(1).replace('.',',');};
var h='<div style="padding:0 12px"><select id="hz2-trr" class="rsel">'+rooms.map(function(r){return '<option value="'+esc(r)+'"'+(r===tr.room?' selected':'')+'>'+esc(nm(r))+'</option>';}).join('')+'</select></div>';
h+='<div class="seg">'+[[1,'24 Std'],[7,'7 Tage'],[30,'30 Tage']].map(function(x){return '<button data-a="trd" data-d="'+x[0]+'"'+(tr.days===x[0]?' class="sel"':'')+'>'+x[1]+'</button>';}).join('')+'</div>';
h+='<div class="card tchart">'+(vs.length?'<div class="tstat"><span>Zuletzt '+f(vs[vs.length-1])+' °C</span><span>Min '+f(Math.min.apply(null,vs))+'</span><span>Max '+f(Math.max.apply(null,vs))+'</span><span>Ø '+f(vs.reduce(function(s,x){return s+x;},0)/vs.length)+'</span></div>':'')+svgChart(pts,tr.days)+'</div>';
h+='<div class="lbl" style="margin:8px 16px">Raumtemperatur, stündlich aufgezeichnet. Zum Ablesen auf die Kurve tippen oder darüber wischen.</div>';
return {h:h,title:'Verlauf',back:true};}
/* ---------- Rendering ---------- */
function sheets(){var dl=[].slice.call(D.querySelectorAll('.ui-widget-dialog')).filter(function(d){return vis(d)&&!R.contains(d);});dl.forEach(function(d){d.classList.add('hz2-sheet');});
var pw=[].slice.call(D.querySelectorAll('input[type=password]')).filter(function(x){return vis(x)&&!ED.contains(x);})[0];if(pw){var c=pw;while(c&&c!==D.body&&![].some.call(c.querySelectorAll('a,button,input[type=button]'),function(b){return vis(b)&&/^\s*OK\s*$/i.test(b.textContent||b.value||'');}))c=c.parentElement;if(c&&c!==D.body){c.classList.add('hz2-sheet');dl.push(c);}}
dl.forEach(function(d){for(var p=d.parentElement;p&&p!==D.body;p=p.parentElement)if(getComputedStyle(p).zIndex!=='auto')p.classList.add('hz2-lift');});
D.querySelectorAll('.selection-whole-list').forEach(function(l){l.classList.toggle('hz2-list',vis(l));});H.classList.toggle('hz2-dlg',dl.length>0&&!S.busy);}
function sw(on,attr,big,ex){return '<button class="sw '+(on?'on':'off')+(big?' big-sw':'')+'" '+attr+' aria-pressed="'+on+'">'+(big?'<span style="text-align:left"><span class="lbl" style="display:block;color:inherit">Heizung</span><span style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><span style="font-size:20px">'+(on?'AN':'AUS')+'</span>'+(ex||'')+'</span></span>':(on?'AN':'AUS'))+'<span class="trk"><i></i></span></button>';}
function row(o,i){return '<div class="row" data-i="'+i+'"><span class="nm">'+esc(dn(o.d)||'Wert')+(o.h?' <span class="badge hand">Hand</span>':'')+'</span><span class="pill '+(isOn(o.v)?'on':'')+'">'+esc(tr(o.v))+'</span><span class="chev">›</span></div>';}
/* ---------- Licht: LED-Leisten ueber Bluetooth. Nur in der Android-App (window.HzBle). ---------- */
function leds(){try{return JSON.parse(localStorage.getItem('hz2_leds')||'[]')||[];}catch(e){return [];}}
function saveLeds(l){try{localStorage.setItem('hz2_leds',JSON.stringify(l));}catch(e){}}
function setLed(addr,o){var l=leds();l.forEach(function(x){if(x.a===addr)for(var k in o)x[k]=o[k];});saveLeds(l);}
function hx(n){return ('0'+Math.max(0,Math.min(255,Math.round(n))).toString(16)).slice(-2);}
/* "elk" = duoCo Strip, "bx" = BanlanX (SP642E, warm/kalt-weiss) */
var LED={elk:{on:function(){return ['7e0404f00001ff00ef'];},off:function(){return ['7e0404000000ff00ef'];},br:function(p){return ['7e0001'+hx(p)+'ffff0000ef'];},col:function(c){return ['7e000503'+c+'10ef'];}},
bx:{on:function(){return ['53500001000101'];},off:function(){return ['53500001000100'];},br:function(p){return ['5353000100020201','53510001000201'+hx(p*2.55)];},cct:function(w){return ['5353000100020201','536100010002'+hx((100-w)*2.55)+hx(w*2.55)];}}};
var LCOL=[['ff0000','Rot'],['0000ff','Blau'],['ff7a00','Orange'],['a000ff','Lila'],['ffd000','Gelb'],['ff0080','Pink'],['00ff00','Grün'],['ffffff','Weiß'],['00c8ff','Türkis'],['ff8c32','Warmweiß'],['ff3000','Feuerrot'],['0050ff','Königsblau'],['ff5000','Mandarine'],['6000ff','Violett'],['ffa000','Bernstein'],['ff00ff','Magenta'],['80ff00','Limette'],['ff40a0','Rosa'],['00ff80','Mint'],['ffb46b','Kerzenlicht'],['00ffd0','Aqua'],['ff6060','Koralle'],['00ffff','Cyan'],['ff9070','Pfirsich'],['0090ff','Himmelblau'],['c060ff','Flieder'],['2000c0','Nachtblau'],['ff0040','Himbeere'],['40ff40','Hellgrün'],['c8dcff','Kaltweiß']];
var ledJobs={},ledSeq=0;
function ledSend(d,cmds,apply,cb){var id=++ledSeq;S.ledBusy=S.ledBusy||{};S.ledBusy[d.a]=id;last='';
var end=function(err){if(!ledJobs[id])return;delete ledJobs[id];clearTimeout(tm);if(S.ledBusy[d.a]===id)delete S.ledBusy[d.a];if(err)toast('Hat nicht geklappt: '+d.name+': '+err);else setLed(d.a,apply);if(cb)cb(err);last='';tick();};
ledJobs[id]=end;var tm=setTimeout(function(){end('Keine Antwort per Bluetooth.');},25000);
try{window.HzBle.send(id,d.a,d.t,cmds.join(','));}catch(e){end('Bluetooth geht in dieser App nicht.');}tick();}
window.__hzBle={done:function(id,err){if(ledJobs[id])ledJobs[id](err);},found:function(list,err){if(S.ledScan)ledList(list,err);}};
function edClose(){S.ledScan=0;ED.classList.remove('open');ED.innerHTML='';}
function edShow(h){ED.innerHTML='<div class="sh">'+h+'</div>';ED.classList.add('open');ED.onclick=function(e){if(e.target===ED)edClose();};var cx=ED.querySelector('#hz2-cx');if(cx)cx.onclick=edClose;}
function ledScan(){S.ledScan=1;edShow('<h3>LED suchen …</h3><div class="hint">Dauert etwa 7 Sekunden. Die LED-Leisten brauchen Strom, die Apps BanlanX und duoCo müssen geschlossen sein.</div><div class="r"><button id="hz2-cx">Abbrechen</button></div>');window.HzBle.scan();}
function ledList(list,err){var have=leds().map(function(x){return x.a;}),f=(list||[]).filter(function(x){return have.indexOf(x.a)<0;}).sort(function(a,b){return b.r-a.r;});
edShow('<h3>'+(f.length?'LED auswählen':'Nichts gefunden')+'</h3>'+(err?'<div class="err">'+esc(err)+'</div>':'')+(f.length?'<div class="hint">Die nächste steht oben.</div>'+f.map(function(x,i){return '<button class="all" data-f="'+i+'">'+esc(x.n)+' · '+(x.t==='bx'?'BanlanX':'duoCo')+' · '+esc(x.a.slice(-5))+'</button>';}).join(''):'<div class="hint">Ist die Leiste eingeschaltet und die andere LED-App geschlossen?</div>')+'<div class="r"><button id="hz2-cx">Schließen</button><button class="ok" id="hz2-again">Neu suchen</button></div>');
ED.querySelector('#hz2-again').onclick=ledScan;ED.querySelectorAll('[data-f]').forEach(function(b){b.onclick=function(){var x=f[+b.getAttribute('data-f')],l=leds();l.push({a:x.a,t:x.t,name:'LED Leiste '+(l.length+1),on:false,br:80,w:50,col:'ffffff'});saveLeds(l);edClose();last='';tick();};});}
var PWR='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M12 3v8"/><path d="M6.3 6.8a8 8 0 1 0 11.4 0"/></svg>';
function ledCol(d){return d.t==='elk'&&d.col!=='ffffff'?'#'+d.col:'#ffc53d';}
function ledCur(){return leds().find(function(x){return x.a===S.ledA;});}
function ledState(d){return (S.ledBusy||{})[d.a]&&!S.sliding?'…':d.on?'An · '+d.br+' %':'Aus';}
/* Startseite: eine Kachel je Leiste, ganz oben. */
function ledView(){if(!window.HzBle)return '';var l=leds(),h='<div class="lhead"><h2>Licht</h2>'+(l.length>1?'<button data-a="ledall" data-v="1">Alle an</button><button data-a="ledall" data-v="0">Alle aus</button>':'')+'<button data-a="ledadd" aria-label="LED hinzufügen">＋</button></div>';
if(!l.length)return h;
return h+'<div class="dgrid lgrid">'+l.map(function(d,i){var c=ledCol(d);return '<div class="dt lt2'+(d.on?' on':'')+'" style="--c:'+c+'" data-a="ledopen" data-r="'+i+'"><button class="pw" data-a="ledon" data-r="'+i+'" aria-pressed="'+!!d.on+'" aria-label="'+esc(d.name)+(d.on?' ausschalten':' einschalten')+'">'+PWR+'</button><span class="ic">💡</span><div class="dn">'+esc(d.name)+'</div><div class="ds">'+ledState(d)+'</div></div>';}).join('')+'</div>';}
function bar(i,k,v,min,label,txt){return '<div class="sl '+k+'"><div class="slh"><b>'+label+'</b><span data-t="'+k+'">'+txt+'</span></div><input type="range" min="'+min+'" max="100" step="1" value="'+v+'" data-l="'+k+'" data-r="'+i+'" style="--p:'+(v-min)/(100-min)*100+'%" aria-label="'+label+'"></div>';}
function wtxt(v){return v<35?'Kalt':v>65?'Warm':'Neutral';}
/* Seite einer Leiste. */
function ledPage(){var l=leds(),i=l.findIndex(function(x){return x.a===S.ledA;}),d=l[i];if(!d){S.screen='main';return {h:'',title:'Heizung',back:false};}
var h='<div class="card lp" style="--c:'+ledCol(d)+'">'+bar(i,'br',d.br,1,'Helligkeit',d.br+' %')+(d.t==='bx'?bar(i,'w',d.w,0,'Lichtfarbe',wtxt(d.w)):'<div class="lswl">Farbe<small>‹ wischen für mehr ›</small></div><div class="lsw">'+LCOL.map(function(c){return '<button data-a="ledcol" data-r="'+i+'" data-c="'+c[0]+'" aria-label="'+c[1]+'" style="background:#'+c[0]+'"'+(d.col===c[0]?' class="sel"':'')+'></button>';}).join('')+'</div>')+
'<button class="lpw'+(d.on?' on':'')+'" data-a="ledon" data-r="'+i+'" aria-pressed="'+!!d.on+'">'+PWR+'<span>'+((S.ledBusy||{})[d.a]&&!S.sliding?'…':d.on?'Ausschalten':'Einschalten')+'</span></button></div>';
h+='<div class="card"><div class="lbl">Name</div><div class="nmr"><input id="hz2-nm" maxlength="30" value="'+esc(d.name)+'" autocomplete="off"><button data-a="ledname">Speichern</button></div></div>';
h+='<div class="ohint"><button data-a="leddel">Diese LED entfernen</button></div>';
return {h:h,title:d.name,back:true};}
/* Regler: sendet schon beim Ziehen, immer nur einen Befehl gleichzeitig und danach den neuesten Wert. */
var live={};
function ledDrag(d,k,v){var q=live[d.a]=live[d.a]||{next:null,busy:0,mode:0};q.next={k:k,v:v};var o={};o[k]=v;setLed(d.a,o);
if(q.busy)return;(function go(){var n=q.next;if(!n){q.busy=0;return;}q.next=null;q.busy=1;var c=LED[d.t][n.k==='br'?'br':'cct'](n.v);
if(d.t==='bx'){if(Date.now()-q.mode<3000)c=c.slice(1);q.mode=Date.now();}
ledSend(d,c,{},function(err){if(err){q.next=null;q.mode=0;}setTimeout(go,40);});})();}
function ledAct(a,t){if(a==='ledadd')return ledScan();var l=leds();
if(a==='ledall'){var v=t.getAttribute('data-v')==='1';l.forEach(function(d){ledSend(d,LED[d.t][v?'on':'off'](),{on:v});});return;}
if(a==='ledname'){var d0=ledCur(),nv=R.querySelector('#hz2-nm').value.trim();if(d0&&nv){setLed(d0.a,{name:nv});R.querySelector('#hz2-nm').blur();toast('Name gespeichert.');}return;}
if(a==='leddel'){var d1=ledCur();if(d1&&window.confirm(d1.name+' entfernen?')){saveLeds(l.filter(function(x){return x.a!==d1.a;}));S.screen='main';last='';tick();}return;}
var d=l[+t.getAttribute('data-r')];if(!d)return;
if(a==='ledopen'){S.colX=0;S.ledA=d.a;S.screen='led';last='';tick();R.scrollTop=0;return;}
if(a==='ledon'){var on=!d.on;return ledSend(d,LED[d.t][on?'on':'off'](),{on:on});}
if(a==='ledcol'){var c=t.getAttribute('data-c');return ledSend(d,LED.elk.on().concat(LED.elk.col(c)),{col:c,on:true});}}
function ledInput(e){var t=e.target,k=t.getAttribute&&t.getAttribute('data-l');if(!k)return;S.sliding=Date.now();var d=leds()[+t.getAttribute('data-r')],v=+t.value;if(!d)return;
t.style.setProperty('--p',(v-t.min)/(100-t.min)*100+'%');var x=R.querySelector('[data-t="'+k+'"]');if(x)x.textContent=k==='br'?v+' %':wtxt(v);ledDrag(d,k,v);}
R.addEventListener('input',ledInput);
R.addEventListener('input',function(e){var t=e.target,k=t.getAttribute&&t.getAttribute('data-look');if(!k)return;S.sliding=Date.now();var l=look();l[H.classList.contains('hz2-dk')?'dark':'light'][k]=t.value/100;saveLook(l);var x=R.querySelector('[data-lv="'+k+'"]');if(x)x.textContent=t.value+' %';});
R.addEventListener('change',function(e){if(e.target.getAttribute&&e.target.getAttribute('data-look')){S.sliding=0;last='';tick();}});
R.addEventListener('change',function(e){if(e.target.getAttribute&&e.target.getAttribute('data-l')){S.sliding=0;last='';tick();}});
R.addEventListener('pointerdown',function(e){if(e.target.getAttribute&&e.target.getAttribute('data-l'))S.sliding=Date.now();});
['pointerup','pointercancel','touchend'].forEach(function(n){window.addEventListener(n,function(){if(S.sliding)setTimeout(function(){S.sliding=0;},300);});});
function mainView(){var a=widgets();a=a.some(function(o){return !o.d;})?pair(a):a;cur=a;var h='',ro=function(o){return o.t==='R'||(o.t==='C'&&isNum(o.v)&&!isTemp(o.v));};
var rooms=osort(a.filter(function(o){return o.t==='L'&&HIDE.indexOf(o.d)<0;}),'r',function(o){return ordr(o.d);});S.rooms=rooms.map(function(o){return o.d;});
var info=osort(a.filter(function(o){return o.t!=='L'&&ro(o)&&o.d&&!/mieter/i.test(o.d);}),'c',function(o){return cord(o.d);});
if(info.length)h+='<div class="chips" data-g="c">'+info.map(function(o){var k=chipK(o.d);return '<div class="chip '+k[0]+'" data-k="'+esc(o.d)+'"><span class="ce">'+k[1]+'</span><span>'+esc(cnm(o.d))+'<b>'+esc(tr(o.v))+'</b></span></div>';}).join('')+'</div>';
h+=ledView();
var lt=a.find(function(o){return o.t==='C'&&/haust(ü|ue)re? licht/i.test(o.d||'');}),hx='';if(lt){var lon=isOn(lt.v);hx='<button class="hl'+(lon?' on':'')+'" data-a="light" aria-pressed="'+lon+'" aria-label="Eingangslicht '+(lon?'ausschalten':'einschalten')+'">💡 '+(lon?'An':'Aus')+'</button>';}
h+='<h2>Räume</h2><div class="rgrid" data-g="r">'+rooms.map(function(o,i){var names=MAP[o.d]||[],live=a.filter(function(x){return x.t==='C'&&names.indexOf(x.d)>=0;}),s=live.length&&live.length>=names.length?hstate(live):(cache[o.d]&&Date.now()-cache[o.d].t<1800000?cache[o.d]:{on:false,hand:false,unk:true}),bl=boostLeft(o.d),k=rcls(o.d,o.e);
var st=bl?'Kurz heizen · noch '+bl+' min':s.unk?(o.v||'…'):(s.on?'Heizt':'Aus')+(s.hand?' · von Hand':'');
return '<div class="rt '+k+(s.on?' heat':'')+'" data-k="'+esc(o.d)+'"><div class="tap" data-a="room" data-r="'+i+'"><div class="top"><span class="ic">'+icon(o.d)+'</span><span class="more">›</span></div><div class="rn">'+esc(nm(o.d))+'</div><div class="deg">'+(o.e?tmp(o.e):'–')+'</div><div class="st">'+(bl||s.on?'🔥 ':s.hand?'✋ ':'')+esc(st)+'</div></div><button class="tg '+(s.on?'on':'off')+'" data-a="tt" data-r="'+i+'" aria-pressed="'+s.on+'"><span>'+(s.on?'AN':'AUS')+'</span><span class="trk"><i></i></span></button>'+(names.length?(bl?'<button class="kh run" data-a="qs" data-r="'+i+'">Stoppen</button>':'<button class="kh" data-a="qb" data-r="'+i+'">🔥 Kurz heizen</button>'):'')+'</div>';}).join('')+'</div>';
fanSee('',a);var fk=fan&&Date.now()-fan.t<1800000,fon=!!fk&&isOn(fan.v),fh=fan?'<div class="dt'+(fon?' on':'')+'" data-a="fan" role="button" aria-pressed="'+fon+'"><span class="ic">🌀</span><div class="dn">Lüfter</div><div class="ds">'+(fk?esc(tr(fan.v))+(fan.h?' · Hand':''):'…')+'</div></div>':'';
var dev=a.filter(function(o){return o.t==='C'&&!ro(o)&&o.d&&!(fan&&!fan.room&&o.d===fan.d)&&ALLH.indexOf(o.d)<0&&!/haust(ü|ue)re? licht/i.test(o.d);}),seen={};dev=osort(dev.filter(function(o){if(seen[o.d])return false;seen[o.d]=1;return true;}),'d',function(o){return a.indexOf(o);});
if(dev.length||fh)h+='<h2>Weitere Geräte</h2><div class="dgrid small" data-g="d">'+dev.map(function(o){var on=isOn(o.v);return '<div class="dt'+(on?' on':'')+'" data-k="'+esc(o.d)+'" data-i="'+a.indexOf(o)+'"><span class="ic">'+dico(o.d)+'</span><div class="dn">'+esc(o.d)+'</div><div class="ds">'+esc(tr(o.v))+(o.h?' · Hand':'')+'</div></div>';}).join('')+fh+'</div>';
h+='<div class="plan" data-a="plan"><span class="pi"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"></rect><path d="M3 10h18M8 3v4M16 3v4"></path></svg></span><span style="flex:1"><b>Zeitplan</b><small>Wochenprogramm &amp; Ausnahmen</small></span><span class="chev" style="color:#fff">›</span></div>';
var oz=ords();h+=(oz.r||oz.d||oz.c)?'<div class="ohint"><button data-a="ordreset">Reihenfolge zurücksetzen</button></div>':'<div class="ohint">Tipp: Kachel lange drücken, um die Reihenfolge zu ändern. Oben nach unten ziehen aktualisiert.</div>';
var cz=creds();if(cz)h+='<div class="lbl" style="text-align:center;margin-top:18px">Gespeichert: Standort '+(cz.ln&&cz.lp?'✓':'–')+' · Benutzer '+(cz.un&&cz.up?'✓':'–')+'</div><button class="forget" style="margin-top:6px" data-a="forget">Gespeicherten Zugang löschen</button>';
h+='<div class="ver">Version '+VER+(S.tmL?'<br>'+tmTxt():'')+'</div>';
return {h:h,title:S.edit?'Anordnen':'Heizung',back:false,hx:hx,edit:!!S.edit};}
function roomView(){var a=widgets(),room=S.room;cur=a;fanSee(room,a);var temp=a.find(function(o){return o.t==='R'&&isTemp(o.v)&&/temp/i.test(o.d)&&!/soll/i.test(o.d);})||a.find(function(o){return o.t==='R'&&isTemp(o.v);});
var mode=a.find(function(o){return o.t==='C'&&o.d===room;}),hs=heaters(room,a),s=hstate(hs);if(hs.length){var pc=cache[room];cache[room]=s;if(!pc||pc.on!==s.on||pc.hand!==s.hand||Date.now()-pc.t>60000)saveCache();}var bl=boostLeft(room),b=boosts()[room];
var ko=a.find(function(o){return /sollwertkor/i.test(o.d);}),kt=a.find(function(o){return /tag komfort/i.test(o.d);}),kv=ko?parseFloat(ko.v):NaN,tv=kt?parseFloat(kt.v):NaN,f1=function(x){return (x<0?'−':'')+Math.abs(x).toFixed(1).replace('.',',');},corr=isNaN(kv)||Math.abs(kv)<0.5?'':'<span class="cp">🎚️ '+(kv>0?'+':'')+f1(kv)+'°</span>';var tk=rcls(room,temp&&temp.v);var h='<div class="card hero '+tk+(s.on?' heat':'')+'" style="margin-top:4px"><div class="hrow"><span class="ic big" data-a="pic">'+icon(room)+'</span><div style="flex:1"><div class="lbl">Raumtemperatur'+(s.on?' · 🔥 heizt':'')+'</div><div class="big '+(temp?tc(temp.v):'')+'">'+(temp?tmp(temp.v):'–')+'</div></div></div><div class="pics"><button class="lnk" data-a="pic">Bild ändern</button>'+(imgs()[room]?'<button class="lnk" data-a="picdel">Bild entfernen</button>':'')+'<button class="lnk" data-a="col">'+(S.colOpen?'Fertig':'Farbe ändern')+'</button></div>'+(S.colOpen?'<div class="sws">'+SWS.map(function(x){return '<button class="'+x[0]+(tk===x[0]?' sel':'')+'" data-a="setcol" data-c="'+x[0]+'" aria-label="'+x[1]+'" title="'+x[1]+'"></button>';}).join('')+(cols()[room]?'<button class="std" data-a="setcol" data-c="">Standard</button>':'')+'</div>':'')+(hs.length?sw(s.on,'data-a="rt"',true,(bl?'<span class="cp">🔥 bis '+hm(b.end)+'</span>':s.hand?'<span class="cp hd">✋ Hand</span>':mode&&mode.h?'<span class="cp hd">✋ Betriebsart</span>':'<span class="cp">Zeitplan</span>')+corr):'<div class="note">Kein Heizpanel gefunden.</div>')+
(s.hand?'<div class="pics"><button class="lnk" data-a="auto">✋ Zurück auf Automatik</button></div>':'')+'</div>';
h+='<div class="card boost"><div><div style="font-size:17px;font-weight:700">🔥 Kurz heizen</div><div class="lbl">Danach wieder nach Zeitplan</div></div>';
if(bl)h+='<div class="run"><div style="flex:1"><div style="font-size:17px;font-weight:700">Heizt bis '+hm(b.end)+' Uhr</div><div style="font-size:13px">noch '+bl+' min</div></div><button data-a="bstop" style="color:#b33e0b;font-weight:700">Stoppen</button></div>';
else if(s.handOff)h+='<div class="note">Von Hand auf AUS fixiert. Für Kurz heizen zuerst oben auf „Automatik“ tippen.</div>';
else{var n=now(),end=Math.min(n.sec+S.mins*60,86400);h+='<div class="step"><button data-a="bm" aria-label="15 Minuten weniger">−</button><div><b>'+S.mins+'</b><span class="lbl">Minuten</span></div><button data-a="bp" aria-label="15 Minuten mehr">+</button></div><button class="go" data-a="bgo">Starten · bis '+hm(end)+' Uhr</button>';}
var tcard='';if(TRM[room]&&!S.rtrOpen){tcard='<div class="list plink tlink" style="margin-top:10px"><div class="row" data-a="rtopen"><span class="nm" style="font-weight:600">📈 Verlauf</span><span class="chev">›</span></div></div>';}else if(TRM[room]){var rr=S.rtr&&S.rtr.room===room?S.rtr:null,rd=rr?rr.days:(S.rtrDays||1),pv=rr?rr.pts.map(function(p){return p.v;}):[],f2=function(x){return x.toFixed(1).replace('.',',');};tcard='<div class="card tchart'+(S.rtrL?' ld':'')+'"><div style="display:flex;align-items:center;justify-content:space-between"><span style="font-size:17px;font-weight:700">📈 Verlauf</span><button class="lnk" data-a="rtclose">Schließen</button></div><div class="seg in">'+[[1,'24 Std'],[7,'7 Tage'],[30,'30 Tage']].map(function(x){return '<button data-a="rtd" data-d="'+x[0]+'"'+(rd===x[0]?' class="sel"':'')+'>'+x[1]+'</button>';}).join('')+'</div>'+(rr?(pv.length?'<div class="tstat"><span>Min '+f2(Math.min.apply(null,pv))+' °C</span><span>Max '+f2(Math.max.apply(null,pv))+' °C</span><span>Ø '+f2(pv.reduce(function(s,x){return s+x;},0)/pv.length)+' °C</span></div>':'')+svgChart(rr.pts,rr.days)+'<div class="lbl">← Wischen für frühere Stunden · Tippen zum Ablesen</div>':'<div class="muted">Lade Verlauf …</div>')+'</div>';}
h+='</div>'+tcard+'<div class="list plink" style="margin-top:10px"><div class="row" data-a="plan"><span class="nm" style="font-weight:600;display:flex;align-items:center;gap:10px"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"></rect><path d="M3 10h18M8 3v4M16 3v4"></path></svg>Zeitplan dieses Raums</span><span class="chev">›</span></div></div>';
var other=a.filter(function(o){return o.t==='C'&&!isNum(o.v)&&o.v!=='#COM'&&o!==mode&&hs.indexOf(o)<0&&!/freigabe/i.test(o.d);});
h+='<h2>Status</h2><div class="list stl">'+other.map(function(o){return row(o,a.indexOf(o));}).join('')+(mode?'<div class="row" data-i="'+a.indexOf(mode)+'"><span class="nm">Betriebsart<span class="sub">'+esc(mode.v)+'</span></span><span class="chev">›</span></div>':'')+'</div>';
return {h:h,title:nm(room),back:true};}
function planView(){var m=model();if(!m||!m.weekdays)return {h:'<div class="muted">Lade Zeitplan …</div>',title:'Zeitplan',back:true};var dv=m.defaultValue,names=(m.states||[]).map(function(s){return s?s.name:'';});
var h='<div class="swipe"><b>'+esc(nm(S.planRoom))+'</b><div class="dots">'+S.rooms.map(function(r){return '<i'+(r===S.planRoom?' class="sel"':'')+'></i>';}).join('')+'</div><small>‹ Wischen für andere Räume ›</small></div>';
h+='<div style="margin:8px 16px 0" class="lbl">Jetzt: <b style="color:#1f2328">'+esc(m.presentValue)+'</b> · Tippe auf eine Zeit zum Ändern</div>';
h+='<h2>Woche</h2><div class="list wk">'+m.weekdays.map(function(w){var ps=(w.phases||[]).filter(function(p){return p.value!==dv;});
return '<div class="day"><div class="dh"><b>'+DN[w.weekday-1]+'</b><div class="bar">'+ps.map(function(p){return '<i class="v'+p.value+'" style="left:'+(p.startTime/864)+'%;width:'+((p.endTime-p.startTime)/864)+'%;background:'+(p.value===5?'#e8722c':p.value===4?'#7c5ce0':p.value===3?'#5c6fd6':'#3b82c4')+'"></i>';}).join('')+'</div><button class="cp" data-a="cp" data-d="'+w.weekday+'" aria-label="'+DL[w.weekday-1]+' auf andere Tage kopieren">Kopieren</button></div><div class="ph">'+ps.map(function(p,i){return '<span class="v'+p.value+'" data-a="ed" data-d="'+w.weekday+'" data-p="'+i+'">'+hm(p.startTime)+'–'+hm(p.endTime)+(p.value===5?'':' · '+esc(names[p.value]))+'</span>';}).join('')+'<button class="add" data-a="new" data-d="'+w.weekday+'">+ Zeit</button></div></div>';}).join('')+'</div>';
var n=now(),today=n.y*10000+n.m*100+n.d,ex=(m.exceptions||[]).filter(function(e){var dd=e.date?e.date.year*10000+e.date.month*100+e.date.day:0,mm=(e.specification||'').match(/(\d{2})\.(\d{2})\.(\d{4})\s*$/);if(!dd&&mm)dd=(+mm[3])*10000+(+mm[2])*100+(+mm[1]);return dd>=today;});
h+='<h2>Ausnahmen (Kalender)</h2><div class="list exl">'+(ex.length?ex.map(function(e){var dd=e.date&&e.date.year*10000+e.date.month*100+e.date.day===today?'Heute':esc(e.specification||'');return '<div class="row"><span class="nm" style="font-weight:600">'+dd+'<span class="sub">'+(e.phases||[]).filter(function(p){return p.value!==dv;}).map(function(p){return hm(p.startTime)+'–'+hm(p.endTime)+' '+esc(names[p.value]);}).join(', ')+'</span></span><button data-a="exdel" data-x="'+e.id+'" aria-label="Ausnahme löschen">✕</button></div>';}).join(''):'<div class="row"><span class="nm lbl">Keine aktuellen Ausnahmen</span></div>')+'</div>';
var no=oldEx(m).length;if(no)h+='<div class="ohint"><button data-a="exold">Alte Ausnahmen löschen ('+no+')</button></div>';
return {h:h,title:'Zeitplan',back:true};}
function tick(fc){hookLogin();if(!H.classList.contains('hz2-on'))return;if(DG||LPS||PD||(S.sliding&&Date.now()-S.sliding<15000)||(S.crawl&&fc!==true))return;sheets();var b,u=user();
if(!S.busy&&!u&&creds()&&am()&&Date.now()-(S.lt||0)>30000&&!ED.classList.contains('open')){S.lt=Date.now();doLogin();return;}
if(!S.busy){if(S.screen==='plan'&&!coreSel('scheduler'))S.screen='main';if(S.screen==='room'&&(isRoot()||!coreSel('plantview')))S.screen='main';if(S.screen==='main'&&(!coreSel('plantview')||!isRoot())&&Date.now()-S.fix>6000&&u){S.fix=Date.now();goMain();return;}}
if(S.busy){var bz=R.querySelector('.busy');if(!bz){R.insertAdjacentHTML('beforeend','<div class="busy"><div><span class="spin"></span><span class="bt"></span></div></div>');bz=R.querySelector('.busy');}bz.querySelector('.bt').textContent=S.busy;return;}
if(!widgets().length&&S.screen!=='plan'&&S.screen!=='trend'&&S.screen!=='led')b={h:'<div class="muted">Lade Anlage …</div>',title:'Heizung',back:false};else b=S.screen==='led'?ledPage():S.screen==='trend'?trendView():S.screen==='plan'?planView():S.screen==='room'?roomView():mainView();
var hd='<header>'+(b.back?'<button class="bk" data-a="back" aria-label="Zurück">‹</button>':'')+'<h1>'+esc(b.title)+'</h1>'+(b.edit?'<button class="done" data-a="back">Fertig</button>':(b.hx||''))+'</header>'+(b.edit?'<div class="ehint">Kachel ziehen, um sie zu verschieben.</div>':'');
if(!u)hd+='<div class="warn"><span>Nicht angemeldet – nur Anzeige.</span><button data-a="login">Anmelden</button></div>';
var th=theme(),foot=(S.screen==='main'&&!b.edit?'<div class="seg th">'+[['auto','Automatisch'],['light','Hell'],['dark','Dunkel']].map(function(x){return '<button data-a="theme" data-t="'+x[0]+'" aria-pressed="'+(th===x[0])+'"'+(th===x[0]?' class="sel"':'')+'>'+x[1]+'</button>';}).join('')+'</div>'+lookView():'')+(b.edit?'':'<div class="orig"><button data-a="orig">Original-Ansicht des Panels</button></div>');
var html=hd+b.h+foot+(S.toast?(isErr(S.toast)?'<div class="toast err" data-a="toastx" role="alert">'+esc(S.toast)+'</div>':'<div class="toast">'+esc(S.toast)+'</div>'):'');
var ag=S.screen==='led'&&ledCur()?ledCol(ledCur()):'';if(S.screen==='room'||S.screen==='plan'){var rn=S.screen==='room'?S.room:S.planRoom;ag={'t-m':'#4aa878','t-n':'#8fb83a','t-t':'#3aa6a0','t-s':'#4aa3d6','t-c':'#4a7fd6','t-l':'#9a6cc4','t-p':'#d66a9a','t-o':'#e0705a','t-w':'#e8934d','t-y':'#e3b53c','t-b':'#b9a489','t-g':'#7b8494'}[rcls(rn)]||'';}
H.classList.toggle('hz2-led',S.screen==='led');
if(ag)R.style.setProperty('--ag',ag);else R.style.removeProperty('--ag');
if(S.shown!==S.screen){S.shown=S.screen;R.classList.add('in');setTimeout(function(){R.classList.remove('in');},400);}
if(html!==last){var sy=R.scrollTop,ow=R.querySelector('.lsw');if(ow)S.colX=ow.scrollLeft;R.innerHTML=html;R.scrollTop=sy;last=html;var nw=R.querySelector('.lsw');if(nw)nw.scrollLeft=S.colX||0;var rs=R.querySelector('#hz2-room');if(rs)rs.onchange=function(){openPlan(rs.value);};var trs=R.querySelector('#hz2-trr');if(trs)trs.onchange=function(){openTrend(trs.value,S.trDays);};bindChart();}
if(S.screen==='main'&&u&&!S.edit&&!D.hidden&&Date.now()-(S.crawlAt||0)>CRT&&Date.now()-(S.act||0)>2500&&isRoot())crawl();}
/* ---------- Kacheln anordnen: lange druecken = Anordnen-Modus, dann ziehen ---------- */
var DG=null,LPS=null,LPT=0,PD=null;
function dgKids(c){return [].slice.call(c.children).filter(function(x){return x.hasAttribute('data-k');});}
function dgPlace(){var d=DG,el=d.el,y=d.g==='c'?d.y0:d.y;el.style.transform='none';var r=el.getBoundingClientRect();el.style.transform='translate3d('+(d.x-d.ox-r.left)+'px,'+(y-d.oy-r.top)+'px,0) scale('+(d.g==='c'?1.04:1.05)+')';}
function dgBegin(el,x,y){if(DG||!R.contains(el))return;var c=el.parentElement,r=el.getBoundingClientRect();
DG={el:el,c:c,g:c.getAttribute('data-g'),ox:x-r.left,oy:y-r.top,x:x,y:y,y0:y,raf:0,k0:dgKids(c).map(function(k){return k.getAttribute('data-k');}).join('|')};el.classList.add('lift');H.classList.add('hz2-drag');dgPlace();DG.raf=requestAnimationFrame(dgAuto);}
function dgMove(x,y){var d=DG;if(!d)return;d.x=x;d.y=y;dgPlace();var hy=d.g==='c'?d.y0:y,t=D.elementFromPoint(x,hy);t=t&&t.closest?t.closest('[data-k]'):null;
if(!t||t===d.el||t.parentElement!==d.c||t._fl)return;var ks=dgKids(d.c),i=ks.indexOf(d.el),j=ks.indexOf(t);if(i<0||j<0)return;
var bf=ks.map(function(k){return k.getBoundingClientRect();});d.c.insertBefore(d.el,j>i?t.nextSibling:t);
ks.forEach(function(k){if(k!==d.el){k.style.transition='none';k.style.transform='none';}});
ks.forEach(function(k,n){if(k===d.el)return;var b=k.getBoundingClientRect(),dx=bf[n].left-b.left,dy=bf[n].top-b.top;k._d=!!(dx||dy);k.style.transform=k._d?'translate('+dx+'px,'+dy+'px)':'';});
d.c.offsetWidth;ks.forEach(function(k){if(k===d.el||!k._d)return;k._fl=1;k.style.transition='transform .22s cubic-bezier(.2,.8,.2,1)';k.style.transform='';clearTimeout(k._ft);k._ft=setTimeout(function(){k._fl=0;k.style.transition='';},260);});
dgPlace();}
function dgAuto(){var d=DG;if(!d)return;var rr=R.getBoundingClientRect(),hd=R.querySelector('header'),top=rr.top+(hd?hd.offsetHeight:0)+40,bot=rr.bottom-70,v=0;
if(d.g!=='c'){if(d.y<top)v=-Math.min(16,(top-d.y)/3+2);else if(d.y>bot)v=Math.min(16,(d.y-bot)/3+2);if(v)R.scrollTop+=v;}
else{var cr=d.c.getBoundingClientRect();if(d.x<cr.left+44)d.c.scrollLeft-=8;else if(d.x>cr.right-44)d.c.scrollLeft+=8;}
dgMove(d.x,d.y);d.raf=requestAnimationFrame(dgAuto);}
function dgEnd(){var d=DG;if(!d)return;DG=null;cancelAnimationFrame(d.raf);var el=d.el;el.style.transition='transform .2s cubic-bezier(.2,.8,.2,1)';el.style.transform='';
setTimeout(function(){el.classList.remove('lift');el.style.transition='';H.classList.remove('hz2-drag');},210);
var ks=dgKids(d.c).map(function(k){return k.getAttribute('data-k');});if(ks.join('|')!==d.k0){var o=ords();o[d.g]=ks;try{localStorage.setItem('hz2_ord',JSON.stringify(o));}catch(e){}}
S.dragEnd=Date.now();setTimeout(function(){last='';tick();},260);}
function editOn(){if(S.edit)return;S.edit=1;R.classList.add('editing');try{if(navigator.vibrate)navigator.vibrate(15);}catch(e){}}
function editOff(){S.edit=0;R.classList.remove('editing');last='';tick();}
function lpCancel(){clearTimeout(LPT);LPS=null;}
function lpFire(){var p=LPS;LPS=null;if(!p||DG||S.busy||S.screen!=='main'||!R.contains(p.el))return;editOn();dgBegin(p.el,p.x,p.y);}
R.addEventListener('pointerdown',function(e){S.act=Date.now();if(e.button>0||S.busy||S.screen!=='main'||DG)return;var el=e.target.closest?e.target.closest('[data-k]'):null;if(!el||!R.contains(el))return;
if(S.edit){PD={el:el,x:e.clientX,y:e.clientY,id:e.pointerId};return;}
LPS={el:el,x:e.clientX,y:e.clientY,id:e.pointerId};clearTimeout(LPT);LPT=setTimeout(lpFire,450);});
window.addEventListener('pointermove',function(e){if(DG){if(e.cancelable)e.preventDefault();dgMove(e.clientX,e.clientY);return;}
if(PD&&e.pointerId===PD.id){if(Math.abs(e.clientX-PD.x)+Math.abs(e.clientY-PD.y)>5){var p=PD;PD=null;dgBegin(p.el,p.x,p.y);dgMove(e.clientX,e.clientY);}return;}
if(LPS&&e.pointerId===LPS.id&&(Math.abs(e.clientX-LPS.x)>10||Math.abs(e.clientY-LPS.y)>10))lpCancel();},{passive:false});
function ptrEnd(){lpCancel();PD=null;if(DG)dgEnd();}
window.addEventListener('pointerup',ptrEnd);window.addEventListener('pointercancel',ptrEnd);
R.addEventListener('touchmove',function(e){if(DG&&e.cancelable)e.preventDefault();},{passive:false});
R.addEventListener('touchend',function(e){if((DG||Date.now()-(S.dragEnd||0)<400)&&e.cancelable)e.preventDefault();},{passive:false});
R.addEventListener('contextmenu',function(e){if(DG||LPS||S.edit||(e.target.closest&&e.target.closest('[data-k]')))e.preventDefault();});
/* ---------- Heizpanel-Zustand der Raeume im Hintergrund nachlesen ---------- */
var CRT=60000;
function needCrawl(a,f){var scan=!fan&&!fanIn(a)&&!S.fanScan;return (S.rooms||[]).filter(function(r){if(scan||(fan&&fan.room===r&&(f||Date.now()-fan.t>=CRT)))return true;var n=MAP[r]||[];if(!n.length)return false;var lv=a.filter(function(x){return x.t==='C'&&n.indexOf(x.d)>=0;});return lv.length<n.length&&(f||!(cache[r]&&Date.now()-cache[r].t<CRT));});}
async function crawl(f){S.crawlAt=Date.now();var need=needCrawl(widgets(),f);if(!need.length)return;var fin;S.crawl=new Promise(function(res){fin=res;});S.crawlStop=0;S.page='';var lg=[],stop=function(){return S.crawlStop;},scan=!fan;
try{for(var i=0;i<need.length&&!S.crawlStop&&!D.hidden;i++){var rm=need[i],hn=MAP[rm]||[];
var o=await until(function(){return stop()||widgets().find(function(x){return x.t==='L'&&x.d===rm;});},4000);if(stop())break;if(!o){lg.push(rm+':nolink');continue;}o.n.click();
var op=await until(function(){return stop()||(!isRoot()&&widgets().length);},5000);if(stop())break;if(!op){lg.push(rm+':noopen');break;}
await until(function(){if(stop())return 1;var w=widgets();return hn.length?hn.every(function(n){var h=w.find(function(x){return x.d===n;});return h&&h.v!=='#COM';}):!w.some(function(x){return x.v==='#COM';});},4000);if(stop())break;
var w1=widgets(),hs=heaters(rm,w1);if(scan||(fan&&fan.room===rm)){await until(function(){var fo=fanIn(widgets());return stop()||!fo||fo.v!=='#COM';},2000);fanSee(rm,widgets());}if(hs.length){cache[rm]=hstate(hs);lg.push(rm+':'+(cache[rm].on?'on':'off'));}else if(hn.length)lg.push(rm+':noheat');
var tb=D.querySelector('.main-view .title-bar');if(tb)tb.click();var bk=await until(function(){return stop()||isRoot();},5000);if(stop())break;if(!bk){lg.push('noback');break;}
await until(function(){return stop()||!widgets().some(function(x){return x.v==='#COM';});},1500);if(!stop()&&Date.now()-(S.act||0)>600)tick(true);}
if(scan&&i>=need.length&&!lg.some(function(x){return /:no/.test(x);}))S.fanScan=1;}catch(e){lg.push('err '+e);}
try{if(!isRoot()||!coreSel('plantview'))await toPlant();}catch(e){}saveCache();if(D.hidden||S.crawlStop||lg.some(function(x){return /no|err/.test(x.split(':').pop());}))S.crawlAt=Date.now()-CRT+15000;try{localStorage.setItem('hz2_cl',JSON.stringify([Date.now(),lg]));}catch(e){}S.crawl=null;fin();last='';tick();}
R.addEventListener('click',function(e){e.stopPropagation();if(DG||Date.now()-(S.dragEnd||0)<500)return;var t=e.target.closest('[data-a],[data-i]');if(!t||S.busy)return;var a=t.getAttribute('data-a'),r=+t.getAttribute('data-r');
if(S.edit&&a!=='ordreset'){if(a==='back')editOff();return;}
if(a&&a.indexOf('led')===0)return ledAct(a,t);
if(a==='toastx'){S.toast='';last='';return tick(true);}
if(S.crawl){S.crawlStop=1;var qa=a,qr=t.getAttribute('data-r'),qi=t.getAttribute('data-i');S.crawl.then(function(){var q=R.querySelector(qa?'[data-a="'+qa+'"]'+(qr!=null?'[data-r="'+qr+'"]':''):'[data-i="'+qi+'"]');if(q)q.click();});return;}
if(a==='orig')return window.__hz2.toggle();
if(a==='mood'){var lk=look();lk.mood=+t.getAttribute('data-i');saveLook(lk);last='';return tick();}
if(a==='theme'){try{localStorage.setItem('hz2_theme',t.getAttribute('data-t'));}catch(x){}applyTheme();last='';return tick();}
if(a==='light'){var lo=t.getAttribute('aria-pressed')==='true';return run(lo?'Licht aus …':'Licht an …',async function(){await toPlant();var o=widgets().find(function(x){return x.t==='C'&&/haust(ü|ue)re? licht/i.test(x.d||'');});if(!o)throw 'Licht nicht gefunden';await cmd(o.d,lo?'off':'on');await confirmed([o.d],lo?'off':'on');});}
if(a==='fan')return switchFan(t.getAttribute('aria-pressed')==='true'?'off':'on');
if(a==='pic'){PI.click();return;}
if(a==='col'){S.colOpen=!S.colOpen;last='';return tick();}
if(a==='setcol'){var cc=cols(),cv=t.getAttribute('data-c');if(cv)cc[S.room]=cv;else delete cc[S.room];try{localStorage.setItem('hz2_col',JSON.stringify(cc));}catch(x){}last='';return tick();}
if(a==='ordreset'){try{localStorage.removeItem('hz2_ord');}catch(x){}toast('Reihenfolge zurückgesetzt.');return;}
if(a==='picdel'){var al=imgs();delete al[S.room];try{localStorage.setItem('hz2_img',JSON.stringify(al));}catch(x){}last='';return tick();}
if(a==='login'){if(creds()){S.lt=Date.now();doLogin();}else loginForm();return;}
if(a==='forget'){try{localStorage.removeItem('hz2_login');}catch(x){}toast('Gespeicherter Zugang gelöscht.');return;}
if(a==='back'){if(S.screen==='led'){S.screen='main';last='';return tick();}if(S.screen==='trend'&&S.trFrom==='room'&&S.room)return openRoom(S.room);if(S.screen==='plan'&&S.room&&S.planRoom===S.room)return openRoom(S.room);return goMain();}
if(a==='trend'){S.trFrom=S.screen;return openTrend(S.screen==='room'?S.room:null,null);}
if(a==='trd')return openTrend(S.tr&&S.tr.room,+t.getAttribute('data-d'));
if(a==='rtd'){var rdd=+t.getAttribute('data-d');S.rtrDays=rdd;return loadRoomTrend(S.room,rdd);}
if(a==='rtopen'){S.rtrOpen=true;var cr=S.rtr&&S.rtr.room===S.room&&Date.now()-S.rtr.at<600000;last='';tick();if(!cr)loadRoomTrend(S.room,S.rtrDays||1);return;}
if(a==='rtclose'){S.rtrOpen=false;last='';return tick();}
if(a==='room')return openRoom(S.rooms[r]);
if(a==='tt'){var rn=S.rooms[r],on=t.getAttribute('aria-pressed')==='true';return switchRoom(rn,on?'off':'on',false);}
if(a==='rt')return switchRoom(S.room,t.getAttribute('aria-pressed')==='true'?'off':'on',true).then(function(){S.screen='room';});
if(a==='auto')return switchRoom(S.room,'auto',true).then(function(){S.screen='room';});
if(a==='bm'){S.mins=Math.max(15,S.mins-15);last='';return tick();}
if(a==='bp'){S.mins=Math.min(240,S.mins+15);last='';return tick();}
if(a==='qb')return quickBoost(S.rooms[r]);
if(a==='qs')return stopBoost(S.rooms[r],true);
if(a==='bgo')return startBoost(S.room);
if(a==='bstop')return stopBoost(S.room);
if(a==='plan')return openPlan(S.screen==='room'?S.room:null);
if(a==='cp')return openCopy(+t.getAttribute('data-d'));
if(a==='new')return openEditor(+t.getAttribute('data-d'));
if(a==='ed'){var m=model(),w=m.weekdays.find(function(x){return x.weekday===+t.getAttribute('data-d');}),ps=w.phases.filter(function(p){return p.value!==m.defaultValue;});return openEditor(w.weekday,ps[+t.getAttribute('data-p')]);}
if(a==='exold')return delOld();
if(a==='exdel'){var xid=+t.getAttribute('data-x');return planWrite('Lösche Ausnahme …',async function(id){await call(function(err){wsc().deleteSpecialEvent(id,xid,err);});Object.keys(boosts()).forEach(function(k){if(boosts()[k].id===xid)setBoost(k,null);});});}
var o=cur[+t.getAttribute('data-i')];if(o)setTimeout(function(){o.n.click();setTimeout(tick,300);},0);});
R.addEventListener('touchmove',function(e){e.stopPropagation();},{passive:true});
/* ---------- Aktualisieren: oben nach unten ziehen, und nach >15 s im Hintergrund ---------- */
async function refresh(){if(S.refr||S.screen==='led')return;S.refr=1;try{if(S.crawl){S.crawlStop=1;await S.crawl;}var sc=S.screen;
await run('Aktualisiere …',async function(){if(sc==='room'&&S.room){await toRoom(S.room,true);S.screen='room';}
else if(sc==='plan'&&S.planRoom){await toPlan(S.planRoom);S.screen='plan';}
else if(sc==='trend'&&S.tr){S.screen='trend';}
else{await toPlant();S.screen='main';if(needCrawl(widgets(),true).length)return;var o=widgets().find(function(x){return x.t==='L';});if(o){o.n.click();if(await until(function(){return !isRoot()&&widgets().length;},5000)){var tb=D.querySelector('.main-view .title-bar');if(tb)tb.click();await until(isRoot,5000);}}if(!isRoot())await toPlant();await until(function(){return !widgets().some(function(x){return x.v==='#COM';});},4000);S.screen='main';}});
if(sc==='trend'&&S.tr){S.refr=0;return openTrend(S.tr.room,S.trDays);}
if(S.screen==='main'&&user()&&!S.edit&&!D.hidden&&isRoot()){ptrBusy(1);await crawl(true);}}finally{ptrBusy(0);S.refr=0;}}
function ptrBusy(on){PT.classList.remove('anim','go');if(on)PT.textContent='Aktualisiere …';PT.style.opacity=on?1:0;PT.style.transform=on?'translate(-50%,calc(100vh - 84px))':'translate(-50%,-60px)';}
function refreshSoon(n){n=n||0;if(D.hidden)return;if((S.busy||DG||S.edit||ED.classList.contains('open')||H.classList.contains('hz2-dlg'))&&n<10){setTimeout(function(){refreshSoon(n+1);},1000);return;}if(!S.busy&&!DG&&!S.edit)refresh();}
var PR=null;function ptrShow(dy,anim){var go=dy>=70;PT.classList.toggle('anim',!!anim);PT.classList.toggle('go',go);PT.innerHTML='<i>↓</i>'+(go?'Loslassen zum Aktualisieren':'Zum Aktualisieren ziehen');PT.style.opacity=dy>8?1:0;PT.style.transform='translate(-50%,'+(Math.min(dy,90)-50)+'px)';}
R.addEventListener('touchstart',function(e){PR=null;if(e.touches.length!==1||R.scrollTop>0||DG||S.edit||S.busy||ED.classList.contains('open'))return;var t=e.touches[0];if(t.target.closest&&t.target.closest('.tcw,input,select'))return;PR={x:t.clientX,y:t.clientY,dy:0,on:0};},{passive:true});
R.addEventListener('touchmove',function(e){if(!PR||DG)return;var t=e.touches[0],dx=t.clientX-PR.x,dy=t.clientY-PR.y;if(!PR.on){if(Math.abs(dx)>Math.abs(dy)||dy<6||R.scrollTop>0){if(Math.abs(dx)>10||dy<-6)PR=null;return;}PR.on=1;lpCancel();}PR.dy=Math.max(0,dy*0.5);if(e.cancelable)e.preventDefault();ptrShow(PR.dy);},{passive:false});
function ptrStop(){var p=PR;PR=null;if(!p||!p.on)return;var go=p.dy>=70;ptrShow(0,1);if(go&&!DG&&!S.edit)refreshSoon();}
R.addEventListener('touchend',ptrStop);R.addEventListener('touchcancel',ptrStop);
BD.addEventListener('click',function(){closeDialogs();setTimeout(tick,200);});
D.addEventListener('visibilitychange',function(){if(D.hidden){S.hid=Date.now();return;}S.lt=0;S.lf=0;last='';tick();if(S.hid&&Date.now()-S.hid>15000){S.hid=0;setTimeout(function(){if(!S.reloading)refreshSoon();},400);}S.hid=0;});
/* Zeitplan: nach links oder rechts wischen wechselt den Raum. */
var SW=null;
R.addEventListener('touchstart',function(e){SW=null;if(S.screen!=='plan'||S.busy||e.touches.length!==1||ED.classList.contains('open'))return;var t=e.touches[0];SW={x:t.clientX,y:t.clientY};},{passive:true});
R.addEventListener('touchend',function(e){var p=SW;SW=null;if(!p||S.screen!=='plan'||S.busy)return;var t=e.changedTouches[0],dx=t.clientX-p.x,dy=t.clientY-p.y;if(Math.abs(dx)<60||Math.abs(dx)<1.5*Math.abs(dy))return;var n=S.rooms.length,i=S.rooms.indexOf(S.planRoom);if(n<2||i<0)return;if(e.cancelable)e.preventDefault();S.dragEnd=Date.now();openPlan(S.rooms[(i+(dx<0?1:n-1))%n]);},{passive:false});
/* ---------- Updates: App laedt neue Version beim naechsten Oeffnen ---------- */
function updIdle(){return S.screen==='main'&&!S.busy&&!DG&&!LPS&&!ED.classList.contains('open')&&!H.classList.contains('hz2-dlg');}
function updCheck(){if(!window.fetch||Date.now()-(S.uc||0)<60000)return;S.uc=Date.now();fetch('https://cdn.jsdelivr.net/gh/PapaBuba/Heizung@main/app.js',{cache:'no-cache'}).then(function(r){return r.ok?r.text():'';}).then(function(t){var m=t.match(/var VER=(\d+),/);if(!m||+m[1]<=VER)return;S.newV=+m[1];if(APPV){if(Date.now()-(S.vis||0)<10000&&updIdle())location.reload();}else if(!S.newTold){S.newTold=1;toast('Neue Version verfügbar – zum Laden die Seite neu öffnen.');}}).catch(function(){});}
D.addEventListener('visibilitychange',function(){if(D.hidden)return;S.vis=Date.now();if(APPV&&S.newV&&updIdle()){S.reloading=1;location.reload();return;}S.uc=0;updCheck();});
S.vis=Date.now();setTimeout(updCheck,20000);setInterval(updCheck,1800000);
IV=setInterval(tick,400);tick();
})();
