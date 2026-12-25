const express = require('express');
const axios = require('axios');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));
// ── Embedded static assets ──────────────────────────────────────────────────
// CSS and JS are embedded directly in server.js so they are always available
// in Vercel's serverless environment (no file-system dependency).
const THEME_CSS = `/* ============================================================
   SHUVO TikTok Downloader — "POP STUDIO" Design System
   Warm paper canvas, ink borders, hard offset shadows,
   TikTok pink/cyan sticker accents. Unique to this site.
   ============================================================ */

:root {
  --ink: #FFF8F0;
  --surface: #FFFFFF;
  --surface-2: #FFF1E3;
  --surface-3: #FFE0CB;
  --line: rgba(22, 22, 29, 0.12);
  --line-strong: #16161D;
  --paper: #16161D;
  --muted: #5E594F;
  --muted-2: #9A937F;
  --magenta: #FE2C55;
  --magenta-dim: #D61F45;
  --cyan: #00A8B5;
  --cyan-bright: #25E6DC;
  --yellow: #FFC531;
  --border-ink: #16161D;

  --font-display: 'Bricolage Grotesque', system-ui, sans-serif;
  --font-body: 'Inter', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, monospace;

  --radius-sm: 12px;
  --radius-md: 18px;
  --radius-lg: 26px;
  --radius-frame: 28px;
  --shadow-pop: 5px 5px 0 var(--border-ink);
  --shadow-pop-sm: 3px 3px 0 var(--border-ink);
}

* { -webkit-tap-highlight-color: transparent; box-sizing: border-box; }
html { scroll-behavior: smooth; }

body {
  background: var(--ink);
  background-image: radial-gradient(rgba(22,22,29,0.07) 1.2px, transparent 1.2px);
  background-size: 22px 22px;
  color: var(--paper);
  font-family: var(--font-body);
  min-height: 100dvh;
  overflow-x: hidden;
}

h1, h2, h3, h4, .font-display { font-family: var(--font-display); letter-spacing: -0.02em; }
.font-mono { font-family: var(--font-mono); font-variant-numeric: tabular-nums; }

::-webkit-scrollbar { width: 9px; height: 9px; }
::-webkit-scrollbar-track { background: var(--ink); }
::-webkit-scrollbar-thumb { background: var(--surface-3); border-radius: 8px; border: 1px solid var(--line); }
::selection { background: var(--yellow); color: var(--paper); }

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; }
}

/* ---------- Layout primitives ---------- */
.surface { background: var(--surface); border: 2px solid var(--border-ink); border-radius: var(--radius-md); box-shadow: var(--shadow-pop); }
.surface-2 { background: var(--surface-2); border: 1.5px solid var(--border-ink); border-radius: var(--radius-sm); }
.hairline-top { border-top: 2px solid var(--border-ink); }
.hairline-bottom { border-bottom: 2px solid var(--border-ink); }

/* ---------- Header ---------- */
.site-header { background: rgba(255, 248, 240, 0.92); backdrop-filter: blur(10px); border-bottom: 2px solid var(--border-ink); }
.logo-mark { width: 40px; height: 40px; background: var(--cyan-bright); border: 2px solid var(--border-ink); border-radius: 11px; display: flex; align-items: center; justify-content: center; color: var(--border-ink); flex-shrink: 0; transform: rotate(-5deg); box-shadow: 2px 2px 0 var(--border-ink); }
.nav-link { color: var(--muted); font-weight: 600; font-size: 0.925rem; transition: color 0.15s ease; position: relative; }
.nav-link:hover, .nav-link.active { color: var(--paper); }
.nav-link.active::after { content: ''; position: absolute; left: 0; right: 0; bottom: -6px; height: 4px; background: var(--magenta); border-radius: 4px; }

/* ---------- Sidebar (mobile) ---------- */
.sidebar { transform: translateX(100%); transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1); background: var(--surface); border-left: 2px solid var(--border-ink); }
.sidebar.open { transform: translateX(0); }
.sidebar-overlay { opacity: 0; pointer-events: none; transition: opacity 0.3s ease; background: rgba(22,22,29,0.45); }
.sidebar-overlay.open { opacity: 1; pointer-events: all; }
.sidebar-link { color: var(--muted); font-weight: 600; transition: background 0.15s ease, color 0.15s ease; border-radius: var(--radius-sm); }
.sidebar-link:hover, .sidebar-link.active { background: var(--surface-2); color: var(--paper); }
.sidebar-link.active { color: var(--magenta); }

/* ---------- Viewfinder corners ---------- */
.viewfinder { position: relative; }
.viewfinder::before, .viewfinder::after, .viewfinder .vf-tl, .viewfinder .vf-tr, .viewfinder .vf-bl, .viewfinder .vf-br { content: ''; position: absolute; width: 16px; height: 16px; border-color: var(--magenta); opacity: 0; transition: opacity 0.2s ease, transform 0.2s ease; pointer-events: none; }
.viewfinder::before { top: -2px; left: -2px; border-top: 3px solid; border-left: 3px solid; border-top-left-radius: 8px; }
.viewfinder::after { top: -2px; right: -2px; border-top: 3px solid; border-right: 3px solid; border-top-right-radius: 8px; }
.viewfinder .vf-bl { bottom: -2px; left: -2px; border-bottom: 3px solid var(--magenta); border-left: 3px solid var(--magenta); border-bottom-left-radius: 8px; }
.viewfinder .vf-br { bottom: -2px; right: -2px; border-bottom: 3px solid var(--magenta); border-right: 3px solid var(--magenta); border-bottom-right-radius: 8px; }
.viewfinder:focus-within::before, .viewfinder:focus-within::after, .viewfinder:focus-within .vf-bl, .viewfinder:focus-within .vf-br { opacity: 1; }
.viewfinder:focus-within::before { transform: translate(-4px, -4px); }
.viewfinder:focus-within::after { transform: translate(4px, -4px); }
.viewfinder:focus-within .vf-bl { transform: translate(-4px, 4px); }
.viewfinder:focus-within .vf-br { transform: translate(4px, 4px); }

/* ---------- Chromatic split heading accent ---------- */
.split-text { position: relative; display: inline-block; color: var(--paper); }
.split-text::before, .split-text::after { content: attr(data-text); position: absolute; top: 0; left: 0; width: 100%; opacity: 0.5; z-index: -1; }
.split-text::before { color: var(--cyan-bright); transform: translate(3px, 2px); }
.split-text::after { color: var(--magenta); transform: translate(-3px, -2px); }

/* ---------- URL input ---------- */
.url-field { background: var(--surface); border: 2px solid var(--border-ink); border-radius: var(--radius-md); transition: box-shadow 0.15s ease; }
.url-field:focus-within { box-shadow: 4px 4px 0 var(--magenta); }
.url-field input { background: transparent; border: none; outline: none; color: var(--paper); font-size: 1rem; width: 100%; }
.url-field input::placeholder { color: var(--muted-2); }

/* ---------- Buttons ---------- */
.btn-primary { background: var(--magenta); color: #fff; font-weight: 700; border: 2px solid var(--border-ink); border-radius: var(--radius-sm); box-shadow: var(--shadow-pop-sm); transition: transform 0.12s ease, box-shadow 0.12s ease, filter 0.12s ease; }
.btn-primary:hover { filter: brightness(1.06); transform: translate(-1px, -1px); box-shadow: 4px 4px 0 var(--border-ink); }
.btn-primary:active { transform: translate(2px, 2px); box-shadow: 1px 1px 0 var(--border-ink); }
.btn-primary:disabled { opacity: 0.6; cursor: not-allowed; }
.btn-secondary { background: var(--surface); color: var(--paper); border: 2px solid var(--border-ink); font-weight: 600; border-radius: var(--radius-sm); box-shadow: var(--shadow-pop-sm); transition: transform 0.12s ease, box-shadow 0.12s ease, background 0.12s ease; }
.btn-secondary:hover { background: var(--surface-2); transform: translate(-1px, -1px); box-shadow: 4px 4px 0 var(--border-ink); }
.btn-secondary:active { transform: translate(2px, 2px); box-shadow: 1px 1px 0 var(--border-ink); }
.btn-secondary:disabled { opacity: 0.6; cursor: not-allowed; }
.btn-ghost { color: var(--muted); transition: color 0.15s ease; }
.btn-ghost:hover { color: var(--paper); }

/* ---------- Mode tabs / chips / marquee (new) ---------- */
.mode-tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; background: var(--surface-2); border: 2px solid var(--border-ink); border-radius: var(--radius-md); padding: 6px; }
.mode-tab { padding: 12px 8px; border-radius: var(--radius-sm); font-weight: 700; font-size: 0.95rem; color: var(--muted); border: 2px solid transparent; display: flex; align-items: center; justify-content: center; gap: 8px; transition: all 0.15s ease; background: transparent; cursor: pointer; }
.mode-tab.active { background: var(--surface); color: var(--paper); border-color: var(--border-ink); box-shadow: var(--shadow-pop-sm); }
.chip { display: inline-flex; align-items: center; gap: 6px; background: var(--yellow); border: 2px solid var(--border-ink); color: var(--paper); font-weight: 700; font-size: 0.78rem; letter-spacing: 0.05em; padding: 6px 14px; border-radius: 999px; box-shadow: var(--shadow-pop-sm); transform: rotate(-1.5deg); }
.marquee-wrap { background: var(--border-ink); color: #fff; overflow: hidden; border-top: 2px solid var(--border-ink); border-bottom: 2px solid var(--border-ink); transform: rotate(-1deg) scale(1.02); }
.marquee { display: flex; gap: 0; white-space: nowrap; animation: marquee 22s linear infinite; font-family: var(--font-display); font-weight: 700; letter-spacing: 0.06em; padding: 10px 0; font-size: 0.9rem; }
.marquee span { padding: 0 18px; }
.marquee .dot-pink { color: var(--magenta); } .marquee .dot-cyan { color: var(--cyan-bright); }
@keyframes marquee { to { transform: translateX(-50%); } }

/* ---------- User video results grid (new) ---------- */
.video-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; }
@media (min-width: 768px) { .video-grid { grid-template-columns: repeat(3, 1fr); } }
.video-card { background: var(--surface); border: 2px solid var(--border-ink); border-radius: var(--radius-sm); overflow: hidden; box-shadow: var(--shadow-pop-sm); transition: transform 0.12s ease; }
.video-card:hover { transform: translate(-1px, -1px); }
.video-card .thumb { position: relative; aspect-ratio: 3/4; background: var(--surface-3); overflow: hidden; }
.video-card .thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
.video-card .duration { position: absolute; bottom: 8px; right: 8px; background: var(--border-ink); color: #fff; font-family: var(--font-mono); font-size: 0.7rem; font-weight: 700; padding: 3px 8px; border-radius: 999px; }
.video-card .views { position: absolute; bottom: 8px; left: 8px; background: var(--yellow); border: 1.5px solid var(--border-ink); color: var(--paper); font-size: 0.7rem; font-weight: 700; padding: 3px 8px; border-radius: 999px; }
.video-card .vtitle { font-size: 0.82rem; font-weight: 600; line-height: 1.35; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.video-card .dl-btn { width: 100%; background: var(--magenta); color: #fff; font-weight: 700; font-size: 0.85rem; padding: 9px; border-top: 2px solid var(--border-ink); display: flex; align-items: center; justify-content: center; gap: 6px; cursor: pointer; }
.video-card .dl-btn:hover { filter: brightness(1.08); }
select.pop-select { background: var(--surface); border: 2px solid var(--border-ink); border-radius: var(--radius-sm); padding: 10px 12px; font-weight: 600; color: var(--paper); outline: none; }

/* ---------- Media frame ---------- */
.media-frame { background: #000; border-radius: var(--radius-frame); border: 2px solid var(--border-ink); box-shadow: var(--shadow-pop); overflow: hidden; position: relative; }
.media-frame .frame-bar { height: 22px; display: flex; align-items: center; justify-content: center; background: #000; }
.media-frame .frame-bar .notch { width: 46px; height: 5px; border-radius: 4px; background: #333; }
.video-content, .photo-gallery { position: relative; width: 100%; height: 460px; background: #000; overflow: hidden; }
.thumbnail-container { position: absolute; inset: 0; cursor: pointer; z-index: 2; transition: opacity 0.35s ease; }
.thumbnail-container img { width: 100%; height: 100%; object-fit: cover; }
.video-player { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; background: #000; z-index: 1; opacity: 0; transition: opacity 0.35s ease; }
.video-player.playing { opacity: 1; z-index: 3; }
.play-icon { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 72px; height: 72px; background: var(--magenta); border: 2px solid var(--border-ink); border-radius: 50%; display: flex; align-items: center; justify-content: center; z-index: 4; box-shadow: 4px 4px 0 var(--border-ink); transition: transform 0.2s ease; }
.play-icon:hover { transform: translate(-50%, -50%) scale(1.06); }
.play-icon i { font-size: 1.9rem; color: #fff; margin-left: 4px; }
.photo-slider { display: flex; transition: transform 0.4s cubic-bezier(0.4,0,0.2,1); height: 100%; }
.photo-slide { min-width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; background: #000; }
.photo-slide img { max-width: 100%; max-height: 100%; object-fit: contain; }
.photo-nav { position: absolute; top: 50%; transform: translateY(-50%); background: var(--surface); border: 2px solid var(--border-ink); width: 42px; height: 42px; border-radius: 50%; display: flex; align-items: center; justify-content: center; cursor: pointer; z-index: 10; color: var(--paper); box-shadow: var(--shadow-pop-sm); }
.photo-nav.prev { left: 14px; } .photo-nav.next { right: 14px; }
.photo-nav:disabled { opacity: 0.35; cursor: not-allowed; }
.photo-indicators { position: absolute; bottom: 16px; left: 50%; transform: translateX(-50%); display: flex; gap: 6px; z-index: 10; }
.photo-indicator { width: 6px; height: 6px; border-radius: 50%; background: rgba(255,255,255,0.45); transition: all 0.2s ease; cursor: pointer; }
.photo-indicator.active { background: var(--cyan-bright); width: 18px; border-radius: 3px; }

/* ---------- Author / stats ---------- */
.author-avatar { width: 56px; height: 56px; border-radius: 50%; padding: 2px; background: conic-gradient(from 180deg, var(--magenta), var(--cyan-bright), var(--magenta)); flex-shrink: 0; }
.author-avatar-inner { width: 100%; height: 100%; border-radius: 50%; object-fit: cover; border: 2px solid #fff; }
.stats-row { display: grid; grid-template-columns: repeat(4, 1fr); border: 2px solid var(--border-ink); border-radius: var(--radius-sm); overflow: hidden; background: var(--surface-2); }
.stat-cell { padding: 0.85rem 0.25rem; text-align: center; border-left: 1.5px solid var(--border-ink); }
.stat-cell:first-child { border-left: none; }
.stat-cell .count { font-family: var(--font-mono); font-weight: 700; font-size: 0.95rem; color: var(--paper); }
.stat-cell .label { font-size: 0.7rem; color: var(--muted); margin-top: 2px; text-transform: uppercase; letter-spacing: 0.04em; }
.description { display: -webkit-box; -webkit-line-clamp: 4; -webkit-box-orient: vertical; overflow: hidden; line-height: 1.6; color: var(--muted); }
.description.expanded { -webkit-line-clamp: unset; overflow: visible; }
.read-more-btn { color: var(--magenta-dim); font-weight: 700; cursor: pointer; margin-top: 8px; display: inline-block; font-size: 0.85rem; }
.loading-ring { border: 3px solid var(--surface-3); border-top-color: var(--magenta); border-radius: 50%; width: 44px; height: 44px; animation: spin 0.8s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }

/* ---------- Steps / features ---------- */
.step-num { font-family: var(--font-mono); font-weight: 700; color: var(--paper); background: var(--yellow); font-size: 0.9rem; border: 2px solid var(--border-ink); width: 30px; height: 30px; border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0; box-shadow: 2px 2px 0 var(--border-ink); }
.icon-chip { width: 46px; height: 46px; border: 2px solid var(--border-ink); border-radius: 13px; display: inline-flex; align-items: center; justify-content: center; box-shadow: var(--shadow-pop-sm); }
.icon-chip.pink { background: var(--magenta); color: #fff; }
.icon-chip.cyan { background: var(--cyan-bright); color: var(--paper); }
.icon-chip.yellow { background: var(--yellow); color: var(--paper); }

/* ---------- Footer ---------- */
.site-footer { background: var(--surface); border-top: 2px solid var(--border-ink); }
.footer-link { color: var(--muted); font-weight: 500; transition: color 0.15s ease; }
.footer-link:hover { color: var(--magenta-dim); }
.social-icon { width: 38px; height: 38px; border: 2px solid var(--border-ink); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: var(--muted); background: var(--surface); transition: all 0.15s ease; }
.social-icon:hover { color: var(--paper); background: var(--yellow); }

/* ---------- Toast ---------- */
.toast { position: fixed; top: 16px; left: 50%; transform: translateX(-50%); z-index: 60; padding: 12px 20px; border-radius: var(--radius-sm); font-weight: 700; font-size: 0.9rem; border: 2px solid var(--border-ink); box-shadow: var(--shadow-pop-sm); background: var(--surface); color: var(--paper); }
.toast.success { background: var(--cyan-bright); }
.toast.error { background: var(--magenta); color: #fff; }

a:focus-visible, button:focus-visible, input:focus-visible, textarea:focus-visible, select:focus-visible { outline: 3px solid var(--cyan); outline-offset: 2px; }

@media (max-width: 768px) {
  .video-content, .photo-gallery { height: 360px; }
  .play-icon { width: 60px; height: 60px; }
  .play-icon i { font-size: 1.6rem; }
  .surface { box-shadow: 4px 4px 0 var(--border-ink); }
}

/* ---------- Logo image + More Downloaders dock ---------- */
.logo-img { width: 40px; height: 40px; border-radius: 11px; border: 2px solid var(--border-ink); box-shadow: 2px 2px 0 var(--border-ink); display: block; }
.logo-word { font-family: var(--font-display); font-weight: 800; letter-spacing: -0.02em; line-height: 1; }
.logo-word .tk { color: var(--magenta); }
.dock-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; }
@media (min-width: 768px) { .dock-grid { grid-template-columns: repeat(4, 1fr); } }
.dock-tile { background: var(--surface); border: 2px solid var(--border-ink); border-radius: var(--radius-md); box-shadow: var(--shadow-pop-sm); padding: 18px 12px; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 8px; transition: transform 0.12s ease, box-shadow 0.12s ease; }
a.dock-tile:hover { transform: translate(-1px, -1px); box-shadow: 4px 4px 0 var(--border-ink); }
.dock-tile .dicon { width: 48px; height: 48px; border: 2px solid var(--border-ink); border-radius: 14px; display: flex; align-items: center; justify-content: center; font-size: 1.5rem; box-shadow: var(--shadow-pop-sm); }
.dock-tile .dname { font-family: var(--font-display); font-weight: 800; font-size: 0.98rem; }
.dock-tile .ddesc { font-size: 0.75rem; color: var(--muted); font-weight: 600; }
.dock-tile.here { background: var(--surface-2); }
.dock-tile .here-badge { background: var(--yellow); border: 1.5px solid var(--border-ink); font-size: 0.65rem; font-weight: 800; letter-spacing: 0.05em; padding: 2px 9px; border-radius: 999px; }
.dev-photo { width: 84px; height: 84px; border-radius: 50%; object-fit: cover; border: 2px solid var(--border-ink); box-shadow: var(--shadow-pop-sm); flex-shrink: 0; }
/* ============================================================
   sa-anim-r3 — Motion graphics + desktop polish (2026-12-16)
   Flat colour stripes, sticker pops, overshoot reveals.
   Library-free. prefers-reduced-motion respected below.
   ============================================================ */

/* Flat paper (dot-grid removed per design rule) + solid header (no glass) */
body { background-image: none; }
.site-header { background: var(--ink); backdrop-filter: none; }

/* ---------- Intro colour-stripe wipe ---------- */
.sa-intro { position: fixed; inset: 0; z-index: 90; pointer-events: none; display: flex; }
.sa-intro span { flex: 1; transform-origin: top; animation: saStripeOut 0.65s cubic-bezier(0.7, 0, 0.2, 1) forwards; }
.sa-intro span:nth-child(1) { background: var(--magenta); animation-delay: 0.05s; }
.sa-intro span:nth-child(2) { background: var(--yellow); animation-delay: 0.16s; }
.sa-intro span:nth-child(3) { background: var(--cyan-bright); animation-delay: 0.27s; }
.sa-intro span:nth-child(4) { background: var(--border-ink); animation-delay: 0.38s; }
@keyframes saStripeOut { to { transform: scaleY(0); } }

/* ---------- Scroll progress ---------- */
.sa-progress { position: fixed; top: 0; left: 0; height: 4px; width: 0; background: var(--magenta); z-index: 80; }

/* ---------- Header / logo / nav ---------- */
@keyframes saHeaderIn { from { transform: translateY(-110%); } to { transform: translateY(0); } }
.site-header { animation: saHeaderIn 0.55s cubic-bezier(0.34, 1.4, 0.64, 1) 0.25s backwards; }
@keyframes saLogoPop { 0% { transform: scale(0) rotate(-24deg); } 70% { transform: scale(1.18) rotate(6deg); } 100% { transform: scale(1) rotate(0); } }
.logo-img { animation: saLogoPop 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) 0.45s backwards; }
.nav-link::before { content: ''; position: absolute; left: 0; right: 0; bottom: -6px; height: 4px; background: var(--yellow); border-radius: 4px; transform: scaleX(0); transform-origin: left; transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1); }
.nav-link:hover::before { transform: scaleX(1); }

/* ---------- Reveal system (JS adds .sa-rv, IO adds .sa-in) ---------- */
.sa-rv { opacity: 0; transform: translateY(56px) scale(0.96); transition: opacity 0.55s ease, transform 0.7s cubic-bezier(0.34, 1.45, 0.64, 1); transition-delay: var(--d, 0ms); will-change: transform, opacity; }
.sa-rv.sa-l { transform: translateX(-64px) rotate(-1.2deg); }
.sa-rv.sa-rr { transform: translateX(64px) rotate(1.2deg); }
.sa-rv.sa-pop { transform: scale(0.7) rotate(-3deg); }
.sa-rv.sa-in { opacity: 1; transform: none; }

/* Sticker children pop when their card lands */
@keyframes saStickerPop { 0% { transform: scale(0) rotate(-16deg); } 70% { transform: scale(1.25) rotate(5deg); } 100% { transform: scale(1) rotate(0); } }
.sa-in .step-num, .sa-in .icon-chip, .sa-in .dicon, .sa-in .here-badge, .sa-in .dev-photo { animation: saStickerPop 0.55s cubic-bezier(0.34, 1.56, 0.64, 1) backwards; animation-delay: calc(var(--d, 0ms) + 180ms); }

/* ---------- Hero ---------- */
.chip { animation: saStickerPop 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) 0.55s backwards, saBob 2.6s ease-in-out 1.4s infinite; }
@keyframes saBob { 0%, 100% { transform: rotate(-1.5deg) translateY(0); } 50% { transform: rotate(-1.5deg) translateY(-5px); } }
h1 .split-text { width: fit-content; margin-inline: auto; }
h1 .split-text, h1.split-text { background-image: linear-gradient(var(--yellow), var(--yellow)); background-repeat: no-repeat; background-position: 0 92%; background-size: 0% 0.18em; animation: saHighlight 0.7s cubic-bezier(0.7, 0, 0.2, 1) 1.05s forwards; padding: 0 0.08em; }
@keyframes saHighlight { to { background-size: 100% 0.18em; } }

/* Section titles: underline wipe */
h2.sa-rv::after { content: ''; display: block; width: 76px; height: 6px; margin: 12px auto 0; background: var(--magenta); border-radius: 6px; transform: scaleX(0); transform-origin: left; transition: transform 0.6s cubic-bezier(0.7, 0, 0.2, 1); transition-delay: calc(var(--d, 0ms) + 250ms); }
h2.sa-rv.sa-in::after { transform: scaleX(1); }
h2.sa-rv.text-left::after, .text-left h2.sa-rv::after { margin-left: 0; }

/* ---------- Marquee ticker ---------- */
@keyframes saMarqueeIn { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0 0 0 0); } }
.marquee-wrap { animation: saMarqueeIn 0.8s cubic-bezier(0.7, 0, 0.2, 1) 0.75s backwards; }
.marquee { animation-duration: 15s; }
.marquee-wrap:hover .marquee { animation-play-state: paused; }

/* ---------- Buttons: shine sweep + squash ---------- */
.btn-primary { position: relative; overflow: hidden; }
.btn-primary::after { content: ''; position: absolute; top: 0; bottom: 0; left: -80%; width: 45%; background: rgba(255, 255, 255, 0.35); transform: skewX(-20deg); animation: saShine 2.8s ease-in-out infinite; pointer-events: none; }
@keyframes saShine { 0%, 55% { left: -80%; } 85%, 100% { left: 130%; } }
.mode-tab:active, .btn-secondary:active { transform: scale(0.96); }
.mode-tab.active { animation: saTabPop 0.35s cubic-bezier(0.34, 1.56, 0.64, 1); }
@keyframes saTabPop { 0% { transform: scale(0.92); } 60% { transform: scale(1.04); } 100% { transform: scale(1); } }
a.dock-tile:hover { transform: translate(-2px, -3px) rotate(-0.6deg); box-shadow: 6px 6px 0 var(--border-ink); }

/* ---------- Dynamic results / cards / toast / error ---------- */
@keyframes saCardIn { 0% { opacity: 0; transform: translateY(44px) scale(0.92) rotate(-1deg); } 100% { opacity: 1; transform: none; } }
.video-card.sa-card-in { animation: saCardIn 0.55s cubic-bezier(0.34, 1.45, 0.64, 1) backwards; animation-delay: var(--d, 0ms); }
#qualityButtons > button { animation: saCardIn 0.5s cubic-bezier(0.34, 1.45, 0.64, 1) backwards; }
#qualityButtons > button:nth-child(2) { animation-delay: 90ms; }
#qualityButtons > button:nth-child(3) { animation-delay: 180ms; }
#results:not(.hidden) > div { animation: saCardIn 0.6s cubic-bezier(0.34, 1.35, 0.64, 1) backwards; }
.toast { animation: saToastIn 0.45s cubic-bezier(0.34, 1.56, 0.64, 1) backwards; }
@keyframes saToastIn { from { opacity: 0; transform: translate(-50%, -26px) scale(0.85); } to { opacity: 1; transform: translate(-50%, 0) scale(1); } }
#error:not(.hidden) { animation: saShake 0.45s ease; }
@keyframes saShake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-7px); } 55% { transform: translateX(6px); } 80% { transform: translateX(-3px); } }
.play-icon { animation: saPlayPulse 1.8s ease-in-out infinite; }
@keyframes saPlayPulse { 0%, 100% { box-shadow: 4px 4px 0 var(--border-ink); } 50% { box-shadow: 7px 7px 0 var(--border-ink); } }

/* ---------- Desktop polish (phone layout untouched) ---------- */
@media (min-width: 1024px) {
  .container.sa-shell { max-width: 64rem; }
  h1.font-display { font-size: 4.6rem; line-height: 1.02; }
  h2.font-display { font-size: 2.4rem; }
  .sa-tool { padding: 2.5rem; }
  .video-grid { grid-template-columns: repeat(4, 1fr); }
  .video-content, .photo-gallery { height: 540px; }
  .dock-tile { padding: 26px 14px; }
  .dock-tile .dicon { width: 58px; height: 58px; font-size: 1.8rem; }
  .nav-link { font-size: 1rem; }
  .logo-word { font-size: 1.35rem; }
}
@media (min-width: 1440px) {
  h1.font-display { font-size: 5rem; }
}

/* ---------- Reduced motion ---------- */
@media (prefers-reduced-motion: reduce) {
  .sa-intro, .sa-progress { display: none !important; }
  .sa-rv { opacity: 1 !important; transform: none !important; transition: none !important; }
  .chip, .btn-primary::after, .play-icon, .marquee { animation: none !important; }
  h1 .split-text { background-size: 100% 0.18em; animation: none; }
}

/* sa-transitions-r4 (2026-12-16): button-to-progress, skeleton handoff, tab pill glide.
   Visual only; no download/API logic. Flat brand colours, reduced-motion respected. */
.sa-r4-busy{background-image:linear-gradient(#C2185B,#C2185B);background-repeat:no-repeat;background-position:left center;background-size:0% 100%;animation:sa-r4-fill 3.2s cubic-bezier(.22,.61,.36,1) forwards}
@keyframes sa-r4-fill{0%{background-size:0% 100%}55%{background-size:68% 100%}100%{background-size:92% 100%}}
.sa-r4-progress-real{background-image:linear-gradient(rgba(46,27,51,.30),rgba(46,27,51,.30));background-repeat:no-repeat;background-position:left center;background-size:var(--sa-r4-p,0%) 100%;transition:background-size .45s cubic-bezier(.22,1,.36,1)}
.sa-r4-skel{border-radius:12px;background:linear-gradient(100deg,#F3E7D3 40%,#FFF6E6 50%,#F3E7D3 60%);background-size:200% 100%;animation:sa-r4-shimmer 1.3s linear infinite}
@keyframes sa-r4-shimmer{from{background-position:180% 0}to{background-position:-20% 0}}
.sa-r4-handoff{animation:sa-r4-handoff .6s cubic-bezier(.22,1,.36,1) both}
@keyframes sa-r4-handoff{from{opacity:0;transform:translateY(18px) scale(.985);clip-path:inset(0 0 14% 0 round 14px)}to{opacity:1;transform:none;clip-path:inset(0 0 0 0 round 14px)}}
.sa-r4-tabs{position:relative}
.sa-r4-pill{position:absolute;z-index:0;pointer-events:none;border-radius:10px;background:#FF2E7E;border:2px solid #2E1B33;box-shadow:2px 2px 0 0 #2E1B33;box-sizing:border-box}
.sa-r4-tabs>*:not(.sa-r4-pill){position:relative;z-index:1}
@media (prefers-reduced-motion:reduce){
 .sa-r4-busy,.sa-r4-skel,.sa-r4-handoff{animation:none}
 .sa-r4-progress-real{transition:none}
 .sa-r4-pill{transition:none!important}
}

/* r4 TikTok: pill matches existing active tab (surface on ink), skeleton in loading areas */
.sa-r4-pill{background:var(--surface);border-color:var(--border-ink);box-shadow:var(--shadow-pop-sm);border-radius:var(--radius-sm)}
.sa-r4-tabs .mode-tab.active{background:transparent;border-color:transparent;box-shadow:none;animation:none}
.sa-r4-skeleton{max-width:520px;margin:18px auto 0;text-align:left}

/* Visitor counter pill (footer) */
.sa-visitor-pill{display:inline-flex;align-items:center;gap:6px;max-width:100%;white-space:nowrap;background:var(--surface-2);border:2px solid var(--border-ink);border-radius:999px;box-shadow:var(--shadow-pop-sm);padding:6px 14px;font-size:.875rem;font-weight:700;color:var(--paper)}
.sa-visitor-pill[hidden]{display:none!important}
.sa-visitor-pill b{color:var(--magenta-dim);font-variant-numeric:tabular-nums}
`;
const SITE_JS   = `// Shared site behavior: mobile sidebar toggle + active nav state
function toggleSidebar() {
  const sidebar = document.querySelector('.sidebar');
  const overlay = document.querySelector('.sidebar-overlay');
  sidebar.classList.toggle('open');
  overlay.classList.toggle('open');
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.sidebar a').forEach(link => {
    link.addEventListener('click', () => toggleSidebar());
  });

  // Close sidebar on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const sidebar = document.querySelector('.sidebar');
      if (sidebar && sidebar.classList.contains('open')) toggleSidebar();
    }
  });
});

// sa-anim-r3 — motion graphics (2026-12-16). Animation only; no download logic.
(function () {
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Intro stripes cleanup + scroll progress bar
  var intro = document.querySelector('.sa-intro');
  if (intro) setTimeout(function () { intro.remove(); }, reduced ? 0 : 1300);
  if (!reduced) {
    var bar = document.createElement('div');
    bar.className = 'sa-progress';
    document.body.appendChild(bar);
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () {
        var max = document.documentElement.scrollHeight - innerHeight;
        bar.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + '%';
        ticking = false;
      });
    }, { passive: true });
  }

  // Reveal tagging: hero first (staggered on load), then cards/sections on scroll.
  function tag(el, variant, delay) {
    if (!el || el.classList.contains('sa-rv')) return null;
    el.classList.add('sa-rv');
    if (variant) el.classList.add(variant);
    el.style.setProperty('--d', delay + 'ms');
    return el;
  }
  var heroBits = document.querySelectorAll('section .chip, section h1, section h1 + p');
  heroBits.forEach(function (el, i) { tag(el, i === 0 ? 'sa-pop' : '', 450 + i * 160); });

  var groups = [
    'section h2',
    '.mode-tabs',
    '#linkPanel, #userPanel',
    'section .grid > .surface',
    '.dock-tile',
    '.dev-photo'
  ];
  var seen = new Set();
  groups.forEach(function (sel) {
    document.querySelectorAll(sel).forEach(function (el) {
      if (seen.has(el)) return; seen.add(el);
      var sibs = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
      var variant = el.classList.contains('dock-tile') ? 'sa-pop' : (sibs % 3 === 0 ? 'sa-l' : (sibs % 3 === 2 ? 'sa-rr' : ''));
      tag(el, variant, Math.min(sibs, 5) * 110);
    });
  });
  // Developer card + footer blocks
  document.querySelectorAll('.dev-photo').forEach(function (img) {
    var card = img.closest('.surface'); if (card) tag(card, 'sa-l', 0);
  });
  document.querySelectorAll('.site-footer .grid > div').forEach(function (el, i) {
    tag(el, '', i * 110);
  });
  // Tool card overshoot slide-up on load
  var tool = document.querySelector('.sa-tool');
  if (tool) tag(tool, '', 700);

  var reveals = document.querySelectorAll('.sa-rv');
  if (reduced || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('sa-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('sa-in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
    // Safety: never leave anything hidden
    setTimeout(function () {
      reveals.forEach(function (el) { el.classList.add('sa-in'); });
    }, 6000);
  }

  // User-video cards: staggered entrance when results render (real data, untouched)
  var userResults = document.getElementById('userResults');
  if (userResults && !reduced) {
    new MutationObserver(function () {
      userResults.querySelectorAll('.video-card:not(.sa-card-in)').forEach(function (card, i) {
        card.style.setProperty('--d', Math.min(i, 11) * 70 + 'ms');
        card.classList.add('sa-card-in');
      });
    }).observe(userResults, { childList: true, subtree: true });
  }

  // Result stats count-up on the real numbers the API returned (format preserved)
  var results = document.getElementById('results');
  if (results && !reduced) {
    var countedFor = '';
    new MutationObserver(function () {
      if (results.classList.contains('hidden')) return;
      var key = ['likesCount', 'commentsCount', 'viewsCount', 'sharesCount']
        .map(function (id) { var n = document.getElementById(id); return n ? n.textContent : ''; }).join('|');
      if (!key || key === countedFor) return;
      countedFor = key;
      ['likesCount', 'commentsCount', 'viewsCount', 'sharesCount'].forEach(function (id, idx) {
        var el = document.getElementById(id); if (!el) return;
        var m = String(el.textContent).trim().match(/^([\d,]*\.?\d+)\s*([KMB]?)$/i);
        if (!m) return;
        var target = parseFloat(m[1].replace(/,/g, ''));
        var suffix = m[2] || '';
        var decimals = (m[1].split('.')[1] || '').length;
        if (!isFinite(target) || target <= 0) return;
        var start = null, dur = 1100;
        setTimeout(function () {
          function step(ts) {
            if (!start) start = ts;
            var p = Math.min((ts - start) / dur, 1);
            var eased = 1 - Math.pow(1 - p, 3);
            var val = target * eased;
            el.textContent = (decimals ? val.toFixed(decimals)
              : Math.round(val).toLocaleString('en-US')) + suffix;
            if (p < 1) requestAnimationFrame(step);
            else el.textContent = m[1] + suffix;
          }
          requestAnimationFrame(step);
        }, idx * 120);
      });
    }).observe(results, { attributes: true, attributeFilter: ['class'] });
  }
})();

/* sa-transitions-r4: tab pill glide (front edge first) + button-to-progress.
   Observes existing active/disabled state only; download logic untouched. */
(function(){
  var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function pillify(container,btnSel){
    if(!container)return;
    var pill=document.createElement('span');pill.className='sa-r4-pill';pill.setAttribute('aria-hidden','true');
    container.classList.add('sa-r4-tabs');container.insertBefore(pill,container.firstChild);
    var cur=null;
    function place(animate){
      var active=container.querySelector(btnSel+'.active');if(!active)return;
      var x=active.offsetLeft,y=active.offsetTop,w=active.offsetWidth,h=active.offsetHeight;
      if(animate&&cur&&!reduced){
        var right=x>cur.x,front='cubic-bezier(.22,1,.36,1)';
        pill.style.transition=right?
          'width .30s '+front+',left .48s '+front+' .07s,top .42s '+front+',height .42s '+front:
          'left .30s '+front+',width .48s '+front+' .07s,top .42s '+front+',height .42s '+front;
      }else{pill.style.transition='none';}
      pill.style.left=x+'px';pill.style.top=y+'px';pill.style.width=w+'px';pill.style.height=h+'px';
      cur={x:x,y:y};
    }
    place(false);
    container.querySelectorAll(btnSel).forEach(function(b){
      new MutationObserver(function(){place(true);}).observe(b,{attributes:true,attributeFilter:['class']});
    });
    var t;window.addEventListener('resize',function(){clearTimeout(t);t=setTimeout(function(){place(false);},120);});
    if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){place(false);});
  }
  function busyWatch(btn){
    if(!btn)return;
    function sync(){btn.classList.toggle('sa-r4-busy',!!btn.disabled);}
    new MutationObserver(sync).observe(btn,{attributes:true,attributeFilter:['disabled']});sync();
  }
  window.__saR4={pillify:pillify,busyWatch:busyWatch,reduced:reduced};
})();

(function(){
  var r=window.__saR4;if(!r)return;
  function init(){
    r.pillify(document.querySelector('.mode-tabs'),'.mode-tab');
    r.busyWatch(document.getElementById('downloadBtn'));
    r.busyWatch(document.getElementById('userSearchBtn'));
    // Skeleton handoff: result-shaped shimmer inside existing loading areas
    ['loading','userLoading'].forEach(function(id){
      var box=document.getElementById(id);if(!box||box.querySelector('.sa-r4-skeleton'))return;
      var sk=document.createElement('div');sk.className='sa-r4-skeleton';sk.setAttribute('aria-hidden','true');
      sk.innerHTML='<div class="sa-r4-skel" style="height:150px;margin-bottom:12px"></div><div class="sa-r4-skel" style="height:16px;width:60%;margin-bottom:12px"></div><div class="sa-r4-skel" style="height:48px"></div>';
      box.appendChild(sk);
    });
    ['results','userResults'].forEach(function(id){
      var el=document.getElementById(id);if(!el)return;
      new MutationObserver(function(){
        if(!el.classList.contains('hidden')&&el.children.length){
          el.classList.remove('sa-r4-handoff');void el.offsetWidth;el.classList.add('sa-r4-handoff');
        }
      }).observe(el,{attributes:true,attributeFilter:['class'],childList:true});
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

/* Visitor counter: total pill in footer.
   No backend of our own: counts live in the free Abacus counter API.
   Counted once per device (localStorage flag): first visit /hit, later /get.
   If the API is unreachable the pill simply stays hidden. Never faked. */
(function(){
  "use strict";
  var pill=document.getElementById("saVisitorPill");
  var el=document.getElementById("saVisitorCount");
  if(!pill||!el) return;
  var NS="sa-tiktok-downloader-20261225";
  var KEY="sa_tiktok_visitor_counted";
  var DIG=["০","১","২","৩","৪","৫","৬","৭","৮","৯"];
  function bn(n){return String(n).replace(/[0-9]/g,function(d){return DIG[+d];});}
  function lsGet(k){try{return localStorage.getItem(k);}catch(e){return null;}}
  function lsSet(k,v){try{localStorage.setItem(k,v);}catch(e){}}
  var counted=lsGet(KEY)==="1";
  var ctl=("AbortController" in window)?new AbortController():null;
  var t=ctl?setTimeout(function(){ctl.abort();},4500):0;
  fetch("https://abacus.jasoncameron.dev"+(counted?"/get/":"/hit/")+NS+"/total-visitors",{cache:"no-store",signal:ctl?ctl.signal:undefined})
    .then(function(r){clearTimeout(t);if(!r.ok)throw new Error(r.status);return r.json();})
    .then(function(j){
      if(!j||typeof j.value!=="number"||j.value<1)throw new Error("bad");
      if(!counted)lsSet(KEY,"1");
      var target=j.value;
      pill.hidden=false;
      if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){el.textContent=bn(target);return;}
      var start=null,dur=900;
      function step(ts){
        if(!start)start=ts;
        var p=Math.min((ts-start)/dur,1);
        el.textContent=bn(Math.round(target*(1-Math.pow(1-p,3))));
        if(p<1)requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    })
    .catch(function(){clearTimeout(t);/* stay hidden */});
})();

`;

