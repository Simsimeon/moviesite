import React, { useState } from "react";
import StarRating from "./component/StarRating";

const Test = () => {
  const [movieRating, setMovieRating] = useState(0);
  return (
    <>
      <StarRating
        color="green"
        maxRating={5}
        size={40}
        onSetRating={setMovieRating}
      />
      <p>The movie was rated {movieRating} stars</p>
    </>
  );
};

export default Test;
