import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import styles from '../styles/ProfileStyle';

export default function ProfileCard({ person, onPress }) {
  return (
    <TouchableOpacity onPress={() => onPress(person)}>
      <View style={styles.profileContainer}>
        <Image source={{ uri: person.image }} style={styles.image} />
        <View style={styles.textContainer}>
          <Text style={styles.name}>{person.name}</Text>
          <Text style={styles.bio}>{person.bio}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}
