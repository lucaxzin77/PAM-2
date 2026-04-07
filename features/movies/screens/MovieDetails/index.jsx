import React from "react";
import { View, Text, Image, FlatList, ScrollView } from "react-native-web";
import ActorCard from "../../components/ActorCard";
import { styles } from "./styles.js";

export default function MovieDetails(prop) {
    const { movie } = prop.route.params;

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>{movie.title}</Text>
            <View style={styles.poster} >
                <Image source={{ uri: `https://image.tmdb.org/t/p/original${movie.poster_path}` }} style={styles.poster}/>
            </View>
            <Text style={{fontWeight: '600', fontSize: 16, }}>Sinopse:</Text>
            <Text style={styles.synopsis}>{movie.overview}</Text>

            {movie.elenco ? (
                <View>
                    <Text style={[styles.title, {textAlign: 'center'}]}>Elenco</Text>
                    <FlatList
                        style={{ flex: 1 }}
                        data={movie.elenco}
                        keyExtractor={(item) => item.id.toString()}
                        numColumns={2}
                        columnWrapperStyle={{ justifyContent: 'space-around' }}
                        renderItem={({ item }) => (
                            <ActorCard
                            ator={item}
                            />
                        )}
                        />
                </View>
            ) : (
                <Text>Elenco não disponível</Text>
            )
        }
        </ScrollView>
    );
}