import MovieCard from "../components/MovieCard";
import { useState, useEffect } from "react";
import {
  searchMovies,
  getPopularMovies,
  getGenres,
  getMoviesByGenre,
  searchMoviesWithGenre
} from "../services/api";
import "../css/Home.css";


const filterMovies = (movies, query) => {
  if (!query) return movies;

  const lowerQuery = query.toLowerCase();
  return movies.filter((movie) => {
    const titleMatch = movie.title?.toLowerCase().includes(lowerQuery);
    const yearMatch = movie.release_date?.split("-")[0]?.includes(lowerQuery);
    const priceMatch = movie.price?.toString().includes(lowerQuery);

    return titleMatch || yearMatch || priceMatch;
  });


};
const [sortOrder, setSortOrder ] = useState("ascend");


function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

useEffect(() => {
  const loadInitialData = async () => {
    try {
      const [popularMovies, genresList] = await Promise.all([
        getPopularMovies(),
        getGenres()
      ]);

      setMovies(popularMovies);   
      setGenres(genresList);      
    } catch (err) {
      console.log(err);
      setError("Failed to load movies or genres...");
    } finally {
      setLoading(false);
    }
  };

  loadInitialData();
}, []);


const handleSearch = async (e) => {
  e.preventDefault();
  if (!searchQuery.trim()) return;
  if (loading) return;

  setLoading(true);
  try {
    let moviesData;

    if (selectedGenre) {
      moviesData = await getMoviesByGenre(selectedGenre);
    } else {
      moviesData = await getPopularMovies();
    }

    const filtered = filterMovies(moviesData, searchQuery);

    setMovies(filtered);
    setError(null);
  } catch (err) {
    console.log(err);
    setError("Failed to search movies...");
  } finally {
    setLoading(false);
  }
};

const sortMovies = ( movies, order) => {
  return [...movies].sort((a, b) => {
    if (Order === "ascend") {
      return a.price - b.price;
    } else {
      return b.price - a.price;
    }
  });
}


  const handleGenreChange = async (e) => {
    const genreId = e.target.value;
    setSelectedGenre(genreId);

    setLoading(true);
    try {
      let genreMovies;
      if (searchQuery && genreId) {
        genreMovies = await searchMoviesWithGenre(searchQuery, genreId);
      } else if (genreId) {
        genreMovies = await getMoviesByGenre(genreId);
      } else if (searchQuery) {
        genreMovies = await searchMovies(searchQuery);
      } else {
        genreMovies = await getPopularMovies();
      }

      setMovies(genreMovies);
      setError(null);
    } catch (err) {
      console.log(err);
      setError("Failed to filter movies...");
    } finally {
      setLoading(false);
    }
  };



  return (
    <div className="home">
      <div className="search-and-filter">
  <form onSubmit={handleSearch} className="search-form">
    <input
      type="text"
      placeholder="Search for movies..."
      className="search-input"
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
    />
    <button type="submit" className="search-button">
      Search
    </button>
    <button type="submit" className="sort-button"
      Sort  onClick ={() => setsortOrder (sortOrder === "ascend" ? "descend" : "ascend")}>

    Sort by Rating ({sortOrder ==="ascend" ? "Ascended": "Descended"}) </button>
  </form>

<select
    className="genre-select"
    value={selectedGenre}
    onChange={handleGenreChange}
  >
    <option value="">All Genres</option>
    {genres.map((g) => (
      <option key={g.id} value={g.id}>
        {g.name}
      </option>
    ))}
  </select>
</div>


        {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading">Loading...</div>
      ) : (

        

        <div className="movies-grid">
          {sortMovies(movies, sortOrder).map((movie) => (
            <MovieCard movie={movie} key={movie.id} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;