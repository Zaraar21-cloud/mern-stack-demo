# Parcel

A small demo online shop for India, made with HTML5, CSS3 and JavaScript.

## Run it

You need [Node.js](https://nodejs.org) (version 22.12 or newer).

```
npm install
npm run dev
```

The shop opens in your browser. `npm run build` makes the final version in the `dist` folder.

## What works

- Search with suggestions, categories and sorting
- Product pages with sizes
- Filters for price and rating
- Cart and saved products, kept after a refresh
- Checkout, order history and tracking (demo orders move one step every minute)

Payment is pretend. Products, prices and ratings are made up.
Everything is stored in your own browser, there is no server or database yet.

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
