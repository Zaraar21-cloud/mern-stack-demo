// Logo, search with suggestions, the buttons on the right, and the category menu
import { categories, products, freeDeliveryFrom } from "../data.js";
import { countCart } from "../store.js";
import { icon, cutout, money } from "../helpers.js";
import { openCart } from "./cart.js";

const header = document.getElementById("header");

export function startHeader() {
    header.innerHTML = `
        <div class="header-top">
            <a class="logo" href="#/" aria-label="Parcel, home">
                <img src="/images/logo.svg" alt="" width="36" height="36"><span>Parcel</span>
            </a>

            <form class="search" role="search">
                <select aria-label="Search in">
                    <option value="">All</option>
                    ${categories.map(item => `<option value="${item.id}">${item.name}</option>`).join("")}
                </select>
                <input type="search" placeholder="Search products" aria-label="Search products" autocomplete="off">
                <button aria-label="Search">${icon("search")}</button>
                <div class="suggestions" hidden></div>
            </form>

            <div class="header-buttons">
                <a href="#/saved">${icon("heart")} <span>Saved</span></a>
                <a href="#/orders">${icon("orders")} <span>Orders</span></a>
                <button class="cart-button">${icon("cart")} <b></b> <span>Cart</span></button>
            </div>
        </div>

        <nav class="menu" aria-label="Categories">
            <a href="#/shop">All products</a>
            ${categories.map(item => `<a href="#/shop/${item.id}">${item.name}</a>`).join("")}
            <a href="#/help">Help</a>
            <p>Free delivery over ${money(freeDeliveryFrom)}</p>
        </nav>`;

    header.querySelector(".cart-button").addEventListener("click", openCart);
    document.addEventListener("store-change", showCount);
    window.addEventListener("hashchange", markCurrentLink);
    showCount();
    markCurrentLink();
    startSearch();
}

function showCount() {
    const count = countCart();
    const button = header.querySelector(".cart-button");
    button.querySelector("b").textContent = count;
    button.setAttribute("aria-label", `Open cart, items: ${count}`);
}

function markCurrentLink() {
    for (const link of header.querySelectorAll(".menu a, .header-buttons a")) {
        const isCurrent = link.getAttribute("href") === location.hash.split("?")[0];
        link.setAttribute("aria-current", isCurrent ? "page" : "false");
    }
}

// SEARCH
export function searchProducts(text, category = "") {
    const search = text.trim().toLowerCase();
    const inName = product => product.name.toLowerCase().includes(search);
    const inText = product => `${product.category} ${product.text}`.toLowerCase().includes(search);

    const list = category ? products.filter(product => product.category === category) : products;

    // Products with the word in their name come first
    return [
        ...list.filter(inName),
        ...list.filter(product => !inName(product) && inText(product))
    ];
}

function startSearch() {
    const form = header.querySelector(".search");
    const input = form.querySelector("input");
    const select = form.querySelector("select");
    const suggestions = form.querySelector(".suggestions");

    function showSuggestions() {
        const matches = input.value.trim() ? searchProducts(input.value, select.value).slice(0, 5) : [];
        suggestions.hidden = matches.length === 0;
        suggestions.innerHTML = matches.map(product => `
            <a href="#/product/${product.id}">
                <img src="${cutout(product)}" alt="" width="56" height="56">
                <span>${product.name}</span><span>${money(product.price)}</span>
            </a>`).join("");
    }

    select.addEventListener("change", showSuggestions);
    input.addEventListener("input", showSuggestions);
    input.addEventListener("focus", showSuggestions);

    form.addEventListener("submit", function (event) {
        event.preventDefault(); // stop the browser from reloading the page
        const text = input.value.trim();
        const page = select.value ? `#/shop/${select.value}` : "#/shop";
        location.hash = text ? `${page}?search=${encodeURIComponent(text)}` : page;
        suggestions.hidden = true;
    });

    // Arrow keys move through the suggestions, Escape closes them
    form.addEventListener("keydown", function (event) {
        if (event.target === select) return;
        if (event.key === "Escape") suggestions.hidden = true;
        if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;

        const stops = [input, ...suggestions.querySelectorAll("a")];
        const step = event.key === "ArrowDown" ? 1 : -1;
        stops[stops.indexOf(document.activeElement) + step]?.focus();
        event.preventDefault();
    });

    // Close when the visitor goes somewhere else on the page
    form.addEventListener("focusout", function (event) {
        if (!form.contains(event.relatedTarget)) suggestions.hidden = true;
    });

    function syncSearch() {
        suggestions.hidden = true;
        const [path, query] = location.hash.split("?");
        const category = path.split("/")[2];
        input.value = new URLSearchParams(query).get("search") || "";
        select.value = path.startsWith("#/shop/") && categories.some(c => c.id === category) ? category : "";
    }
    syncSearch();
    window.addEventListener("hashchange", syncSearch);
}
