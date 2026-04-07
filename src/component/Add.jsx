import React, { useState, useEffect } from "react";
import "./Add.css";
import axios from "axios";
import ResultCard from "./ResultCard";

const Add = () => {
  const [searchValue, setSearchValue] = useState("");
  const [movies, setMovie] = useState([]);
  useEffect(() => {
    axios
      .get(`https://www.omdbapi.com/?s=${searchValue}&apikey=a5b287c4`)
      .then((response) => {
        if (response.data.Search) {
          setMovie(response.data.Search);
        }
      })
      .catch((error) => console.log(error));
  }, [searchValue]);
  return (
    <div className="add-page">
      <div className="container">
        <div className="add-content">
          <div className="input-container">
            <input
              type="text"
              placeholder="Search For a Movie"
              onChange={(e) => setSearchValue(e.target.value)}
              value={searchValue}
            />
          </div>
          {movies.length > 0 && (
            <ul className="result">
              {movies.map((movie) => (
                <li key={movie.imdbID}>{<ResultCard movie={movie} />}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default Add;

//
