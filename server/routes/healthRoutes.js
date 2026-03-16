const express = require('express');
const mongoose = require('mongoose');

const router = express.Router();

// Simple health check route
router.get('/', (req, res) => {
  res.json({
    status: 'ok',
    dbState: mongoose.connection.readyState,
    nodeEnv: process.env.NODE_ENV || 'development',
  });
});

module.exports = router;
