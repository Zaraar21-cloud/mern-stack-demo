// The starting point of the app
import "@fontsource-variable/noto-sans";
import "./styles/base.css";
import "./styles/header.css";
import "./styles/hero.css";
import "./styles/products.css";
import "./styles/cart.css";
import "./styles/pages.css";
import "./styles/footer.css";

import { startHeader } from "./components/header.js";
import { startFooter } from "./components/footer.js";
import { startCart } from "./components/cart.js";
import { updateTiles } from "./components/tile.js";
import { changeCart, toggleSaved, isSaved } from "./store.js";
import { findProduct } from "./data.js";
import { announce } from "./helpers.js";
import { animateChange, flyToCart } from "./animations.js";

import { homePage } from "./pages/home.js";
import { shopPage } from "./pages/shop.js";
import { productPage } from "./pages/product.js";
import { savedPage } from "./pages/saved.js";
import { checkoutPage } from "./pages/checkout.js";
import { ordersPage, orderPage } from "./pages/orders.js";
import { helpPage } from "./pages/help.js";
import { notFoundPage } from "./pages/not-found.js";

const main = document.getElementById("main");

// ROUTER: the part of the address after # decides which page to show
const pages = {
    home: homePage,
    shop: shopPage,
    product: productPage,
    saved: savedPage,
    checkout: checkoutPage,
    orders: ordersPage,
    order: orderPage,
    help: helpPage
};

function showPage() {
    // "#/product/lamp" becomes name "product" and id "lamp"
    const [path, query] = location.hash.replace("#/", "").split("?");
    const [name, id] = path.split("/");
    const pageName = name || "home";
    const page = pages[pageName] || notFoundPage;

    document.getElementById("cart").close();
    page(main, id, new URLSearchParams(query));

    const title = main.querySelector("h1").textContent.trim();
    document.title = pageName === "home" ? "Parcel" : `${title} | Parcel`;
}

window.addEventListener("hashchange", function () {
    if (location.hash === "#main") return; // the "Skip to content" link

    animateChange(function () {
        showPage();
        window.scrollTo(0, 0);
        main.focus({ preventScroll: true });
    });
});

// Add and save buttons appear on many pages, so we listen for them in one place
document.addEventListener("click", function (event) {
    const addButton = event.target.closest("[data-add]");
    const saveButton = event.target.closest("[data-save]");

    if (addButton) {
        const product = findProduct(addButton.dataset.add);

        if (product.sizes) {
            location.hash = `#/product/${product.id}`; // choose a size first
        } else {
            changeCart(product.id, null, 1);
            flyToCart(product, addButton.closest(".tile").querySelector("img"));
            announce(`${product.name} added to cart`);
        }
    }

    if (saveButton) {
        const product = findProduct(saveButton.dataset.save);
        toggleSaved(product.id);
        announce(isSaved(product.id) ? `${product.name} saved` : `${product.name} no longer saved`);
    }
});

document.addEventListener("store-change", updateTiles);

startHeader();
startFooter();
startCart();
showPage();
