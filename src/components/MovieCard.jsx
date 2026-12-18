import { useState } from "react";

function MovieCard({ movie }) {
  const [imageError, setImageError] = useState(false);

  const hasPoster = movie.Poster && movie.Poster !== "N/A" && !imageError;

  return (
    <div className="movie-card">
      {hasPoster ? (
        <img
          className="movie-card__img"
          src={movie.Poster}
          alt={movie.Title}
          onError={() => setImageError(true)}
        />
      ) : (
        <div className="movie-card__poster-placeholder">
          No Poster Available
        </div>
      )}

      <h3 className="movie-card__title">{movie.Title}</h3>
      <p className="movie-card__year">{movie.Year}</p>
    </div>
  );
}

export default MovieCard;
