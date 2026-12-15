// Small functions used all over the app
import { deliveryOptions } from "./data.js";

export function icon(name) {
    return `<svg class="icon" aria-hidden="true"><use href="/icons.svg#${name}"/></svg>`;
}

// 8999 becomes "₹8,999"
const rupees = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

export function money(amount) {
    return amount === 0 ? "Free" : rupees.format(amount);
}

// Price, old price and discount
export function priceHTML({ price, mrp }) {
    const discount = Math.round((1 - price / mrp) * 100);
    return `
        <p class="price">
            <b>${money(price)}</b>
            <span class="mrp">M.R.P. <s>${money(mrp)}</s></span>
            <span class="discount">${discount}% off</span>
        </p>`;
}

// Five stars, coloured up to the rating
export function starsHTML(rating) {
    return `
        <p class="rating">
            <span class="stars" style="--rating: ${rating}"></span>
            <span><span class="hidden-text">Rated </span>${rating}<span class="hidden-text"> out of 5</span></span>
        </p>`;
}

// "Sat, 19 Dec"
export function deliveryDate(option, from = Date.now()) {
    const date = new Date(from);
    date.setDate(date.getDate() + deliveryOptions[option].days);
    return date.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });
}

// Studio photo with a coloured background
export function photo(product) {
    return `/images/photos/${product.id}.webp`;
}

// The same product without a background
export function cutout(product) {
    return `/images/cutouts/${product.id}.webp`;
}

// Makes text typed by a visitor safe to put inside HTML
export function safe(text) {
    const element = document.createElement("span");
    element.textContent = text;
    return element.innerHTML;
}

// Tells screen readers what just happened
export function announce(text) {
    document.getElementById("announce").textContent = text;
}

export const prefersLessMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
