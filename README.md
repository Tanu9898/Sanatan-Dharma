# Australian Sanatan Dharma Association INC (Shiv Mandir) – Website

React + Vite + React Router.

## Run locally

```bash
npm install      # first time only
npm run dev      # opens at http://localhost:5173
npm run build    # production build in /dist
npm run preview  # preview the production build
```

## Folder structure

```
Sanatan Dharma/
├── index.html                 Vite entry (fonts, meta tags)
├── package.json
├── vite.config.js
├── vercel.json                SPA routing for Vercel
├── public/
│   ├── favicon.svg
│   └── _redirects             SPA routing for Netlify
├── src/
│   ├── main.jsx               App entry + BrowserRouter
│   ├── App.jsx                Routes
│   ├── assets/images/         Temple photos
│   ├── styles/global.css      All styles (colours/fonts as variables at the top)
│   ├── data/siteData.js       ALL text content – contact, timings, poojas, festivals…
│   ├── hooks/useReveal.js     Scroll fade-in animation
│   ├── components/
│   │   ├── Layout.jsx         TopBar + Header + page + Footer
│   │   ├── TopBar.jsx
│   │   ├── Header.jsx         Nav + mobile menu
│   │   ├── Footer.jsx
│   │   ├── Brand.jsx          Om logo + name
│   │   ├── PageBanner.jsx     Inner page banner
│   │   ├── SectionTitle.jsx
│   │   ├── Cards.jsx          TextColumn, ServiceList, FestivalList, CTA
│   │   ├── Timetable.jsx      Mandir timings table
│   │   ├── BackToTop.jsx
│   │   └── ScrollToTop.jsx
│   └── pages/
│       ├── Home.jsx           /
│       ├── About.jsx          /about
│       ├── Services.jsx       /services
│       ├── Contact.jsx        /contact  (form, donate, map)
│       └── NotFound.jsx       404
└── static-html-version/       Old plain-HTML version (backup)
```

To change text, timings, festivals or contact details, edit **`src/data/siteData.js`** only.

## Before going live – please check

- **Mandir timings** and the **festival list** are sample content – confirm with the committee.
- **Donation**: bank/BSB details are not on the site; add them in `src/pages/Contact.jsx` (donate section) if wanted.
- **Contact form** opens the visitor's email app. For a real form submission, connect Formspree or Web3Forms.

## Deploy

- **Vercel / Netlify**: connect the folder or repo, build command `npm run build`, output folder `dist`. Routing files are already included.
- **cPanel hosting**: run `npm run build` and upload the contents of `dist/`. Add an `.htaccess` rewrite to `index.html` so /about etc. work on refresh.

## Domain suggestions

`.org.au` needs the Association's ABN/incorporation number – which an INC has.

1. `shivmandirtoongabbie.org.au`
2. `australiansanatandharma.org.au`
3. `sanatandharmashivmandir.org.au`
4. `shivmandirsydney.org.au`
