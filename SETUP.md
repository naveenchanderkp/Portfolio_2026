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

The app lives in **`client/`**. Vercel must build **that** folder (not the repo root alone).

1. Push the project to GitHub.
2. [vercel.com](https://vercel.com) → your project → **Settings → General**.
3. **Root Directory** → set to **`client`** (type `client` and save). This is required.
4. **Settings → Build & Deployment** → clear any **overrides** for Install / Build / Output so Vercel uses the Vite defaults (`npm run build`, output **`dist`** inside `client/`).
5. **Deployments** → **Redeploy** the latest (disable “use build cache” once if you had errors).

`client/vercel.json` sets `"framework": "vite"` and SPA rewrites.

**If you see `404` on `https://….vercel.app/`:** almost always **Root Directory** is wrong (empty or `.`) or **Output** is set to `client/dist` while Root is already `client` (should be only **`dist`**). Fix → Redeploy.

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
