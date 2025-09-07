const express = require('express');
const Data = require('../models/Data');
const auth = require('../middleware/auth');

const router = express.Router();

// Get all data
router.get('/', auth, async (req, res) => {
  try {
    const data = await Data.find({ userId: req.user });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Post new data
router.post('/', auth, async (req, res) => {
  const { energyUsage, timestamp } = req.body;
  try {
    const newData = new Data({
      userId: req.user,
      energyUsage,
      timestamp
    });
    await newData.save();
    res.json(newData);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;