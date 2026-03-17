import { useEffect, useState } from "react";
import { getMovies } from "../services/movieService.js";

export const useMovies = async () => {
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