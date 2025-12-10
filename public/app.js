const state = {
  shipments: [],
};

async function updateConnectionStatus() {
  const el = document.getElementById('connection-status');
  try {
    const res = await fetch('/api/scan/shipments');
    if (!res.ok) throw new Error('bad response');
    el.textContent = 'Server: online';
  } catch (err) {
    el.textContent = 'Server: offline';
    el.classList.add('error');
  }
}

function renderDispatchBoard(shipments) {
  const rows = document.getElementById('dispatch-rows');
  rows.innerHTML = '';
  shipments.slice(0, 20).forEach((shipment) => {
    const row = document.createElement('div');
    row.className = 'table__row';
    row.innerHTML = `
      <span>${shipment.id}</span>
      <span>${shipment.trackingNumber}</span>
      <span class="badge">${shipment.status}</span>
      <span>${shipment.serviceLevel}</span>
      <span>${shipment.destination}</span>
      <span>
        <button class="btn btn--small" data-id="${shipment.id}" data-status="Dispatched">Dispatch</button>
      </span>
    `;
    rows.appendChild(row);
  });
}

async function refreshShipments() {
  const res = await fetch('/api/scan/shipments');
  const data = await res.json();
  state.shipments = data.shipments || [];
  renderDispatchBoard(state.shipments);
}

async function submitScan(event) {
  event.preventDefault();
  const trackingNumber = document.getElementById('trackingNumber').value;
  const note = document.getElementById('scanNote').value;
  const resultEl = document.getElementById('scan-result');

  const res = await fetch('/api/scan', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ trackingNumber, note }),
  });
  const data = await res.json();
  state.shipments = data.shipments;
  renderDispatchBoard(state.shipments);
  resultEl.textContent = `Scan saved for ${trackingNumber}`;
  document.getElementById('bookingTracking').value = trackingNumber;
  event.target.reset();
}

async function submitBooking(event) {
  event.preventDefault();
  const payload = {
    serviceLevel: document.getElementById('serviceLevel').value,
    weight: Number(document.getElementById('weight').value || 0),
    destination: document.getElementById('destination').value,
    orderId: document.getElementById('orderId').value,
    trackingNumber: document.getElementById('bookingTracking').value,
  };
  const resultEl = document.getElementById('booking-result');
  resultEl.textContent = 'Booking with Parcel Perfect...';

  const quote = await fetch('/api/parcelperfect/quote', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  }).then((r) => r.json());

  const booking = await fetch('/api/parcelperfect/book', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...payload, quote }),
  }).then((r) => r.json());

  if (payload.orderId) {
    await fetch('/api/shopify/fulfillments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orderId: payload.orderId, trackingNumber: payload.trackingNumber }),
    });
  }

  resultEl.textContent = `Booked via Parcel Perfect${payload.orderId ? ' and fulfilled in Shopify' : ''}.`;
}

async function handleDispatchClick(event) {
  if (!event.target.matches('button[data-id]')) return;
  const id = event.target.dataset.id;
  await fetch(`/api/scan/shipments/${id}/status`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status: event.target.dataset.status }),
  });
  refreshShipments();
}

let addressSearchTimeout;
function handleAddressInput(event) {
  clearTimeout(addressSearchTimeout);
  const query = event.target.value;
  addressSearchTimeout = setTimeout(async () => {
    const res = await fetch(`/api/address?q=${encodeURIComponent(query)}`);
    const { matches } = await res.json();
    const container = document.getElementById('address-results');
    container.innerHTML = '';
    matches.forEach((match) => {
      const pill = document.createElement('button');
      pill.className = 'pill';
      pill.textContent = match;
      pill.type = 'button';
      pill.addEventListener('click', () => {
        document.getElementById('destination').value = match;
      });
      container.appendChild(pill);
    });
  }, 250);
}

function wireEvents() {
  document.getElementById('scan-form').addEventListener('submit', submitScan);
  document.getElementById('booking-form').addEventListener('submit', submitBooking);
  document.getElementById('dispatch-rows').addEventListener('click', handleDispatchClick);
  document.getElementById('refresh-board').addEventListener('click', refreshShipments);
  document.getElementById('address-query').addEventListener('input', handleAddressInput);
}

async function init() {
  updateConnectionStatus();
  await refreshShipments();
  wireEvents();
}

document.addEventListener('DOMContentLoaded', init);
