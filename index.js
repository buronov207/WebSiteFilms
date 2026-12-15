let API_KEY = "dcea1fd7b3e65d34387ad6de7ef9cc5e"

let urlTop = `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}`
let urlPopular = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`
let urlUpComing = `https://api.themoviedb.org/3/movie/upcoming?api_key=${API_KEY}`

let append = document.querySelector(".append")
let btns = document.querySelectorAll(".btns")
let prev = document.querySelector(".prev")
let next = document.querySelector(".next")
let title = document.querySelector(".title")

let page = 1
let currentUrl = urlTop

async function getMovies(url) {
    let res = await fetch(`${url}&page=${page}`)
    let data = await res.json()

    append.innerHTML = ""
    title.textContent = page

    for (const movie of data.results) {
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




// next va prev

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