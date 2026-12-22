# Australian Sanatan Dharma Association INC (Shiv Mandir) – Website

Static website (HTML + CSS + JS, no build step). Open `index.html` in a browser to view.

## Folder structure

```
Sanatan Dharma/
├── index.html          Home – hero, about intro, services, timings, festivals, gallery, donate CTA
├── about.html          About Us – story, mission/vision, deities, core values
├── services.html       Poojas & Events – temple poojas, sanskaars, festival calendar, programs
├── contact.html        Contact – address, phone, email, enquiry form, donation info, Google Map
├── README.md
└── assets/
    ├── css/style.css   All styles (colours/fonts set as variables at the top)
    ├── js/main.js      Mobile menu, scroll animations, back-to-top, contact form
    └── images/         Temple photos
```

## Before going live – please check

- **Mandir timings** (Home + Contact) and the **festival list** are sample content – confirm with the committee.
- **Donation**: bank/BSB details are not on the site; add them in `contact.html` (`#donate` section) if wanted.
- **Contact form** opens the visitor's email app. For a real form submission, connect a service such as Formspree or Web3Forms.

## Domain suggestions

Check availability at any registrar (VentraIP, Crazy Domains, GoDaddy). `.org.au` needs the Association's ABN/incorporation number – which an INC has.

1. `shivmandirtoongabbie.org.au`
2. `australiansanatandharma.org.au`
3. `sanatandharmashivmandir.org.au`
4. `shivmandirsydney.org.au`
5. `asdashivmandir.org` / `.com.au`

## Hosting

Any static host works: Netlify, Vercel, GitHub Pages, Cloudflare Pages, or regular cPanel hosting – just upload the whole folder.
