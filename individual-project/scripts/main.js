// Mobile navigation
const menuButton = document.querySelector("#menu-button");
const navigation = document.querySelector("#navigation");

if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
        navigation.classList.toggle("open");

        const isOpen = navigation.classList.contains("open");

        menuButton.setAttribute("aria-expanded", isOpen);

        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    });
}

// Current year
const yearElement = document.querySelector("#currentyear");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// Last modified date
const modifiedElement = document.querySelector("#lastModified");

if (modifiedElement) {
    modifiedElement.textContent =
        `Last Modified: ${document.lastModified}`;
}