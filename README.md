# psicologo-landing-page

Static single-page landing page for a psychologist professional profile.

The project is built with Astro and is intended to work as a fully static site on GitHub Pages during development and Cloudflare Pages later in production.

## Stack

- Astro
- TypeScript for the structured content loader
- YAML content file for editable page content
- Plain CSS
- Static build output

## Install

```bash
npm install
```

## Run Locally

```bash
npm run dev
```

Astro will print the local URL, usually `http://localhost:4321/psicologo-landing-page/`.

## Build

```bash
npm run build
```

Preview the production build with:

```bash
npm run preview
```

## Edit Content

Most routine content changes should be made in:

```text
src/content/site.yml
```

That file contains the metadata, navigation links, hero text, about text, services, how-it-works items, approach text, FAQ, contact details, and footer copy.

Keep the section anchor IDs aligned with the navigation `href` values:

- `#sobre`
- `#atendimento`
- `#como-funciona`
- `#abordagem`
- `#faq`
- `#contato`

## Replace Placeholder Images

Placeholder images are stored in:

```text
public/images/
```

Replace those files with optimized images later, or add new files and update the image paths in `src/content/site.yml`.

Recommended replacements:

- `portrait-placeholder.svg`: professional portrait
- `office-placeholder.svg`: office, neutral room, or contextual image
- `og-placeholder.svg`: social sharing image, ideally 1200x630

## GitHub Pages Deployment

The repository is configured as a GitHub Pages project site named `psicologo-landing-page`.

Astro is configured in `astro.config.mjs` with:

```js
site: "https://ansoncg.github.io",
base: "/psicologo-landing-page"
```

To enable deployment:

1. Push the repository to GitHub.
2. Open the repository settings.
3. Go to **Pages**.
4. Set **Build and deployment** to **GitHub Actions**.
5. Push to the `main` branch or run the workflow manually.

The workflow file is:

```text
.github/workflows/deploy.yml
```

## Custom Domain Later

When moving to a custom domain, update:

- `astro.config.mjs`
- `metadata.baseUrl` in `src/content/site.yml`
- the Open Graph image path if needed

For a root custom domain on Cloudflare Pages, the Astro `base` value will usually need to be removed or changed to `/`.

## Notes

- The site is static and has no backend.
- There is no database, analytics script, cookie banner, external CMS, or contact form.
- Contact links use direct WhatsApp, email, and optional Instagram placeholders.
- Placeholder copy avoids clinical promises and real patient testimonials.
