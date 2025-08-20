import React from "react";
import { View, Text, Image, TouchableOpacity, ScrollView } from "react-native";
import styles from "../styles/HomeStyle";

export default function HomeScreen({ navigation }) {
  const services = [
    {
      name: "Urgences",
      image: require("../../assets/images/urge.jpg"),
      screen: "UrgencesScreen",
    },
    {
      name: "Médecine Générale",
      image: require("../../assets/images/mede.jpg"),
      screen: "MedecineGeneraleScreen",
    },
    {
      name: "Cardiologie",
      image: require("../../assets/images/cardio.jpg"),
      screen: "CardiologieScreen",
    },
    {
      name: "Pédiatrie",
      image: require("../../assets/images/pedia.jpg"),
      screen: "PediatrieScreen",
    },
    {
      name: "Radiologie",
      image: require("../../assets/images/radio.jpg"),
      screen: "RadiologieScreen",
    },
    {
      name: "Laboratoire",
      image: require("../../assets/images/labo.jpg"),
      screen: "LaboratoireScreen",
    },
    {
      name: "Chirurgie",
      image: require("../../assets/images/chu.jpg"),
      screen: "ChirurgieScreen",
    },
    {
      name: "Gynécologie",
      image: require("../../assets/images/geneco.jpg"),
      screen: "GynecoScreen",
    },
  ];

  return (
    <ScrollView style={styles.container}>
      {/* ---------- HEADER ---------- */}
      <View style={styles.header}>
        <Image
          source={{ uri: "https://img.icons8.com/color/96/hospital-room.png" }}
          style={styles.headerIcon}
        />
        <Text style={styles.headerTitle}>Votre santé, notre priorité</Text>
        <View style={styles.separator} />
        <Text style={styles.headerTagline}>
          Plus d'attente interminable, plus de stress.{"\n"}
          Prenez le contrôle de votre parcours médical.
        </Text>
      </View>


      {/* ---------- SERVICES ---------- */}
      <Text style={styles.sectionTitle}>Nos Services</Text>
      <View style={styles.servicesGrid}>
        {services.map((service, index) => (
          <TouchableOpacity
            key={index}
            style={styles.serviceCard}
            activeOpacity={0.8}
            onPress={() => navigation.navigate(service.screen)}
          >
            <Image source={service.image} style={styles.serviceImage} />
            <Text style={styles.serviceText}>{service.name}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}
