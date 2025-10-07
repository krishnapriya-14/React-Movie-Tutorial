const API_KEY = "dd023daa1ca30dd57f53561b501f2499";
const BASE_URL = "https://api.themoviedb.org/3";

const addPrices = (movies) => {
  return movies.map((movie) => ({
    ...movie,
    price: Math.floor(Math.random() * 10 + 5) 
  }));
};



export const getPopularMovies = async () => {
  const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
  const data = await response.json();
  return addPrices(data.results);
};

export const searchMovies = async (query) => {
  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
      query
    )}`
  );
  const data = await response.json();
  return addPrices(data.results);
};


export const getGenres = async () => {
  const response = await fetch(
    `${BASE_URL}/genre/movie/list?api_key=${API_KEY}&language=en-US`
  );
  const data = await response.json();
  return addPrices(data.genres);
};

export const getMoviesByGenre = async (genreId) => {
  const response = await fetch(
    `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=${genreId}&sort_by=popularity.desc`
  );
  const data = await response.json();
  return addPrices(data.results);
};

export const searchMoviesWithGenre = async (query, genreId) => {
  let url = `${BASE_URL}/discover/movie?api_key=${API_KEY}&language=en-US&sort_by=popularity.desc`;
  if (query) url += `&query=${encodeURIComponent(query)}`;
  if (genreId) url += `&with_genres=${genreId}`;

  const response = await fetch(url);
  const data = await response.json();
  return addPrices(data.results);
};



