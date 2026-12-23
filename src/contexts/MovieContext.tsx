import {
  createContext,
  useState,
  useContext,
  useEffect,
  type ReactNode,
} from "react";

export type Movie = {
  id: number;
  title: string;
  poster_path: string;
  release_date: string;
};

const MovieContext = createContext<any>(undefined);

export const useMovieContext = () => useContext(MovieContext);

export const MovieProvider = ({ children }: { children: ReactNode }) => {
  const [favMovies, setFavMovies] = useState<Movie[]>(() => {
    const storedFavs = localStorage.getItem("favorites");
    return storedFavs ? JSON.parse(storedFavs) : [];
  });

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favMovies));
  }, [favMovies]);

  const addFavMovie = (movie: Movie) => {
    setFavMovies((prev) => [...prev, movie]);
  };

  const removeFavMovie = (movieId: number) => {
    setFavMovies((prev) => prev.filter((movie) => movie.id !== movieId));
  };

  const isFavorite = (movieId: number) => {
    return favMovies.some((movie) => movie.id === movieId);
  };

  return (
    <MovieContext.Provider
      value={{ favMovies, addFavMovie, removeFavMovie, isFavorite }}
    >
      {children}
    </MovieContext.Provider>
  );
};
