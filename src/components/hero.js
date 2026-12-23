// Home page banner: products come out of a box
import { findProduct, heroProducts } from "../data.js";
import { changeCart } from "../store.js";
import { icon, cutout, priceHTML, announce, prefersLessMotion } from "../helpers.js";
import { followMouse } from "../animations.js";
import { boxHTML, moveFlaps, tapeBox, removeTape, newTimeline } from "./box.js";

const list = heroProducts.map(findProduct);
let current = 0;

export function heroHTML() {
    return `
        <section class="hero" aria-label="Featured products">
            <div class="hero-text">
                <h1 class="hero-name"></h1>
                <p class="hero-about"></p>
                <div class="hero-price"></div>
                <div class="hero-buttons">
                    <button class="main-button hero-add"></button>
                    <a class="plain-button hero-link">See details</a>
                </div>
            </div>

            <div class="pick-products" role="group" aria-label="Choose a featured product">
                ${list.map((p, i) => `<button data-pick="${i}" aria-label="Show ${p.name}"><img alt="" src="${cutout(p)}"></button>`).join("")}
            </div>
            <div class="hero-box">${boxHTML('<div class="hero-lean"><img class="hero-product" alt=""></div>')}</div>

            <button class="hero-arrow" data-step="-1" aria-label="Previous product">${icon("previous")}</button>
            <button class="hero-arrow" data-step="1" aria-label="Next product">${icon("next")}</button>
        </section>`;
}

export function startHero(hero) {
    const text = hero.querySelector(".hero-text");
    const image = hero.querySelector(".hero-product");
    const box = hero.querySelector(".box");
    let timeline;

    // Load all pictures now, so switching is instant
    list.forEach(product => { new Image().src = cutout(product); });

    function fillIn() {
        const product = list[current];
        hero.querySelector(".hero-name").textContent = product.name;
        hero.querySelector(".hero-about").textContent = product.text;
        image.src = cutout(product);
        image.alt = product.name;
        hero.dataset.selection = product.id;
        hero.querySelectorAll("[data-pick]").forEach((button, i) => {
            button.setAttribute("aria-pressed", String(i === current));
        });
        hero.querySelector(".hero-price").innerHTML = priceHTML(product);
        hero.querySelector(".hero-add").textContent = product.sizes ? "Choose size" : "Add to cart";
        hero.querySelector(".hero-link").href = `#/product/${product.id}`;
    }

    // Starts a new animation. "addSteps" puts the steps on the timeline.
    function play(addSteps) {
        timeline?.progress(1); // finish the previous one first
        timeline = newTimeline();
        addSteps(timeline);
        if (prefersLessMotion) timeline.progress(1);
    }

    function productOut(steps, when) {
        moveFlaps(steps, box, "open", when);
        steps.set(image, { yPercent: 45, scale: 0.25, opacity: 1 }, when);
        steps.to(image, { yPercent: 0, scale: 1, duration: 0.7, ease: "power3.out" }, when + 0.12);
        steps.to(text, { opacity: 1, duration: 0.3 }, when);
    }

    function productIn(steps) {
        steps.to(image, { yPercent: 45, scale: 0.25, duration: 0.32, ease: "back.in(1.4)" }, 0);
        steps.set(image, { opacity: 0 }, 0.5);
        moveFlaps(steps, box, "closed", 0.26);
    }

    // Next and previous: one product goes in, another comes out
    hero.addEventListener("click", function (event) {
        const button = event.target.closest("[data-step], [data-pick]");
        if (!button) return;

        play(function (steps) {
            productIn(steps);
            steps.to(text, { opacity: 0, duration: 0.2 }, 0.35);
            steps.call(function () {
                current = button.hasAttribute("data-pick") ? Number(button.dataset.pick)
                    : (current + Number(button.dataset.step) + list.length) % list.length;
                fillIn();
                announce(list[current].name);
            }, null, 0.6);
            productOut(steps, 0.66);
        });
    });

    // Add to cart: pack it, tape it, then open the box again
    hero.querySelector(".hero-add").addEventListener("click", function () {
        const product = list[current];

        if (product.sizes) {
            location.hash = `#/product/${product.id}`;
            return;
        }

        changeCart(product.id, null, 1);
        announce(`${product.name} added to cart`);

        play(function (steps) {
            productIn(steps);
            tapeBox(steps, box, 0.6);
            removeTape(steps, box, 1.5);
            productOut(steps, 1.6);
        });
    });

    followMouse(hero, hero.querySelector(".hero-lean"));

    fillIn();
    image.style.opacity = 0;
    play(steps => productOut(steps, 0.25));
}