app.get('/assets/css/theme.css', (req, res) => {
    res.setHeader('Content-Type', 'text/css; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.send(THEME_CSS);
});

app.get('/assets/js/site.js', (req, res) => {
    res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.send(SITE_JS);
});
// ────────────────────────────────────────────────────────────────────────────


// 150+ User Agents for maximum success
const userAgents = [
    // Mobile User Agents (50)
    'Mozilla/5.0 (iPhone; CPU iPhone OS 16_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.6 Mobile/15E148 Safari/604.1',
    'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
    'Mozilla/5.0 (iPhone; CPU iPhone OS 17_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.1 Mobile/15E148 Safari/604.1',
    'Mozilla/5.0 (iPhone14,3; U; CPU iPhone OS 15_0 like Mac OS X) AppleWebKit/602.1.50 (KHTML, like Gecko) Version/15.0 Mobile/19A346 Safari/602.1',
    'Mozilla/5.0 (iPhone14,6; U; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.0 Mobile/15E148 Safari/604.1',
    'Mozilla/5.0 (Linux; Android 13; SM-S918B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36',
    'Mozilla/5.0 (Linux; Android 14; SM-S928B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/118.0.0.0 Mobile Safari/537.36',
    'Mozilla/5.0 (Linux; Android 13; SM-G991B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36',
    'Mozilla/5.0 (Linux; Android 13; SM-G998B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36',
    'Mozilla/5.0 (Linux; Android 12; Pixel 6) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36',
    'Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36',
    'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/118.0.0.0 Mobile Safari/537.36',
    'Mozilla/5.0 (Linux; Android 11; SM-G960F) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36',
    'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36',
    'Mozilla/5.0 (Linux; Android 13; SM-S901B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36',
    'Mozilla/5.0 (Linux; Android 13; SM-F936B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36',
    'Mozilla/5.0 (Linux; Android 13; SM-X800) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Safari/537.36',
    'Mozilla/5.0 (Linux; Android 13; SM-X806B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Safari/537.36',
    'Mozilla/5.0 (Linux; Android 12; SM-T870) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Safari/537.36',
    'Mozilla/5.0 (Linux; Android 11; SM-T500) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Safari/537.36',
    'Mozilla/5.0 (Linux; Android 10; HD1913) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36',
    'Mozilla/5.0 (Linux; Android 13; IN2023) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36',
    'Mozilla/5.0 (Linux; Android 13; CPH2581) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36',
    'Mozilla/5.0 (Linux; Android 13; 22081212UG) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36',
    'Mozilla/5.0 (Linux; Android 13; 23021RAA2Y) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36',
    'Mozilla/5.0 (Linux; Android 13; 2201117TY) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36',
    'Mozilla/5.0 (Linux; Android 13; 2203121C) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36',
    'Mozilla/5.0 (Linux; Android 13; 2107113SG) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36',
    'Mozilla/5.0 (Linux; Android 13; 2201123G) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36',
    'Mozilla/5.0 (Linux; Android 13; 220333QL) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36',
    'Mozilla/5.0 (Linux; Android 13; 22071212AG) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36',
    'Mozilla/5.0 (Linux; Android 13; 2201116SG) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36',
    'Mozilla/5.0 (Linux; Android 13; 22081283G) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36',
    'Mozilla/5.0 (Linux; Android 13; 2201116TI) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36',
    'Mozilla/5.0 (Linux; Android 13; 2203129C) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36',
    'Mozilla/5.0 (Linux; Android 13; 2207122MC) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36',
    'Mozilla/5.0 (Linux; Android 13; 22081212UC) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36',
    'Mozilla/5.0 (Linux; Android 13; 220333QAG) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36',
    'Mozilla/5.0 (Linux; Android 13; 2201122C) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36',
    'Mozilla/5.0 (Linux; Android 13; 2201117TI) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36',
    'Mozilla/5.0 (Linux; Android 13; 22071212AC) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36',
    'Mozilla/5.0 (Linux; Android 13; 2203121C) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36',
    'Mozilla/5.0 (Linux; Android 13; 2201116U) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36',
    'Mozilla/5.0 (Linux; Android 13; 22081283C) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36',
    'Mozilla/5.0 (Linux; Android 13; 220333QNY) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36',
    'Mozilla/5.0 (Linux; Android 13; 22071212AI) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36',
    'Mozilla/5.0 (Linux; Android 13; 2201116SG) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36',
    'Mozilla/5.0 (Linux; Android 13; 22081212UG) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36',
    'Mozilla/5.0 (Linux; Android 13; 220333QAG) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36',
    'Mozilla/5.0 (Linux; Android 13; 2207122MC) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36',

    // Desktop User Agents (50)
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/117.0.0.0 Safari/537.36',
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/118.0.0.0 Safari/537.36',
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36',
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Mozilla/5.0 (Windows NT 11.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/118.0.0.0 Safari/537.36',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/117.0.0.0 Safari/537.36',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/118.0.0.0 Safari/537.36',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 11_0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/118.0.0.0 Safari/537.36',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 12_0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/118.0.0.0 Safari/537.36',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 13_0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/118.0.0.0 Safari/537.36',
    'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/117.0.0.0 Safari/537.36',
    'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/118.0.0.0 Safari/537.36',
    'Mozilla/5.0 (X11; Ubuntu; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/118.0.0.0 Safari/537.36',
    'Mozilla/5.0 (X11; Fedora; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/118.0.0.0 Safari/537.36',
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:109.0) Gecko/20100101 Firefox/118.0',
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:109.0) Gecko/20100101 Firefox/119.0',
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:109.0) Gecko/20100101 Firefox/120.0',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10.15; rv:109.0) Gecko/20100101 Firefox/118.0',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10.15; rv:109.0) Gecko/20100101 Firefox/119.0',
    'Mozilla/5.0 (X11; Linux i686; rv:109.0) Gecko/20100101 Firefox/118.0',
    'Mozilla/5.0 (X11; Linux x86_64; rv:109.0) Gecko/20100101 Firefox/118.0',
    'Mozilla/5.0 (X11; Ubuntu; Linux x86_64; rv:109.0) Gecko/20100101 Firefox/118.0',
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Edge/117.0.2045.47',
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Edge/118.0.2088.76',
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Edge/119.0.2151.72',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Edge/117.0.2045.47',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Edge/118.0.2088.76',
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/117.0.0.0 Safari/537.36 OPR/102.0.0.0',
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/118.0.0.0 Safari/537.36 OPR/103.0.0.0',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/117.0.0.0 Safari/537.36 OPR/102.0.0.0',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/118.0.0.0 Safari/537.36 OPR/103.0.0.0',
    'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/117.0.0.0 Safari/537.36 OPR/102.0.0.0',
    'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/118.0.0.0 Safari/537.36 OPR/103.0.0.0',
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/117.0.0.0 Safari/537.36 Vivaldi/6.1.3035.111',
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/118.0.0.0 Safari/537.36 Vivaldi/6.2.3105.47',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/117.0.0.0 Safari/537.36 Vivaldi/6.1.3035.111',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/118.0.0.0 Safari/537.36 Vivaldi/6.2.3105.47',
    'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/117.0.0.0 Safari/537.36 Vivaldi/6.1.3035.111',
    'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/118.0.0.0 Safari/537.36 Vivaldi/6.2.3105.47',
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/117.0.0.0 Safari/537.36 Whale/3.21.192.22',
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/118.0.0.0 Safari/537.36 Whale/3.22.198.47',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/117.0.0.0 Safari/537.36 Whale/3.21.192.22',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/118.0.0.0 Safari/537.36 Whale/3.22.198.47',
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/117.0.0.0 Safari/537.36 Edg/117.0.2045.47',
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/118.0.0.0 Safari/537.36 Edg/118.0.2088.76',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/117.0.0.0 Safari/537.36 Edg/117.0.2045.47',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/118.0.0.0 Safari/537.36 Edg/118.0.2088.76',

    // Special Browser User Agents (50)
    'Mozilla/5.0 (Linux; Android 13; SM-G998B) AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/22.0 Chrome/112.0.5615.48 Mobile Safari/537.36',
    'Mozilla/5.0 (Linux; Android 13; SM-G998B) AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/23.0 Chrome/113.0.5672.53 Mobile Safari/537.36',
    'Mozilla/5.0 (Linux; Android 13; SM-G998B) AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/24.0 Chrome/114.0.5735.60 Mobile Safari/537.36',
    'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/22.0 Chrome/112.0.5615.48 Mobile Safari/537.36',
    'Mozilla/5.0 (Linux; Android 13; SM-G998B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36 OPR/73.3.3216.58675',
    'Mozilla/5.0 (Linux; Android 13; SM-G998B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36 OPR/74.3.3316.58675',
    'Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.0 EdgiOS/112.1722.70 Mobile/15E148 Safari/605.1.15',
    'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 EdgiOS/118.1822.70 Mobile/15E148 Safari/605.1.15',
    'Mozilla/5.0 (Linux; Android 13; SM-G998B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36 Vivaldi/6.1.3035.111',
    'Mozilla/5.0 (Linux; Android 13; SM-G998B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36 Vivaldi/6.2.3105.47',
    'Mozilla/5.0 (Linux; Android 13; SM-G998B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36 Whale/3.21.192.22',
    'Mozilla/5.0 (Linux; Android 13; SM-G998B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36 Whale/3.22.198.47',
    'Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/112.0.5615.46 Mobile/15E148 Safari/604.1',
    'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/118.0.5993.46 Mobile/15E148 Safari/604.1',
    'Mozilla/5.0 (Linux; Android 13; SM-G998B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36 GSA/112.0.5615.46',
    'Mozilla/5.0 (Linux; Android 13; SM-G998B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36 GSA/118.0.5993.46',
    'Mozilla/5.0 (Linux; Android 13; SM-G998B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36 MicroMessenger/8.0.40',
    'Mozilla/5.0 (Linux; Android 13; SM-G998B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36 MicroMessenger/8.0.42',
    'Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 MicroMessenger/8.0.40',
    'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 MicroMessenger/8.0.42',
    'Mozilla/5.0 (Linux; Android 13; SM-G998B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36 Instagram 292.0.0.0.0',
    'Mozilla/5.0 (Linux; Android 13; SM-G998B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36 Instagram 293.0.0.0.0',
    'Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 Instagram 292.0.0.0.0',
    'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 Instagram 293.0.0.0.0',
    'Mozilla/5.0 (Linux; Android 13; SM-G998B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36 Facebook/392.0.0.0.0',
    'Mozilla/5.0 (Linux; Android 13; SM-G998B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36 Facebook/393.0.0.0.0',
    'Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 Facebook/392.0.0.0.0',
    'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 Facebook/393.0.0.0.0',
    'Mozilla/5.0 (Linux; Android 13; SM-G998B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36 Snapchat/12.0.0.0',
    'Mozilla/5.0 (Linux; Android 13; SM-G998B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36 Snapchat/12.1.0.0',
    'Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 Snapchat/12.0.0.0',
    'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 Snapchat/12.1.0.0',
    'Mozilla/5.0 (Linux; Android 13; SM-G998B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36 Twitter/9.0.0',
    'Mozilla/5.0 (Linux; Android 13; SM-G998B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36 Twitter/9.1.0',
    'Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 Twitter/9.0.0',
    'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 Twitter/9.1.0',
    'Mozilla/5.0 (Linux; Android 13; SM-G998B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36 LinkedIn/5.0.0',
    'Mozilla/5.0 (Linux; Android 13; SM-G998B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36 LinkedIn/5.1.0',
    'Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 LinkedIn/5.0.0',
    'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 LinkedIn/5.1.0',
    'Mozilla/5.0 (Linux; Android 13; SM-G998B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36 Pinterest/0.0.0',
    'Mozilla/5.0 (Linux; Android 13; SM-G998B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36 Pinterest/0.1.0',
    'Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 Pinterest/0.0.0',
    'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 Pinterest/0.1.0',
    'Mozilla/5.0 (Linux; Android 13; SM-G998B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36 WhatsApp/2.0.0',
    'Mozilla/5.0 (Linux; Android 13; SM-G998B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36 WhatsApp/2.1.0',
    'Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 WhatsApp/2.0.0',
    'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 WhatsApp/2.1.0',
    'Mozilla/5.0 (Linux; Android 13; SM-G998B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36 Telegram/9.0.0',
    'Mozilla/5.0 (Linux; Android 13; SM-G998B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36 Telegram/9.1.0'
];

