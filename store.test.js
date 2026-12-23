import test from "node:test";
import assert from "node:assert/strict";

const storage = new Map([
    ["parcel-india-cart", JSON.stringify([null, { id: "gone", amount: 2 },
        { id: "lamp", amount: 1 }, { id: "watch", amount: -1 }])],
    ["parcel-india-saved", '["lamp","removed"]'],
    ["parcel-india-orders", "[null]"]
]);
const notice = {};
globalThis.document = { dispatchEvent() {}, getElementById: () => notice };
Object.defineProperty(globalThis, "localStorage", { configurable: true, value: {
    getItem: key => storage.get(key),
    setItem: (key, value) => storage.set(key, value)
} });

test("recovery, delivery charges and order history survive reload", async () => {
    const shop = await import("./src/store.js");
    assert.deepEqual(shop.getSaved().map(p => p.id), ["lamp"]);
    assert.equal(shop.countCart(), 1);
    assert.equal(shop.getTotals().delivery, 79);
    shop.changeCart("lamp", undefined, 1);
    assert.equal(shop.getTotals().delivery, 0);
    const order = shop.placeOrder({ delivery: "standard" });
    assert.equal(order.totals.total, 3598);
    const reopened = await import("./src/store.js?reload");
    assert.equal(reopened.countCart(), 0);
    assert.equal(reopened.getOrders().length, 1);
    assert.equal(reopened.getOrders()[0].lines[0].amount, 2);
    assert.equal(reopened.getOrderStep({ placedAt: Date.now() + 1000 }), 0);
});

test("blocked storage still allows edits in this tab", async () => {
    localStorage.setItem = () => { throw new Error("Storage disabled"); };
    const shop = await import("./src/store.js?blocked");
    shop.changeCart("lamp", undefined, 1);
    assert.equal(shop.countCart(), 1);
    assert.match(notice.textContent, /this tab/);
});
