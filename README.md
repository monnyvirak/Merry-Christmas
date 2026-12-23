# Merry Christmas 2026

A responsive Christmas greeting made with plain HTML, CSS, and JavaScript.

## Run locally

Open `index.html` in a browser, or use the VS Code Live Server extension.

## Publish on GitHub Pages

This repository includes a GitHub Actions workflow that publishes the site whenever changes are pushed to `main`.

1. Add `index.html`, `style.css`, `script.js`, and `.github/workflows/pages.yml` to the root of `https://github.com/monnyvirak/Merry-Christmas`.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Commit or push the files to the `main` branch.
5. Open the **Actions** tab and wait for **Deploy static site to GitHub Pages** to finish successfully.
6. Visit `https://monnyvirak.github.io/Merry-Christmas/`.

The workflow serves `index.html` directly; no build command or package installation is needed.