// TikTok Downloader Class
// Source chain (verified live 2026-12-25 with a sample video):
//   Browser-side tikwm runs FIRST from index.html (user's own IP) because
//   tikwm's free limit is 1 request/second per IP, so the shared Vercel
//   server IP is almost always limited/hanging server-side, while the
//   visitor's browser gets HD no-watermark MP4 + music + photos in ~3s
//   (tikwm sends CORS *, hdplay/play range-GET verified video/mp4).
//   This server chain is the fallback if the browser call fails:
//   1) BotzApi host.optikl.ink/tiktok/download (currently 500 "Server
//      components not fully installed" - kept first, short timeout, in
//      case it is fixed later; parsed defensively).
//   2) tikwm POST hd=1 (www, then bare domain; gzip; retry on 1/s limit).
//   3) SHUVO API /api/tiktok, accepted only when its file URL is a
//      tiktokcdn (tikwm-sourced) URL - its yt-dlp webapp URLs are
//      session-bound and 403 on download (verified 2026-12-25).
class TikTokDownloader {
    getRandomUserAgent() {
        const randomIndex = Math.floor(Math.random() * userAgents.length);
        return userAgents[randomIndex];
    }

    async fetchJson(url, options, timeoutMs) {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), timeoutMs);
        // Hard race too: on Vercel a hung upstream socket can outlive
        // the abort signal, which made /api/download hang 30s+ live.
        const hardTimeout = new Promise((_, rej) =>
            setTimeout(() => rej(new Error('upstream timeout ' + timeoutMs + 'ms')), timeoutMs + 500));
        try {
            return await Promise.race([(async () => {
                const r = await fetch(url, { ...options, signal: ctrl.signal });
                const text = await r.text();
                let json = null;
                try { json = JSON.parse(text); } catch (e) { /* not JSON */ }
                return { status: r.status, json, text };
            })(), hardTimeout]);
        } finally {
            clearTimeout(timer);
        }
    }

    async downloadTikTok(tiktokUrl) {
        // 2026-12-25 speed fix: race all sources in parallel, first
        // success wins. Sequential chain waited out every timeout
        // (Botz 5s + tikwm 9+9s + SHUVO 12s) before failing/succeeding.
        const sources = [
            ['TikWM GET', () => this.tryTikwmGet(tiktokUrl)],
            ['TikWM POST', () => this.tryTikwm('https://www.tikwm.com/api/', tiktokUrl)],
            ['BotzApi', () => this.tryBotzApi(tiktokUrl)],
            ['SHUVO API', () => this.tryShuvoApi(tiktokUrl)]
        ];
        try {
            return await Promise.any(sources.map(([name, run]) =>
                run().then(result => {
                    if (result && result.success) { console.log(`Won: ${name}`); return result; }
                    throw new Error(name + ' no result');
                }).catch(e => { console.log(`${name} failed: ${e.message}`); throw e; })
            ));
        } catch (e) {
            throw new Error('দুঃখিত, এখন ভিডিওটা আনা যাচ্ছে না। লিংকটা ঠিক আছে কিনা দেখে একটু পরে আবার চেষ্টা করো।');
        }
    }

    async tryTikwmGet(tiktokUrl) {
        const { json } = await this.fetchJson(
            'https://www.tikwm.com/api/?url=' + encodeURIComponent(tiktokUrl) + '&hd=1',
            { headers: { 'User-Agent': this.getRandomUserAgent(), 'Accept': 'application/json' } }, 10000);
        if (json && json.data && (json.data.hdplay || json.data.play || (json.data.images || []).length)) {
            return this.parseResponse(json);
        }
        throw new Error((json && json.msg) || 'tikwm GET returned no data');
    }

    async tryBotzApi(tiktokUrl) {
        // NOTE: fetch, not axios - axios TLS handshakes to host.optikl.ink
        // fail in this environment (see /api/user-videos below).
        const { json } = await this.fetchJson(
            'https://host.optikl.ink/tiktok/download?url=' + encodeURIComponent(tiktokUrl),
            { headers: { 'Accept': 'application/json' } }, 4000);
        if (!json || !json.success) {
            throw new Error((json && json.message) || 'BotzApi unavailable');
        }
        const d = json.data || json;
        const pick = (...keys) => {
            for (const k of keys) {
                const v = d[k];
                if (typeof v === 'string' && /^https?:\/\//.test(v) && !v.includes('tiktok.com/@')) return v;
            }
            return '';
        };
        const hd = pick('hdplay', 'hd', 'hd_url', 'download_url', 'url', 'video', 'play');
        const sd = pick('play', 'sd', 'sd_url');
        const images = Array.isArray(d.images) ? d.images.filter(u => typeof u === 'string') : [];
        if (!hd && images.length === 0) throw new Error('BotzApi returned no media URL');
        const title = d.title || d.caption || 'TikTok Video';
        const qualities = [];
        if (hd) qualities.push({ type: 'hd', url: hd, label: 'HD Quality', is_hd: true });
        if (sd && sd !== hd) qualities.push({ type: 'standard', url: sd, label: 'Standard Quality', is_hd: false });
        return {
            success: true,
            type: images.length > 0 && !hd ? 'photos' : 'video',
            video: {
                qualities,
                duration: d.duration || 0,
                cover: d.cover || d.thumbnail || d.thumb || this.generatePlaceholderAvatar(),
                hd_available: !!hd,
                video_download: null
            },
            photos: {
                images: images.map((img, i) => ({ id: i + 1, url: img, thumbnail: img, download_url: img })),
                count: images.length,
                cover: images[0] || d.cover || d.thumbnail || '',
                all_images_urls: images
            },
            music: {
                title: (d.music_info && d.music_info.title) || 'Original Sound',
                author: (d.music_info && d.music_info.author) || 'Unknown Artist',
                url: pick('music', 'mp3', 'audio'),
                cover: (d.music_info && d.music_info.cover) || ''
            },
            stats: {
                likes: this.formatCount(d.digg_count || d.like_count || 0),
                comments: this.formatCount(d.comment_count || 0),
                shares: this.formatCount(d.share_count || 0),
                views: this.formatCount(d.play_count || d.view_count || 0),
                downloads: this.formatCount(d.download_count || 0),
                followers: ''
            },
            author: {
                id: (d.author && (d.author.unique_id || d.author.username)) || d.uploader || 'unknown',
                name: (d.author && (d.author.nickname || d.author.name)) || d.uploader || 'Unknown User',
                avatar: (d.author && d.author.avatar) || this.generatePlaceholderAvatar(),
                verified: false,
                followers: ''
            },
            title,
            filename: this.generateFilename(title, d.duration || 0),
            created: d.create_time || 0
        };
    }

    async tryTikwm(apiUrl, tiktokUrl) {
        const { json } = await this.fetchJson(apiUrl, {
            method: 'POST',
            headers: {
                'User-Agent': this.getRandomUserAgent(),
                'Content-Type': 'application/x-www-form-urlencoded',
                'Accept': 'application/json',
                'Accept-Encoding': 'gzip',
                'Origin': 'https://www.tikwm.com',
                'Referer': 'https://www.tikwm.com/'
            },
            body: new URLSearchParams({ url: tiktokUrl, hd: '1' }).toString()
        }, 10000);
        if (json && json.data && (json.data.hdplay || json.data.play || (json.data.images || []).length)) {
            return this.parseResponse(json);
        }
        throw new Error((json && json.msg) || 'tikwm returned no data');
    }

    async tryShuvoApi(tiktokUrl) {
        const { json } = await this.fetchJson(
            'https://shuvo-api-eaq5.onrender.com/api/tiktok?url=' + encodeURIComponent(tiktokUrl),
            { headers: { 'Accept': 'application/json' } }, 10000);
        if (!json || !json.status) throw new Error('SHUVO API unavailable');
        const fileUrl = json.download_url || '';
        const images = Array.isArray(json.images) ? json.images.filter(u => typeof u === 'string') : [];
        // yt-dlp webapp-prime URLs 403 outside the extraction session;
        // only tiktokcdn (tikwm-sourced) files actually download.
        // A present-but-session-bound file URL must not win the race
        // over slower working sources (its "images" are just covers).
        if (fileUrl && !/tiktokcdn/.test(fileUrl)) {
            throw new Error('SHUVO API file URL is session-bound (403), skipped');
        }
        if (!fileUrl && images.length === 0) {
            throw new Error('SHUVO API returned no media');
        }
        const title = json.title || 'TikTok Video';
        const qualities = fileUrl
            ? [{ type: 'hd', url: fileUrl, label: 'HD Quality', is_hd: true }]
            : [];
        return {
            success: true,
            type: images.length > 0 && !fileUrl ? 'photos' : 'video',
            video: {
                qualities,
                duration: json.duration || 0,
                cover: json.thumbnail || this.generatePlaceholderAvatar(),
                hd_available: !!fileUrl,
                video_download: null
            },
            photos: {
                images: images.map((img, i) => ({ id: i + 1, url: img, thumbnail: img, download_url: img })),
                count: images.length,
                cover: images[0] || json.thumbnail || '',
                all_images_urls: images
            },
            music: { title: 'Original Sound', author: 'Unknown Artist', url: json.mp3_url || '', cover: '' },
            stats: {
                likes: this.formatCount(json.like_count || 0),
                comments: this.formatCount(json.comment_count || 0),
                shares: '0',
                views: this.formatCount(json.view_count || 0),
                downloads: '0',
                followers: ''
            },
            author: {
                id: json.uploader || 'unknown',
                name: json.uploader || 'Unknown User',
                avatar: this.generatePlaceholderAvatar(),
                verified: false,
                followers: ''
            },
            title,
            filename: this.generateFilename(title, json.duration || 0),
            created: 0
        };
    }

    parseResponse(data) {
        if (data.data) {
            const videoData = data.data;
            
            const isPhotoPost = videoData.images && videoData.images.length > 0;
            
            const qualities = [];
            
            if (videoData.hdplay || videoData.play) {
                qualities.push({ 
                    type: 'hd', 
                    url: videoData.hdplay || videoData.play, 
                    label: 'HD Quality',
                    is_hd: true
                });
            }
            
            if (videoData.play && videoData.play !== (videoData.hdplay || '')) {
                qualities.push({ 
                    type: 'standard', 
                    url: videoData.play, 
                    label: 'Standard Quality',
                    is_hd: false
                });
            }

            let videoDownload = null;
            if (isPhotoPost && videoData.play) {
                videoDownload = {
                    hd: videoData.hdplay || videoData.play,
                    standard: videoData.play,
                    has_music: !!videoData.music_info,
                    music_title: videoData.music_info?.title || 'Original Sound'
                };
            }

            let images = [];
            if (isPhotoPost) {
                images = videoData.images.map((img, index) => ({
                    id: index + 1,
                    url: img,
                    thumbnail: img,
                    download_url: img
                }));
            }

            const title = videoData.title || 'TikTok Video';
            const filename = this.generateFilename(title, videoData.duration || 0);

            return {
                success: true,
                type: isPhotoPost ? 'photos' : 'video',
                video: {
                    qualities: qualities,
                    duration: videoData.duration || 0,
                    cover: videoData.cover || this.generatePlaceholderAvatar(),
                    hd_available: !!(videoData.hdplay || videoData.play),
                    video_download: videoDownload
                },
                photos: {
                    images: images,
                    count: images.length,
                    cover: images.length > 0 ? images[0].url : videoData.cover,
                    all_images_urls: images.map(img => img.url)
                },
                music: {
                    title: videoData.music_info?.title || 'Original Sound',
                    author: videoData.music_info?.author || 'Unknown Artist',
                    url: videoData.music_info?.play || '',
                    cover: videoData.music_info?.cover || ''
                },
                stats: {
                    likes: this.formatCount(videoData.digg_count || 0),
                    comments: this.formatCount(videoData.comment_count || 0),
                    shares: this.formatCount(videoData.share_count || 0),
                    views: this.formatCount(videoData.play_count || 0),
                    downloads: this.formatCount(videoData.download_count || 0),
                    followers: (videoData.author?.follower_count ? this.formatCount(videoData.author.follower_count) : '')
                },
                author: {
                    id: videoData.author?.unique_id || 'unknown',
                    name: videoData.author?.nickname || 'Unknown User',
                    avatar: videoData.author?.avatar || this.generatePlaceholderAvatar(),
                    verified: videoData.author?.verified === true || videoData.author?.verified === 1 || false,
                    followers: (videoData.author?.follower_count ? this.formatCount(videoData.author.follower_count) : '')
                },
                title: title,
                filename: filename,
                created: videoData.create_time || 0
            };
        }
        throw new Error('No media data found in API response');
    }

    generateFilename(title, duration) {
        const cleanTitle = title
            .replace(/[^\w\s]/gi, '')
            .split(' ')
            .slice(0, 14)
            .join(' ')
            .trim();
        
        const minutes = Math.floor(duration / 60);
        const seconds = duration % 60;
        const timeString = minutes > 0 ? `${minutes}m${seconds}s` : `${seconds}s`;
        
        const safeTitle = cleanTitle || 'shuvo-tiktok';
        return `${safeTitle}_${timeString}`.replace(/\s+/g, '_');
    }

    formatCount(count) {
        if (typeof count === 'string') return count;
        
        if (count >= 1000000) {
            return (count / 1000000).toFixed(1) + 'M';
        } else if (count >= 1000) {
            return (count / 1000).toFixed(1) + 'K';
        }
        return count.toString();
    }

    generatePlaceholderAvatar() {
        return `https://ui-avatars.com/api/?name=TikTok&background=667eea&color=fff&size=128`;
    }
}

