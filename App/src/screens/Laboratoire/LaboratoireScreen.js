import React from 'react';
import ServicePage from '../../components/ServicePage';

export default function LaboratoireScreen({ navigation }) {
  return (
    <ServicePage
      title="Laboratoire d'Analyses Médicales"
      description=" Notre laboratoire réalise vos analyses médicales avec précision et rapidité, grâce à des technologies avancées et un suivi fiable 7j/7 pour garantir des résultats sûrs et rapides. "
      imageUrl={require('../../../assets/images/labo.jpg')} // image locale
      onViewQueue={() =>
        navigation.navigate('Profile', { screen: 'ProfileMain' })
      }
      onBookAppointment={() =>
        navigation.navigate('Profile', { screen: 'AddProfile' })
      }
    />
  );
}
