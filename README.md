# Debajit Dutta — Developer Portfolio

A responsive, multi-page personal developer portfolio built with semantic HTML, CSS, and vanilla JavaScript, using Lucide icons and Google Fonts. No framework, build step, package install, backend, or API credentials are required.

## Run locally

From this directory, start a static web server:

```powershell
python -m http.server 8000
```

Visit <http://localhost:8000>. Serving over HTTP is recommended: the GitHub public API and browser security policies may prevent dynamic features from working when pages are opened directly with `file://`.

## Pages and files

- `index.html` — hero, about, skills, projects, experience, education, certifications, GitHub, and contact overview.
- `about.html`, `projects.html`, `contact.html` — dedicated detail pages.
- `404.html` — custom not-found page (supported by GitHub Pages and most static hosts).
- `css/` — site theme, responsive layouts, and reveal/animation styles.
- `js/` — shared navigation/theme/scroll behavior, project rendering and filters, GitHub API integration, and contact form handling.
- `assets/` — original SVG favicon/social card and resume instructions.


The GitHub section reads the public profile and latest public repositories from GitHub’s unauthenticated REST API. GitHub may rate-limit anonymous requests; the section displays an error and a retry action in that case. Contribution activity is not available from that public REST API without a different data source, so no contribution counts are invented or shown.

## Deploy

This is a static site. Publish the project directory as the site root using GitHub Pages, Netlify, Cloudflare Pages, or another static host. No build command is needed. Ensure the host serves `index.html` at the root and `404.html` for missing pages. Check all edited links and contact details after deployment.

## Accessibility and behavior

The site includes keyboard-visible focus, a skip link, semantic landmarks, responsive mobile navigation with Escape-to-close, reduced-motion support, accessible filter buttons, loading/error/empty states, and a persisted dark/light theme preference. The contact form validates input and clearly reports when delivery is not configured; it never claims a message was sent.
