import { findProduct, deliveryOptions } from "../data.js";
import { getOrders, getOrderStep } from "../store.js";
import { cartLine } from "../components/cart.js";
import { boxHTML, tapeBox, newTimeline } from "../components/box.js";
import { icon, cutout, money, safe, deliveryDate, prefersLessMotion } from "../helpers.js";
import { notFoundPage } from "./not-found.js";

const steps = [
    { name: "Packed", icon: "orders" },
    { name: "On the way", icon: "truck" },
    { name: "Delivered", icon: "door" }
];


// LIST OF ALL ORDERS
export function ordersPage(main) {
    const orders = getOrders();

    const emptyMessage = `
        <div class="message">
            <p>Your orders will show up here.</p>
            <a class="main-button" href="#/shop">Start shopping</a>
        </div>`;

    main.innerHTML = `
        <div class="page-top"><h1>Your orders</h1></div>
        ${orders.length > 0 ? `<ul class="orders">${orders.map(orderRow).join("")}</ul>` : emptyMessage}`;
}

function orderRow(order) {
    const step = steps[getOrderStep(order)];
    const date = new Date(order.placedAt).toLocaleDateString("en-IN", { day: "numeric", month: "long" });
    const pictures = order.lines.slice(0, 4).map(function (line) {
        const product = findProduct(line.id);
        if (!product) return "";
        return `<img src="${cutout(product)}" alt="${product.name}" width="96" height="96">`;
    });

    return `
        <li><a href="#/order/${order.number}">
            <span class="order-pictures">${pictures.join("")}</span>
            <span><b>Order ${order.number}</b><small>${date}</small></span>
            <span class="order-status">${icon(step.icon)} ${step.name}</span>
            <b>${money(order.totals.total)}</b>
        </a></li>`;
}

// ONE ORDER WITH TRACKING
export function orderPage(main, number, query) {
    const order = getOrders().find(item => item.number === number);
    if (!order) return notFoundPage(main);

    const isNew = query.has("new"); // true right after checkout
    const lines = order.lines.map(line => ({ ...line, product: findProduct(line.id) }));

    main.innerHTML = `
        <div class="order-top">
            <div>
                <h1>${isNew ? "Order placed, thank you" : `Order ${number}`}</h1>
                <p>${isNew ? `Order ${number}. ` : ""}Arrives ${deliveryDate(order.delivery, order.placedAt)}</p>
            </div>
            ${boxHTML()}
        </div>

        <div class="tracking panel">
            <div class="road"><span class="truck">${icon("truck")}</span></div>
            <ol>${steps.map(step => `<li>${step.name}</li>`).join("")}</ol>
        </div>

        <div class="order-details">
            <ul>${lines.map(line => line.product ? cartLine(line, false) : "<li>Product no longer listed</li>").join("")}</ul>
            <div>
                <h2>Delivery address</h2>
                <p>${safe(order.name)}<br>${safe(order.street)}<br>${safe(order.city)}, ${safe(order.state)} ${safe(order.pin)}<br>Mobile ${safe(order.phone)}</p>
                <h2>Delivery</h2>
                <p>${deliveryOptions[order.delivery].name}, ${money(order.totals.delivery)}</p>
                <h2>Payment</h2>
                <p>${safe(order.payment)}, ${money(order.totals.total)}</p>
            </div>
        </div>`;

    // A new order gets taped in front of you, an old one is already taped
    const timeline = newTimeline();
    tapeBox(timeline, main.querySelector(".box"), 0.5);
    if (!isNew || prefersLessMotion) timeline.progress(1);

    // Check every second if the order has moved
    const tracking = main.querySelector(".tracking");

    function showStep() {
        const current = getOrderStep(order);
        tracking.style.setProperty("--progress", current / (steps.length - 1)); // 0, 0.5 or 1
        [...tracking.querySelectorAll("li")].forEach(function (item, index) {
            item.classList.toggle("done", index <= current);
            item.setAttribute("aria-current", index === current ? "step" : "false");
        });
    }

    setTimeout(showStep, 100); // a short wait, so the truck is seen driving
    const timer = setInterval(function () {
        tracking.isConnected ? showStep() : clearInterval(timer);
    }, 1000);
}
