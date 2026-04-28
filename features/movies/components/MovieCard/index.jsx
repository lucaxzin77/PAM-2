import React from "react";
import  { View, Text, Image, TouchableOpacity } from 'react-native';
import styles from "./styles.js"
import { dateFormatter } from "../../../../utils/dateFormatter.js";

export default function MovieCard({movie, onPress, width}){
    return (
        <TouchableOpacity onPress={onPress}>
            <View style={[styles.container, { width: width }]}>

                <Image 
                source={{uri: `https://image.tmdb.org/t/p/original${movie.poster_path}`}}
                style={styles.image} />

                <Text style={styles.title}> 
                    {movie.title}
                </Text>

                <Text style={styles.year}> 
                    {dateFormatter(movie.release_date)}
                </Text>

            </View>
        </TouchableOpacity>
    );
}