const downloader = new TikTokDownloader();

// Serve static HTML files
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/features', (req, res) => {
    res.sendFile(path.join(__dirname, 'features.html'));
});

app.get('/about', (req, res) => {
    res.sendFile(path.join(__dirname, 'about.html'));
});

app.get('/contact', (req, res) => {
    res.sendFile(path.join(__dirname, 'contact.html'));
});

app.get('/terms', (req, res) => {
    res.sendFile(path.join(__dirname, 'terms.html'));
});

app.get('/privacy', (req, res) => {
    res.sendFile(path.join(__dirname, 'privacy.html'));
});

// API Routes
// GET + POST both: POST bodies intermittently hang on Vercel for this
// app (verified live 2026-12-25, even bad-url POST timed out while GET
// routes answered in <1s), so the web client uses GET.
app.all('/api/download', async (req, res) => {
    try {
        const url = (req.body && req.body.url) || req.query.url;
        
        if (!url) {
            return res.json({
                success: false,
                error: 'আগে TikTok ভিডিওর লিংকটা দাও।'
            });
        }

        if (!url.includes('tiktok.com')) {
            return res.json({
                success: false,
                error: 'সঠিক TikTok লিংক দাও (tiktok.com থাকতে হবে)।'
            });
        }

        console.log('Processing TikTok URL:', url);
        const result = await downloader.downloadTikTok(url);
        res.json(result);

    } catch (error) {
        console.error('Download error:', error.message);
        res.json({
            success: false,
            error: error.message
        });
    }
});

