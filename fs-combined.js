(function() {
  /* ══════════════════════════════════════════════════════════════
     fs-combined.js — For Students page (mirrors fm-combined.js architecture)
     Injects CSS, builds nav, footer, and all page sections via DOM manipulation
     ══════════════════════════════════════════════════════════════ */

  // Guard against double execution (site-level + page-level script loading)
  if (document.getElementById('fm-root')) return;

  // ═══ 0. CANCEL WEBFLOW IX2 BODY ANIMATION ═══
  // Webflow IX2 page-load interactions use the Web Animations API to fade body in.
  // This overrides ALL CSS (even !important) and inline styles. Must cancel it.
  // Run immediately AND on load/DOMContentLoaded since IX2 may init after this script.
  function cancelBodyAnimations() {
    if (document.body.getAnimations) {
      document.body.getAnimations().forEach(function(a) { a.cancel(); });
    }
    document.body.style.setProperty('opacity', '1', 'important');
  }
  cancelBodyAnimations();
  document.addEventListener('DOMContentLoaded', cancelBodyAnimations);
  window.addEventListener('load', cancelBodyAnimations);
  // Also poll briefly in case IX2 starts with a delay
  setTimeout(cancelBodyAnimations, 100);
  setTimeout(cancelBodyAnimations, 500);
  setTimeout(cancelBodyAnimations, 1500);

  // ═══ 1. INJECT CSS ═══
  var style = document.createElement('style');
  style.innerHTML = `/* ══════════════════════════════════════════════════════════════
   CSS — copied verbatim from fm-combined.js v2.2.0
   ══════════════════════════════════════════════════════════════ */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }
body.fm-active { background: #fff; margin:0; padding:0; opacity:1 !important; }
#fm-root { font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif; color: #1a1a1a; -webkit-font-smoothing: antialiased; line-height: 1.6; }
#fm-root img { max-width: 100%; display: block; }
#fm-root a { text-decoration: none; color: inherit; }
#fm-root h1, #fm-root h2, #fm-root h3, #fm-root h4 { font-family: 'Bricolage Grotesque', sans-serif; line-height: 1.2; color: inherit; }
#fm-root a.fm-btn-primary, #fm-root a.fm-btn-white { color: #fff; }
#fm-root a.fm-btn-white-outline { color: #fff; }

/* ── Utility classes ── */
.fm-section-label { display: inline-flex; align-items: center; padding: 4px 12px; border-radius: 100px; background: rgba(217,58,58,0.08); color: #D93A3A; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 0.65rem; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 12px; }
.fm-section-heading { font-size: 2.4rem; font-weight: 600; margin-bottom: 16px; color: #1a1a1a; letter-spacing: -0.01em; }
.fm-section-heading em { font-style: normal; color: #D93A3A; }
.fm-section-sub { font-size: 1.05rem; color: #555; max-width: 640px; line-height: 1.7; }
.fm-container { max-width: 1180px; margin: 0 auto; padding: 0 24px; }
.fm-section { padding: 48px 0; }
.fm-btn { display: inline-flex; align-items: center; gap: 8px; padding: 14px 32px; border-radius: 100px; font-weight: 600; font-size: 0.9rem; transition: all 0.25s ease; cursor: pointer; border: 2px solid transparent; font-family: 'Plus Jakarta Sans', sans-serif; }
.fm-btn-primary { background: #D93A3A; color: #fff; border-color: #D93A3A; }
.fm-btn-primary:hover { background: #b82e2e; border-color: #b82e2e; transform: translateY(-1px); }
.fm-btn-white { background: #D93A3A; color: #fff; border-color: #D93A3A; box-shadow: 0 12px 34px rgba(217,58,58,0.35); }
.fm-btn-white:hover { background: #b82e2e; border-color: #b82e2e; transform: translateY(-2px); box-shadow: 0 16px 40px rgba(217,58,58,0.45); }
.fm-btn-arrow { gap: 6px !important; }
.fm-btn-arrow::after { content: '\\2192'; margin-left: 3px; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 14px; transition: transform .25s cubic-bezier(.25,.46,.45,.94); }
.fm-btn-arrow:hover::after { transform: translateX(3px); }
.fm-btn-white-outline { background: transparent; color: #fff; border: 2px solid rgba(255,255,255,0.3); }
.fm-btn-white-outline:hover { background: rgba(255,255,255,0.1); border-color: rgba(255,255,255,0.6); }

/* ═══ HERO ═══ */
.fm-hero { padding: 100px 0 40px; background: linear-gradient(135deg, #3a0c18 0%, #4a1020 40%, #2a0e16 100%); color: #fff; position: relative; overflow: hidden; min-height: 550px; display: flex; align-items: flex-start; }
.fm-hero-watermark { position: absolute; right: -5%; top: 50%; transform: translateY(-50%); width: 55%; height: 110%; object-fit: cover; opacity: 0.14; mask-image: linear-gradient(to left, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 100%); -webkit-mask-image: linear-gradient(to left, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 100%); filter: grayscale(30%); pointer-events: none; }
.fm-hero::after { content: ''; position: absolute; inset: 0; background: radial-gradient(ellipse at 70% 50%, rgba(217,58,58,0.1) 0%, transparent 60%); pointer-events: none; }
.fm-hero .fm-container { position: relative; z-index: 2; width: 100%; }
.fm-hero-content { max-width: 560px; }
.fm-hero h1 { font-size: 50px; font-weight: 700; margin-bottom: 16px; line-height: 1.15; letter-spacing: -0.02em; }
.fm-hero h1 em { font-style: normal; color: #D93A3A; }
.fm-hero p { font-size: 1rem; color: rgba(255,255,255,0.65); margin-bottom: 28px; line-height: 1.7; }
.fm-hero-buttons { display: flex; gap: 12px; flex-wrap: wrap; }
.fm-hero-stats { display: flex; gap: 32px; margin-top: 32px; padding-top: 24px; border-top: 1px solid rgba(255,255,255,0.12); }
.fm-hero-stat-num { font-family: 'Bricolage Grotesque', sans-serif; font-size: 1.4rem; font-weight: 700; color: #fff; }
.fm-hero-stat-label { font-size: 0.72rem; color: rgba(255,255,255,0.5); margin-top: 2px; }

/* ═══ LOGO BAR ═══ */
.fm-logo-bar { background: #fff; padding: 28px 0; border-bottom: 1px solid #eee; overflow: hidden; }
.fm-logo-label { font-size: 0.7rem; font-weight: 600; color: #999; letter-spacing: 1.12px; text-transform: uppercase; text-align: center; margin-bottom: 18px; }
.fm-logo-track { display: flex; gap: 48px; animation: fmScrollLogos 30s linear infinite; width: max-content; align-items: center; }
.fm-logo-track img { height: 36px; opacity: 0.7; filter: grayscale(100%); transition: all 0.3s; }
.fm-logo-track img:hover { opacity: 1; filter: grayscale(0%); }
.fm-logo-track img.fm-logo-sm { height: 32px; }
@keyframes fmScrollLogos { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }

/* ═══ WHY JOIN ═══ */
.fm-why-mentor { background: #fff; }
.fm-why-mentor .fm-container > .fm-section-label { display: flex; width: fit-content; margin-left: auto; margin-right: auto; }
.fm-why-mentor .fm-container > .fm-section-heading, .fm-why-mentor .fm-container > .fm-section-sub { text-align: center; }
.fm-why-mentor .fm-container > .fm-section-sub { margin: 0 auto; }
 /* The card is the homepage's "Built for every side of the mission" card and the
   Platform page's "One account. Every device." card, rule for rule (Thomas, Sep 19 2026):
   same radius, same shadow and lift, same 16/9.2 visual with the same gradient foot,
   same 20/22/24 body, same 19px Bricolage title over 14px/1.55 body text. The dark
   band over the image and the crimson uppercase eyebrow under it are both gone: one
   title per card, which is what made the three sections disagree. */
.fm-why-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; margin-top: 32px; }
.fm-why-card { background: #fff; border-radius: 20px; overflow: hidden; box-shadow: 0 2px 10px rgba(74,16,32,0.05); transition: all 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94); display: flex; flex-direction: column; }
.fm-why-card:hover { transform: translateY(-6px); box-shadow: 0 20px 48px rgba(74,16,32,0.12); }
.fm-why-card-img { position: relative; aspect-ratio: 16 / 9.2; overflow: hidden; background: #F0EBE5; }
.fm-why-card-img img { width: 100%; height: 100%; object-fit: cover; object-position: center top; }
.fm-why-card-img img.ascent { object-position: 50% 30%; }
.fm-why-card-img::after { content: ''; position: absolute; inset: 0; background: linear-gradient(180deg, transparent 55%, rgba(74,16,32,0.10) 100%); pointer-events: none; }
.fm-why-card-body { padding: 20px 22px 24px; }
#fm-root .fm-why-card-body h3 { font-family: 'Bricolage Grotesque', sans-serif; font-size: 19px; font-weight: 600; color: #1a1a1a; line-height: 1.25; margin-bottom: 8px; letter-spacing: -0.005em; }
.fm-why-card-body p { font-size: 14px; color: #666; line-height: 1.55; margin-bottom: 0; }
/* Nov 28 2026 (Thomas): link under the grid. The page's secondary text link (.fm-cta-note a): 0.9rem, 600, underlined at 3px offset, colour transition; crimson because it sits on white. #fm-root prefix: the page reset #fm-root a { color: inherit; text-decoration: none } outranks a bare class. */
.fm-why-more { text-align: center; font-size: 0.9rem; margin: 28px 0 0; }
#fm-root .fm-why-more a { color: #D93A3A; font-weight: 600; text-decoration: underline; text-underline-offset: 3px; transition: color 0.3s; }
#fm-root .fm-why-more a:hover { color: #b82e2e; }

/* ═══ GET STARTED ═══ */
.fm-get-started { background: #f8f6f3; position: relative; overflow: hidden; padding: 48px 0; }
.fm-get-started .fm-container { position: relative; z-index: 2; }
.fm-gs-header { text-align: center; margin-bottom: 32px; }
.fm-gs-header h2 { font-size: 2.6rem; font-weight: 600; color: #1a1a1a; margin-bottom: 12px; letter-spacing: -0.01em; }
.fm-gs-header h2 em { font-style: normal; color: #D93A3A; }
.fm-gs-header p { font-size: 1.05rem; color: #666; max-width: 520px; margin: 0 auto; }
.fm-gs-bubbles { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
.fm-gs-bubble { position: absolute; border-radius: 50%; object-fit: cover; border: 3px solid #fff; box-shadow: 0 4px 16px rgba(0,0,0,0.12); animation: fmFloatBubble 6s ease-in-out infinite; }
.fm-gs-bubble:nth-child(1)  { width: 64px; height: 64px; top: 6%;  left: 4%;  animation-delay: 0s; }
.fm-gs-bubble:nth-child(2)  { width: 52px; height: 52px; top: 14%; right: 5%; animation-delay: 0.8s; }
.fm-gs-bubble:nth-child(3)  { width: 48px; height: 48px; top: 35%; left: 2%;  animation-delay: 1.6s; }
.fm-gs-bubble:nth-child(4)  { width: 56px; height: 56px; top: 55%; right: 3%; animation-delay: 2.4s; }
.fm-gs-bubble:nth-child(5)  { width: 44px; height: 44px; bottom: 20%; left: 5%;  animation-delay: 3.2s; }
.fm-gs-bubble:nth-child(6)  { width: 60px; height: 60px; bottom: 10%; right: 6%; animation-delay: 0.4s; }
.fm-gs-bubble:nth-child(7)  { width: 40px; height: 40px; top: 8%;  left: 14%; animation-delay: 1.2s; }
.fm-gs-bubble:nth-child(8)  { width: 50px; height: 50px; top: 70%; left: 6%;  animation-delay: 2s; }
.fm-gs-bubble:nth-child(9)  { width: 46px; height: 46px; top: 25%; right: 12%; animation-delay: 2.8s; }
.fm-gs-bubble:nth-child(10) { width: 42px; height: 42px; bottom: 5%; left: 12%; animation-delay: 3.6s; }
.fm-gs-bubble:nth-child(11) { width: 54px; height: 54px; top: 45%; right: 8%;  animation-delay: 1s; }
.fm-gs-bubble:nth-child(12) { width: 38px; height: 38px; bottom: 30%; right: 10%; animation-delay: 0.6s; }
@keyframes fmFloatBubble { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
.fm-gs-steps { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; position: relative; z-index: 2; }
.fm-gs-steps::before { content: ''; position: absolute; top: 80px; left: calc(12.5% + 10px); right: calc(12.5% + 10px); height: 3px; background: linear-gradient(90deg, #D93A3A, #6366f1, #22c55e, #f59e0b); border-radius: 2px; z-index: 0; opacity: 0.3; }
.fm-gs-step { background: #fff; border-radius: 16px; overflow: visible; border: 1px solid #eee; transition: all 0.3s ease; position: relative; z-index: 1; }
.fm-gs-step:hover { transform: translateY(-4px); box-shadow: 0 12px 40px rgba(0,0,0,0.08); }
.fm-gs-step-img { height: 160px; overflow: hidden; position: relative; display: flex; align-items: center; justify-content: center; border-radius: 16px 16px 0 0; }
.fm-gs-step-abstract { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; }
.fm-gs-step-abstract svg { width: 80px; height: 80px; opacity: 0.95; }
/* Step number: its own badge tucked beside the icon, same spot in every card (Thomas, Sep 19 2026) */
.fm-gs-num { position: absolute; left: calc(50% - 58px); top: max(8px, calc(50% - 56px)); z-index: 2; width: 28px; height: 28px; border-radius: 50%; background: var(--gs, #D93A3A); color: #fff; font-family: 'Bricolage Grotesque', sans-serif; font-size: 15px; font-weight: 700; line-height: 1; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 0 2.5px #fff; }
.fm-gs-step-abstract.bg-1 { background: linear-gradient(135deg, #f8e8e8, #f0d4d4); }
.fm-gs-step-abstract.bg-2 { background: linear-gradient(135deg, #e8e8f8, #d4d4f0); }
.fm-gs-step-abstract.bg-3 { background: linear-gradient(135deg, #e8f5e8, #d4ecd4); }
.fm-gs-step-abstract.bg-4 { background: linear-gradient(135deg, #fef3e8, #fde4c8); }
.fm-gs-step-body { padding: 20px; }
.fm-gs-step-body h3 { font-size: 1rem; font-weight: 600; margin-bottom: 6px; letter-spacing: -0.005em; }
.fm-gs-step-body p { font-size: 0.85rem; color: #666; line-height: 1.55; }
/* gsa: animated step visuals (Get Started). Source: Website Folder/Get Started Animation/prototype.html. One loop is 12.5s, so 8% is one second. */
#fm-get-started .fm-gs-num{left:calc(50% - 98px);top:8px}#fm-get-started .gsa{display:block;width:100%;height:100%;opacity:1;overflow:hidden}#fm-get-started .gsa text{font-family:'Plus Jakarta Sans',sans-serif}#fm-get-started .gsa-i,#fm-get-started .gsa-tap{opacity:0}#fm-get-started .gsa-up{transform:scale(1.06)}#fm-get-started .gsa-dim{opacity:.45}@media (max-width:768px){#fm-get-started .fm-gs-num{left:calc(50% - 77px);top:5px}}@media (prefers-reduced-motion:no-preference){#fm-get-started .gsa-on .gsa *{animation:12.5s cubic-bezier(.3,.7,.2,1) var(--gsa-d,0s) infinite both}#fm-get-started .gsa-on .gsa-tap{animation-name:gsa-tap}#fm-get-started .gsa-on .gsa-t2{animation-delay:calc(var(--gsa-d,0s) + 2.2s)}#fm-get-started .gsa-on .gsa-t3{animation-delay:calc(var(--gsa-d,0s) + 1.3s)}#fm-get-started .gsa-on .gsa-t4{animation-delay:calc(var(--gsa-d,0s) + 1.75s)}#fm-get-started .gsa-on .gsa-p1{animation-name:gsa-p1}#fm-get-started .gsa-on .gsa-p3{animation-name:gsa-p3}#fm-get-started .gsa-on .gsa-p4{animation-name:gsa-p4}#fm-get-started .gsa-on .gsa-p5{animation-name:gsa-p5}#fm-get-started .gsa-on .gsa-p6{animation-name:gsa-p6}#fm-get-started .gsa-on .gsa-ring{animation-name:gsa-ring}#fm-get-started .gsa-on .gsa-h{animation-name:gsa-h}#fm-get-started .gsa-on .gsa-l{animation-name:gsa-l}#fm-get-started .gsa-on .gsa-b{animation-name:gsa-b}#fm-get-started .gsa-on .gsa-r{animation-name:gsa-r}#fm-get-started .gsa-on .gsa-ic{animation-name:gsa-ic}#fm-get-started .gsa-on .gsa-nm{animation-name:gsa-nm}#fm-get-started .gsa-on .gsa-row{animation-name:gsa-row}#fm-get-started .gsa-on .gsa-up{animation-name:gsa-up}#fm-get-started .gsa-on .gsa-dim{animation-name:gsa-dim}#fm-get-started .gsa-on .gsa-ty{animation-name:gsa-ty}}@keyframes gsa-tap{8%{opacity:0;transform:scale(.35)}8.6%{opacity:.6}12.4%{opacity:0;transform:scale(1.25)}}@keyframes gsa-p1{1.6%{opacity:0;transform:scale(1)}9.6%{opacity:0;transform:scale(.6)}11.6%{opacity:1;transform:scale(1.06)}13.2%{opacity:1;transform:scale(1)}}@keyframes gsa-p3{1.6%{opacity:0;transform:scale(1)}16.8%{opacity:0;transform:scale(.6)}18.8%{opacity:1;transform:scale(1.06)}20.4%{opacity:1;transform:scale(1)}}@keyframes gsa-p4{1.6%{opacity:0;transform:scale(1)}19.2%{opacity:0;transform:scale(.6)}21.2%{opacity:1;transform:scale(1.06)}22.8%{opacity:1;transform:scale(1)}}@keyframes gsa-p5{1.6%{opacity:0;transform:scale(1)}21.6%{opacity:0;transform:scale(.6)}23.6%{opacity:1;transform:scale(1.06)}25.2%{opacity:1;transform:scale(1)}}@keyframes gsa-p6{1.6%{opacity:0;transform:scale(1)}24.8%{opacity:0;transform:scale(.6)}26.8%{opacity:1;transform:scale(1.06)}28.4%{opacity:1;transform:scale(1)}}@keyframes gsa-ring{1.6%{opacity:0;stroke-dashoffset:0}1.7%{opacity:0;stroke-dashoffset:var(--gsa-c)}3.6%{opacity:1;stroke-dashoffset:var(--gsa-c)}10.4%{opacity:1;stroke-dashoffset:var(--gsa-c);animation-timing-function:cubic-bezier(.4,0,.6,1)}19.6%{opacity:1;stroke-dashoffset:0}}@keyframes gsa-h{1.6%,21.6%{opacity:0}25.6%{opacity:1}}@keyframes gsa-l{1.6%{opacity:0}3.6%,19.2%{opacity:1}21.6%{opacity:0}}@keyframes gsa-b{1.6%{opacity:0}3.6%,8%{opacity:1;transform:scale(1)}8.8%{transform:scale(.9)}10%{opacity:1;transform:scale(1)}11.2%{opacity:0}}@keyframes gsa-r{10%{opacity:0}11.2%,19.6%{opacity:1}21.2%{opacity:0}}@keyframes gsa-ic{1.6%{opacity:0;transform:translate(0,0) scale(1)}1.7%{opacity:0;transform:translate(-29px,-33px) scale(1.417)}3.6%,20.4%{opacity:1;transform:translate(-29px,-33px) scale(1.417)}25.2%{opacity:1;transform:translate(0,0) scale(1.1)}27.2%{opacity:1;transform:translate(0,0) scale(1)}}@keyframes gsa-nm{1.6%{opacity:0;transform:scaleX(1)}1.7%,12.8%{opacity:1;transform:scaleX(0)}16%{opacity:1;transform:scaleX(1)}}@keyframes gsa-row{3.6%,8.8%{transform:translateX(50px);animation-timing-function:cubic-bezier(.6,0,.3,1)}15.2%{transform:translateX(0)}}@keyframes gsa-up{1.6%,19.2%{transform:scale(1)}22%{transform:scale(1.06)}}@keyframes gsa-dim{1.6%,19.2%{opacity:1}22%{opacity:.45}}@keyframes gsa-ty{13.6%{opacity:0}15.2%,20.4%{opacity:1}21.6%{opacity:0}}/* gsa-y: Get Matched, network of connections in the phone */#fm-get-started .gsa-yp,#fm-get-started .gsa-yf{opacity:0}#fm-get-started .gsa-yu{transform:scale(1.1)}#fm-get-started .gsa-yl,#fm-get-started .gsa-yg{stroke-dasharray:1;stroke-dashoffset:0}@media (prefers-reduced-motion:no-preference){#fm-get-started .gsa-on .gsa-yo *,#fm-get-started .gsa-on .gsa-yd{animation-delay:calc(var(--gsa-d,0s) + var(--o,0s))}#fm-get-started .gsa-on .gsa-yh{animation-name:gsa-yh}#fm-get-started .gsa-on .gsa-yd{animation-name:gsa-yd}#fm-get-started .gsa-on .gsa-yn{animation-name:gsa-yn}#fm-get-started .gsa-on .gsa-yl{animation-name:gsa-yl}#fm-get-started .gsa-on .gsa-yt{animation-name:gsa-yt}#fm-get-started .gsa-on .gsa-yp{animation-name:gsa-yp}#fm-get-started .gsa-on .gsa-yw{animation-name:gsa-yw}#fm-get-started .gsa-on .gsa-yu{animation-name:gsa-yu}#fm-get-started .gsa-on .gsa-yg{animation-name:gsa-yg}#fm-get-started .gsa-on .gsa-yk{animation-name:gsa-yk}#fm-get-started .gsa-on .gsa-yf{animation-name:gsa-yf}#fm-get-started .gsa-on .gsa-yw2{animation-name:gsa-yw2}}@keyframes gsa-yh{1.6%{opacity:0;transform:scale(1)}3.6%{opacity:0;transform:scale(.6)}5.6%{opacity:1;transform:scale(1.08)}7.2%{opacity:1;transform:scale(1)}}@keyframes gsa-yd{1.6%{opacity:0;transform:scale(1)}4%{opacity:0;transform:scale(.3)}6.4%{opacity:1;transform:scale(1.3)}8%{opacity:1;transform:scale(1)}}@keyframes gsa-yn{1.6%{opacity:0;transform:scale(1)}6.4%{opacity:0;transform:scale(.4)}8.4%{opacity:1;transform:scale(1.1)}9.6%{opacity:1;transform:scale(1)}}@keyframes gsa-yl{1.6%{opacity:0;stroke-dashoffset:0}1.7%,8.8%{opacity:1;stroke-dashoffset:1}12%{stroke-dashoffset:0}}@keyframes gsa-yt{1.6%,8.8%{opacity:0}9.6%{opacity:1}}@keyframes gsa-yp{10.4%{opacity:0;transform:translate(0,0)}10.8%{opacity:1}14.4%{opacity:1;transform:translate(var(--x),var(--y))}15.2%{opacity:0;transform:translate(var(--x),var(--y))}}@keyframes gsa-yw{1.6%,8.4%{transform:rotate(-120deg);animation-timing-function:cubic-bezier(.3,0,.2,1)}24%{transform:rotate(0)}}@keyframes gsa-yw2{1.6%,5.6%{transform:rotate(-200deg);animation-timing-function:cubic-bezier(.3,0,.2,1)}24%{transform:rotate(0)}}@keyframes gsa-yu{1.6%,20%{transform:scale(1)}22%{transform:scale(1.18)}23.6%{transform:scale(1.1)}}@keyframes gsa-yg{1.6%{opacity:0;stroke-dashoffset:0}1.7%,19.2%{opacity:0;stroke-dashoffset:1}19.4%{opacity:1;stroke-dashoffset:1}22.4%{opacity:1;stroke-dashoffset:0}}@keyframes gsa-yk{1.6%{opacity:0;transform:scale(1)}22.4%{opacity:0;transform:scale(.5)}24.4%{opacity:1;transform:scale(1.15)}26%{opacity:1;transform:scale(1)}}@keyframes gsa-yf{22.4%{opacity:0;transform:scale(1)}22.8%{opacity:.9}28%{opacity:0;transform:scale(1.7)}}/* gsa-z: Grow Your Career, the app at a glance */#fm-get-started .gsa-za{opacity:0}@media (prefers-reduced-motion:no-preference){#fm-get-started .gsa-on .gsa-zr,#fm-get-started .gsa-on .gsa-zr *{animation-delay:calc(var(--gsa-d,0s) + var(--o,0s))}#fm-get-started .gsa-on .gsa-zs,#fm-get-started .gsa-on .gsa-zm{animation-delay:calc(var(--gsa-d,0s) + var(--o,0s) + var(--k)*.22s)}#fm-get-started .gsa-on .gsa-zt1{animation-delay:calc(var(--gsa-d,0s) + .2s)}#fm-get-started .gsa-on .gsa-zt3{animation-delay:calc(var(--gsa-d,0s) + 1.75s)}#fm-get-started .gsa-on .gsa-zr{animation-name:gsa-zr}#fm-get-started .gsa-on .gsa-zv{animation-name:gsa-zv}#fm-get-started .gsa-on .gsa-zb{animation-name:gsa-zb}#fm-get-started .gsa-on .gsa-zs{animation-name:gsa-zs}#fm-get-started .gsa-on .gsa-zm{animation-name:gsa-zm}#fm-get-started .gsa-on .gsa-za{animation-name:gsa-za}#fm-get-started .gsa-on .gsa-zd{animation-name:gsa-zd}}@keyframes gsa-zr{1.6%{opacity:0;transform:translateY(0)}3.6%{opacity:0;transform:translateY(7px)}6%{opacity:1;transform:translateY(0)}}@keyframes gsa-zv{1.6%{transform:scale(1)}6%{transform:scale(.96)}8%{transform:scale(1)}}@keyframes gsa-zb{1.6%{transform:scaleX(1)}1.7%,10.4%{transform:scaleX(0)}22%{transform:scaleX(1)}}@keyframes gsa-zs{1.6%{opacity:0;transform:scaleX(1)}1.7%,12.4%{opacity:1;transform:scaleX(0)}14%{transform:scaleX(1)}}@keyframes gsa-zm{1.6%{opacity:0;transform:scale(1)}11.2%{opacity:0;transform:scale(.4)}12.8%{opacity:1;transform:scale(1.2)}14%{opacity:1;transform:scale(1)}}@keyframes gsa-za{1.6%{opacity:0}3.6%,22.4%{opacity:1}23.2%{opacity:0}}@keyframes gsa-zd{1.6%{opacity:1;transform:scale(1)}1.7%,22.4%{opacity:0;transform:scale(.7)}24%{opacity:1;transform:scale(1.08)}25.2%{opacity:1;transform:scale(1)}}

/* ═══ FEATURES ═══ */
.fm-features { background: #fff; padding: 48px 0; }
.fm-feature-row { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; align-items: center; margin-bottom: 40px; }
.fm-feature-row:last-child { margin-bottom: 0; }
.fm-feature-row.reverse { direction: rtl; }
.fm-feature-row.reverse > * { direction: ltr; }
.fm-feature-visual { border-radius: 16px; overflow: hidden; aspect-ratio: 21/9; position: relative; display: flex; align-items: center; justify-content: center; }
.fm-feature-visual img { width: 100%; height: 100%; object-fit: cover; }
.fm-feature-text .fm-section-label { margin-bottom: 8px; }
.fm-feature-text h3 { font-size: 1.5rem; font-weight: 600; margin-bottom: 10px; letter-spacing: -0.005em; }
.fm-feature-text p { font-size: 0.9rem; color: #555; line-height: 1.6; margin-bottom: 14px; }
 /* Measured against the Platform page's "Conversations. Stay connected." list and
   set to its values (Thomas, Sep 19 2026): 14px/1.5 text, and 11px between items.
   The gap between items is now 7px (Thomas, Nov 28 2026: the spacing was slightly
   too big), here and on .fm-mi2-list and .fm-schol-list below. The
   margin and padding resets are the fix, not the gap: Webflow's own stylesheet was
   putting margin-bottom 8px and padding-left 8px on every li, so a 6px gap rendered
   as 14px and no two lists on the site agreed. */
.fm-feature-list { list-style: none; display: flex; flex-direction: column; gap: 7px; padding: 0; margin: 0; }
.fm-feature-list li { display: flex; align-items: flex-start; gap: 10px; font-size: 14px; line-height: 1.5; color: #444; margin: 0; padding: 0; }
.fm-feature-list li::before { content: '\\2713'; color: #D93A3A; font-weight: 700; flex-shrink: 0; margin-top: 1px; }

/* ═══ MILESTONES — web-platform band (homepage For-Institutions style) ═══ */
.fm-milestones { background: linear-gradient(135deg, #2e0614 0%, #4A1020 55%, #2e0614 100%); color: #fff; padding: 64px 0; position: relative; overflow: hidden; }
.fm-milestones::before { content: ''; position: absolute; inset: 0; background: radial-gradient(ellipse 55% 70% at 80% 50%, rgba(217,58,58,0.16), transparent 70%); pointer-events: none; }
.fm-milestones .fm-container { position: relative; z-index: 1; }
.fm-milestones .fm-section-label { background: rgba(255,255,255,0.1); color: rgba(255,255,255,0.8); }
.fm-milestones .fm-section-heading { color: #fff; }
.fm-milestones .fm-section-heading em { color: #D93A3A; }
.fm-mi2-grid { display: grid; grid-template-columns: 1fr 1.15fr; gap: 56px; align-items: center; }
.fm-mi2-lede { font-size: 1rem; color: rgba(255,255,255,0.72); line-height: 1.65; margin: 0 0 20px; max-width: 470px; }
.fm-mi2-list { list-style: none; padding: 0; display: flex; flex-direction: column; gap: 7px; margin: 0 0 26px; }
.fm-mi2-list li { display: flex; gap: 11px; align-items: flex-start; font-size: 14px; line-height: 1.5; color: rgba(255,255,255,0.85); margin: 0; padding: 0; }
.fm-mi2-list li svg { width: 17px; height: 17px; flex-shrink: 0; margin-top: 2.5px; color: #D93A3A; }
.fm-mi2-list li strong { font-weight: 600; color: inherit; }
/* Phones and small tablets: a shorter line per bullet, so each fits on one line (Thomas, Nov 29 2026) */
.fm-mi2-list li .fm-mi2-short { display: none; }
@media (max-width: 768px) { .fm-mi2-list li .fm-mi2-long { display: none; } .fm-mi2-list li .fm-mi2-short { display: inline; } }
.fm-mi2-btn { display: inline-flex; align-items: center; gap: 9px; background: transparent; color: #fff; border: 1.5px solid rgba(255,255,255,0.4); padding: 12px 26px; border-radius: 100px; font-weight: 600; font-size: 0.9rem; text-decoration: none; transition: all 0.3s; }
.fm-mi2-btn:hover { border-color: #D93A3A; color: #fff; background: rgba(217,58,58,0.18); transform: translateY(-2px); }
.fm-browser { border-radius: 12px; overflow: hidden; background: #16161a; box-shadow: 0 24px 70px rgba(20,5,16,0.35), 0 4px 18px rgba(20,5,16,0.18); border: 1px solid rgba(255,255,255,0.06); }
.fm-browser-bar { height: 34px; display: flex; align-items: center; gap: 12px; padding: 0 14px; background: #232329; }
.fm-browser-dots { display: flex; gap: 6px; flex-shrink: 0; }
.fm-browser-dots span { width: 10px; height: 10px; border-radius: 50%; }
.fm-browser-dots span:nth-child(1) { background: #e0564f; }
.fm-browser-dots span:nth-child(2) { background: #e0a33e; }
.fm-browser-dots span:nth-child(3) { background: #57a464; }
.fm-browser-url { flex: 1; max-width: 320px; margin: 0 auto; background: rgba(255,255,255,0.07); border-radius: 6px; font-size: 11px; font-weight: 500; color: rgba(255,255,255,0.55); text-align: center; padding: 4px 14px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.fm-browser img { width: 100%; display: block; }

/* ═══ DUAL CARDS (Scholarships + Book) ═══ */
 /* One scholarship spotlight, not two cards (Thomas, Sep 19 2026). The P3 book card
   was the other half of a two-card grid; with it gone the section had no shape, and a
   full-width band with its own centred header was far too much page for one call to
   action. So it is a single compact card: the photo is a fixed 300px column, the copy
   carries its own heading rather than a section header above it, and the four
   conditions sit in a 2x2 grid instead of a stacked list. */
.fm-dual-cards { background: #fff; padding: 40px 0; }
.fm-schol { display: grid; grid-template-columns: 420px 1fr; gap: 0; background: #FAF7F4; border-radius: 20px; overflow: hidden; align-items: stretch; max-width: 1060px; margin: 0 auto; }
.fm-schol-visual { position: relative; overflow: hidden; background: #F0EBE5; }
.fm-schol-visual img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 36% 0%; }
.fm-schol-body { padding: 28px 32px; }
.fm-schol-body .fm-section-label { margin-bottom: 10px; }
#fm-root .fm-schol-body h2 { font-family: 'Bricolage Grotesque', sans-serif; font-size: 1.55rem; font-weight: 600; color: #1a1a1a; line-height: 1.2; letter-spacing: -0.01em; margin-bottom: 8px; }
#fm-root .fm-schol-body h2 em { font-style: normal; color: #D93A3A; }
.fm-schol-body > p { font-size: 14px; color: #666; line-height: 1.55; margin-bottom: 16px; }
.fm-schol-list { list-style: none; display: grid; grid-template-columns: 1fr 1fr; gap: 7px 20px; padding: 0; margin: 0 0 20px; }
.fm-schol-list li { display: flex; align-items: flex-start; gap: 10px; font-size: 14px; line-height: 1.5; color: #444; margin: 0; padding: 0; }
.fm-schol-list li::before { content: '\\2713'; color: #D93A3A; font-weight: 700; flex-shrink: 0; }

/* ═══ COMMUNITY GALLERY ═══ */
.fm-community-gallery { padding: 8px 0 48px; background: #fff; overflow: hidden; }
.fm-community-gallery .fm-container { text-align: center; margin-bottom: 28px; }
.fm-gallery-track { display: flex; gap: 12px; animation: fmScrollGallery 40s linear infinite; width: max-content; }
.fm-gallery-track img { width: 240px; height: 180px; object-fit: cover; border-radius: 12px; }
@keyframes fmScrollGallery { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }

/* ═══ CTA ═══ */
.fm-cta-section { background: linear-gradient(135deg, #3a0c18 0%, #4a1020 40%, #2a0e16 100%); color: #fff; text-align: center; padding: 48px 0; }
.fm-cta-section h2 { font-size: 2.4rem; font-weight: 600; margin-bottom: 16px; letter-spacing: -0.01em; }
.fm-cta-section p { font-size: 1.05rem; color: rgba(255,255,255,0.7); max-width: 560px; margin: 0 auto 32px; line-height: 1.7; }
.fm-cta-buttons { display: flex; gap: 16px; justify-content: center; flex-wrap: wrap; }
.fm-cta-badges { display: flex; gap: 14px; justify-content: center; align-items: center; margin-bottom: 26px; }
.fm-cta-badges img { height: 48px; width: auto; display: block; }
.fm-cta-badges a { transition: transform 0.3s; display: inline-block; }
.fm-cta-badges a:hover { transform: translateY(-2px); }
.fm-cta-note { font-size: 0.9rem !important; color: rgba(255,255,255,0.55) !important; margin: 0 auto !important; }
.fm-cta-note a { color: #fff; font-weight: 600; text-decoration: underline; text-underline-offset: 3px; transition: color 0.3s; }
.fm-cta-note a:hover { color: #ff6b6b; }

/* ═══ NAV BAR (matches hp-shared-sections.js / p3-nav) ═══ */
.p3-nav { position: fixed; top: 0; left: 0; right: 0; height: auto; padding: 16px 40px; display: flex; align-items: center; justify-content: space-between; background: transparent; transition: background 0.3s, box-shadow 0.3s, backdrop-filter 0.3s; z-index: 1000; }
.p3-nav.scrolled { background: rgba(26, 26, 26, 0.95) !important; backdrop-filter: blur(20px) !important; box-shadow: 0 2px 20px rgba(0,0,0,0.15); }
.p3-nav-logo { text-decoration: none; z-index: 10; }
.p3-nav-logo-img { height: 36px; max-height: 36px; }
.p3-nav-links { display: flex; align-items: center; gap: 32px; margin-left: auto; }
.p3-nav-links a { font-family: 'Plus Jakarta Sans', sans-serif; font-size: 14px; font-weight: 500; color: rgba(255,255,255,0.85); text-decoration: none; transition: color 0.2s; }
/* Active page link: NOT bold, matches other links exactly */
.p3-nav-links a.w--current, .p3-nav-links a.p3-nav-link.w--current { color: rgba(255,255,255,0.85) !important; font-weight: 500 !important; }
.p3-nav.scrolled .p3-nav-links a.w--current { color: rgba(255,255,255,0.85) !important; font-weight: 500 !important; }
.pp-home-desktop-hide { display: none; }
.p3-nav-cta { background: #D93A3A; color: #fff !important; padding: 10px 24px; border-radius: 50px; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 14px; font-weight: 600; text-decoration: none; transition: background 0.2s, transform 0.2s; margin-left: 0; }
.p3-nav-cta:hover { background: #b52f2f; transform: translateY(-1px); }

/* ═══ MOBILE MENU ═══ */
.pp-mob-menu { display: none; flex-direction: column; gap: 5px; cursor: pointer; z-index: 1001; }
.pp-mob-menu span { width: 24px; height: 2.5px; background: #fff; border-radius: 2px; transition: all 0.3s; }
.pp-mob-menu.open span:nth-child(1) { transform: rotate(45deg) translate(8px, 8px); }
.pp-mob-menu.open span:nth-child(2) { opacity: 0; }
.pp-mob-menu.open span:nth-child(3) { transform: rotate(-45deg) translate(7px, -7px); }
.pp-mob-overlay { position: fixed; inset: 0; background-color: rgba(26, 10, 16, 0.97); z-index: 999; display: none; flex-direction: column; justify-content: center; align-items: center; gap: 28px; opacity: 0; transform: translateY(-100%); transition: opacity 0.3s, transform 0.3s; overflow-y: auto; }
.pp-mob-overlay.open { display: flex !important; opacity: 1; transform: translateY(0); }
.pp-mob-overlay-link, .pp-mob-overlay-cta { font-family: 'Plus Jakarta Sans', sans-serif; font-size: 1.25rem; font-weight: 500; color: #fff; opacity: 0.85; text-decoration: none; transition: color 0.2s; }
.pp-mob-overlay-link.w--current { opacity: 0.85 !important; font-weight: 500 !important; }
.pp-mob-overlay-cta { opacity: 1; background: #D93A3A; color: #fff; padding: 12px 32px; border-radius: 100px; display: inline-block; text-align: center; margin-top: 8px; font-size: 1rem; font-weight: 600; }

/* ═══ FOOTER ═══ */
.p3-footer { background: #0a0a0a; padding: 64px 40px 32px; color: #fff; }
.p3-footer-grid { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 40px; max-width: 1180px; margin: 0 auto; }
.p3-footer-brand p { color: rgba(255,255,255,0.5); font-size: 0.85rem; line-height: 1.6; margin-top: 12px; }
.p3-footer-logo { height: 36px; margin-bottom: 8px; }
.p3-footer-tagline { color: rgba(255,255,255,0.5); font-size: 13px; line-height: 1.6; margin-top: 12px; }
.p3-footer-location { color: rgba(255,255,255,0.5); font-size: 13px; margin-top: 4px; }
.p3-footer-col-title { font-family: 'Plus Jakarta Sans', sans-serif; font-size: 11px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; color: rgba(255,255,255,0.8); margin-bottom: 16px; }
.p3-footer-col { display: flex; flex-direction: column; gap: 10px; }
.p3-footer-link { color: rgba(255,255,255,0.6); font-size: 13px; text-decoration: none; transition: color 0.2s; }
.p3-footer-link:hover { color: #fff; }
.p3-footer-bottom { margin-top: 40px; border-top: 1px solid rgba(255,255,255,0.08); }

/* ═══ HERO H1 LINE BREAKS (desktop default) ═══ */
.fm-h1-br-mob { display: none; }
.fm-h1-br-dt { display: inline; }

/* ═══ DUAL CARD WATERMARK — Financial Support card shifted ~50% upwards from default center ═══ */
/* (Blockquote uses original CSS rule above — matches GitHub concept exactly.) */

/* ═══ RESPONSIVE ═══ */
@media (max-width: 991px) {
  .pp-mob-menu { display: flex; }
  .p3-nav-links, .p3-nav-cta { display: none !important; }
  .p3-nav { padding: 16px !important; height: 64px !important; }
  .p3-nav .p3-nav-logo-img { max-height: 36px !important; height: 36px !important; }
}
@media (max-width: 1024px) {
  .fm-hero h1 { font-size: 2.4rem; }
  .fm-hero-watermark { width: 70%; opacity: 0.12; }
  .fm-feature-row, .fm-feature-row.reverse { grid-template-columns: 1fr; direction: ltr; }
  .fm-milestone-content { grid-template-columns: 1fr; }
  /* Nov 28 2026: three cards, so the row of three holds down to 769px (was repeat(2, 1fr) for six). */
  .fm-why-grid { grid-template-columns: repeat(3, 1fr); gap: 16px; }
  .fm-schol { grid-template-columns: 320px 1fr; }
  .fm-schol-list { grid-template-columns: 1fr; }
  .fm-gs-steps { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 768px) {
  .fm-section { padding: 40px 0; }
  .fm-hero { padding: 120px 0 48px; min-height: auto; }
  .fm-hero .fm-container { padding: 0 28px; }
  .fm-hero-content { max-width: 100%; text-align: center; }
  .fm-hero h1 { font-size: 1.75rem; }
  /* Mobile: 2 lines only — break only at the comma */
  .fm-h1-br-dt { display: none !important; }
  .fm-h1-br-mob { display: inline !important; }
  .fm-hero p { font-size: 1rem; margin-bottom: 28px; max-width: 100%; }
  .fm-hero-watermark { display: none; }
  .fm-hero-buttons { flex-direction: column; gap: 12px; }
  .fm-hero-buttons .fm-btn { width: 100%; justify-content: center; padding: 14px 32px; font-size: 14px; }
  .fm-hero-stats { gap: 20px; flex-wrap: wrap; margin-top: 28px; padding-top: 24px; justify-content: center; }
  .fm-hero-stat-num { font-size: 1.6rem; }
  .fm-section-heading { font-size: 1.6rem; }
  .fm-section-sub { font-size: 0.92rem; }
  .fm-gs-header { margin-bottom: 32px; }
  .fm-gs-header h2 { font-size: 1.8rem; }
  .fm-gs-steps { grid-template-columns: 1fr 1fr; gap: 12px; }
  .fm-gs-step-img { height: 120px; }
  .fm-gs-step-body { padding: 14px; }
  .fm-gs-step-body h3 { font-size: 0.9rem; }
  .fm-gs-step-body p { font-size: 0.8rem; }
  .fm-gs-bubbles { display: none; }
  /* Nov 28 2026: three cards, so one column of the compact rows used at phone width, not two plus an orphan (was 1fr 1fr). */
  .fm-why-grid { grid-template-columns: 1fr; gap: 12px; margin-top: 32px; max-width: 480px; margin-left: auto; margin-right: auto; }
  .fm-why-card { display: grid; grid-template-columns: 122px 1fr; }
  .fm-why-card-img { aspect-ratio: auto; height: 100%; min-height: 124px; }
  .fm-why-card-body { padding: 14px 16px 16px; }
  .fm-why-more { margin-top: 22px; }
  #fm-root .fm-why-card-body h3 { font-size: 16px; margin-bottom: 4px; }
  .fm-why-card-body p { font-size: 13px; }
  .fm-feature-row { gap: 24px; margin-bottom: 32px; }
  .fm-feature-text h3 { font-size: 1.2rem; }
  .fm-mi2-grid { grid-template-columns: 1fr; gap: 32px; }
  .fm-mi2-copy { text-align: center; }
  .fm-mi2-lede { margin-left: auto; margin-right: auto; }
  .fm-mi2-list { max-width: 420px; margin: 0 auto 24px; text-align: left; }
  .fm-community-gallery .fm-container { margin-bottom: 24px; }
  .fm-cta-section h2 { font-size: 1.6rem; }
  .fm-cta-section p { font-size: 0.92rem; }
  .fm-cta-badges img { height: 42px; }
  .fm-milestones .fm-section-label { display: flex !important; width: fit-content; margin-left: auto !important; margin-right: auto !important; }
  .fm-milestones .fm-section-heading,
  .fm-milestones .fm-section-sub { text-align: center !important; }
  .p3-footer-grid { display: grid !important; grid-template-columns: 1fr 1fr !important; gap: 24px 16px !important; }
  .p3-footer-brand { grid-column: 1 / -1; }
  .p3-footer-bottom { flex-wrap: wrap; justify-content: center; text-align: center; }
}
@media (max-width: 480px) {
  .fm-hero h1 { font-size: 1.75rem; }
  .fm-hero-stats { gap: 16px; justify-content: center; }
  .fm-hero-stat-num { font-size: 1.4rem; }
  .fm-section-heading { font-size: 1.4rem; }
  .fm-gs-steps { grid-template-columns: 1fr; max-width: 340px; margin: 0 auto; }
  .fm-schol { grid-template-columns: 1fr; }
  .fm-schol-visual { aspect-ratio: 16/9; }
  .fm-schol-body { padding: 22px 20px 24px; }
  .fm-schol-list { grid-template-columns: 1fr; gap: 7px; }
  /* One column at phone width, so the card becomes the homepage's compact row
     (122px thumbnail beside the text) rather than six tall stacked posters. */
  .fm-why-grid { grid-template-columns: 1fr; gap: 12px; max-width: 480px; margin-left: auto; margin-right: auto; }
  .fm-why-card { display: grid; grid-template-columns: 122px 1fr; }
  .fm-why-card-img { aspect-ratio: auto; height: 100%; min-height: 124px; }
  .fm-why-card-body { padding: 14px 16px 13px; }
}
/* Chrome family (Sep 2026 parity pass). Family only: the nav, overlay and footer are body-level siblings that inherit Webflow's body line-height (30.006px), the value every nav measurement depends on, so line-height is never set here. Element selectors as well as the containers, because Webflow's compiled stylesheet sets Inter directly on .p3-nav-cta, .p3-footer-col-title, .p3-footer-tagline and .pp-mob-overlay-link, and a direct rule beats inheritance. */
.p3-nav, .pp-mob-overlay, .p3-footer, .p3-nav .p3-nav-links a, .p3-nav .p3-nav-link, .p3-nav .p3-nav-cta, .pp-mob-overlay a, .pp-mob-overlay .pp-mob-overlay-link, .pp-mob-overlay .pp-mob-overlay-cta, .p3-footer h4, .p3-footer p, .p3-footer a, .p3-footer .p3-footer-col-title, .p3-footer .p3-footer-tagline, .p3-footer .p3-footer-location, .p3-footer .p3-footer-link { font-family: 'Plus Jakarta Sans', sans-serif; }

/* ═══ Public-site nav v2 (Sep 2026). Shared by the nine public pages; source of truth is Website Folder/site-chrome/apply-nav.py, re-run it rather than editing this block by hand. Selectors carry three classes on purpose: pages own rules like .pp-mob-overlay a:last-child (0,2,1) and .dl-page a (0,1,1) that would otherwise win. ═══ */
.p3-nav { position: fixed; top: 0; left: 0; right: 0; z-index: 1000; display: flex; align-items: center; justify-content: space-between; gap: 0; height: auto; padding: 16px 40px; background: transparent; transition: background 0.3s, box-shadow 0.3s, backdrop-filter 0.3s; }
.p3-nav.scrolled { background: rgba(26, 26, 26, 0.95) !important; -webkit-backdrop-filter: blur(20px); backdrop-filter: blur(20px) !important; box-shadow: 0 2px 20px rgba(0,0,0,0.15); }
/* height on the anchor: the compiled Webflow stylesheet sets .p3-nav-logo { height: 30px } below 768px at (0,1,0). The 36px logo then overflows a 30px box and flex-centering lands it 3px low, which was the phone-width difference against the Enterprise bar. This selector is (0,2,0) and wins. */
.p3-nav .p3-nav-logo { display: block; height: 36px; flex: none; margin: 0; padding: 0; text-decoration: none; z-index: 10; }
.p3-nav .p3-nav-logo-img, .p3-nav .p3-nav-logo img { height: 36px; max-height: 36px; width: auto; display: block; }
.p3-nav .p3-nav-links { display: flex; align-items: center; gap: 32px; margin-left: auto; }
.p3-nav .p3-nav-links a, .p3-nav .p3-nav-links .p3-nav-link { margin: 0; padding: 0; background: none; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 14px; font-weight: 500; color: rgba(255,255,255,0.85); text-decoration: none; white-space: nowrap; opacity: 1; transition: color 0.2s; }
.p3-nav .p3-nav-links a:hover, .p3-nav .p3-nav-links a[aria-current='page'] { color: #fff; }
.p3-nav .p3-nav-links .pp-home-desktop-hide { display: none !important; } /* the legacy homepage script (p3hpshared) still injects a Home link; keep it hidden until that script is unregistered */
.p3-nav .p3-nav-actions { display: flex; align-items: center; gap: 10px; margin-left: 32px; flex: none; }
.p3-nav .p3-nav-actions .p3-nav-btn, .pp-mob-overlay .p3-menu .p3-menu-actions .p3-nav-btn { display: inline-flex; align-items: center; justify-content: center; height: 36px; margin: 0; padding: 0 18px; border-radius: 999px; border: 1px solid transparent; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 13.5px; font-weight: 600; line-height: 1; letter-spacing: 0.01em; text-decoration: none; white-space: nowrap; opacity: 1; cursor: pointer; transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease; }
.p3-nav .p3-nav-actions .p3-nav-btn:focus-visible, .pp-mob-overlay .p3-menu .p3-nav-btn:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }
.p3-nav .p3-nav-actions .p3-nav-btn-enterprise, .pp-mob-overlay .p3-menu .p3-menu-actions .p3-nav-btn-enterprise { background: #FAF8F6; border-color: #FAF8F6; color: #4A1020; }
.p3-nav .p3-nav-actions .p3-nav-btn-enterprise:hover, .pp-mob-overlay .p3-menu .p3-menu-actions .p3-nav-btn-enterprise:hover { background: #fff; border-color: #fff; color: #2E0614; transform: translateY(-1px); box-shadow: 0 8px 20px -6px rgba(0,0,0,0.5); }
.p3-nav .p3-nav-actions .p3-nav-btn-login, .pp-mob-overlay .p3-menu .p3-menu-actions .p3-nav-btn-login { background: #D93A3A; border-color: #D93A3A; color: #fff; }
.p3-nav .p3-nav-actions .p3-nav-btn-login:hover, .pp-mob-overlay .p3-menu .p3-menu-actions .p3-nav-btn-login:hover { background: #C33232; border-color: #C33232; color: #fff; transform: translateY(-1px); box-shadow: 0 8px 20px -6px rgba(217,58,58,0.7); }
.p3-nav .p3-nav-actions .p3-nav-btn:active, .pp-mob-overlay .p3-menu .p3-menu-actions .p3-nav-btn:active { transform: translateY(0); box-shadow: none; }
.p3-nav .pp-mob-menu { display: none; flex-direction: column; align-items: center; justify-content: center; gap: 4px; width: 44px; height: 44px; margin: -4px -12px -4px 0; padding: 0; background: none; border: 0; color: #fff; cursor: pointer; z-index: 1001; }
.p3-nav .pp-mob-menu span { display: block; width: 18px; height: 2px; margin: 0; border-radius: 2px; background: currentColor; transition: transform 0.25s ease, opacity 0.2s ease; }
.p3-nav .pp-mob-menu.open span:nth-child(1) { transform: translateY(6px) rotate(45deg); }
.p3-nav .pp-mob-menu.open span:nth-child(2) { opacity: 0; }
.p3-nav .pp-mob-menu.open span:nth-child(3) { transform: translateY(-6px) rotate(-45deg); }
/* !important on the drawer layout: the still-registered legacy homepage script (p3hpshared) injects its own .pp-mob-overlay rules AFTER this file, centered and at z-index 99, which is how the drawer came out centered and under the bar there. */
.pp-mob-overlay { position: fixed !important; inset: 0 !important; z-index: 1002 !important; display: none; flex-direction: row !important; justify-content: flex-end !important; align-items: stretch !important; gap: 0 !important; padding: 0 !important; background: rgba(12, 4, 8, 0.62) !important; opacity: 1 !important; transform: none !important; transition: none !important; }
.pp-mob-overlay.open { display: flex !important; }
.pp-mob-overlay .p3-menu-scrim, .pp-mob-overlay a.p3-menu-scrim:last-child { position: absolute; inset: 0; display: block; margin: 0; padding: 0; background: none; }
.pp-mob-overlay .p3-menu { position: relative; width: min(88vw, 340px); height: 100%; display: flex; flex-direction: column; gap: 22px; padding: 20px 20px 28px; overflow-y: auto; color: #fff; background: linear-gradient(178deg, #3a0c18 0%, #4a1020 42%, #220810 100%); box-shadow: -12px 0 40px rgba(0,0,0,0.35); animation: p3-menu-in 0.3s cubic-bezier(0.2, 0.8, 0.2, 1) both; }
@keyframes p3-menu-in { from { transform: translateX(24px); opacity: 0; } to { transform: none; opacity: 1; } }
.pp-mob-overlay .p3-menu .p3-menu-top { display: flex; align-items: center; justify-content: space-between; gap: 16px; }
.pp-mob-overlay .p3-menu .p3-menu-logo { height: 36px; width: auto; display: block; }
.pp-mob-overlay .p3-menu .p3-menu-top .p3-menu-close { display: inline-flex; align-items: center; min-height: 40px; margin: 0; padding: 0 16px; border: 1px solid rgba(255,255,255,0.24); border-radius: 999px; background: none; color: #fff; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 13px; font-weight: 600; text-decoration: none; opacity: 1; }
.pp-mob-overlay .p3-menu .p3-menu-nav { display: flex; flex-direction: column; }
.pp-mob-overlay .p3-menu .p3-menu-nav a { display: flex; align-items: center; min-height: 52px; margin: 0; padding: 0; border: 0; border-bottom: 1px solid rgba(255,255,255,0.12); border-radius: 0; background: none; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 17px; font-weight: 500; color: rgba(255,255,255,0.9); text-decoration: none; opacity: 1; }
.pp-mob-overlay .p3-menu .p3-menu-nav a:hover, .pp-mob-overlay .p3-menu .p3-menu-nav a[aria-current='page'] { color: #fff; }
.pp-mob-overlay .p3-menu .p3-menu-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.pp-mob-overlay .p3-menu .p3-menu-actions .p3-nav-btn { height: 44px; font-size: 14px; }
.pp-mob-overlay .p3-menu .p3-menu-download { margin: auto 0 0; display: grid; grid-template-columns: 56px 1fr; column-gap: 14px; align-items: center; padding: 16px 18px; border: 1px solid rgba(255,255,255,0.16); border-radius: 14px; background: rgba(255,255,255,0.07); color: #fff; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 14px; font-weight: 500; line-height: 1.4; text-decoration: none; opacity: 1; }
/* the app icon, App Store style, so people know what to look for in the store (Pulse Launch, Oct 2026). A grid rather than a float: the title can wrap, and the text column has to stay beside the icon when it does. */
.pp-mob-overlay .p3-menu .p3-menu-download-icon { grid-row: 1 / span 3; display: block; width: 56px; height: 56px; max-width: none; margin: 0; border-radius: 13px; box-shadow: 0 6px 16px -4px rgba(0,0,0,0.5); }
.pp-mob-overlay .p3-menu .p3-menu-download-eyebrow, .pp-mob-overlay .p3-menu .p3-menu-download-title, .pp-mob-overlay .p3-menu .p3-menu-download-cta { grid-column: 2; min-width: 0; }
.pp-mob-overlay .p3-menu .p3-menu-download-eyebrow { display: block; margin-bottom: 6px; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 11px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: rgba(255,255,255,0.6); }
.pp-mob-overlay .p3-menu .p3-menu-download-title { display: block; margin-bottom: 4px; font-family: 'Bricolage Grotesque', sans-serif; font-size: 18px; font-weight: 600; letter-spacing: -0.005em; color: #fff; }
.pp-mob-overlay .p3-menu .p3-menu-download-cta { display: inline-block; justify-self: start; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 13px; font-weight: 600; color: #ff8a8a; }
@media (max-width: 991px) {
  .p3-nav .pp-mob-menu { display: flex; }
  .p3-nav .p3-nav-links, .p3-nav .p3-nav-actions { display: none !important; }
  .p3-nav { padding: 16px !important; height: 64px !important; }
  .p3-nav .p3-nav-logo-img, .p3-nav .p3-nav-logo img { max-height: 36px !important; height: 36px !important; }
}
`;
  document.head.appendChild(style);

  // ═══ 1b. LOAD GOOGLE FONTS (Plus Jakarta Sans + Bricolage Grotesque) ═══
  var fontPreconnect = document.createElement('link');
  fontPreconnect.rel = 'preconnect';
  fontPreconnect.href = 'https://fonts.googleapis.com';
  document.head.appendChild(fontPreconnect);

  var fontLink = document.createElement('link');
  fontLink.rel = 'stylesheet';
  fontLink.href = 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Plus+Jakarta+Sans:wght@400..800&display=swap';
  document.head.appendChild(fontLink);

  // ═══ 2. ADD fm-active CLASS TO BODY ═══
  document.body.classList.add('fm-active');

  // ═══ 3. BUILD NAV ═══
  var nav = document.createElement('div');
  nav.id = 'p3nav';
  nav.className = 'p3-nav';
  nav.innerHTML = `<a href="https://www.pulseofp3.org/" class="p3-nav-logo" aria-label="Pulse of Perseverance Project"><img src="https://cdn.prod.website-files.com/69b02f65f0068e9fb16f09f7/69b02f65f0068e9fb16f0df1_P3%20Logo.svg" alt="P3 - Pulse of Perseverance" class="p3-nav-logo-img"></a>
  <div class="p3-nav-links">
    <a href="https://www.pulseofp3.org/for-students" class="p3-nav-link" aria-current="page">For Students</a>
    <a href="https://www.pulseofp3.org/for-mentors" class="p3-nav-link">For Mentors</a>
    <a href="https://www.pulseofp3.org/platform" class="p3-nav-link">Platform</a>
    <a href="https://www.pulseofp3.org/about/about" class="p3-nav-link">About</a>
  </div>
  <div class="p3-nav-actions">
    <a href="https://enterprise.pulseofp3.org/overview" class="p3-nav-btn p3-nav-btn-enterprise">Enterprise</a>
    <a href="https://platform.pulseofp3.org/" class="p3-nav-btn p3-nav-btn-login">Login</a>
  </div>
  <button type="button" class="pp-mob-menu" id="hamburger" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button>`;
  document.body.insertBefore(nav, document.body.firstChild);

  // ═══ MOBILE OVERLAY ═══
  var overlay = document.createElement('div');
  overlay.id = 'pp-mob-overlay';
  overlay.className = 'pp-mob-overlay';
  overlay.innerHTML = `<a class="p3-menu-scrim" href="javascript:void(0)" aria-hidden="true" tabindex="-1"></a>
  <div class="p3-menu" role="dialog" aria-modal="true" aria-label="Menu">
    <div class="p3-menu-top">
      <img src="https://cdn.prod.website-files.com/69b02f65f0068e9fb16f09f7/69b02f65f0068e9fb16f0df1_P3%20Logo.svg" alt="P3" class="p3-menu-logo">
      <a class="p3-menu-close" href="javascript:void(0)" role="button">Close</a>
    </div>
    <nav class="p3-menu-nav" aria-label="Site">
      <a href="https://www.pulseofp3.org/for-students" aria-current="page">For Students</a>
      <a href="https://www.pulseofp3.org/for-mentors">For Mentors</a>
      <a href="https://www.pulseofp3.org/platform">Platform</a>
      <a href="https://www.pulseofp3.org/about/about">About</a>
    </nav>
    <div class="p3-menu-actions">
      <a href="https://enterprise.pulseofp3.org/overview" class="p3-nav-btn p3-nav-btn-enterprise">Enterprise</a>
      <a href="https://platform.pulseofp3.org/" class="p3-nav-btn p3-nav-btn-login">Login</a>
    </div>
    <a class="p3-menu-download" href="https://www.pulseofp3.org/download">
      <img src="data:image/jpeg;base64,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" alt="" class="p3-menu-download-icon">
      <span class="p3-menu-download-eyebrow">Free on iOS and Android</span>
      <span class="p3-menu-download-title">Pulse Launch</span>
      <span class="p3-menu-download-cta">Download the app</span>
    </a>
  </div>`;
  document.body.insertBefore(overlay, nav.nextSibling);

  // ═══ 4. BUILD fm-root CONTAINER ═══
  var root = document.createElement('div');
  root.id = 'fm-root';

  // ═══ HERO ═══
  var hero = document.createElement('section');
  hero.className = 'fm-hero';
  hero.innerHTML = `<img src="https://tparis7.github.io/Mentor-Page-Redesign/Copy%20of%20Versus_P3_20260910-IMG9479_MollJeanNye.jpg" alt="" class="fm-hero-watermark"><div class="fm-container"><div class="fm-hero-content"><h1>Your <em>career</em><br class="fm-h1-br-dt"> <em>accelerator</em>,<br class="fm-h1-br-mob"> powered<br class="fm-h1-br-dt"> by community.</h1><p>We are invested in your success. Get direct access to real professionals, opportunities, and career paths, 100% free on the P3 app.</p><div class="fm-hero-buttons"><a href="https://pulseofp3.org/download" class="fm-btn fm-btn-white fm-btn-arrow">Get the App</a><a href="https://platform.pulseofp3.org/demos/" target="_blank" rel="noopener" class="fm-btn fm-btn-white-outline">Try the Demo</a></div><div class="fm-hero-stats"><div><div class="fm-hero-stat-num">1,200+</div><div class="fm-hero-stat-label">Registered Users</div></div><div><div class="fm-hero-stat-num">$100K+</div><div class="fm-hero-stat-label">Scholarships Awarded</div></div><div><div class="fm-hero-stat-num">4.6&#9733;</div><div class="fm-hero-stat-label">App Store Rating</div></div></div></div></div>`;
  root.appendChild(hero);

  // ═══ LOGO BAR ═══
  var logoBar = document.createElement('div');
  logoBar.className = 'fm-logo-bar';
  logoBar.innerHTML = `<div class="fm-logo-label">Trusted by students at leading institutions</div><div class="fm-logo-track"><img src="https://tparis7.github.io/Mentor-Page-Redesign/logos/csu.png" alt="CSU" class="fm-logo-sm"><img src="https://tparis7.github.io/Mentor-Page-Redesign/logos/xavier.png" alt="XAVIER" class="fm-logo-sm"><img src="https://tparis7.github.io/Mentor-Page-Redesign/logos/langston.png" alt="LANGSTON"><img src="https://tparis7.github.io/Mentor-Page-Redesign/logos/nyu.png" alt="NYU" class="fm-logo-sm"><img src="https://tparis7.github.io/Mentor-Page-Redesign/logos/google.png" alt="GOOGLE" class="fm-logo-sm"><img src="https://tparis7.github.io/Mentor-Page-Redesign/logos/lsu.png" alt="LSU" class="fm-logo-sm"><img src="https://tparis7.github.io/Mentor-Page-Redesign/logos/mbk.png" alt="MBK"><img src="https://tparis7.github.io/Mentor-Page-Redesign/logos/project-hood.png" alt="PROJECT-HOOD"><img src="https://tparis7.github.io/Mentor-Page-Redesign/logos/cps.png" alt="CPS"><img src="https://tparis7.github.io/Mentor-Page-Redesign/logos/100bm.png" alt="100BM"><img src="https://tparis7.github.io/Mentor-Page-Redesign/logos/gilead.png" alt="GILEAD"><img src="https://tparis7.github.io/Mentor-Page-Redesign/logos/lurie.png" alt="LURIE"><img src="https://tparis7.github.io/Mentor-Page-Redesign/logos/csu.png" alt="CSU" class="fm-logo-sm"><img src="https://tparis7.github.io/Mentor-Page-Redesign/logos/xavier.png" alt="XAVIER" class="fm-logo-sm"><img src="https://tparis7.github.io/Mentor-Page-Redesign/logos/langston.png" alt="LANGSTON"><img src="https://tparis7.github.io/Mentor-Page-Redesign/logos/nyu.png" alt="NYU" class="fm-logo-sm"><img src="https://tparis7.github.io/Mentor-Page-Redesign/logos/google.png" alt="GOOGLE" class="fm-logo-sm"><img src="https://tparis7.github.io/Mentor-Page-Redesign/logos/lsu.png" alt="LSU" class="fm-logo-sm"><img src="https://tparis7.github.io/Mentor-Page-Redesign/logos/mbk.png" alt="MBK"><img src="https://tparis7.github.io/Mentor-Page-Redesign/logos/project-hood.png" alt="PROJECT-HOOD"><img src="https://tparis7.github.io/Mentor-Page-Redesign/logos/cps.png" alt="CPS"><img src="https://tparis7.github.io/Mentor-Page-Redesign/logos/100bm.png" alt="100BM"><img src="https://tparis7.github.io/Mentor-Page-Redesign/logos/gilead.png" alt="GILEAD"><img src="https://tparis7.github.io/Mentor-Page-Redesign/logos/lurie.png" alt="LURIE"></div>`;
  root.appendChild(logoBar);

  // ═══ WHY JOIN P3 ═══
  var whySection = document.createElement('section');
  whySection.className = 'fm-why-mentor fm-section';
  /* Hidden Nov 28 2026 (Thomas): the AI Smart Matching, Milestone Pathways and Video Library cards carry hidden +
     display:none, hidden rather than deleted so they return in one edit (drop the attribute on each card, and the
     one-row-of-three grid rules marked Nov 28 2026 in the CSS). The "See everything on the platform" link is new. */
  whySection.innerHTML = `<div class="fm-container"><div class="fm-section-label">Why Join P3</div><h2 class="fm-section-heading">Everything you need to <em>launch your career</em></h2><p class="fm-section-sub">P3 isn't just an app. It's your personal career accelerator. Free forever for students.</p><div class="fm-why-grid"><div class="fm-why-card" hidden style="display:none"><div class="fm-why-card-img"><img src="https://tparis7.github.io/Mentor-Page-Redesign/new-mentor.jpeg" alt="A P3 mentor and student"></div><div class="fm-why-card-body"><h3>AI Smart Matching</h3><p>Matched to mentors by your goals, interests, and stage. You choose who guides you.</p></div></div><div class="fm-why-card"><div class="fm-why-card-img"><img src="https://tparis7.github.io/Mentor-Page-Redesign/hospital.jpeg" alt="A mentor recording a video answer"></div><div class="fm-why-card-body"><h3>Video Guidance</h3><p>Ask in text, get a personal 90-second video back from someone who has done it.</p></div></div><div class="fm-why-card"><div class="fm-why-card-img"><img src="https://tparis7.github.io/Mentor-Page-Redesign/224A1273_Original.jpg" alt="P3 scholarship winners"></div><div class="fm-why-card-body"><h3>Monthly Scholarships</h3><p>Nearly $100,000 awarded since 2018. Be an active mentee and apply each month.</p></div></div><div class="fm-why-card"><div class="fm-why-card-img"><img src="https://tparis7.github.io/Mentor-Page-Redesign/1760104448089.jpeg" alt="Students at a P3 career event"></div><div class="fm-why-card-body"><h3>Career Opportunities</h3><p>Curated internships, jobs, and resources across STEM, finance, law, business, and more.</p></div></div><div class="fm-why-card" hidden style="display:none"><div class="fm-why-card-img"><img src="https://tparis7.github.io/Student-Page-Redesign/milestones-artwork.webp" alt="The Milestones climb in the P3 app" class="ascent"></div><div class="fm-why-card-body"><h3>Milestone Pathways</h3><p>Check off real milestones, from campus visits to your first job. Stay focused, stay visible.</p></div></div><div class="fm-why-card" hidden style="display:none"><div class="fm-why-card-img"><img src="https://tparis7.github.io/Student-Page-Redesign/Copy%20of%20IMG_1719.jpg" alt="A student watching a mentor video"></div><div class="fm-why-card-body"><h3>Video Library</h3><p>A curated feed of career advice from mentors in healthcare, tech, business, and more.</p></div></div></div><p class="fm-why-more"><a href="https://www.pulseofp3.org/platform">See everything on the platform &rarr;</a></p></div>`;
  root.appendChild(whySection);

  // ═══ GET STARTED ═══
  var getStarted = document.createElement('section');
  getStarted.className = 'fm-get-started';
  getStarted.id = 'fm-get-started';
  getStarted.innerHTML = `<div class="fm-gs-bubbles"><img class="fm-gs-bubble" src="https://tparis7.github.io/Mentor-Page-Redesign/mentors/01J9NVS90T9N1P16JT92N94QZB.jpg" alt=""><img class="fm-gs-bubble" src="https://tparis7.github.io/Mentor-Page-Redesign/mentors/01HXX2QF7XB3SCFQCZCB1CEY5N.jpg" alt=""><img class="fm-gs-bubble" src="https://tparis7.github.io/Mentor-Page-Redesign/mentors/01J6W5Z2CZC32ENFW8NXKCBA0W.jpg" alt=""><img class="fm-gs-bubble" src="https://tparis7.github.io/Mentor-Page-Redesign/mentors/01JZERCH0G6S1KP2DCKZ1NAZ60.jpg" alt=""><img class="fm-gs-bubble" src="https://tparis7.github.io/Mentor-Page-Redesign/mentors/01JWX0RD5K7G6K49JMKXPN03Y2.jpg" alt=""><img class="fm-gs-bubble" src="https://tparis7.github.io/Mentor-Page-Redesign/mentors/01JPNCNQSNC6B5J3CMQX5N8PGA.jpg" alt=""><img class="fm-gs-bubble" src="https://tparis7.github.io/Mentor-Page-Redesign/mentors/01HXADB1E3N9CF3XV7FXXDY25K.jpg" alt=""><img class="fm-gs-bubble" src="https://tparis7.github.io/Mentor-Page-Redesign/mentors/01JNB2J7ZGB8NZC7ZVQJYB0PHP.jpg" alt=""><img class="fm-gs-bubble" src="https://tparis7.github.io/Mentor-Page-Redesign/mentors/01K2GDQC2RV2AZB52PFFNA2SAW.jpg" alt=""><img class="fm-gs-bubble" src="https://tparis7.github.io/Mentor-Page-Redesign/mentors/01HXJ7KP3DKKM0EEQWGPJNBNJ2.jpg" alt=""><img class="fm-gs-bubble" src="https://tparis7.github.io/Mentor-Page-Redesign/mentors/01JWKTEQZ6J1V88Y0ZWKWCWW9G.jpg" alt=""><img class="fm-gs-bubble" src="https://tparis7.github.io/Mentor-Page-Redesign/mentors/01JWM1DDK12KNBSXJPSER52BCH.jpg" alt=""></div><div class="fm-container"><div class="fm-gs-header"><h2>Get started in <em>4 simple steps</em></h2><p>P3 guides you from download to your first mentor connection.</p></div><div class="fm-gs-steps"><div class="fm-gs-step"><div class="fm-gs-step-img"><div class="fm-gs-step-abstract bg-1"><span class="fm-gs-num" style="--gs:#D93A3A">1</span><svg class="gsa gsa-v1" viewBox="0 0 200 120" aria-hidden="true"><defs><clipPath id="gsa-k"><rect x="-12" y="-12" width="24" height="24" rx="5.4"/></clipPath></defs><rect x="40" y="12" width="120" height="124" rx="17" fill="#2e0614"/><rect x="43" y="15" width="114" height="124" rx="14" fill="#faf7f4"/><rect x="90" y="20" width="20" height="5.6" rx="2.8" fill="#2e0614"/><g class="gsa-h"><rect x="55" y="36" width="24" height="24" rx="5.4" fill="#e2e4f6"/><rect x="88" y="36" width="24" height="24" rx="5.4" fill="#efe6df"/><rect x="121" y="36" width="24" height="24" rx="5.4" fill="#dcefe0"/><rect x="55" y="72" width="24" height="24" rx="5.4" fill="#fbe6c8"/><rect x="121" y="72" width="24" height="24" rx="5.4" fill="#efe6df"/><rect x="55" y="108" width="24" height="24" rx="5.4" fill="#efe6df"/><rect x="88" y="108" width="24" height="24" rx="5.4" fill="#f3d9d9"/><rect x="121" y="108" width="24" height="24" rx="5.4" fill="#e2e4f6"/><path d="M60 65h14M93 65h14M126 65h14M60 101h14M93 101h14M126 101h14" stroke="#e0d7d1" stroke-width="2.6" stroke-linecap="round"/></g><g class="gsa-l gsa-i"><text x="93" y="44.5" font-size="8" font-weight="700" fill="#1a1a1a">Pulse Launch</text><rect x="93" y="48.5" width="34" height="3.2" rx="1.6" fill="#ddd3cd"/><rect x="54" y="80" width="30" height="50" rx="5" fill="#fff"/><rect x="88" y="80" width="30" height="50" rx="5" fill="#fff"/><rect x="122" y="80" width="30" height="50" rx="5" fill="#fff"/></g><g transform="translate(109 62.5)"><g class="gsa-b gsa-i"><rect x="-16" y="-6.5" width="32" height="13" rx="6.5" fill="#D93A3A"/><text y="2.7" text-anchor="middle" font-size="7.4" font-weight="700" fill="#fff">Get</text></g><g class="gsa-r gsa-i"><circle r="6" fill="none" stroke="#f0d2d2" stroke-width="2"/><circle class="gsa-ring" r="6" fill="none" stroke="#D93A3A" stroke-width="2" stroke-dasharray="37.7" style="--gsa-c:37.7" transform="rotate(-90)"/><rect x="-1.7" y="-1.7" width="3.4" height="3.4" rx=".7" fill="#D93A3A"/></g><circle class="gsa-tap" r="13" fill="none" stroke="#D93A3A" stroke-width="1.6"/></g><g transform="translate(100 84)"><g class="gsa-ic"><image href="data:image/jpeg;base64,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" x="-12" y="-12" width="24" height="24" clip-path="url(#gsa-k)"/></g><circle class="gsa-tap gsa-t2" r="17" fill="none" stroke="#D93A3A" stroke-width="1.4"/></g></svg></div></div><div class="fm-gs-step-body"><h3>Download &amp; Register</h3><p>Get the Pulse Launch app on iOS or Android. Sign up with Google or email in just 2 minutes.</p></div></div><div class="fm-gs-step"><div class="fm-gs-step-img"><div class="fm-gs-step-abstract bg-2"><span class="fm-gs-num" style="--gs:#6366f1">2</span><svg class="gsa gsa-v2" viewBox="0 0 200 120" aria-hidden="true"><rect x="40" y="12" width="120" height="124" rx="17" fill="#2e0614"/><rect x="43" y="15" width="114" height="124" rx="14" fill="#faf7f4"/><rect x="90" y="20" width="20" height="5.6" rx="2.8" fill="#2e0614"/><circle cx="100" cy="47" r="12" fill="#fff" stroke="#c9caf1" stroke-width="1.2" stroke-dasharray="2.6 2.4"/><path d="M100 43.2v7.6M96.2 47h7.6" stroke="#6366f1" stroke-width="1.5" stroke-linecap="round"/><rect x="82" y="64.4" width="36" height="4.4" rx="2.2" fill="#e9e2dc"/><g fill="#fff" stroke="#e6dfd9"><rect x="50" y="77" width="30" height="11" rx="5.5"/><rect x="84" y="77" width="32" height="11" rx="5.5"/><rect x="120" y="77" width="30" height="11" rx="5.5"/><rect x="55" y="93" width="42" height="11" rx="5.5"/><rect x="101" y="93" width="44" height="11" rx="5.5"/><rect x="50" y="109" width="34" height="11" rx="5.5"/><rect x="88" y="109" width="28" height="11" rx="5.5"/><rect x="120" y="109" width="30" height="11" rx="5.5"/></g><path d="M58 82.5h14M92 82.5h16M128 82.5h14M63 98.5h26M109 98.5h28M58 114.5h18M96 114.5h12M128 114.5h14" stroke="#e3dbd5" stroke-width="2.6" stroke-linecap="round"/><g transform="translate(100 47)"><g class="gsa-p1"><circle r="12.6" fill="#b3b5f8"/><circle cy="-2.8" r="4.3" fill="#fff"/><path d="M-8.3 9.5A8.4 7.4 0 0 1 8.3 9.5A12.6 12.6 0 0 1-8.3 9.5Z" fill="#fff"/></g><circle class="gsa-tap" r="16" fill="none" stroke="#6366f1" stroke-width="1.6"/><circle class="gsa-tap gsa-t2" r="19" fill="none" stroke="#6366f1" stroke-width="1.4"/></g><g transform="translate(82 64.4)"><rect class="gsa-nm" width="36" height="4.4" rx="2.2" fill="#3a2a2f"/></g><g transform="translate(65 82.5)"><g class="gsa-p3"><rect x="-15" y="-5.5" width="30" height="11" rx="5.5" fill="#6366f1"/><path d="M-7 0h14" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></g></g><g transform="translate(135 82.5)"><g class="gsa-p4"><rect x="-15" y="-5.5" width="30" height="11" rx="5.5" fill="#6366f1"/><path d="M-7 0h14" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></g></g><g transform="translate(76 98.5)"><g class="gsa-p5"><rect x="-21" y="-5.5" width="42" height="11" rx="5.5" fill="#6366f1"/><path d="M-13 0h26" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></g></g><g transform="translate(109.5 56.5)"><g class="gsa-p6"><circle r="5.4" fill="#6366f1" stroke="#faf7f4" stroke-width="1.6"/><path d="M-2.4.1l1.7 1.7 3.1-3.4" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></g></g></svg></div></div><div class="fm-gs-step-body"><h3>Build Your Profile</h3><p>Tell us your goals, education level, and the guidance you need. More detail, better matches.</p></div></div><div class="fm-gs-step"><div class="fm-gs-step-img"><div class="fm-gs-step-abstract bg-3"><span class="fm-gs-num" style="--gs:#22c55e">3</span><svg class="gsa gsa-v3 gsa-v3y" viewBox="0 0 200 120" aria-hidden="true"><defs><clipPath id="gsa-ym"><rect x="43" y="15" width="114" height="124" rx="14"/></clipPath></defs><rect x="40" y="12" width="120" height="124" rx="17" fill="#2e0614"/><rect x="43" y="15" width="114" height="124" rx="14" fill="#faf7f4"/><rect x="90" y="20" width="20" height="5.6" rx="2.8" fill="#2e0614"/><g clip-path="url(#gsa-ym)"><g transform="translate(84 36)"><g class="gsa-yd" style="--o:0.00s"><circle r="1.1" fill="#22c55e"/></g></g><g transform="translate(120 34)"><g class="gsa-yd" style="--o:0.07s"><circle r="1.0" fill="#D93A3A"/></g></g><g transform="translate(147 66)"><g class="gsa-yd" style="--o:0.14s"><circle r="1.1" fill="#22c55e"/></g></g><g transform="translate(82 64)"><g class="gsa-yd" style="--o:0.21s"><circle r="1.0" fill="#f59e0b"/></g></g><g transform="translate(90 112)"><g class="gsa-yd" style="--o:0.28s"><circle r="1.0" fill="#6366f1"/></g></g><g transform="translate(52 70)"><g class="gsa-yd" style="--o:0.35s"><circle r="1.0" fill="#D93A3A"/></g></g><g transform="translate(120 64)"><g class="gsa-yd" style="--o:0.42s"><circle r="1.9" fill="none" stroke="#6366f1" stroke-width=".8"/></g></g><g transform="translate(80 104)"><g class="gsa-yd" style="--o:0.49s"><circle r="1.8" fill="none" stroke="#22c55e" stroke-width=".8"/></g></g><g transform="translate(148 104)"><g class="gsa-yd" style="--o:0.56s"><circle r="1.9" fill="none" stroke="#D93A3A" stroke-width=".8"/></g></g><g class="gsa-yo" style="--o:0.0s"><line class="gsa-yl" x1="89.0" y1="66.6" x2="73.4" y2="53.3" pathLength="1" stroke="#6366f1" stroke-width=".9"/><path class="gsa-yt" d="M88.7 63.5L85.9 66.8" stroke="#6366f1" stroke-width=".9" stroke-linecap="round"/><g transform="translate(89.0 66.6)"><circle class="gsa-yp" r="1.6" fill="#6366f1" style="--x:-15.6px;--y:-13.3px"/></g><g transform="translate(66 47)"><g class="gsa-yn"><circle r="7.5" fill="#fff" stroke="#6366f1" stroke-width="1.1"/><circle cy="-1.43" r="1.85" fill="#6366f1"/><path d="M-3.28 3.56C-3.28 0.14 3.28 0.14 3.28 3.56Z" fill="#6366f1"/></g></g></g><g class="gsa-yo" style="--o:0.1s"><line class="gsa-yl" x1="100.4" y1="61.5" x2="100.8" y2="46.2" pathLength="1" stroke="#f59e0b" stroke-width=".9"/><g transform="translate(100.4 61.5)"><circle class="gsa-yp" r="1.6" fill="#f59e0b" style="--x:0.4px;--y:-15.3px"/></g><g transform="translate(101 38)"><g class="gsa-yn"><circle r="6" fill="#f59e0b"/><circle cy="-1.20" r="1.56" fill="#fff"/><path d="M-2.76 3.00C-2.76 0.12 2.76 0.12 2.76 3.00Z" fill="#fff"/></g></g></g><g class="gsa-yo" style="--o:0.2s"><line class="gsa-yl" x1="111.4" y1="67.1" x2="128.3" y2="54.0" pathLength="1" stroke="#f59e0b" stroke-width=".9"/><path class="gsa-yt" d="M114.5 67.5L111.8 64.0" stroke="#f59e0b" stroke-width=".9" stroke-linecap="round"/><g transform="translate(111.4 67.1)"><circle class="gsa-yp" r="1.6" fill="#f59e0b" style="--x:16.9px;--y:-13.1px"/></g><g transform="translate(136 48)"><g class="gsa-yn"><circle r="7.5" fill="#fff" stroke="#f59e0b" stroke-width="1.1"/><circle cy="-1.43" r="1.85" fill="#f59e0b"/><path d="M-3.28 3.56C-3.28 0.14 3.28 0.14 3.28 3.56Z" fill="#f59e0b"/></g></g></g><g class="gsa-yo" style="--o:0.3s"><line class="gsa-yl" x1="114.0" y1="79.7" x2="129.6" y2="83.8" pathLength="1" stroke="#6366f1" stroke-width=".9"/><g transform="translate(114.0 79.7)"><circle class="gsa-yp" r="1.6" fill="#6366f1" style="--x:15.6px;--y:4.1px"/></g><g transform="translate(138 86)"><g class="gsa-yn"><circle r="6.5" fill="#6366f1"/><circle cy="-1.30" r="1.69" fill="#fff"/><path d="M-2.99 3.25C-2.99 0.13 2.99 0.13 2.99 3.25Z" fill="#fff"/></g></g></g><g class="gsa-yo" style="--o:0.4s"><line class="gsa-yl" x1="105.5" y1="89.4" x2="111.1" y2="102.9" pathLength="1" stroke="#D93A3A" stroke-width=".9"/><path class="gsa-yt" d="M104.3 92.3L108.4 90.6" stroke="#D93A3A" stroke-width=".9" stroke-linecap="round"/><g transform="translate(105.5 89.4)"><circle class="gsa-yp" r="1.6" fill="#D93A3A" style="--x:5.5px;--y:13.5px"/></g><g transform="translate(114 110)"><g class="gsa-yn"><circle r="5.5" fill="#D93A3A"/><circle cy="-1.10" r="1.43" fill="#fff"/><path d="M-2.53 2.75C-2.53 0.11 2.53 0.11 2.53 2.75Z" fill="#fff"/></g></g></g><g class="gsa-yo" style="--o:0.5s"><line class="gsa-yl" x1="86.6" y1="81.6" x2="71.4" y2="88.0" pathLength="1" stroke="#22c55e" stroke-width=".9"/><g transform="translate(86.6 81.6)"><circle class="gsa-yp" r="1.6" fill="#22c55e" style="--x:-15.2px;--y:6.4px"/></g><line class="gsa-yg" x1="71.4" y1="88.0" x2="86.6" y2="81.6" pathLength="1" stroke="#22c55e" stroke-width="1.8" stroke-linecap="round"/><g transform="translate(62 92)"><g class="gsa-yu"><g class="gsa-yn"><g class="gsa-yw"><circle r="11.2" fill="none" stroke="#f59e0b" stroke-width=".9" pathLength="100" stroke-dasharray="30 70" transform="rotate(50)"/><circle r="13.4" fill="none" stroke="#f59e0b" stroke-width=".8" pathLength="100" stroke-dasharray="18 82" transform="rotate(220)" opacity=".8"/></g><circle r="8" fill="#fff" stroke="#22c55e" stroke-width="1.1"/><circle cy="-1.52" r="1.98" fill="#22c55e"/><path d="M-3.50 3.80C-3.50 0.15 3.50 0.15 3.50 3.80Z" fill="#22c55e"/><g transform="translate(5.9 -5.9)"><g class="gsa-yk"><circle r="3.8" fill="#22c55e" stroke="#fff" stroke-width="1.1"/><path d="M-1.7.1l1.2 1.2 2.2-2.4" fill="none" stroke="#fff" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"/></g></g></g></g></g></g><g transform="translate(100 76)"><circle class="gsa-yf" r="13" fill="none" stroke="#22c55e" stroke-width="1.6"/><g class="gsa-yh"><g class="gsa-yw gsa-yw2"><circle r="15" fill="none" stroke="#f59e0b" stroke-width="1" pathLength="100" stroke-dasharray="22 10 14 54" transform="rotate(-160)"/><circle r="17.5" fill="none" stroke="#6366f1" stroke-width=".8" pathLength="100" stroke-dasharray="14 36 10 40" transform="rotate(30)" opacity=".8"/></g><circle r="11" fill="#fff" stroke="#4A1020" stroke-width="1.2"/><circle cy="-2.31" r="3.00" fill="#4A1020"/><path d="M-5.31 5.78C-5.31 0.23 5.31 0.23 5.31 5.78Z" fill="#4A1020"/></g></g></g></svg></div></div><div class="fm-gs-step-body"><h3>Get Matched</h3><p>Our AI recommends mentors for you. Browse their profiles and choose who to connect with.</p></div></div><div class="fm-gs-step"><div class="fm-gs-step-img"><div class="fm-gs-step-abstract bg-4"><span class="fm-gs-num" style="--gs:#f59e0b">4</span><svg class="gsa gsa-v4 gsa-v4z" viewBox="0 0 200 120" aria-hidden="true"><rect x="40" y="12" width="120" height="124" rx="17" fill="#2e0614"/><rect x="43" y="15" width="114" height="124" rx="14" fill="#faf7f4"/><rect x="90" y="20" width="20" height="5.6" rx="2.8" fill="#2e0614"/><g transform="translate(0 36)"><g class="gsa-zr" style="--o:0s"><rect x="49" y="0" width="102" height="26" rx="6" fill="#fff" stroke="#efe7e0"/><path d="M62 13.0H140" stroke="#eadfd7" stroke-width="2" stroke-linecap="round"/><g transform="translate(62 13.0)"><rect class="gsa-zs" style="--k:0" width="22" height="2" y="-1" fill="#f59e0b"/></g><g transform="translate(84 13.0)"><rect class="gsa-zs" style="--k:1" width="22" height="2" y="-1" fill="#f59e0b"/></g><circle cx="62" cy="13.0" r="5" fill="#fff" stroke="#e3d8cf" stroke-width="1.2"/><g transform="translate(62 13.0)"><g class="gsa-zm" style="--k:0"><circle r="5.2" fill="#f59e0b"/><path d="M-1.9.1l1.3 1.3 2.5-2.7" fill="none" stroke="#fff" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></g></g><circle cx="84" cy="13.0" r="5" fill="#fff" stroke="#e3d8cf" stroke-width="1.2"/><g transform="translate(84 13.0)"><g class="gsa-zm" style="--k:1"><circle r="5.2" fill="#f59e0b"/><path d="M-1.9.1l1.3 1.3 2.5-2.7" fill="none" stroke="#fff" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></g></g><circle cx="106" cy="13.0" r="5" fill="#fff" stroke="#e3d8cf" stroke-width="1.2"/><g transform="translate(106 13.0)"><g class="gsa-zm" style="--k:2"><circle r="5.2" fill="#f59e0b"/><path d="M-1.9.1l1.3 1.3 2.5-2.7" fill="none" stroke="#fff" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></g></g><circle cx="128" cy="13.0" r="5" fill="#fff" stroke="#e3d8cf" stroke-width="1.2"/><g transform="translate(143 13.0)"><path d="M-2.5 5V-5.2" stroke="#4A1020" stroke-width="1.3" stroke-linecap="round"/><path d="M-2.5-5.2h6.6l-1.6 2.3 1.6 2.3h-6.6z" fill="#f59e0b"/></g></g></g><g transform="translate(0 68)"><g class="gsa-zr" style="--o:0.12s"><rect x="49" y="0" width="102" height="26" rx="6" fill="#fff" stroke="#efe7e0"/><g transform="translate(61 13)"><circle r="7" fill="#fdecc8"/><circle cy="-1.2" r="3.6" fill="none" stroke="#f59e0b" stroke-width="1.4"/><path d="M-2.2 1.8l-1.3 4.4 3.5-1.8 3.5 1.8-1.3-4.4" fill="#f59e0b"/></g><rect x="72" y="8" width="34" height="3.6" rx="1.8" fill="#3a2a2f"/><rect x="72" y="14.6" width="24" height="2.8" rx="1.4" fill="#ddd3cd"/><g transform="translate(131 13)"><g class="gsa-za"><rect x="-15" y="-6" width="30" height="12" rx="6" fill="#f59e0b"/><text y="2.6" text-anchor="middle" font-size="7" font-weight="700" fill="#fff">Apply</text></g><g class="gsa-zd"><rect x="-15" y="-6" width="30" height="12" rx="6" fill="#22c55e"/><path d="M-2.7.2l1.9 1.9 3.5-3.9" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></g><circle class="gsa-tap gsa-zt3" r="12" fill="none" stroke="#f59e0b" stroke-width="1.5"/></g></g></g><g transform="translate(0 100)"><g class="gsa-zr" style="--o:0.24s"><rect x="49" y="0" width="102" height="26" rx="6" fill="#fff" stroke="#efe7e0"/><g transform="translate(61 13)"><circle r="7" fill="#fdecc8"/><circle cy="-1.2" r="3.6" fill="none" stroke="#f59e0b" stroke-width="1.4"/><path d="M-2.2 1.8l-1.3 4.4 3.5-1.8 3.5 1.8-1.3-4.4" fill="#f59e0b"/></g><rect x="72" y="8" width="34" height="3.6" rx="1.8" fill="#3a2a2f"/><rect x="72" y="14.6" width="24" height="2.8" rx="1.4" fill="#ddd3cd"/><g transform="translate(131 13)"><rect x="-15" y="-6" width="30" height="12" rx="6" fill="#fff" stroke="#f59e0b"/><text y="2.6" text-anchor="middle" font-size="7" font-weight="700" fill="#f59e0b">Apply</text></g></g></g></svg></div></div><div class="fm-gs-step-body"><h3>Grow Your Career</h3><p>Ask questions, get video guidance, track milestones, and apply for scholarships.</p></div></div></div></div>`;
  root.appendChild(getStarted);

  // ═══ FEATURES ═══
  var features = document.createElement('section');
  features.className = 'fm-features';
  features.id = 'fm-features';
  /* Hidden Nov 28 2026 (Thomas): hidden rather than deleted, so it returns in one edit (remove the next two lines). */
  features.setAttribute('hidden', '');
  features.setAttribute('style', 'display:none');
  features.innerHTML = `<div class="fm-container"><div style="text-align:center; margin-bottom: 40px;"><div class="fm-section-label">Student Features</div><h2 class="fm-section-heading">Built for students. <em>Designed for your success.</em></h2><p class="fm-section-sub" style="margin:0 auto">Everything you need to connect, learn, and grow, right from your phone.</p></div><div class="fm-feature-row reverse"><div class="fm-feature-visual"><img src="https://tparis7.github.io/Mentor-Page-Redesign/Video%20collage.jpeg" alt="Video Guidance"></div><div class="fm-feature-text"><div class="fm-section-label">Video Guidance</div><h3>Get real answers from real professionals</h3><p>Submit questions to your matched mentors and receive authentic 90-second video responses.</p><ul class="fm-feature-list"><li>Text questions, video answers: async and on your schedule</li><li>100+ discussion topics with conversation starters</li><li>Responses added to the public Community feed for all students</li></ul></div></div><div class="fm-feature-row"><div class="fm-feature-visual"><img src="https://tparis7.github.io/Mentor-Page-Redesign/iPhone%20Mockup%20hand.jpg" alt="Career Resources"></div><div class="fm-feature-text"><div class="fm-section-label">Career Resources</div><h3>Opportunities curated just for you</h3><p>From internships and jobs to college readiness guides and scholarships, P3 puts career resources at your fingertips.</p><ul class="fm-feature-list"><li>Internships, jobs, and volunteer opportunities</li><li>College readiness resources and application guides</li><li>Monthly P3 scholarship, with nearly $100K awarded since 2018</li></ul></div></div></div>`;
  root.appendChild(features);

  // ═══ MILESTONES ═══
  var milestones = document.createElement('section');
  milestones.className = 'fm-milestones';
  milestones.id = 'fm-milestones';
  milestones.innerHTML = `<div class="fm-container"><div class="fm-mi2-grid"><div class="fm-mi2-copy"><div class="fm-section-label">Pathway Milestones</div><h2 class="fm-section-heading">Achieve Your <em>Milestones.</em></h2><p class="fm-mi2-lede">The Mentee Milestone Framework turns the long climb to opportunity into a clear pathway, from high school to first job.</p><ul class="fm-mi2-list"><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg><span class="fm-mi2-long"><strong>Guided pathways</strong> with checkpoints you can act on</span><span class="fm-mi2-short"><strong>Guided pathways</strong> with clear checkpoints</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg><span class="fm-mi2-long"><strong>Progress at a glance:</strong> see how far you&#39;ve come, and what&#39;s next</span><span class="fm-mi2-short"><strong>Progress at a glance:</strong> see what&#39;s next</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg><span class="fm-mi2-long"><strong>Synced everywhere:</strong> one journey across app and web</span><span class="fm-mi2-short"><strong>Synced everywhere:</strong> app and web</span></li></ul><a href="https://www.pulseofp3.org/platform" class="fm-mi2-btn">Explore the Web App <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" width="15" height="15"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a></div><div class="fm-mi2-visual"><div class="fm-browser"><div class="fm-browser-bar"><div class="fm-browser-dots"><span></span><span></span><span></span></div><div class="fm-browser-url">platform.pulseofp3.org/milestones</div></div><img src="https://tparis7.github.io/Platform-Page/shots/milestones-crop.webp?v=20260708a" alt="Milestones: the full pathway journey on one screen" loading="lazy"></div></div></div></div>`;
  root.appendChild(milestones);

  // ═══ DUAL CARDS ═══
  var dualCards = document.createElement('section');
  dualCards.className = 'fm-dual-cards fm-section';
  dualCards.innerHTML = `<div class="fm-container"><div class="fm-schol"><div class="fm-schol-visual"><img src="https://tparis7.github.io/Donate-Page/hero-scholarship.webp" alt="A P3 monthly scholarship winner holding his award check" loading="lazy"></div><div class="fm-schol-body"><div class="fm-section-label">Scholarships</div><h2>Financial support for <em>ambitious students</em></h2><p>Nearly $100,000 awarded since 2018, every month, to high school and college students nationwide.</p><ul class="fm-schol-list"><li>Be an active mentee on the P3 app</li><li>Apply by the 1st of each month</li><li>Selected on engagement and need</li><li>High school and college, nationwide</li></ul><a href="https://pulseofp3.org/scholarships" class="fm-btn fm-btn-primary fm-btn-arrow">Apply Today</a></div></div></div>`;
  root.appendChild(dualCards);

  // ═══ COMMUNITY GALLERY ═══
  var gallery = document.createElement('section');
  gallery.className = 'fm-community-gallery';
  gallery.innerHTML = `<div class="fm-container"><div class="fm-section-label">Community</div><h2 class="fm-section-heading">Join <em>1,200+</em> Students Nationwide</h2><p class="fm-section-sub" style="margin:0 auto">Mentorship moments, campus events, and career breakthroughs.</p></div><div class="fm-gallery-track"><img src="https://tparis7.github.io/Mentor-Page-Redesign/224A1273_Original.jpg" alt="P3"><img src="https://tparis7.github.io/Mentor-Page-Redesign/Copy%20of%20Copy%20of%20P3_Gala2025_0193.jpg" alt="P3"><img src="https://tparis7.github.io/Mentor-Page-Redesign/_P3_4718.jpg" alt="P3"><img src="https://tparis7.github.io/Mentor-Page-Redesign/P3_Gala2025_0425.jpg" alt="P3"><img src="https://tparis7.github.io/Mentor-Page-Redesign/IMG_7919.jpg" alt="P3"><img src="https://tparis7.github.io/Mentor-Page-Redesign/Copy%20of%20Versus_P3_20260910-IMG9096_MollJeanNye.jpg" alt="P3"><img src="https://tparis7.github.io/Mentor-Page-Redesign/IMG_6982.jpg" alt="P3"><img src="https://tparis7.github.io/Mentor-Page-Redesign/Copy%20of%20P3_Gala2025_0065.jpg" alt="P3"><img src="https://tparis7.github.io/Mentor-Page-Redesign/Doctors%20Park.jpg" alt="P3"><img src="https://tparis7.github.io/Mentor-Page-Redesign/group.jpeg" alt="P3"><img src="https://tparis7.github.io/Mentor-Page-Redesign/Copy%20of%20_P3_4641.jpg" alt="P3"><img src="https://tparis7.github.io/Mentor-Page-Redesign/Copy%20of%20Versus_P3_20260910-IMG9479_MollJeanNye.jpg" alt="P3"><img src="https://tparis7.github.io/Mentor-Page-Redesign/224A1273_Original.jpg" alt="P3"><img src="https://tparis7.github.io/Mentor-Page-Redesign/Copy%20of%20Copy%20of%20P3_Gala2025_0193.jpg" alt="P3"><img src="https://tparis7.github.io/Mentor-Page-Redesign/_P3_4718.jpg" alt="P3"><img src="https://tparis7.github.io/Mentor-Page-Redesign/P3_Gala2025_0425.jpg" alt="P3"><img src="https://tparis7.github.io/Mentor-Page-Redesign/IMG_7919.jpg" alt="P3"><img src="https://tparis7.github.io/Mentor-Page-Redesign/Copy%20of%20Versus_P3_20260910-IMG9096_MollJeanNye.jpg" alt="P3"><img src="https://tparis7.github.io/Mentor-Page-Redesign/IMG_6982.jpg" alt="P3"><img src="https://tparis7.github.io/Mentor-Page-Redesign/Copy%20of%20P3_Gala2025_0065.jpg" alt="P3"><img src="https://tparis7.github.io/Mentor-Page-Redesign/Doctors%20Park.jpg" alt="P3"><img src="https://tparis7.github.io/Mentor-Page-Redesign/group.jpeg" alt="P3"><img src="https://tparis7.github.io/Mentor-Page-Redesign/Copy%20of%20_P3_4641.jpg" alt="P3"><img src="https://tparis7.github.io/Mentor-Page-Redesign/Copy%20of%20Versus_P3_20260910-IMG9479_MollJeanNye.jpg" alt="P3"></div>`;
  root.appendChild(gallery);

  // ═══ CTA ═══
  var cta = document.createElement('section');
  cta.className = 'fm-cta-section';
  /* Hidden Nov 28 2026 (Thomas): hidden rather than deleted, so it returns in one edit (remove the next two lines). */
  cta.setAttribute('hidden', '');
  cta.setAttribute('style', 'display:none');
  cta.innerHTML = `<div class="fm-container"><h2>Your next chapter starts <em style="font-style:normal;color:#ff6b6b">here.</em></h2><p>Find a mentor who believes in your potential, unlock scholarships, and build the career you deserve. It all starts with the free P3 app.</p><div class="fm-cta-badges"><a href="https://apps.apple.com/us/app/p3-pulse-of-perseverance/id6478132244" target="_blank" rel="noopener"><img src="https://cdn.prod.website-files.com/69b02f65f0068e9fb16f09f7/69b02f65f0068e9fb16f0ddf_ios%20badge.svg" alt="Download on the App Store"></a><a href="https://play.google.com/store/apps/details?id=com.P3.prod" target="_blank" rel="noopener"><img src="https://cdn.prod.website-files.com/69b02f65f0068e9fb16f09f7/69b02f65f0068e9fb16f0de0_android%20badge.svg" alt="Get it on Google Play"></a></div><p class="fm-cta-note">Prefer the big screen? <a href="https://www.pulseofp3.org/platform">Explore the Web App &rarr;</a></p></div>`;
  root.appendChild(cta);

  // ═══ INSERT fm-root INTO BODY ═══
  document.body.insertBefore(root, document.body.lastChild);
  /* gsa: start each step's animation when its card scrolls into view (root has to be in the page first) */
  (function () { var s = document.getElementById('fm-get-started'); if (!s) return; var c = s.querySelectorAll('.fm-gs-step'), i; if (!window.IntersectionObserver) { for (i = 0; i < c.length; i++) c[i].classList.add('gsa-on'); return; } var io = new IntersectionObserver(function (es) { var k = 0; es.forEach(function (e) { var t = e.target; if (e.intersectionRatio > 0.5) { if (!t.classList.contains('gsa-on')) { t.style.setProperty('--gsa-d', (k++ * 1.25) + 's'); t.classList.add('gsa-on'); } } else if (!e.isIntersecting) t.classList.remove('gsa-on'); }); }, { threshold: [0, 0.6] }); for (i = 0; i < c.length; i++) io.observe(c[i]); })();

  // ═══ 5. BUILD FOOTER ═══
  var footer = document.createElement('section');
  footer.className = 'p3-footer';
  footer.innerHTML = `<div class="p3-footer-grid"><div class="p3-footer-brand"><img src="https://cdn.prod.website-files.com/69b02f65f0068e9fb16f09f7/69b02f65f0068e9fb16f0df1_P3%20Logo.svg" loading="lazy" alt="P3 - Pulse of Perseverance" class="p3-footer-logo"><p class="p3-footer-tagline">Unlocking life-changing opportunities for young visionaries. Free on iOS &amp; Android.</p><p class="p3-footer-location">Chicago, IL &middot; Founded 2018</p><a href="https://www.pulseofp3.org/about/contact" class="p3-footer-link p3-footer-contact" style="align-self:flex-start">Contact Us</a></div><div class="p3-footer-col"><h4 class="p3-footer-col-title">Platform</h4><a href="https://pulseofp3.org/for-students" class="p3-footer-link">For Students</a><a href="https://enterprise.pulseofp3.org/overview" class="p3-footer-link">For Institutions</a><a href="https://pulseofp3.org/for-mentors" class="p3-footer-link">For Mentors</a><a href="https://pulseofp3.org/scholarships" class="p3-footer-link">Scholarships</a></div><div class="p3-footer-col"><h4 class="p3-footer-col-title">About</h4><a href="https://pulseofp3.org/about/about" class="p3-footer-link">Our Story</a><a href="https://pulseofp3.org/about/about#team" class="p3-footer-link">Team</a><a href="https://drive.google.com/file/d/1Z4Ut00CNDaDnOla9-gCBinfzL8AKMzG2/view?usp=drive_link" class="p3-footer-link" target="_blank" rel="noopener">Annual Report</a><a href="/about/about#press" class="p3-footer-link">Press</a></div><div class="p3-footer-col"><h4 class="p3-footer-col-title">Connect</h4><a href="https://www.instagram.com/pulseofp3/" class="p3-footer-link">Instagram</a><a href="https://www.linkedin.com/company/pulseofperseverance/" class="p3-footer-link">LinkedIn</a><a href="https://www.youtube.com/@PulseofPerseverance" target="_blank" class="p3-footer-link">YouTube</a><a href="https://pulseofp3.org/donate" class="p3-footer-link">Donate</a></div></div><div class="p3-footer-bottom" style="display:flex;justify-content:center;align-items:center;gap:4px;padding-top:24px;flex-wrap:wrap;"><p style="margin:0;color:rgba(255,255,255,0.4);font-size:12px;">&copy; 2026 Pulse of Perseverance Project. All rights reserved.</p><a href="https://www.pulseofp3.org/app-terms-conditions" class="p3-footer-link" style="font-size:12px;text-decoration:underline;color:rgba(255,255,255,0.4);">Terms &amp; Policies</a></div>`;
  document.body.appendChild(footer);

  // ═══ 6. ATTACH INTERACTIVE BEHAVIORS ═══

  // Scroll-darken navbar
  var navEl = document.querySelector('.p3-nav');
  window.addEventListener('scroll', function() {
    if (navEl) navEl.classList.toggle('scrolled', window.scrollY > 50);
  });

  // Hamburger toggle
  var hamburger = document.getElementById('hamburger');
  var mobOverlay = document.getElementById('pp-mob-overlay');
  if (hamburger && mobOverlay) {
    hamburger.addEventListener('click', function() {
      hamburger.classList.toggle('open');
      mobOverlay.classList.toggle('open');
      document.body.style.overflow = mobOverlay.classList.contains('open') ? 'hidden' : '';
    });
    mobOverlay.querySelectorAll('a').forEach(function(a) {
      a.addEventListener('click', function() {
        hamburger.classList.remove('open');
        mobOverlay.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(function(a) {
    a.addEventListener('click', function(e) {
      var target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
})();

/* p3-rail:start */
/* p3-rail v1.3 (Nov 12 2026). Source: Website Folder/site-chrome/rail.js, applied by apply-rail.py.
   Safari paints its own chrome in the page's body background colour: the side rail on a folded
   iPhone Duo, the bars on other iPhones, the overscroll area. The body was white, so a maroon
   hero looked cut off beside a white rail. This keeps the body colour in step with the sections
   at the right edge of the view, so the rail continues the page. Touch devices only. Nothing the
   visitor sees inside the page changes: body children that relied on the white body get it
   as their own background first.
   v1.1: the colour BLENDS between two sections as their boundary crosses the middle half of the
   view (it used to flip at the midpoint), and the first colour fades in as soon as the hero
   lands. Measured on the Duo: Safari's rail follows per-frame changes and CSS transitions in
   step with the page.
   v1.2: understands a preset first-paint colour (see sync).
   v1.3: forces a 1px repaint with each colour change so Safari applies it at once (see sync). */
(function () {
  if (window.__p3Rail) return;
  window.__p3Rail = 1;
  if (!window.matchMedia || !window.matchMedia('(pointer: coarse)').matches) return;
  if (!document.elementsFromPoint) return;
  var MEDIA = [50, 18, 28, 1]; // behind a full-bleed photo or video: the heroes' dark maroon
  var FADE = 'background-color .35s ease';
  var orig = null, last = '', queued = false, scrolled = false, canFade = null, ping = null;
  var cache = typeof WeakMap === 'function' ? new WeakMap() : null;

  function parse(c) {
    var m = /rgba?\(([^)]+)\)/.exec(c || '');
    if (!m) return null;
    var p = m[1].split(/[\s,\/]+/).filter(Boolean).map(parseFloat);
    if (p.length < 3 || isNaN(p[0])) return null;
    return [p[0], p[1], p[2], p.length > 3 && !isNaN(p[3]) ? p[3] : 1];
  }
  function gradient(layer) {
    var stops = layer.match(/rgba?\([^)]+\)/g);
    if (!stops) return null;
    var r = 0, g = 0, b = 0, a = 0, n = 0;
    for (var i = 0; i < stops.length; i++) {
      var c = parse(stops[i]);
      if (!c) continue;
      r += c[0] * c[3]; g += c[1] * c[3]; b += c[2] * c[3]; a += c[3]; n++;
    }
    if (!n || a === 0) return null;
    return [r / a, g / a, b / a, a / n];
  }
  // background-image is a comma list of layers, top first; split it outside parentheses.
  function split(img) {
    var out = [], depth = 0, start = 0;
    for (var i = 0; i < img.length; i++) {
      var ch = img.charAt(i);
      if (ch === '(') depth++;
      else if (ch === ')') depth--;
      else if (ch === ',' && depth === 0) { out.push(img.slice(start, i)); start = i + 1; }
    }
    out.push(img.slice(start));
    return out;
  }
  // One element's paint, top first. MEDIA marks a full-bleed photo or video.
  function layersOf(el, vw) {
    if (cache) { var hit = cache.get(el); if (hit) return hit; }
    var cs = getComputedStyle(el), out = [];
    if (cs.visibility !== 'hidden' && parseFloat(cs.opacity) >= 0.05) {
      var wide = el.getBoundingClientRect().width >= vw * 0.9;
      var tag = el.tagName;
      if (tag === 'IMG' || tag === 'VIDEO' || tag === 'CANVAS' || tag === 'PICTURE') {
        if (wide) out.push(MEDIA);
      } else {
        var img = cs.backgroundImage || 'none';
        if (img !== 'none') {
          var parts = split(img);
          for (var i = 0; i < parts.length; i++) {
            if (parts[i].indexOf('gradient') !== -1) { var gr = gradient(parts[i]); if (gr) out.push(gr); }
            else if (parts[i].indexOf('url(') !== -1 && wide) out.push(MEDIA);
          }
        }
        var bg = parse(cs.backgroundColor);
        if (bg && bg[3] > 0.02) out.push(bg);
      }
    }
    if (cache) cache.set(el, out);
    return out;
  }
  // The colour at the right edge of the view, y px down.
  function colourAt(y, vw) {
    var stack = document.elementsFromPoint(vw - 3, Math.round(y));
    var layers = [], base = [orig[0], orig[1], orig[2]], done = false;
    for (var i = 0; i < stack.length && !done; i++) {
      var el = stack[i];
      if (el === document.body || el === document.documentElement) break;
      var ls = layersOf(el, vw);
      for (var j = 0; j < ls.length; j++) {
        if (ls[j] === MEDIA) {
          // A photo under a mostly opaque wash reads as the wash; otherwise as the heroes' maroon.
          var cov = 0, acc = [0, 0, 0];
          for (var m = layers.length - 1; m >= 0; m--) {
            var t = layers[m], ta = Math.min(1, t[3]);
            acc = [t[0] * ta + acc[0] * (1 - ta), t[1] * ta + acc[1] * (1 - ta), t[2] * ta + acc[2] * (1 - ta)];
            cov = ta + cov * (1 - ta);
          }
          base = cov >= 0.6 ? [acc[0] / cov, acc[1] / cov, acc[2] / cov] : [MEDIA[0], MEDIA[1], MEDIA[2]];
          done = true; break;
        }
        layers.push(ls[j]);
        if (ls[j][3] >= 0.98) { done = true; break; }
      }
    }
    var c = base;
    for (var k = layers.length - 1; k >= 0; k--) {
      var l = layers[k], a = Math.min(1, l[3]);
      c = [l[0] * a + c[0] * (1 - a), l[1] * a + c[1] * (1 - a), l[2] * a + c[2] * (1 - a)];
    }
    return c;
  }
  function near(a, b) { return Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]) < 9; }
  // Blend the section above with the section below while their boundary crosses the middle half.
  function sample() {
    var vw = window.innerWidth, vh = window.innerHeight;
    var y1 = vh * 0.25, y2 = vh * 0.75;
    var c1 = colourAt(y1, vw), c2 = colourAt(y2, vw), c = c1;
    if (!near(c1, c2)) {
      var lo = y1, hi = y2;
      for (var i = 0; i < 6; i++) {
        var mid = (lo + hi) / 2;
        if (near(colourAt(mid, vw), c1)) lo = mid; else hi = mid;
      }
      var t = (y2 - (lo + hi) / 2) / (y2 - y1);
      t = t < 0 ? 0 : t > 1 ? 1 : t;
      t = t * t * (3 - 2 * t);
      c = [c1[0] + (c2[0] - c1[0]) * t, c1[1] + (c2[1] - c1[1]) * t, c1[2] + (c2[2] - c1[2]) * t];
    }
    return 'rgb(' + Math.round(c[0]) + ', ' + Math.round(c[1]) + ', ' + Math.round(c[2]) + ')';
  }
  // Body children that showed the body's own colour keep it once the body starts changing.
  function guard() {
    var kids = document.body.children, fill = 'rgb(' + orig[0] + ', ' + orig[1] + ', ' + orig[2] + ')';
    for (var i = 0; i < kids.length; i++) {
      var el = kids[i];
      if (el.__p3RailSeen) continue;
      var tag = el.tagName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'LINK' || tag === 'NOSCRIPT') continue;
      var cs = getComputedStyle(el);
      if (cs.display === 'none') continue;
      el.__p3RailSeen = 1;
      if (cs.position === 'fixed' || cs.position === 'absolute' || cs.position === 'sticky') continue;
      var bg = parse(cs.backgroundColor);
      if ((!bg || bg[3] < 0.02) && (cs.backgroundImage || 'none') === 'none') el.style.backgroundColor = fill;
    }
  }
  function sync() {
    var byScroll = scrolled;
    queued = false; scrolled = false;
    var body = document.body;
    if (!body) return;
    if (!orig) {
      var bcs = getComputedStyle(body), o = parse(bcs.backgroundColor);
      // v1.2: a page may preset the body colour for its first paint, before this file arrives
      // (<style id="p3-rail-initial"> in the page's Webflow head code). The body's computed colour
      // is then the hero's, not the page's base, so the base stays the white every page had.
      var preset = document.getElementById('p3-rail-initial');
      orig = !preset && o && o[3] > 0.5 ? [Math.round(o[0]), Math.round(o[1]), Math.round(o[2])] : [255, 255, 255];
      // Fade only if the page has no transition of its own on the body.
      canFade = !/[1-9]/.test(bcs.transitionDuration || '0s');
    }
    guard();
    var c = sample();
    if (c === last) return;
    last = c;
    // Scrolling drives the colour frame by frame; anything else (load, late content, rotation) fades.
    if (canFade) body.style.transition = byScroll ? 'none' : FADE;
    body.style.backgroundColor = c;
    // v1.3: Safari only picks the new body colour up with the page's next paint. With nothing else
    // repainting, the rail trailed the scroll by 0.1-0.3s in uneven steps (measured on the Duo from
    // a screen recording). Recolouring a 1px, near-transparent fixed element forces that paint, and
    // the rail then follows within a frame or two.
    if (!ping) {
      ping = document.createElement('div');
      ping.setAttribute('aria-hidden', 'true');
      ping.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:1px;opacity:.02;pointer-events:none;z-index:2147483000';
      // On <html>, not <body>: the bundles hide every body child that is not their own root.
      document.documentElement.appendChild(ping);
    }
    ping.style.backgroundColor = c;
  }
  function queue(e) {
    if (e && e.type === 'scroll') scrolled = true;
    if (!queued) { queued = true; (window.requestAnimationFrame || setTimeout)(sync); }
  }
  function reset() { if (cache) cache = new WeakMap(); queue(); }
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', reset);
  window.addEventListener('load', reset);
  document.addEventListener('DOMContentLoaded', queue);
  [0, 300, 900, 2000, 4000].forEach(function (t) { setTimeout(reset, t); });
  // The hero is injected a moment after this runs: pick its colour up the frame it lands.
  if (window.MutationObserver) {
    var start = function () {
      if (!document.body) return;
      var mo = new MutationObserver(reset);
      mo.observe(document.body, { childList: true, subtree: true });
      mo.observe(document.body, { attributes: true, attributeFilter: ['class'] }); // the bundles reveal the page by a body class
      setTimeout(function () { mo.disconnect(); }, 8000);
    };
    if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
  }
  queue();
})();
/* p3-navwide v1 (Nov 12 2026). Source: Website Folder/site-chrome/navwide.js, applied with rail.js
   by apply-rail.py. The full navigation (logo, four links, Enterprise and Login) needs 780px, but
   every page switched to the menu button at 991px. An open iPhone Duo is 951px wide in Safari, so
   it got the phone menu on a tablet-wide screen. From 860 to 991px the full bar now shows. The
   selectors out-rank the nav spec's and the pages' own 991px rules, whatever order the styles load in. */
(function () {
  if (window.__p3NavWide) return;
  window.__p3NavWide = 1;
  var css = '@media (min-width: 860px) and (max-width: 991px) {' +
    'html body .p3-nav .p3-nav-links, html body .p3-nav .p3-nav-actions { display: flex !important; }' +
    'html body .p3-nav .pp-mob-menu { display: none !important; }' +
    'html body .p3-nav { padding: 16px 32px !important; height: auto !important; }' +
    '}';
  var st = document.createElement('style');
  st.id = 'p3-nav-wide';
  st.textContent = css;
  (document.head || document.documentElement).appendChild(st);
})();
/* p3-phone v1 (Nov 29 2026). Source: Website Folder/site-chrome/phone.js, applied with rail.js, navwide.js and
   seasonal-strip/strip.js by apply-rail.py (inside the p3-rail block of the nine public-page bundles).
   Phones and small tablets: a page's pair of call-to-action buttons sits side by side instead of stacked
   (Thomas, Nov 29 2026: "most pages ... except for the home page"). Each pair is named by its page's own row
   class, so the homepage (not listed) keeps its stacked buttons. The rules carry !important because the pages
   stack these rows with their own, sometimes id-scoped, rules; nothing outside these rows is touched.
   Labels never wrap: the buttons share the row equally while their labels fit, and a longer label takes the
   room it needs. */
(function () {
  if (window.__p3Phone) return;
  window.__p3Phone = 1;
  var ROWS = [
    '.fm-hero-buttons',          // /for-students, /for-mentors: hero
    '#ab-root .ab-hero-buttons', // /about: hero
    '#ab-root .cta-buttons',     // /about: closing call to action
    '.sch-hero-buttons',         // /scholarships: hero
    '.wa-hero-cta-row',          // /platform: hero
    '#dn-root .dn-hero-actions'  // /donate: hero
  ];
  var row = ROWS.map(function (r) { return 'html body ' + r; }).join(', ');
  var btn = ROWS.map(function (r) { return 'html body ' + r + ' > a, html body ' + r + ' > button'; }).join(', ');
  var css = '@media (max-width: 768px) {' +
    row + ' { display: flex !important; flex-direction: row !important; flex-wrap: nowrap !important; align-items: stretch !important; justify-content: center !important; gap: 10px !important; width: 100% !important; max-width: 440px !important; margin-left: auto !important; margin-right: auto !important; }' +
    btn + ' { flex: 1 1 0 !important; min-width: max-content !important; width: auto !important; margin: 0 !important; padding-left: 14px !important; padding-right: 14px !important; font-size: clamp(12.5px, 3.6vw, 14px) !important; white-space: nowrap !important; justify-content: center !important; text-align: center !important; }' +
    '}';
  var st = document.createElement('style');
  st.id = 'p3-phone';
  st.textContent = css;
  (document.head || document.documentElement).appendChild(st);
})();
/* p3-season v3 (Nov 29 2026). Source: Website Folder/site-chrome/seasonal-strip/strip.js, applied with rail.js
   and navwide.js by ../apply-rail.py (inside the p3-rail block of the nine public-page bundles).
   A seasonal band above the page: at both ends, small ridges and Christmas trees that shrink toward the middle,
   and holiday lights that climb off the top edge before the message, so the middle holds only the words, one line of copy with a link. It bleeds into the page: snow and icicles hang off its
   left and right ends, and flakes fall from it over the top of the page and fade out. Snow and lights are
   still for visitors who turn motion off. The fixed .p3-nav rides just below it and returns to the top once
   the strip has scrolled away. The X hides it for the rest of the browser tab (reloads included); a new tab
   shows it again (Thomas, Nov 29: keep it that way).
   Shows by Chicago date (PLAN at the bottom): Giving Tuesday through Dec 1, holidays Dec 2 to Dec 31, then
   nothing. ?p3season=gt|holiday|mentor|off forces a phase for checking.
   P3Season.mount({ look, phase, force }) draws it on demand (the mock-up scripts use this). */
(function () {
  if (window.P3Season) return;
  var MSG = {
    gt: { k: "This Giving Tuesday,", t: "unlock opportunity for a young visionary.", cta: "Give today", href: "https://www.pulseofp3.org/donate", m: ["Giving Tuesday:", "unlock opportunity"] },
    holiday: { k: "Happy holidays from P3.", t: "Unlock opportunity for a young visionary.", cta: "Give by Dec 31", href: "https://www.pulseofp3.org/donate", m: ["Happy holidays from P3.", "Give by Dec 31"] },
    mentor: { k: "January is National Mentoring Month.", t: "Share what you know with a student.", cta: "Become a mentor", href: "https://www.pulseofp3.org/for-mentors", m: ["National Mentoring Month:", "become a mentor"] }
  };
  var LOOK = {
    night: { bg: "linear-gradient(90deg,#0f1029 0%,#221636 50%,#0f1029 100%)", ink: "rgba(255,255,255,.88)", k: "#F5C56B", cta: "#fff", far: "#4c5486", near: "#7c2238", nearS: "#4a1424", snow: "#f6f5fd", pine: "#1f5a48", pine2: "#143c30", flake: "#fff", x: "rgba(255,255,255,.7)", line: "rgba(255,255,255,.08)" },
    snow: { bg: "linear-gradient(90deg,#fbf3ee 0%,#fdf8f5 50%,#f4eef3 100%)", ink: "#5E4A4F", k: "#B82E2E", cta: "#2B0A14", far: "#e6d3dc", near: "#93374b", nearS: "#5f1b2c", snow: "#ffffff", pine: "#1f5a48", pine2: "#143c30", flake: "#e0c9d3", x: "rgba(43,10,20,.55)", line: "rgba(43,10,20,.08)" }
  };
  function rng(s) { return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }

  // Ridges at BOTH ends, like the icicles: tallest at the edge, shrinking to nothing `reach` px in, so the middle
  // stays clear for the message (Thomas, Nov 29: "natural ridges on both ends, and keep the Christmas trees").
  // Two ranges (far, near), the near one with its shaded side and snow on the taller peaks; a decorated tree
  // and a few pines on each side. Drawn for the strip's width; `reach` comes from the room beside the message.
  function ridges(W, reach, L) {
    if (reach < 60) return "";
    var r = rng(31), out = "", defs = "";
    function hAt(d, k) { return k * Math.pow(Math.max(0, 1 - d / reach), 1.15); }
    function sky(k, s0, s1, off) {
      var pts = [[-12, hAt(0, k) * 0.9, false]], d = off, peak = true;
      while (d < reach) { pts.push([d, hAt(d, k) * (peak ? 0.86 + r() * 0.22 : 0.42 + r() * 0.18), peak]); d += s0 + r() * (s1 - s0); peak = !peak; }
      pts.push([reach + 12, 0, false]);
      return pts;
    }
    function pine(x, h, col) {
      var w = h * 0.56, f = function (n) { return n.toFixed(1); };
      return '<path d="M' + f(x - w / 2) + ',44 L' + f(x) + ',' + f(44 - h * 0.66) + ' L' + f(x + w / 2) + ',44 Z M' + f(x - w * 0.36) + ',' + f(44 - h * 0.4) + ' L' + f(x) + ',' + f(44 - h) + ' L' + f(x + w * 0.36) + ',' + f(44 - h * 0.4) + ' Z" fill="' + col + '"/>' +
        '<path d="M' + f(x) + ',' + f(44 - h) + ' L' + f(x + w * 0.17) + ',' + f(44 - h * 0.76) + ' L' + f(x + w * 0.05) + ',' + f(44 - h * 0.8) + ' L' + f(x - w * 0.04) + ',' + f(44 - h * 0.72) + ' L' + f(x - w * 0.17) + ',' + f(44 - h * 0.78) + ' Z" fill="' + L.snow + '"/>';
    }
    function dressed(x) {
      return '<g transform="translate(' + (x - 45).toFixed(1) + ',4.400) scale(.9)"><path d="M48,44 L48,40 L39,40 L45.500,32 L41,32 L46.500,24.500 L43.500,24.500 L50,14 L56.500,24.500 L53.500,24.500 L59,32 L54.500,32 L61,40 L52,40 L52,44 Z" fill="' + L.pine + '"/>' +
        '<path d="M50,14 L53,19 L51,18.300 L50,20 L48.600,18.600 L47,19.200 Z" fill="' + L.snow + '"/>' +
        '<path d="M44.500,27 Q50,31 56,26.500 M42.500,35 Q50,39.500 58.500,34" fill="none" stroke="#F5C56B" stroke-width=".7" opacity=".8"/>' +
        '<circle cx="46" cy="28.300" r="1.300" fill="#FF4F45"/><circle cx="50.500" cy="29.200" r="1.300" fill="#fff"/><circle cx="54.500" cy="27.600" r="1.300" fill="#FFE08A"/><circle cx="44.500" cy="36.300" r="1.300" fill="#FFE08A"/><circle cx="49" cy="37.600" r="1.300" fill="#4FD08A"/><circle cx="53.500" cy="37.200" r="1.300" fill="#FF4F45"/><circle cx="57" cy="35.400" r="1.300" fill="#fff"/>' +
        '<circle cx="50" cy="12.500" r="6" fill="#FFE08A" opacity=".22"/><path d="M50,8.500 L51.100,11.200 L54,11.400 L51.800,13.300 L52.500,16.100 L50,14.600 L47.500,16.100 L48.200,13.300 L46,11.400 L48.900,11.200 Z" fill="#F5C56B"/></g>';
    }
    // trees per side, as [distance from the edge, height] ("x" = the decorated tree, placed between two bulbs where
    // the lights have climbed above its star). The right side keeps 10-40px from the edge clear: the close button.
    var TREES = { "1": [[8, 20], [24, 14], [52, 12], [110, "x"], [140, 9], [164, 7]], "-1": [[5, 13], [48, 14], [64, 11], [110, "x"], [140, 9], [166, 7]] };
    [1, -1].forEach(function (sg) {
      var X = function (d) { return sg > 0 ? d : W - d; }, f = function (n) { return n.toFixed(1); };
      var shape = function (pts) { return "M" + f(X(-12)) + ",44 " + pts.map(function (p) { return "L" + f(X(p[0])) + "," + f(44 - p[1]); }).join(" ") + " Z"; };
      var far = sky(30, 26, 40, 14), near = sky(24, 20, 32, 4), id = "p3s-n" + (sg > 0 ? "l" : "r"), idf = id + "f";
      defs += '<clipPath id="' + id + '"><path d="' + shape(near) + '"/></clipPath><clipPath id="' + idf + '"><path d="' + shape(far) + '"/></clipPath>';
      var cap = function (P, h, k) { var c = 3 + h * 0.2 * k, w = 2.5 + h * 0.22 * k; return "M" + f(P[0]) + "," + f(P[1] - 0.5) + " L" + f(P[0] + w) + "," + f(P[1] + c * 0.85) + " L" + f(P[0] + w * 0.45) + "," + f(P[1] + c * 0.6) + " L" + f(P[0] + w * 0.1) + "," + f(P[1] + c) + " L" + f(P[0] - w * 0.35) + "," + f(P[1] + c * 0.55) + " L" + f(P[0] - w * 0.8) + "," + f(P[1] + c * 0.85) + " Z "; };
      var fc = "";
      far.forEach(function (p) { if (p[2] && p[1] >= 18) fc += cap([X(p[0]), 44 - p[1]], p[1], 0.9); });
      out += '<path d="' + shape(far) + '" fill="' + L.far + '"/><path d="' + fc + '" fill="' + L.snow + '" opacity=".8" clip-path="url(#' + idf + ')"/>';
      var sh = "", sn = "";
      near.forEach(function (p, i) {
        if (!p[2]) return;
        var q = near[i + (sg > 0 ? 1 : -1)]; if (!q) return;          // the neighbour on the right: the side away from the sun
        var P = [X(p[0]), 44 - p[1]], Q = [X(q[0]), 44 - q[1]];
        sh += "M" + f(P[0]) + "," + f(P[1]) + " L" + f(Q[0]) + "," + f(Q[1]) + " L" + f(Q[0]) + ",44 L" + f(P[0] + (Q[0] - P[0]) * 0.3) + ",44 Z ";
        if (p[1] >= 13) sn += cap(P, p[1], 1);
      });
      out += '<path d="' + shape(near) + '" fill="' + L.near + '"/><g clip-path="url(#' + id + ')"><path d="' + sh + '" fill="' + L.nearS + '"/><path d="' + sn + '" fill="' + L.snow + '"/></g>';
      TREES[String(sg)].forEach(function (t, i) {
        if (t[0] > reach - 14) return;
        out += t[1] === "x" ? dressed(X(t[0])) : pine(X(t[0]), t[1] * (0.75 + 0.25 * (1 - t[0] / reach)), i % 2 ? L.pine2 : L.pine);
      });
    });
    return "<defs>" + defs + "</defs>" + out;
  }

  // The lights start low at both ends and climb off the top edge before they reach the message, so the middle stays
  // clear (Thomas, Nov 29: "keep the focus of the middle CTA on Giving Tuesday and the link"). One wire per side,
  // a bulb hanging from it every `gap` px; each bulb glows on its own (classes p3s-b0..3).
  function lights(W, reach, gap, k) {
    if (reach < 40) return "";
    var C = ["#FF4F45", "#FFE08A", "#4FD08A", "#ffffff"], out = "", wire = "", n = 0, f = function (v) { return v.toFixed(1); };
    // low at the ends, climbing faster as they near the middle; gone ~85% of the way in on desktop (k 1.8), sooner
    // on phones (k 1). Thomas, Nov 29: "go a bit further toward the middle before tapering off on desktop".
    var yAt = function (d) { return 12 - 21 * Math.pow(Math.max(0, d) / reach, k); };
    [1, -1].forEach(function (sg) {
      var X = function (d) { return sg > 0 ? d : W - d; }, ds = [], d = 16;
      while (yAt(d) > -5) { ds.push(d); d += gap; }
      var prev = -8, path = "M" + f(X(prev)) + "," + f(yAt(prev) - 3.6);
      ds.concat([d]).forEach(function (pd) {
        path += " Q" + f(X((prev + pd) / 2)) + "," + f((yAt(prev) + yAt(pd)) / 2 + 2) + " " + f(X(pd)) + "," + f(yAt(pd) - 3.6); prev = pd;
      });
      wire += '<path d="' + path + '" fill="none" stroke="#c9b27a" stroke-opacity=".6" stroke-width="1"/>';
      ds.forEach(function (pd) {
        var x = X(pd), y = yAt(pd), c = C[n % 4];
        out += '<g class="p3s-b' + (n % 4) + '"><circle class="p3s-halo" cx="' + f(x) + '" cy="' + f(y + 3.6) + '" r="6" fill="' + c + '"/><rect x="' + f(x - 1) + '" y="' + f(y) + '" width="2" height="1.800" fill="#c9b27a"/><circle class="p3s-core" cx="' + f(x) + '" cy="' + f(y + 3.6) + '" r="2.500" fill="' + c + '"/></g>';
        n++;
      });
    });
    return wire + out;
  }

  // the snow that hangs off the strip's bottom edge: on the left and right only, thinning to nothing toward
  // the middle (Thomas, Nov 29: a full-width lip took away from the strip). y=3 is the strip's bottom edge.
  function lip(W) {
    var reach = Math.max(120, W * 0.34), r = rng(19), out = "", ice = "", phone = W < 760;
    // icicles at the far left and right: the long ones stay within 30px of the edge, clear of the logo and
    // the Login button (both start 40px in and 16px down); further in they are short. Drawn under the snow.
    var D = phone ? [5, 13, 24, 38, 54] : [7, 17, 27, 40, 55, 72, 92, 114], LEN = phone ? [9, 12, 8, 6, 4] : [15, 22, 17, 12, 9, 11, 7, 5];
    [1, -1].forEach(function (sign) {
      for (var k = 0; k < D.length; k++) {
        var x = sign > 0 ? D[k] + (r() - 0.5) * 3 : W - D[k] + (r() - 0.5) * 3, len = LEN[k] * (0.88 + r() * 0.24), w = 1.300 + len * 0.100, y0 = 4;
        ice += '<path d="M' + (x - w).toFixed(1) + "," + y0 + " Q" + (x - w * 0.55).toFixed(1) + "," + (y0 + len * 0.55).toFixed(1) + " " + x.toFixed(1) + "," + (y0 + len).toFixed(1) + " Q" + (x + w * 0.55).toFixed(1) + "," + (y0 + len * 0.55).toFixed(1) + " " + (x + w).toFixed(1) + "," + y0 + ' Z" fill="#cfd6ee"/>' +
          '<path d="M' + (x - w).toFixed(1) + "," + y0 + " Q" + (x - w * 0.55).toFixed(1) + "," + (y0 + len * 0.55).toFixed(1) + " " + x.toFixed(1) + "," + (y0 + len).toFixed(1) + " L" + (x - w * 0.15).toFixed(1) + "," + y0 + ' Z" fill="#f6f5fd"/>';
      }
    });
    [1, -1].forEach(function (sign) {
      var n = Math.ceil(reach / 20), top = "", pts = [];
      for (var i = 0; i <= n; i++) {
        var dist = Math.min(reach, i * 20), t = Math.pow(1 - dist / reach, 1.5), x = sign > 0 ? dist : W - dist;
        top += (i ? " L" : "M") + x.toFixed(1) + "," + (3 - 2 * t).toFixed(2);
        pts.push([x, 3 + 7 * t * (i % 2 ? 0.5 + r() * 0.15 : 0.85 + r() * 0.3)]);
      }
      var d = top;
      for (var j = n - 1; j >= 1; j--) d += " Q" + pts[j][0].toFixed(1) + "," + pts[j][1].toFixed(2) + " " + ((pts[j][0] + pts[j - 1][0]) / 2).toFixed(1) + "," + ((pts[j][1] + pts[j - 1][1]) / 2).toFixed(2);
      d += " L" + pts[0][0].toFixed(1) + "," + pts[0][1].toFixed(2) + " Z";
      out += '<path d="' + d + '" transform="translate(0,1.100)" fill="#aab2d8" opacity=".7"/><path d="' + d + '" fill="#f6f5fd"/>';
    });
    return ice + out;
  }
  // flakes that fall from the strip over the top of the page and fade out
  function fall() {
    var r = rng(41), h = "";
    for (var i = 0; i < 40; i++) {
      var sz = r() < 0.2 ? 4 + r() * 2 : 1.800 + r() * 2.200, dur = 7 + r() * 8;
      h += '<i style="left:' + (r() * 100).toFixed(2) + "%;width:" + sz.toFixed(1) + "px;height:" + sz.toFixed(1) + "px;--o:" + (0.45 + r() * 0.45).toFixed(2) + ";--dx:" + ((r() - 0.5) * 46).toFixed(0) + "px;--y:" + r().toFixed(2) + ";animation-duration:" + dur.toFixed(1) + "s;animation-delay:-" + (r() * dur).toFixed(1) + 's"></i>';
    }
    return '<div class="p3s-fall" aria-hidden="true">' + h + "</div>";
  }

  function mount(cfg) {
    cfg = cfg || {};
    var old = document.getElementById("p3-season"); if (old) old.parentNode.removeChild(old);
    var os = document.getElementById("p3-season-css"); if (os) os.parentNode.removeChild(os);
    try { if (!cfg.force && sessionStorage.getItem("p3-season-off") === (cfg.phase || "gt")) return; } catch (e) {}
    var L = LOOK[cfg.look] || LOOK.night, M = MSG[cfg.phase] || MSG.gt, r = rng(77), dots = "", href = M.href;
    if (/^\/donate\/?$/.test(location.pathname) && /\/donate$/.test(href) && document.getElementById("dn-give-now")) href = "#dn-give-now";
    for (var i = 0; i < 24; i++) { var big = r() < 0.15; var fx = r() * 60; if (fx > 30) fx += 40; dots += '<circle cx="' + fx.toFixed(2) + '%" cy="' + (14 + r() * 28).toFixed(1) + '" r="' + (big ? 1.6 + r() * 0.8 : 0.7 + r() * 0.7).toFixed(1) + '" opacity="' + (0.35 + r() * 0.55).toFixed(2) + '"/>'; }
    var css = document.createElement("style"); css.id = "p3-season-css";
    css.textContent = [
      /* z 999: over the page, under the nav (1000), so the falling snow never covers a nav link */
      '#p3-season{position:relative;z-index:999;min-height:48px;display:flex;align-items:center;justify-content:center;background:' + L.bg + ';font-family:"Plus Jakarta Sans",Inter,system-ui,sans-serif;-webkit-font-smoothing:antialiased;box-sizing:border-box;padding:16px 56px 8px;--h:230px}',
      /* every page hides stray body children with display:none!important (body.<x>-active > :not(#root)...); the
         strongest, on Terms, carries three ids (#tp-root, #p3nav, #pp-mob-overlay), so this carries five */
      'html body > #p3-season#p3-season#p3-season#p3-season#p3-season{display:flex!important}',
      '@media print{html body > #p3-season#p3-season#p3-season#p3-season#p3-season{display:none!important}}',
      '#p3-season .p3s-in{position:absolute;inset:0;overflow:hidden;pointer-events:none}',
      '#p3-season .p3s-garland{position:absolute;top:0;left:0;display:block}',
      '#p3-season .p3s-flakes{position:absolute;inset:0;width:100%;height:100%;fill:' + L.flake + '}',
      '#p3-season .p3s-ridges{position:absolute;left:0;bottom:0;display:block}',
      '#p3-season .p3s-lip{position:absolute;left:0;bottom:-33px;display:block;pointer-events:none}',
      /* the lights glow softly in turn, one colour after the next */
      '#p3-season .p3s-halo{opacity:.16;animation:p3s-glow 4s ease-in-out infinite}',
      '#p3-season .p3s-core{animation:p3s-core 4s ease-in-out infinite}',
      '#p3-season .p3s-b1 *{animation-delay:-1s}', '#p3-season .p3s-b2 *{animation-delay:-2s}', '#p3-season .p3s-b3 *{animation-delay:-3s}',
      '@keyframes p3s-glow{0%,100%{opacity:.1}50%{opacity:.55}}',
      '@keyframes p3s-core{0%,100%{opacity:.72}50%{opacity:1}}',
      '@media (prefers-reduced-motion:reduce){#p3-season .p3s-halo,#p3-season .p3s-core{animation:none}#p3-season .p3s-halo{opacity:.25}}',
      '#p3-season .p3s-fall{position:absolute;left:0;right:0;top:100%;height:var(--h);overflow:hidden;pointer-events:none}',
      '#p3-season .p3s-fall i{position:absolute;top:0;border-radius:50%;background:#fff;opacity:0;animation:p3s-fall linear infinite;will-change:transform,opacity}',
      '@keyframes p3s-fall{0%{transform:translate(0,-6px);opacity:0}8%{opacity:var(--o)}55%{opacity:calc(var(--o)*.6)}100%{transform:translate(var(--dx),var(--h));opacity:0}}',
      '@media (prefers-reduced-motion:reduce){#p3-season .p3s-fall i{animation:none;transform:translateY(calc(var(--y)*var(--h)));opacity:calc(var(--o)*(1 - var(--y)))}}',
      '#p3-season .p3s-msg{position:relative;margin:0;font-size:14px;line-height:1.45;font-weight:500;color:' + L.ink + ';text-align:center;letter-spacing:0}',
      '#p3-season .p3s-k{font-weight:700;color:' + L.k + '}',
      '#p3-season a.p3s-cta{display:inline-block;margin-left:10px;font-weight:700;color:' + L.cta + ';text-decoration:none;border-bottom:1.5px solid ' + L.k + ';padding-bottom:1px;white-space:nowrap;transition:opacity .15s}',
      '#p3-season a.p3s-cta:hover{opacity:.8}',
      '#p3-season a.p3s-m{display:none;text-decoration:none;white-space:nowrap}',
      '#p3-season a.p3s-m b{font-weight:700;color:' + L.cta + ';margin-left:5px}',
      '#p3-season .p3s-x{position:absolute;right:10px;top:50%;margin-top:-10px;width:28px;height:28px;border:0;border-radius:50%;background:transparent;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0}',
      '#p3-season .p3s-x svg{display:block;stroke:' + L.x + '}',
      /* phone: one short centred line, the whole line is the link */
      '@media (max-width:760px){#p3-season{padding:17px 36px 9px;min-height:46px;--h:170px}#p3-season p.p3s-d{display:none}#p3-season a.p3s-m{display:block;font-size:clamp(11.5px,3.35vw,13.5px)}#p3-season .p3s-flakes{opacity:.4}#p3-season .p3s-x{right:4px}#p3-season .p3s-fall i:nth-child(2n){display:none}}',
      '@media (max-width:340px){#p3-season{padding-left:8px;padding-right:32px}}'
    ].join("\n");
    document.head.appendChild(css);
    var el = document.createElement("div"); el.id = "p3-season"; el.setAttribute("role", "region"); el.setAttribute("aria-label", "Seasonal message");
    el.innerHTML = '<div class="p3s-in"><svg class="p3s-flakes" aria-hidden="true">' + dots + "</svg>" + '<svg class="p3s-ridges" width="100%" height="44" aria-hidden="true"></svg><svg class="p3s-garland" width="100%" height="24" aria-hidden="true"></svg></div><svg class="p3s-lip" width="100%" height="36" aria-hidden="true"></svg>' + fall() +
      '<p class="p3s-msg p3s-d"><span class="p3s-k">' + M.k + "</span> " + M.t + ' <a class="p3s-cta" href="' + href + '">' + M.cta + " →</a></p>" +
      '<a class="p3s-msg p3s-m" href="' + href + '"><span class="p3s-k">' + M.m[0] + "</span> " + M.m[1] + "<b>→</b></a>" +
      '<button class="p3s-x" type="button" aria-label="Dismiss"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke-width="1.6" stroke-linecap="round"><path d="M2,2 L10,10 M10,2 L2,10"/></svg></button>';
    document.body.insertBefore(el, document.body.firstChild);
    function place() {
      var top = (document.getElementById("p3-season") ? Math.max(0, el.offsetHeight - window.scrollY) : 0) + "px";
      [].forEach.call(document.querySelectorAll(".p3-nav"), function (n) { if (n.style.top !== top && getComputedStyle(n).position === "fixed") n.style.top = top; });
    }
    // ridges and lights are sized from the room beside the message, so they never reach it; redrawn when either changes
    var drawn = "";
    function art() {
      var W = el.offsetWidth, m = [].filter.call(el.querySelectorAll(".p3s-msg"), function (x) { return x.offsetWidth; })[0];
      if (!W || !m) return;
      var key = W + "x" + m.offsetWidth; if (key === drawn) return; drawn = key;
      var free = (W - m.offsetWidth) / 2, phone = W < 760;
      el.querySelector(".p3s-ridges").innerHTML = ridges(W, Math.min(360, free - 40), L);
      el.querySelector(".p3s-garland").innerHTML = phone ? lights(W, W * 0.27, 30, 1) : lights(W, Math.min(480, free - 12), 38, 1.8);
      el.querySelector(".p3s-lip").innerHTML = lip(W);
    }
    art(); place(); window.addEventListener("scroll", place, { passive: true }); window.addEventListener("resize", function () { art(); place(); });
    window.addEventListener("load", function () { art(); place(); }); [300, 1200, 3000].forEach(function (t) { setTimeout(place, t); });
    el.querySelector(".p3s-x").addEventListener("click", function () { el.parentNode.removeChild(el); place(); try { sessionStorage.setItem("p3-season-off", cfg.phase || "gt"); } catch (e) {} });
    return el;
  }
  window.P3Season = { mount: mount, MSG: MSG };

  // Schedule, by Chicago date: [last day, phase]. After the last row, nothing shows.
  // January's National Mentoring Month message (MSG.mentor) is written but not scheduled: add
  // ["2027-01-31", "mentor"] to turn it on.
  var PLAN = [["2026-12-01", "gt"], ["2026-12-31", "holiday"]];
  function today() {
    try { return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date()); }
    catch (e) { var d = new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  }
  var q = /[?&]p3season=([a-z]+)/.exec(location.search), phase = null;
  if (q) phase = MSG[q[1]] ? q[1] : null;
  else for (var i = 0; i < PLAN.length; i++) if (today() <= PLAN[i][0]) { phase = PLAN[i][1]; break; }
  if (phase) {
    var go = function () { try { mount({ look: "night", phase: phase, force: !!q }); } catch (e) {} };
    if (document.body) go(); else document.addEventListener("DOMContentLoaded", go);
  }
})();
/* p3-rail:end */
