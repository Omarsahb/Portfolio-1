"use client";
import { useEffect, useMemo, useRef, useState } from "react";

/* ============================================================
OMAR — PERSONAL PORTFOLIO · single-file app/page.js
VERSION 5
✓ v5: Umar-style tech tooltips — tilted black label springs in
above the icon (below for header), icon scales 1.05 / 500ms.
Applied to header socials, footer socials, cube orbit chips.
✓ v5: KPG trailing cursor — 16px ring, 0.18 lerp, grows to 42px
over links/buttons/inputs, 96px + "View project" over
[data-cursor="view"] (portfolio images). Native cursor kept.
Hidden on touch / <1024px / reduced-motion. Themed electric blue.
✓ v4 kept: GSAP hero + timeline (CDN lazy, CSS/IO fallback),
GlowCard timeline boxes, no timeline background
✓ v3 kept: Nanuk letter-roll buttons, preloader, 3D flip services,
rotating icon squares, ring portraits, clip-wipe kickers, footer
wipe, scroll-top progress ring, orbiting Rubik cube, coverflow
Theme unchanged: electric blue #139BFD on deep navy
============================================================ */

const CSS = `
html{scroll-behavior:smooth;scroll-padding-top:104px;scrollbar-color:#139BFD #070C20;scrollbar-width:thin}
body{margin:0;background:#050A19}
::-webkit-scrollbar{width:10px}
::-webkit-scrollbar-track{background:#050A19}
::-webkit-scrollbar-thumb{background:linear-gradient(180deg,#139BFD,#7A5CFF);border-radius:8px;border:2px solid #050A19}
::-webkit-scrollbar-thumb:hover{background:#4FC3FF}
::selection{background:rgba(19,155,253,.35);color:#fff}
a:focus-visible,button:focus-visible,input:focus-visible,textarea:focus-visible{outline:2px solid #139BFD;outline-offset:2px}
.op{--blue:#139BFD;--blue-deep:#046BD2;--cyan:#00AAFF;--violet:#7A5CFF;--navy:#070C20;--navy-2:#0B1535;--bg:#050A19;--white:#fff;--muted:rgba(255,255,255,.74);--line:rgba(19,155,253,.22);--success:#34D399;--danger:#FF6B81;--amber:#f3ab06;--container:1750px;--header-h:92px;--section-gap:clamp(64px,7vw,100px);
font-family:'Jost',system-ui,sans-serif;color:var(--white);background:var(--bg);min-height:100vh;overflow-x:clip}
.op *,.op *::before,.op *::after{box-sizing:border-box}
.op h1,.op h2,.op h3,.op h4,.op p{margin:0}
.op a{color:inherit;text-decoration:none}
.op ul{list-style:none;margin:0;padding:0}
.op img,.op svg,.op video{display:block;max-width:100%}
.op button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
.op-container{width:100%;max-width:var(--container);margin-inline:auto;padding-inline:clamp(20px,4vw,56px);position:relative;z-index:3}
/* ---------- preloader ---------- */
.op-preloader{position:fixed;inset:0;z-index:200;background:#050A19;display:grid;place-items:center;transition:opacity .6s ease,visibility .6s}
.op-preloader.is-gone{opacity:0;visibility:hidden;pointer-events:none}
.op-preloader-inner{display:flex;flex-direction:column;align-items:center;gap:24px}
.op-preloader-spinner{width:58px;height:58px;border-radius:50%;border:3px solid rgba(19,155,253,.18);border-top-color:var(--blue);animation:opSpin360 1s linear infinite}
.op-preloader-word{display:flex;font-family:'Montserrat',sans-serif;font-weight:900;font-size:clamp(42px,8vw,72px);letter-spacing:8px;color:#fff}
.op-preloader-word span{display:inline-block;animation:opChar 1.2s ease-in-out infinite;text-shadow:0 0 18px rgba(19,155,253,.7)}
@keyframes opChar{0%,100%{transform:translateY(0);color:#fff}50%{transform:translateY(-12px);color:var(--blue)}}
.op-preloader-inner p{color:var(--muted);letter-spacing:3px;text-transform:uppercase;font-size:12px}
.op-preloader-close{position:absolute;top:22px;right:26px;width:42px;height:42px;border-radius:50%;border:1px solid var(--line);color:#fff;font-size:20px;line-height:1;display:grid;place-items:center;transition:background .3s,border-color .3s,transform .3s}
.op-preloader-close:hover{background:var(--blue);border-color:var(--blue);transform:rotate(90deg)}
@keyframes opSpin360{to{transform:rotate(360deg)}}
/* ---------- ambient ---------- */
.op-aurora{position:fixed;inset:-12%;z-index:0;pointer-events:none}
.op-aurora::before,.op-aurora::after{content:" ";position:absolute;inset:0;will-change:transform}
.op-aurora::before{background:radial-gradient(42% 36% at 18% 12%,rgba(19,155,253,.12),transparent 70%);animation:opDriftA 44s ease-in-out infinite alternate}
.op-aurora::after{background:radial-gradient(40% 34% at 84% 86%,rgba(122,92,255,.12),transparent 70%),radial-gradient(24% 22% at 68% 30%,rgba(0,170,255,.06),transparent 70%);animation:opDriftB 36s ease-in-out infinite alternate}
@keyframes opDriftA{from{transform:translate3d(-2%,-1%,0) scale(1)}to{transform:translate3d(3%,2%,0) scale(1.06)}}
@keyframes opDriftB{from{transform:translate3d(2%,1%,0) scale(1.04)}to{transform:translate3d(-3%,-2%,0) scale(1)}}
.op-frame{position:fixed;top:14px;bottom:0;left:40px;right:40px;border:1px solid rgba(0,153,255,.22);pointer-events:none;z-index:90}
.op-frame-svg{position:fixed;top:14px;bottom:0;left:40px;right:40px;width:calc(100% - 80px);height:calc(100% - 14px);pointer-events:none;overflow:visible;z-index:91}
.op-frame-svg rect{fill:none;stroke:#00aaff;stroke-linecap:round;stroke-dasharray:6 19;animation:opTravel 6s linear infinite}
.op-frame-svg .halo{stroke-width:6;opacity:.26}
.op-frame-svg .core{stroke-width:2}
@keyframes opTravel{to{stroke-dashoffset:-100}}
.op-sparks{position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:2}
.op-sparks span{position:absolute;bottom:-30px;width:3px;height:3px;border-radius:50%;background:#00aaff;box-shadow:0 0 5px #008cff,0 0 10px rgba(0,153,255,.8);opacity:0;will-change:transform,opacity;animation-name:opRise,opFlicker;animation-timing-function:ease-in,ease-in-out;animation-iteration-count:infinite,infinite}
.op-sparks span:nth-child(1){left:3%;width:2px;height:2px;animation-duration:5s,.6s;animation-delay:0s,0s}
.op-sparks span:nth-child(2){left:9%;width:4px;height:4px;animation-duration:7s,.8s;animation-delay:1.2s,0s}
.op-sparks span:nth-child(3){left:16%;width:3px;height:3px;animation-duration:4.5s,.5s;animation-delay:2.5s,0s}
.op-sparks span:nth-child(4){left:22%;width:5px;height:5px;animation-duration:6s,.7s;animation-delay:.5s,0s}
.op-sparks span:nth-child(5){left:30%;width:2px;height:2px;animation-duration:5.5s,.6s;animation-delay:3s,0s}
.op-sparks span:nth-child(6){left:37%;width:3px;height:3px;animation-duration:4s,.9s;animation-delay:1.8s,0s}
.op-sparks span:nth-child(7){left:45%;width:6px;height:6px;animation-duration:7.5s,.5s;animation-delay:.8s,0s}
.op-sparks span:nth-child(8){left:52%;width:2px;height:2px;animation-duration:5s,.7s;animation-delay:2.2s,0s}
.op-sparks span:nth-child(9){left:58%;width:4px;height:4px;animation-duration:6.5s,.6s;animation-delay:3.5s,0s}
.op-sparks span:nth-child(10){left:65%;width:3px;height:3px;animation-duration:4.5s,.8s;animation-delay:.2s,0s}
.op-sparks span:nth-child(11){left:71%;width:5px;height:5px;animation-duration:6s,.5s;animation-delay:1.5s,0s}
.op-sparks span:nth-child(12){left:78%;width:2px;height:2px;animation-duration:5s,.9s;animation-delay:2.8s,0s}
.op-sparks span:nth-child(13){left:84%;width:3px;height:3px;animation-duration:7s,.6s;animation-delay:.6s,0s}
.op-sparks span:nth-child(14){left:90%;width:4px;height:4px;animation-duration:4.5s,.7s;animation-delay:3.2s,0s}
.op-sparks span:nth-child(15){left:96%;width:2px;height:2px;animation-duration:5.5s,.5s;animation-delay:1s,0s}
.op-sparks span:nth-child(16){left:12%;width:3px;height:3px;animation-duration:6.5s,.8s;animation-delay:4s,0s}
.op-sparks span:nth-child(17){left:26%;width:5px;height:5px;animation-duration:5s,.6s;animation-delay:4.5s,0s}
.op-sparks span:nth-child(18){left:48%;width:2px;height:2px;animation-duration:4s,.9s;animation-delay:3.8s,0s}
.op-sparks span:nth-child(19){left:68%;width:4px;height:4px;animation-duration:6s,.7s;animation-delay:4.2s,0s}
.op-sparks span:nth-child(20){left:88%;width:3px;height:3px;animation-duration:5.5s,.5s;animation-delay:3.6s,0s}
@keyframes opRise{0%{transform:translateY(0) translateX(0) scale(1);opacity:0}10%{opacity:1}30%{transform:translateY(-25vh) translateX(12px) scale(.9)}50%{transform:translateY(-45vh) translateX(-14px) scale(.8)}70%{transform:translateY(-65vh) translateX(10px) scale(.6)}90%{opacity:.5}100%{transform:translateY(-95vh) translateX(-6px) scale(.3);opacity:0}}
@keyframes opFlicker{0%,100%{opacity:1}50%{opacity:.4}}
/* ---------- header ---------- */
.op-header{position:fixed;top:0;left:0;right:0;z-index:50;background:linear-gradient(180deg,rgba(4,9,22,.92),rgba(4,9,22,0));transition:background .3s ease,border-color .3s ease;border-bottom:1px solid transparent}
.op-header.is-scrolled{background:rgba(5,10,25,.96);border-bottom-color:rgba(19,155,253,.14)}
.op-header-inner{display:flex;align-items:center;gap:clamp(24px,3vw,64px);padding-block:16px}
.op-logo{flex-shrink:0;display:block}
.op-logo img{height:56px;width:auto}
.op-nav{position:relative;margin-right:auto}
.op-nav-list{display:flex;gap:clamp(22px,2.4vw,52px)}
.op-nav-link{display:inline-block;padding:6px 0;font-weight:600;font-size:18px;letter-spacing:.3px;color:var(--white);transition:color .25s}
.op-nav-link:hover,.op-nav-link.is-active{color:var(--blue)}
.op-underline{position:absolute;left:0;bottom:-8px;height:3px;pointer-events:none;will-change:transform}
.op-underline span{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--blue),var(--violet));box-shadow:0 0 10px rgba(19,155,253,.9),0 0 22px rgba(122,92,255,.5)}
.op-socials{display:flex;align-items:center;gap:22px}
.op-social{color:var(--white);transition:color .25s,transform .25s;display:inline-flex}
.op-social:hover{color:var(--blue);transform:scale(1.18)}
.op-burger{display:none;flex-direction:column;gap:5px;padding:10px}
.op-burger span{width:24px;height:2px;background:#fff;border-radius:2px;transition:transform .3s,opacity .3s}
.op-burger.is-open span:nth-child(1){transform:translateY(7px) rotate(45deg)}
.op-burger.is-open span:nth-child(2){opacity:0}
.op-burger.is-open span:nth-child(3){transform:translateY(-7px) rotate(-45deg)}
.op-mobile{position:absolute;top:100%;left:0;right:0;background:rgba(5,10,25,.98);border-bottom:1px solid var(--line);padding:14px clamp(20px,4vw,56px) 20px;display:grid;gap:4px;animation:opFadeDown .25s ease both}
.op-mobile a{padding:13px 10px;border-radius:8px;font-weight:600;font-size:18px;transition:background .2s,color .2s}
.op-mobile a:hover,.op-mobile a.is-active{background:rgba(19,155,253,.12);color:var(--blue)}
/* ---------- hero ---------- */
.op-hero{position:relative;min-height:100svh;display:flex;align-items:center;padding:calc(var(--header-h) + 52px) 0 84px;background:var(--bg)}
.op-video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:0}
.op-hero-overlay{position:absolute;inset:0;z-index:1;background:linear-gradient(180deg,rgba(5,10,25,.88) 0%,rgba(5,10,25,.78) 55%,rgba(5,10,25,.94) 100%),radial-gradient(60% 60% at 70% 40%,rgba(19,155,253,.08),transparent 70%)}
.op-hero-grid{display:grid;grid-template-columns:1.05fr .95fr;gap:clamp(40px,5vw,90px);align-items:center}
.op-hello{font-family:'Montserrat',sans-serif;font-weight:600;font-size:clamp(26px,2.1vw,34px);margin-bottom:24px;animation:opFadeDown .9s .1s ease both}
.op-title{font-family:'Montserrat',sans-serif;font-weight:800;font-size:clamp(48px,5.2vw,88px);line-height:1.08;letter-spacing:.5px;text-transform:uppercase;color:#fff;margin-bottom:22px;
text-shadow:0 0 4px rgba(255,255,255,.85),0 0 12px rgba(79,195,255,.9),0 0 28px #139BFD,0 0 56px #139BFD,0 0 96px rgba(19,155,253,.55);animation:opFadeIn 1s .25s ease both}
.op-title-ch{display:inline-block;will-change:transform,opacity}
.op-rotator{display:flex;align-items:baseline;gap:.35em;font-family:'Montserrat',sans-serif;font-weight:600;font-size:clamp(24px,2.3vw,38px);margin-bottom:32px;animation:opFadeLeft .9s .4s ease both}
.op-words{display:inline-grid;overflow:hidden;line-height:1.35}
.op-word{grid-area:1/1;white-space:nowrap;color:var(--blue);opacity:0}
.op-word.in{animation:opWordIn .45s cubic-bezier(.2,.7,.3,1) both}
.op-word.out{animation:opWordOut .45s ease both}
@keyframes opWordIn{from{transform:translateY(-100%);opacity:0}to{transform:translateY(0);opacity:1}}
@keyframes opWordOut{from{transform:translateY(0);opacity:1}to{transform:translateY(100%);opacity:0}}
.op-lead{max-width:640px;color:rgba(255,255,255,.92);font-size:clamp(17px,1.3vw,20px);line-height:1.75;margin-bottom:48px;animation:opFadeLeft .9s .5s ease both}
.op-hero-cta{padding:17px 42px;font-size:16px;animation:opFadeIn .9s .65s ease both}
.op-tilt{position:relative;width:100%;max-width:720px;height:min(500px,58vh);min-height:320px;margin-left:auto;background:rgba(7,12,32,.55);border:1px solid var(--line);border-radius:16px;display:flex;align-items:center;justify-content:center;overflow:hidden;perspective:1000px;box-shadow:inset 0 0 60px rgba(19,155,253,.05);animation:opFadeRight 1s .4s ease both}
.op-tile{width:140px;height:140px;background:rgba(19,155,253,.05);border:1px solid rgba(19,155,253,.4);border-radius:12px;display:flex;align-items:center;justify-content:center;transform-style:preserve-3d;transition:transform .12s ease-out,box-shadow .3s,border-color .3s;box-shadow:0 10px 30px rgba(0,0,0,.5);will-change:transform}
.op-tilt:hover .op-tile{border-color:var(--blue);box-shadow:0 15px 35px rgba(19,155,253,.25)}
.op-tile-text{font-family:'Montserrat',sans-serif;font-size:28px;font-weight:800;color:#fff;transform:translateZ(30px);text-shadow:0 0 15px var(--blue)}
/* ---------- hero entrance (CSS fallback) ---------- */
.op-hero{isolation:isolate;overflow:hidden}
.op-hero .op-video{transform:scale(1.42);transform-origin:50% 48%;opacity:.72;filter:brightness(.78) saturate(1.18);animation:opHeroDeepZoom 3.2s cubic-bezier(.16,1,.3,1) .12s both,opHeroVideoFloat 24s ease-in-out 3.35s infinite alternate;will-change:transform,filter}
.op-hero-overlay{overflow:hidden}
.op-hero-overlay::after{content:" ";position:absolute;inset:-20% auto -20% -55%;width:38%;transform:skewX(-18deg);background:linear-gradient(90deg,transparent,rgba(63,184,255,.10),rgba(255,255,255,.08),transparent);filter:blur(12px);animation:opHeroLightSweep 2.2s .9s cubic-bezier(.2,.7,.2,1) both;pointer-events:none}
.op-hero-grid{position:relative;z-index:2}
.op-hero-grid > div:first-child > *{opacity:0;animation:opHeroContentIn .95s cubic-bezier(.16,1,.3,1) both}
.op-hero-grid > div:first-child > .op-hello{animation-delay:.48s}
.op-hero-grid > div:first-child > .op-title{animation-delay:.66s}
.op-hero-grid > div:first-child > .op-rotator{animation-delay:.84s}
.op-hero-grid > div:first-child > .op-lead{animation-delay:1.02s}
.op-hero-grid > div:first-child > .op-hero-cta{animation-delay:1.2s}
.op-hero-grid > .op-tilt{opacity:0;animation:opHeroVisualIn 1.45s .72s cubic-bezier(.16,1,.3,1) both}
.op-tilt::before{content:" ";position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 50%,rgba(19,155,253,.18),transparent 58%);opacity:.5;animation:opHeroGlow 5s ease-in-out 2.2s infinite alternate}
@keyframes opHeroDeepZoom{0%{transform:scale(1.42);filter:brightness(.45) saturate(.8);opacity:.35}65%{filter:brightness(.82) saturate(1.22);opacity:.82}100%{transform:scale(1.015);filter:brightness(.78) saturate(1.18);opacity:.72}}
@keyframes opHeroVideoFloat{from{transform:scale(1.015) translate3d(0,0,0)}to{transform:scale(1.075) translate3d(-.8%,.5%,0)}}
@keyframes opHeroLightSweep{0%{left:-55%;opacity:0}18%{opacity:1}100%{left:125%;opacity:0}}
@keyframes opHeroContentIn{0%{opacity:0;transform:translate3d(0,34px,0);filter:blur(9px)}70%{filter:blur(0)}100%{opacity:1;transform:translate3d(0,0,0);filter:none}}
@keyframes opHeroVisualIn{0%{opacity:0;transform:translate3d(42px,18px,0) scale(.82) rotateY(-9deg);filter:blur(12px)}70%{opacity:1;filter:blur(0)}100%{opacity:1;transform:translate3d(0,0,0) scale(1) rotateY(0);filter:none}}
@keyframes opHeroGlow{from{opacity:.22;transform:scale(.9)}to{opacity:.75;transform:scale(1.12)}}
/* ---------- v4: GSAP takes over the hero when loaded ---------- */
.op-hero-sweep{display:none;position:absolute;top:-20%;bottom:-20%;left:-55%;width:38%;transform:skewX(-18deg);background:linear-gradient(90deg,transparent,rgba(63,184,255,.10),rgba(255,255,255,.08),transparent);filter:blur(12px);pointer-events:none;will-change:left,opacity}
.op-hero.op-gsap .op-video{animation:none}
.op-hero.op-gsap .op-hero-overlay::after{display:none}
.op-hero.op-gsap .op-hero-sweep{display:block}
.op-hero.op-gsap .op-hero-grid > div:first-child > *{animation:none;opacity:1;transform:none;filter:none}
.op-hero.op-gsap .op-tilt{animation:none;opacity:1;transform:none;filter:none}
@media(prefers-reduced-motion:reduce){
.op-hero .op-video,.op-hero-overlay::after,.op-hero-grid > div:first-child > *,.op-hero-grid > .op-tilt,.op-tilt::before{animation:none!important;opacity:1!important;transform:none!important;filter:none!important}
}
/* ---------- sections ---------- */
.op-section{position:relative;padding:var(--section-gap) 0;scroll-margin-top:104px}
#Services{background:radial-gradient(55% 45% at 12% 0%,rgba(19,155,253,.07),transparent 70%)}
#About{background:radial-gradient(50% 45% at 90% 10%,rgba(122,92,255,.08),transparent 70%)}
#Resume{background:radial-gradient(50% 45% at 8% 20%,rgba(0,170,255,.06),transparent 70%)}
#Portfolio{background:radial-gradient(55% 40% at 85% 5%,rgba(19,155,253,.07),transparent 70%)}
#Contact{background:var(--bg);isolation:isolate;overflow:hidden}
#Contact .op-contact-overlay{position:absolute;inset:0;z-index:1;background:linear-gradient(180deg,rgba(5,10,25,.88) 0%,rgba(5,10,25,.78) 55%,rgba(5,10,25,.94) 100%),radial-gradient(60% 60% at 70% 40%,rgba(19,155,253,.08),transparent 70%)}
.op-kicker{display:inline-flex;align-items:center;gap:10px;color:var(--blue);font-weight:600;font-size:13px;letter-spacing:3px;text-transform:uppercase;margin-bottom:16px}
.op-kicker::before{content:" ";width:26px;height:2px;background:linear-gradient(90deg,var(--blue),var(--violet));border-radius:2px;box-shadow:0 0 8px rgba(19,155,253,.8);flex-shrink:0}
/* clip-wipe looping kicker */
.op-clip{position:relative;display:inline-grid}
.op-clip b{grid-area:1/1;font-weight:inherit;white-space:nowrap;clip-path:inset(0 100% 0 0);animation:opClip 9s linear infinite}
.op-clip b:nth-child(2){animation-delay:3s}
.op-clip b:nth-child(3){animation-delay:6s}
@keyframes opClip{0%{clip-path:inset(0 100% 0 0)}6%{clip-path:inset(0 0 0 0)}27%{clip-path:inset(0 0 0 0)}33.33%{clip-path:inset(0 0 0 100%)}100%{clip-path:inset(0 0 0 100%)}}
.op-h2{font-family:'Montserrat',sans-serif;font-weight:700;font-size:clamp(30px,3vw,48px);line-height:1.22;margin-bottom:20px}
.op-section-lead{color:var(--muted);font-size:clamp(17px,1.25vw,19px);line-height:1.75;max-width:680px;margin-bottom:52px}
.op-center{text-align:center}
.op-center .op-section-lead{margin-inline:auto}
.op-center .op-kicker{justify-content:center}
.op-stretch{display:flex}
.op-stretch > .op-glow{flex:1}
.op-subhead{margin-top:clamp(72px,8vw,110px)}
/* ---------- services: 3D flip boxes ---------- */
.op-services-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:24px;margin-bottom:28px}
.op-svc{position:relative;perspective:1200px;min-height:230px}
.op-svc:hover,.op-svc:focus-within{z-index:2}
.op-svc-flip{position:relative;width:100%;height:100%;min-height:230px;transform-style:preserve-3d;transition:transform .6s cubic-bezier(.4,0,.2,1),box-shadow .6s}
.op-svc:hover .op-svc-flip,.op-svc:focus-within .op-svc-flip{transform:rotateY(180deg)}
.op-svc-face{backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:16px;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:40px 22px}
.op-svc-face.front{position:relative;min-height:230px;border:1px solid var(--line);background:linear-gradient(165deg,rgba(11,21,53,.75),rgba(7,12,32,.9))}
.op-svc-face.front::before{content:" ";position:absolute;top:0;left:50%;transform:translateX(-50%);width:74%;height:8px;background:linear-gradient(90deg,var(--blue),var(--violet));clip-path:polygon(5% 100%,95% 100%,100% 0,0 0)}
.op-svc-face.back{position:absolute;inset:0;transform:rotateY(180deg) translateZ(1px);background:linear-gradient(180deg,var(--blue),var(--blue-deep));color:#fff;gap:14px;box-shadow:0 18px 44px -18px rgba(19,155,253,.6)}
.op-svc-face.back::before{content:" ";position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.22) 1.2px,transparent 1.2px);background-size:16px 16px;opacity:.35;pointer-events:none}
.op-svc-icon{position:relative;width:64px;height:64px;margin:0 auto 20px;border-radius:50%;display:grid;place-items:center;color:var(--blue);background:rgba(19,155,253,.1);border:1px solid rgba(19,155,253,.35)}
.op-svc-icon::after{content:" ";position:absolute;inset:-9px;border:1.5px dashed rgba(19,155,253,.5);border-radius:14px;animation:opSquareSpin 12s linear infinite;pointer-events:none}
@keyframes opSquareSpin{from{transform:rotate(45deg)}to{transform:rotate(405deg)}}
.op-svc-title{font-family:'Montserrat',sans-serif;font-weight:600;font-size:21px}
.op-svc-back-icon{width:52px;height:52px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.4);color:#fff;position:relative;z-index:1}
.op-svc-back-title{font-family:'Montserrat',sans-serif;font-weight:700;font-size:20px;position:relative;z-index:1}
.op-svc-stat{position:relative;z-index:1;display:inline-flex;padding:8px 20px;border-radius:999px;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.45);font-weight:700;font-size:15px;letter-spacing:.5px}
.op-svc-back-line{position:relative;z-index:1;width:44px;height:2px;background:rgba(255,255,255,.6);border-radius:2px}
.op-stats-grid{display:grid;grid-template-columns:1fr 1fr;gap:24px;align-items:stretch}
.op-stat-title{font-family:'Montserrat',sans-serif;font-weight:700;font-size:clamp(22px,1.9vw,29px);margin-bottom:14px}
.op-stat-title em{font-style:normal;color:var(--blue);text-shadow:0 0 18px rgba(19,155,253,.6)}
.op-stat-text{color:var(--muted);font-size:17px;line-height:1.75}
/* ---------- glow card (shared content box) ---------- */
.op-glow{position:relative;width:100%;height:100%;border-radius:18px;display:flex;flex-direction:column}
.op-glow-borderbox{position:absolute;inset:0;overflow:hidden;border-radius:18px}
.op-glow-border{position:absolute;left:0;top:0;width:200px;height:200px;border-radius:50%;pointer-events:none;z-index:1;opacity:0;mix-blend-mode:screen;transform:translate3d(-50%,-50%,0);transition:opacity .25s;will-change:transform,opacity;
background:radial-gradient(circle,#046bd2 0%,rgba(19,155,253,.5) 30%,rgba(0,0,0,.25) 60%,transparent 80%)}
.op-glow-card{position:relative;margin:2px;flex:1;display:flex;align-items:stretch;z-index:2;overflow:hidden;border-radius:16px;border:1px solid var(--line);background:linear-gradient(160deg,#0B1535,#070C20);contain:paint}
.op-glow-card::after{content:" ";position:absolute;top:0;left:30px;border-top:8px solid var(--blue);border-left:8px solid transparent;border-right:8px solid transparent;z-index:3}
.op-glow-cursor{position:absolute;left:0;top:0;width:400px;height:400px;border-radius:50%;pointer-events:none;z-index:2;opacity:0;transform:translate3d(-50%,-50%,0);transition:opacity .25s;will-change:transform,opacity;background:radial-gradient(circle,rgba(54,0,255,.19) 0%,transparent 70%)}
.op-glow-content{position:relative;z-index:3;color:#fff;padding:30px 32px;width:100%;display:flex;flex-direction:column;justify-content:center}
/* ---------- skills ---------- */
.op-skills-grid{display:grid;grid-template-columns:1fr 1fr;gap:clamp(32px,4vw,80px);margin-bottom:clamp(56px,6vw,84px)}
.op-skills-h{font-family:'Montserrat',sans-serif;font-weight:600;font-size:25px;margin-bottom:28px}
.op-bar{margin-bottom:24px}
.op-bar-head{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:10px}
.op-bar-name{font-weight:500;font-size:17px;letter-spacing:.4px}
.op-bar-pct{color:var(--blue);font-weight:600;font-size:16px;font-variant-numeric:tabular-nums}
.op-bar-track{height:9px;border-radius:99px;background:rgba(19,155,253,.12);border:1px solid rgba(19,155,253,.18);overflow:hidden}
.op-bar-fill{height:100%;border-radius:99px;background:linear-gradient(90deg,var(--blue-deep),var(--blue) 60%,var(--cyan));box-shadow:0 0 12px rgba(19,155,253,.7);width:0;transition:width 1.2s cubic-bezier(.2,.7,.2,1)}
/* ---------- story + resume ---------- */
.op-story-grid{display:grid;grid-template-columns:1.08fr .92fr;gap:28px;align-items:stretch}
.op-story-cards{display:grid;gap:20px;grid-template-rows:repeat(3,1fr)}
.op-story-title{font-family:'Montserrat',sans-serif;font-weight:600;font-size:22px;margin-bottom:12px}
.op-story-title b{color:var(--blue);font-weight:700}
.op-story-text{color:var(--muted);font-size:17px;line-height:1.75}
.op-shot{position:relative;border-radius:18px;overflow:hidden;border:1px solid var(--line);background:linear-gradient(150deg,#0B1535 0%,#070C20 55%,rgba(19,155,253,.25) 130%);box-shadow:0 24px 60px -24px rgba(19,155,253,.35)}
.op-shot img{width:100%;height:100%;object-fit:cover;transition:transform .6s ease}
.op-shot:hover img{transform:scale(1.05)}
.op-shot-fallback{position:absolute;inset:0;display:grid;place-items:center;text-align:center;padding:20px}
.op-shot-fallback b{font-family:'Montserrat',sans-serif;font-weight:900;font-size:44px;color:#fff;text-shadow:0 0 24px var(--blue)}
.op-shot-fallback span{display:block;margin-top:8px;color:var(--muted);font-size:14px;letter-spacing:1px;text-transform:uppercase}
.op-story-grid .op-shot,.op-resume-grid .op-shot{height:100%;min-height:400px}
/* rotating ring + pulsing dots */
.op-shot-wrap{position:relative;flex:1;display:flex;min-width:0}
.op-shot-wrap > .op-shot{flex:1;position:relative;z-index:1}
.op-ring-deco{position:absolute;inset:-7%;border-radius:50%;border:1px solid rgba(189,189,189,.35);animation:opSpin360 30s linear infinite;z-index:0;pointer-events:none;will-change:transform}
.op-ring-deco::before,.op-ring-deco::after{content:" ";position:absolute;width:14px;height:14px;border-radius:50%;animation:opZoomDot 4s ease-in-out infinite}
.op-ring-deco::before{right:15%;top:11%;background:var(--cyan);box-shadow:0 0 12px rgba(0,170,255,.8)}
.op-ring-deco::after{bottom:6%;right:25%;background:var(--amber);box-shadow:0 0 12px rgba(243,171,6,.8);animation-delay:2s}
@keyframes opZoomDot{0%,100%{transform:scale(1)}50%{transform:scale(.25)}}
.op-ken img{animation:opKen 24s ease-in-out infinite alternate}
@keyframes opKen{from{transform:scale(1) translate(0,0)}to{transform:scale(1.1) translate(2%,-2%)}}
.op-resume-grid{display:grid;grid-template-columns:1.05fr .95fr;gap:28px;align-items:stretch}
.op-exp-cards{display:grid;gap:20px;grid-template-rows:repeat(2,1fr)}
.op-exp-role{font-family:'Montserrat',sans-serif;font-weight:700;font-size:24px;margin-bottom:8px}
.op-exp-meta{color:var(--blue);font-weight:600;font-size:15px;letter-spacing:.6px;text-transform:uppercase;margin-bottom:14px}
.op-exp-text{color:var(--muted);font-size:17px;line-height:1.75}
/* ---------- rubik cube ---------- */
.op-cube-wrap{position:relative;height:230vh;width:100%;overflow-anchor:none}
.op-cube-sticky{position:absolute;top:0;left:0;width:100%;height:100vh;height:100svh;min-height:520px;display:grid;place-items:center;overflow:hidden;perspective:1200px;z-index:20;pointer-events:none}
.op-cube-stage{width:240px;height:240px;position:relative;z-index:2;transform-style:preserve-3d;transform:rotateX(-24deg) rotateY(-34deg);will-change:transform}
.op-cube{position:absolute;inset:0;transform-style:preserve-3d}
.op-sticker{position:absolute;left:50%;top:50%;width:58px;height:58px;margin:-29px 0 0 -29px;border:2px solid var(--navy);border-radius:6px;backface-visibility:hidden;transform-origin:50% 50%;will-change:transform;
box-shadow:inset 0 2px 4px rgba(255,255,255,.2),inset 0 -4px 7px rgba(0,0,0,.28),0 2px 6px rgba(0,0,0,.18)}
.op-sticker.blue{background:var(--blue)}
.op-sticker.white{background:#fff}
.op-sticker.navy{background:var(--navy-2)}
.op-sticker.logo{background:linear-gradient(135deg,#2cb6ff 0%,#0f8ce6 55%,#0b6fb8 100%);display:grid;place-items:center;color:#fff;font-family:'Montserrat',sans-serif;font-size:22px;font-weight:900;letter-spacing:-2px;text-shadow:0 2px 8px rgba(0,0,0,.3)}
.op-cube-shadow{position:absolute;z-index:0;width:330px;height:150px;border-radius:50%;background:radial-gradient(ellipse,rgba(19,155,253,.24),transparent 68%);transform:translateY(130px);filter:blur(14px);pointer-events:none;transition:opacity .4s}
/* orbiting tool ring */
.op-cube-orbit{--orbit-size:min(620px,92vw,80vh);--chip:clamp(48px,11vw,82px);
position:absolute;left:50%;top:50%;width:var(--orbit-size);height:var(--orbit-size);transform:translate(-50%,-50%);pointer-events:none;z-index:1}
.op-orbit-ring{position:absolute;inset:0;border-radius:50%;border:1.5px solid rgba(154,164,190,.38);
box-shadow:0 0 34px rgba(19,155,253,.10),inset 0 0 44px rgba(19,155,253,.06);
animation:opOrbitSpin 30s linear infinite;will-change:transform}
.op-orbit-slot{position:absolute;left:50%;top:50%;width:0;height:0;
transform:rotate(var(--a)) translateX(calc(var(--orbit-size) / 2)) rotate(calc(-1 * var(--a)))}
.op-orbit-badge{position:absolute;left:0;top:0;width:var(--chip);height:var(--chip);
margin:calc(var(--chip) / -2) 0 0 calc(var(--chip) / -2);
animation:opOrbitSpinRev 30s linear infinite;will-change:transform}
.op-orbit-chip{width:100%;height:100%;border-radius:50%;display:grid;place-items:center;color:#fff;
background:linear-gradient(160deg,rgba(11,21,53,.92),rgba(7,12,32,.96));
border:1.5px solid rgba(19,155,253,.55);
box-shadow:0 0 18px rgba(19,155,253,.35),0 10px 24px -10px rgba(0,0,0,.7),inset 0 0 14px rgba(19,155,253,.14)}
.op-orbit-chip svg{width:54%;height:54%}
.op-orbit-chip b{font-family:'Montserrat',sans-serif;font-weight:800;font-size:calc(var(--chip) * .3);letter-spacing:.5px;text-shadow:0 0 12px rgba(19,155,253,.8)}
@keyframes opOrbitSpin{to{transform:rotate(360deg)}}
@keyframes opOrbitSpinRev{to{transform:rotate(-360deg)}}
.op-cube-hint{position:absolute;bottom:9%;left:50%;transform:translateX(-50%);color:rgba(255,255,255,.55);font-size:14px;letter-spacing:.02em;display:flex;flex-direction:column;align-items:center;gap:6px;z-index:5}
.op-cube-hint svg{animation:opBob 1.6s ease-in-out infinite}
@keyframes opBob{0%,100%{transform:translateY(0)}50%{transform:translateY(5px)}}
.op-cube-solved{position:absolute;bottom:9%;left:50%;transform:translateX(-50%) translateY(8px);color:var(--blue);font-family:'Montserrat',sans-serif;font-weight:700;font-size:15px;letter-spacing:2px;text-transform:uppercase;text-shadow:0 0 16px rgba(19,155,253,.7);opacity:0;transition:opacity .4s,transform .4s;z-index:5}
.op-cube-solved.on{opacity:1;transform:translateX(-50%) translateY(0)}
.op-cube-dots{position:absolute;bottom:calc(9% + 34px);left:50%;transform:translateX(-50%);display:flex;gap:10px;z-index:5;opacity:0;transition:opacity .3s}
.op-cube-dots.visible{opacity:1}
.op-dot{width:7px;height:7px;border-radius:50%;background:rgba(255,255,255,.18);transition:background .25s,transform .25s}
.op-dot.current{background:rgba(19,155,253,.65);transform:scale(1.4)}
.op-dot.done{background:var(--blue)}
/* ---------- portfolio showcase rows ---------- */
.op-showcase{display:grid;gap:clamp(48px,5vw,72px);margin-bottom:0}
.op-project-row{display:grid;grid-template-columns:1.12fr .88fr;gap:clamp(32px,4.5vw,72px);align-items:center}
.op-project-row.flip .op-project-media-col{order:2}
.op-project-row.flip .op-project-info{order:1}
.op-project-media-col{position:relative}
.op-project-media{aspect-ratio:16/10;margin:0}
.op-project-num{position:absolute;top:-26px;left:-8px;z-index:4;font-family:'Montserrat',sans-serif;font-weight:900;font-size:clamp(56px,5vw,84px);line-height:1;color:transparent;-webkit-text-stroke:1.5px rgba(19,155,253,.5);pointer-events:none;user-select:none}
.op-project-row.flip .op-project-num{left:auto;right:-8px}
.op-project-tag{display:inline-flex;align-items:center;gap:9px;color:var(--blue);font-weight:600;font-size:14px;letter-spacing:1.5px;text-transform:uppercase;margin-bottom:16px}
.op-project-tag::before{content:" ";width:7px;height:7px;border-radius:50%;background:var(--blue);box-shadow:0 0 10px var(--blue)}
.op-project-title{font-family:'Montserrat',sans-serif;font-weight:700;font-size:clamp(22px,2vw,30px);line-height:1.3;margin-bottom:16px}
.op-project-desc{color:var(--muted);font-size:17px;line-height:1.75;margin-bottom:30px;max-width:520px}
/* ---------- full-bleed pillars ---------- */
.op-pillars-stack{display:grid;gap:22px;margin-top:56px;width:100vw;margin-left:calc(50% - 50vw);margin-right:calc(50% - 50vw)}
.op-pillar-row{position:relative;display:grid;grid-template-columns:96px 1fr auto;align-items:center;gap:clamp(24px,3vw,48px);
padding-block:34px;
padding-inline:max(clamp(20px,4vw,56px),calc((100vw - var(--container)) / 2 + clamp(20px,4vw,56px)));
border:1px solid var(--line);border-left:0;border-right:0;border-radius:0;
background:linear-gradient(160deg,rgba(11,21,53,.72),rgba(7,12,32,.92));overflow:hidden;
transition:border-color .35s,box-shadow .35s,transform .35s}
.op-pillar-row::before{content:" ";position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity .35s;background:radial-gradient(60% 120% at 12% 50%,rgba(19,155,253,.12),transparent 70%)}
.op-pillar-row:hover{border-color:rgba(19,155,253,.55);box-shadow:0 18px 50px -18px rgba(19,155,253,.45);transform:translateY(-4px)}
.op-pillar-row:hover::before{opacity:1}
.op-pillar-icon{position:relative;z-index:1;width:72px;height:72px;border-radius:50%;display:grid;place-items:center;background:var(--blue);color:#fff;box-shadow:0 0 26px rgba(19,155,253,.55),0 10px 26px -8px rgba(19,155,253,.7);transition:background .3s,box-shadow .3s,transform .3s}
.op-pillar-icon::after{content:" ";position:absolute;inset:-8px;border-radius:50%;border:1.5px dashed rgba(19,155,253,.45);animation:opSpin360 14s linear infinite;pointer-events:none}
.op-pillar-row:hover .op-pillar-icon{background:var(--navy);box-shadow:0 0 0 4px #fff,0 0 30px rgba(19,155,253,.8);transform:scale(1.06)}
.op-pillar-body{position:relative;z-index:1;min-width:0}
.op-pillar-title{font-family:'Montserrat',sans-serif;font-weight:600;font-size:clamp(21px,1.7vw,25px);margin-bottom:10px}
.op-pillar-text{color:var(--muted);font-size:16.5px;line-height:1.75;max-width:760px}
.op-pillar-cta{position:relative;z-index:1;justify-self:end}
/* ---------- Nanuk letter-roll button ---------- */
.op-btnx{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:10px;
padding:15px 32px;min-height:50px;border-radius:6px;border:0;cursor:pointer;white-space:nowrap;
font-family:'Montserrat',sans-serif;font-weight:700;font-size:14.5px;letter-spacing:.4px;color:#fff;
background:linear-gradient(90deg,var(--blue-deep) 0%,var(--blue) 55%,var(--cyan) 130%);
background-size:160% 100%;background-position:0% 0;
box-shadow:0 12px 26px -12px rgba(19,155,253,.65),inset 0 1px 0 rgba(255,255,255,.18);
transition:background-position .45s ease,box-shadow .35s,transform .35s}
.op-btnx:hover,.op-btnx:focus-visible{background-position:95% 0;box-shadow:0 16px 34px -12px rgba(19,155,253,.85),inset 0 1px 0 rgba(255,255,255,.25);transform:translateY(-2px)}
.op-btnx:active{transform:translateY(0)}
.op-btnx:disabled{opacity:.7;cursor:wait;transform:none}
.op-btnx-text{display:inline-flex;overflow:hidden;line-height:1.25}
.op-btnx-text .op-ch{display:inline-block;white-space:pre;will-change:transform,opacity}
.op-btnx:hover .op-ch,.op-btnx:focus-visible .op-ch{animation:opNanuk1 .5s cubic-bezier(.75,0,.125,1) var(--d,0s) forwards}
.op-btnx:hover .op-ch:nth-child(even),.op-btnx:focus-visible .op-ch:nth-child(even){animation-name:opNanuk2}
@keyframes opNanuk1{0%,100%{opacity:1;transform:translate3d(0,0,0)}49%{opacity:1;transform:translate3d(0,100%,0)}50%{opacity:0;transform:translate3d(0,100%,0)}51%{opacity:0;transform:translate3d(0,-100%,0)}}
@keyframes opNanuk2{0%,100%{opacity:1;transform:translate3d(0,0,0)}49%{opacity:1;transform:translate3d(0,-100%,0)}50%{opacity:0;transform:translate3d(0,-100%,0)}51%{opacity:0;transform:translate3d(0,100%,0)}}
.op-btnx-ico{display:inline-flex;transition:transform .3s}
.op-btnx:hover .op-btnx-ico{transform:translateX(3px)}
/* ---------- process ---------- */
.op-process{position:relative;width:100%;max-width:1535px;margin:56px auto 0;padding:2px;border-radius:30px;background:var(--navy);overflow:hidden;display:flex;
box-shadow:0 15px 60px -15px rgba(19,155,253,.4),0 30px 100px -30px rgba(0,0,0,.9)}
.op-process::before{content:" ";position:absolute;width:160%;padding-bottom:160%;top:50%;left:50%;transform:translate(-50%,-50%);z-index:0;will-change:transform;
background-image:conic-gradient(transparent,#139BFD,#ffffff,transparent 25%);animation:opSpin 6s linear infinite}
@keyframes opSpin{from{transform:translate(-50%,-50%) rotate(0)}to{transform:translate(-50%,-50%) rotate(360deg)}}
.op-process-inner{position:relative;z-index:1;width:100%;border-radius:28px;background:var(--navy);background-image:radial-gradient(circle at 50% 50%,rgba(19,155,253,.08) 0%,transparent 80%);padding:76px 44px;display:grid;grid-template-columns:repeat(3,1fr);gap:36px}
.op-process-inner::after{content:" ";position:absolute;top:99px;left:10%;width:80%;height:1px;z-index:0;background:linear-gradient(90deg,transparent,rgba(19,155,253,.3),rgba(255,255,255,.5),rgba(19,155,253,.3),transparent)}
.op-step{position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;text-align:center;transition:transform .3s}
.op-step:hover{transform:translateY(-10px)}
.op-step-n{width:46px;height:46px;border-radius:50%;background:#fff;color:var(--navy);display:flex;align-items:center;justify-content:center;font-weight:900;font-size:17px;margin-bottom:30px;font-family:'Montserrat',sans-serif;box-shadow:0 0 18px rgba(19,155,253,.5);animation:opPulse 3s ease-in-out infinite;will-change:transform}
@keyframes opPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.14)}}
.op-step-title{font-family:'Montserrat',sans-serif;font-weight:700;font-size:25px;letter-spacing:.5px;margin-bottom:16px}
.op-step-text{color:rgba(255,255,255,.78);font-size:17px;line-height:1.7;max-width:340px}
/* ============================================================
v4 TIMELINE — background removed, GlowCard boxes,
real dot element so GSAP can pop it, GSAP-mode transitions
============================================================ */
.op-tl-sec{background:transparent}
.op-tl{position:relative;display:flex;flex-direction:column;gap:64px;max-width:1180px;margin:0 auto}
.op-tl-spine{position:absolute;top:0;bottom:0;left:50%;width:4px;transform:translateX(-50%);border-radius:4px;background:rgba(19,155,253,.12);overflow:hidden}
.op-tl-spine-fill{position:absolute;inset:0;border-radius:4px;transform-origin:top;transform:scaleY(0);will-change:transform;
background:linear-gradient(to bottom,var(--cyan),var(--blue) 45%,var(--violet));box-shadow:0 0 14px rgba(19,155,253,.55)}
.op-tl-item{position:relative;display:grid;grid-template-columns:1fr 1fr}
.op-tl-dot{position:absolute;top:50%;left:50%;width:18px;height:18px;transform:translate(-50%,-50%) scale(0);border-radius:50%;background:var(--bg);border:2px solid var(--blue);box-shadow:0 0 10px rgba(19,155,253,.6);z-index:2;
transition:transform .5s cubic-bezier(.34,1.56,.64,1),background .3s,box-shadow .3s}
.op-tl-item.dot-on .op-tl-dot{transform:translate(-50%,-50%) scale(1)}
.op-tl-item.dot-on:hover .op-tl-dot{background:var(--blue);box-shadow:0 0 22px rgba(19,155,253,.9)}
.op-tl-item:nth-child(odd) .op-tl-card{grid-column:1;justify-self:end;margin-right:72px}
.op-tl-item:nth-child(even) .op-tl-card{grid-column:2;justify-self:start;margin-left:72px}
.op-tl-card{position:relative;width:min(470px,100%);min-width:0;opacity:0;transition:opacity .7s ease,transform .7s cubic-bezier(.2,.7,.2,1)}
.op-tl-item:nth-child(odd) .op-tl-card{transform:translateX(-56px)}
.op-tl-item:nth-child(even) .op-tl-card{transform:translateX(56px)}
.op-tl-item.card-on .op-tl-card{opacity:1;transform:translateX(0)}
.op-tl-card .op-glow{transition:transform .35s ease}
.op-tl-item.card-on .op-tl-card:hover .op-glow{transform:translateY(-4px)}
.op-tl-card .op-glow-content{padding:38px 32px 32px}
.op-tl-icon{position:absolute;top:0;left:50%;width:48px;height:48px;transform:translate(-50%,-50%) scale(0);display:grid;place-items:center;border-radius:50%;background:var(--navy);border:1px solid var(--line);color:var(--blue);z-index:6;
transition:transform .55s cubic-bezier(.34,1.56,.64,1) .15s,border-color .3s,box-shadow .3s}
.op-tl-item.card-on .op-tl-icon{transform:translate(-50%,-50%) scale(1)}
.op-tl-item.card-on .op-tl-card:hover .op-tl-icon{transform:translate(-50%,-50%) scale(1.15);border-color:var(--blue);box-shadow:0 0 16px rgba(19,155,253,.6)}
.op-tl-date{font-size:14px;letter-spacing:.6px;color:var(--blue);font-weight:600}
.op-tl-title{font-family:'Montserrat',sans-serif;font-size:25px;line-height:1.25;font-weight:700;color:#fff;transition:color .3s,text-shadow .3s}
.op-tl-card:hover .op-tl-title{color:var(--blue);text-shadow:0 0 14px rgba(19,155,253,.4)}
.op-tl-body{font-size:16px;line-height:1.75;color:var(--muted)}
/* GSAP mode: entrance owned by GSAP, hover transitions re-armed after */
.op-tl-gsap .op-tl-card{transition:none}
.op-tl-gsap .op-tl-dot,.op-tl-gsap .op-tl-icon{transition:background .3s,border-color .3s,box-shadow .3s}
.op-tl-gsap .op-tl-item.dot-on .op-tl-dot{transition:transform .3s,background .3s,box-shadow .3s}
.op-tl-gsap .op-tl-item.card-on .op-tl-icon{transition:transform .3s cubic-bezier(.34,1.56,.64,1),border-color .3s,box-shadow .3s}
/* ---------- testimonials coverflow ---------- */
.op-tc-sec{background:radial-gradient(60% 55% at 50% 52%,rgba(4,107,210,.16),transparent 70%)}
.op-tc{--dx1:395px;--dx2:650px;position:relative}
.op-tc-stage{position:relative;max-width:1500px;height:460px;margin:0 auto;perspective:1800px;touch-action:pan-y}
.op-tc-card{position:absolute;top:50%;left:50%;width:min(440px,84vw);height:384px;padding:48px 52px 40px;border-radius:26px;background:rgba(11,21,53,.94);border:1px solid var(--line);box-shadow:0 10px 40px rgba(0,0,0,.4);cursor:pointer;opacity:0;pointer-events:none;transform:translate(-50%,-50%) scale(.7);
transition:transform .6s cubic-bezier(.22,.8,.3,1),opacity .5s ease,border-color .3s,box-shadow .3s,background .3s}
.op-tc-card[data-pos="0"]{z-index:5;opacity:1;pointer-events:auto;cursor:default;transform:translate(-50%,-50%)}
.op-tc-card[data-pos="-1"]{z-index:4;opacity:1;pointer-events:auto;transform:translate(-50%,-50%) translateX(calc(-1 * var(--dx1))) rotateY(-22deg) scale(.88)}
.op-tc-card[data-pos="1"]{z-index:4;opacity:1;pointer-events:auto;transform:translate(-50%,-50%) translateX(var(--dx1)) rotateY(22deg) scale(.88)}
.op-tc-card[data-pos="-2"]{z-index:3;opacity:.85;pointer-events:auto;transform:translate(-50%,-50%) translateX(calc(-1 * var(--dx2))) rotateY(-26deg) scale(.76)}
.op-tc-card[data-pos="2"]{z-index:3;opacity:.85;pointer-events:auto;transform:translate(-50%,-50%) translateX(var(--dx2)) rotateY(26deg) scale(.76)}
.op-tc-card[data-pos="hide"]{z-index:1}
.op-tc-card:hover,.op-tc-card:focus-visible{border-color:var(--blue);background:linear-gradient(155deg,rgba(4,107,210,.5) 0%,rgba(11,21,53,.95) 55%,#070C20 100%);box-shadow:0 0 32px rgba(19,155,253,.55),0 0 70px rgba(122,92,255,.22),inset 0 0 40px rgba(19,155,253,.14);outline:none}
.op-tc-top{display:flex;align-items:center;gap:20px}
.op-tc-avatar{flex:0 0 92px;width:92px;height:92px;border-radius:50%;display:grid;place-items:center;background:rgba(19,155,253,.12);border:3px solid rgba(19,155,253,.55);color:var(--blue);font-family:'Montserrat',sans-serif;font-size:30px;font-weight:800;letter-spacing:1px;transition:border-color .3s,box-shadow .3s,background .3s}
.op-tc-card:hover .op-tc-avatar{border-color:var(--blue);background:rgba(19,155,253,.2);box-shadow:0 0 0 10px rgba(19,155,253,.12),0 0 22px rgba(19,155,253,.55)}
.op-tc-name{font-family:'Montserrat',sans-serif;font-size:27px;line-height:1.15;font-weight:700;color:#fff;margin-bottom:5px}
.op-tc-role{font-size:16px;color:var(--blue);font-weight:500}
.op-tc-text{margin-top:26px;font-size:19px;line-height:1.65;font-weight:600;color:rgba(255,255,255,.92)}
.op-tc-q{position:absolute;font-size:30px;line-height:1;font-family:Georgia,serif;color:rgba(19,155,253,.5)}
.op-tc-q.open{left:34px;top:158px}
.op-tc-q.close{right:34px;bottom:26px}
.op-tc-arrow{position:absolute;top:50%;z-index:10;width:48px;height:72px;margin-top:-36px;display:grid;place-items:center;border-radius:10px;color:var(--blue-deep);transition:color .25s,transform .25s}
.op-tc-arrow:hover,.op-tc-arrow:focus-visible{color:var(--blue);outline:none}
.op-tc-arrow.prev{left:0}
.op-tc-arrow.next{right:0}
.op-tc-arrow.prev:hover{transform:translateX(-3px)}
.op-tc-arrow.next:hover{transform:translateX(3px)}
.op-tc-arrow svg{width:26px;height:50px}
.op-tc-dots{display:flex;justify-content:center;gap:10px;margin-top:30px}
.op-tc-dot{width:9px;height:9px;padding:0;border-radius:50%;background:rgba(19,155,253,.2);transition:background .3s,transform .3s,box-shadow .3s}
.op-tc-dot:hover{background:rgba(19,155,253,.5)}
.op-tc-dot.on{background:var(--blue);transform:scale(1.3);box-shadow:0 0 10px rgba(19,155,253,.7)}
/* ---------- contact ---------- */
.op-form{max-width:960px;margin:0 auto;display:grid;grid-template-columns:1fr 1fr;gap:26px}
.op-field{display:flex;flex-direction:column;gap:10px}
.op-field.full{grid-column:1/-1}
.op-label{font-weight:600;font-size:14px;letter-spacing:.8px;text-transform:uppercase;color:rgba(255,255,255,.85)}
.op-label i{font-style:normal;color:var(--blue)}
.op-input,.op-textarea{width:100%;background:rgba(7,12,32,.72);border:1px solid rgba(19,155,253,.28);border-radius:10px;padding:15px 18px;color:#fff;font:inherit;font-size:16px;transition:border-color .25s,box-shadow .25s}
.op-textarea{resize:vertical;min-height:140px}
.op-input::placeholder,.op-textarea::placeholder{color:rgba(255,255,255,.38)}
.op-input:focus,.op-textarea:focus{outline:none;border-color:var(--blue);box-shadow:0 0 0 3px rgba(19,155,253,.18)}
.op-field.has-error .op-input,.op-field.has-error .op-textarea{border-color:var(--danger)}
.op-error{color:var(--danger);font-size:14px}
.op-submit{grid-column:1/-1;justify-self:center;margin-top:14px;padding:16px 58px;font-size:16px}
.op-form-note{grid-column:1/-1;text-align:center;color:rgba(255,255,255,.5);font-size:14px;margin-top:6px}
.op-sent{max-width:660px;margin:0 auto;text-align:center;padding:52px 36px;border:1px solid rgba(52,211,153,.4);border-radius:20px;background:linear-gradient(160deg,rgba(11,21,53,.8),rgba(7,12,32,.9));box-shadow:0 0 50px -12px rgba(52,211,153,.35);animation:opFadeIn .5s ease both}
.op-sent-icon{width:66px;height:66px;margin:0 auto 22px;border-radius:50%;display:grid;place-items:center;color:var(--success);border:2px solid var(--success);box-shadow:0 0 24px rgba(52,211,153,.5)}
.op-sent h3{font-family:'Montserrat',sans-serif;font-size:27px;font-weight:700;margin-bottom:14px}
.op-sent p{color:var(--muted);font-size:17px;line-height:1.75;margin-bottom:32px}
.op-sent a{color:var(--blue)}
/* ---------- footer ---------- */
.op-footer{position:relative;padding:76px 0 0;border-top:1px solid rgba(19,155,253,.14);background:linear-gradient(180deg,rgba(7,12,32,.4),rgba(5,10,25,.9))}
.op-footer::before{content:" ";position:absolute;inset:0;pointer-events:none;
background:radial-gradient(circle at 92% 0%,transparent 118px,rgba(255,255,255,.05) 119px,transparent 121px),radial-gradient(circle at 92% 0%,transparent 178px,rgba(19,155,253,.07) 179px,transparent 181px),radial-gradient(circle at 92% 0%,transparent 238px,rgba(255,255,255,.04) 239px,transparent 241px)}
.op-footer-grid{display:grid;grid-template-columns:1.2fr 1fr .8fr;gap:clamp(32px,4vw,72px);padding-bottom:56px}
.op-footer-h{font-family:'Montserrat',sans-serif;font-weight:700;font-size:clamp(28px,2.6vw,42px);line-height:1.3}
.op-footer-h em{font-style:normal;color:var(--blue);text-shadow:0 0 20px rgba(19,155,253,.6)}
.op-footer-sub{font-family:'Montserrat',sans-serif;font-weight:600;font-size:21px;margin-bottom:24px}
/* overlay wipe reveal */
.op-wipe{position:relative;display:inline-block;opacity:0}
.op-wipe::after{content:" ";position:absolute;inset:-3px -8px;border-radius:3px;background:linear-gradient(90deg,var(--blue),var(--violet));transform:scaleX(0);transform-origin:left}
.op-reveal.is-in .op-wipe{animation:opWipeText .01s .45s forwards}
.op-reveal.is-in .op-wipe::after{animation:opWipeBar .9s cubic-bezier(.7,0,.3,1) forwards}
@keyframes opWipeText{to{opacity:1}}
@keyframes opWipeBar{0%{transform:scaleX(0);transform-origin:left}45%{transform:scaleX(1);transform-origin:left}55%{transform:scaleX(1);transform-origin:right}100%{transform:scaleX(0);transform-origin:right}}
.op-contact-list li{position:relative;display:flex;align-items:center;gap:15px;margin-bottom:16px;transition:transform .3s}
.op-contact-list li::before{content:" ";width:8px;height:8px;border-radius:50%;background:var(--blue);box-shadow:0 0 10px var(--blue);flex-shrink:0}
.op-contact-list li:hover{transform:translateX(8px)}
.op-contact-label{font-weight:600;color:var(--blue);margin-right:2px;font-size:17px}
.op-contact-link{position:relative;color:#fff;font-size:17px;letter-spacing:.5px;transition:color .3s,text-shadow .3s}
.op-contact-link::after{content:" ";position:absolute;left:0;bottom:-2px;width:0;height:1px;background:var(--blue);transition:width .3s}
.op-contact-link:hover{color:var(--blue);text-shadow:0 0 15px rgba(19,155,253,.5)}
.op-contact-link:hover::after{width:100%}
.op-contact-text{color:rgba(255,255,255,.8);font-size:17px}
.op-footer .op-socials{gap:18px}
.op-footer .op-social{width:44px;height:44px;border-radius:50%;border:1px solid var(--line);display:grid;place-items:center;background:rgba(19,155,253,.06)}
.op-footer .op-social:hover{background:var(--blue);color:#fff;border-color:var(--blue);box-shadow:0 0 20px rgba(19,155,253,.6)}
.op-footer-bottom{border-top:1px solid rgba(19,155,253,.12);padding:24px 0;display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;color:rgba(255,255,255,.6);font-size:15px}
.op-footer-bottom a{color:rgba(255,255,255,.75);transition:color .25s}
.op-footer-bottom a:hover{color:var(--blue)}
/* ---------- scroll top + progress ring ---------- */
.op-scrolltop{--ring:#fff;--track:rgba(255,255,255,.3);position:fixed;right:26px;bottom:26px;z-index:60;width:50px;height:50px;border-radius:50%;background:var(--blue);color:#fff;display:grid;place-items:center;box-shadow:0 8px 24px rgba(19,155,253,.45);opacity:0;pointer-events:none;transform:translateY(12px);transition:opacity .3s,transform .3s,background .3s,color .3s}
.op-scrolltop.is-visible{opacity:1;pointer-events:auto;transform:translateY(0)}
.op-scrolltop:hover{background:#fff;color:var(--navy);--ring:var(--blue);--track:rgba(7,12,32,.18)}
.op-scrolltop .op-ring-svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.op-scrolltop .op-ring-svg path{fill:none;stroke-width:5}
.op-scrolltop .op-ring-svg .track{stroke:var(--track)}
.op-scrolltop .op-ring-svg .bar{stroke:var(--ring);stroke-linecap:round;transition:stroke-dashoffset .1s linear}
.op-scrolltop > svg:last-child{position:relative;z-index:1}
/* ---------- reveals ---------- */
.op-reveal{opacity:0;transition:opacity .8s ease,transform 1s cubic-bezier(.2,.7,.2,1)}
.op-reveal.up{transform:translateY(56px)}
.op-reveal.left{transform:translateX(-32px)}
.op-reveal.right{transform:translateX(32px)}
.op-reveal.is-in{opacity:1;transform:none}
@keyframes opFadeDown{from{opacity:0;transform:translateY(-22px)}to{opacity:1;transform:none}}
@keyframes opFadeIn{from{opacity:0}to{opacity:1}}
@keyframes opFadeLeft{from{opacity:0;transform:translateX(-28px)}to{opacity:1;transform:none}}
@keyframes opFadeRight{from{opacity:0;transform:translateX(28px)}to{opacity:1;transform:none}}
/* ---------- cinematic content motion pack ---------- */
.op-reveal{position:relative;isolation:isolate;overflow:visible}
.op-reveal::before{content:" ";position:absolute;inset:-10px -14px;z-index:-1;pointer-events:none;opacity:0;background-image:radial-gradient(circle,rgba(19,155,253,.55) 1px,transparent 1.5px);background-size:13px 13px;mask-image:radial-gradient(ellipse at center,#000 0%,transparent 72%);transform:scale(.72)}
.op-reveal.is-in::before{animation:opDotsBloom 1.15s cubic-bezier(.16,1,.3,1) both}
@keyframes opDotsBloom{0%{opacity:0;transform:scale(.72);background-position:0 18px}35%{opacity:.72}100%{opacity:0;transform:scale(1.12);background-position:0 0}}
.op-reveal.is-in :is(h2,h3,.op-section-lead,.op-stat-text,.op-footer-h){animation:opTextLift .82s cubic-bezier(.16,1,.3,1) both}
.op-reveal.is-in :is(h2,h3){animation-delay:var(--motion-delay,0ms)}
@keyframes opTextLift{0%{opacity:0;transform:translateY(22px);filter:blur(7px);letter-spacing:.035em}65%{filter:blur(0)}100%{opacity:1;transform:translateY(0);letter-spacing:normal}}
.op-reveal.is-in :is(img,.op-shot,.op-project-media,.op-project-image){animation:opImageReveal 1.05s cubic-bezier(.16,1,.3,1) both;transform-origin:center}
@keyframes opImageReveal{0%{opacity:0;clip-path:inset(0 0 100% 0 round 14px);transform:scale(1.08) rotate(-1deg);filter:brightness(1.6) saturate(1.35)}55%{opacity:1;clip-path:inset(0 0 0 0 round 14px);filter:brightness(1.12) saturate(1.2)}100%{opacity:1;clip-path:inset(0 0 0 0 round 14px);transform:scale(1) rotate(0);filter:none}}
.op-reveal.is-in :is(.op-svc,.op-glow){animation:opCardPop .85s cubic-bezier(.16,1,.3,1) both}
@keyframes opCardPop{0%{opacity:0;transform:translateY(32px) scale(.965);filter:blur(5px)}100%{opacity:1;transform:translateY(0) scale(1);filter:none}}
.op-reveal.is-in .op-kicker{animation:opKickerScan .8s cubic-bezier(.16,1,.3,1) both}
@keyframes opKickerScan{0%{opacity:0;transform:translateX(-24px);filter:blur(4px)}65%{filter:blur(0)}100%{opacity:1;transform:none}}
.op-shot img,.op-project-media img{transition:transform .9s cubic-bezier(.2,.7,.2,1),filter .6s ease}
.op-shot:hover img,.op-project-media:hover img{transform:scale(1.055);filter:saturate(1.18) contrast(1.04)}
.op-svc-icon,.op-svc-back-icon{transition:transform .65s cubic-bezier(.2,.8,.2,1),box-shadow .4s}
.op-svc:hover .op-svc-icon{transform:translateY(-5px) rotate(-8deg);box-shadow:0 0 28px rgba(19,155,253,.35)}
@media(prefers-reduced-motion:reduce){
.op-reveal::before{animation:none!important;display:none!important}
.op-reveal.is-in :is(h2,h3,.op-section-lead,.op-stat-text,.op-footer-h,img,.op-shot,.op-project-media,.op-project-image,.op-svc,.op-glow){animation:none!important;filter:none!important;clip-path:none!important;transform:none!important}
}
/* ---------- responsive ---------- */
@media (max-width:1200px){
.op-process-inner{padding:60px 26px}
.op-step-title{font-size:22px}
.op-step-text{max-width:260px;font-size:16px}
.op-pillar-row{grid-template-columns:84px 1fr auto;padding-block:30px}
}
@media (max-width:1100px){.op-tc{--dx1:330px;--dx2:520px}}
@media (max-width:1024px){
.op-nav,.op-underline{display:none}
.op-burger{display:inline-flex}
.op-socials{margin-left:auto}
.op-hero-grid{grid-template-columns:1fr}
.op-tilt{margin-inline:auto;height:340px;max-width:560px}
.op-services-grid{grid-template-columns:1fr 1fr}
.op-skills-grid,.op-story-grid,.op-resume-grid{grid-template-columns:1fr}
.op-story-cards{grid-template-rows:none}
.op-exp-cards{grid-template-rows:none}
.op-story-grid .op-shot,.op-resume-grid .op-shot{min-height:320px;aspect-ratio:16/10}
.op-project-row{grid-template-columns:1fr;gap:28px}
.op-project-row.flip .op-project-media-col{order:1}
.op-project-row.flip .op-project-info{order:2}
.op-project-num{top:-20px;left:6px}
.op-project-row.flip .op-project-num{right:auto;left:6px}
.op-project-desc{max-width:none}
.op-pillar-row{grid-template-columns:72px 1fr;grid-template-rows:auto auto;row-gap:20px}
.op-pillar-icon{width:64px;height:64px}
.op-pillar-cta{grid-column:2;justify-self:start}
.op-footer-grid{grid-template-columns:1fr}
}
@media (max-width:860px){
.op-tl-spine{left:14px}
.op-tl-item{grid-template-columns:1fr}
.op-tl-dot{left:14px}
.op-tl-item:nth-child(odd) .op-tl-card,.op-tl-item:nth-child(even) .op-tl-card{grid-column:1;justify-self:stretch;width:auto;margin:0 0 0 44px;transform:translateX(40px)}
.op-tl-item.card-on .op-tl-card{transform:translateX(0)}
.op-tl-card .op-glow-content{padding:32px 24px 26px}
.op-tl-title{font-size:22px}
}
@media (max-width:768px){
.op{--section-gap:56px}
.op-frame,.op-frame-svg{left:12px;right:12px}
.op-frame-svg{width:calc(100% - 24px)}
.op-sparks span:nth-child(n+11){display:none}
.op-process-inner{grid-template-columns:1fr;gap:52px;padding:52px 22px}
.op-process-inner::after{top:70px;left:50%;width:1px;height:75%;transform:translateX(-50%);background:linear-gradient(180deg,transparent,rgba(19,155,253,.4),transparent)}
.op-step-n{width:42px;height:42px;margin-bottom:22px}
.op-form{grid-template-columns:1fr}
.op-logo img{height:46px}
.op-footer-bottom{justify-content:center;text-align:center}
.op-subhead{margin-top:64px}
.op-pillar-row{grid-template-columns:1fr;text-align:center;justify-items:center;padding-block:32px}
.op-pillar-cta{grid-column:1;justify-self:center}
.op-pillar-text{max-width:none}
.op-ring-deco{inset:-4%}
}
@media (max-width:760px){
.op-tc{--dx1:52vw;--dx2:80vw}
.op-tc-stage{height:430px}
.op-tc-card{padding:40px 28px 34px;height:364px}
.op-tc-card[data-pos="-2"],.op-tc-card[data-pos="2"]{opacity:0;pointer-events:none}
.op-tc-avatar{flex-basis:76px;width:76px;height:76px;font-size:25px}
.op-tc-name{font-size:23px}
.op-tc-role{font-size:15px}
.op-tc-text{font-size:17px;line-height:1.6;margin-top:20px}
.op-tc-q.open{left:14px;top:132px}
.op-tc-q.close{right:16px;bottom:18px}
.op-tc-arrow{width:36px}
.op-tc-arrow svg{width:20px;height:40px}
}
@media (max-width:560px){.op-services-grid,.op-stats-grid{grid-template-columns:1fr}.op-socials{gap:14px}}
@media (max-width:420px){.op-cube-stage{width:190px;height:190px}.op-sticker{width:46px;height:46px;margin:-23px 0 0 -23px}.op-sticker.logo{font-size:17px}}
@media (prefers-reduced-motion:reduce){
html{scroll-behavior:auto}
.op-aurora::before,.op-aurora::after,.op-frame-svg rect,.op-sparks span,.op-process::before,.op-step-n,.op-cube-hint svg{animation:none}
.op-orbit-ring,.op-orbit-badge{animation:none}
.op-preloader{display:none}
.op-clip b{animation:none;clip-path:none}
.op-clip b+b{display:none}
.op-svc-icon::after,.op-pillar-icon::after,.op-ring-deco,.op-ring-deco::before,.op-ring-deco::after,.op-ken img{animation:none}
.op-svc-flip{transition:none}
.op-btnx,.op-btnx-ico{transition:none}
.op-btnx:hover .op-ch,.op-btnx:focus-visible .op-ch{animation:none}
.op-wipe{opacity:1}
.op-wipe::after{display:none}
.op-scrolltop .op-ring-svg .bar{transition:none}
.op-reveal,.op-hello,.op-title,.op-rotator,.op-lead,.op-hero-cta,.op-tilt{animation:none;opacity:1;transform:none;transition:none}
.op-word.in{animation:none;opacity:1}
.op-word.out{animation:none;opacity:0}
.op-cube-hint,.op-cube-dots{display:none}
.op-tc-card,.op-tc-avatar,.op-tc-arrow,.op-tc-dot{transition:none}
.op-tl-card,.op-tl-icon,.op-tl-dot,.op-tl-title,.op-tl-spine-fill,.op-tl-card .op-glow{transition:none}
.op-tl-card{opacity:1;transform:none!important}
.op-tl-icon{transform:translate(-50%,-50%) scale(1)!important}
.op-tl-dot{transform:translate(-50%,-50%) scale(1)!important}
.op-tl-spine-fill{transform:scaleY(1)!important}
.op-pillar-row,.op-pillar-icon,.op-project-row{transition:none}
}
/* ---------- consistent vertical spacing across content ---------- */
.op-hero-grid > div:first-child,
.op-glow-content,
.op-project-info,
.op-pillar-body,
.op-tc-card,
.op-sent,
.op-footer-grid > .op-reveal{
display:flex;
flex-direction:column;
gap:clamp(16px,1.5vw,22px);
}
.op-hero-grid > div:first-child{align-items:flex-start}
.op-hero-grid > div:first-child > *,
.op-glow-content > *,
.op-project-info > *,
.op-pillar-body > *,
.op-tc-card > :not(.op-tc-q),
.op-sent > *,
.op-footer-grid > .op-reveal > *{
margin-block:0!important;
}
.op-container > .op-reveal + .op-reveal{margin-top:clamp(14px,1.4vw,20px)}
.op-container > .op-reveal :is(.op-kicker,.op-h2,.op-section-lead){margin-block:0!important}
.op-container > .op-reveal:has(.op-section-lead){margin-bottom:clamp(28px,3vw,42px)}
.op-form{row-gap:clamp(20px,2vw,26px)}
.op-submit{margin-top:4px}
@media (max-width:768px){
.op-hero-grid > div:first-child,
.op-glow-content,
.op-project-info,
.op-pillar-body,
.op-tc-card,
.op-sent,
.op-footer-grid > .op-reveal{gap:15px}
.op-container > .op-reveal + .op-reveal{margin-top:14px}
}
/* ---------- testimonials: branded dimensional cards ---------- */
.op-tc-sec{position:relative;isolation:isolate;overflow:visible}
.op-tc{width:100%;max-width:1500px;margin-inline:auto;--dx1:clamp(250px,29vw,390px);--dx2:clamp(430px,48vw,650px)}
.op-tc-stage{height:500px;max-width:1500px;margin:0 auto;overflow:visible;isolation:isolate;perspective:1800px;touch-action:pan-y}
.op-tc-card{z-index:2;isolation:isolate;overflow:visible;transform-style:preserve-3d;backface-visibility:hidden;will-change:transform;
background:linear-gradient(148deg,#101e40 0%,#0b1532 52%,#080f25 100%);
border:1px solid rgba(19,155,253,.28);border-radius:24px;
box-shadow:0 18px 42px rgba(0,0,0,.38),inset 0 1px 0 rgba(255,255,255,.07);
transition:transform .65s cubic-bezier(.2,.75,.25,1),opacity .45s ease,border-color .3s,box-shadow .35s,filter .35s;
}
/* Physical side wall: makes each testimonial read as a solid object, not a glowing panel. */
.op-tc-card::after{content:" ";position:absolute;inset:8px -8px -9px 8px;z-index:-2;border-radius:inherit;
background:linear-gradient(145deg,rgba(19,155,253,.28),rgba(7,12,32,.98) 48%,rgba(122,92,255,.22));
border:1px solid rgba(19,155,253,.22);transform:translateZ(-18px);box-shadow:0 20px 28px rgba(0,0,0,.22);pointer-events:none;
}
.op-tc-card::before{content:" ";position:absolute;inset:0;z-index:-1;border-radius:inherit;pointer-events:none;
background:linear-gradient(120deg,rgba(255,255,255,.075),transparent 30%,transparent 70%,rgba(19,155,253,.07));
box-shadow:inset 0 1px 0 rgba(255,255,255,.08),inset 0 -1px 0 rgba(0,0,0,.25);
}
.op-tc-card[data-pos="0"]{z-index:8;opacity:1;pointer-events:auto;cursor:default;border-color:rgba(19,155,253,.68);
transform:translate(-50%,-50%) translateZ(46px) rotateX(1deg);
box-shadow:0 30px 64px rgba(0,0,0,.48),0 12px 28px rgba(4,107,210,.16),inset 0 1px 0 rgba(255,255,255,.11);
}
.op-tc-card[data-pos="0"]:hover,.op-tc-card[data-pos="0"]:focus-visible{transform:translate(-50%,-50%) translateY(-8px) translateZ(64px) rotateX(1.5deg);
border-color:#139BFD;box-shadow:0 38px 78px rgba(0,0,0,.52),0 16px 34px rgba(4,107,210,.22),inset 0 1px 0 rgba(255,255,255,.14);outline:none}
.op-tc-card[data-pos="-1"]{z-index:5;opacity:.92;pointer-events:auto;transform:translate(-50%,-50%) translateX(calc(-1 * var(--dx1))) translateZ(-34px) rotateY(19deg) scale(.88);filter:saturate(.84)}
.op-tc-card[data-pos="1"]{z-index:5;opacity:.92;pointer-events:auto;transform:translate(-50%,-50%) translateX(var(--dx1)) translateZ(-34px) rotateY(-19deg) scale(.88);filter:saturate(.84)}
.op-tc-card[data-pos="-2"]{z-index:3;opacity:.48;pointer-events:auto;transform:translate(-50%,-50%) translateX(calc(-1 * var(--dx2))) translateZ(-100px) rotateY(25deg) scale(.76);filter:saturate(.62)}
.op-tc-card[data-pos="2"]{z-index:3;opacity:.48;pointer-events:auto;transform:translate(-50%,-50%) translateX(var(--dx2)) translateZ(-100px) rotateY(-25deg) scale(.76);filter:saturate(.62)}
.op-tc-card[data-pos="hide"]{z-index:1;opacity:0;pointer-events:none}
.op-tc-top,.op-tc-text,.op-tc-q{position:relative;z-index:1}
.op-tc-top{align-items:center;gap:18px}
.op-tc-avatar{flex:0 0 82px;width:82px;height:82px;border-radius:18px;transform:translateZ(24px) rotate(-3deg);
background:linear-gradient(145deg,rgba(19,155,253,.2),rgba(7,12,32,.8));border:1px solid rgba(19,155,253,.58);
box-shadow:7px 8px 0 rgba(4,107,210,.12),inset 0 1px 0 rgba(255,255,255,.12);color:#54baff;
font-family:'Montserrat',sans-serif;font-size:27px;font-weight:800;transition:transform .35s,box-shadow .35s,border-color .35s}
.op-tc-card[data-pos="0"]:hover .op-tc-avatar{transform:translateZ(34px) rotate(0deg) translateY(-2px);box-shadow:9px 10px 0 rgba(4,107,210,.16),0 10px 24px rgba(19,155,253,.16)}
.op-tc-name{font-size:clamp(21px,2vw,26px);letter-spacing:-.35px}
.op-tc-role{font-size:14px;letter-spacing:.25px;color:#59baff}
.op-tc-text{font-size:clamp(16px,1.35vw,18px);line-height:1.72;font-weight:500;color:rgba(255,255,255,.88);transform:translateZ(15px)}
.op-tc-q{color:rgba(19,155,253,.36);font-size:34px}
.op-tc-q.open{left:0;top:0}.op-tc-q.close{right:0;bottom:0}
.op-tc-arrow{top:50%;z-index:12;width:48px;height:58px;margin-top:-29px;display:grid;place-items:center;border-radius:14px;
background:linear-gradient(145deg,#10254a,#09132c);border:1px solid rgba(19,155,253,.38);color:#fff;
box-shadow:0 8px 18px rgba(0,0,0,.3),inset 0 1px 0 rgba(255,255,255,.08);transition:transform .25s,border-color .25s,background .25s,box-shadow .25s}
.op-tc-arrow:hover,.op-tc-arrow:focus-visible{background:linear-gradient(145deg,#0d5aa0,#10254a);border-color:#139BFD;color:#fff;box-shadow:0 10px 24px rgba(19,155,253,.22);outline:none}
.op-tc-arrow.prev{left:0}.op-tc-arrow.next{right:0}
.op-tc-arrow.prev:hover{transform:translateX(-3px) translateY(-2px)}.op-tc-arrow.next:hover{transform:translateX(3px) translateY(-2px)}
.op-tc-dots{position:relative;z-index:12;display:flex;justify-content:center;align-items:center;gap:10px;margin-top:18px}
.op-tc-dot{cursor:pointer;width:8px;height:8px;min-width:8px;min-height:8px;border-radius:10px;background:rgba(19,155,253,.26);transition:width .3s,background .3s,box-shadow .3s}
.op-tc-dot.on{width:28px;background:#139BFD;box-shadow:0 0 12px rgba(19,155,253,.38)}
.op-tc-dot:focus-visible{outline:2px solid #fff;outline-offset:4px}
@media(max-width:1100px){.op-tc{--dx1:clamp(220px,29vw,310px);--dx2:clamp(360px,45vw,470px)}.op-tc-stage{height:480px}.op-tc-card{width:min(420px,76vw);padding:42px 38px 36px}}
@media(max-width:760px){
.op-tc{--dx1:44vw;--dx2:76vw}.op-tc-stage{height:475px;max-width:100%;touch-action:pan-y}
.op-tc-card{width:calc(100% - 58px);max-width:420px;height:356px;padding:32px 26px 28px;border-radius:21px}
.op-tc-card[data-pos="0"]{transform:translate(-50%,-50%) translateZ(30px)}
.op-tc-card[data-pos="0"]:hover,.op-tc-card[data-pos="0"]:focus-visible{transform:translate(-50%,-50%) translateY(-4px) translateZ(40px)}
.op-tc-card[data-pos="-1"]{transform:translate(-50%,-50%) translateX(-44vw) translateZ(-30px) rotateY(12deg) scale(.84)}
.op-tc-card[data-pos="1"]{transform:translate(-50%,-50%) translateX(44vw) translateZ(-30px) rotateY(-12deg) scale(.84)}
.op-tc-card[data-pos="-2"],.op-tc-card[data-pos="2"]{opacity:0;pointer-events:none}
.op-tc-avatar{flex-basis:68px;width:68px;height:68px;font-size:22px;border-radius:15px}
.op-tc-name{font-size:20px}.op-tc-role{font-size:13px}
.op-tc-text{font-size:15.5px;line-height:1.62;margin-top:18px}
.op-tc-q.open{left:0;top:0}.op-tc-q.close{right:0;bottom:0}
.op-tc-arrow{top:auto;bottom:0;width:42px;height:40px;margin:0;border-radius:12px}
.op-tc-arrow.prev{left:calc(50% - 54px)}.op-tc-arrow.next{right:calc(50% - 54px)}
.op-tc-arrow svg{width:15px;height:26px}.op-tc-dots{margin-top:12px}
}
@media(max-width:390px){.op-tc-stage{height:455px}.op-tc-card{width:calc(100% - 46px);height:348px;padding:28px 21px 24px}.op-tc-top{gap:13px}.op-tc-text{font-size:15px}}
@media(prefers-reduced-motion:reduce){.op-tc-card,.op-tc-avatar,.op-tc-arrow,.op-tc-dot{transition:none}.op-tc-card{will-change:auto}}
/* ============================================================
v5: Umar-style tech tooltips + KPG trailing cursor
============================================================ */
/* ---------- tooltip (spring pop, tilted label) ---------- */
.op-tip{position:relative}
.op-tip::after{
content:attr(data-tip);position:absolute;left:50%;bottom:calc(100% + 10px);z-index:80;
padding:9px 14px;border-radius:8px;background:#04060C;color:#fff;
font-family:'Montserrat',sans-serif;font-weight:700;font-size:13px;letter-spacing:.3px;line-height:1;white-space:nowrap;
box-shadow:0 12px 28px rgba(0,0,0,.55),0 0 0 1px rgba(255,255,255,.07);
opacity:0;pointer-events:none;transform-origin:50% 100%;
transform:translateX(-50%) translateY(12px) scale(.55) rotate(-16deg);
transition:opacity .18s ease,transform .18s ease;will-change:transform,opacity}
.op-tip-below::after{bottom:auto;top:calc(100% + 10px);transform-origin:50% 0%;
transform:translateX(-50%) translateY(-12px) scale(.55) rotate(-16deg)}
@media(hover:hover) and (pointer:fine){
.op-tip:hover::after{opacity:1;transform:translateX(-50%) translateY(0) scale(1) rotate(-6deg);
transition:opacity .15s ease,transform .5s cubic-bezier(.34,1.56,.64,1)}
}
.op-tip:focus-visible::after{opacity:1;transform:translateX(-50%) translateY(0) scale(1) rotate(-6deg);
transition:opacity .15s ease,transform .5s cubic-bezier(.34,1.56,.64,1)}
/* ---------- icon physics: scale 1.05 / 500ms (Umar) ---------- */
.op-header .op-social,.op-footer .op-social{
transition:color .25s,background .3s,border-color .3s,box-shadow .3s,transform .5s cubic-bezier(.4,0,.2,1)}
.op-header .op-social:hover,.op-footer .op-social:hover{transform:scale(1.05)}
/* orbit chips were pointer-events:none via parents — re-enable so hover works */
.op-cube-orbit .op-orbit-chip{position:relative;pointer-events:auto;
transition:transform .5s cubic-bezier(.4,0,.2,1),border-color .3s,box-shadow .3s}
.op-cube-orbit .op-orbit-chip:hover{transform:scale(1.05);border-color:var(--blue);
box-shadow:0 0 26px rgba(19,155,253,.55),0 10px 24px -10px rgba(0,0,0,.7),inset 0 0 14px rgba(19,155,253,.2)}
/* ---------- KPG trailing cursor (themed blue, native cursor kept) ---------- */
.op-cursor{position:fixed;top:0;left:0;width:16px;height:16px;border:1px solid rgba(19,155,253,.75);
border-radius:50%;background:rgba(19,155,253,.08);backdrop-filter:blur(1px);
display:flex;align-items:center;justify-content:center;z-index:99999;pointer-events:none;
transform:translate3d(-200px,-200px,0);will-change:transform,width,height;opacity:.55;
transition:width .3s cubic-bezier(.2,.8,.2,1),height .3s cubic-bezier(.2,.8,.2,1),opacity .3s ease,background .3s,border-color .3s}
.op-cursor span{font-family:'Montserrat',sans-serif;font-size:8px;font-weight:600;letter-spacing:.2em;
text-transform:uppercase;color:#fff;white-space:nowrap;opacity:0;transition:opacity .2s ease}
.op-cursor.link{width:42px;height:42px;opacity:1;background:rgba(19,155,253,.12)}
.op-cursor.view{width:96px;height:96px;opacity:1;background:rgba(5,10,25,.55);border-color:rgba(19,155,253,.9)}
.op-cursor.view span{opacity:1}
.op-cursor.is-hidden{opacity:0}
@media(pointer:coarse){.op-cursor{display:none!important}}
@media(max-width:1023.98px){.op-cursor{display:none!important}}
@media(prefers-reduced-motion:reduce){
.op-cursor{display:none!important}
.op-tip::after{transition:none}
.op-header .op-social,.op-footer .op-social,.op-cube-orbit .op-orbit-chip{transition:none}
}

/* Adaptive rendering: preserve the visual language while removing perpetual GPU work on weaker devices. */
.op-lite .op-frame-svg{display:none!important}
.op-lite .op-aurora::before,.op-lite .op-aurora::after{animation:none!important;will-change:auto}
.op-lite .op-sparks span:nth-child(n+5){display:none!important}
.op-lite .op-sparks span{box-shadow:none;animation-name:opRise;animation-duration:18s;animation-timing-function:linear;animation-iteration-count:infinite;will-change:transform,opacity}
.op-lite .op-hero .op-video{display:none!important}
.op-lite .op-hero-overlay::after{display:none!important}
.op-lite .op-hero-grid > div:first-child > *,.op-lite .op-hero-grid > .op-tilt{filter:none!important}
.op-lite .op-tilt::before{animation:none!important;filter:none!important}
.op-lite .op-process::before{animation:none!important;will-change:auto}
.op-lite .op-step-n{animation:none!important;will-change:auto}
.op-lite .op-ring-deco,.op-lite .op-ring-deco::before,.op-lite .op-ring-deco::after,.op-lite .op-ken img{animation:none!important;will-change:auto}
.op-lite .op-pillar-icon::after,.op-lite .op-svc-icon::after{animation:none!important}
.op-lite .op-cube-orbit .op-orbit-ring,.op-lite .op-cube-orbit .op-orbit-badge{animation:none!important;will-change:auto}
.op-lite .op-cube-shadow{filter:none!important}
.op-lite .op-sticker{filter:none!important;box-shadow:inset 0 1px 3px rgba(255,255,255,.16),inset 0 -3px 5px rgba(0,0,0,.24)}
.op-lite .op-tc-card,.op-lite .op-tc-inner,.op-lite .op-tc-avatar,.op-lite .op-tc-shine{will-change:auto}
.op-lite .op-tc-card{filter:none!important;box-shadow:0 14px 30px rgba(0,0,0,.36),inset 0 1px 0 rgba(255,255,255,.07)}
.op-lite .op-tc-shine,.op-lite .op-glow-borderbox,.op-lite .op-glow-cursor{display:none!important}
.op-lite .op-tip::after{display:none!important}
.op-lite .op-preloader-spinner,.op-lite .op-preloader-word span{animation:none!important}
.op-lite .op-btnx-text .op-ch{will-change:auto}
.op-lite .op-reveal::before{background-size:22px 22px;mask-image:none;opacity:0}
.op-lite .op-reveal.is-in :is(h2,h3,.op-section-lead,.op-stat-text,.op-footer-h,.op-kicker){filter:none!important}
.op-lite .op-reveal.is-in :is(img,.op-shot,.op-project-media,.op-project-image){animation:none!important;filter:none!important;clip-path:none!important}
.op-lite .op-reveal.is-in :is(.op-svc,.op-glow){filter:none!important}
.op-lite .op-tc-hch,.op-lite .op-tc-w,.op-lite .op-tc-avatar{will-change:auto}

@media (max-width:860px),(pointer:coarse){
  .op{--section-gap:clamp(48px,8vw,64px);overflow-x:hidden}
  .op-container{padding-inline:clamp(18px,5vw,28px)}
  .op-frame{left:9px;right:9px;top:10px;border-color:rgba(19,155,253,.16)}
  .op-frame-svg{display:none!important}
  .op-sparks span:nth-child(n+5){display:none!important}
  .op-sparks span{box-shadow:none;animation-name:opRise;animation-duration:18s;will-change:transform,opacity}
  .op-aurora{inset:0}
  .op-aurora::before{animation:none;background:radial-gradient(42% 30% at 18% 8%,rgba(19,155,253,.10),transparent 75%)}
  .op-aurora::after{animation:none;background:radial-gradient(40% 32% at 84% 78%,rgba(122,92,255,.08),transparent 75%)}
  .op-header-inner{gap:12px;padding-block:12px}
  .op-logo img{height:42px;width:auto}
  .op-socials{gap:clamp(10px,3vw,16px)}
  .op-social svg{width:17px;height:17px}
  .op-hero{min-height:auto;padding:calc(var(--header-h) + 32px) 0 54px;background:radial-gradient(70% 48% at 75% 15%,rgba(19,155,253,.10),transparent 75%),var(--bg)}
  .op-hero .op-video{display:none!important}
  .op-hero-overlay::after{display:none!important}
  .op-hero-grid{grid-template-columns:minmax(0,1fr);gap:28px}
  .op-hero-grid > div:first-child{min-width:0}
  .op-hello{font-size:clamp(22px,5vw,28px);margin-bottom:8px}
  .op-title{font-size:clamp(42px,11vw,70px);line-height:1.06;letter-spacing:0;text-shadow:0 0 4px rgba(255,255,255,.65),0 0 14px rgba(19,155,253,.55)}
  .op-rotator{font-size:clamp(21px,5vw,30px);flex-wrap:wrap;gap:.25em;margin-bottom:8px}
  .op-lead{font-size:16px;line-height:1.7;margin-bottom:8px}
  .op-hero-cta{padding:14px 28px}
  .op-tilt{height:clamp(210px,58vw,320px);min-height:210px;max-width:100%;border-radius:12px;perspective:750px;box-shadow:inset 0 0 24px rgba(19,155,253,.04)}
  .op-tile{width:clamp(104px,28vw,140px);height:clamp(104px,28vw,140px)}
  .op-tile-text{font-size:clamp(22px,6vw,28px)}
  .op-section-lead{font-size:16px;line-height:1.7;margin-bottom:30px}
  .op-h2{font-size:clamp(28px,7vw,40px)}
  .op-cube-wrap{height:190vh}
  .op-cube-sticky{min-height:420px;perspective:850px}
  .op-cube-stage{width:clamp(164px,48vw,220px);height:clamp(164px,48vw,220px)}
  .op-cube-orbit{--orbit-size:min(78vw,360px);--chip:clamp(38px,9vw,58px)}
  .op-orbit-ring{box-shadow:0 0 14px rgba(19,155,253,.08),inset 0 0 18px rgba(19,155,253,.04)}
  .op-orbit-chip{box-shadow:0 0 8px rgba(19,155,253,.20),inset 0 0 8px rgba(19,155,253,.10)}
  .op-cube-shadow{width:240px;height:100px;filter:none}
  .op-process{margin-top:36px;border-radius:20px;box-shadow:0 10px 30px -18px rgba(19,155,253,.26)}
  .op-process::before{animation:none;will-change:auto;filter:none;width:100%;height:100%;padding:0;top:0;left:0;transform:none;border-radius:20px;background:linear-gradient(135deg,rgba(19,155,253,.8),rgba(255,255,255,.65),rgba(19,155,253,.45));opacity:.55}
  .op-process-inner{border-radius:18px;padding:42px 18px;gap:42px}
  .op-step-n{animation:none;box-shadow:0 0 10px rgba(19,155,253,.22)}
  .op-ring-deco,.op-ring-deco::before,.op-ring-deco::after,.op-ken img{animation:none!important}
  .op-project-row{gap:24px}
  .op-project-desc,.op-exp-text,.op-pillar-text{font-size:15.5px;line-height:1.7}
  .op-shot,.op-project-media{border-radius:12px}
  .op-glow-borderbox,.op-glow-cursor{display:none!important}
  .op-tc-card{will-change:auto;box-shadow:0 14px 30px rgba(0,0,0,.35)}
  .op-tc-inner,.op-tc-avatar,.op-tc-shine{will-change:auto}
  .op-tc-shine{display:none}
  .op-footer-grid{gap:32px}
}
@media (max-width:560px){
  .op-header-inner{padding-block:10px}
  .op-logo img{height:36px}
  .op-socials{gap:10px}
  .op-social svg{width:16px;height:16px}
  .op-burger{padding:8px}
  .op-hero{padding-top:calc(var(--header-h) + 26px);padding-bottom:44px}
  .op-hero-grid{gap:22px}
  .op-title{font-size:clamp(38px,10.8vw,54px)}
  .op-rotator{font-size:clamp(18px,5vw,24px)}
  .op-lead{font-size:15px}
  .op-tilt{height:220px;min-height:200px}
  .op-container{padding-inline:18px}
  .op-section{padding-block:48px}
  .op-services-grid,.op-stats-grid{gap:16px}
  .op-pillar-row{padding-inline:18px}
  .op-btnx{max-width:100%;white-space:normal;text-align:center;padding:14px 22px}
  .op-form{gap:16px}
  .op-input,.op-textarea{font-size:16px}
  .op-footer-bottom{gap:12px}
}
@media (max-width:390px){
  .op-socials{gap:8px}
  .op-logo img{height:33px}
  .op-title{font-size:clamp(35px,10vw,42px)}
  .op-hero-cta{width:100%;justify-content:center}
  .op-cube-stage{width:168px;height:168px}
  .op-cube-orbit{--orbit-size:76vw;--chip:36px}
  .op-tc-card{padding-inline:18px}
}
@media (hover:none),(pointer:coarse){
  .op-pillar-row:hover{transform:none;box-shadow:none}
  .op-svc:hover .op-svc-flip{transform:none}
  .op-cube-orbit .op-orbit-chip:hover{transform:none;box-shadow:0 0 8px rgba(19,155,253,.20),inset 0 0 8px rgba(19,155,253,.10)}
}
`;

