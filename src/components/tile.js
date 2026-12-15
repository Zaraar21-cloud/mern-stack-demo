// One product card: picture (the studio photo appears on hover), name, rating, price, delivery and buttons
import { getCart, isSaved } from "../store.js";
import { findProduct, freeDeliveryFrom } from "../data.js";
import { icon, cutout, photo, priceHTML, starsHTML, deliveryDate } from "../helpers.js";

export function tile(product) {
    const delivery = product.price >= freeDeliveryFrom ? "Free delivery" : "Delivery";

    return `
        <article class="tile" style="view-transition-name: product-${product.id}">
            <a href="#/product/${product.id}">
                <span class="tile-picture">
                    <img src="${cutout(product)}" alt="" loading="lazy" width="900" height="900">
                    <img class="tile-photo" src="${photo(product)}" alt="" loading="lazy" width="1000" height="1000">
                </span>
                <h3>${product.name}</h3>
            </a>
            ${starsHTML(product.rating)}
            ${priceHTML(product)}
            <p class="tile-delivery">${delivery} <b>${deliveryDate("standard")}</b></p>
            <button class="main-button" data-add="${product.id}" aria-label="${addText(product)}: ${product.name}">${addText(product)}</button>
            <button class="save-button" data-save="${product.id}" aria-pressed="${isSaved(product.id)}"
                    aria-label="Save ${product.name}">${icon("heart")}</button>
        </article>`;
}

function addText(product) {
    const lines = getCart().filter(line => line.id === product.id);
    const amount = lines.reduce((sum, line) => sum + line.amount, 0);

    if (product.sizes) return "Choose size";
    return amount > 0 ? `Add to cart (${amount})` : "Add to cart";
}

// Runs every time the cart or the saved list changes
export function updateTiles() {
    for (const button of document.querySelectorAll("[data-add]")) {
        button.textContent = addText(findProduct(button.dataset.add));
    }
    for (const button of document.querySelectorAll("[data-save]")) {
        button.setAttribute("aria-pressed", isSaved(button.dataset.save));
    }
}
