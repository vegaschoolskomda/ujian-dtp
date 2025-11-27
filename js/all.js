            //    Anime Movie
               
               async function loadData() {
            fetch('https://api.jikan.moe/v4/anime?sfw')
            .then((response) => response.json())
            .then ((data) => {
                let output = '';
                let no = 1;
                data.data.forEach(el => {
                    output += `
            <div class="card-anime">
                <div class="foto-anime">
                    <img src="${el.images.jpg.image_url}">
                </div>
                <div class="anime-info">
                    <h2>${el.title}</h2>
                    <p>Score: ${el.score}</p>
                    <p class="anime-description">${el.synopsis}</p>
                    <a href="" class="tonton">Tonton Sekarang</a>
                </div>
            </div>
            
                    `;
                });
                document.getElementById('anime-list').innerHTML = output;
            })
            .catch(err => console.log("EROR:", err));
        }
        loadData();