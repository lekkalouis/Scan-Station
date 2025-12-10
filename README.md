# Scan Station

Single-page application and Node/Express proxy that unifies parcel scanning, Parcel Perfect bookings, Shopify fulfillment, PrintNode printing, and address search.

## Features
- **Scan workflow**: capture tracking numbers, keep a running dispatch board, and update shipment statuses.
- **Booking and fulfillment**: call Parcel Perfect quote/book endpoints and optionally create Shopify fulfillments.
- **Dispatch board**: view and update the latest shipments tracked by the scan workflow.
- **Address search**: query a simple address directory to prefill bookings.
- **PrintNode proxy**: endpoints ready to list printers and post print jobs.

## Getting started
1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy the sample environment file and edit values as needed:
   ```bash
   cp .env.example .env
   ```
3. Run the server:
   ```bash
   npm start
   ```
4. Open the SPA at [http://localhost:3000](http://localhost:3000).

## Environment variables
| Name | Description |
| --- | --- |
| `PORT` | Port for the Express server (default `3000`). |
| `LOG_LEVEL` | Morgan log format (default `dev`). |
| `PP_BASE_URL` | Parcel Perfect API base URL. If omitted, responses are simulated. |
| `PP_API_KEY` | Parcel Perfect API key used for `Authorization: Bearer`. |
| `SHOPIFY_SHOP_DOMAIN` | Shopify shop domain (e.g., `yourshop.myshopify.com`). If omitted, responses are simulated. |
| `SHOPIFY_ACCESS_TOKEN` | Shopify private app/storefront access token. |
| `PRINTNODE_API_KEY` | PrintNode API key used by proxy routes. |

## Architecture
- **Frontend (public/)**: Vanilla JavaScript SPA (`public/index.html`, `public/app.js`, `public/styles.css`) that drives scanning, booking, dispatch management, and address search via REST calls.
- **Server (`server.js`)**: Express app that serves the SPA and exposes proxy endpoints under `/api/*`.
- **Routes (`routes/`)**:
  - `/api/scan` manages scan events and an in-memory dispatch board.
  - `/api/parcelperfect` proxies quote and booking calls.
  - `/api/shopify` proxies Shopify order retrieval and fulfillment posting.
  - `/api/printnode` proxies printer listing and print job creation.
  - `/api/address` searches a bundled address directory.
- **Services**: `services/proxyClient.js` centralizes outbound proxy logic and returns simulated payloads when base URLs are not configured.
- **Data**: `data/seedData.js` seeds the dispatch board and address search with example content.

## Notes
- Proxy routes will return simulated payloads when the required base URLs or credentials are missing, keeping the SPA functional for demos.
- State for scans and dispatch rows is stored in-memory for simplicity; connect to your data store for persistence in production.
