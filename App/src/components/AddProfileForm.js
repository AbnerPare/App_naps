import React, { useState } from 'react';
import {
  View,
  TextInput,
  Button,
  Alert,
  StyleSheet
} from 'react-native';

export default function AddProfileForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    name: '',
    bio: '',
    image: '',
    phone: '',
    address: '',
    age: '',
    country: ''
  });

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    if (!formData.name.trim()) {
      return Alert.alert('Erreur', 'Le nom est obligatoire !');
    }

    onSubmit({
      ...formData,
      age: parseInt(formData.age) || 0
    });

    // Réinitialiser le formulaire
    setFormData({
      name: '',
      bio: '',
      image: '',
      phone: '',
      address: '',
      age: '',
      country: ''
    });
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Nom*"
        value={formData.name}
        onChangeText={(text) => handleChange('name', text)}
      />
      
      <TextInput
        style={styles.input}
        placeholder="Bio"
        value={formData.bio}
        onChangeText={(text) => handleChange('bio', text)}
        multiline
      />
      
      <TextInput
        style={styles.input}
        placeholder="URL de l'image"
        value={formData.image}
        onChangeText={(text) => handleChange('image', text)}
      />
      
      <TextInput
        style={styles.input}
        placeholder="Téléphone"
        value={formData.phone}
        onChangeText={(text) => handleChange('phone', text)}
        keyboardType="phone-pad"
      />
      
      <TextInput
        style={styles.input}
        placeholder="Adresse"
        value={formData.address}
        onChangeText={(text) => handleChange('address', text)}
      />
      
      <TextInput
        style={styles.input}
        placeholder="Âge"
        value={formData.age}
        onChangeText={(text) => handleChange('age', text)}
        keyboardType="numeric"
      />
      
      <TextInput
        style={styles.input}
        placeholder="Pays"
        value={formData.country}
        onChangeText={(text) => handleChange('country', text)}
      />
      
      <Button
        title="Ajouter Profil"
        onPress={handleSubmit}
        color="#007AFF"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#fff'
  },
  input: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 4,
    marginBottom: 12,
    paddingHorizontal: 8,
    backgroundColor: '#f9f9f9'
  }
});