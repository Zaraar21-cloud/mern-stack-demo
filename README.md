# Parcel

A demo shop priced in rupees. Pick a product from the open box, compare it with the rest of the catalogue and follow a sample order from packing to delivery.

![Parcel storefront showing the headphones, product picker and categories on desktop and mobile](docs/preview.webp)

[Desktop](docs/desktop.webp) · [Mobile](docs/mobile.webp)

## Try it

Choose **All products**, filter for **4.7 stars and up** and sort by price. Open a product and go back. The address keeps your filters and sort order, so reloading or sharing that link brings up the same selection.

Add a lamp to the cart, then add a second one to see the standard delivery fee drop to zero. You can check out with sample details. No payment goes through.

## Run it

You need [Node.js](https://nodejs.org) (version 22.12 or newer).

```
npm install
npm run dev
```

The shop opens in your browser. `npm run build` makes the final version in the `dist` folder. Run `node --test store.test.js` to check cart recovery, checkout, delivery fees and blocked browser storage.

## What works

- Search with suggestions, categories and sorting
- Product pages with sizes
- Filters for price and rating
- Cart and saved products, kept after a refresh
- Checkout, order history and tracking (demo orders move one step every minute)

The catalogue, prices and ratings are fictional. The cart, saved items and order history stay in browser storage. If storage is blocked, they last only until you reload.

## Where things are

```
index.html          The empty page that JavaScript fills in
public/             Photos, cutouts and icons
src/
  main.js           Starts the app and decides which page to show
  data.js           Products, categories and delivery prices
  store.js          Remembers the cart, saved products and orders
  helpers.js        Small shared functions
  animations.js     Animations used on several pages
  components/       Parts used on several pages: header, cart, box, tile...
  pages/            One file per page
  styles/           One CSS file per part
```

## Modules used

- **Vite** runs the project while you work and builds the final version
- **GSAP** animates the box and the products flying to the cart
- **Fontsource** adds the font, Noto Sans
