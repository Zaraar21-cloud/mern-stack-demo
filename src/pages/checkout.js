import { deliveryOptions, states } from "../data.js";
import { getCart, getTotals, placeOrder, countCart } from "../store.js";
import { cartLine } from "../components/cart.js";
import { icon, money, deliveryDate } from "../helpers.js";

export function checkoutPage(main) {

    if (countCart() === 0) {
        main.innerHTML = `
            <div class="page-top"><h1>Checkout</h1></div>
            <div class="message">
                <p>Add something to your cart first.</p>
                <a class="main-button" href="#/shop">Start shopping</a>
            </div>`;
        return;
    }

    main.innerHTML = `
        <div class="page-top"><h1>Checkout</h1></div>

        <form class="checkout">
            <div>
                <fieldset>
                    <legend>Address</legend>
                    <div class="two-fields">
                        <label>Full name <input name="name" autocomplete="name" required></label>
                        <label>Mobile number <input name="phone" type="tel" autocomplete="tel-national" inputmode="numeric"
                                pattern="[6-9][0-9]{9}" maxlength="10" title="10 digits, without +91" required></label>
                    </div>
                    <label>Flat, house number, street <input name="street" autocomplete="street-address" required></label>
                    <div class="two-fields">
                        <label>Town or city <input name="city" autocomplete="address-level2" required></label>
                        <label>PIN code <input name="pin" autocomplete="postal-code" inputmode="numeric"
                                pattern="[1-9][0-9]{5}" maxlength="6" title="6 digits" required></label>
                    </div>
                    <label>State
                        <select name="state" autocomplete="address-level1" required>
                            <option value="">Choose a state</option>
                            ${states.map(state => `<option>${state}</option>`).join("")}
                        </select>
                    </label>
                </fieldset>

                <fieldset>
                    <legend>Delivery</legend>
                    ${choice("delivery", "standard", "truck", deliveryOptions.standard.name, `Arrives ${deliveryDate("standard")}`, true)}
                    ${choice("delivery", "fast", "fast", deliveryOptions.fast.name, `Arrives ${deliveryDate("fast")}, ${money(deliveryOptions.fast.price)}`)}
                </fieldset>

                <fieldset>
                    <legend>Payment</legend>
                    ${choice("payment", "UPI", "phone", "UPI", "Demo only, no real money moves", true)}
                    ${choice("payment", "Card", "card", "Credit or debit card", "Demo only, no card number needed")}
                    ${choice("payment", "Cash on delivery", "cash", "Cash on delivery", "Pay when it arrives")}
                </fieldset>
            </div>

            <div class="summary">
                <h2>Order summary</h2>
                <ul></ul>
                <div class="summary-totals"></div>
                <button class="main-button">Place order</button>
            </div>
        </form>`;

    const form = main.querySelector(".checkout");

    function showSummary() {
        const { items, delivery, total } = getTotals(new FormData(form).get("delivery"));
        form.querySelector(".summary ul").innerHTML = getCart().map(line => cartLine(line, false)).join("");
        form.querySelector(".summary-totals").innerHTML = `
            <p><span>Items</span><span>${money(items)}</span></p>
            <p><span>Delivery</span><span>${money(delivery)}</span></p>
            <p class="total"><span>Total</span><span>${money(total)}</span></p>`;
    }

    form.addEventListener("change", showSummary);
    showSummary();

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        stopWatching();
        const details = Object.fromEntries(new FormData(form)); // { name: "...", street: "..." }
        const order = placeOrder(details);
        location.hash = `#/order/${order.number}?new=1`;
    });

    // The cart can still change while this page is open
    function cartChanged() {
        if (!form.isConnected) return stopWatching();
        countCart() === 0 ? checkoutPage(main) : showSummary();
    }

    function stopWatching() {
        document.removeEventListener("store-change", cartChanged);
    }

    document.addEventListener("store-change", cartChanged);
}

// A large radio button with an icon
function choice(name, value, iconName, title, text, isChecked = false) {
    return `
        <label class="choice">
            <input type="radio" name="${name}" value="${value}" ${isChecked ? "checked" : ""}>
            ${icon(iconName)}
            <span><b>${title}</b><small>${text}</small></span>
        </label>`;
}
