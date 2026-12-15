import { boxHTML } from "../components/box.js";

export function notFoundPage(main) {

    main.innerHTML = `
        <div class="page-top"><h1>Page not found</h1></div>
        <div class="message">
            ${boxHTML("", "open")}
            <p>There is nothing at this address.</p>
            <a class="main-button" href="#/">Go to the home page</a>
        </div>`;
}
