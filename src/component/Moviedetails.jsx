import React, { useEffect, useRef, useState } from "react";
import StarRating from "./StarRating";
import Loader from "./Loader";
import { useKey } from "../useKey";
const key = "c16f9a79";

const Moviedetails = ({
  selectedId,
  onCloseMovieDetails,
  onAddWatchMovies,
  watchMovies,
}) => {
  const [movie, setMovies] = useState({});
  const [isloading, setIsLoading] = useState(false);
  const [userRating, setUserRating] = useState("");
  const counterRef = useRef(0);
  useEffect(() => {
    if (userRating) counterRef.current = counterRef.current + 1;
  }, [userRating]);
  const isWatched = watchMovies
    .map((movie) => movie.imdbID)
    .includes(selectedId);
  const watchedUserRating = watchMovies.find(
    (movie) => movie.imdbID === selectedId
  )?.userRating;
  const {
    Year: year,
    Title: title,
    Runtime: runtime,
    Plot: plot,
    Released: release,
    Actors: actors,
    Director: director,
    Genre: genre,
    imdbRating: imbRating,
    Poster: poster,
    imdbID,
  } = movie;
  const handleAdd = (id) => {
    const newWatchedMovies = {
      imdbID: selectedId,
      title,
      year,
      poster,
      userRating,
      imbRating: Number(imbRating),
      runtime: Number(runtime.split(" ").at(0)),
      countUserRateDecision: counterRef.current,
    };

    onAddWatchMovies(newWatchedMovies);
    onCloseMovieDetails();
  };
  useKey("Escape", onCloseMovieDetails);

  // useEffect(() => {
  //   const callBack = (e) => {
  //     if (e.code === "Escape") {
  //       onCloseMovieDetails();
  //     }
  //   };
  //   document.addEventListener("keydown", callBack);

  //   return () => {
  //     document.removeEventListener("keydown", callBack);
  //   };
  // }, [onCloseMovieDetails]);
  useEffect(() => {
    const getMovieDetails = async () => {
      setIsLoading(true);
      try {
        const response = await fetch(
          `http://www.omdbapi.com/?apikey=${key}&i=${selectedId}`
        );
        const data = await response.json();
        setMovies(data);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    getMovieDetails();
  }, [selectedId]);
  useEffect(() => {
    if (!title) return;
    document.title = `movies | ${title}`;
    return () => {
      document.title = "movieapp";
    };
  }, [title]);
  return (
    <div className="details">
      {isloading ? (
        <Loader />
      ) : (
        <>
          <header>
            <button className="btn-back" onClick={onCloseMovieDetails}>
              &larr;
            </button>
            <img src={poster} alt={`poster of ${movie}`} />
            <div className="details-overview">
              <h2>{title}</h2>
              <p>
                {release} &bull; {runtime}
              </p>
              <p>{genre}</p>
              <p>
                <span>⭐</span>
                {imbRating}imbRating
              </p>
            </div>
          </header>

          <section>
            <div className="rating">
              {!isWatched ? (
                <>
                  <StarRating
                    maxRating={10}
                    size={30}
                    onSetRating={setUserRating}
                  />
                  {userRating > 0 && (
                    <button
                      className="btn-add"
                      onClick={() => handleAdd(imdbID)}
                    >
                      +Add
                    </button>
                  )}
                </>
              ) : (
                <p>
                  Your rated this movies {watchedUserRating}
                  <span>🌟</span>
                  stars already{" "}
                </p>
              )}
            </div>

            <p>
              <em>{plot}</em>
            </p>
            <p>starring{actors}</p>
            <p>Directed by {director}</p>
          </section>
        </>
      )}
    </div>
  );
};

export default Moviedetails;
