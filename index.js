// API: "https://www.omdbapi.com/?i=tt3896198&apikey=6b53901d&s=horror"
const searchBtn = document.querySelector(".button");
const searchInput = document.querySelector(".search-bar input");
const results = document.getElementById("results");
const sortBtn = document.querySelector(".sort-btn");

let sortOrder = "oldest"; // Default sort order

// Click Event //
searchBtn.addEventListener("click", runSearch);

sortBtn.addEventListener("click", () => {
    sortOrder = sortOrder === "newest" ? "oldest" : "newest";
    sortBtn.textContent = `Sort: ${sortOrder === "oldest" ? "Oldest ↓" : "Newest ↑"}`;
    runSearch(); // Re-run the search with the new sort order
});

async function runSearch() {
    const query = searchInput.value;

    results.innerHTML = "";

    for (let i = 0; i < 6; i++) {
        const skeleton = document.createElement("div");
        skeleton.classList.add("skeleton");
        results.appendChild(skeleton);
    }

    const movies = await fetchMovies(query);

    sortMovies(movies);

    displayResults(movies);
};

function sortMovies(movies) {
    movies.sort((a, b) => {
        const yearA = parseInt(a.Year);
        const yearB = parseInt(b.Year);

        if (sortOrder === "newest") {
            return yearB - yearA;
        } else {
            return yearA - yearB;
        }
    });
}

// Fetch search results //
async function fetchMovies(query) {
    const apiKey = "6b53901d";
    const url = `https://www.omdbapi.com/?apikey=${apiKey}&s=${encodeURIComponent(query)}`;

    const response = await fetch(url);
    const data = await response.json();

    return data.Search || [];
}

async function fetchMovieDetails(imdbID) {
    const apiKey = "6b53901d";
    const url = `https://www.omdbapi.com/?apikey=${apiKey}&i=${imdbID}`;

    const response = await fetch(url);
    const data = await response.json();

    return data;
}

// Display Results //
function displayResults(movies) {
    results.innerHTML = "";

    movies.forEach(movie => {
        const poster =
            movie.Poster === "N/A"
                ? "assets/no-poster.png"
                : movie.Poster;
        const card = document.createElement("div");
        card.classList.add("result-card");

        card.innerHTML = `
            <img src="${poster}" alt="${movie.Title}">
            <h3>${movie.Title}</h3>
            <p>${movie.Year}</p>
        `;

        results.appendChild(card);

        card.addEventListener("click", async () => {
            const movieDetails = await fetchMovieDetails(movie.imdbID);
            
            const details = document.getElementById("movie-details");

            details.innerHTML = `
                <h2>${movieDetails.Title}</h2>
                <img src="${movieDetails.Poster}" alt="${movieDetails.Title}">
                <p><strong>Year:</strong> ${movieDetails.Year}</p>
                <p><strong>IMDb Rating:</strong> ${movieDetails.imdbRating}</p>
                <p><strong>Plot:</strong> ${movieDetails.Plot}</p>
            `;
        });
    });    
}

