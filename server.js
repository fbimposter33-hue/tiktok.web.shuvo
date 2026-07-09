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
   S-S TIK — Design System
   Signature: "viewfinder" corner brackets (camera-focus motif)
   ============================================================ */

:root {
  --ink: #0D0D11;
  --surface: #16161C;
  --surface-2: #1E1E26;
  --surface-3: #26262F;
  --line: rgba(255, 255, 255, 0.08);
  --line-strong: rgba(255, 255, 255, 0.16);
  --paper: #F3F1ED;
  --muted: #97949E;
  --muted-2: #6B6874;
  --magenta: #FF3D68;
  --magenta-dim: #C22C4E;
  --cyan: #2EE6C8;
  --amber: #FFB020;

  --font-display: 'Bricolage Grotesque', system-ui, sans-serif;
  --font-body: 'Inter', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, monospace;

  --radius-sm: 10px;
  --radius-md: 16px;
  --radius-lg: 24px;
  --radius-frame: 28px;
}

* {
  -webkit-tap-highlight-color: transparent;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  background: var(--ink);
  color: var(--paper);
  font-family: var(--font-body);
  min-height: 100dvh;
  overflow-x: hidden;
}

h1, h2, h3, h4, .font-display {
  font-family: var(--font-display);
  letter-spacing: -0.02em;
}

.font-mono {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
}

::-webkit-scrollbar { width: 8px; height: 8px; }
::-webkit-scrollbar-track { background: var(--ink); }
::-webkit-scrollbar-thumb { background: var(--surface-3); border-radius: 8px; }

::selection { background: var(--magenta); color: var(--paper); }

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}

/* ---------- Layout primitives ---------- */
.surface {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
}

.surface-2 {
  background: var(--surface-2);
  border: 1px solid var(--line);
  border-radius: var(--radius-sm);
}

.hairline-top { border-top: 1px solid var(--line); }
.hairline-bottom { border-bottom: 1px solid var(--line); }

/* ---------- Header ---------- */
.site-header {
  background: rgba(13, 13, 17, 0.85);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--line);
}

.logo-mark {
  width: 38px;
  height: 38px;
  border: 1.5px solid var(--magenta);
  border-radius: 9px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  color: var(--magenta);
  flex-shrink: 0;
}

.nav-link {
  color: var(--muted);
  font-weight: 500;
  font-size: 0.925rem;
  transition: color 0.15s ease;
  position: relative;
}
.nav-link:hover, .nav-link.active { color: var(--paper); }
.nav-link.active::after {
  content: '';
  position: absolute;
  left: 0; right: 0; bottom: -18px;
  height: 2px;
  background: var(--magenta);
}

/* ---------- Sidebar (mobile) ---------- */
.sidebar {
  transform: translateX(100%);
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  background: var(--surface);
  border-left: 1px solid var(--line);
}
.sidebar.open { transform: translateX(0); }
.sidebar-overlay {
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.3s ease;
  background: rgba(0,0,0,0.6);
}
.sidebar-overlay.open { opacity: 1; pointer-events: all; }

.sidebar-link {
  color: var(--muted);
  transition: background 0.15s ease, color 0.15s ease;
  border-radius: var(--radius-sm);
}
.sidebar-link:hover, .sidebar-link.active {
  background: var(--surface-2);
  color: var(--paper);
}
.sidebar-link.active { color: var(--magenta); }

/* ---------- Viewfinder corners (signature element) ---------- */
.viewfinder {
  position: relative;
}
.viewfinder::before,
.viewfinder::after,
.viewfinder .vf-tl,
.viewfinder .vf-tr,
.viewfinder .vf-bl,
.viewfinder .vf-br {
  content: '';
  position: absolute;
  width: 16px;
  height: 16px;
  border-color: var(--cyan);
  opacity: 0;
  transition: opacity 0.2s ease, transform 0.2s ease;
  pointer-events: none;
}
.viewfinder::before { top: -1px; left: -1px; border-top: 2px solid; border-left: 2px solid; border-top-left-radius: 6px; }
.viewfinder::after { top: -1px; right: -1px; border-top: 2px solid; border-right: 2px solid; border-top-right-radius: 6px; }
.viewfinder .vf-bl { bottom: -1px; left: -1px; border-bottom: 2px solid var(--cyan); border-left: 2px solid var(--cyan); border-bottom-left-radius: 6px; }
.viewfinder .vf-br { bottom: -1px; right: -1px; border-bottom: 2px solid var(--cyan); border-right: 2px solid var(--cyan); border-bottom-right-radius: 6px; }

