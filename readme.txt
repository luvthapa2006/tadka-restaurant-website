Tadka Restaurant Website — Code Directory and Website Map

Repository Tree (key files)
.
├── AGENTS.md
├── index.html
├── netlify.toml
├── package.json
├── postcss.config.js
├── tailwind.config.ts
├── tsconfig.json
├── vite.config.ts
├── vite.config.server.ts
├── public/
│   ├── placeholder.svg
│   └── robots.txt
├── client/
│   ├── App.tsx
│   ├── global.css
│   ├── vite-env.d.ts
│   ├── pages/
│   │   ├── Index.tsx            # Homepage sections: Hero, About, Featured, Testimonials
│   │   ├── Menu.tsx             # Menu with categories + search
│   │   ├── Reservation.tsx      # Placeholder (booking form to be added)
│   │   ├── Gallery.tsx          # Placeholder (responsive grid to be added)
│   │   ├── Contact.tsx          # Placeholder (map + form to be added)
│   │   └── NotFound.tsx
│   ├── components/
│   │   ├── site/
│   │   │   ├── Layout.tsx       # Global Navbar + Footer wrapper
│   │   │   ├── Navbar.tsx       # Sticky, smooth scroll, theme toggle, CTA
│   │   │   ├── Footer.tsx       # Address, phone, email, socials
│   │   │   ├── ThemeToggle.tsx  # Light/Dark switch
│   │   │   ├── Hero.tsx
│   │   │   ├── About.tsx
│   │   │   ├── FeaturedDishes.tsx
│   │   │   ├── Testimonials.tsx
│   │   │   └── PlaceholderPage.tsx
│   │   └── ui/
│   │       ├── button.tsx
│   │       ├── sonner.tsx
│   │       ├── toast.tsx
│   │       └── tooltip.tsx
│   ├── data/
│   │   └── menu.ts              # Example menu data + categories
│   └── lib/
│       └── utils.ts
├── server/
│   ├── index.ts
│   ├── node-build.ts
│   └── routes/
│       └── demo.ts
└── shared/
    └── api.ts

Website Map
Base URL: https://b885c100c1a444da9eae5468b6679ee3-1a776a2a716543b294e6642ad.fly.dev

Top-level routes
- /                    Home
  - #about            About section
  - #menu             Featured dishes section
  - #testimonials     Testimonials slider
- /menu               Menu (filter/search + categories)
- /reservations       Reservations (placeholder)
- /gallery            Gallery (placeholder)
- /contact            Contact (placeholder)

Navigation (client/components/site/Navbar.tsx)
- Links: About(#about), Featured(#menu), Testimonials(#testimonials), Menu(/menu), Gallery(/gallery), Contact(/contact)
- CTA: Book a Table → /reservations
- Theme toggle: light/dark persisted in localStorage

Sitemap (XML)
Save the following as public/sitemap.xml for production builds.

<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://b885c100c1a444da9eae5468b6679ee3-1a776a2a716543b294e6642ad.fly.dev/</loc>
    <lastmod>2025-09-22</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://b885c100c1a444da9eae5468b6679ee3-1a776a2a716543b294e6642ad.fly.dev/menu</loc>
    <lastmod>2025-09-22</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://b885c100c1a444da9eae5468b6679ee3-1a776a2a716543b294e6642ad.fly.dev/reservations</loc>
    <lastmod>2025-09-22</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://b885c100c1a444da9eae5468b6679ee3-1a776a2a716543b294e6642ad.fly.dev/gallery</loc>
    <lastmod>2025-09-22</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  <url>
    <loc>https://b885c100c1a444da9eae5468b6679ee3-1a776a2a716543b294e6642ad.fly.dev/contact</loc>
    <lastmod>2025-09-22</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
</urlset>

Robots.txt (public/robots.txt)
User-agent: *
Allow: /
Sitemap: https://b885c100c1a444da9eae5468b6679ee3-1a776a2a716543b294e6642ad.fly.dev/sitemap.xml

Meta tags (index.html)
- Title: Tadka — Modern Indian Restaurant | Book a Table
- Description: Tadka is a modern Indian restaurant. Explore our menu, book a table, view the gallery, and contact us. Authentic flavors, stylish ambience.
- Open Graph: og:title, og:description, og:type, og:url, og:image

Notes
- Global layout is defined in client/components/site/Layout.tsx and applied in client/App.tsx.
- Smooth scroll is enabled via html.scroll-behavior and <html class="scroll-smooth"> in index.html.
- Theme colors are HSL variables in client/global.css and consumed by tailwind.config.ts.
