# SHUVO TikTok Downloader

Free TikTok video & photo downloader — no watermark, no signup. Paste a link, get the clean HD file back.

## Features

- Download TikTok videos in HD or standard quality, without the watermark
- Download photo-post carousels (single image or all at once)
- Keeps original sound / music info, with an MP3 download button
- **User Videos mode:** enter any TikTok username (host.optikl.ink `/tiktok/user` API, browser-direct with a server-proxy fallback at `GET /api/user-videos`) and download from their video grid
- 150+ rotating user agents for reliable fetching
- Mobile-first, works on any screen size

## Tech Stack

- **Backend:** Node.js + Express
- **Frontend:** Static HTML/CSS/JS (Tailwind CDN + custom design system)
- **Media source:** [tikwm.com](https://www.tikwm.com) public API

## Project Structure

```
.
├── server.js              # Express server + TikTok fetch/parse logic + API routes
├── index.html             # Main tool (paste link, preview, download)
├── about.html
├── features.html
├── contact.html
├── privacy.html
├── terms.html
├── assets/
│   ├── css/theme.css      # Shared design tokens & component styles
│   └── js/site.js         # Shared sidebar/nav behavior
├── package.json
├── vercel.json            # Vercel deployment config
└── README.md
```

## Getting Started

```bash
npm install
node server.js
```

The server starts on `http://localhost:3000` (or `$PORT` if set).

## API Endpoints

| Method | Route | Description |
|---|---|---|
| `POST` | `/api/download` | Body `{ url }` — fetches TikTok media info (video/photo, qualities, stats, author) |
| `GET` | `/api/direct-download` | Streams the actual file (`?url=&type=&quality=&filename=`) |
| `GET` | `/api/download-all-images` | Bulk photo-post download |
| `GET` | `/health` | Health check |

## Deployment

**Railway / Render** — works out of the box with `node server.js` as the start command (the server listens on `process.env.PORT`).

**Vercel** — uses `vercel.json`, which points to `server.js` as a serverless function; the exported Express `app` is used directly, no `app.listen()` needed there.

## Design System

Light theme (soft off-white canvas #F4F5FA, white cards) with TikTok pink #FE2C55 
ightarrow  orange 
ightarrow  cyan gradient primary buttons. Typography: Bricolage Grotesque (display), Inter (body), JetBrains Mono (stats).

## Credits

Built by Shuvo Ahmed.
