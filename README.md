# Squirrel landing page

The public landing page for [Squirrel](https://github.com/sudipto80/Squirrel), the readable,
open-source .NET data analytics framework for C# and F#.

This repository exists only to serve the site. It is a single self-contained page:
`index.html` carries the styles, the logo, the book cover, the portraits, and the small
amount of JavaScript that powers the theme switch, the prompt examples, and the copy buttons.
There is no build step, no package manager, and no external asset to deploy.

## Publish it

1. Create an empty repository on GitHub (for example `squirrel-site`). Do not add a README,
   license, or .gitignore — this folder already has what it needs.
2. From inside this folder:

   ```sh
   git init
   git add -A
   git commit -m "Add Squirrel landing page"
   git branch -M main
   git remote add origin https://github.com/sudipto80/squirrel-site.git
   git push -u origin main
   ```

3. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
   The workflow in `.github/workflows/deploy.yml` publishes the site on every push to `main`.
4. Open the **Actions** tab and wait for **Deploy landing page to GitHub Pages** to go green.
   The site is then live at `https://sudipto80.github.io/squirrel-site/`.

No git on your machine? Create the empty repository, click **uploading an existing file**, and
drag in `index.html`, `404.html`, `.nojekyll`, `README.md`, and the `.github/workflows/deploy.yml`
file (keep the folder names). Then set **Settings → Pages → Source** to **GitHub Actions**.

## Point a custom domain at it

1. In **Settings → Pages**, type your domain under **Custom domain** and save. GitHub writes a
   `CNAME` file into the repository for you.
2. In your DNS provider, add the four GitHub Pages `A` records for the root domain
   (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) and a `CNAME`
   record for `www` pointing at `sudipto80.github.io`.
3. Back in **Settings → Pages**, tick **Enforce HTTPS** once the DNS check turns green.

## Editing the page

The page is generated from the Lovable project that hosts the Squirrel site. Change it there
and re-export `index.html` into this repository — do not hand-edit the exported file, or the
next export will overwrite your work.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The whole site: markup, styles, embedded images, scripts. |
| `404.html` | Shown for unknown addresses so visitors land back on the site. |
| `.nojekyll` | Turns Jekyll off so GitHub Pages serves the file untouched. |
| `.github/workflows/deploy.yml` | Publishes the site to GitHub Pages on every push to `main`. |

## Links on the page

- Source and documentation: <https://github.com/sudipto80/Squirrel>
- NuGet package: <https://www.nuget.org/packages/TableAPI/>
- Book: <https://www.amazon.com/Data-Analytics-Practical-Guide-Squirrel/dp/B0GKM4HFQ8>
- Support the project: <https://github.com/sponsors/sudipto80>
- Book a demo: <https://calendly.com/sudipto2026/30min>
