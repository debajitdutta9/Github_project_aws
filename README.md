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

## Personalize before publishing

1. Replace the editable profile copy and skill indicators in `index.html` and `about.html` with details that accurately reflect you. The proficiency bars are illustrative starting points.
2. Replace `Add your location` and `Add your email` in the page markup. Add your LinkedIn URL as an actual link only after you have one.
3. Edit the `projects` array in `js/projects.js`. Replace the two clearly labeled project placeholders, and only provide repository/demo URLs that work.
4. Add verified experience, education, or certification details to their labeled sections in `index.html` when available.
5. Add your PDF as `assets/resume/debajit-dutta-resume.pdf`, then replace the resume button behavior in `js/main.js` with a download link. Until then, the button explicitly explains that no resume is available.
6. To enable the contact form’s mail-app handoff, set `data-recipient` on the form in `contact.html` to your real email address. This opens a prefilled email in the visitor’s mail app; it **does not send** the message. For direct website delivery, connect a trusted email service or secure backend and update `js/contact.js`; never put provider secrets in frontend code.
7. Review the SEO/social metadata in the HTML files and replace the illustrative social-card image or add canonical URLs if you publish on your own domain.

The GitHub section reads the public profile and latest public repositories from GitHub’s unauthenticated REST API. GitHub may rate-limit anonymous requests; the section displays an error and a retry action in that case. Contribution activity is not available from that public REST API without a different data source, so no contribution counts are invented or shown.

## Deploy

This is a static site. Publish the project directory as the site root using GitHub Pages, Netlify, Cloudflare Pages, or another static host. No build command is needed. Ensure the host serves `index.html` at the root and `404.html` for missing pages. Check all edited links and contact details after deployment.

## Accessibility and behavior

The site includes keyboard-visible focus, a skip link, semantic landmarks, responsive mobile navigation with Escape-to-close, reduced-motion support, accessible filter buttons, loading/error/empty states, and a persisted dark/light theme preference. The contact form validates input and clearly reports when delivery is not configured; it never claims a message was sent.
