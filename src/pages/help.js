import { deliveryOptions, freeDeliveryFrom } from "../data.js";
import { money } from "../helpers.js";

const { standard, fast } = deliveryOptions;

const topics = [
    { id: "delivery", title: "Delivery", text: `Standard delivery takes ${standard.days} days and costs ${money(standard.price)}. It is free when you spend ${money(freeDeliveryFrom)} or more. Next day delivery costs ${money(fast.price)}.` },
    { id: "returns", title: "Returns", text: "Changed your mind? Send it back within 30 days, in the box it came in." },
    { id: "payment", title: "Payment", text: "This is a demo, so no real money moves. Choose UPI, card or cash on delivery at checkout." },
    { id: "tracking", title: "Tracking", text: "Open your order to see where it is. Demo orders move one step every minute." }
];

export function helpPage(main, openTopic = "delivery") {

    main.innerHTML = `
        <div class="page-top"><h1>Help</h1></div>
        <div class="help">
            ${topics.map(topic => `
                <details name="help" ${topic.id === openTopic ? "open" : ""}>
                    <summary>${topic.title}</summary>
                    <p>${topic.text}</p>
                </details>`).join("")}
        </div>`;
}