app.get('/api/direct-download', async (req, res) => {
    try {
        const { url, type, quality, filename } = req.query;

        if (!url || !/^https?:\/\//.test(String(url))) {
            return res.status(400).json({ error: 'Media URL is required' });
        }

        // fetch, not axios: axios TLS handshakes to TikTok CDN hosts fail
        // in some environments ("socket disconnected before secure TLS
        // connection"), while global fetch streams fine (verified
        // 2026-12-25, same issue as host.optikl.ink above).
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 15000); // headers only; cleared before streaming
        let mediaResponse;
        try {
            mediaResponse = await fetch(String(url), {
                signal: ctrl.signal,
                headers: {
                    ...(req.headers.range ? { 'Range': req.headers.range } : {}),
                    'User-Agent': downloader.getRandomUserAgent(),
                    'Referer': 'https://www.tiktok.com/',
                    'Accept': type === 'image' ? 'image/webp,image/apng,image/*,*/*;q=0.8' : (type === 'audio' ? 'audio/mpeg,audio/*,*/*;q=0.8' : 'video/mp4,video/webm,video/*;q=0.9,*/*;q=0.8')
                }
            });
        } finally {
            clearTimeout(timer);
        }

        if (!mediaResponse.ok || !mediaResponse.body) {
            return res.status(502).json({ error: 'দুঃখিত, ফাইলটা এখন নামানো যাচ্ছে না। আবার চেষ্টা করো।' });
        }

        const safeName = String(filename || '').replace(/[^\w\- ]/g, '').trim();
        if (type === 'audio') {
            res.setHeader('Content-Disposition', `attachment; filename="${safeName || 'tiktok-music'}.mp3"`);
            res.setHeader('Content-Type', 'audio/mpeg');
        } else if (type === 'image') {
            res.setHeader('Content-Disposition', `attachment; filename="${safeName || 'tiktok-image'}.jpg"`);
            res.setHeader('Content-Type', mediaResponse.headers.get('content-type') || 'image/jpeg');
        } else {
            res.setHeader('Content-Disposition', `attachment; filename="${safeName || `tiktok-video-${quality || 'hd'}`}.mp4"`);
            res.setHeader('Content-Type', 'video/mp4');
        }
        const len = mediaResponse.headers.get('content-length');
        if (len) res.setHeader('Content-Length', len);
        const range = mediaResponse.headers.get('content-range');
        if (range) { res.setHeader('Content-Range', range); res.status(206); }
        res.setHeader('Accept-Ranges', 'bytes');

        const { Readable } = require('stream');
        Readable.fromWeb(mediaResponse.body).pipe(res);

    } catch (error) {
        console.error('Direct download error:', error.message);
        if (!res.headersSent) {
            res.status(502).json({ error: 'দুঃখিত, ফাইলটা এখন নামানো যাচ্ছে না। আবার চেষ্টা করো।' });
        } else {
            res.end();
        }
    }
});

