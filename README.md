# Roshitha • White + Blue Portfolio

A clean, responsive, accessible portfolio in a white/blue theme. Built as a static site (no framework).

## Structure
```
.
├── index.html
├── styles.css
├── script.js
└── assets/
    └── ROSHITHA_32088.pdf   # resume (if supplied)
```

## Run locally in VS Code
1. Open this folder in VS Code.
2. Install the extension **Live Server** (Ritwick Dey).
3. Right–click `index.html` → **Open with Live Server**.
4. Edit your details inside `index.html` (content) and `styles.css` (theme values).

## Deploy (choose one)
### Netlify (easiest)
1. Go to https://app.netlify.com/drop
2. Drag & drop this whole folder. Done.

### GitHub Pages
1. Create a new repo and push these files.
2. In repo Settings → **Pages** → Source: `main` → `/root`.
3. Save. Your site will be live at `https://<your-username>.github.io/<repo>/`.

### Vercel
1. Create a new Vercel project, import from GitHub.
2. Framework preset: **Other** (static).
3. Deploy. Static files are served automatically.

## Edit theme
Open `styles.css` and tweak variables at the top, for example:
```css
:root{
  --primary: #146EF5;
  --bg: #ffffff;
  --bg-alt: #f5f8ff;
}
```

## Notes
- Keep social links in the **Contact** section updated.
- The resume button appears only when `assets/ROSHITHA_32088.pdf` exists.
- No Node/Express code is required; this is a static site.
