import React, { useContext } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthContext, AuthProvider } from '../context/AuthContext';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';

// Screens
import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';
import AddProfileScreen from '../screens/AddProfileScreen';
import ProfileDetailScreen from '../screens/ProfileDetailScreen';
import SettingsScreen from '../screens/SettingsScreen';
import LoginScreen from '../screens/Auth/LoginScreen';
import RegisterScreen from '../screens/Auth/RegisterScreen';

// Services
import UrgencesScreen from '../screens/Urgences/UrgencesScreen';
import CardiologieScreen from '../screens/Cardiologie/CardiologieScreen';
import ChirurgieScreen from '../screens/Chirurgie/ChirurgieScreen';
import GynecoScreen from '../screens/Gyneco/GynecoScreen';
import LaboratoireScreen from '../screens/Laboratoire/LaboratoireScreen';
import PediatrieScreen from '../screens/Pediatrie/PediatrieScreen';
import RadiologieScreen from '../screens/Radiologie/RadiologieScreen';
import MedecineGeneraleScreen from '../screens/MedecineGenerale/MedecineGeneraleScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const headerOptions = {
  headerStyle: { backgroundColor: '#007BFF' },
  headerTintColor: '#fff',
  headerTitleStyle: { fontWeight: 'bold' },
};

// Stack Home + Services
function HomeStack() {
  return (
    <Stack.Navigator screenOptions={headerOptions}>
      <Stack.Screen name="HomeMain" component={HomeScreen} options={{ title: 'Accueil' }} />
      <Stack.Screen name="UrgencesScreen" component={UrgencesScreen} options={{ title: 'Urgences' }} />
      <Stack.Screen name="CardiologieScreen" component={CardiologieScreen} options={{ title: 'Cardiologie' }} />
      <Stack.Screen name="ChirurgieScreen" component={ChirurgieScreen} options={{ title: 'Chirurgie' }} />
      <Stack.Screen name="GynecoScreen" component={GynecoScreen} options={{ title: 'Gyneco' }} />
      <Stack.Screen name="LaboratoireScreen" component={LaboratoireScreen} options={{ title: 'Laboratoire' }} />
      <Stack.Screen name="PediatrieScreen" component={PediatrieScreen} options={{ title: 'Pediatrie' }} />
      <Stack.Screen name="RadiologieScreen" component={RadiologieScreen} options={{ title: 'Radiologie' }} />
      <Stack.Screen name="MedecineGeneraleScreen" component={MedecineGeneraleScreen} options={{ title: 'Médecine Générale' }} />
    </Stack.Navigator>
  );
}

// Stack Profiles
function ProfileStack() {
  return (
    <Stack.Navigator screenOptions={headerOptions}>
      <Stack.Screen name="ProfileMain" component={ProfileScreen} options={{ title: 'Profils' }} />
      <Stack.Screen name="AddProfile" component={AddProfileScreen} options={{ title: 'Ajouter Profil' }} />
      <Stack.Screen name="ProfileDetail" component={ProfileDetailScreen} options={{ title: 'Détails du profil' }} />
    </Stack.Navigator>
  );
}

// Stack Settings
function SettingsStack() {
  return (
    <Stack.Navigator screenOptions={headerOptions}>
      <Stack.Screen name="SettingsMain" component={SettingsScreen} options={{ title: 'Paramètres' }} />
    </Stack.Navigator>
  );
}

// Stack Auth
function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
    </Stack.Navigator>
  );
}

// Navigator principal selon auth
function AppRoutes() {
  const { userToken } = useContext(AuthContext);

  return userToken ? (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarActiveTintColor: 'tomato',
        tabBarInactiveTintColor: 'gray',
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === 'Home') iconName = 'home';
          else if (route.name === 'Profile') iconName = 'user';
          else if (route.name === 'Settings') iconName = 'cog';

          return <FontAwesome5 name={iconName} size={size} color={color} />;
        },
        headerShown: false,
      })}
    >
      <Tab.Screen name="Home" component={HomeStack} />
      <Tab.Screen name="Profile" component={ProfileStack} />
      <Tab.Screen name="Settings" component={SettingsStack} />
    </Tab.Navigator>
  ) : (
    <AuthStack />
  );
}

export default function AppNavigator() {
  return (
    <AuthProvider>
      <NavigationContainer>
        <AppRoutes />
      </NavigationContainer>
    </AuthProvider>
  );
}
