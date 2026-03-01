import React from "react";
import { moviesData } from "../data/movies.js";
import "./Layout.css";

function Layout() {
  const [search, setSearch] = React.useState("");

  const filteredMovies = moviesData.filter(movie =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="layout">
      <h1>Movies List</h1>

      <form
        className="search-form"
        onSubmit={(e) => e.preventDefault()}
      >
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search movie..."
        />
        <button type="submit">Search</button>
      </form>

      <ul className="movie-list">
        {filteredMovies.map(movie => (
          <li className="movie-item" key={movie.id}>
            <a
              href={movie.videoLink}
              target="_blank"
              rel="noopener noreferrer"
              className="video-link"
            >
              <img src={movie.Image} alt={movie.title} />
              <span className="play-icon">▶</span>
            </a>

            <h2>{movie.title} ({movie.year})</h2>
            <p>Director: {movie.director}</p>
            <p>Rating: ⭐ {movie.rating}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Layout;