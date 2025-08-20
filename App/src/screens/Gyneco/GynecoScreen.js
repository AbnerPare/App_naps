import React from 'react';
import ServicePage from '../../components/ServicePage';

export default function GynecoScreen({ navigation }) {
  return (
    <ServicePage
      title="Gynécologie-Obstétrique"
      description=" Notre service de gynécologie accompagne chaque femme avec expertise et bienveillance, offrant des soins personnalisés et un suivi complet 7j/7 pour votre santé et votre confort."
      imageUrl={require('../../../assets/images/geneco.jpg')} // image locale
      onViewQueue={() =>
        navigation.navigate('Profile', { screen: 'ProfileMain' })
      }
      onBookAppointment={() =>
        navigation.navigate('Profile', { screen: 'AddProfile' })
      }
    />
  );
}
