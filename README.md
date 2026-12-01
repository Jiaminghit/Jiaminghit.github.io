# Jiaming Yang · 杨佳明

A bilingual personal homepage for research in 3D vision and experience in data engineering.

- 中文: https://jiaminghit.github.io/
- English: https://jiaminghit.github.io/en/
- The December 2026 research update draws on the current Chinese résumé and figures and results from the AlignmentDuo v2.0 manuscript.

## Editing

The website is static HTML, CSS and JavaScript, with no runtime dependencies, analytics, remote fonts or third-party scripts. Both language versions remain readable with JavaScript disabled.

| File | Purpose |
| --- | --- |
| `data/resume.json` | Bilingual content, AlignmentDuo scene metrics, paper figure captions and image descriptions |
| `scripts/build.mjs` | Page templates, translated interface labels, biography and metadata |
| `assets/css/home.css` | Responsive visual design |
| `assets/js/home.js` | Mobile navigation, section highlighting, language links and email copying |
| `assets/files/resume-zh.pdf` | Chinese résumé |
| `assets/files/resume-en.pdf` | English résumé |
| `assets/files/curriculum_vitae.pdf` | Bilingual résumé; retains the original download URL |
| `assets/img/alignmentduo/` | Paper figures from the AlignmentDuo repository's `paper/figures/`, with web-sized previews and full-size views |

Update the content and PDF files together. Preserve the distinction between proxy metrics and ground-truth accuracy, and retain the reference-scale qualification on reconstruction results. Do not reintroduce the old template's example publications.

```sh
node scripts/build.mjs
node scripts/check.mjs
python -m http.server 4173 --bind 127.0.0.1
```

Open `http://127.0.0.1:4173/` and `/en/`. Check desktop and narrow mobile layouts, both language links, expandable details and PDF downloads. Commit the generated `index.html`, `en/index.html` and `sitemap.xml` together with source changes.

## Deployment

GitHub Pages serves the `main` branch from the repository root. `.nojekyll` disables the previous Jekyll template pipeline; no Ruby, package installation or custom GitHub Actions workflow is needed. A push to `main` triggers the repository's Pages deployment. The page serves an optimized WebP portrait from the supplied studio photograph.

The previous site is retained in Git history and on the local branch `backup/pre-resume-refresh-20261030`. The original CC0 license remains in `LICENSE`.
