import React from 'react';
import ServicePage from '../../components/ServicePage';

export default function ChirurgieScreen({ navigation }) {
  return (
    <ServicePage
      title="Chirurgie"
      description=" Notre service de chirurgie prend en charge toutes vos interventions avec expertise et technologies de pointe, assurant des soins sûrs et personnalisés 7j/7 pour votre santé et votre bien-être."
      imageUrl={require('../../../assets/images/chu.jpg')} // image locale
      onViewQueue={() =>
        navigation.navigate('Profile', { screen: 'ProfileMain' })
      }
      onBookAppointment={() =>
        navigation.navigate('Profile', { screen: 'AddProfile' })
      }
    />
  );
}