/* ------------------------------ data ------------------------------ */
const NAV = [
  { id: "Home", label: "Home", tip: "Welcome" },
  { id: "Services", label: "Services", tip: "What I Do" },
  { id: "About", label: "About", tip: "About Me" },
  { id: "Resume", label: "Resume", tip: "My Experience" },
  { id: "Portfolio", label: "Portfolio", tip: "My Work" },
  { id: "Contact", label: "Contact", tip: "Get In Touch" },
];

const BRAND = {
  facebook: { viewBox: "0 0 320 512", d: "M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z" },
  whatsapp: { viewBox: "0 0 448 512", d: "M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" },
  youtube: { viewBox: "0 0 576 512", d: "M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z" },
  tiktok: { viewBox: "0 0 448 512", d: "M448,209.91a210.06,210.06,0,0,1-122.77-39.25V349.38A162.55,162.55,0,1,1,185,188.31V278.2a74.62,74.62,0,1,0,52.23,71.18V0l88,0a121.18,121.18,0,0,0,1.86,22.17h0A122.18,122.18,0,0,0,381,102.39a121.43,121.43,0,0,0,67,20.14Z" },
};

const HEADER_SOCIALS = [
  { name: "facebook", label: "Facebook", href: "#" },
  { name: "whatsapp", label: "WhatsApp", href: "https://wa.me/03156893475" },
  { name: "youtube", label: "YouTube", href: "https://www.youtube.com/@WB_Editz77" },
];
const FOOTER_SOCIALS = [
  { name: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@shadow_monarch_77" },
  { name: "whatsapp", label: "WhatsApp", href: "https://wa.me/03156893475" },
  { name: "youtube", label: "YouTube", href: "https://www.youtube.com/@WB_Editz77" },
];

const SERVICES = [
  { icon: "bulb", title: "Marketing", stat: "120 Projects" },
  { icon: "star", title: "UI/UX Design", stat: "241 Projects" },
  { icon: "check", title: "Web Re-Design", stat: "331 Projects" },
  { icon: "desktop", title: "Web Designs", stat: "120 Projects" },
];
const STATS = [
  { title: "25 Years of Experience", text: "Proven web design and development expertise that helps businesses improve website performance, search visibility, and growth." },
  { title: "1,000+ Our Satisfied Clients", text: "Through clear communication and reliable delivery, I have helped a large number of clients across the globe launch better websites." },
];
const SKILLS_DESIGN = [["Photoshop", 100], ["Figma", 95], ["Adobe XD", 80], ["Adobe Illustrator", 85]];
const SKILLS_DEV = [["HTML", 100], ["CSS", 95], ["JavaScript", 80], ["WordPress", 85]];
const STORY = [
  { n: "01.", title: "Creative Web Design", text: "Custom website designs built around your brand, your audience, and clear goals that improve engagement and conversions." },
  { n: "02.", title: "Modern Web Development", text: "My work is driven by the belief that thoughtful design and clean, SEO-friendly code can empower brands and grow businesses." },
  { n: "03.", title: "Fast, Responsive Websites", text: "Every project is mobile-first, speed-optimized, and built to rank — highlighting my skills in responsive web design and development." },
];
const EXPERIENCE = [
  { role: "UI/UX Designer", company: "Soft Tech", years: "2 Years", text: "Designing interfaces people love — component systems, prototypes, and pixel-perfect handoffs that turned rough ideas into shipped product screens." },
  { role: "Web Developer", company: "ModernTech", years: "3 Years", text: "Building custom WordPress themes, Elementor sites, and WooCommerce stores — modern, performant web development focused on speed and SEO." },
];
const TIMELINE = [
  { icon: "desktop", date: "2021 – Present", title: "WordPress Development", text: "5+ years building fast, secure WordPress sites — custom themes, Elementor builds, and WooCommerce stores tuned for speed, stability, and SEO." },
  { icon: "pen", date: "2021 – Present", title: "UI/UX & Visual Design", text: "Designing pixel-perfect interfaces in Figma, Photoshop, and Adobe XD — turning rough ideas into clean, conversion-focused layouts." },
  { icon: "refresh", date: "2022 – Present", title: "Website Re-Design & Optimization", text: "Rebuilding outdated websites into modern experiences — improving Core Web Vitals, accessibility, and search rankings without losing brand identity." },
  { icon: "shield", date: "2022 – Present", title: "Maintenance & Security", text: "Ongoing care plans with malware removal, hardened hosting setups, automated backups, and uptime monitoring — keeping every site safe around the clock." },
  { icon: "code", date: "2023 – Present", title: "Frontend Engineering", text: "Crafting interactive frontends with HTML, CSS, JavaScript, and React / Next.js — smooth motion, responsive layouts, and clean, reusable code." },
  { icon: "chart", date: "2023 – Present", title: "SEO & Content Strategy", text: "Pairing technical SEO with content writing that ranks — schema, site architecture, and copy that turns visitors into loyal clients." },
];
const TESTIMONIALS = [
  { initials: "AK", name: "Ahmed K.", role: "Startup Founder", text: "Omar rebuilt our website from scratch and the difference was night and day — faster, cleaner, and enquiries doubled within a month." },
  { initials: "SR", name: "Sarah R.", role: "Marketing Director", text: "Every requirement was met, and his suggestions genuinely improved our campaign landing pages. A rare mix of designer and developer." },
  { initials: "HM", name: "Hassan M.", role: "E-Commerce Owner", text: "Our store went down with malware and Omar restored it the same day, then hardened everything. Zero issues since. Highly recommended." },
  { initials: "LT", name: "Linda T.", role: "Product Manager", text: "Working with Omar was seamless. The launch was fast, stable, and exceeded expectations — communication was clear at every step." },
  { initials: "US", name: "Usman S.", role: "Agency Partner", text: "We hand him our toughest Elementor builds. Pixel-perfect output, buttery-smooth animations, and always delivered on time." },
  { initials: "EM", name: "Emily C.", role: "Content Strategist", text: "He turned our Figma mocks into a living, breathing site — accessible, responsive, and exactly on brand. A true collaborator." },
];
const PROJECTS = [
  { img: "/p1.jpg", tag: "Consulting Website", title: "Digital Transformation Advisors", desc: "A complete brand-to-web transformation for a consulting firm — strategy-led design, lightning-fast WordPress build, and a booking flow that turned visitors into clients." },
  { img: "/p2.jpg", tag: "Web Design", title: "A Curated Selection of Signature Work", desc: "A showcase platform built around the work itself — immersive imagery, editorial typography, and a responsive grid that keeps every project looking its best on any screen." },
  { img: "/p3.jpg", tag: "Web Development", title: "Thoughtful Design, Engineered to Perform", desc: "Proof that thoughtful design and clean engineering belong together — this WordPress build ships sub-second loads with pixel-perfect fidelity to the mockups." },
  { img: "/p4.jpg", tag: "UI/UX Design", title: "Interfaces Built Around Real People", desc: "From startups to established companies, I bring diverse visions to life — research-driven UX design, accessible components, and interfaces users actually enjoy." },
];
const PILLARS = [
  { icon: "layers", title: "UI / Visual Design", text: "Thoughtful UI and visual design that strengthens your brand, builds trust, and guides every visitor toward taking action." },
  { icon: "badge", title: "Web Design", text: "Custom, responsive web design that looks sharp on every device and is built for speed, accessibility, and SEO." },
  { icon: "pen", title: "Motion Design", text: "Subtle, purposeful motion design and animation that brings interfaces to life without slowing your website down." },
];
const PROCESS = [
  { n: "01", title: "Discovery Call", text: "We discuss your business, audience, and goals to build a solid foundation." },
  { n: "02", title: "Design & Build", text: "I design and build a high-performance website that reflects your brand and expertise." },
  { n: "03", title: "Launch & Optimize", text: "Your site goes live with SEO and speed optimization to ensure peak performance." },
];
const ORBIT_TOOLS = [
  { label: "WordPress", angle: -90, glyph: "wordpress" },
  { label: "Elementor", angle: -60, glyph: "elementor" },
  { label: "Figma", angle: -30, glyph: "figma" },
  { label: "React", angle: 0, glyph: "react" },
  { label: "JavaScript", angle: 30, text: "JS" },
  { label: "CSS3", angle: 60, text: "CSS" },
  { label: "HTML5", angle: 90, text: "HTML" },
  { label: "Photoshop", angle: 120, text: "Ps" },
  { label: "WooCommerce", angle: 150, text: "Woo" },
  { label: "Next.js", angle: 180, text: "N" },
  { label: "Tailwind", angle: 210, text: "Tw" },
  { label: "GitHub", angle: 240, glyph: "github" },
];
const CONTACT_INFO = [
  { label: "Email", value: "un5280528@gmail.com", href: "mailto:un5280528@gmail.com" },
  { label: "Phone", value: "0300-0000000", href: "tel:03000000000" },
  { label: "Address", value: "Bhutta Colony, Multan" },
];
const HERO_WORDS = ["Content Writer", "Developer", "Designer"];
const HERO_LEAD = "Freelance WordPress developer and UI/UX web designer based in Multan, Pakistan. I design and build fast, responsive, SEO-friendly websites that help businesses rank higher, load quicker, and turn visitors into loyal clients.";

/* ------------------------------ icons ------------------------------ */
function Brand({ name, size = 18 }) {
  const b = BRAND[name];
  return (
    <svg width={size} height={size} viewBox={b.viewBox} fill="currentColor" aria-hidden="true">
      <path d={b.d} />
    </svg>
  );
}

function Icon({ name, size = 24 }) {
  const s = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" };
  const paths = {
    bulb: (<><path {...s} d="M9 18h6M10 21h4" /><path {...s} d="M12 3a6 6 0 0 0-4 10.4c.8.7 1.3 1.6 1.5 2.6h5c.2-1 .7-1.9 1.5-2.6A6 6 0 0 0 12 3Z" /></>),
    star: <path {...s} d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z" />,
    check: (<><circle {...s} cx="12" cy="12" r="9" /><path {...s} d="M8.5 12.2l2.4 2.4 4.6-4.8" /></>),
    desktop: (<><rect {...s} x="3" y="4" width="18" height="12" rx="2" /><path {...s} d="M8 20h8M12 16v4" /></>),
    layers: (<><path {...s} d="M12 3l9 5-9 5-9-5 9-5Z" /><path {...s} d="M3 13l9 5 9-5" /></>),
    badge: (<><rect {...s} x="5" y="4" width="14" height="17" rx="2" /><path {...s} d="M9 2h6v4H9z" /><path {...s} d="M9 13l2 2 4-4" /></>),
    pen: (<><path {...s} d="M13 5l6 6-9 9H4v-6l9-9Z" /><path {...s} d="M11 7l6 6" /></>),
    refresh: (<><path {...s} d="M20 11a8 8 0 0 0-14.9-3M4 13a8 8 0 0 0 14.9 3" /><path {...s} d="M4 4v4h4M20 20v-4h-4" /></>),
    shield: (<><path {...s} d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3Z" /><path {...s} d="M9 12l2 2 4-4" /></>),
    code: <path {...s} d="M8 6l-6 6 6 6M16 6l6 6-6 6" />,
    chart: <path {...s} d="M4 20V10M10 20V4M16 20v-7M21 20H3" />,
    up: <path {...s} d="M12 19V5M5 12l7-7 7 7" strokeWidth="2.2" />,
    send: <path {...s} d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7Z" />,
    ok: <path {...s} d="M5 13l4 4L19 7" strokeWidth="2.4" />,
    arrow: <path {...s} d="M5 12h14M13 6l6 6-6 6" strokeWidth="2" />,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

function ToolGlyph({ name }) {
  if (name === "elementor") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <rect x="4.5" y="4" width="3.2" height="16" rx="0.6" />
        <rect x="11" y="4" width="8.5" height="3.2" rx="0.6" />
        <rect x="11" y="10.4" width="8.5" height="3.2" rx="0.6" />
        <rect x="11" y="16.8" width="8.5" height="3.2" rx="0.6" />
      </svg>
    );
  }
  if (name === "figma") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2H8.5a3.5 3.5 0 0 0 0 7H12V2Z" />
        <path d="M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2Z" />
        <path d="M12 9H8.5a3.5 3.5 0 0 0 0 7H12V9Z" />
        <circle cx="15.5" cy="12.5" r="3.5" />
        <path d="M12 16H8.5a3.5 3.5 0 1 0 3.5 3.5V16Z" />
      </svg>
    );
  }
  if (name === "github") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.75 2.69 1.25 3.34.95.1-.74.4-1.25.72-1.53-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11.1 11.1 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.35.77 1.05.77 2.12 0 1.53-.01 2.76-.01 3.14 0 .3.2.66.8.55A11.52 11.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
      </svg>
    );
  }
  if (name === "react") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
        <circle cx="12" cy="12" r="1.9" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="9.6" ry="3.7" />
        <ellipse cx="12" cy="12" rx="9.6" ry="3.7" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9.6" ry="3.7" transform="rotate(120 12 12)" />
      </svg>
    );
  }
  return <b>W</b>;
}

