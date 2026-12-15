import { getSaved } from "../store.js";
import { tile } from "../components/tile.js";

export function savedPage(main) {
    const saved = getSaved();

    const tiles = `
        <section class="panel" aria-label="Saved items"><div class="wall">${saved.map(tile).join("")}</div></section>`;

    const emptyMessage = `
        <div class="message">
            <p>Tap the heart on a product to keep it here.</p>
            <a class="main-button" href="#/shop">Find something</a>
        </div>`;

    main.innerHTML = `
        <div class="page-top"><h1>Saved items</h1></div>
        ${saved.length > 0 ? tiles : emptyMessage}`;
}
