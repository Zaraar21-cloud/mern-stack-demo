// The cart that slides in from the right
import { getCart, getTotals, changeCart, countCart } from "../store.js";
import { freeDeliveryFrom } from "../data.js";
import { icon, cutout, money } from "../helpers.js";
import { boxHTML } from "./box.js";

const cart = document.getElementById("cart");

export function startCart() {
    showCart();
    document.addEventListener("store-change", showCart);

    cart.addEventListener("click", function (event) {
        const button = event.target.closest("[data-change]");

        // The close button, or the dark area around the cart
        if (event.target === cart || event.target.closest("[data-close]")) {
            cart.close();
        }

        if (button) {
            const { id, size, change } = button.dataset;
            changeCart(id, size ? Number(size) : null, Number(change));

            // The list was redrawn, so put the keyboard focus back on the same button
            const same = cart.querySelector(`[data-id="${id}"][data-size="${size}"][data-change="${change}"]`);
            (same || cart.querySelector("[data-close]")).focus();
        }
    });
}

export function openCart() {
    if (!cart.open) cart.showModal();
}

function showCart() {
    cart.innerHTML = `
        <div class="cart-top">
            <h2>Your cart</h2>
            <button class="round-button" data-close aria-label="Close cart">${icon("close")}</button>
        </div>
        ${countCart() === 0 ? emptyCart() : fullCart()}`;
}

function emptyCart() {
    return `
        <div class="cart-empty">
            ${boxHTML("", "open")}
            <p>Your cart is empty</p>
            <a class="main-button" href="#/shop" data-close>Start shopping</a>
        </div>`;
}

function fullCart() {
    const { items, delivery, total } = getTotals();
    const missing = freeDeliveryFrom - items;

    return `
        <ul class="cart-lines">${getCart().map(line => cartLine(line)).join("")}</ul>
        <div class="cart-bottom">
            ${missing > 0 ? `<p class="cart-tip">${icon("truck")} ${money(missing)} more for free delivery</p>` : ""}
            <p><span>Delivery</span><span>${money(delivery)}</span></p>
            <p class="total"><span>Total</span><span>${money(total)}</span></p>
            <a class="main-button" href="#/checkout" data-close>Proceed to checkout</a>
        </div>`;
}

// One product in the cart, the checkout or an order
export function cartLine({ id, size, amount, product }, canChange = true) {
    const details = `data-id="${id}" data-size="${size || ""}"`;

    return `
        <li class="cart-line">
            <a href="#/product/${id}" aria-label="${product.name}">
                <img src="${cutout(product)}" alt="" width="84" height="84">
            </a>
            <div>
                <h3>${product.name}</h3>
                <p>${money(product.price)}${size ? `, size ${size}` : ""}</p>
            </div>
            ${canChange ? `
                <div class="amount">
                    <button class="round-button" ${details} data-change="-1" aria-label="Remove one ${product.name}">${icon("minus")}</button>
                    <b>${amount}</b>
                    <button class="round-button" ${details} data-change="1" aria-label="Add one ${product.name}">${icon("plus")}</button>
                </div>` : `<b class="amount">Qty ${amount}</b>`}
        </li>`;
}
