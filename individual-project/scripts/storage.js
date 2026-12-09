
const STORAGE_KEY = "dmc-favourite-courses";

export function getFavourites() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

export function saveFavourites(favourites) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favourites));
}

export function toggleFavourite(courseId) {
    const favourites = getFavourites();

    const courseIndex = favourites.indexOf(courseId);

    if (courseIndex === -1) {
        favourites.push(courseId);
    } else {
        favourites.splice(courseIndex, 1);
    }

    saveFavourites(favourites);

    return favourites;
}

export function isFavourite(courseId) {
    return getFavourites().includes(courseId);
}
