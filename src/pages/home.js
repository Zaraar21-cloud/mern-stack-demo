import { products, categories, findProduct, freeDeliveryFrom } from "../data.js";
import { heroHTML, startHero } from "../components/hero.js";
import { tile } from "../components/tile.js";
import { photo, money } from "../helpers.js";

export function homePage(main) {
    main.innerHTML = `
        ${heroHTML()}

        <section class="cards" aria-label="Categories">
            ${categories.map(categoryCard).join("")}
            <a class="card" href="#/help/delivery">
                <h2>Free delivery over ${money(freeDeliveryFrom)}</h2>
                <img class="card-drawing" src="/images/delivery.svg" alt="">
                <span class="link">See delivery options</span>
            </a>
        </section>

        <section class="panel">
            <h2>Popular products</h2>
            <div class="wall">${products.map(tile).join("")}</div>
        </section>`;

    startHero(main.querySelector(".hero"));
}

// A white card with a few photos from one category
function categoryCard(category) {
    const pictures = category.pictures.map(function (id) {
        return `<img src="${photo(findProduct(id))}" alt="" width="200" height="200">`;
    });

    return `
        <a class="card" href="#/shop/${category.id}">
            <h2>${category.name}</h2>
            <span class="card-pictures">${pictures.join("")}</span>
            <span class="link">See all in ${category.name}</span>
        </a>`;
}
