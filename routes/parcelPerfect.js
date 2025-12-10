const express = require('express');
const { proxyRequest } = require('../services/proxyClient');

const router = express.Router();

router.post('/quote', async (req, res, next) => {
  try {
    const result = await proxyRequest({
      baseUrl: process.env.PP_BASE_URL,
      apiKey: process.env.PP_API_KEY,
      path: '/quote',
      method: 'post',
      data: req.body,
    });
    res.json(result);
  } catch (error) {
    next(error);
  }
});

router.post('/book', async (req, res, next) => {
  try {
    const result = await proxyRequest({
      baseUrl: process.env.PP_BASE_URL,
      apiKey: process.env.PP_API_KEY,
      path: '/book',
      method: 'post',
      data: req.body,
    });
    res.json(result);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
