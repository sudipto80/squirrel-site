# Squirrel website update — 9 December 2026

## Download and extract both packages

- `squirrel-pages-update-2026-12-09.zip`: `index.html`, `getting-started.html`, `videos.html`, `assets/`, `.nojekyll`, and these instructions.
- `squirrel-video-library-2026-12-09.zip`: `videos/` containing all 12 MP4s and their 12 cover images.

Upload the extracted files, not the ZIP files themselves.

## Update your existing GitHub Pages website repository

1. Open the separate repository that currently publishes squirrel-analytics.com — not the Squirrel framework repository or the Lovable app repository.
2. In the same publishing folder that contains the existing `index.html`, replace it with the new `index.html`. Add or replace `getting-started.html` and `videos.html`.
3. Upload the entire `assets/` folder beside those pages. It contains the stylesheet, shared interactive script, logo, book cover, and community portraits. Preserve folder names and filenames.
4. Upload the `videos/` folder from the media ZIP beside `index.html`. If these exact files are already uploaded, they do not need uploading again. Do not nest it as `videos/videos/`.
5. Add `.nojekyll` (it may be hidden in your file manager). Keep your existing `CNAME`, domain settings, deployment workflow, and publishing source unchanged. This update deliberately does not replace them.
6. Commit the update to the publishing branch (typically `main`). The existing push-triggered GitHub Pages workflow should run automatically; no deployment-setting change is needed.
7. In **Actions**, wait for the existing Pages deployment to succeed. If the workflow uses path filters, include these three HTML pages and `assets/**` and `videos/**`. If automatic deployment does not start, use **Run workflow** if available.
8. After deployment, hard-refresh or use a private window and check:
   - https://squirrel-analytics.com/
   - https://squirrel-analytics.com/getting-started.html
   - https://squirrel-analytics.com/videos.html

GitHub's browser uploader has a 25 MiB per-file limit. Every supplied MP4 is below that limit. If uploading the entire folder fails, upload it in smaller batches or use GitHub Desktop.

## Expected layout

```text
[publishing folder]/
  index.html
  getting-started.html
  videos.html
  .nojekyll
  CNAME                       <- retain your existing file
  assets/
    styles.css
    site.js
    squirrel-logo.png
    squirrel-book-cover.png
    scott-hanselman.jpg
    brad-jolicoeur.jpg
  videos/
    squirrel-01-mathematical-modeling.mp4
    squirrel-01-mathematical-modeling-cover.jpg
    ...remaining clips and covers...
```

If your workflow publishes `docs/` rather than the root, place all supplied files inside that existing publishing folder.

## Included changes and behavior

- Latest approved homepage, including “Put your data to work with Squirrel.” and “View on GitHub” with the pointer icon.
- Desktop and phone navigation linking to the Rider/JupyterLab guide and Visual Tour.
- Shared device-preference light/dark themes with remembered overrides.
- Interactive prompt examples with highlighted C# and code/prompt copying.
- Copyable setup commands and C#/F# samples, plus troubleshooting accordions.
- All 12 videos with local covers, native controls, code copying, and one-video-at-a-time playback. Videos are not downloaded automatically on first visit.
- Real GitHub example links captured at export time; this static export does not refresh the GitHub listing live.
- Existing optional support and Calendly demo links retained.

All page images, CSS, JavaScript and videos are local files. Fonts still use Google Fonts, with system-font fallbacks. No React, Node, app server, or npm install is needed to serve these pages.

The separate public homepage was compared with the preview before replacement. The approved closing section and new page/navigation links are included. No unpublished Talks, Community Showcase or notebook playground pages are invented here.

## Verification

Standalone HTTP checks passed for all three pages, all 12 videos at 1080p, one-at-a-time playback, every page image, copied commands and snippets, all three highlighted prompts, keyboard tabs, troubleshooting accordions, saved themes, and desktop/390px mobile navigation and layout. No JavaScript errors were observed. Illustrative videos are not recordings of code execution; experimental AutoMask/AutoNormalize caveats remain.

This download does not deploy anything by itself. Commit the extracted files in your website repository to update the live site.
