// ../styles/HomeStyle.js
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    alignItems: "center",
    padding: 20,
  },
  headerIcon: {
    width: 80,
    height: 80,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 10,
    color: "#2243e8ff",
  },
  headerSubtitle: {
    fontSize: 16,
    color: "#555",
  },
  separator: {
    marginVertical: 10,
    width: 60,
    height: 3,
    backgroundColor: "#0077b6",
    borderRadius: 2,
  },
  headerTagline: {
    textAlign: "center",
    fontSize: 18,
    color: "#333",
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginVertical: 15,
    textAlign: "center",
    color: "#222",
  },
  servicesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    paddingHorizontal: 10,
  },
  serviceCard: {
    alignItems: "center",
    margin: 12,
    padding: 10,
    borderRadius: 15,
    backgroundColor: "#f9f9f9",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  serviceImage: {
    width: 120,
    height: 120,
    borderRadius: 20,   // coins arrondis
    resizeMode: "cover",
  },
  serviceText: {
    marginTop: 3,
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    textAlign: "center",
  },
  sectionTitle: {
  fontSize: 22,
  fontWeight: "bold",
  color: "#fff",            
  textAlign: "center",
  marginVertical: 15,
  paddingVertical: 8,
  paddingHorizontal: 20,
  backgroundColor: "#4965f4ff", 
  borderRadius: 10,         
  alignSelf: "center",      
  overflow: "hidden",       
  shadowColor: "#000",     
  shadowOpacity: 0.2,
  shadowRadius: 4,
  elevation: 4,
},

});

export default styles;
