# Erick Marcatoma — Personal Website

My portfolio: who I am, the projects I've built, my journey into software, and how to reach me.

Built from scratch with plain HTML, CSS and JavaScript. No framework or build step.

## Sections

1. **Hero:** intro and what I work on
2. **Projects:** TenantTrack NYC, PitchIQ, NYC Incident Intelligence Agent, Beatz, and open source work
3. **Journey:** from self-taught coder to Pursuit Fellow
4. **Contact:** email, LinkedIn, GitHub and a contact form

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
```

Then go to http://localhost:8000.

## Customize

- Email and LinkedIn: edit `CONFIG` at the top of `script.js`
- Photo: add `assets/erick.jpg` and replace the placeholder in the hero
- Project screenshots: add them to `assets/` and put an `<img>` inside each `.screen`

## Deploy

Works on any static host: GitHub Pages (Settings → Pages → deploy from `main`) or Vercel (import the repo, no settings needed).
