import React from 'react';
import ServicePage from '../../components/ServicePage';

export default function PediatrieScreen({ navigation }) {
  return (
    <ServicePage
      title="Pediatrie"
      description=" Notre service de pédiatrie accompagne vos enfants avec soin et bienveillance, offrant des consultations personnalisées et un suivi complet 7j/7 pour leur santé et leur épanouissement. "
      imageUrl={require('../../../assets/images/pedia.jpg')} // image locale
      onViewQueue={() =>
        navigation.navigate('Profile', { screen: 'ProfileMain' })
      }
      onBookAppointment={() =>
        navigation.navigate('Profile', { screen: 'AddProfile' })
      }
    />
  );
}
