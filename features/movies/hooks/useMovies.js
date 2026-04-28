import { useEffect, useState } from "react";
import { getElencoMovie, getMovies } from "../services/movieService.js";

export const useMovies = () => {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchMovies = async () => {
        try{
            const data = await getMovies();
            setMovies(data);
        }catch (error){
            console.log("Erro ao buscar filmes: ", error);
        }finally{
            setLoading(false);
        }
    };

    useEffect(()=>{
        fetchMovies();
    }, []);

    return {
        movies,
        loading,
        refresh: fetchMovies
    };  
};

export const useCast = (movieId) => {
    const [cast, setCast] = useState([]);

    useEffect(()=>{
        (async () => {
            const data = await getElencoMovie(movieId);
            setCast(data);
        })();
    }, [])

    return {cast};
}