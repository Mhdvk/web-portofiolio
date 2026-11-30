# Portfolio Website — Muhammad Mahdavikia Abdillah

Static portfolio website with separated HTML, CSS, assets, and object-oriented JavaScript modules.

## Structure

```text
.
├── index.html
├── assets/
│   ├── favicon.svg
│   └── profile.png
├── css/
│   ├── base.css
│   ├── layout.css
│   ├── sections.css
│   ├── footer.css
│   ├── responsive.css
│   └── interactions.css
└── js/
    ├── main.js
    ├── data/
    │   ├── projects.js
    │   └── salesFlowStages.js
    └── components/
        ├── ActiveNav.js
        ├── CopyEmail.js
        ├── CurrentYear.js
        ├── ProjectDialog.js
        ├── ProjectFilter.js
        ├── SalesFlowStepper.js
        ├── ScrollReveal.js
        └── ThemeToggle.js
```

## Run locally

Use any static server, for example:

```bash
python3 -m http.server 5173
```

Then open `http://localhost:5173`.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Import the repository in Vercel.
3. Framework preset: **Other**.
4. Build command: leave empty.
5. Output directory: leave empty / root.
