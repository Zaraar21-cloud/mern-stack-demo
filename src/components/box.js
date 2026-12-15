// The cardboard box. It is drawn in two layers, so a product can stand between them.
import gsap from "gsap";

// Corner points of each flap, when open and when closed
const flaps = {
    "back-left": { open: "0,100 200,0 144,-56 -56,44", closed: "0,100 200,0 300,50 100,150" },
    "back-right": { open: "200,0 400,100 456,44 256,-56", closed: "200,0 400,100 300,150 100,50" },
    "front-right": { open: "200,200 400,100 456,156 256,256", closed: "200,200 400,100 300,50 100,150" },
    "front-left": { open: "0,100 200,200 144,256 -56,156", closed: "0,100 200,200 300,150 100,50" }
};

export function boxHTML(inside = "", position = "closed") {
    const flap = (name, colour) =>
        `<polygon data-flap="${name}" fill="${colour}" points="${flaps[name][position]}"/>`;

    return `
        <div class="box">
            <!-- Behind the product: shadow, inside of the box, back flaps -->
            <svg viewBox="-70 -60 540 420" aria-hidden="true">
                <polygon class="box-shadow" points="0,250 200,350 400,250 600,268 400,368"/>
                <polygon fill="#4f2d10" points="200,0 400,100 200,200 0,100"/>
                <polygon fill="#7d4c20" points="200,0 400,100 400,200 200,100"/>
                ${flap("back-left", "#e0a763")}
                ${flap("back-right", "#f2c88e")}
            </svg>

            <div class="box-inside">${inside}</div>

            <!-- In front of the product: two sides, printed symbols, front flaps, tape -->
            <svg viewBox="-70 -60 540 420" aria-hidden="true">
                <polygon fill="#d99a55" points="0,100 200,200 200,350 0,250"/>
                <polygon fill="#b97a3a" points="400,100 200,200 200,350 400,250"/>
                <path fill="#6b3d14" transform="matrix(1 .5 0 1 26 196)"
                      d="M0 14 11 0l11 14h-7v22H7V14zM30 14 41 0l11 14h-7v22h-8V14zM0 42h52v5H0z"/>
                ${flap("front-right", "#e0a763")}
                ${flap("front-left", "#f2c88e")}
                <polygon class="box-tape" points="80,60 120,40 320,140 320,215 280,235 280,160"/>
            </svg>
        </div>`;
}

export function newTimeline() {
    return gsap.timeline();
}

// "position" is open or closed, "when" is the start time in seconds
export function moveFlaps(timeline, box, position, when) {
    for (const name in flaps) {
        timeline.to(box.querySelector(`[data-flap="${name}"]`), {
            attr: { points: flaps[name][position] },
            duration: 0.32,
            ease: position === "open" ? "back.out(1.6)" : "power2.in"
        }, when);
    }
}

// Pulls tape across the closed box
export function tapeBox(timeline, box, when) {
    timeline.fromTo(box.querySelector(".box-tape"),
        { opacity: 1, clipPath: "inset(0% 100% 0% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 0.45, ease: "power1.inOut", immediateRender: false }, when);
}

export function removeTape(timeline, box, when) {
    timeline.to(box.querySelector(".box-tape"), { opacity: 0, duration: 0.12 }, when);
}
