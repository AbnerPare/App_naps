const express = require('express');
const cors = require('cors');

// Import des routes
const profileRoutes = require('./routes/profiles');
const authRoutes = require('./routes/auth');

const app = express();

// 🔹 Middlewares
app.use(cors());
app.use(express.json()); // plus moderne que body-parser

// 🔹 Routes
app.use('/api/profiles', profileRoutes);
app.use('/api/auth', authRoutes);

// 🔹 Gestion des erreurs 404
app.use((req, res, next) => {
  res.status(404).json({ error: "Route introuvable" });
});

// 🔹 Gestion des erreurs serveur
app.use((err, req, res, next) => {
  console.error("[ERROR STACK] ", err.stack);
  res.status(500).json({ error: "Erreur serveur" });
});

// 🔹 Lancement du serveur
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ API running on http://localhost:${PORT}`);
});
