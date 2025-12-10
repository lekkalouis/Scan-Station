const express = require('express');
const { proxyRequest } = require('../services/proxyClient');

const router = express.Router();

router.get('/orders', async (req, res, next) => {
  try {
    const result = await proxyRequest({
      baseUrl: process.env.SHOPIFY_SHOP_DOMAIN
        ? `https://${process.env.SHOPIFY_SHOP_DOMAIN}/admin/api/2023-10`
        : null,
      apiKey: process.env.SHOPIFY_ACCESS_TOKEN,
      path: '/orders.json',
      params: { status: 'any', limit: 5 },
    });
    res.json(result);
  } catch (error) {
    next(error);
  }
});

router.post('/fulfillments', async (req, res, next) => {
  try {
    const { orderId, trackingNumber } = req.body;
    const result = await proxyRequest({
      baseUrl: process.env.SHOPIFY_SHOP_DOMAIN
        ? `https://${process.env.SHOPIFY_SHOP_DOMAIN}/admin/api/2023-10/orders/${orderId}`
        : null,
      apiKey: process.env.SHOPIFY_ACCESS_TOKEN,
      path: '/fulfillments.json',
      method: 'post',
      data: {
        fulfillment: {
          tracking_number: trackingNumber,
          location_id: 1,
        },
      },
    });
    res.json(result);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
