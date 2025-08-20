import React from 'react';
import ServicePage from '../../components/ServicePage';

export default function UrgencesScreen({ navigation }) {
  return (
    <ServicePage
      title="Urgences"
      description="Notre service d'urgences prend en charge toutes les situations médicales critiques 24h/24 et 7j/7."
      imageUrl={require('../../../assets/images/urge.jpg')} // chemin local vers l'image
      onViewQueue={() =>
        navigation.navigate('Profile', { screen: 'ProfileMain' })
      }
      onBookAppointment={() =>
        navigation.navigate('Profile', { screen: 'AddProfile' })
      }
    />
  );
}