/* ============================================================
v4: GSAP lazy loader (CDN) — one shared promise, graceful
null fallback so CSS/IO animations keep the page alive
============================================================ */
const GSAP_CDN = "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/gsap.min.js";
const ST_CDN = "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/ScrollTrigger.min.js";
let gsapPromise = null;
function isLowPowerDevice() {
  if (typeof window === "undefined") return false;
  const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
  const narrowScreen = window.matchMedia("(max-width: 860px)").matches;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const saveData = Boolean(connection && connection.saveData);
  const cores = Number(navigator.hardwareConcurrency || 0);
  const memory = Number(navigator.deviceMemory || 0);
  return coarsePointer || narrowScreen || reducedMotion || saveData || (cores > 0 && cores <= 4) || (memory > 0 && memory <= 4);
}

function loadGsap() {
  if (typeof window === "undefined") return Promise.resolve(null);
  if (window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    return Promise.resolve({ gsap: window.gsap, ScrollTrigger: window.ScrollTrigger });
  }
  if (!gsapPromise) {
    gsapPromise = new Promise((resolve) => {
      let settled = false;
      const done = (v) => { if (!settled) { settled = true; resolve(v); } };
      const bail = setTimeout(() => done(null), 7000);
      const add = (src) => new Promise((res, rej) => {
        const s = document.createElement("script");
        s.src = src;
        s.async = true;
        s.onload = res;
        s.onerror = rej;
        document.head.appendChild(s);
      });
      add(GSAP_CDN)
        .then(() => add(ST_CDN))
        .then(() => {
          clearTimeout(bail);
          if (window.gsap && window.ScrollTrigger) {
            window.gsap.registerPlugin(window.ScrollTrigger);
            done({ gsap: window.gsap, ScrollTrigger: window.ScrollTrigger });
          } else done(null);
        })
        .catch(() => { clearTimeout(bail); done(null); });
    });
  }
  return gsapPromise;
}

