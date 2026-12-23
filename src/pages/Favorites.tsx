import "../css/Favorites.css";
import { useMovieContext, type Movie } from "../contexts/MovieContext";
import MovieCard from "../components/MovieCard";

export default function Favorites() {
  const { favMovies } = useMovieContext();

  if (favMovies && favMovies.length > 0) {
    return (
      <div className="favorites">
        <h2>Your Favorites</h2>
        <div className="movies-grid">
          {favMovies.map((favorite: Movie) => (
            <MovieCard key={favorite.id} movie={favorite} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="favorites-empty">
      <h2>No favorite movies yet</h2>
      <p>Start adding movies to your favorites and they will appear here</p>
    </div>
  );
}
