import React, { useState } from "react";
import noImage from "./movie_img.jpeg";
import "./Movie.css";

const Movie = () => {
  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);

  async function fetchMovies() {
    if (!search.trim()) return;

    setLoading(true);

    try {
      const res = await fetch(
        `https://www.omdbapi.com/?s=${search}&apikey=YOUR_API_KEY_HERE`,
      );
      const data = await res.json();

      setMovies(data.Search || []);
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div className="container">
      <h1>Movie Explorer</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search a movie"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") fetchMovies();
          }}
        />
        <button onClick={fetchMovies}>Search</button>
      </div>

      {loading && <p className="status"></p>}
      {!loading && movies.length === 0 && (
        <p className="status">No movies found</p>
      )}

      <div className="movie-grid">
        {movies.map((m) => (
          <div className="movie-card" key={m.imdbID}>
            <img
              src={m.Poster !== "N/A" ? m.Poster : noImage}
              alt={m.Title}
              onError={(e) => {
                e.target.onerror = null; 
                e.target.src = noImage;
              }}
            />
            <h3>{m.Title}</h3>
            <p>{m.Year}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Movie;
