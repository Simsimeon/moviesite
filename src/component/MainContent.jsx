import { useState } from "react";
// import { tempMovieData } from "../App";
// import { tempWatchedData } from "../App";
import { tempMovieData } from "../App";
import { tempWatchedData } from "../App";
import ListMoviesBox from "./Box";
import WatchedMoviesBox from "./WatchedMoviesBox";

const MainContent = ({ children }) => {
  return <main className="main">{children}</main>;
};

export default MainContent;
