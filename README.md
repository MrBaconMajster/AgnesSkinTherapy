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

The site uses Vue Router history URLs. Configure the production host to serve `index.html` for unknown paths so direct links and page refreshes work.

## Search engine setup

- Page titles, descriptions, canonical URLs, and social preview metadata are updated in `src/router.js`; treatment metadata is in `src/data/treatments.js`.
- The local business structured data is in `index.html`.
- `public/sitemap.xml` lists the homepage and treatment pages, and `public/robots.txt` points crawlers to the sitemap. Submit `https://www.agnesskintherapy.com/sitemap.xml` in Google Search Console.

## Make it yours

- Update the studio name, copy, treatments, and contact details in `src/App.vue`.
- Update treatment page copy in `src/data/treatments.js`.
- Replace the sample Unsplash photography in `src/App.vue` with your own images.
- Replace the Facebook and Instagram placeholder profile links in `src/App.vue`.
- Review the published prices in `src/App.vue` and update them when the live price list changes.
- Adjust the colors and typography in `src/style.css`.

The contact button calls `+353 87 652 6254`; update the phone number in `src/App.vue` if it changes.
