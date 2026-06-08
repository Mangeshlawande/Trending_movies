import { useEffect, useState } from 'react';
import { useDebounce } from 'react-use';

import './App.css';

import Search from './components/Search.jsx';
import Spinner from './components/spinner.jsx';
import MovieCard from './components/MovieCard.jsx';

import {
  updateSearchCount,
  getTrendingMovies,
} from './appwrite.js';

function App() {
  // Search State
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] =
    useState('');

  // Movies State
  const [movieList, setMovieList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Trending Movies State
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [isTrendingLoading, setIsTrendingLoading] =
    useState(false);
  const [trendingError, setTrendingError] =
    useState('');

  // Debounce search input
  useDebounce(
    () => {
      setDebouncedSearchTerm(searchTerm);
    },
    500,
    [searchTerm]
  );

  const API_BASE_URL =
    'https://api.themoviedb.org/3';

  const API_KEY =
    import.meta.env.VITE_TMDB_API_KEY;

  const API_OPTIONS = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: `Bearer ${API_KEY}`,
    },
  };

  // Load Trending Movies
  const loadTrendingMovies = async () => {
    setIsTrendingLoading(true);
    setTrendingError('');

    try {
      const movies = await getTrendingMovies();

      setTrendingMovies(movies || []);
    } catch (error) {
      console.error(
        'Error Fetching Trending Movies:',
        error
      );

      setTrendingError(
        'Failed to load trending movies.'
      );
    } finally {
      setIsTrendingLoading(false);
    }
  };

  // Fetch Movies
  const fetchMovies = async (query = '') => {
    setIsLoading(true);
    setErrorMessage('');

    try {
      const endpoint = query
        ? `${API_BASE_URL}/search/movie?query=${encodeURIComponent(
            query
          )}`
        : `${API_BASE_URL}/discover/movie?sort_by=popularity.desc`;

      const response = await fetch(
        endpoint,
        API_OPTIONS
      );

      if (!response.ok) {
        throw new Error(
          `Failed to fetch movies. Status: ${response.status}`
        );
      }

      const data = await response.json();

      setMovieList(data.results || []);

      const normalizedQuery = query
        .trim()
        .toLowerCase();

      // Update search analytics
      if (
        normalizedQuery.length >= 3 &&
        data.results?.length > 0
      ) {
        await updateSearchCount(
          normalizedQuery,
          data.results[0]
        );

        // Refresh trending list
        await loadTrendingMovies();
      }
    } catch (error) {
      console.error(
        'Error Fetching Movies:',
        error
      );

      setErrorMessage(
        'Error fetching movies. Please try again later.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Search Movies
  useEffect(() => {
    fetchMovies(debouncedSearchTerm);
  }, [debouncedSearchTerm]);

  // Initial Trending Movies Load
  useEffect(() => {
    loadTrendingMovies();
  }, []);

  return (
    <main>
      <div className="pattern" />

      <div className="wrapper">
        <header>
          <img
            src="./hero.png"
            alt="Hero Banner"
          />

          <h1>
            Find{' '}
            <span className="text-gradient">
              Movies
            </span>{' '}
            You'll Enjoy Without the Hassle
          </h1>

          <Search
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
          />
        </header>

        {/* Trending Movies */}
        <section className="trending">
          <h2>Trending Movies</h2>

          {isTrendingLoading ? (
            <Spinner />
          ) : trendingError ? (
            <p className="text-red-500">
              {trendingError}
            </p>
          ) : trendingMovies.length > 0 ? (
            <ul>
              {trendingMovies.map(
                (movie, index) => (
                  <li key={movie.$id}>
                    <p>{index + 1}</p>

                    <img
                      src={movie.poster_url}
                      alt={movie.searchTerm}
                    />
                  </li>
                )
              )}
            </ul>
          ) : (
            <p className="text-gray-400">
              No trending movies found.
            </p>
          )}
        </section>

        {/* All Movies */}
        <section className="all-movies">
          <h2>All Movies</h2>

          {isLoading ? (
            <Spinner />
          ) : errorMessage ? (
            <p className="text-red-500">
              {errorMessage}
            </p>
          ) : (
            <ul>
              {movieList.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                />
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}

export default App;