/* v4: intro handshake — hero GSAP timeline waits for the preloader */
const INTRO = { done: false, subs: new Set() };
function markIntroDone() {
  if (INTRO.done) return;
  INTRO.done = true;
  INTRO.subs.forEach((fn) => fn());
  INTRO.subs.clear();
}
function onIntroDone(fn) {
  if (INTRO.done) { fn(); return null; }
  INTRO.subs.add(fn);
  return () => INTRO.subs.delete(fn);
}

/* ------------------------------ button ------------------------------ */
function Btn({ text, icon, trailing = false, href, type, onClick, disabled, className = "" }) {
  const letters = (
    <span className="op-btnx-text" aria-label={text}>
      {text.split("").map((ch, i) => (
        <span key={i} className="op-ch" aria-hidden="true" style={{ "--d": `${i * 0.05}s` }}>
          {ch === " " ? "\u00A0" : ch}
        </span>
      ))}
    </span>
  );
  const ico = icon ? (
    <span className="op-btnx-ico" aria-hidden="true"><Icon name={icon} size={16} /></span>
  ) : null;
  const inner = trailing ? <>{letters}{ico}</> : <>{ico}{letters}</>;
  if (href) {
    return <a className={`op-btnx ${className}`} href={href}>{inner}</a>;
  }
  return (
    <button className={`op-btnx ${className}`} type={type || "button"} onClick={onClick} disabled={disabled}>
      {inner}
    </button>
  );
}

