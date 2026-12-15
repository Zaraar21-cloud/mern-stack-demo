// The store remembers the cart, saved products and orders.
// It keeps them in the browser (localStorage), so they survive a refresh.
import { findProduct, deliveryOptions, freeDeliveryFrom } from "./data.js";

const state = {
    cart: load("cart"),     // [{ id: "sneakers", size: 8, amount: 2 }]
    saved: load("saved"),   // ["lamp", "chair"]
    orders: load("orders")  // newest first
};

function load(name) {
    try {
        return JSON.parse(localStorage.getItem("parcel-india-" + name)) || [];
    } catch {
        return [];
    }
}

function save(name) {
    localStorage.setItem("parcel-india-" + name, JSON.stringify(state[name]));
    // Tell the rest of the app that something changed
    document.dispatchEvent(new CustomEvent("store-change"));
}

// CART
export function getCart() {
    return state.cart.map(line => ({ ...line, product: findProduct(line.id) }));
}

export function changeCart(id, size, change) {
    let line = state.cart.find(item => item.id === id && item.size === size);

    if (!line) {
        line = { id, size, amount: 0 };
        state.cart.push(line);
    }

    line.amount += change;
    state.cart = state.cart.filter(item => item.amount > 0);
    save("cart");
}

export function countCart() {
    return state.cart.reduce((sum, line) => sum + line.amount, 0);
}

export function getTotals(delivery = "standard") {
    const items = getCart().reduce((sum, line) => sum + line.amount * line.product.price, 0);
    const isFree = delivery === "standard" && items >= freeDeliveryFrom;
    const deliveryPrice = isFree ? 0 : deliveryOptions[delivery].price;
    return { items, delivery: deliveryPrice, total: items + deliveryPrice };
}

// SAVED PRODUCTS
export function isSaved(id) {
    return state.saved.includes(id);
}

export function getSaved() {
    return state.saved.map(findProduct);
}

export function toggleSaved(id) {
    state.saved = isSaved(id) ? state.saved.filter(item => item !== id) : [id, ...state.saved];
    save("saved");
}

// ORDERS
export function placeOrder(details) {
    const order = {
        ...details,
        number: String(Date.now()).slice(-6),
        placedAt: Date.now(),
        lines: state.cart,
        totals: getTotals(details.delivery)
    };

    state.orders.unshift(order);
    state.cart = [];
    save("orders");
    save("cart");
    return order;
}

export function getOrders() {
    return state.orders;
}

// Demo orders move one step every minute: 0 = packed, 1 = on the way, 2 = delivered
export function getOrderStep(order) {
    const minutes = (Date.now() - order.placedAt) / 60000;
    return Math.min(Math.floor(minutes), 2);
}
