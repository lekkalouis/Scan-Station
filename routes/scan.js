const express = require('express');
const { sampleShipments } = require('../data/seedData');

const router = express.Router();

const state = {
  shipments: [...sampleShipments],
  scans: [],
};

router.get('/shipments', (_req, res) => {
  res.json({ shipments: state.shipments });
});

router.post('/', (req, res) => {
  const { trackingNumber, note } = req.body;
  const scan = {
    trackingNumber,
    note: note || '',
    scannedAt: new Date().toISOString(),
  };
  state.scans.unshift(scan);

  let shipment = state.shipments.find((s) => s.trackingNumber === trackingNumber);
  if (!shipment) {
    shipment = {
      id: `SHP-${Math.floor(Math.random() * 9000) + 1000}`,
      trackingNumber,
      status: 'Scanned',
      serviceLevel: 'Unassigned',
      destination: 'Unknown',
      weightKg: 0,
      createdAt: new Date().toISOString(),
    };
    state.shipments.unshift(shipment);
  } else {
    shipment.status = 'Scanned';
  }

  res.json({ scan, shipments: state.shipments.slice(0, 20) });
});

router.post('/shipments/:id/status', (req, res) => {
  const { status } = req.body;
  const shipment = state.shipments.find((s) => s.id === req.params.id);
  if (!shipment) {
    return res.status(404).json({ message: 'Shipment not found' });
  }
  shipment.status = status || shipment.status;
  res.json({ shipment });
});

module.exports = router;
