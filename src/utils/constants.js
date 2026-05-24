/**
 * Application-wide constants
 */

export const APP_NAME = 'Nexus TechHub';
export const APP_TAGLINE = 'Your Premium Tech Destination';
export const APP_DESCRIPTION = 'Discover the latest in technology. From smartphones to smart homes, find everything you need at Nexus TechHub.';

export const CURRENCY = 'USD';
export const CURRENCY_SYMBOL = '$';

// Shipping
export const FREE_SHIPPING_THRESHOLD = 99.99;
export const STANDARD_SHIPPING_COST = 9.99;
export const EXPRESS_SHIPPING_COST = 19.99;
export const TAX_RATE = 0.08; // 8%

// Pagination
export const PRODUCTS_PER_PAGE = 12;

// Sort options for products
export const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'newest', label: 'Newest First' },
  { value: 'popular', label: 'Most Popular' },
  { value: 'name-asc', label: 'Name: A to Z' },
  { value: 'name-desc', label: 'Name: Z to A' },
];

// Order statuses
export const ORDER_STATUSES = {
  PENDING: { label: 'Pending', color: 'amber' },
  PROCESSING: { label: 'Processing', color: 'blue' },
  SHIPPED: { label: 'Shipped', color: 'indigo' },
  DELIVERED: { label: 'Delivered', color: 'emerald' },
  CANCELLED: { label: 'Cancelled', color: 'red' },
};

// User roles
export const USER_ROLES = {
  CUSTOMER: 'customer',
  ADMIN: 'admin',
};

// Social media links
export const SOCIAL_LINKS = {
  facebook: 'https://facebook.com/nexustechhub',
  twitter: 'https://twitter.com/nexustechhub',
  instagram: 'https://instagram.com/nexustechhub',
  youtube: 'https://youtube.com/nexustechhub',
  linkedin: 'https://linkedin.com/company/nexustechhub',
};

// API Base URL (for future backend connection)
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';