app.get('/api/download-all-images', async (req, res) => {
    try {
        const { urls } = req.query;
        if (!urls) return res.status(400).json({ error: 'Image URLs are required' });
        const imageUrls = JSON.parse(urls);
        if (!Array.isArray(imageUrls) || imageUrls.length === 0) return res.status(400).json({ error: 'No images found' });
        // The web client downloads each image individually (staggered) via
        // /api/direct-download — browsers block bulk ZIP-less multi-downloads,
        // and this endpoint previously misled users by returning only image #1.
        return res.json({ success: true, count: imageUrls.length, urls: imageUrls });
    } catch (error) {
        console.error('Download all images error:', error.message);
        res.status(500).json({ error: 'Download failed: ' + error.message });
    }
});


// robots.txt + sitemap.xml (metadata; explicit routes so Vercel serves them)
app.get('/robots.txt', (req, res) => {
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.send('User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /health\n\nSitemap: https://tiktok.satools.xyz/sitemap.xml\n');
});
app.get('/sitemap.xml', (req, res) => {
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.send('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>https://tiktok.satools.xyz/</loc></url>\n  <url><loc>https://tiktok.satools.xyz/features</loc></url>\n  <url><loc>https://tiktok.satools.xyz/about</loc></url>\n  <url><loc>https://tiktok.satools.xyz/contact</loc></url>\n  <url><loc>https://tiktok.satools.xyz/privacy</loc></url>\n  <url><loc>https://tiktok.satools.xyz/terms</loc></url>\n</urlset>\n');
});

