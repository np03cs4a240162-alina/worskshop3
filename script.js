const API_URL = "http://localhost:3000/movies";

const movieListDiv = document.getElementById("movie-list");
const searchInput = document.getElementById("search-input");
const form = document.getElementById("add-movie-form");

let allMovies = [];

// Render movies
function renderMovies(movies) {
  movieListDiv.innerHTML = "";

  if (movies.length === 0) {
    movieListDiv.innerHTML = "<p>No movies found.</p>";
    return;
  }

  movies.forEach((movie) => {
    const div = document.createElement("div");
    div.className = "movie-item";

    div.innerHTML = `
            <p><strong>${movie.title}</strong> (${movie.year}) - ${movie.genre}</p>
            <button onclick="editMoviePrompt(${movie.id}, '${movie.title}', ${movie.year}, '${movie.genre}')">Edit</button>
            <button class="delete" onclick="deleteMovie(${movie.id})">Delete</button>
        `;

    movieListDiv.appendChild(div);
  });
}

// Fetch movies (READ)
function fetchMovies() {
  fetch(API_URL)
    .then((res) => res.json())
    .then((data) => {
      allMovies = data;
      renderMovies(allMovies);
    })
    .catch((err) => console.error(err));
}

fetchMovies();

// Search movies
searchInput.addEventListener("input", () => {
  const term = searchInput.value.toLowerCase();
  const filtered = allMovies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(term) ||
      movie.genre.toLowerCase().includes(term)
  );
  renderMovies(filtered);
});

// Add movie (CREATE)
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const newMovie = {
    title: document.getElementById("title").value,
    genre: document.getElementById("genre").value,
    year: parseInt(document.getElementById("year").value),
  };

  fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newMovie),
  })
    .then(() => {
      form.reset();
      fetchMovies();
    })
    .catch((err) => console.error(err));
});

// Edit movie (UPDATE)
function editMoviePrompt(id, title, year, genre) {
  const newTitle = prompt("Enter new title:", title);
  const newYear = prompt("Enter new year:", year);
  const newGenre = prompt("Enter new genre:", genre);

  if (newTitle && newYear && newGenre) {
    const updatedMovie = {
      title: newTitle,
      year: parseInt(newYear),
      genre: newGenre,
    };

    fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedMovie),
    })
      .then(() => fetchMovies())
      .catch((err) => console.error(err));
  }
}

// Delete movie (DELETE)
function deleteMovie(id) {
  fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  })
    .then(() => fetchMovies())
    .catch((err) => console.error(err));
}
