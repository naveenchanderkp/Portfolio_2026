# Portfolio — setup & free production deploy

Single-page React (Vite) site in **`client/`**. No backend.

---

## Run locally

```bash
cd client
npm install
npm run dev
```

Build output: `client/dist/` (`npm run build`).

---

## Free hosting options (production link)

| Platform | Cost | Best for |
|----------|------|----------|
| **GitHub Pages** | Free (public repo) | Link looks like `https://YOUR_USER.github.io/REPO/` |
| **Vercel** | Free tier | Easiest: connect GitHub, auto HTTPS & previews |
| **Cloudflare Pages** | Free tier | Fast CDN, connect GitHub |
| **Netlify** | Free tier | Similar to Vercel |
| **Hostinger** | Usually paid | Upload **built** `dist` files to `public_html` (see below) |

---

### 1) GitHub Pages (free)

1. Create a **public** GitHub repository and push this project (including `.github/workflows/`).
2. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Push to **`main`** or **`master`**. The workflow **Deploy to GitHub Pages** builds `client/` and publishes `client/dist`.

**Your live URL**

- If the repo is named **`YOUR_USER.github.io`** → site is **`https://YOUR_USER.github.io/`** (root).
- Any other repo name → **`https://YOUR_USER.github.io/REPO_NAME/`**.

`vite.config.js` uses `VITE_BASE_PATH` so assets load correctly on Project Pages; the workflow sets this for you.

---

### 2) Vercel (free tier — recommended for simplicity)

This repo includes **`vercel.json` at the repository root** so the app in `client/` builds correctly.

1. Push the project to GitHub.
2. [vercel.com](https://vercel.com) → **Add New Project** → import **`Portfolio_2026`**.
3. **Important — Root Directory:** open **Edit** next to the repo name and **clear** the field (leave empty), or set it to **`.`**.  
   Do **not** leave it as `client` unless you switch off the root config; if Root Directory is `client`, use Build `npm run build` and Output **`dist`** only (no root `vercel.json` logic).
4. Framework: leave **Vite** or **Other** — the root `vercel.json` sets install/build/output.
5. **Deploy**. Open the site from the green **Ready** deployment (avoid old/broken URLs).

If you see **404 NOT_FOUND**, the deployment never succeeded or the URL is wrong — check **Deployments** for errors, fix **Root Directory** as above, then **Redeploy**.

---

### 3) Cloudflare Pages (free)

1. **Pages → Create project → Connect to Git**.
2. **Build configuration:**
   - Root directory: **`client`**
   - Build command: **`npm run build`**
   - Build output: **`dist`**
3. Deploy.

---

### 4) Netlify (free)

1. **Add new site → Import from Git**.
2. Base directory: **`client`**
3. Build: **`npm run build`**, Publish: **`client/dist`** (or set base to `client` and publish `dist`).

---

### 5) Hostinger (static upload)

Hostinger shared hosting is **not** free long-term, but you can **upload a static site**:

1. On your PC: `cd client && npm run build`.
2. Open **`client/dist`** — these are the files to upload.
3. In Hostinger **File Manager** (or FTP), open **`public_html`** (or the domain’s root).
4. **Upload all files inside `dist`** (not the `dist` folder itself—`index.html` must sit in `public_html`).

**Important:** The site must be served from the **domain root**. If the app lives in a subfolder, set `VITE_BASE_PATH` before build:

```bash
# Windows PowerShell
$env:VITE_BASE_PATH="/subfolder/"
npm run build
```

---

## Project content

| What | Where |
|------|--------|
| Profile & copy | `client/src/data/profile.js` |
| Projects | `client/src/data/projects.js` |
| Resume | `client/public/resume.pdf` |

---

## Contact form

Uses **`mailto:`** (opens the visitor’s email client). No server required.
