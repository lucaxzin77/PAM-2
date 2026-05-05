import { useEffect, useState } from "react";
import { getPopularMovies, getElencoMovie, getMovieDetails } from "../services/movieService";



export const useMovies = (page=1) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMovies = async () => {
    try {
      const data = await getPopularMovies(page);
      setMovies(data);
    } catch (error) {
      console.log("Erro ao buscar filmes:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, [page]);

  return {
    movies,
    loading,
    refresh: fetchMovies, 
  };
};


export const useElencoMovie = (movieId) => {
  const [elenco, setElenco] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const data = await getElencoMovie(movieId);
        setElenco(data);
      } catch (error) {
        console.log("Erro ao buscar elenco do filme:", error);
      }
        finally {
        setLoading(false);
      }
    })();
  }, [movieId]);
  
  return { elenco, loading };
};

export const useMovieDetails = (movieId) => {
  const [movieDetails, setMovieDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const data = await getMovieDetails(movieId);
        setMovieDetails(data);
      } catch (error) {
        console.log("Erro ao buscar detalhes do filme:", error);
      } finally {
        setLoading(false);
      }
    })();
  }, [movieId]);
  return { movieDetails, loading };
};