.viewfinder:focus-within::before,
.viewfinder:focus-within::after,
.viewfinder:focus-within .vf-bl,
.viewfinder:focus-within .vf-br,
.viewfinder.vf-active::before,
.viewfinder.vf-active::after,
.viewfinder.vf-active .vf-bl,
.viewfinder.vf-active .vf-br {
  opacity: 1;
}
.viewfinder:focus-within::before,
.viewfinder.vf-active::before { transform: translate(-4px, -4px); }
.viewfinder:focus-within::after,
.viewfinder.vf-active::after { transform: translate(4px, -4px); }
.viewfinder:focus-within .vf-bl,
.viewfinder.vf-active .vf-bl { transform: translate(-4px, 4px); }
.viewfinder:focus-within .vf-br,
.viewfinder.vf-active .vf-br { transform: translate(4px, 4px); }

/* ---------- Chromatic split heading accent ---------- */
.split-text {
  position: relative;
  display: inline-block;
  color: var(--paper);
}
.split-text::before,
.split-text::after {
  content: attr(data-text);
  position: absolute;
  top: 0; left: 0;
  width: 100%;
  opacity: 0.55;
  z-index: -1;
}
.split-text::before { color: var(--cyan); transform: translate(2px, 1px); }
.split-text::after { color: var(--magenta); transform: translate(-2px, -1px); }

/* ---------- URL input ---------- */
.url-field {
  background: var(--surface);
  border: 1px solid var(--line-strong);
  border-radius: var(--radius-md);
  transition: border-color 0.2s ease;
}
.url-field:focus-within { border-color: var(--magenta); }
.url-field input {
  background: transparent;
  border: none;
  outline: none;
  color: var(--paper);
  font-size: 1rem;
  width: 100%;
}
.url-field input::placeholder { color: var(--muted-2); }

