import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import NavBar from "./component/NavBar";
import MainContent from "./component/MainContent";
// import { tempMovieData, tempWatchedData } from "./App";
import { useEffect, useState } from "react";
import Logo from "./component/Logo";
import SearchBar from "./component/SearchBar";
import MoviesFound from "./component/MoviesFound";
import MovieList from "./component/MovieList";
// import WatchedMoviesBox from "./component/WatchedMoviesBox";
import Box from "./component/Box";
import MovieSummary from "./component/MovieSummary";
import WatchMovieListBox from "./component/WatchMovieListBox";
import Loader from "./component/Loader";
import Errormessage from "./component/Errormessage";
import Moviedetails from "./component/Moviedetails";
import { useFetchMovies } from "./useFetchMovies";
import { useLocalStorage } from "./useLocalStorage";

const key = "c16f9a79";
function App() {
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  // const [watchMovies, setWatchedMovies] = useLocalStorage([], "watchMovies");
  const [watchMovies, setWatchedMovies] = useState(function () {
    const storeValue = localStorage.getItem("watchMovies");
    return storeValue ? JSON.parse(storeValue) : [];
  });
  // const [watchMovies, setWatchedMovies] = useState([]);
  const { movies, isLoading, errors } = useFetchMovies(query);
  const handleSelectMovie = (id) => {
    setSelectedId((selectedid) => (selectedid === id ? null : id));
  };
  const handleCloseMovieDetails = () => {
    setSelectedId(null);
  };

  const handleAddWatchedMovie = (movies) => {
    setWatchedMovies([...watchMovies, movies]);
  };
  const handleDeleteWatched = (id) => {
    setWatchedMovies((movie) => movie.filter((movies) => movies.imdbID !== id));
  };

  useEffect(() => {
    localStorage.setItem("watchMovies", JSON.stringify(watchMovies));
  }, [watchMovies]);
  return (
    <>
      <NavBar>
        <SearchBar query={query} setQuery={setQuery} />
        <MoviesFound movies={movies} />
      </NavBar>
      <MainContent>
        {/* <Box element={<MovieList movies={movies} />} />
        <Box
          element={
            <>
              <MovieSummary watch={tempWatchedData} />

              <WatchMovieListBox watched={tempWatchedData} />
            </>
          }
        /> */}
        <Box>
          {/* {isLaoding ? <Loader /> : <MovieList movies={movies} />} */}
          {isLoading && <Loader />}
          {!isLoading && !errors && (
            <MovieList
              onSelectMovie={handleSelectMovie}
              movies={movies}
              key={key}
            />
          )}
          {errors && <Errormessage message={errors} />}
        </Box>
        <Box>
          {selectedId ? (
            <Moviedetails
              selectedId={selectedId}
              onCloseMovieDetails={handleCloseMovieDetails}
              onAddWatchMovies={handleAddWatchedMovie}
              key={key}
              watchMovies={watchMovies}
            />
          ) : (
            <>
              <MovieSummary watch={watchMovies} />

              <WatchMovieListBox
                watched={watchMovies}
                onDeleteWatchedMovie={handleDeleteWatched}
              />
            </>
          )}
        </Box>
        {/* <WatchedMoviesBox tempWatchedData={tempWatchedData} /> */}
      </MainContent>
    </>
  );
}

export default App;
// export default function App() {
// export default function App() {
// export default function App() {
// return (
//     <div>
//       <input type="text" />
//       <select>
//         <option value="USD">USD</option>
//         <option value="EUR">EUR</option>
//         <option value="CAD">CAD</option>
//         <option value="INR">INR</option>
//       </select>
//       <select>
//         <option value="USD">USD</option>
//         <option value="EUR">EUR</option>
//         <option value="CAD">CAD</option>
//         <option value="INR">INR</option>
//       </select>
//       <p>OUTPUT</p>
//     </div>
//   );// `https://api.frankfurter.app/latest?amount=100&from=EUR&to=USD`
// .App {
//   font-family: sans-serif;
//   text-align: center;
// }
