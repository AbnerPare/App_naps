import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  Linking,
  TouchableOpacity
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons'; // Assurez-vous d'avoir installé ce package
import styles from '../styles/ProfileDetailStyle';

export default function ProfileDetailScreen({ route }) {
  const { person } = route.params;

  const handlePhonePress = () => {
    if (person.phone) {
      Linking.openURL(`tel:${person.phone}`);
    }
  };

  const handleAddressPress = () => {
    if (person.address) {
      const encodedAddress = encodeURIComponent(person.address);
      Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${encodedAddress}`);
    }
  };

  return (
    <ScrollView 
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
    >
      <View style={styles.profileHeader}>
        <Image 
          source={{ uri: person.image || 'https://via.placeholder.com/150' }} 
          style={styles.profileImage} 
          resizeMode="cover"
        />
        <Text style={styles.profileName}>{person.name}</Text>
        {person.bio && (
          <Text style={styles.profileBio}>{person.bio}</Text>
        )}
      </View>

      <View style={styles.detailsContainer}>
        {/* Téléphone */}
        <TouchableOpacity 
          style={styles.detailRow} 
          onPress={handlePhonePress}
          disabled={!person.phone}
        >
          <Icon name="phone" size={24} color="#007AFF" style={styles.icon} />
          <Text style={styles.detailText}>
            {person.phone || 'Non renseigné'}
          </Text>
        </TouchableOpacity>

        {/* Adresse */}
        <TouchableOpacity 
          style={styles.detailRow} 
          onPress={handleAddressPress}
          disabled={!person.address}
        >
          <Icon name="place" size={24} color="#007AFF" style={styles.icon} />
          <Text style={styles.detailText}>
            {person.address || 'Non renseignée'}
          </Text>
        </TouchableOpacity>

        {/* Âge */}
        <View style={styles.detailRow}>
          <Icon name="cake" size={24} color="#007AFF" style={styles.icon} />
          <Text style={styles.detailText}>
            {person.age ? `${person.age} ans` : 'Non renseigné'}
          </Text>
        </View>

        {/* Pays */}
        <View style={styles.detailRow}>
          <Icon name="public" size={24} color="#007AFF" style={styles.icon} />
          <Text style={styles.detailText}>
            {person.country || 'Non renseigné'}
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}