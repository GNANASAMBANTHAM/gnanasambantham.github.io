# Gnanasambantham S — Cybersecurity Portfolio (`github.io`)

Static portfolio website built from your resume for GitHub Pages (`https://<username>.github.io/`).

## Files
- `index.html` — Semantic HTML5 portfolio (Summary, Technical Skills, Experience, Key Security & Engineering Projects, Education & Certification, Contact, and accessible `<dialog>` project breakdowns)
- `styles.css` — Responsive CSS Grid/Subgrid layout, adaptive light & dark theme (`color-scheme` + `light-dark()`), accessible focus styles, and `prefers-reduced-motion` support
- `script.js` — Theme toggle persistence, skill/project filters, clipboard copy, and native `<dialog>` interaction
- `assets/profile.jpg` — Profile portrait photo
- `assets/Gnanasambantham_S_Resume.pdf` — Downloadable ATS-friendly resume PDF
- `.nojekyll` — Ensures GitHub Pages serves static files directly

## Deploy to GitHub Pages (`<username>.github.io`)

1. Create a public GitHub repository named `<your-github-username>.github.io`.
2. Copy the contents of this `portfolio/` folder into that repository root (so `index.html` is at the top level).
3. Push to the `main` branch:
   ```sh
   git init
   git add .
   git commit -m "Deploy cybersecurity portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-github-username>/<your-github-username>.github.io.git
   git push -u origin main
   ```
4. Open **Repository → Settings → Pages**, verify **Source: Deploy from a branch** (`main` / `/(root)`), and visit `https://<your-github-username>.github.io/`.
