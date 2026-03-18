import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import MovieCard from "./components/MovieCard";
import MovieModal from "./components/MovieModal";
import "./App.css";

const API_KEY = "77677c23";
const BASE_URL = "https://www.omdbapi.com";
const MAX_RECENT = 6;

export default function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [searched, setSearched] = useState(false);
  const [currentQuery, setCurrentQuery] = useState("");
  const [recentSearches, setRecentSearches] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("recentSearches")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("recentSearches", JSON.stringify(recentSearches));
  }, [recentSearches]);

  const searchMovies = async (query) => {
    if (!query.trim()) return;
    setLoading(true);
    setError("");
    setMovies([]);
    setSearched(true);
    setCurrentQuery(query);

    setRecentSearches((prev) => {
      const filtered = prev.filter((q) => q.toLowerCase() !== query.toLowerCase());
      return [query, ...filtered].slice(0, MAX_RECENT);
    });

    try {
      const res = await fetch(`${BASE_URL}/?s=${encodeURIComponent(query)}&apikey=${API_KEY}`);
      const data = await res.json();
      if (data.Response === "True") {
        setMovies(data.Search);
      } else {
        setError(data.Error || "No movies found!");
      }
    } catch {
      setError("Something went wrong. Please try again!");
    } finally {
      setLoading(false);
    }
  };

  const fetchMovieDetails = async (imdbID) => {
    try {
      const res = await fetch(`${BASE_URL}/?i=${imdbID}&plot=full&apikey=${API_KEY}`);
      const data = await res.json();
      setSelectedMovie(data);
    } catch {
      setError("Could not load movie details.");
    }
  };

  const goHome = () => {
    setSearched(false);
    setMovies([]);
    setError("");
    setCurrentQuery("");
  };

  const clearRecent = () => {
    setRecentSearches([]);
    localStorage.removeItem("recentSearches");
  };

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <div className="logo" onClick={goHome} style={{ cursor: "pointer" }}>
            <span className="logo-icon">🎬</span>
            <span className="logo-text">KK Movies</span>
          </div>
          <p className="tagline">Search any movie in the world</p>
        </div>
      </header>

      <main className="main">

        {searched && (
          <button className="back-btn" onClick={goHome}>
            ← Back to Home
          </button>
        )}

        <SearchBar onSearch={searchMovies} defaultValue={currentQuery} />

        {!searched && recentSearches.length > 0 && (
          <div className="recent-wrap">
            <div className="recent-header">
              <span className="recent-title">🕐 Recent Searches</span>
              <button className="clear-btn" onClick={clearRecent}>Clear All</button>
            </div>
            <div className="recent-chips">
              {recentSearches.map((q, i) => (
                <button key={i} className="recent-chip" onClick={() => searchMovies(q)}>
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {loading && (
          <div className="loading">
            <div className="spinner"></div>
            <p>Searching movies...</p>
          </div>
        )}

        {error && (
          <div className="error-box">
            <span>🎭</span>
            <p>{error}</p>
          </div>
        )}

        {!searched && !loading && (
          <div className="welcome">
            <p className="welcome-emoji">🍿</p>
            <p className="welcome-text">Search for your favourite movie!</p>
          </div>
        )}

        {movies.length > 0 && (
          <>
            <p className="results-count">{movies.length} results found for "<strong>{currentQuery}</strong>"</p>
            <div className="grid">
              {movies.map((movie) => (
                <MovieCard
                  key={movie.imdbID}
                  movie={movie}
                  onClick={() => fetchMovieDetails(movie.imdbID)}
                />
              ))}
            </div>
          </>
        )}
      </main>

      {selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
      )}
    </div>
  );
}