import React, { useState } from "react";
import MovieSummary from "./MovieSummary";
import WatchMovieList from "./WatchMovieList";
import WatchMovieListBox from "./WatchMovieListBox";

const WatchedMoviesBox = ({ tempWatchedData }) => {
  const [watched, setWatched] = useState(tempWatchedData);
  const [isOpen2, setIsOpen2] = useState(true);

  return (
    <div className="box">
      <button
        className="btn-toggle"
        onClick={() => setIsOpen2((open) => !open)}
      >
        {isOpen2 ? "–" : "+"}
      </button>
      {isOpen2 && (
        <>
          <MovieSummary watch={watched} />
          <WatchMovieListBox watched={watched} />
        </>
      )}
    </div>
  );
};

export default WatchedMoviesBox;
