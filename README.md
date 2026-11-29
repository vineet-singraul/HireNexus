# HireNexus AI – Extension Install Guide

Open `index.html` in a browser. No build step. Use the language button to switch between Hinglish and English; the theme button switches the color theme.

```
job-apply-ai-site/
├── index.html
├── assets/
│   ├── hirenexus-logo.png
│   └── friendly-ai-robot.png
├── css/
│   ├── base.css         tokens, reset, orbs, dark/light theme
│   ├── layout.css       container, hero, headings, grids
│   ├── glass.css        glassmorphism surface, cards, buttons
│   ├── components.css   steps, folder tree, FAQ, code
│   ├── animations.css   keyframes, scroll reveal, progress bar
│   └── responsive.css   mobile overrides
└── js/
    ├── language.js      Hinglish / English toggle
    ├── theme.js         dark/light toggle
    ├── steps.js         step checklist + copy button
    └── scroll.js        scroll animations, parallax
```
The download links in `index.html` point to the ZIP files bundled in `Extension/`. Keep those paths in sync if you rename or move the ZIP files. Keep the `assets/` folder beside `index.html` when publishing so the logo and mascot load.
