const animeCards = document.querySelector(".anime_cards");
const swiperWrapper = document.querySelector(".swiper-wrapper");
const searchInput = document.getElementById("searchInput");
const genreFilter = document.getElementById("genreFilter");
const themeToggle = document.getElementById("themeToggle");

const BASE_URL = "https://anilibria.top/api/v1/anime/releases/latest?limit=14";

let allAnimes = [];
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

/* ============================= */
/*         ТЕМА                  */
/* ============================= */

document.body.className = localStorage.getItem("theme") || "light";

themeToggle?.addEventListener("click", () => {
    const current = document.body.className;
    const newTheme = current === "light" ? "dark" : "light";

    document.body.className = newTheme;
    localStorage.setItem("theme", newTheme);
});

/* ============================= */
/*        ОТОБРАЖЕНИЕ КАРТОЧЕК   */
/* ============================= */

const showCards = (array) => {

    animeCards.innerHTML = "";

    array.forEach((anime) => {

        const card = document.createElement("div");
        card.className = "card_anime";

        const isFav = favorites.includes(anime.id);

        card.innerHTML = `
            <img class="card_poster"
                 src="https://anilibria.top${anime.poster.src}"
                 alt="${anime.name.main}">

            <div class="card_box">
                <h3 class="card_title">${anime.name.main}</h3>
                <h4 class="card_subTitle">${anime.name.english || ""}</h4>
                <p class="card_type">
                    ${anime.genres?.[0]?.name || "Жанр неизвестен"}
                </p>
                <p class="card_description">
                    ${anime.description || "Без описания"}
                </p>
                <button class="fav_btn">
                    ${isFav ? "★ В избранном" : "☆ В избранное"}
                </button>
            </div>
        `;

        /* --- Избранное --- */
        const favButton = card.querySelector(".fav_btn");

        favButton.addEventListener("click", (e) => {
            e.stopPropagation();
            toggleFavorite(anime.id, favButton);
        });

        /* --- Переход на страницу --- */
        card.addEventListener("click", () => {
            window.location.href = `about_page.html?id=${anime.id}`;
        });

        animeCards.appendChild(card);
    });
};

/* ============================= */
/*          ИЗБРАННОЕ            */
/* ============================= */

const toggleFavorite = (id, button) => {

    if (favorites.includes(id)) {
        favorites = favorites.filter(favId => favId !== id);
        button.textContent = "☆ В избранное";
    } else {
        favorites.push(id);
        button.textContent = "★ В избранном";
    }

    localStorage.setItem("favorites", JSON.stringify(favorites));
};

/* ============================= */
/*          SWIPER               */
/* ============================= */

const showSwiper = (array) => {

    swiperWrapper.innerHTML = "";

    array.slice(0, 5).forEach((anime) => {

        const slide = document.createElement("div");
        slide.className = "swiper-slide";

        slide.innerHTML = `
            <img src="https://anilibria.top${anime.poster.src}"
                 alt="${anime.name.main}">
            <h4 style="text-align:center;">
                ${anime.name.main}
            </h4>
        `;

        swiperWrapper.appendChild(slide);
    });

    new Swiper(".swiper-container", {
        loop: true,
        pagination: {
            el: ".swiper-pagination",
            clickable: true
        },
        autoplay: {
            delay: 3000,
        }
    });
};

/* ============================= */
/*          ФИЛЬТРЫ              */
/* ============================= */

const applyFilters = () => {

    const searchTerm = searchInput.value.toLowerCase();
    const selectedGenre = genreFilter.value;

    const filtered = allAnimes.filter(anime => {

        const matchName =
            anime.name.main.toLowerCase().includes(searchTerm);

        const matchGenre =
            selectedGenre === "" ||
            anime.genres?.some(g => g.name === selectedGenre);

        return matchName && matchGenre;
    });

    showCards(filtered);
};

searchInput?.addEventListener("input", applyFilters);
genreFilter?.addEventListener("change", applyFilters);

/* ============================= */
/*          FETCH DATA           */
/* ============================= */

const fetchData = async (url) => {
    try {
        const response = await fetch(url);
        return await response.json();
    } catch (error) {
        console.error("Ошибка загрузки:", error);
    }
};

document.addEventListener("DOMContentLoaded", async () => {

    const data = await fetchData(BASE_URL);

    if (data) {
        allAnimes = data;
        showCards(allAnimes);
        showSwiper(allAnimes);
    }
});