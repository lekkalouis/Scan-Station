const express = require('express');
const { proxyRequest } = require('../services/proxyClient');

const router = express.Router();

router.get('/printers', async (req, res, next) => {
  try {
    const result = await proxyRequest({
      baseUrl: 'https://api.printnode.com',
      apiKey: process.env.PRINTNODE_API_KEY,
      path: '/printers',
    });
    res.json(result);
  } catch (error) {
    next(error);
  }
});

router.post('/print', async (req, res, next) => {
  try {
    const { printerId, base64 } = req.body;
    const result = await proxyRequest({
      baseUrl: 'https://api.printnode.com',
      apiKey: process.env.PRINTNODE_API_KEY,
      path: '/printjobs',
      method: 'post',
      data: {
        printerId,
        title: 'Scan Station Label',
        source: 'Scan Station SPA',
        contentType: 'pdf_base64',
        content: base64 || 'c2ltbXVsYXRlZC1jb250ZW50',
      },
    });
    res.json(result);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
