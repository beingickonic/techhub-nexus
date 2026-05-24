import api from './api';
import productsData from '@/data/products.json';

/**
 * Product service — currently uses mock data.
 * When PHP backend is ready, uncomment the api calls.
 */
const productService = {
  getAll: async (params = {}) => {
    // Future: return api.get('/products', { params });
    return { data: productsData };
  },

  getById: async (id) => {
    // Future: return api.get(`/products/${id}`);
    const product = productsData.find((p) => p.id === parseInt(id));
    return { data: product || null };
  },

  search: async (query) => {
    // Future: return api.get('/products/search', { params: { q: query } });
    const results = productsData.filter(
      (p) =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.brand.toLowerCase().includes(query.toLowerCase())
    );
    return { data: results };
  },

  getByCategory: async (category) => {
    // Future: return api.get(`/products/category/${category}`);
    const results = productsData.filter((p) => p.category === category);
    return { data: results };
  },

  getFeatured: async () => {
    // Future: return api.get('/products/featured');
    const results = productsData.filter((p) => p.featured);
    return { data: results };
  },

  // Admin operations
  create: async (productData) => {
    // Future: return api.post('/products', productData);
    return { data: { id: Date.now(), ...productData } };
  },

  update: async (id, productData) => {
    // Future: return api.put(`/products/${id}`, productData);
    return { data: { id, ...productData } };
  },

  delete: async (id) => {
    // Future: return api.delete(`/products/${id}`);
    return { data: { success: true } };
  },
};

export default productService;
