import axios from "axios";

// - create and export a constant API_URL that contains the base URL for the API

// Base URL for the API
export const API_URL = "http://localhost:5123";
// - create a function fetchGames that fetches the games from the API
export const fetchGames = async (search, genre, platform, year, sort) => {
  try {
    console.log(year);
    const response = await axios.get(`${API_URL}/games`, {
      params: {
        search: search || undefined,
        genre: genre === "All genre" ? "" : genre,
        platform: platform === "All platform" ? "" : platform,
        year: year === "All year" ? "" : year,
        sort: sort === "Sort by" ? "" : sort,
      },
    });
    console.log(response.data);

    return response.data;
  } catch (error) {
    console.log(error);
  }
};
//  create a function fetchGenres that fetches the genres from the API
export const fetchGenres = async (genres) => {
  try {
    const response = await axios.get(API_URL + "/genres", {
      genres,
    });
    console.log(response.data);
    return response.data;
  } catch (error) {
    console.log(error);
  }
};

// - create a function fetchPlatforms that fetches the platforms from the API
export const fetchPlatforms = async (platforms) => {
  try {
    const response = await axios.get(API_URL + "/platforms", {
      platforms,
    });
    console.log(response.data);
    return response.data;
  } catch (error) {
    console.log(error);
  }
};

// - create a function fetchYears that fetches the unique years from the games data

export const fetchYears = async (year) => {
  try {
    year;
    const response = await axios.get(API_URL + "/years");
    console.log(response.data);
    return response.data;
  } catch (error) {
    console.log(error);
  }
};
