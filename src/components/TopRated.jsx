import React from "react";
import "./TopRated.css";

const TopRated = () => {
  const [movies, setMovies] = useState([]);
  useEffect(() => {
    //custom function that retrieves movies from database
    fetchMovies();
  });
  const fetchMovies = async () => {
    const response = await fetch(
      "https://api.themoviedb.org/3/movie/top_rated?api_key=788e6532954653603c6e43415d090eea"
    );
    const data = await response.json();
    console.log(data);
    setMovies(data.results);
  };
  return (
    <div className="top_grid">
      {movies.map((movie) => (
        //console.log(movie.name);
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
};

export default TopRated;
