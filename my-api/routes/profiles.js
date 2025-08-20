const express = require('express');
const router = express.Router();
const db = require('../db');

// Récupérer tous les profils
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM profiles');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Ajouter un profil
router.post('/', async (req, res) => {
  const { name, bio, image, phone, address, age, country } = req.body;
  try {
    const [result] = await db.query(
      'INSERT INTO profiles (name, bio, image, phone, address, age, country) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [name, bio, image, phone, address, age, country]
    );
    res.json({ id: result.insertId, name, bio, image, phone, address, age, country });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
