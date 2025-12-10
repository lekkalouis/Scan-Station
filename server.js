const express = require('express');
const path = require('path');
const morgan = require('morgan');
const cors = require('cors');
require('dotenv').config();

const parcelPerfectRouter = require('./routes/parcelPerfect');
const shopifyRouter = require('./routes/shopify');
const printNodeRouter = require('./routes/printNode');
const scanRouter = require('./routes/scan');
const addressRouter = require('./routes/address');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(morgan(process.env.LOG_LEVEL || 'dev'));

app.use(express.static(path.join(__dirname, 'public')));

app.use('/api/parcelperfect', parcelPerfectRouter);
app.use('/api/shopify', shopifyRouter);
app.use('/api/printnode', printNodeRouter);
app.use('/api/scan', scanRouter);
app.use('/api/address', addressRouter);

app.use((err, _req, res, _next) => {
  // eslint-disable-next-line no-console
  console.error('Error handler:', err.message);
  res.status(500).json({ message: 'Unexpected error', detail: err.message });
});

app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`Scan Station server listening on http://localhost:${port}`);
});
