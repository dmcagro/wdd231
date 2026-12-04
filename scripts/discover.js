import { attractions } from "../data/discover.mjs";

const discoverCards = document.querySelector("#discover-cards");

// Generate attraction cards
function displayAttractions(items) {

    discoverCards.innerHTML = "";

    items.forEach((attraction) => {

        const card = document.createElement("article");

        card.classList.add("discover-card", attraction.area);

        const heading = document.createElement("h2");
        heading.textContent = attraction.name;

        const figure = document.createElement("figure");

        const image = document.createElement("img");
        image.src = attraction.image;
        image.alt = `View of ${attraction.name}`;
        image.width = 300;
        image.height = 200;
        image.loading = "lazy";

        figure.appendChild(image);

        const address = document.createElement("address");
        address.textContent = attraction.address;

        const description = document.createElement("p");
        description.textContent = attraction.description;

        const button = document.createElement("button");
        button.textContent = "Learn More";
        button.type = "button";

        button.addEventListener("click", () => {
            window.alert(
                `${attraction.name}\n\n${attraction.description}\n\n${attraction.address}`
            );
        });

        card.append(
            heading,
            figure,
            address,
            description,
            button
        );

        discoverCards.appendChild(card);

    });
}

// Display attraction cards
displayAttractions(attractions);


// Last visit message
function displayVisitMessage() {

    const visitMessage = document.querySelector("#visit-message");

    const currentVisit = Date.now();

    const previousVisit = localStorage.getItem("lastVisit");

    if (!previousVisit) {

        visitMessage.textContent =
            "Welcome! Let us know if you have any questions.";

    } else {

        const difference = currentVisit - Number(previousVisit);

        const oneDay = 24 * 60 * 60 * 1000;

        if (difference < oneDay) {

            visitMessage.textContent =
                "Back so soon! Awesome!";

        } else {

            const days = Math.floor(difference / oneDay);

            const dayText = days === 1 ? "day" : "days";

            visitMessage.textContent =
                `You last visited ${days} ${dayText} ago.`;

        }

    }

    localStorage.setItem("lastVisit", currentVisit);

}

displayVisitMessage();


// Mobile navigation
const menuButton = document.querySelector("#menu-button");
const navigation = document.querySelector("#navigation");

menuButton.addEventListener("click", () => {

    navigation.classList.toggle("open");

    const isOpen = navigation.classList.contains("open");

    menuButton.setAttribute("aria-expanded", isOpen);

    menuButton.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

});


// Footer dates
document.querySelector("#currentyear").textContent =
    new Date().getFullYear();

document.querySelector("#lastModified").textContent =
    `Last Modified: ${document.lastModified}`;