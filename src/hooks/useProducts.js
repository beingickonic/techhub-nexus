import { useState, useMemo, useCallback } from 'react';
import productsData from '@/data/products.json';

export function useProducts() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [sortBy, setSortBy] = useState('featured');
  const [isLoading, setIsLoading] = useState(false);

  // Derive all brands from product data
  const allBrands = useMemo(() => {
    const brands = [...new Set(productsData.map((p) => p.brand))];
    return brands.sort();
  }, []);

  // Derive price extent
  const priceExtent = useMemo(() => {
    const prices = productsData.map((p) => p.price);
    return [Math.floor(Math.min(...prices)), Math.ceil(Math.max(...prices))];
  }, []);

  const filteredProducts = useMemo(() => {
    let result = [...productsData];

    // Filter by category
    if (selectedCategory && selectedCategory !== 'All') {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Filter by brands
    if (selectedBrands.length > 0) {
      result = result.filter((p) => selectedBrands.includes(p.brand));
    }

    // Filter by price range
    if (priceRange[0] > 0 || priceRange[1] < 10000) {
      result = result.filter(
        (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
      );
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.brand.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          (p.tags && p.tags.some((t) => t.toLowerCase().includes(query)))
      );
    }

    // Sort
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        result.sort((a, b) => new Date(b.dateAdded || 0) - new Date(a.dateAdded || 0));
        break;
      case 'popular':
        result.sort((a, b) => b.reviews - a.reviews);
        break;
      case 'name-asc':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-desc':
        result.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'featured':
      default:
        result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        break;
    }

    return result;
  }, [searchQuery, selectedCategory, selectedBrands, priceRange, sortBy]);

  const featuredProducts = useMemo(() => {
    return productsData.filter((p) => p.featured);
  }, []);

  const getProductById = useCallback((id) => {
    return productsData.find((p) => p.id === parseInt(id));
  }, []);

  const getRelatedProducts = useCallback((productId, limit = 4) => {
    const product = productsData.find((p) => p.id === parseInt(productId));
    if (!product) return [];
    return productsData
      .filter((p) => p.category === product.category && p.id !== product.id)
      .slice(0, limit);
  }, []);

  const toggleBrand = useCallback((brand) => {
    setSelectedBrands((prev) =>
      prev.includes(brand)
        ? prev.filter((b) => b !== brand)
        : [...prev, brand]
    );
  }, []);

  const clearAllFilters = useCallback(() => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedBrands([]);
    setPriceRange([0, 10000]);
    setSortBy('featured');
  }, []);

  const hasActiveFilters = useMemo(() => {
    return (
      searchQuery.trim() !== '' ||
      selectedCategory !== 'All' ||
      selectedBrands.length > 0 ||
      priceRange[0] > 0 ||
      priceRange[1] < 10000
    );
  }, [searchQuery, selectedCategory, selectedBrands, priceRange]);

  return {
    products: filteredProducts,
    allProducts: productsData,
    featuredProducts,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    selectedBrands,
    setSelectedBrands,
    toggleBrand,
    priceRange,
    setPriceRange,
    allBrands,
    priceExtent,
    sortBy,
    setSortBy,
    isLoading,
    setIsLoading,
    getProductById,
    getRelatedProducts,
    clearAllFilters,
    hasActiveFilters,
    totalCount: productsData.length,
    filteredCount: filteredProducts.length,
  };
}
