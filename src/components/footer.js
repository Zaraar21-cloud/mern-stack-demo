import { categories } from "../data.js";

export function startFooter() {
    const footer = document.getElementById("footer");

    footer.innerHTML = `
        <button class="back-to-top">Back to top</button>

        <div class="footer-links">
            <nav aria-label="Shop">
                <h2>Shop</h2>
                <a href="#/shop">All products</a>
                ${categories.map(item => `<a href="#/shop/${item.id}">${item.name}</a>`).join("")}
            </nav>

            <nav aria-label="Your account">
                <h2>Your account</h2>
                <a href="#/orders">Your orders</a>
                <a href="#/saved">Saved items</a>
                <a href="#/checkout">Checkout</a>
            </nav>

            <nav aria-label="Help">
                <h2>Help</h2>
                <a href="#/help/delivery">Delivery</a>
                <a href="#/help/returns">Returns</a>
                <a href="#/help/payment">Payment</a>
                <a href="#/help/tracking">Tracking</a>
            </nav>
        </div>

        <div class="footer-bottom">
            <a class="logo" href="#/"><img src="/images/logo.svg" alt="" width="30" height="30"><span>Parcel</span></a>
            <p>Demo shop. Products, prices and ratings are made up.</p>
        </div>`;

    footer.querySelector(".back-to-top").addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}
