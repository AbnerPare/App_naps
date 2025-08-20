// AuthContext.js
import React, { createContext, useState, useEffect } from "react";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [userToken, setUserToken] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loadingToken, setLoadingToken] = useState(true);

  useEffect(() => {
    const loadToken = async () => {
      await AsyncStorage.removeItem("userToken"); // reset pour test
      setUserToken(null);
      setLoadingToken(false);
    };
    loadToken();
  }, []);

  // Connexion
  const login = async (email, password) => {
    try {
      setLoading(true);
      const response = await axios.post("http://10.0.2.2:3000/api/auth/login", {
        email,
        password, // <-- doit correspondre à req.body.password côté serveur
      });

      if (response.data.token) {
        setUserToken(response.data.token);
        await AsyncStorage.setItem("userToken", response.data.token);
      }
    } catch (error) {
      const message = error.response?.data?.error || error.message;
      console.log("Erreur connexion:", message);
      alert(`Erreur connexion: ${message}`);
    } finally {
      setLoading(false);
    }
  };

  // Inscription
  const register = async (email, password) => {
    try {
      setLoading(true);
      const response = await axios.post("http://10.0.2.2:3000/api/auth/register", {
        email,
        password, // <-- JSON envoyé correspond à ce que ton serveur attend
      });

      alert(response.data.message || "Inscription réussie, connectez-vous !");
    } catch (error) {
      const message = error.response?.data?.error || error.message;
      console.log("Erreur inscription:", message);
      alert(`Erreur lors de l'inscription: ${message}`);
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setUserToken(null);
    await AsyncStorage.removeItem("userToken");
  };

  return (
    <AuthContext.Provider
      value={{
        login,
        register,
        logout,
        userToken,
        loading,
        loadingToken,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
