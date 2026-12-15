// Animations that are used on several pages
import gsap from "gsap";
import { cutout, prefersLessMotion } from "./helpers.js";

// Changes the page and lets the browser animate from the old to the new version
export function animateChange(change) {
    if (document.startViewTransition && !prefersLessMotion) {
        // The browser may skip the animation, for example in a hidden tab. That is fine.
        document.startViewTransition(change).ready.catch(() => {});
    } else {
        change();
    }
}

// A copy of the product flies from its card to the cart button
export function flyToCart(product, startElement) {
    const cartButton = document.querySelector(".cart-button");
    if (prefersLessMotion || !startElement) return;

    const start = startElement.getBoundingClientRect();
    const end = cartButton.getBoundingClientRect();

    const copy = new Image();
    copy.src = cutout(product);
    copy.className = "flying";
    copy.style.left = `${start.left}px`;
    copy.style.top = `${start.top}px`;
    copy.style.width = `${start.width}px`;
    document.body.append(copy);

    const moveX = end.left + end.width / 2 - (start.left + start.width / 2);
    const moveY = end.top + end.height / 2 - (start.top + start.height / 2);

    // x and y use different speeds, which makes a curve
    gsap.timeline({ onComplete: () => copy.remove() })
        .to(copy, { x: moveX, duration: 0.75, ease: "power1.in" }, 0)
        .to(copy, { y: moveY, duration: 0.75, ease: "power3.out" }, 0)
        .to(copy, { scale: 0.08, rotation: 20, duration: 0.75, ease: "power2.in" }, 0)
        .fromTo(cartButton, { scale: 1.18 }, { scale: 1, duration: 0.5, ease: "elastic.out(1, 0.4)" }, 0.72);
}

// The picture zooms in where the mouse points
export function zoomOnHover(box) {
    const image = box.querySelector("img");

    box.addEventListener("mousemove", function (event) {
        const { left, top, width, height } = box.getBoundingClientRect();
        const x = (event.clientX - left) / width * 100;
        const y = (event.clientY - top) / height * 100;
        image.style.transformOrigin = `${x}% ${y}%`;
    });
}

// The product in the box leans towards the mouse
export function followMouse(area, element) {
    if (prefersLessMotion) return;
    const moveX = gsap.quickTo(element, "x", { duration: 0.6, ease: "power3" });
    const turn = gsap.quickTo(element, "rotation", { duration: 0.6, ease: "power3" });

    area.addEventListener("mousemove", function (event) {
        const fromCentre = event.clientX / window.innerWidth - 0.5; // -0.5 to 0.5
        moveX(fromCentre * 26);
        turn(fromCentre * 7);
    });

    area.addEventListener("mouseleave", function () {
        moveX(0);
        turn(0);
    });
}
