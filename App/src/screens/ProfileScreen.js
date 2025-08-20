import React, { useState, useEffect } from 'react';
import {
  View,
  FlatList,
  Text,
  TouchableOpacity,
  ActivityIndicator
} from 'react-native';
import axios from 'axios';

import ProfileCard from '../components/ProfileCard';
import styles from '../styles/ProfileStyle';

const API_URL = 'http://10.0.2.2:3000/api/profiles';

export default function ProfileScreen({ navigation }) {
  const [people, setPeople] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Charger les profils depuis l'API
  useEffect(() => {
    const fetchProfiles = async () => {
      try {
        const response = await axios.get(API_URL);
        setPeople(response.data);
      } catch (err) {
        console.error('Erreur GET:', err);
        setError(err.response?.data || err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProfiles();
  }, []);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>
          Erreur lors du chargement des profils
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* En-tête stylé de la file d'attente */}
      <View style={styles.headerContainer}>
        <View style={styles.queueHeader}>
          <Text style={styles.queueTitle}>🩺 File d'attente des patients</Text>
        </View>
      </View>



      {/* Liste des profils */}
      <FlatList
        data={people}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <ProfileCard
            person={item}
            onPress={() => navigation.navigate('ProfileDetail', { person: item })}
          />
        )}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Aucun profil disponible</Text>
          </View>
        }
      />
    </View>
  );
}