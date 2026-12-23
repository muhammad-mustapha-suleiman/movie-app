import type { MouseEvent } from "react";
import "../css/MovieCard.css";
import { useMovieContext, type Movie } from "../contexts/MovieContext";

export default function MovieCard({ movie }: { movie: Movie }) {
  const { isFavorite, addFavMovie, removeFavMovie } = useMovieContext();
  const favorite = isFavorite(movie.id);

  function onFavoriteClick(e: MouseEvent<HTMLButtonElement>): void {
    e.preventDefault();
    if (favorite) {
      removeFavMovie(movie.id);
    } else {
      addFavMovie(movie);
    }
  }

  return (
    <div className="movie-card">
      <div className="movie-poster">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
        />
        <div className="movie-overlay">
          <button
            className={`favorite-btn ${favorite ? "active" : ""}`}
            onClick={onFavoriteClick}
          >
            {favorite ? "❤️" : "🤍"}
          </button>
        </div>
      </div>
      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p>{movie.release_date}</p>
      </div>
    </div>
  );
}
