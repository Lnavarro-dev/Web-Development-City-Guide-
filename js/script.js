// ======================================
// ATTRACTIONS DATA
// ======================================

const attractions = [
{
    id: 1,
    name: "Big Ben",
    category: "Landmark",
    description: "Famous clock tower in London.",
    image: "images/bigben.jpg"
},
{
    id: 2,
    name: "Tower Bridge",
    category: "Landmark",
    description: "Iconic bridge over the River Thames.",
    image: "images/towerbridge.jpg"
},
{
    id: 3,
    name: "British Museum",
    category: "Museum",
    description: "Museum with artefacts from around the world.",
    image: "images/museum.jpg"
},
{
    id: 4,
    name: "Hyde Park",
    category: "Park",
    description: "One of London's largest parks.",
    image: "images/hydepark.jpg"
},
{
    id: 5,
    name: "Camden Market",
    category: "Shopping",
    description: "Popular shopping and food destination.",
    image: "images/camden.jpg"
},
{
    id: 6,
    name: "Covent Garden",
    category: "Culture",
    description: "Entertainment and cultural area.",
    image: "images/coventgarden.jpg"
}
];

// ======================================
// FAVOURITES STORAGE
// ======================================

let favourites =
JSON.parse(localStorage.getItem("favourites")) || [];

// ======================================
// ATTRACTIONS PAGE
// ======================================

const container =
document.getElementById("attractionsContainer");

function displayAttractions(data) {

    if (!container) return;

    container.innerHTML = "";

    data.forEach(attraction => {

        container.innerHTML += `

        <div class="card">

            <img
            src="${attraction.image}"
            alt="${attraction.name}"
            class="attraction-image">

            <h2>${attraction.name}</h2>

            <p>${attraction.description}</p>

            <button onclick="toggleDetails(${attraction.id})">
                View Details
            </button>

            <div
            id="details-${attraction.id}"
            style="display:none;">

                <p>
                    Category:
                    ${attraction.category}
                </p>

            </div>

            <button onclick="addFavourite(${attraction.id})">
                Add to Favourites
            </button>

        </div>

        `;
    });
}

if (container) {
    displayAttractions(attractions);
}

// ======================================
// SEARCH
// ======================================

const searchInput =
document.getElementById("searchInput");

if (searchInput) {

    searchInput.addEventListener("keyup", () => {

        const searchText =
        searchInput.value.toLowerCase();

        const filtered =
        attractions.filter(attraction =>
            attraction.name
            .toLowerCase()
            .includes(searchText)
        );

        displayAttractions(filtered);

    });

}

// ======================================
// CATEGORY FILTER
// ======================================

const categoryFilter =
document.getElementById("categoryFilter");

if (categoryFilter) {

    categoryFilter.addEventListener("change", () => {

        const selected =
        categoryFilter.value;

        if (selected === "all") {

            displayAttractions(attractions);

            return;
        }

        const filtered =
        attractions.filter(attraction =>
            attraction.category === selected
        );

        displayAttractions(filtered);

    });

}

// ======================================
// FAVOURITES COUNTER
// ======================================

function updateFavouriteCount() {

    const count =
    document.getElementById("favCount");

    if (count) {

        count.textContent =
        favourites.length;

    }

}

updateFavouriteCount();

// ======================================
// ADD FAVOURITE
// ======================================

function addFavourite(id) {

    if (!favourites.includes(id)) {

        favourites.push(id);

        localStorage.setItem(
            "favourites",
            JSON.stringify(favourites)
        );

        updateFavouriteCount();

        alert("Added to favourites!");

    }

}

// ======================================
// VIEW DETAILS
// ======================================

function toggleDetails(id) {

    const details =
    document.getElementById(`details-${id}`);

    if (!details) return;

    if (details.style.display === "none") {

        details.style.display = "block";

    } else {

        details.style.display = "none";

    }

}

// ======================================
// CONTACT FORM VALIDATION
// ======================================

const contactForm =
document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();

            const name =
            document.getElementById("name").value;

            const email =
            document.getElementById("email").value;

            const message =
            document.getElementById("message").value;

            if (
                name === "" ||
                email === "" ||
                message === ""
            ) {

                document.getElementById(
                    "formMessage"
                ).textContent =
                "Please complete all fields.";

                return;

            }

            document.getElementById(
                "formMessage"
            ).textContent =
            "Message sent successfully!";

        }
    );

}

// ======================================
// FAVOURITES PAGE
// ======================================

const favouritesContainer =
document.getElementById("favouritesContainer");

if (favouritesContainer) {

    displayFavourites();

}

function displayFavourites() {

    favouritesContainer.innerHTML = "";

    const favouriteAttractions =
    attractions.filter(attraction =>
        favourites.includes(attraction.id)
    );

    if (favouriteAttractions.length === 0) {

        favouritesContainer.innerHTML =
        "<p>No saved attractions yet.</p>";

        return;

    }

    favouriteAttractions.forEach(attraction => {

        favouritesContainer.innerHTML += `

        <div class="card">

            <img
            src="${attraction.image}"
            alt="${attraction.name}"
            class="attraction-image">

            <h2>${attraction.name}</h2>

            <p>${attraction.description}</p>

            <button onclick="removeFavourite(${attraction.id})">
                Remove
            </button>

        </div>

        `;

    });

}

// ======================================
// REMOVE FAVOURITE
// ======================================

function removeFavourite(id) {

    favourites =
    favourites.filter(
        favId => favId !== id
    );

    localStorage.setItem(
        "favourites",
        JSON.stringify(favourites)
    );

    updateFavouriteCount();

    displayFavourites();

}