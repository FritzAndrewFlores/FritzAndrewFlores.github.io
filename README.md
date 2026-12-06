# Fritz Andrew E. Flores — Online CV & Printable A4 Resume

A fast, zero-dependency, two-page A4 Curriculum Vitae website with one-click email copy, dark/light web theme, and print-ready PDF export.

## Project Structure
- `index.html` — Semantic page shell, SEO/Open Graph tags, SVG monogram favicon, and recruiter toolbar.
- `styles.css` — Two-column 2-page A4 screen & `@media print` layout.
- `resume-data.js` — Single source of truth for all resume content.
- `app.js` — Dynamic renderer, one-click Copy Email, Dark/Light mode, and Print trigger.
- `assets/profile.png` — Transparent portrait image.

## Print / Export to PDF
1. Open `index.html` (or your live URL) and click **Download / Print PDF** (`Ctrl+P`).
2. Choose **Save as PDF**, Paper Size **A4**, Margins **None**, and uncheck **Headers and footers**.

## Deployment Options (Free)

### 1. GitHub Pages (Best for a clean personal URL)
1. Create a public repo named **`FritzAndrewFlores.github.io`** (or a repo like `cv` for `fritzandrewflores.github.io/cv`).
2. Push this folder (`index.html`, `styles.css`, `app.js`, `resume-data.js`, `assets/`).
3. Go to **Settings → Pages → Build and deployment → Source: Deploy from a branch (`main` / `/root`)**.
4. Live in ~1 minute at `https://fritzandrewflores.github.io` (or `/cv`).

### 2. Firebase Hosting (Matches your existing `.web.app` apps)
Since your projects already run on Firebase Hosting, you can deploy this site under a clean `.web.app` URL (e.g., `fritzflores-cv.web.app`) using `firebase init hosting` + `firebase deploy`.

### 3. Netlify Drop (Fastest — 10 seconds, no Git required)
Drag and drop this entire folder onto [app.netlify.com/drop](https://app.netlify.com/drop) to get an instant HTTPS URL.

### 4. Vercel / Cloudflare Pages
Connect your GitHub repository with Framework Preset **Other** (no build command, output directory `.`) for automatic deploys on every commit.
