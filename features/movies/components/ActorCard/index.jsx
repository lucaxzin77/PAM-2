import React from 'react';
import { View, Text, Image } from 'react-native';
import { styles } from './styles.js';
const ImageNotFound = require('../../../../assets/images/Image-not-found.png');

export default function ActorCard({ ator }) {
    
    return (
        <View style={styles.container}>
            <Image source={!ator.imagem?.includes("null") 
                ? { uri: ator.imagem } 
                : ImageNotFound} style={styles.photo} />
            <Text numberOfLines={1} style={styles.name}>{ator.nome}</Text>
            <Text numberOfLines={1} style={styles.character}>{ator.personagem}</Text>
        </View>
    );
}