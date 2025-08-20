import React from 'react';
import ServicePage from '../../components/ServicePage';

export default function MedecineGeneraleScreen({ navigation }) {
  return (
    <ServicePage
      title="Medecine générale"
      description=" Notre service de médecine générale prend en charge toutes vos consultations avec expertise et attention personnalisée, disponible 7j/7 pour votre santé et votre bien-être au quotidien.  "
      imageUrl={require('../../../assets/images/mede.jpg')} // image locale
      onViewQueue={() =>
        navigation.navigate('Profile', { screen: 'ProfileMain' })
      }
      onBookAppointment={() =>
        navigation.navigate('Profile', { screen: 'AddProfile' })
      }
    />
  );
}
