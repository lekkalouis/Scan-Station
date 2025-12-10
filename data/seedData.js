const sampleShipments = [
  {
    id: 'SHP-1001',
    trackingNumber: 'TRK123456789',
    status: 'Awaiting Dispatch',
    serviceLevel: 'Overnight',
    destination: '123 Main Street, Johannesburg',
    weightKg: 2.4,
    createdAt: '2023-12-01T08:45:00Z',
  },
  {
    id: 'SHP-1002',
    trackingNumber: 'TRK987654321',
    status: 'Booked',
    serviceLevel: 'Economy',
    destination: '45 Loop Street, Cape Town',
    weightKg: 5.1,
    createdAt: '2023-12-02T10:15:00Z',
  },
  {
    id: 'SHP-1003',
    trackingNumber: 'TRK456789123',
    status: 'Out for Delivery',
    serviceLevel: 'Same Day',
    destination: '89 Umhlanga Rocks Dr, Durban',
    weightKg: 1.2,
    createdAt: '2023-12-03T12:30:00Z',
  },
];

const sampleAddresses = [
  '123 Main Street, Johannesburg',
  '45 Loop Street, Cape Town',
  '89 Umhlanga Rocks Dr, Durban',
  '12 Nelson Mandela Blvd, Port Elizabeth',
  '25 Longmarket St, Pretoria',
  '77 Bree St, Johannesburg',
];

module.exports = { sampleShipments, sampleAddresses };
