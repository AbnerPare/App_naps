import React from 'react';
import ServicePage from '../../components/ServicePage';

export default function CardiologieScreen({ navigation }) {
  return (
    <ServicePage
      title="Cardiologie"
      description="Prenez soin de votre cœur avec notre service de cardiologie : expertise, technologies avancées et suivi personnalisé pour une santé cardiaque optimale."
      imageUrl={require('../../../assets/images/cardio.jpg')} // image locale
      onViewQueue={() =>
        navigation.navigate('Profile', { screen: 'ProfileMain' })
      }
      onBookAppointment={() =>
        navigation.navigate('Profile', { screen: 'AddProfile' })
      }
    />
  );
}
