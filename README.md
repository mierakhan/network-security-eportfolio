# Network Security E-Portfolio

A static portfolio built with HTML5, CSS3 and vanilla JavaScript. No build step, no backend.

## Files
- `index.html` – content and structure (8 assignment sections)
- `style.css` – design tokens (`:root`), layout, components
- `script.js` – progress bar, active navigation, hero 3D tilt

## Customise
1. Review the draft content and replace any remaining placeholders before publishing.
2. Skill bars: change `style="--v:80"` (0–100) on each `.bar`.
3. Colours: edit the variables at the top of `style.css`.
4. Add evidence files (PDFs, images) to an `assets/` folder and link them in section 8.

## Publish on GitHub Pages
1. Create a GitHub account and click **New repository** (e.g. `network-security-eportfolio`), set it to **Public**.
2. Upload `index.html`, `style.css`, `script.js` and `README.md` to the repository root (**Add file → Upload files → Commit**).
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to *Deploy from a branch*, choose branch **main** and folder **/ (root)**, then **Save**.
5. Wait 1–2 minutes. Your site is live at `https://<username>.github.io/<repository-name>/`.
6. To update later, edit or upload the files again; the site redeploys automatically.

## Test locally
Open `index.html` in a browser, or run `python -m http.server` in this folder and visit `http://localhost:8000`.
