# Agnes Skin Therapy

A responsive multi-page Vue 3 website for Agnes Skin Therapy, built with Vite.

## Get started

```sh
npm install
npm run dev
```

Create a production build with `npm run build`.

## Treatment pages

The Treatments menu links to PRP, Dermapen microneedling, Needle Mesotherapy, Profhilo, Dermal Fillers, and Lip Fillers. Their content is summarized in `src/data/treatments.js`.

The site uses Vue Router history URLs. Production hosts should serve `index.html` for unknown paths so direct links and page refreshes work.

## Deploy to GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds the site and publishes it to GitHub Pages whenever changes are pushed to `main`. It uses `/AgnesSkinTherapy/` as the base path for the repository's default Pages URL and publishes an `404.html` fallback for Vue Router routes.

1. Push the project to the `main` branch on GitHub.
2. In the repository, open **Settings → Pages** and select **GitHub Actions** as the build and deployment source.
3. Check the **Actions** tab for the deployment. The build is configured for the custom domain at the site root; the repository's `github.io/AgnesSkinTherapy/` URL will not serve assets correctly with this base path.

The Pages `404.html` fallback allows direct treatment links and browser refreshes to render the Vue app, but those requests still receive an HTTP 404 status. For a production site where search indexing of individual treatment pages is important, use a host with SPA rewrite rules, such as Cloudflare Pages or Netlify, and rewrite unknown paths to `/index.html`.

### Using the custom domain

To serve the site at `www.agnesskintherapy.ie`, configure the custom domain in **Settings → Pages** and update the domain's DNS records as instructed by GitHub. The workflow's `VITE_BASE_PATH` is `/` so built asset and router paths use the domain root. Keep the canonical URLs and sitemap on the custom domain. Do not change DNS until the Pages deployment is ready.

## Search engine setup

- Page titles, descriptions, canonical URLs, and social preview metadata are updated in `src/router.js`; treatment metadata is in `src/data/treatments.js`.
- The local business structured data is in `index.html`.
- `public/sitemap.xml` lists the homepage and treatment pages, and `public/robots.txt` points crawlers to the sitemap. Submit `https://www.agnesskintherapy.ie/sitemap.xml` in Google Search Console.

## Make it yours

- Update the studio name, copy, treatments, and contact details in `src/App.vue`.
- Update treatment page copy in `src/data/treatments.js`.
- Replace the sample Unsplash photography in `src/App.vue` with your own images.
- Replace the Facebook and Instagram placeholder profile links in `src/App.vue`.
- Review the published prices in `src/App.vue` and update them when the live price list changes.
- Adjust the colors and typography in `src/style.css`.

The contact button calls `+353 87 652 6254`; update the phone number in `src/App.vue` if it changes.