// Share-preview image — embedded so WhatsApp/Facebook previews work on Vercel
const OG_PNG_B64 = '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';
app.get('/og-image.png', (req, res) => {
    res.setHeader('Content-Type', 'image/png');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.send(Buffer.from(OG_PNG_B64, 'base64'));
});


// Favicon + developer avatar — embedded (Vercel's node build only ships files server.js references)
const FAVICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#16161D"/><g transform="translate(-3,3) scale(0.92)"><path d="M42 14v20.5a8.5 8.5 0 1 1-6-7.9V20a13 13 0 1 0 6 12.4V14h3a12 12 0 0 0 7 6.8v6.4A18.5 18.5 0 0 1 42 14z" fill="#25E6DC" transform="translate(1.5,0)"/><path d="M42 14v20.5a8.5 8.5 0 1 1-6-7.9V20a13 13 0 1 0 6 12.4V14h3a12 12 0 0 0 7 6.8v6.4A18.5 18.5 0 0 1 42 14z" fill="#FE2C55" transform="translate(4.5,0)"/><path d="M42 14v20.5a8.5 8.5 0 1 1-6-7.9V20a13 13 0 1 0 6 12.4V14h3a12 12 0 0 0 7 6.8v6.4A18.5 18.5 0 0 1 42 14z" fill="#FFFFFF" transform="translate(3,0)"/></g></svg>`;
const DEV_AVATAR_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><circle cx="64" cy="64" r="64" fill="#FE2C55"/><text x="64" y="82" font-family="Arial, sans-serif" font-size="52" font-weight="700" fill="#ffffff" text-anchor="middle">S</text></svg>`;
app.get('/favicon.svg', (req, res) => { res.setHeader('Content-Type', 'image/svg+xml'); res.setHeader('Cache-Control', 'public, max-age=86400'); res.send(FAVICON_SVG); });
const DEV_PHOTO_B64 = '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';
app.get('/dev-photo.jpg', (req, res) => { res.setHeader('Content-Type', 'image/jpeg'); res.setHeader('Cache-Control', 'public, max-age=86400'); res.send(Buffer.from(DEV_PHOTO_B64, 'base64')); });
app.get('/dev-avatar.svg', (req, res) => { res.setHeader('Content-Type', 'image/svg+xml'); res.setHeader('Cache-Control', 'public, max-age=86400'); res.send(DEV_AVATAR_SVG); });


// User Videos proxy (fallback when the browser cannot call host.optikl.ink directly)
app.get('/api/user-videos', async (req, res) => {
    try {
        const username = String(req.query.username || '').trim().replace(/^@+/, '');
        const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 20, 1), 50);
        if (!username) return res.json({ success: false, error: 'Username is required' });
        let lastError = null;
        for (let attempt = 0; attempt < 2; attempt++) {
            try {
                // NOTE: axios TLS-handshakes to host.optikl.ink fail in this
                // environment ("socket disconnected before secure TLS connection"),
                // while global fetch works — so the proxy uses fetch, not axios.
                const ctrl = new AbortController();
                const timer = setTimeout(() => ctrl.abort(), 15000); // headers only; cleared before streaming
                const r = await fetch('https://host.optikl.ink/tiktok/user?username=' + encodeURIComponent(username) + '&limit=' + limit, { signal: ctrl.signal });
                clearTimeout(timer);
                const body = await r.json();
                if (body && body.success) return res.json(body);
                lastError = new Error((body && body.message) || 'User not found');
                break;
            } catch (e) { lastError = e; }
        }
        let msg = lastError ? lastError.message : 'Failed to fetch user videos';
        if (/secondary user ID|extract/i.test(msg)) msg = `User "@${username}" not found. Check the username and try again.`;
        return res.json({ success: false, error: msg });
    } catch (error) {
        return res.json({ success: false, error: error.message });
    }
});

// Health check route
app.get('/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Start server when run directly (Railway, Render, local `node server.js`).
// When imported by Vercel's serverless builder, require.main !== module, so
// this block is skipped and the exported app is used as a handler instead.
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

// Export for Vercel
module.exports = app;