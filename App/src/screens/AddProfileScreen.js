import React from 'react';
import { View } from 'react-native';
import AddProfileForm from '../components/AddProfileForm';
import axios from 'axios';

const API_URL = 'http://10.0.2.2:3000/api/profiles';

export default function AddProfileScreen() {
  const addPerson = (person) => {
    axios.post(API_URL, person)
      .then(res => {
        alert('Profil ajouté !');
      })
      .catch(err => {
        console.log(err);
        alert('Erreur lors de l’ajout du profil');
      });
  };

  return (
    <View style={{ flex: 1, padding: 10 }}>
      <AddProfileForm onSubmit={addPerson} />
    </View>
  );
}
