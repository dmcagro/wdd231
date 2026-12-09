import {
    getFavourites,
    toggleFavourite,
    isFavourite
} from "./storage.js";

import { openCourseModal } from "./modal.js";

const courseList = document.querySelector("#course-list");
const searchInput = document.querySelector("#course-search");
const categoryFilter = document.querySelector("#category-filter");
const favouritesFilter = document.querySelector("#show-favourites");
const courseCount = document.querySelector("#course-count");

let allCourses = [];

// Fetch course data from JSON
async function getCourses() {

    try {

        const response = await fetch("data/courses.json");

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        allCourses = await response.json();

        createCategoryOptions();
        displayCourses(allCourses);

    } catch (error) {

        console.error("Unable to load courses:", error);

        courseList.innerHTML = `
            <p class="error-message">
                Sorry, we could not load the courses.
                Please refresh the page and try again.
            </p>
        `;
    }
}

// Create category filter options
function createCategoryOptions() {

    const categories = [
        ...new Set(allCourses.map(course => course.category))
    ];

    categories.forEach(category => {

        const option = document.createElement("option");

        option.value = category;
        option.textContent = category;

        categoryFilter.appendChild(option);

    });
}

// Display courses
function displayCourses(courses) {

    courseList.innerHTML = "";

    courseCount.textContent =
        `Showing ${courses.length} course(s).`;

    if (courses.length === 0) {

        courseList.innerHTML = `
            <p>No courses match your search.</p>
        `;

        return;
    }

    courses.forEach(course => {

        const card = document.createElement("article");

        card.classList.add("course-card");

        const favourite = isFavourite(course.id);

        card.innerHTML = `
            <div class="course-card-content">

                <p class="course-category">
                    ${course.category}
                </p>

                <h3>${course.title}</h3>

                <p>${course.description}</p>

                <div class="course-information">
                    <p><strong>Level:</strong> ${course.level}</p>
                    <p><strong>Duration:</strong> ${course.duration}</p>
                    <p><strong>Format:</strong> ${course.format}</p>
                </div>

                <div class="course-buttons">

                    <button class="details-button"
                        data-id="${course.id}">
                        View Details
                    </button>

                    <button class="favourite-button"
                        data-id="${course.id}"
                        aria-pressed="${favourite}">
                        ${favourite ? "♥ Saved" : "♡ Save Course"}
                    </button>

                </div>

            </div>
        `;

        courseList.appendChild(card);

    });

}

// Filter courses
function filterCourses() {

    const searchTerm = searchInput.value.toLowerCase();

    const selectedCategory = categoryFilter.value;

    const showOnlyFavourites = favouritesFilter.checked;

    const favourites = getFavourites();

    const filteredCourses = allCourses.filter(course => {

        const matchesSearch =
            course.title.toLowerCase().includes(searchTerm) ||
            course.description.toLowerCase().includes(searchTerm);

        const matchesCategory =
            selectedCategory === "all" ||
            course.category === selectedCategory;

        const matchesFavourite =
            !showOnlyFavourites ||
            favourites.includes(course.id);

        return matchesSearch &&
            matchesCategory &&
            matchesFavourite;

    });

    displayCourses(filteredCourses);

}

// Handle course buttons
courseList.addEventListener("click", (event) => {

    const detailsButton = event.target.closest(".details-button");

    const favouriteButton = event.target.closest(".favourite-button");

    if (detailsButton) {

        const courseId = Number(detailsButton.dataset.id);

        const selectedCourse = allCourses.find(
            course => course.id === courseId
        );

        if (selectedCourse) {
            openCourseModal(selectedCourse);
        }

    }

    if (favouriteButton) {

        const courseId = Number(favouriteButton.dataset.id);

        toggleFavourite(courseId);

        filterCourses();

    }

});

// Search and filter event listeners
searchInput.addEventListener("input", filterCourses);

categoryFilter.addEventListener("change", filterCourses);

favouritesFilter.addEventListener("change", filterCourses);

// Start application
getCourses();