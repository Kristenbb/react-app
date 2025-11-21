import React, { useState, useEffect } from "react";
import "./PopularList.css";
import MovieCard from "./MovieCard";

const PopularList = () => {
  // state variable
  const [movies, setMovies] = useState([]);
  useEffect(() => {
    //custom function that retrieves movies from database
    fetchMovies();
  });
  const fetchMovies = async () => {
    const response = await fetch(
      "https://api.themoviedb.org/3/movie/popular?api_key=788e6532954653603c6e43415d090eea"
    );
    const data = await response.json();
    console.log(data);
    setMovies(data.results);
  };
  return (
    <div className="popular_grid">
      {movies.map((movie) => (
        //console.log(movie.name);
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
};

export default PopularList;