/* clip-wipe looping kicker */
function Kicker({ children }) {
  return (
    <span className="op-kicker">
      <span className="op-clip">
        <b>{children}</b>
        <b aria-hidden="true">{children}</b>
        <b aria-hidden="true">{children}</b>
      </span>
    </span>
  );
}

/* ------------------------------ preloader ------------------------------ */
function Preloader() {
  const [gone, setGone] = useState(false);
  const [hidden, setHidden] = useState(false);
  const timers = useRef([]);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setGone(true); setHidden(true); markIntroDone();
      return;
    }
    document.body.style.overflow = "hidden";
    const t0 = performance.now();
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      const wait = Math.max(0, 1300 - (performance.now() - t0));
      timers.current.push(setTimeout(() => {
        setGone(true);
        document.body.style.overflow = "";
        markIntroDone();
        timers.current.push(setTimeout(() => setHidden(true), 650));
      }, wait));
    };
    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });
    timers.current.push(setTimeout(finish, 2600));
    return () => {
      window.removeEventListener("load", finish);
      timers.current.forEach(clearTimeout);
      document.body.style.overflow = "";
    };
  }, []);
  const skip = () => {
    setGone(true);
    document.body.style.overflow = "";
    markIntroDone();
    timers.current.push(setTimeout(() => setHidden(true), 650));
  };
  if (hidden) return null;
  return (
    <div className={`op-preloader ${gone ? "is-gone" : ""}`} role="status" aria-label="Loading">
      <button className="op-preloader-close" type="button" aria-label="Skip intro" onClick={skip}>✕</button>
      <div className="op-preloader-inner" aria-hidden="true">
        <div className="op-preloader-spinner" />
        <div className="op-preloader-word">
          {"OMAR".split("").map((c, i) => (
            <span key={i} style={{ animationDelay: `${i * 0.09}s` }}>{c}</span>
          ))}
        </div>
        <p>Loading</p>
      </div>
    </div>
  );
}

