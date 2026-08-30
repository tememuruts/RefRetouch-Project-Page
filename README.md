# RefRetouch project page

Static project page for **RefRetouch: Personalized Image Retouching without Test-time Fine-tuning**, accepted at ECCV 2026.

- [Project page](https://tememuruts.github.io/RefRetouch-Project-Page/)
- [Paper](https://tememuruts.github.io/RefRetouch-Project-Page/refretouch-paper.pdf)
- [Source code (to be released)](https://github.com/tememuruts/RefRetouch)

## Run locally

```bash
npm install
npm run dev
```

Open the local address printed in the terminal.

## Build

```bash
npm run build
```

The static site is exported to `out/` and can be hosted on GitHub Pages or any static file host.

## Publish with GitHub Pages

1. Create a GitHub repository and push this project to its `main` branch.
2. In the repository, open **Settings → Pages**.
3. Set **Source** to **GitHub Actions**.
4. Run the included **Deploy to GitHub Pages** workflow, or push a new commit to `main`.

The workflow automatically supports both user sites (`username.github.io`) and repository sites (`username.github.io/repository-name`).

## Update paper links and assets

- Paper PDF: `public/refretouch-paper.pdf`
- Project figures: `public/media/`
- Social preview: `public/og-v2.png`
- Page content: `app/page.tsx`
- Site styling: `app/globals.css`
