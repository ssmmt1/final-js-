const animeInfo = document.querySelector('.anime_info');

let animeList = [];

const showAnimeInfo = async () => {
    const params = new URLSearchParams(window.location.search);
    const animeId = +params.get('id');

    if (!animeId) {
        animeInfo.innerHTML = '<p>Invalid anime ID</p>';
        return;
    }

    try {
        const response = await fetch(`https://anilibria.top/api/v1/anime/releases/latest?limit=14`);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        const data = await response.json();

    animeList = data;

    const selectedAnime = animeList.find(anime => anime.id === animeId);
    if (selectedAnime) {
        animeInfo.innerHTML = `
        <div class ="anime_detail">
            <img src="https://anilibria.top${selectedAnime.poster.src}" alt="poster">
            <h3>${selectedAnime.name.main}</h3>
            <h4>${selectedAnime.name.english}</h4>
            <p><strong>Жанры:</strong> ${selectedAnime.genres.map(g => g.name).join(', ')}</p>
            <p><strong>Описание:</strong> ${selectedAnime.description}</p>
            <p><strong>Год выпуска:</strong> ${selectedAnime.year}</p>
        </div>
        <div class="anime_buttons">
            <button class="back_button" onclick="window.location.href = 'main_page.html'">Назад</button>
            <button class="fav_button">Добавить в избранное</button>
        </div>
        `;
    }
    } catch (error) {
        console.error('Error fetching anime data:', error);
        animeInfo.innerHTML = '<p>Failed to load anime information</p>';
    }
};

document.addEventListener('DOMContentLoaded', showAnimeInfo);