/* --------------------------- primitives --------------------------- */
function Reveal({ children, className = "", from = "up", delay = 0 }) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVis(true); io.disconnect(); } },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`op-reveal ${from} ${vis ? "is-in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

function GlowCard({ children, className = "" }) {
  const wrap = useRef(null);
  const cursor = useRef(null);
  const border = useRef(null);
  const pending = useRef(null);
  const raf = useRef(null);
  const shown = useRef({ c: false, b: false });
  const flush = () => {
    raf.current = null;
    const p = pending.current;
    const w = wrap.current, c = cursor.current, b = border.current;
    if (!p || !w || !c || !b) return;
    const { x, y, bw, bh } = p;
    c.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%)`;
    if (!shown.current.c) { c.style.opacity = "1"; shown.current.c = true; }
    const dT = y, dR = bw - x, dB = bh - y, dL = x;
    const m = Math.min(dT, dR, dB, dL);
    if (m < 100) {
      let bx = x, by = y;
      if (m === dT) by = 0;
      else if (m === dR) bx = bw;
      else if (m === dB) by = bh;
      else bx = 0;
      b.style.transform = `translate3d(${bx}px,${by}px,0) translate(-50%,-50%)`;
      if (!shown.current.b) { b.style.opacity = "1"; shown.current.b = true; }
    } else if (shown.current.b) { b.style.opacity = "0"; shown.current.b = false; }
  };
  const onMove = (e) => {
    const w = wrap.current;
    if (!w) return;
    const r = w.getBoundingClientRect();
    pending.current = { x: e.clientX - r.left, y: e.clientY - r.top, bw: r.width, bh: r.height };
    if (raf.current == null) raf.current = requestAnimationFrame(flush);
  };
  const onLeave = () => {
    pending.current = null;
    if (cursor.current) cursor.current.style.opacity = "0";
    if (border.current) border.current.style.opacity = "0";
    shown.current = { c: false, b: false };
  };
  useEffect(() => () => { if (raf.current) cancelAnimationFrame(raf.current); }, []);
  return (
    <div ref={wrap} className={`op-glow ${className}`} onMouseMove={onMove} onMouseLeave={onLeave}>
      <div className="op-glow-borderbox"><div ref={border} className="op-glow-border" /></div>
      <div className="op-glow-card">
        <div ref={cursor} className="op-glow-cursor" />
        <div className="op-glow-content">{children}</div>
      </div>
    </div>
  );
}

/* v5: Shot forwards extra props so data-cursor="view" can ride along */
function Shot({ src, alt, label, className = "", ...rest }) {
  const [ok, setOk] = useState(true);
  return (
    <div className={`op-shot ${className}`} {...rest}>
      {ok ? (
        <img src={src} alt={alt} loading="lazy" decoding="async" onError={() => setOk(false)} />
      ) : (
        <div className="op-shot-fallback"><div><b>WB</b><span>{label}</span></div></div>
      )}
    </div>
  );
}

function SkillBar({ name, value, delay = 0 }) {
  const ref = useRef(null);
  const fillRef = useRef(null);
  const pctRef = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = null;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        if (fillRef.current) {
          fillRef.current.style.transitionDelay = delay + "ms";
          fillRef.current.style.width = value + "%";
        }
        const t0 = performance.now(), dur = 1200;
        const tick = (t) => {
          const k = Math.min(1, (t - t0) / dur);
          if (pctRef.current) pctRef.current.textContent = Math.round((1 - Math.pow(1 - k, 3)) * value) + "%";
          if (k < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => { io.disconnect(); if (raf) cancelAnimationFrame(raf); };
  }, [value, delay]);
  return (
    <div ref={ref} className="op-bar" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={value} aria-label={`${name}: ${value}%`}>
      <div className="op-bar-head"><span className="op-bar-name">{name}</span><span className="op-bar-pct" ref={pctRef}>0%</span></div>
      <div className="op-bar-track"><div className="op-bar-fill" ref={fillRef} /></div>
    </div>
  );
}

