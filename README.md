# S-S TIK

Free TikTok video & photo downloader — no watermark, no signup. Paste a link, get the clean HD file back.

## Features

- Download TikTok videos in HD or standard quality, without the watermark
- Download photo-post carousels (single image or all at once)
- Keeps original sound / music info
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

Dark charcoal canvas (`#0D0D11`) with a magenta primary accent (`#FF3D68`) and a cyan signature accent (`#2EE6C8`) used sparingly for focus states and highlights. Typography: **Bricolage Grotesque** (display), **Inter** (body), **JetBrains Mono** (stats/counters). Signature interaction: "viewfinder" corner brackets on focused inputs and the media preview frame, echoing a camera focus motif. All tokens live in `assets/css/theme.css`.

## Credits

Built by Shuvo Ahmed.
