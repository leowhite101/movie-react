import { useState, useEffect } from "react";
import logo from "./assets/fes-logo.png";
import "./App.css";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [submittedSearch, setSubmittedSearch] = useState("Marvel");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sortOrder, setSortOrder] = useState("default");
  const sortedMovies = [...movies];

  if (sortOrder === "a-z") {
    sortedMovies.sort((a, b) => a.Title.localeCompare(b.Title));
  } else if (sortOrder === "z-a") {
    sortedMovies.sort((a, b) => b.Title.localeCompare(a.Title));
  } else if (sortOrder === "newest") {
    sortedMovies.sort((a, b) => parseInt(b.Year) - parseInt(a.Year));
  } else if (sortOrder === "oldest") {
    sortedMovies.sort((a, b) => parseInt(a.Year) - parseInt(b.Year));
  }

  useEffect(() => {
    async function fetchMovies() {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          `/api/movies?s=${encodeURIComponent(submittedSearch)}`,
        );

        const data = await response.json();

        if (!response.ok || data.Response !== "True") {
          throw new Error(data.Error || data.error || "Unable to fetch movies");
        }

        setMovies(data.Search || []);
      } catch (error) {
        setError(error.message);
        setMovies([]);
      } finally {
        setLoading(false);
      }
    }

    fetchMovies();
  }, [submittedSearch]);

  function handleSearch(event) {
    event.preventDefault();

    if (!searchTerm.trim()) return;

    setSubmittedSearch(searchTerm.trim());
  }
  return (
    <>
      <nav>
        <div className="logo">
          <img src={logo} alt="Simplified Flix logo" className="logo__img" />
          <div className="logo__title">
            <span>Simplified</span> Flix
          </div>
        </div>

        <form className="search-form" onSubmit={handleSearch}>
          <div className="search-form__group">
            <input
              className="search-form__input"
              type="text"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search movies..."
              required
            />
            <button
              className="search-form__button"
              type="submit"
              aria-label="Search"
            >
              <svg
                className="search-form__icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="7" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </button>
          </div>
        </form>
      </nav>
      <main>
        <div className="controls">
          <p id="resultsInfo" className="resultsInfo">
            <span>Showing: </span>
            {submittedSearch}
          </p>

          <div>
            <label htmlFor="sortSelect">Sort:</label>
            <select
              id="sortSelect"
              value={sortOrder}
              onChange={(event) => setSortOrder(event.target.value)}
            >
              <option value="default">Default</option>
              <option value="a-z">A - Z</option>
              <option value="z-a">Z - A</option>
              <option value="newest">Newest</option>
              <option value="oldest">Oldest</option>
            </select>
          </div>
        </div>
        {loading && <p role="status">Loading movies...</p>}
        {error && <p role="alert">{error}</p>}
        <div className="movies-grid" id="moviesGrid">
          {sortedMovies.map((movie) => (
            <div className="movie-card" key={movie.imdbID}>
              {movie.Poster && movie.Poster !== "N/A" ? (
                <img
                  className="movie-card__img"
                  src={movie.Poster}
                  alt={movie.Title}
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                    event.currentTarget.nextElementSibling.hidden = false;
                  }}
                />
              ) : null}
              <div hidden={Boolean(movie.Poster && movie.Poster !== "N/A")}>
                <div className="movie-card__poster-placeholder">
                  No Poster Available
                </div>
              </div>
              <h3 className="movie-card__title">{movie.Title}</h3>
              <p className="movie-card__year">{movie.Year}</p>
            </div>
          ))}
        </div>
      </main>

      <footer>
        <p>Created by Simplified.org. Powered by OMDBapi.</p>
      </footer>
    </>
  );
}

export default App;