/* ------------------------------ header ------------------------------ */
function Header() {
  const [active, setActive] = useState("Home");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const navRef = useRef(null);
  const underRef = useRef(null);
  const innerRef = useRef(null);
  const activeRef = useRef("Home");
  const apiRef = useRef(null);

  useEffect(() => {
    let tops = [];
    let docH = 0;
    let raf = null;
    let timer = null;
    const measure = () => {
      tops = NAV.map(({ id }) => {
        const el = document.getElementById(id);
        return { id, top: el ? el.getBoundingClientRect().top + window.scrollY : Infinity };
      });
      docH = document.documentElement.scrollHeight;
    };
    const update = () => {
      raf = null;
      const y = window.scrollY;
      setScrolled(y > 24);
      const probe = y + 150;
      let cur = "Home";
      for (const t of tops) if (t.top <= probe) cur = t.id;
      if (y + window.innerHeight >= docH - 4) cur = "Contact";
      setActive((p) => (p === cur ? p : cur));
    };
    const onScroll = () => { if (raf == null) raf = requestAnimationFrame(update); };
    const onResize = () => { clearTimeout(timer); timer = setTimeout(() => { measure(); onScroll(); }, 150); };
    measure(); update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("load", onResize);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(onResize);
    const late = setTimeout(onResize, 900);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("load", onResize);
      clearTimeout(timer); clearTimeout(late);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const nav = navRef.current, under = underRef.current, inner = innerRef.current;
    if (!nav || !under || !inner) return;
    const links = Array.from(nav.querySelectorAll("a[data-nav]"));
    let x = 0, vx = 0, tx = 0, w = 0, vw = 0, tw = 0, raf = null, timer = null, disposed = false;
    const K = 0.12, D = 0.72, KW = 0.16, DW = 0.78, REST = 0.05;
    const apply = () => {
      under.style.transform = `translateX(${x}px)`;
      inner.style.width = Math.max(0, w) + "px";
    };
    const step = () => {
      const fx = (tx - x) * K; vx = (vx + fx) * D; x += vx;
      const fw = (tw - w) * KW; vw = (vw + fw) * DW; w += vw;
      apply();
      const settled = Math.abs(tx - x) < REST && Math.abs(vx) < REST && Math.abs(tw - w) < REST && Math.abs(vw) < REST;
      if (!settled) raf = requestAnimationFrame(step);
      else { x = tx; w = tw; apply(); raf = null; }
    };
    const measure = (el) => {
      const r = el.getBoundingClientRect(), p = nav.getBoundingClientRect();
      return [r.left - p.left, r.width];
    };
    const move = (el) => {
      if (!el) return;
      const [a, b] = measure(el);
      tx = a; tw = b;
      if (raf == null) raf = requestAnimationFrame(step);
    };
    const snap = (el) => {
      if (!el) return;
      const [a, b] = measure(el);
      x = tx = a; w = tw = b; vx = vw = 0; apply();
    };
    const activeEl = () => nav.querySelector(`a[data-nav="${activeRef.current}"]`) || links[0];
    apiRef.current = { move: () => move(activeEl()) };
    const enters = links.map((l) => {
      const h = () => move(l);
      l.addEventListener("mouseenter", h);
      return [l, h];
    });
    const onLeave = () => move(activeEl());
    nav.addEventListener("mouseleave", onLeave);
    const onResize = () => { clearTimeout(timer); timer = setTimeout(() => snap(activeEl()), 100); };
    window.addEventListener("resize", onResize);
    snap(activeEl());
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (!disposed) snap(activeEl()); });
    return () => {
      disposed = true;
      if (raf) cancelAnimationFrame(raf);
      clearTimeout(timer);
      enters.forEach(([l, h]) => l.removeEventListener("mouseenter", h));
      nav.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("resize", onResize);
      apiRef.current = null;
    };
  }, []);

  useEffect(() => {
    activeRef.current = active;
    apiRef.current && apiRef.current.move();
  }, [active]);

  return (
    <header className={`op-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="op-container op-header-inner">
        <a className="op-logo" href="#Home" aria-label="Omar — home">
          <img src="/logo.png" alt="WB logo" width={1202} height={831} />
        </a>
        <nav className="op-nav" ref={navRef} aria-label="Primary">
          <ul className="op-nav-list">
            {NAV.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  data-nav={n.id}
                  data-tip={n.tip}
                  className={`op-nav-link op-tip op-tip-below ${active === n.id ? "is-active" : ""}`}
                  aria-current={active === n.id ? "true" : undefined}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="op-underline" ref={underRef} aria-hidden="true"><span ref={innerRef} /></div>
        </nav>
        <div className="op-socials">
          {HEADER_SOCIALS.map((s) => (
            <a key={s.name} className="op-social op-tip op-tip-below" data-tip={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
              <Brand name={s.name} />
            </a>
          ))}
        </div>
        <button
          className={`op-burger ${open ? "is-open" : ""}`}
          aria-label="Menu toggle"
          aria-expanded={open}
          aria-controls="op-mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span /><span /><span />
        </button>
      </div>
      {open && (
        <nav id="op-mobile-menu" className="op-mobile" aria-label="Mobile">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} className={active === n.id ? "is-active" : ""} onClick={() => setOpen(false)}>
              {n.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

/* ------------------------------- hero ------------------------------- */
function RotatingWords() {
  const [state, setState] = useState({ i: 0, prev: -1 });
  useEffect(() => {
    let id = null;
    const tick = () => setState((s) => ({ i: (s.i + 1) % HERO_WORDS.length, prev: s.i }));
    const sync = () => {
      if (id != null) window.clearInterval(id);
      id = document.visibilityState === "hidden" ? null : window.setInterval(tick, 2500);
    };
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => {
      if (id != null) window.clearInterval(id);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);
  return (
    <h3 className="op-rotator">
      <span>A</span>
      <span className="op-words">
        {HERO_WORDS.map((word, idx) => (
          <span key={`${idx}-${state.i}`} className={`op-word ${idx === state.i ? "in" : idx === state.prev ? "out" : ""}`}>
            {word}
          </span>
        ))}
      </span>
    </h3>
  );
}

function TiltCard() {
  const card = useRef(null);
  const tile = useRef(null);
  const pending = useRef(null);
  const raf = useRef(null);
  const flush = () => {
    raf.current = null;
    const t = tile.current, p = pending.current;
    if (!t || !p) return;
    t.style.transform = `rotateX(${p.rx}deg) rotateY(${p.ry}deg)`;
  };
  const onMove = (e) => {
    const c = card.current;
    if (!c) return;
    const r = c.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    pending.current = { rx: (-py * 28).toFixed(2), ry: (px * 28).toFixed(2) };
    if (raf.current == null) raf.current = requestAnimationFrame(flush);
  };
  const onLeave = () => {
    pending.current = null;
    if (tile.current) tile.current.style.transform = "rotateX(0deg) rotateY(0deg)";
  };
  useEffect(() => () => { if (raf.current) cancelAnimationFrame(raf.current); }, []);
  return (
    <div ref={card} className="op-tilt" onMouseMove={onMove} onMouseLeave={onLeave}>
      <div ref={tile} className="op-tile"><span className="op-tile-text">WB</span></div>
    </div>
  );
}

/* Hero video element is present in the markup, but its source is attached lazily
   only on capable devices after the hero enters the viewport. */
const HERO_VIDEO_HTML = '<video class="op-video" muted loop playsinline preload="none" disablepictureinpicture aria-hidden="true" tabindex="-1"></video>';

/* v4: GSAP-driven hero entrance, synced with the preloader */
function Hero() {
  const rootRef = useRef(null);
  useEffect(() => {
    const root = rootRef.current;
    const v = root && root.querySelector(".op-video");
    if (!v || isLowPowerDevice()) return;

    let started = false;
    let scheduled = false;
    let observer = null;
    let idleId = null;
    let timeoutId = null;
    const startVideo = () => {
      scheduled = false;
      if (started || document.visibilityState === "hidden") return;
      started = true;
      v.src = "/banner.mp4";
      v.load();
      const play = () => {
        v.muted = true;
        const promise = v.play();
        if (promise && promise.catch) promise.catch(() => {});
      };
      if (v.readyState >= 2) play();
      else v.addEventListener("loadeddata", play, { once: true });
    };
    const scheduleVideo = () => {
      if (started || scheduled || document.visibilityState === "hidden") return;
      scheduled = true;
      if ("requestIdleCallback" in window) idleId = window.requestIdleCallback(startVideo, { timeout: 2200 });
      else timeoutId = window.setTimeout(startVideo, 250);
    };
    const onVisibilityChange = () => {
      if (document.visibilityState === "hidden") v.pause();
      else scheduleVideo();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        scheduleVideo();
      }, { rootMargin: "80px 0px" });
      observer.observe(root);
    } else {
      scheduleVideo();
    }
    return () => {
      if (observer) observer.disconnect();
      if (idleId != null && "cancelIdleCallback" in window) window.cancelIdleCallback(idleId);
      if (timeoutId != null) window.clearTimeout(timeoutId);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      v.pause();
      v.removeAttribute("src");
      v.load();
    };
  }, []);
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (isLowPowerDevice()) return;
    let disposed = false, ctx = null, unsub = null, failsafe = null;
    loadGsap().then((res) => {
      if (disposed || !res) return;
      const { gsap } = res;
      root.classList.add("op-gsap");
      ctx = gsap.context(() => {
        const video = root.querySelector(".op-video");
        const sweep = root.querySelector(".op-hero-sweep");
        const hello = root.querySelector(".op-hello");
        const chars = root.querySelectorAll(".op-title-ch");
        const rotator = root.querySelector(".op-rotator");
        const lead = root.querySelector(".op-lead");
        const cta = root.querySelector(".op-hero-cta");
        const tilt = root.querySelector(".op-tilt");
        const CLEAR = "transform,opacity,filter";
        const tl = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });
        tl.fromTo(video,
          { scale: 1.42, opacity: 0.35, filter: "brightness(.45) saturate(.8)", transformOrigin: "50% 48%" },
          { scale: 1.015, opacity: 0.72, filter: "brightness(.78) saturate(1.18)", duration: 3.2, ease: "expo.out" }, 0)
          .fromTo(sweep, { left: "-55%" }, { left: "125%", duration: 2.2, ease: "power2.inOut" }, 0.55)
          .fromTo(sweep, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power1.in" }, 0.55)
          .to(sweep, { opacity: 0, duration: 0.5, ease: "power1.out" }, 2.3)
          .fromTo(hello,
            { y: 26, opacity: 0, filter: "blur(8px)" },
            { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.8, clearProps: CLEAR }, 0.1)
          .fromTo(chars,
            { yPercent: 70, opacity: 0, filter: "blur(8px)" },
            { yPercent: 0, opacity: 1, filter: "blur(0px)", duration: 0.75, stagger: 0.045, ease: "power4.out", clearProps: CLEAR }, 0.22)
          .fromTo(rotator,
            { x: -28, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.8, clearProps: CLEAR }, 0.55)
          .fromTo(lead,
            { x: -28, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.8, clearProps: CLEAR }, 0.7)
          .fromTo(cta,
            { y: 18, opacity: 0, scale: 0.94 },
            { y: 0, opacity: 1, scale: 1, duration: 0.7, ease: "back.out(1.6)", clearProps: CLEAR }, 0.85)
          .fromTo(tilt,
            { x: 42, y: 18, scale: 0.82, rotateY: -9, opacity: 0, filter: "blur(12px)" },
            { x: 0, y: 0, scale: 1, rotateY: 0, opacity: 1, filter: "blur(0px)", duration: 1.35, ease: "expo.out", clearProps: CLEAR }, 0.35)
          .to(video,
            { scale: 1.075, xPercent: -0.8, yPercent: 0.5, duration: 24, ease: "sine.inOut", repeat: -1, yoyo: true }, 3.35);
        unsub = onIntroDone(() => tl.play());
        failsafe = setTimeout(() => tl.play(), 4200);
      }, root);
    });
    return () => {
      disposed = true;
      if (failsafe) clearTimeout(failsafe);
      if (unsub) unsub();
      if (ctx) ctx.revert();
      root.classList.remove("op-gsap");
    };
  }, []);
  return (
    <section id="Home" className="op-hero" ref={rootRef}>
      <div
        style={{ display: "contents" }}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: HERO_VIDEO_HTML }}
      />
      <div className="op-hero-overlay" aria-hidden="true"><div className="op-hero-sweep" /></div>
      <div className="op-container op-hero-grid">
        <div>
          <p className="op-hello">Hello</p>
          <h1 className="op-title">
            {"I'M OMAR".split("").map((c, i) => (
              <span key={i} className="op-title-ch">{c === " " ? "\u00A0" : c}</span>
            ))}
          </h1>
          <RotatingWords />
          <p className="op-lead">{HERO_LEAD}</p>
          <Btn href="#About" text="Read More" className="op-hero-cta" />
        </div>
        <TiltCard />
      </div>
    </section>
  );
}

/* ============================================================
RUBIK CUBE — engine + orbit ring
============================================================ */
const rot90 = (v, axis, dir) => {
  const [x, y, z] = v;
  if (axis === "x") return dir > 0 ? [x, -z, y] : [x, z, -y];
  if (axis === "y") return dir > 0 ? [z, y, -x] : [-z, y, x];
  return dir > 0 ? [-y, x, z] : [y, -x, z];
};
const norm = (v) => {
  const l = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
};
const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
function rotAxis(v, axis, ang) {
  const c = Math.cos(ang), s = Math.sin(ang);
  const [x, y, z] = v;
  if (axis === "x") return [x, y * c - z * s, y * s + z * c];
  if (axis === "y") return [x * c + z * s, y, -x * s + z * c];
  return [x * c - y * s, x * s + y * c, z];
}
function turnState(state, move, S) {
  return state.map((s) => {
    const coord = move.axis === "x" ? s.center[0] : move.axis === "y" ? s.center[1] : s.center[2];
    if (Math.round(coord / S) !== move.layer) return s;
    return {
      center: rot90(s.center, move.axis, move.dir),
      normal: rot90(s.normal, move.axis, move.dir),
      right: rot90(s.right, move.axis, move.dir),
      up: rot90(s.up, move.axis, move.dir),
    };
  });
}
function buildStickers() {
  const S = 90, G = 60, V = [-1, 0, 1];
  const faceColor = { F: "blue", R: "white", U: "navy", B: "navy", L: "blue", D: "white" };
  const out = [];
  for (const face of ["F", "B", "R", "L", "U", "D"]) {
    for (const row of V) for (const col of V) {
      let center, normal, right, up;
      if (face === "F") { center = [col * G, -row * G, S]; normal = [0, 0, 1]; right = [1, 0, 0]; up = [0, 1, 0]; }
      else if (face === "B") { center = [-col * G, -row * G, -S]; normal = [0, 0, -1]; right = [-1, 0, 0]; up = [0, 1, 0]; }
      else if (face === "R") { center = [S, -row * G, -col * G]; normal = [1, 0, 0]; right = [0, 0, -1]; up = [0, 1, 0]; }
      else if (face === "L") { center = [-S, -row * G, col * G]; normal = [-1, 0, 0]; right = [0, 0, 1]; up = [0, 1, 0]; }
      else if (face === "U") { center = [col * G, S, row * G]; normal = [0, 1, 0]; right = [1, 0, 0]; up = [0, 0, -1]; }
      else { center = [col * G, -S, -row * G]; normal = [0, -1, 0]; right = [1, 0, 0]; up = [0, 0, 1]; }
      out.push({ center, normal, right, up, color: faceColor[face], logo: face === "F" && row === 0 && col === 0 });
    }
  }
  return out;
}

function CubeSection() {
  const stickers = useMemo(buildStickers, []);
  const elsRef = useRef([]);
  const wrapRef = useRef(null);
  const stickyRef = useRef(null);
  const stageRef = useRef(null);
  const hintRef = useRef(null);
  const dotsRef = useRef(null);
  const solvedRef = useRef(null);
  const shadowRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current, sticky = stickyRef.current, stage = stageRef.current;
    const hint = hintRef.current, dotsWrap = dotsRef.current, solvedEl = solvedRef.current, shadow = shadowRef.current;
    if (!wrap || !sticky || !stage || !hint || !dotsWrap || !solvedEl) return;
    const els = elsRef.current;
    const dots = Array.from(dotsWrap.children);
    const S = 90;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lowPower = isLowPowerDevice();
    const LIGHT = norm([0.4, 0.7, 0.75]);
    const clone = () => stickers.map((s) => ({ center: [...s.center], normal: [...s.normal], right: [...s.right], up: [...s.up] }));
    const scramble = [
      { axis: "x", layer: 1, dir: 1 },
      { axis: "y", layer: 1, dir: 1 },
      { axis: "z", layer: 1, dir: -1 },
      { axis: "x", layer: -1, dir: -1 },
      { axis: "y", layer: -1, dir: -1 },
    ];
    let sc = clone();
    for (const m of scramble) sc = turnState(sc, m, S);
    const solve = [...scramble].reverse().map((m) => ({ axis: m.axis, layer: m.layer, dir: -m.dir }));
    const states = [sc];
    for (const m of solve) states.push(turnState(states[states.length - 1], m, S));
    const layerSets = solve.map((m, mi) => {
      const from = states[mi];
      const idx = [];
      for (let i = 0; i < from.length; i++) {
        const c = from[i].center;
        const coord = m.axis === "x" ? c[0] : m.axis === "y" ? c[1] : c[2];
        if (Math.round(coord / S) === m.layer) idx.push(i);
      }
      return idx;
    });
    const lastT = new Array(stickers.length).fill("");
    const lastB = new Array(stickers.length).fill("");
    const writeSticker = (i, center, normal, right, up) => {
      const el = els[i];
      if (!el) return;
      const t = `matrix3d(${right[0].toFixed(4)},${right[1].toFixed(4)},${right[2].toFixed(4)},0,${up[0].toFixed(4)},${up[1].toFixed(4)},${up[2].toFixed(4)},0,${normal[0].toFixed(4)},${normal[1].toFixed(4)},${normal[2].toFixed(4)},0,${center[0].toFixed(2)},${center[1].toFixed(2)},${center[2].toFixed(2)},1)`;
      if (t !== lastT[i]) { el.style.transform = t; lastT[i] = t; }
      if (!lowPower) {
        const lit = normal[0] * LIGHT[0] + normal[1] * LIGHT[1] + normal[2] * LIGHT[2];
        const b = String(Math.round((0.62 + Math.max(0, lit) * 0.5) * 20) / 20);
        if (b !== lastB[i]) { el.style.filter = `brightness(${b})`; lastB[i] = b; }
      }
    };
    let lastP = -1, lastMove = -1, lastStage = "", lastPin = "", lastHint = "", lastDotsVis = "", lastSolved = false;
    const render = (p, force) => {
      if (!force && Math.abs(p - lastP) < 0.0004) return;
      lastP = p;
      const raw = p * 5;
      const mi = Math.max(0, Math.min(4, Math.floor(raw)));
      const local = Math.max(0, Math.min(1, raw - mi));
      const eased = easeInOutCubic(local);
      const move = solve[mi];
      const ang = eased * (Math.PI / 2) * move.dir;
      const from = states[mi];
      if (force || mi !== lastMove) {
        const settled = states[mi];
        for (let i = 0; i < stickers.length; i++) {
          const s = settled[i];
          writeSticker(i, s.center, s.normal, s.right, s.up);
        }
        lastMove = mi;
      }
      for (const i of layerSets[mi]) {
        const s = from[i];
        writeSticker(
          i,
          rotAxis(s.center, move.axis, ang),
          rotAxis(s.normal, move.axis, ang),
          rotAxis(s.right, move.axis, ang),
          rotAxis(s.up, move.axis, ang)
        );
      }
      const st = `rotateX(${(-24 + p * 6).toFixed(2)}deg) rotateY(${(-34 + p * 18).toFixed(2)}deg) scale(${(1 + Math.sin(p * Math.PI) * 0.045).toFixed(4)})`;
      if (st !== lastStage) { stage.style.transform = st; lastStage = st; }
      if (!reduce) {
        const ho = String(Math.max(0, 1 - p * 10).toFixed(2));
        if (ho !== lastHint) { hint.style.opacity = ho; lastHint = ho; }
        const vis = p > 0.01 && p < 0.985 ? "1" : "0";
        if (vis !== lastDotsVis) { dotsWrap.classList.toggle("visible", vis === "1"); lastDotsVis = vis; }
        dots.forEach((d, i) => {
          d.classList.toggle("done", raw >= i + 1);
          d.classList.toggle("current", raw >= i && raw < i + 1);
        });
        const isSolved = p > 0.985;
        if (isSolved !== lastSolved) {
          solvedEl.classList.toggle("on", isSolved);
          if (shadow) shadow.style.opacity = "1";
          lastSolved = isSolved;
        }
      }
    };
    const pin = (rect) => {
      const maxTop = Math.max(0, wrap.offsetHeight - window.innerHeight);
      let mode, top;
      if (rect.top > 0) { mode = "absolute"; top = "0px"; }
      else if (rect.bottom < window.innerHeight) { mode = "absolute"; top = maxTop + "px"; }
      else { mode = "fixed"; top = "0px"; }
      const key = mode + top;
      if (key !== lastPin) { sticky.style.position = mode; sticky.style.top = top; lastPin = key; }
    };
    const progress = () => {
      const r = wrap.getBoundingClientRect();
      pin(r);
      const travel = Math.max(1, wrap.offsetHeight - window.innerHeight);
      return Math.max(0, Math.min(1, -r.top / travel));
    };
    let raf = null;
    let visible = false;
    let current = reduce ? 1 : 0;
    let initialized = false;
    const loop = () => {
      raf = null;
      if (!visible) return;
      const target = progress();
      if (!initialized) { current = target; initialized = true; }
      current += (target - current) * (lowPower ? 1 : 0.16);
      if (Math.abs(target - current) < 0.0006) current = target;
      render(current, false);
      if (!lowPower && current !== target) raf = requestAnimationFrame(loop);
    };
    const kick = () => { if (visible && raf == null) raf = requestAnimationFrame(loop); };
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible) kick();
        else if (raf) { cancelAnimationFrame(raf); raf = null; }
      },
      { rootMargin: "200px 0px 200px 0px" }
    );
    io.observe(wrap);
    const onScroll = () => kick();
    const onResize = () => { lastPin = ""; kick(); };
    if (reduce) {
      pin(wrap.getBoundingClientRect());
      render(1, true);
    } else {
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onResize);
      window.addEventListener("load", onResize);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(onResize);
    }
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("load", onResize);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [stickers]);

  return (
    <section className="op-cube-wrap" ref={wrapRef} aria-label="Scroll to solve the cube">
      <div className="op-cube-sticky" ref={stickyRef} aria-hidden="true">
        <div className="op-cube-shadow" ref={shadowRef} />
        <div className="op-cube-orbit">
          <div className="op-orbit-ring">
            {ORBIT_TOOLS.map((t) => (
              <div className="op-orbit-slot" key={t.label} style={{ "--a": `${t.angle}deg` }}>
                <div className="op-orbit-badge">
                  <div className="op-orbit-chip op-tip" data-tip={t.label}>
                    {t.text ? <b>{t.text}</b> : <ToolGlyph name={t.glyph} />}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="op-cube-stage" ref={stageRef}>
          <div className="op-cube">
            {stickers.map((s, i) => (
              <div
                key={i}
                ref={(el) => { elsRef.current[i] = el; }}
                className={`op-sticker ${s.color}${s.logo ? " logo" : ""}`}
              >
                {s.logo ? "WB" : ""}
              </div>
            ))}
          </div>
        </div>
        <div className="op-cube-hint" ref={hintRef}>
          <span>Scroll to solve</span>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M2 5l5 5 5-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div className="op-cube-dots" ref={dotsRef}>
          <span className="op-dot" /><span className="op-dot" /><span className="op-dot" /><span className="op-dot" /><span className="op-dot" />
        </div>
        <div className="op-cube-solved" ref={solvedRef}>Solved ✓</div>
      </div>
    </section>
  );
}

/* ============================================================
v4 TIMELINE — GSAP ScrollTrigger spine scrub + staggered
dot / card / icon pops · GlowCard boxes · vanilla fallback
============================================================ */
function TimelineSection() {
  const tlRef = useRef(null);
  const fillRef = useRef(null);
  useEffect(() => {
    const tl = tlRef.current, fill = fillRef.current;
    if (!tl || !fill) return;
    const items = Array.from(tl.querySelectorAll(".op-tl-item"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      fill.style.transform = "scaleY(1)";
      items.forEach((el) => el.classList.add("dot-on", "card-on"));
      return;
    }
    let disposed = false, ctx = null, extraCleanup = null;
    /* graceful fallback: original IO + rAF spine if GSAP is unavailable */
    const vanilla = () => {
      let raf = null, visible = false;
      const update = () => {
        raf = null;
        const r = tl.getBoundingClientRect();
        const p = Math.max(0, Math.min(1, (window.innerHeight * 0.72 - r.top) / r.height));
        fill.style.transform = `scaleY(${p.toFixed(4)})`;
      };
      const onScroll = () => { if (visible && raf == null) raf = requestAnimationFrame(update); };
      const io = new IntersectionObserver(
        ([e]) => { visible = e.isIntersecting; if (visible) onScroll(); },
        { rootMargin: "120px 0px 120px 0px" }
      );
      io.observe(tl);
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
      update();
      const itemIO = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (!e.isIntersecting) return;
            const el = e.target;
            el.classList.add("dot-on");
            setTimeout(() => el.classList.add("card-on"), 120);
            itemIO.unobserve(el);
          });
        },
        { threshold: 0.35 }
      );
      items.forEach((it) => itemIO.observe(it));
      return () => {
        io.disconnect(); itemIO.disconnect();
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
        if (raf) cancelAnimationFrame(raf);
      };
    };
    if (isLowPowerDevice()) {
      extraCleanup = vanilla();
    } else loadGsap().then((res) => {
      if (disposed) return;
      if (!res) { extraCleanup = vanilla(); return; }
      const { gsap, ScrollTrigger } = res;
      tl.classList.add("op-tl-gsap");
      const mobile = window.matchMedia("(max-width:860px)").matches;
      ctx = gsap.context(() => {
        /* spine fills with scroll — scrubbed */
        gsap.fromTo(fill, { scaleY: 0 }, {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: tl, start: "top 72%", end: "bottom 72%", scrub: 0.45 },
        });
        /* each milestone: dot pop → card slide → icon pop */
        items.forEach((item) => {
          const card = item.querySelector(".op-tl-card");
          const dot = item.querySelector(".op-tl-dot");
          const icon = item.querySelector(".op-tl-icon");
          const side = mobile ? 40 : (item.matches(":nth-child(even)") ? 56 : -56);
          gsap.set(dot, { xPercent: -50, yPercent: -50, scale: 0 });
          gsap.set(icon, { xPercent: -50, yPercent: -50, scale: 0 });
          gsap.set(card, { x: side, opacity: 0 });
          gsap.timeline({
            scrollTrigger: { trigger: item, start: "top 82%", once: true },
            onComplete() {
              /* hand control back to CSS so hover states stay live */
              item.classList.add("dot-on", "card-on");
              gsap.set([card, dot, icon], { clearProps: "transform,opacity" });
            },
          })
            .to(dot, { scale: 1, duration: 0.5, ease: "back.out(2.6)" }, 0)
            .to(card, { x: 0, opacity: 1, duration: 0.75, ease: "power3.out" }, 0.12)
            .to(icon, { scale: 1, duration: 0.55, ease: "back.out(2)" }, 0.3);
        });
      }, tl);
      const refresh = () => { if (!disposed) ScrollTrigger.refresh(); };
      window.addEventListener("load", refresh);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh);
      extraCleanup = () => window.removeEventListener("load", refresh);
    });
    return () => {
      disposed = true;
      if (ctx) ctx.revert();
      tl.classList.remove("op-tl-gsap");
      if (extraCleanup) extraCleanup();
    };
  }, []);
  return (
    <section className="op-section op-tl-sec" aria-label="Skills and experience timeline">
      <div className="op-container">
        <Reveal className="op-center"><Kicker>Experience</Kicker></Reveal>
        <Reveal className="op-center" delay={60}><h2 className="op-h2">Skills & Experience Timeline</h2></Reveal>
        <Reveal className="op-center" delay={120}>
          <p className="op-section-lead">The journey so far — every skill sharpened on real projects, real deadlines, and real clients.</p>
        </Reveal>
        <div className="op-tl" ref={tlRef}>
          <div className="op-tl-spine" aria-hidden="true"><div className="op-tl-spine-fill" ref={fillRef} /></div>
          {TIMELINE.map((t) => (
            <div className="op-tl-item" key={t.title}>
              <span className="op-tl-dot" aria-hidden="true" />
              <div className="op-tl-card">
                <span className="op-tl-icon"><Icon name={t.icon} size={22} /></span>
                <GlowCard>
                  <p className="op-tl-date">{t.date}</p>
                  <h3 className="op-tl-title">{t.title}</h3>
                  <p className="op-tl-body">{t.text}</p>
                </GlowCard>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------- testimonials ---------------------------
============================================================
TESTIMONIALS — GSAP text choreography + magnetic / tilt hovers
Works with the existing TESTIMONIALS data and op-tc-* styles;
GSAP loads from CDN once and degrades gracefully to the CSS carousel.
============================================================ */
let tcGsapPromise = null;
function loadTcGsap() {
  if (typeof window === "undefined") return Promise.resolve(null);
  if (window.gsap) return Promise.resolve(window.gsap);
  if (!tcGsapPromise) {
    tcGsapPromise = loadGsap().then((result) => result?.gsap || window.gsap || null);
  }
  return tcGsapPromise;
}

const TC_CSS = `.op-tc-h{perspective:900px} .op-tc-hch,.op-tc-w{display:inline-block;will-change:transform,opacity} .op-tc-w{margin-right:.3em} .op-tc-w:last-child{margin-right:0} .op-tc-card{perspective:1100px;overflow:hidden} .op-tc-inner{flex:1;min-height:0;display:flex;flex-direction:column;gap:clamp(16px,1.5vw,22px);transform-style:preserve-3d;will-change:transform} .op-tc-inner > *{margin-block:0!important} .op-tc-shine{position:absolute;top:-20%;bottom:-20%;left:0;width:45%;transform:skewX(-16deg);background:linear-gradient(90deg,transparent,rgba(255,255,255,.06),rgba(19,155,253,.16),transparent);filter:blur(10px);opacity:0;pointer-events:none;z-index:2;will-change:transform,opacity} .op-tc-avatar{will-change:transform} .op-tc.gsap-on .op-tc-arrow{transition:color .25s} .op-tc.gsap-on .op-tc-dot{transition:background .3s,box-shadow .3s} .op-tc-sec .op-reveal.is-in :is(.op-tc-h,.op-tc-lead,.op-tc-name){animation:none} @media (prefers-reduced-motion:reduce){ .op-tc-hch,.op-tc-w,.op-tc-inner,.op-tc-avatar{transform:none!important;opacity:1!important;filter:none!important} .op-tc-shine{display:none} }`;

function Testimonials() {
  const n = TESTIMONIALS.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [gsap, setGsap] = useState(null);
  const rootRef = useRef(null);
  const sectionRef = useRef(null);
  const cardEls = useRef([]);
  const dotEls = useRef([]);
  const quick = useRef({});
  const drag = useRef({ x: null, moved: false });
  const go = (i) => setActive(((i % n) + n) % n);

  /* ---------------- autoplay (unchanged behaviour) ---------------- */
  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = rootRef.current;
    if (!el) return;
    let inView = false;
    let timer = null;
    const sync = () => {
      if (timer) { clearInterval(timer); timer = null; }
      if (inView) timer = setInterval(() => setActive((a) => (a + 1) % n), 5000);
    };
    const io = new IntersectionObserver(([e]) => { inView = e.isIntersecting; sync(); }, { threshold: 0.25 });
    io.observe(el);
    return () => { io.disconnect(); if (timer) clearInterval(timer); };
  }, [paused, n]);

  /* ---------------- load GSAP once ---------------- */
  useEffect(() => {
    let alive = true;
    if (isLowPowerDevice()) return;
    loadTcGsap().then((g) => { if (alive && g) setGsap(g); });
    return () => {
      alive = false;
      const g = window.gsap;
      const sec = sectionRef.current;
      if (g && sec) {
        g.killTweensOf(sec.querySelectorAll(".op-tc-inner,.op-tc-avatar,.op-tc-arrow,.op-tc-dot,.op-tc-shine,.op-tc-hch,.op-tc-w,.op-tc-q"));
      }
      quick.current = {};
    };
  }, []);

  /* ---------------- entrance: headline chars, lead words, cards ---------------- */
  useEffect(() => {
    const sec = sectionRef.current;
    if (!gsap || !sec) return;
    let ctx = null;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        ctx = gsap.context(() => {
          const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
          tl.fromTo(sec.querySelectorAll(".op-tc-hch"),
            { yPercent: 120, opacity: 0, rotationX: -85, transformOrigin: "50% 100%" },
            { yPercent: 0, opacity: 1, rotationX: 0, duration: 0.7, stagger: 0.02, ease: "back.out(1.7)" }, 0)
            .fromTo(sec.querySelectorAll(".op-tc-lead .op-tc-w"),
              { y: 14, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.5, stagger: 0.014, clearProps: "transform,opacity" }, 0.25)
            .fromTo(sec.querySelectorAll(".op-tc-inner"),
              { y: 26, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.65, stagger: 0.07, clearProps: "transform,opacity" }, 0.35);
        }, sec);
      },
      { threshold: 0.2 }
    );
    io.observe(sec);
    return () => { io.disconnect(); if (ctx) ctx.revert(); };
  }, [gsap]);

  /* ---------------- active card: quote words bloom, name/role rise, avatar pop ---------------- */
  useEffect(() => {
    const card = cardEls.current[active];
    if (!gsap || !card) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(card.querySelectorAll(".op-tc-avatar"),
        { scale: 0.72, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.55, ease: "back.out(2)", clearProps: "transform,opacity" }, 0)
        .fromTo(card.querySelectorAll(".op-tc-name,.op-tc-role"),
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45, stagger: 0.08, clearProps: "transform,opacity" }, 0.06)
        .fromTo(card.querySelectorAll(".op-tc-text .op-tc-w"),
          { y: 15, opacity: 0, filter: "blur(6px)" },
          { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.5, stagger: 0.016, clearProps: "transform,opacity,filter" }, 0.12)
        .fromTo(card.querySelectorAll(".op-tc-q"),
          { scale: 0.4, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(2.4)", stagger: 0.1, clearProps: "transform,opacity" }, 0.2);
      const dot = dotEls.current[active];
      if (dot) {
        gsap.fromTo(dot, { scale: 1.7 }, { scale: 1.3, duration: 0.7, ease: "elastic.out(1,.5)", clearProps: "transform" });
      }
      const inner = card.querySelector(".op-tc-inner");
      if (inner) gsap.to(inner, { rotationX: 0, rotationY: 0, scale: 1, duration: 0.4, overwrite: "auto" });
    }, card);
    return () => ctx.revert();
  }, [active, gsap]);

  /* ---------------- GSAP hovers: pointer tilt + light sweep + magnetic ---------------- */
  const tiltFor = (i, inner) => {
    if (!quick.current[i]) {
      quick.current[i] = {
        rx: gsap.quickTo(inner, "rotationX", { duration: 0.5, ease: "power3" }),
        ry: gsap.quickTo(inner, "rotationY", { duration: 0.5, ease: "power3" }),
        sc: gsap.quickTo(inner, "scale", { duration: 0.5, ease: "power3" }),
      };
    }
    return quick.current[i];
  };
  const onCardEnter = (i) => (e) => {
    if (!gsap || drag.current.x !== null) return;
    const card = e.currentTarget;
    const shine = card.querySelector(".op-tc-shine");
    const avatar = card.querySelector(".op-tc-avatar");
    if (shine) {
      gsap.fromTo(shine, { xPercent: -160, opacity: 0 },
        { xPercent: 260, opacity: 1, duration: 0.9, ease: "power2.out",
          onComplete: () => gsap.to(shine, { opacity: 0, duration: 0.3 }) });
    }
    if (avatar) gsap.to(avatar, { scale: 1.08, duration: 0.4, ease: "power3.out", overwrite: "auto" });
  };
  const onCardMove = (i) => (e) => {
    if (!gsap || drag.current.x !== null) return;
    const card = e.currentTarget;
    const inner = card.querySelector(".op-tc-inner");
    if (!inner) return;
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    const q = tiltFor(i, inner);
    q.rx(-py * 7);
    q.ry(px * 9);
    q.sc(1.02);
  };
  const onCardLeave = (i) => (e) => {
    if (!gsap) return;
    const card = e.currentTarget;
    const inner = card.querySelector(".op-tc-inner");
    const avatar = card.querySelector(".op-tc-avatar");
    if (inner) {
      const q = tiltFor(i, inner);
      q.rx(0); q.ry(0); q.sc(1);
    }
    if (avatar) gsap.to(avatar, { scale: 1, duration: 0.45, ease: "power3.out", overwrite: "auto" });
  };
  const magnet = (e) => {
    if (!gsap) return;
    const b = e.currentTarget;
    const r = b.getBoundingClientRect();
    gsap.to(b, {
      x: (e.clientX - r.left - r.width / 2) * 0.35,
      y: (e.clientY - r.top - r.height / 2) * 0.35,
      duration: 0.4, ease: "power3.out", overwrite: "auto",
    });
  };
  const magnetOut = (e) => {
    if (!gsap) return;
    gsap.to(e.currentTarget, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1,.45)", overwrite: "auto" });
  };

  /* ---------------- drag / swipe / keys (unchanged behaviour) ---------------- */
  const posOf = (i) => {
    let off = ((i - active) % n + n) % n;
    if (off > n / 2) off -= n;
    return { off, pos: Math.abs(off) > 2 ? "hide" : String(off) };
  };
  const onPointerDown = (e) => {
    if (e.target.closest("button")) return;
    drag.current = { x: e.clientX, moved: false };
  };
  const onPointerMove = (e) => {
    if (drag.current.x !== null && Math.abs(e.clientX - drag.current.x) > 8) drag.current.moved = true;
  };
  const onPointerUp = (e) => {
    if (drag.current.x === null) return;
    const dx = e.clientX - drag.current.x;
    drag.current.x = null;
    if (Math.abs(dx) > 50) go(active + (dx < 0 ? 1 : -1));
    setTimeout(() => { drag.current.moved = false; }, 0);
  };
  const onPointerCancel = () => { drag.current = { x: null, moved: false }; };
  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(active + 1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); go(active - 1); }
  };

  const headline = "What Clients & Colleagues Say";
  const lead = "Real words from the people I have built with — drag, swipe, or use the arrows to explore.";

  return (
    <section className="op-section op-tc-sec" aria-label="Testimonials" ref={sectionRef}>
      <style>{TC_CSS}</style>
      <div className="op-container">
        <Reveal className="op-center"><Kicker>Testimonials</Kicker></Reveal>
        <Reveal className="op-center" delay={60}>
          <h2 className="op-h2 op-tc-h">
            {headline.split(" ").map((w, wi, arr) => (
              <span key={wi} style={{ display: "inline-block", whiteSpace: "nowrap" }}>
                {w.split("").map((c, ci) => <span key={ci} className="op-tc-hch">{c}</span>)}
                {wi < arr.length - 1 ? <span className="op-tc-hch">{"\u00A0"}</span> : null}
              </span>
            ))}
          </h2>
        </Reveal>
        <Reveal className="op-center" delay={120}>
          <p className="op-section-lead op-tc-lead">
            {lead.split(" ").map((w, i) => <span key={i} className="op-tc-w">{w}</span>)}
          </p>
        </Reveal>
        <Reveal delay={160}>
          <div
            className={`op-tc ${gsap ? "gsap-on" : ""}`}
            ref={rootRef}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            onKeyDown={onKeyDown}
          >
            <div
              className="op-tc-stage"
              aria-roledescription="carousel"
              aria-label="Client testimonials"
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerCancel}
            >
              <button
                className="op-tc-arrow prev" type="button" aria-label="Previous testimonial"
                onPointerDown={(e) => e.stopPropagation()}
                onPointerMove={magnet} onPointerLeave={magnetOut}
                onClick={() => go(active - 1)}
              >
                <svg viewBox="0 0 26 50" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M22 3 L4 25 L22 47" /></svg>
              </button>
              {TESTIMONIALS.map((t, i) => {
                const { off, pos } = posOf(i);
                return (
                  <article
                    key={t.name}
                    ref={(el) => { cardEls.current[i] = el; }}
                    className="op-tc-card"
                    data-pos={pos}
                    aria-hidden={off !== 0}
                    tabIndex={off === 0 ? 0 : -1}
                    onPointerEnter={onCardEnter(i)}
                    onPointerMove={onCardMove(i)}
                    onPointerLeave={onCardLeave(i)}
                    onClick={() => { if (!drag.current.moved && off !== 0 && Math.abs(off) <= 2) go(active + off); }}
                  >
                    <div className="op-tc-shine" aria-hidden="true" />
                    <div className="op-tc-inner">
                      <div className="op-tc-top">
                        <div className="op-tc-avatar" aria-hidden="true">{t.initials}</div>
                        <div>
                          <h3 className="op-tc-name">{t.name}</h3>
                          <p className="op-tc-role">{t.role}</p>
                        </div>
                      </div>
                      <p className="op-tc-text">
                        {t.text.split(" ").map((w, wi) => <span key={wi} className="op-tc-w">{w}</span>)}
                      </p>
                    </div>
                    <span className="op-tc-q open" aria-hidden="true">“</span>
                    <span className="op-tc-q close" aria-hidden="true">”</span>
                  </article>
                );
              })}
              <button
                className="op-tc-arrow next" type="button" aria-label="Next testimonial"
                onPointerDown={(e) => e.stopPropagation()}
                onPointerMove={magnet} onPointerLeave={magnetOut}
                onClick={() => go(active + 1)}
              >
                <svg viewBox="0 0 26 50" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 3 L22 25 L4 47" /></svg>
              </button>
            </div>
            <div className="op-tc-dots" role="tablist" aria-label="Choose testimonial">
              {TESTIMONIALS.map((t, i) => (
                <button
                  key={t.name}
                  ref={(el) => { dotEls.current[i] = el; }}
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  aria-label={`Testimonial ${i + 1}: ${t.name}`}
                  className={`op-tc-dot ${i === active ? "on" : ""}`}
                  onPointerDown={(e) => e.stopPropagation()}
                  onPointerMove={magnet} onPointerLeave={magnetOut}
                  onClick={() => go(i)}
                />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------- contact form ---------------------------- */
function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const timerRef = useRef(null);
  useEffect(() => () => clearTimeout(timerRef.current), []);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = "Please add your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Enter a valid email address.";
    if (!form.message.trim()) errs.message = "Tell me a little about your project.";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setStatus("sending");
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nAddress: ${form.address}\n\n${form.message}`);
    timerRef.current = setTimeout(() => {
      window.location.href = `mailto:un5280528@gmail.com?subject=${subject}&body=${body}`;
      setStatus("sent");
    }, 650);
  };
  if (status === "sent") {
    return (
      <div className="op-sent" role="status">
        <div className="op-sent-icon"><Icon name="ok" size={30} /></div>
        <h3>Message ready to send</h3>
        <p>
          Your email app opened with everything pre-filled — just hit send. Prefer direct?{" "}
          <a href="mailto:un5280528@gmail.com">un5280528@gmail.com</a>
        </p>
        <Btn text="Write another" onClick={() => { setForm({ name: "", email: "", phone: "", address: "", message: "" }); setErrors({}); setStatus("idle"); }} />
      </div>
    );
  }
  const field = (key, label, type, placeholder, required) => (
    <div className={`op-field ${errors[key] ? "has-error" : ""}`}>
      <label className="op-label" htmlFor={`op-f-${key}`}>{label}{required && <i>*</i>}</label>
      <input
        id={`op-f-${key}`}
        className="op-input"
        type={type}
        value={form[key]}
        onChange={set(key)}
        placeholder={placeholder}
        aria-invalid={!!errors[key]}
      />
      {errors[key] && <span className="op-error">{errors[key]}</span>}
    </div>
  );
  return (
    <form className="op-form" onSubmit={submit} noValidate>
      {field("name", "Name", "text", "Your name", true)}
      {field("email", "Email Address", "email", "you@example.com", true)}
      {field("phone", "Phone Number", "tel", "03xx-xxxxxxx")}
      {field("address", "Address", "text", "City, Country")}
      <div className={`op-field full ${errors.message ? "has-error" : ""}`}>
        <label className="op-label" htmlFor="op-f-message">Message <i>*</i></label>
        <textarea
          id="op-f-message"
          className="op-textarea"
          rows={4}
          value={form.message}
          onChange={set("message")}
          placeholder="What are we building together?"
          aria-invalid={!!errors.message}
        />
        {errors.message && <span className="op-error">{errors.message}</span>}
      </div>
      <Btn type="submit" className="op-submit" icon="send" text={status === "sending" ? "Preparing…" : "Send"} disabled={status === "sending"} />
      <p className="op-form-note">Opens your email app with the message pre-filled — no data leaves this page.</p>
    </form>
  );
}

