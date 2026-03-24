import React from "react";
import { View, Text, Image } from "react-native-web";
import ActorCard from "../../components/ActorCard";
import { styles } from "./styles.js";

export default function MovieDetails( { route } ) {
    const { movie } = route.params; 

    return ( 
        <View style={styles.container}>
            <Text style={styles.title}>{movie.nome}</Text>
            <Image source={{ uri: movie.img_capa }} style={styles.poster} />
            <Text style={styles.synopsis}>{movie.sinopse}</Text>

            {movie.elenco ? (
                <View>
                    <Text style={styles.title}>Elenco:</Text>
                    {movie.elenco.map((ator, index) => (
                        <ActorCard  key={index} ator={ator} />
                    ))}
                </View>
            ) : (
                <Text>Elenco não disponível</Text>
             )
            }
        </View>
     );
}