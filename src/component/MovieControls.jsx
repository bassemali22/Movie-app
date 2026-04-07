import React from "react";
import { useMovieContext } from "./cotenxt/GlobalContext";
import * as actions from "./cotenxt/ActionTypes";

const MovieControls = ({ movie, type }) => {
  const MovieContext = useMovieContext();
  return (
    <div className="inner-card-controls">
      {type === "watchlist" && (
        <>
          <button
            onClick={() =>
              MovieContext.MovieDispatch({
                type: actions.ADD_MOVIE_TO_WATCHED,
                payload: movie,
              })
            }
            className="ctrl-btn"
          >
            <i className="fa-solid fa-eye" />
          </button>
          <button
            onClick={() =>
              MovieContext.MovieDispatch({
                type: actions.REMOVE_MOVIE_FROM_WATCHLIST,
                payload: movie.imdbID,
              })
            }
            className="ctrl-btn"
          >
            <i className="fa-fw fa fa-times" />
          </button>
        </>
      )}
      {type === "watched" && (
        <>
          <button
            onClick={() =>
              MovieContext.MovieDispatch({
                type: actions.MOVE_TO_WATCHLIST,
                payload: movie,
              })
            }
            className="ctrl-brn"
          >
            <i className="fa-solid fa-eye-slash" />
          </button>
          <button
            onClick={() =>
              MovieContext.MovieDispatch({
                type: actions.REMOVE_MOVIE_FROMO_WATCHED,
                payload: movie.imdbID,
              })
            }
            className="ctrl-btn"
          >
            <i className="fa-fw fa fa-times" />
          </button>
        </>
      )}
    </div>
  );
};

export default MovieControls;
