import { products, categories, findProduct, freeDeliveryFrom, deliveryOptions } from "../data.js";
import { changeCart, isSaved } from "../store.js";
import { openCart } from "../components/cart.js";
import { tile } from "../components/tile.js";
import { icon, cutout, money, priceHTML, starsHTML, deliveryDate, announce } from "../helpers.js";
import { zoomOnHover } from "../animations.js";
import { notFoundPage } from "./not-found.js";

export function productPage(main, id) {
    const product = findProduct(id);
    if (!product) return notFoundPage(main);

    const category = categories.find(item => item.id === product.category);
    const deliveryPrice = product.price >= freeDeliveryFrom ? 0 : deliveryOptions.standard.price;

    // Four other products, the same category first
    const same = products.filter(item => item.id !== id && item.category === product.category);
    const different = products.filter(item => item.category !== product.category);
    const others = [...same, ...different].slice(0, 4);

    main.innerHTML = `
        <nav class="path" aria-label="You are here">
            <a href="#/shop">All products</a> › <a href="#/shop/${category.id}">${category.name}</a> › <span>${product.name}</span>
        </nav>

        <form class="product panel">
            <div class="product-picture"><img src="${cutout(product)}" alt="${product.name}" width="900" height="900"></div>

            <div class="product-info">
                <h1>${product.name}</h1>
                ${starsHTML(product.rating)}
                ${priceHTML(product)}
                <p class="tax">Inclusive of all taxes</p>
                ${product.sizes ? sizePicker(product.sizes) : ""}
                <h2>About this item</h2>
                <p>${product.text}</p>
                <ul>${product.facts.map(fact => `<li>${fact}</li>`).join("")}</ul>
            </div>

            <div class="buy-box">
                <p class="buy-price">${money(product.price)}</p>
                <p>${deliveryPrice === 0 ? "Free delivery" : `${money(deliveryPrice)} delivery`} <b>${deliveryDate("standard")}</b></p>
                <p>Or next day, <b>${deliveryDate("fast")}</b></p>
                <p class="in-stock">In stock</p>
                <label>Quantity
                    <select name="amount">${[1, 2, 3, 4, 5].map(number => `<option>${number}</option>`).join("")}</select>
                </label>
                <button class="main-button" value="cart">Add to cart</button>
                <button class="main-button buy-now" value="buy">Buy now</button>
                <button type="button" class="save-button" data-save="${id}" aria-pressed="${isSaved(id)}">${icon("heart")} Save for later</button>
            </div>
        </form>

        <section class="panel">
            <h2>You may also like</h2>
            <div class="wall">${others.map(tile).join("")}</div>
        </section>`;

    zoomOnHover(main.querySelector(".product-picture"));

    main.querySelector(".product").addEventListener("submit", function (event) {
        event.preventDefault();
        const choices = new FormData(event.target);
        const size = choices.get("size");
        changeCart(id, size ? Number(size) : null, Number(choices.get("amount")));
        announce(`${product.name} added to cart`);

        // event.submitter is the button that was clicked
        if (event.submitter?.value === "buy") {
            location.hash = "#/checkout";
        } else {
            openCart();
        }
    });
}

function sizePicker(sizes) {
    return `
        <fieldset class="sizes">
            <legend>Size (UK)</legend>
            ${sizes.map(size => `
                <label><input type="radio" name="size" value="${size}" required><span>${size}</span></label>`).join("")}
        </fieldset>`;
}
