let API_KEY = "dcea1fd7b3e65d34387ad6de7ef9cc5e"

let urlTop = `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}`
let urlPopular = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`
let urlUpComing = `https://api.themoviedb.org/3/movie/upcoming?api_key=${API_KEY}`

let append = document.querySelector(".append")
let btns = document.querySelectorAll(".btns")
let prev = document.querySelector(".prev")
let next = document.querySelector(".next")
let title = document.querySelector(".title")

let searchInput = document.querySelector("#search")
let minInput = document.querySelector("#min")
let maxInput = document.querySelector("#max")
let scoreInput = document.querySelector("#score")
let filterBtn = document.querySelector(".btn")

let page = 1
let currentUrl = urlTop
let moviesData = []

function showMovies(list) {
    append.innerHTML = ""

    for (const movie of list) {
        append.innerHTML += `
        <div class="movie">
            <img src="https://image.tmdb.org/t/p/w500/${movie.backdrop_path}" alt="${movie.title}">
            <div class="movie-info">
                <h3>${movie.title}</h3>
                <span class="orange">${movie.vote_average}</span>
            </div>
            <span class="date">${movie.release_date}</span>
        </div>
        `
    }
}

async function getMovies(url) {
    let res = await fetch(`${url}&page=${page}`)
    let data = await res.json()

    moviesData = data.results
    title.textContent = page
    showMovies(moviesData)
}

filterBtn.addEventListener("click", () => {
    let filtered = []

    for (const movie of moviesData) {
        let movieTitle = movie.title.toLowerCase()
        let searchValue = searchInput.value.toLowerCase()
        let movieYear = Number(movie.release_date.slice(0, 4))

        if (searchValue && !movieTitle.startsWith(searchValue)) {
            continue
        }
        if (minInput.value && movieYear < Number(minInput.value)) {
            continue
        }
        if (maxInput.value && movieYear > Number(maxInput.value)) {
            continue
        }
        if (scoreInput.value && movie.vote_average < Number(scoreInput.value)) {
            continue
        }

        filtered.push(movie)
    }

    showMovies(filtered)
})

for (const btn of btns) {
    btn.addEventListener("click", () => {
        page = 1
        if (btn.value == "top_rated") {
            currentUrl = urlTop
        } else if (btn.value == "popular") {
            currentUrl = urlPopular
        } else if (btn.value == "upcoming") {
            currentUrl = urlUpComing
        }
        getMovies(currentUrl)
    })
}

next.addEventListener("click", () => {
    page = page + 1
    getMovies(currentUrl)
})

prev.addEventListener("click", () => {
    if (page > 1) {
        page = page - 1
        getMovies(currentUrl)
    }
})

getMovies(currentUrl)