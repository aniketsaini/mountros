# Mountros – perfume website (frontend)

React 19 + Vite + React Router. Frontend only; a Node.js backend can be plugged in later.

## Run it

```bash
npm install
npm run dev      # development server at http://localhost:5173
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Where things are

```
index.html              default SEO tags, favicon, manifest
public/                 robots.txt, sitemap.xml, social share image
src/
  config/site.js        brand name, domain, email, currency, nav links  <- edit first
  data/products.js      temporary product catalogue (shape of the future API)
  services/api.js       the ONLY place that reads data; swap for fetch() later
  context/CartContext   cart state (saved in the browser for now)
  styles/global.css     colours, fonts, spacing, buttons
  components/           Header, Footer, CartDrawer, ProductCard, Seo, Logo ...
  components/home/      the home page sections, top to bottom
  pages/                Home, Shop, ProductDetail, About, Contact, NotFound
```

Each component has its own `.css` file beside it.

## Before going live

- `src/config/site.js`: set the real domain, email, phone and social links.
- `public/robots.txt` and `public/sitemap.xml`: replace `www.mountros.com` with the real domain.
- `src/data/products.js`: names, prices, notes, ratings and review counts are sample content.
- Product and flower visuals are SVG illustrations. To use photos, add an `image`
  field to each product and render it where `<PerfumeBottle />` is used.
- About page text is draft copy.
- The host must serve `index.html` for every route (`public/_redirects` covers Netlify-style hosts).

## Deploying (GitHub Pages)

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it.
One-time setup: repository **Settings -> Pages -> Source: GitHub Actions**.
The workflow sets the sub-folder (`/mountros/`) automatically, and copies `index.html` to `404.html`
so page links work when opened directly.

## Connecting the Node.js backend later

1. Add `VITE_API_URL` to a `.env` file.
2. In `src/services/api.js`, replace each function body with the `fetch()` call shown in its comment.
3. Hook the disabled Checkout button in `CartDrawer.jsx` to the order endpoint.

## SEO notes

- Every page sets its own title, description, canonical URL and Open Graph tags through `<Seo />`.
- Home has Organization structured data; product pages have Product structured data.
- Google renders this JavaScript app fine. For the strongest SEO and social previews on
  every product URL, add prerendering or server rendering when the backend is built.
