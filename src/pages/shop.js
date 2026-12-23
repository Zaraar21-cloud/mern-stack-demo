import { categories } from "../data.js";
import { searchProducts } from "../components/header.js";
import { tile } from "../components/tile.js";
import { safe } from "../helpers.js";
import { animateChange } from "../animations.js";

const sorters = {
    popular: (a, b) => b.rating - a.rating,
    cheap: (a, b) => a.price - b.price,
    expensive: (a, b) => b.price - a.price
};

const priceRanges = [
    { name: "Any price", from: 0, to: Infinity },
    { name: "Under ₹2,000", from: 0, to: 1999 },
    { name: "₹2,000 to ₹4,000", from: 2000, to: 4000 },
    { name: "Over ₹4,000", from: 4001, to: Infinity }
];

export function shopPage(main, categoryId = "", query) {
    const search = query.get("search") || "";
    const category = categories.find(item => item.id === categoryId);
    const list = searchProducts(search, category?.id);

    let title = category ? category.name : "All products";
    if (search) title = `Results for “${safe(search)}”`;

    main.innerHTML = `
        <div class="shop">
            <form class="filters" aria-label="Filters">
                <h2>Category</h2>
                ${[{ id: "", name: "All products" }, ...categories].map(item => categoryLink(item, categoryId, search)).join("")}

                <fieldset>
                    <legend>Price</legend>
                    ${priceRanges.map((range, index) => `
                        <label><input type="radio" name="price" value="${index}" ${index === 0 ? "checked" : ""}> ${range.name}</label>`).join("")}
                </fieldset>

                <fieldset>
                    <legend>Rating</legend>
                    <label><input type="checkbox" name="topRated"> 4.7 stars and up</label>
                </fieldset>
                <button type="button" class="plain-button reset-filters">Clear filters</button>
            </form>

            <div>
                <div class="shop-top">
                    <div><h1>${title}</h1><p class="result-count" aria-live="polite"></p></div>
                    <label>Sort by
                        <select name="sort">
                            <option value="popular">Top rated</option>
                            <option value="cheap">Price: low to high</option>
                            <option value="expensive">Price: high to low</option>
                        </select>
                    </label>
                </div>
                <section class="results" aria-label="Products"></section>
            </div>
        </div>`;

    const filters = main.querySelector(".filters");
    const sort = main.querySelector(".shop-top select");

    // Restore the catalogue on reload and when returning from a product.
    const price = query.get("price");
    if (priceRanges.some((_,i) => String(i) === price)) filters.price.value = price;
    filters.topRated.checked = query.get("rated") === "1";
    if (Object.hasOwn(sorters, query.get("sort"))) sort.value = query.get("sort");

    function showResults() {
        const range = priceRanges[filters.price.value];
        const lowestRating = filters.topRated.checked ? 4.7 : 0;

        const results = list
            .filter(product => product.price >= range.from && product.price <= range.to)
            .filter(product => product.rating >= lowestRating)
            .sort(sorters[sort.value]);

        main.querySelector(".result-count").textContent = `${results.length} of ${list.length} products`;
        main.querySelector(".results").innerHTML = results.length > 0
            ? `<div class="wall">${results.map(tile).join("")}</div>`
            : `<div class="message">
                   <p>No products match. Try another word or fewer filters.</p>
                   <a class="main-button" href="#/shop">See all products</a>
               </div>`;
    }

    function update() {
        const params = new URLSearchParams();
        if (search) params.set("search", search);
        if (filters.price.value !== "0") params.set("price", filters.price.value);
        if (filters.topRated.checked) params.set("rated", "1");
        if (sort.value !== "popular") params.set("sort", sort.value);
        const path = location.hash.split("?")[0];
        history.replaceState(null, "", path + (params.size ? "?" + params : ""));
        animateChange(showResults);
    }
    filters.addEventListener("change", update);
    sort.addEventListener("change", update);
    filters.querySelector(".reset-filters").addEventListener("click", () => {
        filters.reset();
        sort.value = "popular";
        update();
    });
    showResults();
}

function categoryLink(item, currentId, search) {
    const address = `#/shop${item.id ? "/" + item.id : ""}${search ? "?search=" + encodeURIComponent(search) : ""}`;
    return `<a href="${address}" ${item.id === currentId ? 'aria-current="page"' : ""}>${item.name}</a>`;
}
