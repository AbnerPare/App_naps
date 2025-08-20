const express = require('express');
const router = express.Router();
const pool = require('../db'); // connexion MySQL
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Secret pour JWT (à sécuriser plus tard)
const JWT_SECRET = "secret123";

// ------------------ REGISTER ------------------
router.post('/register', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Email et mot de passe requis" });
  }

  try {
    // Vérifier si l'email existe déjà
    const [users] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
    if (users.length > 0) {
      return res.status(409).json({ error: "Email déjà utilisé" });
    }

    // Hachage du mot de passe
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insertion dans la base
    const [result] = await pool.query(
      'INSERT INTO users (email, password) VALUES (?, ?)',
      [email, hashedPassword]
    );

    res.status(201).json({ message: "Utilisateur créé", userId: result.insertId });
  } catch (err) {
    console.error("[ERREUR REGISTER]", err);
    res.status(500).json({ error: "Erreur serveur lors de l'inscription" });
  }
});

// ------------------ LOGIN ------------------
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Email et mot de passe requis" });
  }

  try {
    const [users] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
    if (users.length === 0) {
      return res.status(400).json({ error: "Utilisateur non trouvé" });
    }

    const user = users[0];

    // Vérification du mot de passe
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(400).json({ error: "Mot de passe incorrect" });
    }

    // Génération du token JWT
    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '1h' });

    res.json({ token });
  } catch (err) {
    console.error("[ERREUR LOGIN]", err);
    res.status(500).json({ error: "Erreur serveur lors de la connexion" });
  }
});

module.exports = router;
