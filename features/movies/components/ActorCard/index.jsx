import React from 'react';
import { View, Text, Image } from 'react-native';
import styles from './styles.js';
const ImageNotFound = require('../../../../assets/images/Image-not-found.png');

export default function ActorCard({ actor }) {
  const imageSource = actor.imagem ? { uri: actor.imagem } : ImageNotFound;
  return (
    <View style={styles.cardBody}>      
      <Image source={imageSource} style={styles.image}/>
      <Text numberOfLines={1}>{actor.nome}</Text>
      <Text numberOfLines={1} style={styles.personagem}>{actor.personagem}</Text>
    </View>
  );
}