import { useEffect, useState } from "react";
const key = import.meta.env.VITE_API_KEY;
// const key = "c16f9a79";
export const useFetchMovies = (query) => {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState("");

  useEffect(() => {
    // callback?.();
    // fetch(`http://www.omdbapi.com/?apikey=${key}&s=interstellar`)
    //   .then((res) => res.json())
    //   .then((data) => setMovies(data.Search));
    const controller = new AbortController();
    const fetchMovie = async () => {
      setIsLoading((prev) => !prev);
      setErrors("");
      try {
        const response = await fetch(
          `http://www.omdbapi.com/?apikey=${key}&s=${query}`,
          { signal: controller.signal },
        );
        console.log(key);
        if (!response.ok)
          throw new Error("Something went wrong with fetching movie");
        let data = await response.json();

        if (data.Response === "False") throw new Error("Movies Not Found");
        setMovies(data.Search);
        setErrors("");
        setIsLoading(false);
      } catch (error) {
        if (error.name !== "AbortError") {
          setErrors(error.message);
        }
      } finally {
        setIsLoading(false);
      }
    };
    if (query.length < 3) {
      setMovies([]);
      setErrors("");
      return;
    }
    fetchMovie();
    return () => {
      controller.abort();
    };
  }, [query]);
  return {
    movies,
    isLoading,
    errors,
  };
};
