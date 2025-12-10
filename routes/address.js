const express = require('express');
const { sampleAddresses } = require('../data/seedData');

const router = express.Router();

router.get('/', (req, res) => {
  const { q = '' } = req.query;
  const needle = q.toLowerCase();
  const matches = sampleAddresses.filter((a) => a.toLowerCase().includes(needle));
  res.json({ matches });
});

module.exports = router;
