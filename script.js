
const assignments = {
    "Chanin": "Holly",
    "Holly": "Tabbie",
    "Tabbie": "Matt",
    "Matt": "Ray",
    "Ray": "Kaitlyn",
    "Kaitlyn": "Kyle",
    "Kyle": "Chanin"
};

const wishlists = {
    "Chanin": `
        <ul>
            <li>Jim Croce: Photorgraphs & Memories; His Greatest Hits Vinyl</li>
            <li>Black Nike Socks</li>
            <li>Foldable Underwear Drawer Organizer/Closet Dividers</li>
            <li>Dungeon Crawler Carl Book</li>
        </ul>
    `,

    "Holly": `
        <ul>
            <li>Metal deckle edge tearing ruler – $7–$16 for a 2–3 PC set</li>
            <li>2" Circle punch – approximately $10</li>
            <li>Tim Holtz Ideaology card file – about $10</li>
            <li>Tim Holtz Stampers Anonymous mesh alphabet flowers stamp/stencil set – about $16</li>
            <li>Tim Holtz cling rubber components stamp harlequin – about $7</li>
            <li>Tim Holtz Distress Foundry Wax (Gilded and/or Sterling) – about $5–$13 each</li>
        </ul>
    `,

    "Tabbie": `
        <ul>
            <li>A basic hot glue gun and glue for crafting (it doesn't have to be big or fancy, just reliable and durable lol)</li>
            <li>Masking fluid for watercolor painting</li>
            <li>Discraft Brian Allen Supercolor Buzzz Astronaut (found on Amazon)</li>
            <li>Silly Christmas Cat window clings (static cling)</li>
            <li>Hand crank rotary cheese grater with different blades</li>
            <li>Classic checkered slip on Vans (women's 7.5)</li>
            <li>Women's jean overalls (size: medium, 4-6, or 6)</li>
            <li>Cozy camping chair with cup holder (double or rocker would be a nice bonus).</li>
            <li>Stainless steel stock pot (more than 4 quart)</li>
            <li>Split Fiction Xbox</li>
            <li>Amazon gift card</li>
        </ul>
    `,

    "Matt": `
        <ul>
            <li>JBL Charge 6 Bluetooth speaker</li>
            <li>Darn tough wool socks</li>
            <li>Wool cap</li>
            <li>Ravensburger puzzles</li>
            <li>Aqua digio cologne</li>
            <li>Will send more when I can!</li>
        </ul>
    `,

    "Ray": `
        <ul>
            <li>Ski goggles</li>
            <li>Lord of the Rings set</li>
            <li>Paperbacks:</li>
            <li>Walter Lord author</li>
            <li>Day of Infamy</li>
            <li>Incredible Victory</li>
        </ul>
    `,

    "Kaitlyn": `
        <ul>
            <li>Cooking Apron</li>
            <li>Travel pack of hand lotion</li>
            <li>Ninja Blender replacement blades</li>
            <li>Balsam and Cedar scented candle</li>
            <li>Bottle opener</li>
        </ul>
    `,

    "Kyle": `
        <ul>
            <li>Scrub Daddy pack - no Mommys please (<a href="https://a.co/d/0hmQwE1Q" target="_blank">Link</a>)</li>
            <li>Gearwrench feeler gauge (<a href="https://a.co/d/0gJlutwv" target="_blank">Link</a>)</li>
            <li>Gearwrench 1 - 1/16 Ratchet Wrench (<a href="https://a.co/d/01UaXmzB" target="_blank">Link</a>)</li>
            <li>Apple iPhone 13 wired headphones (<a href="https://a.co/d/0bycSvHJ" target="_blank">Link</a>)</li>
        </ul>
    `
};

// Elements
const nameGrid = document.getElementById("name-grid");
const nameSelection = document.getElementById("name-selection");
const envelopeArea = document.getElementById("envelope-area");
const selectedName = document.getElementById("selected-name");
const envelopeButton = document.getElementById("envelope-button");
const reveal = document.getElementById("reveal");
const recipientName = document.getElementById("recipient-name");
const backButton = document.getElementById("back-button");
const homeButton = document.getElementById("home-button");
const wishlistButton = document.getElementById("wishlist-button");
const revealStage = document.getElementById("reveal-stage");
const envelopeInstruction = document.querySelector(".envelope-instruction");
const wishlistContent = document.getElementById("wishlist-content");

let currentPerson = null;

// Create Name Buttons
Object.keys(assignments).forEach(name => {
    const button = document.createElement("button");

    button.classList.add("name-button");
    button.textContent = name;

    button.addEventListener("click", () => {
        selectName(name);
    });

    nameGrid.appendChild(button);
});

// Select a Family Member
function selectName(name) {
    currentPerson = name;

    selectedName.textContent = name;
    recipientName.textContent = "";

    nameSelection.classList.add("hidden");
    envelopeArea.classList.remove("hidden");

    envelopeButton.style.display = "block";
    envelopeButton.classList.remove("open");
    envelopeButton.disabled = false;

    reveal.classList.add("hidden");
    revealStage.classList.remove("wishlist-open");
    envelopeInstruction.classList.remove("hidden");
}

// Reset Secret Santa
function resetSecretSanta() {
    currentPerson = null;

    envelopeArea.classList.add("hidden");
    nameSelection.classList.remove("hidden");

    // Reset envelope
    envelopeButton.style.display = "block";
    envelopeButton.classList.remove("open");
    envelopeButton.disabled = false;

    // Reset assignment reveal
    reveal.classList.add("hidden");
    recipientName.textContent = "";
    selectedName.textContent = "";

    // Reset wishlist slide
    revealStage.classList.remove("wishlist-open");

    envelopeInstruction.classList.remove("hidden");
}

// Open Envelope
envelopeButton.addEventListener("click", () => {
    if (!currentPerson) return;

    envelopeButton.classList.add("open");
    envelopeButton.disabled = true;

    envelopeInstruction.classList.add("hidden");

    setTimeout(() => {
        envelopeButton.style.display = "none";
        recipientName.textContent = assignments[currentPerson];
        reveal.classList.remove("hidden");
    }, 800);
});

// Return to Name Selection
backButton.addEventListener("click", () => {
    resetSecretSanta();
});

// Return to Christmas Welcome Page
homeButton.addEventListener("click", () => {
    resetSecretSanta();
    animateScrollTo(0, 2000);
});

wishlistButton.addEventListener("click", () => {
    const isOpen = revealStage.classList.contains("wishlist-open");

    if (!isOpen) {
        const recipient = assignments[currentPerson];

        wishlistContent.innerHTML = wishlists[recipient] || "<p>No wishlist added yet.</p>";
        revealStage.classList.add("wishlist-open");
    } else {
        revealStage.classList.remove("wishlist-open");
    }
});

// Custom Smooth Scrolling
function animateScrollTo(targetY, duration = 2000) {
    const start = window.scrollY;
    const distance = targetY - start;
    const startTime = performance.now();

    function animateScroll(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        const easedProgress =
            0.5 - Math.cos(progress * Math.PI) / 2;

        window.scrollTo(
            0,
            start + distance * easedProgress
        );

        if (progress < 1) {
            requestAnimationFrame(animateScroll);
        }
    }

    requestAnimationFrame(animateScroll);
}

// Smooth Scrolling for Section Links
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function (event) {
        const href = this.getAttribute("href");

        if (!href || href === "#") return;

        const target = document.querySelector(href);

        if (target) {
            event.preventDefault();

            const targetY =
                target.getBoundingClientRect().top + window.scrollY;

            animateScrollTo(targetY, 2000);
        }
    });
});
