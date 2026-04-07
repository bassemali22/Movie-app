import React from "react";
import { useMovieContext } from "./cotenxt/GlobalContext";
import MovieCard from "./MovieCard";
import "./WatchList.css";
const WatchList = () => {
  const MovieContext = useMovieContext();
  return (
    <div className="watch-list">
      <div className="container">
        <div className="main-heading">
          <h1>My WatchList</h1>
          <span className="movies-count">{MovieContext.watchlist.length}</span>
        </div>
        {MovieContext.watchlist.length > 0 ? (
          <div className="movie-grid">
            {MovieContext.watchlist.map((movie) => (
              <MovieCard key={movie.imdbID} movie={movie} type="watchlist" />
            ))}
          </div>
        ) : (
          <h2 className="no-movies">No Movie in Your list, Add some</h2>
        )}
      </div>
    </div>
  );
};

export default WatchList;
