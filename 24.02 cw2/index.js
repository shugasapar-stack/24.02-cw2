<!DOCTYPE html>
<html lang="kk">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>AnimeAlem - Үздік Анимелер</title>
    <style>
        /* Негізгі стильдер */
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background-color: #0b0c10;
            color: #c5c6c7;
            margin: 0;
            padding: 20px;
        }

        header {
            text-align: center;
            padding: 40px 0;
        }

        h1 { color: #66fcf1; font-size: 2.5rem; margin-bottom: 20px; }

        /* Іздеу бөлімі */
        .search-container {
            margin-bottom: 40px;
            display: flex;
            justify-content: center;
            gap: 10px;
        }

        input {
            padding: 12px 20px;
            width: 300px;
            border-radius: 25px;
            border: 2px solid #45a29e;
            background: #1f2833;
            color: white;
            outline: none;
        }

        button {
            padding: 12px 25px;
            border-radius: 25px;
            border: none;
            background: #66fcf1;
            color: #0b0c10;
            font-weight: bold;
            cursor: pointer;
            transition: 0.3s;
        }

        button:hover { background: #45a29e; }

        /* Аниме карточкаларының торы */
        #anime-list {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
            gap: 25px;
            max-width: 1200px;
            margin: 0 auto;
        }

        .anime-card {
            background: #1f2833;
            border-radius: 15px;
            overflow: hidden;
            transition: transform 0.3s;
            cursor: pointer;
            border: 1px solid #45a29e;
        }

        .anime-card:hover {
            transform: translateY(-10px);
            box-shadow: 0 10px 20px rgba(102, 252, 241, 0.2);
        }

        .anime-card img {
            width: 100%;
            height: 280px;
            object-fit: cover;
        }

        .anime-info {
            padding: 15px;
        }

        .anime-info h3 {
            margin: 0;
            font-size: 1rem;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            color: #66fcf1;
        }

        .anime-info p {
            font-size: 0.8rem;
            margin: 5px 0 0;
            color: #8b8e91;
        }

        .score {
            display: inline-block;
            background: #45a29e;
            color: white;
            padding: 2px 8px;
            border-radius: 5px;
            font-size: 0.8rem;
            margin-top: 10px;
        }
    </style>
</head>
<body>

<header>
    <h1>🎬 AnimeAlem</h1>
    <div class="search-container">
        <input type="text" id="searchInput" placeholder="Аниме іздеу...">
        <button onclick="searchAnime()">Іздеу</button>
    </div>
</header>

<div id="anime-list">
    </div>

<script>
    const apiBase = "https://api.jikan.moe/v4/anime";

    // 1. Бет ашылғанда ең танымал анимелерді көрсету
    window.onload = () => {
        fetchTopAnime();
    };

    async function fetchTopAnime() {
        try {
            const response = await fetch(`${apiBase}?limit=20&order_by=popularity`);
            const data = await response.json();
            displayAnime(data.data);
        } catch (error) {
            console.error("Қате орын алды:", error);
        }
    }

    // 2. Іздеу функциясы
    async function searchAnime() {
        const query = document.getElementById('searchInput').value;
        if (query.length < 3) return alert("Кемінде 3 әріп жазыңыз");

        const response = await fetch(`${apiBase}?q=${query}`);
        const data = await response.json();
        displayAnime(data.data);
    }

    // 3. Мәліметтерді экранға шығару
    function displayAnime(animeList) {
        const container = document.getElementById('anime-list');
        container.innerHTML = ""; // Алдыңғы тізімді тазалау

        animeList.forEach(anime => {
            const card = document.createElement('div');
            card.classList.add('anime-card');

            card.innerHTML = `
                <img src="${anime.images.jpg.image_url}" alt="${anime.title}">
                <div class="anime-info">
                    <h3 title="${anime.title}">${anime.title}</h3>
                    <p>Түрі: ${anime.type || 'Белгісіз'}</p>
                    <div class="score">⭐ ${anime.score || 'N/A'}</div>
                </div>
            `;
            
            // Карточканы басқанда MAL парақшасын ашу
            card.onclick = () => window.open(anime.url, '_blank');
            
            container.appendChild(card);
        });
    }
</script>

</body>
</html>