/* ---------------- scroll top + progress ring ---------------- */
function ScrollTop() {
  const [visible, setVisible] = useState(false);
  const barRef = useRef(null);
  useEffect(() => {
    const C = 307.919;
    let raf = null;
    const update = () => {
      raf = null;
      const y = window.scrollY;
      setVisible(y > 600);
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const p = h > 0 ? Math.min(1, y / h) : 0;
      if (barRef.current) barRef.current.style.strokeDashoffset = String(C * (1 - p));
    };
    const onScroll = () => { if (raf == null) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  const d = "M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98";
  return (
    <button
      className={`op-scrolltop ${visible ? "is-visible" : ""}`}
      aria-label="Scroll to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <svg className="op-ring-svg" viewBox="-1 -1 102 102" aria-hidden="true">
        <path className="track" d={d} />
        <path ref={barRef} className="bar" d={d} style={{ strokeDasharray: 307.919, strokeDashoffset: 307.919 }} />
      </svg>
      <Icon name="up" size={18} />
    </button>
  );
}

/* ============================================================
v5: KPG-style trailing cursor — 0.18 lerp, link/view states,
native cursor stays visible, idle-stopping rAF loop
============================================================ */
function CustomCursor() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mq = window.matchMedia("(pointer: fine) and (min-width: 1024px)");
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = null, mx = -200, my = -200, cx = -200, cy = -200, type = "default", running = false;
    const loop = () => {
      cx += (mx - cx) * 0.18;               /* same 0.18 lerp as KPG */
      cy += (my - cy) * 0.18;
      el.style.transform = `translate3d(${cx}px,${cy}px,0) translate(-50%,-50%)`;
      raf = (Math.abs(mx - cx) > 0.05 || Math.abs(my - cy) > 0.05) ? requestAnimationFrame(loop) : null;
    };
    const kick = () => { if (raf == null) raf = requestAnimationFrame(loop); };
    const onMove = (e) => {
      mx = e.clientX; my = e.clientY;
      el.classList.remove("is-hidden");
      const t = e.target instanceof Element ? e.target : null;
      const next = t && t.closest('[data-cursor="view"]') ? "view"
        : t && t.closest("a,button,input,textarea,select,label") ? "link" : "default";
      if (next !== type) {
        type = next;
        el.classList.toggle("link", next === "link");
        el.classList.toggle("view", next === "view");
      }
      kick();
    };
    const onLeave = () => el.classList.add("is-hidden");
    const onEnter = () => el.classList.remove("is-hidden");
    const enable = () => {
      if (running) return; running = true;
      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
      document.documentElement.addEventListener("pointerenter", onEnter);
    };
    const disable = () => {
      if (!running) return; running = false;
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.documentElement.removeEventListener("pointerenter", onEnter);
      if (raf) { cancelAnimationFrame(raf); raf = null; }
      el.classList.add("is-hidden"); el.classList.remove("link", "view");
      type = "default"; mx = my = cx = cy = -200;
      el.style.transform = "translate3d(-200px,-200px,0)";
    };
    const sync = () => { (mq.matches && !rm.matches) ? enable() : disable(); };
    sync();
    mq.addEventListener("change", sync);
    rm.addEventListener("change", sync);
    return () => { mq.removeEventListener("change", sync); rm.removeEventListener("change", sync); disable(); };
  }, []);
  return (
    <div ref={ref} className="op-cursor is-hidden" aria-hidden="true">
      <span>View project</span>
    </div>
  );
}

/* below-the-fold bg video: no download until it's near the viewport */
function LazyBgVideo({ src }) {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || isLowPowerDevice()) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      v.src = src;
      v.muted = true;
      const p = v.play();
      if (p && p.catch) p.catch(() => {});
    }, { rootMargin: "600px 0px" });
    io.observe(v);
    return () => io.disconnect();
  }, [src]);
  return <video ref={ref} className="op-video" muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />;
}

/* -------------------------------- page -------------------------------- */
export default function Page() {
  const [year, setYear] = useState(2026);
  const [liteMode, setLiteMode] = useState(false);
  useEffect(() => { setYear(new Date().getFullYear()); }, []);
  useEffect(() => {
    const updateProfile = () => setLiteMode(isLowPowerDevice());
    updateProfile();
    window.addEventListener("resize", updateProfile, { passive: true });
    return () => window.removeEventListener("resize", updateProfile);
  }, []);
  return (
    <div className={`op${liteMode ? " op-lite" : ""}`}>
      <style>{CSS}</style>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800;900&family=Jost:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <Preloader />
      <div className="op-aurora" aria-hidden="true" />
      <div className="op-sparks" aria-hidden="true">
        {Array.from({ length: liteMode ? 4 : 20 }).map((_, i) => <span key={i} />)}
      </div>
      <div className="op-frame" aria-hidden="true" />
      {!liteMode && (
        <svg className="op-frame-svg" aria-hidden="true">
          <rect className="halo" x="0" y="0" width="100%" height="100%" pathLength="100" />
          <rect className="core" x="0" y="0" width="100%" height="100%" pathLength="100" />
        </svg>
      )}
      <Header />
      <main>
        <Hero />
        {/* ---------------- SERVICES (3D flip boxes) ---------------- */}
        <section id="Services" className="op-section">
          <div className="op-container">
            <Reveal><Kicker>What I Do</Kicker></Reveal>
            <Reveal delay={60}><h2 className="op-h2">Web Design &amp; SEO Services</h2></Reveal>
            <Reveal delay={120}>
              <p className="op-section-lead">WordPress development, UI/UX design and SEO — delivered end to end. Hover a card to flip it and see the track record.</p>
            </Reveal>
            <div className="op-services-grid">
              {SERVICES.map((s, i) => (
                <Reveal key={s.title} delay={i * 100}>
                  <div className="op-svc" tabIndex={0}>
                    <div className="op-svc-flip">
                      <div className="op-svc-face front">
                        <div className="op-svc-icon"><Icon name={s.icon} size={27} /></div>
                        <div className="op-svc-title">{s.title}</div>
                      </div>
                      <div className="op-svc-face back">
                        <span className="op-svc-back-icon"><Icon name={s.icon} size={22} /></span>
                        <div className="op-svc-back-title">{s.title}</div>
                        <span className="op-svc-back-line" />
                        <span className="op-svc-stat">{s.stat}</span>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
            <div className="op-stats-grid">
              {STATS.map((s, i) => (
                <Reveal key={s.title} from={i === 0 ? "left" : "right"} delay={i * 90} className="op-stretch">
                  <GlowCard>
                    <h3 className="op-stat-title">
                      <em>{s.title.split(" ")[0]}</em> {s.title.split(" ").slice(1).join(" ")}
                    </h3>
                    <p className="op-stat-text">{s.text}</p>
                  </GlowCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
        {/* ---------------- ABOUT ---------------- */}
        <section id="About" className="op-section">
          <div className="op-container">
            <Reveal><Kicker>About Me</Kicker></Reveal>
            <Reveal delay={60}><h2 className="op-h2">Web Designer &amp; WordPress Expert</h2></Reveal>
            <Reveal delay={120}>
              <p className="op-section-lead">I'm Omar, a web designer and WordPress developer helping businesses improve their online presence, website performance, and conversions.</p>
            </Reveal>
            <div className="op-skills-grid">
              <Reveal from="left">
                <h3 className="op-skills-h">My Design Skills</h3>
                {SKILLS_DESIGN.map(([n, v], i) => <SkillBar key={n} name={n} value={v} delay={i * 100} />)}
              </Reveal>
              <Reveal from="right">
                <h3 className="op-skills-h">My Development Skills</h3>
                {SKILLS_DEV.map(([n, v], i) => <SkillBar key={n} name={n} value={v} delay={i * 100} />)}
              </Reveal>
            </div>
            <div className="op-story-grid">
              <div className="op-story-cards">
                {STORY.map((s, i) => (
                  <Reveal key={s.n} from="left" delay={i * 80} className="op-stretch">
                    <GlowCard>
                      <h3 className="op-story-title"><b>{s.n}</b> {s.title}</h3>
                      <p className="op-story-text">{s.text}</p>
                    </GlowCard>
                  </Reveal>
                ))}
              </div>
              <Reveal from="right" className="op-stretch">
                <div className="op-shot-wrap">
                  <span className="op-ring-deco" aria-hidden="true" />
                  <Shot
                    className="op-ken"
                    src="/expert.jpg"
                    alt="Omar — WordPress developer and web designer in Multan, Pakistan"
                    label="Omar · WordPress Developer"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </section>
        {/* ---------------- RESUME ---------------- */}
        <section id="Resume" className="op-section">
          <div className="op-container">
            <Reveal><Kicker>Experience</Kicker></Reveal>
            <Reveal delay={60}><h2 className="op-h2">Where I Have Worked</h2></Reveal>
            <Reveal delay={120}>
              <p className="op-section-lead">Roles that shaped how I design, build and ship — from pixel-perfect UI/UX design to production WordPress websites.</p>
            </Reveal>
            <div className="op-resume-grid">
              <div className="op-exp-cards">
                {EXPERIENCE.map((e, i) => (
                  <Reveal key={e.company} from="left" delay={i * 90} className="op-stretch">
                    <GlowCard>
                      <h3 className="op-exp-role">{e.role}</h3>
                      <p className="op-exp-meta">{e.company} · {e.years}</p>
                      <p className="op-exp-text">{e.text}</p>
                    </GlowCard>
                  </Reveal>
                ))}
              </div>
              <Reveal from="right" className="op-stretch">
                <div className="op-shot-wrap">
                  <span className="op-ring-deco" aria-hidden="true" />
                  <Shot
                    className="op-ken"
                    src="/expert2.png"
                    alt="Omar building a responsive WordPress website"
                    label="Craft · Code · Launch"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </section>
        {/* ---------------- SCROLL-SOLVED CUBE + ORBIT RING ---------------- */}
        <CubeSection />
        {/* ---------------- PORTFOLIO ---------------- */}
        <section id="Portfolio" className="op-section">
          <div className="op-container">
            <Reveal><Kicker>Selected Work</Kicker></Reveal>
            <Reveal delay={60}><h2 className="op-h2">Web Design Portfolio &amp; Case Studies</h2></Reveal>
            <Reveal delay={120}>
              <p className="op-section-lead">Explore a curated selection of website design and WordPress development projects that highlight real results for real clients.</p>
            </Reveal>
            <div className="op-showcase">
              {PROJECTS.map((p, i) => {
                const flip = i % 2 === 1;
                return (
                  <article className={`op-project-row ${flip ? "flip" : ""}`} key={p.img}>
                    <Reveal from={flip ? "right" : "left"} className="op-project-media-col">
                      <span className="op-project-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                      <Shot className="op-project-media" data-cursor="view" src={p.img} alt={p.title} label={p.tag} />
                    </Reveal>
                    <Reveal from={flip ? "left" : "right"} delay={100} className="op-project-info">
                      <span className="op-project-tag">{p.tag}</span>
                      <h3 className="op-project-title">{p.title}</h3>
                      <p className="op-project-desc">{p.desc}</p>
                      <Btn href="#Contact" text="View Project" icon="arrow" trailing />
                    </Reveal>
                  </article>
                );
              })}
            </div>
            {/* ---------------- ELEVATED · FULL-BLEED ROWS ---------------- */}
            <Reveal className="op-center op-subhead">
              <h2 className="op-h2">Elevated Designs, Personalized Experiences</h2>
            </Reveal>
            <div className="op-pillars-stack">
              {PILLARS.map((p, i) => (
                <Reveal key={p.title} delay={i * 90}>
                  <div className="op-pillar-row">
                    <div className="op-pillar-icon"><Icon name={p.icon} size={28} /></div>
                    <div className="op-pillar-body">
                      <h3 className="op-pillar-title">{p.title}</h3>
                      <p className="op-pillar-text">{p.text}</p>
                    </div>
                    <div className="op-pillar-cta">
                      <Btn href="#Contact" text="Read More" />
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal className="op-center op-subhead" delay={60}>
              <h2 className="op-h2">A Smooth, Stress-Free Web Design Process</h2>
            </Reveal>
            <Reveal delay={120}>
              <div className="op-process">
                <div className="op-process-inner">
                  {PROCESS.map((s) => (
                    <div className="op-step" key={s.n}>
                      <div className="op-step-n">{s.n}</div>
                      <div className="op-step-title">{s.title}</div>
                      <div className="op-step-text">{s.text}</div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>
        {/* ---------------- TIMELINE (v4: GSAP + GlowCard boxes, no bg) ---------------- */}
        <TimelineSection />
        {/* ---------------- TESTIMONIALS ---------------- */}
        <Testimonials />
        {/* ---------------- CONTACT ---------------- */}
        <section id="Contact" className="op-section">
          <LazyBgVideo src="/banner2.mp4" />
          <div className="op-contact-overlay" aria-hidden="true" />
          <div className="op-container">
            <Reveal className="op-center"><Kicker>Get In Touch</Kicker></Reveal>
            <Reveal className="op-center" delay={60}><h2 className="op-h2">Let's Build Your Next Website</h2></Reveal>
            <Reveal className="op-center" delay={120}>
              <p className="op-section-lead">Tell me about your website project and I will get back to you within one business day.</p>
            </Reveal>
            <Reveal delay={160}><ContactForm /></Reveal>
          </div>
        </section>
      </main>
      {/* ---------------- FOOTER ---------------- */}
      <footer className="op-footer">
        <div className="op-container">
          <div className="op-footer-grid">
            <Reveal from="left">
              <h2 className="op-footer-h">Get Ready <br />To Create <em>Great</em></h2>
            </Reveal>
            <Reveal delay={70}>
              <h3 className="op-footer-sub"><span className="op-wipe">Contact</span></h3>
              <ul className="op-contact-list">
                {CONTACT_INFO.map((c) => (
                  <li key={c.label}>
                    <span className="op-contact-label">{c.label}:</span>
                    {c.href ? <a className="op-contact-link" href={c.href}>{c.value}</a> : <span className="op-contact-text">{c.value}</span>}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal from="right" delay={130}>
              <h3 className="op-footer-sub"><span className="op-wipe">Find Us on Social Media</span></h3>
              <div className="op-socials">
                {FOOTER_SOCIALS.map((s) => (
                  <a key={s.name} className="op-social op-tip" data-tip={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                    <Brand name={s.name} />
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
          <div className="op-footer-bottom">
            <span>Omar © {year} — All Rights Reserved</span>
            <span>Terms And Conditions&nbsp;&nbsp;|&nbsp;&nbsp;Privacy Policy&nbsp;&nbsp;|&nbsp;&nbsp;<a href="#Contact">Contact Us</a></span>
          </div>
        </div>
      </footer>
      <ScrollTop />
      <CustomCursor />
    </div>
  );
}