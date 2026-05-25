import React, { useState, useEffect } from "react";
/*
  INSTRUCTION:
  - import fetchGames, fetchGenres, fetchPlatforms, fetchYears, and API_URL from the utils/api.js file
*/

import {
  fetchGames,
  fetchGenres,
  fetchPlatforms,
  fetchYears,
  API_URL,
} from "./utils/api";

function App() {
  // - use useState to store the data for the games, genres, platforms, and years
  const [games, setGames] = useState([]);
  const [genres, setGenres] = useState([]);
  const [platforms, setPlatforms] = useState([]);
  const [years, setYears] = useState([]);

  // -use useState to store the data for the genre, platform, year, search, and sort
  const [genre, setGenre] = useState("");
  const [platform, setPlatform] = useState("");
  const [year, setYear] = useState("");
  const [sort, setSort] = useState(""); // sorting only
  const [search, setSearch] = useState("");

  /*
  INSTRUCTIONS:
  - use useEffect to fetch the data for the games using the fetchGames function
  - use useEffect to fetch the data for the genres using the fetchGenres function
  - use useEffect to fetch the data for the platforms using the fetchPlatforms function
  - use useEffect to fetch the data for the years using the fetchYears function
  */
  useEffect(() => {
    fetchGenres().then(setGenres);
    fetchPlatforms().then(setPlatforms);
    fetchYears().then(setYears);
  }, []);

  useEffect(() => {
    fetchGames(search, genre, platform, year, sort).then(setGames);
  }, [search, genre, platform, year, sort]);
  return (
    <div className="app">
      <h1>Video Games</h1>

      <div className="filters">
        <input
          type="text"
          placeholder="Search by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={genre} onChange={(e) => setGenre(e.target.value)}>
          <option value="">All Genres</option>
          {genres.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>

        <select value={platform} onChange={(e) => setPlatform(e.target.value)}>
          <option value="">All Platform</option>
          {platforms.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>

        <select value={year} onChange={(e) => setYear(e.target.value)}>
          <option value="">All Years</option>
          {years.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>

        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="">Sort By</option>
          <option value="title">Title</option>
          <option value="year">Year</option>
        </select>
      </div>

      {games.length === 0 ? (
        <p>No shows found</p>
      ) : (
        <div className="card-container">
          {games.map((games) => (
            <div className="card" key={games.title}>
              <img
                className="card-image"
                src={`${API_URL}${games.image}`}
                alt={games.title}
              />
              <p className="card-genre">{games.genre}</p>
              <h2 className="card-title">{games.title}</h2>
              <p className="card-platform">{games.platform}</p>
              <p className="card-year">{games.year}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
{
  /*
      INSTRUCTIONS:
      - Add a search input for searching by title
      - Add a selector for filtering by genre
      - Add a selector for filtering by platform
      - Add a selector for filtering by year
      - Add a selector for sorting
      */
}

{
  /*
      INSTRUCTIONS:
      - Display the games in the following card format:
        - 3 columns in a row for desktop
        - 2 columns in a row for tablet
        - 1 column in a row for mobile
      - For each game, display the following information in the card:
        - Game image (use API_URL + game.image as the src)
        - Game genre
        - Game title
        - Game platform
        - Game year
      - If no games are found, display a message saying "No games found"
      */
}

export default App;