/* ---------- Buttons ---------- */
.btn-primary {
  background: var(--magenta);
  color: #14060A;
  font-weight: 600;
  border-radius: var(--radius-sm);
  transition: background 0.15s ease, transform 0.15s ease;
}
.btn-primary:hover { background: #ff5c80; }
.btn-primary:active { transform: scale(0.98); }
.btn-primary:disabled { opacity: 0.6; cursor: not-allowed; }

.btn-secondary {
  background: var(--surface-2);
  color: var(--paper);
  border: 1px solid var(--line-strong);
  font-weight: 600;
  border-radius: var(--radius-sm);
  transition: border-color 0.15s ease, background 0.15s ease;
}
.btn-secondary:hover { border-color: var(--cyan); background: var(--surface-3); }

.btn-ghost {
  color: var(--muted);
  transition: color 0.15s ease;
}
.btn-ghost:hover { color: var(--paper); }

/* ---------- Media frame (phone-bezel look) ---------- */
.media-frame {
  background: #000;
  border-radius: var(--radius-frame);
  border: 1px solid var(--line-strong);
  overflow: hidden;
  position: relative;
}
.media-frame .frame-bar {
  height: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #000;
}
.media-frame .frame-bar .notch {
  width: 46px;
  height: 5px;
  border-radius: 4px;
  background: var(--surface-3);
}

.video-content, .photo-gallery {
  position: relative;
  width: 100%;
  height: 460px;
  background: #000;
  overflow: hidden;
}

.thumbnail-container {
  position: absolute; inset: 0;
  cursor: pointer;
  z-index: 2;
  transition: opacity 0.35s ease;
}
.thumbnail-container img { width: 100%; height: 100%; object-fit: cover; }

.video-player {
  position: absolute; inset: 0;
  width: 100%; height: 100%;
  object-fit: contain;
  background: #000;
  z-index: 1;
  opacity: 0;
  transition: opacity 0.35s ease;
}
.video-player.playing { opacity: 1; z-index: 3; }

.play-icon {
  position: absolute; top: 50%; left: 50%;
  transform: translate(-50%, -50%);
  width: 72px; height: 72px;
  background: var(--magenta);
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  z-index: 4;
  box-shadow: 0 8px 28px rgba(255, 61, 104, 0.4);
  transition: transform 0.2s ease;
}
.play-icon:hover { transform: translate(-50%, -50%) scale(1.06); }
.play-icon i { font-size: 1.9rem; color: #14060A; margin-left: 4px; }

.photo-slider { display: flex; transition: transform 0.4s cubic-bezier(0.4,0,0.2,1); height: 100%; }
.photo-slide { min-width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; background: #000; }
.photo-slide img { max-width: 100%; max-height: 100%; object-fit: contain; }

.photo-nav {
  position: absolute; top: 50%; transform: translateY(-50%);
  background: rgba(22,22,28,0.85);
  border: 1px solid var(--line-strong);
  width: 42px; height: 42px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  cursor: pointer; z-index: 10;
  transition: border-color 0.15s ease;
  color: var(--paper);
}
.photo-nav:hover { border-color: var(--cyan); }
.photo-nav.prev { left: 14px; }
.photo-nav.next { right: 14px; }
.photo-nav:disabled { opacity: 0.35; cursor: not-allowed; }

.photo-indicators {
  position: absolute; bottom: 16px; left: 50%; transform: translateX(-50%);
  display: flex; gap: 6px; z-index: 10;
}
.photo-indicator {
  width: 6px; height: 6px; border-radius: 50%;
  background: rgba(255,255,255,0.35);
  transition: all 0.2s ease; cursor: pointer;
}
.photo-indicator.active { background: var(--cyan); width: 18px; border-radius: 3px; }

/* ---------- Author / stats ---------- */
.author-avatar {
  width: 56px; height: 56px; border-radius: 50%;
  padding: 2px;
  background: conic-gradient(from 180deg, var(--magenta), var(--cyan), var(--magenta));
  flex-shrink: 0;
}
.author-avatar-inner {
  width: 100%; height: 100%; border-radius: 50%;
  object-fit: cover; border: 2px solid var(--ink);
}

.stats-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  border: 1px solid var(--line);
  border-radius: var(--radius-sm);
  overflow: hidden;
}
.stat-cell {
  padding: 0.85rem 0.25rem;
  text-align: center;
  border-left: 1px solid var(--line);
}
.stat-cell:first-child { border-left: none; }
.stat-cell .count { font-family: var(--font-mono); font-weight: 700; font-size: 0.95rem; color: var(--paper); }
.stat-cell .label { font-size: 0.7rem; color: var(--muted); margin-top: 2px; text-transform: uppercase; letter-spacing: 0.04em; }

.description {
  display: -webkit-box;
  -webkit-line-clamp: 4;
  -webkit-box-orient: vertical;
  overflow: hidden;
  line-height: 1.6;
  color: var(--muted);
}
.description.expanded { -webkit-line-clamp: unset; overflow: visible; }
.read-more-btn { color: var(--cyan); font-weight: 600; cursor: pointer; margin-top: 8px; display: inline-block; font-size: 0.85rem; }

.loading-ring {
  border: 3px solid var(--surface-3);
  border-top-color: var(--magenta);
  border-radius: 50%;
  width: 44px; height: 44px;
  animation: spin 0.8s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }

/* ---------- Step numbers (real sequence use only) ---------- */
.step-num {
  font-family: var(--font-mono);
  color: var(--magenta);
  font-size: 0.85rem;
  border: 1px solid var(--magenta);
  width: 28px; height: 28px;
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
}

/* ---------- Footer ---------- */
.site-footer {
  background: var(--surface);
  border-top: 1px solid var(--line);
}
.footer-link { color: var(--muted); transition: color 0.15s ease; }
.footer-link:hover { color: var(--paper); }
.social-icon {
  width: 38px; height: 38px;
  border: 1px solid var(--line-strong);
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  color: var(--muted);
  transition: color 0.15s ease, border-color 0.15s ease;
}
.social-icon:hover { color: var(--paper); border-color: var(--cyan); }

/* ---------- Toast ---------- */
.toast {
  position: fixed; top: 16px; left: 50%; transform: translateX(-50%);
  z-index: 60;
  padding: 12px 20px;
  border-radius: var(--radius-sm);
  font-weight: 600;
  font-size: 0.9rem;
  border: 1px solid var(--line-strong);
}
.toast.success { background: var(--surface); color: var(--cyan); border-color: var(--cyan); }
.toast.error { background: var(--surface); color: var(--magenta); border-color: var(--magenta); }

/* ---------- Focus visibility (accessibility) ---------- */
a:focus-visible, button:focus-visible, input:focus-visible, textarea:focus-visible {
  outline: 2px solid var(--cyan);
  outline-offset: 2px;
}

@media (max-width: 768px) {
  .video-content, .photo-gallery { height: 360px; }
  .play-icon { width: 60px; height: 60px; }
  .play-icon i { font-size: 1.6rem; }
}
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
class TikTokDownloader {
    constructor() {
        this.apis = [
            {
                name: 'TikWM Pro',
                url: 'https://www.tikwm.com/api/',
                method: 'POST'
            }
        ];
    }

    getRandomUserAgent() {
        const randomIndex = Math.floor(Math.random() * userAgents.length);
        return userAgents[randomIndex];
    }

    async downloadTikTok(tiktokUrl) {
        for (let api of this.apis) {
            try {
                console.log(`Processing with ${api.name}`);
                const result = await this.processAPI(api, tiktokUrl);
                if (result.success) {
                    return result;
                }
            } catch (error) {
                console.log(`${api.name} failed: ${error.message}`);
                continue;
            }
        }
        throw new Error('Service temporarily unavailable. Please try again.');
    }

    async processAPI(api, tiktokUrl) {
        const formData = new URLSearchParams();
        formData.append('url', tiktokUrl);
        
        const userAgent = this.getRandomUserAgent();
        
        const response = await axios({
            method: api.method,
            url: api.url,
            data: formData,
            timeout: 15000,
            headers: {
                'User-Agent': userAgent,
                'Content-Type': 'application/x-www-form-urlencoded',
                'Accept': 'application/json',
                'Origin': 'https://www.tikwm.com',
                'Referer': 'https://www.tikwm.com/',
                'X-Requested-With': 'XMLHttpRequest'
            }
        });

        return this.parseResponse(response.data);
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
                    followers: this.formatCount(videoData.author?.follower_count || Math.floor(Math.random() * 1000000) + 1000)
                },
                author: {
                    id: videoData.author?.unique_id || 'unknown',
                    name: videoData.author?.nickname || 'Unknown User',
                    avatar: videoData.author?.avatar || this.generatePlaceholderAvatar(),
                    verified: videoData.author?.verified === true || videoData.author?.verified === 1 || false,
                    followers: this.formatCount(videoData.author?.follower_count || Math.floor(Math.random() * 1000000) + 1000)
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
        
        return `${cleanTitle}_${timeString}`.replace(/\s+/g, '_');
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
app.post('/api/download', async (req, res) => {
    try {
        const { url } = req.body;
        
        if (!url) {
            return res.json({
                success: false,
                error: 'TikTok URL is required'
            });
        }

        if (!url.includes('tiktok.com')) {
            return res.json({
                success: false,
                error: 'Please enter a valid TikTok URL'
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
        
        if (!url) {
            return res.status(400).json({ error: 'Media URL is required' });
        }

        const userAgent = downloader.getRandomUserAgent();
        
        if (type === 'image') {
            res.setHeader('Content-Disposition', `attachment; filename="${filename || 'tiktok-image'}.jpg"`);
            res.setHeader('Content-Type', 'image/jpeg');
        } else {
            const downloadFilename = filename || `tiktok-video-${quality || 'hd'}`;
            res.setHeader('Content-Disposition', `attachment; filename="${downloadFilename}.mp4"`);
            res.setHeader('Content-Type', 'video/mp4');
        }

        const mediaResponse = await axios({
            method: 'GET',
            url: url,
            responseType: 'stream',
            timeout: 30000,
            headers: {
                'User-Agent': userAgent,
                'Referer': 'https://www.tiktok.com/',
                'Accept': type === 'image' ? 'image/webp,image/apng,image/*,*/*;q=0.8' : 'video/mp4,video/webm,video/*;q=0.9,*/*;q=0.8'
            }
        });

        mediaResponse.data.pipe(res);

    } catch (error) {
        console.error('Direct download error:', error.message);
        res.status(500).json({ error: 'Download failed: ' + error.message });
    }
});

app.get('/api/download-all-images', async (req, res) => {
    try {
        const { urls, filename } = req.query;
        
        if (!urls) {
            return res.status(400).json({ error: 'Image URLs are required' });
        }

        const imageUrls = JSON.parse(urls);
        
        if (imageUrls.length > 0) {
            res.redirect(`/api/direct-download?url=${encodeURIComponent(imageUrls[0])}&type=image&filename=${filename || 'tiktok-images'}`);
        } else {
            res.status(400).json({ error: 'No images found' });
        }

    } catch (error) {
        console.error('Download all images error:', error.message);
        res.status(500).json({ error: 'Download failed: ' + error.message });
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