import React from "react";
import { View, Text, Image, FlatList, ScrollView } from "react-native-web";
import ActorCard from "../../components/ActorCard";
import { useRoute } from "@react-navigation/native";
import { styles } from "./styles.js";
import { useCast } from "../../hooks/useMovies.js";

export default function MovieDetails() {
    const route = useRoute();
    const { movie } = route.params;
    const { cast } = useCast(movie.id);

    console.log(cast)

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <View style={{justifyContent: 'center', alignItems: 'center'}}>

                <View style={styles.poster} >
                    <Image source={{ uri: `https://image.tmdb.org/t/p/original${movie.poster_path}` }} style={styles.poster}/>
                </View>
                <Text style={styles.title}>{movie.title}</Text>
                <Text style={{fontWeight: '600', fontSize: 16, }}>Sinopse:</Text>
                <Text style={styles.synopsis}>{movie.overview}</Text>

                </View>
            <View>
                <Text style={[styles.title, {textAlign: 'center'}]}>Elenco</Text>
                    {cast ? (
                        <FlatList
                            data={cast}
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            keyExtractor={(item) => item.id.toString()}
                            renderItem={({ item }) => (
                                <ActorCard
                                ator={item}
                                />
                            )}
                            />
                        ) : (
                            <Text>Elenco não disponível</Text>
                        )
                    }
            </View>
        </ScrollView>
    );
}