import { useState } from "react";
import MovieCard from "../components/MovieCard";

function Home({ movies, loading, error, submittedSearch }) {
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

  return (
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
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </main>
  );
}

export default Home;
