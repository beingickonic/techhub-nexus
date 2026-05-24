import api from './api';

/**
 * Order service — currently uses mock data.
 * When PHP backend is ready, uncomment the api calls.
 */

// Mock orders data
const mockOrders = [
  {
    id: 'NTH-A1B2C3-X4Y5',
    date: '2024-12-15',
    status: 'Delivered',
    items: [
      { id: 1, name: 'iPhone 15 Pro Max', price: 1199.99, quantity: 1, image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=100&h=100&fit=crop' },
    ],
    total: 1295.99,
    shippingAddress: '123 Main St, New York, NY 10001',
  },
  {
    id: 'NTH-D6E7F8-Z9W0',
    date: '2025-01-20',
    status: 'Shipped',
    items: [
      { id: 6, name: 'Sony WH-1000XM5', price: 349.99, quantity: 1, image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=100&h=100&fit=crop' },
      { id: 12, name: 'Logitech MX Master 3S', price: 99.99, quantity: 2, image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=100&h=100&fit=crop' },
    ],
    total: 593.96,
    shippingAddress: '123 Main St, New York, NY 10001',
  },
  {
    id: 'NTH-G1H2I3-J4K5',
    date: '2025-02-10',
    status: 'Processing',
    items: [
      { id: 3, name: 'MacBook Pro 16" M3 Max', price: 3499.99, quantity: 1, image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=100&h=100&fit=crop' },
    ],
    total: 3779.99,
    shippingAddress: '123 Main St, New York, NY 10001',
  },
  {
    id: 'NTH-L6M7N8-O9P0',
    date: '2025-03-05',
    status: 'Pending',
    items: [
      { id: 10, name: 'AirPods Pro 2nd Gen', price: 249.99, quantity: 2, image: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=100&h=100&fit=crop' },
    ],
    total: 539.98,
    shippingAddress: '123 Main St, New York, NY 10001',
  },
];

const orderService = {
  getAll: async () => {
    // Future: return api.get('/orders');
    return { data: mockOrders };
  },

  getById: async (id) => {
    // Future: return api.get(`/orders/${id}`);
    const order = mockOrders.find((o) => o.id === id);
    return { data: order || null };
  },

  create: async (orderData) => {
    // Future: return api.post('/orders', orderData);
    return {
      data: {
        id: 'NTH-' + Date.now().toString(36).toUpperCase(),
        ...orderData,
        status: 'Pending',
        date: new Date().toISOString().split('T')[0],
      },
    };
  },

  updateStatus: async (id, status) => {
    // Future: return api.patch(`/orders/${id}/status`, { status });
    return { data: { id, status } };
  },

  cancel: async (id) => {
    // Future: return api.patch(`/orders/${id}/cancel`);
    return { data: { id, status: 'Cancelled' } };
  },

  // Admin
  getAllAdmin: async () => {
    // Future: return api.get('/admin/orders');
    return { data: mockOrders };
  },
};

export default orderService;
