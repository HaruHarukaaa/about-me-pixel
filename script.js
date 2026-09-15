```javascript
/* =========================================
   TYPING EFFECT
========================================= */

const typingText = "DORKAS";

const typingElement = document.querySelector(
    ".hero h1 span"
);

let index = 0;

function typeText() {

    if (index < typingText.length) {

        typingElement.textContent +=
            typingText.charAt(index);

        index++;

        setTimeout(typeText, 150);
    }
}

typeText();


/* =========================================
   SCROLL REVEAL
========================================= */

const cards = document.querySelectorAll(
    ".about-card, .stats-card, .hobby-card, .contact-card"
);

function revealCards() {

    cards.forEach((card) => {

        const position =
            card.getBoundingClientRect().top;

        const screenHeight =
            window.innerHeight;

        if (position < screenHeight - 80) {

            card.style.opacity = "1";

            card.style.transform =
                "translateY(0)";
        }
    });
}


/* Initial style */

cards.forEach((card) => {

    card.style.opacity = "0";

    card.style.transform =
        "translateY(30px)";

    card.style.transition =
        "opacity 0.7s ease, transform 0.7s ease";
});


window.addEventListener(
    "scroll",
    revealCards
);

revealCards();


/* =========================================
   BUTTON CLICK EFFECT
========================================= */

const button =
    document.querySelector(".pixel-button");

button.addEventListener("click", () => {

    button.textContent = "LOADING... ♡";

    setTimeout(() => {

        button.textContent =
            "START GAME ♡";

    }, 800);
});
```
