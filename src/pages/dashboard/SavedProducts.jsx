import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useWishlist } from '@/hooks/useWishlist';
import ProductCard from '@/components/product/ProductCard';
import Button from '@/components/common/Button';

export default function SavedProducts() {
  const { items } = useWishlist();

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Heart className="w-6 h-6 text-rose-500 fill-rose-500" /> Saved Products
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            {items.length} {items.length === 1 ? 'item' : 'items'} saved to your wishlist
          </p>
        </div>
      </div>

      {items.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
          <div className="w-24 h-24 bg-rose-50 dark:bg-rose-900/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Heart className="w-12 h-12 text-rose-300 dark:text-rose-700" />
          </div>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
            No saved products yet
          </h3>
          <p className="text-slate-500 dark:text-slate-400 mb-8 max-w-md mx-auto">
            Browse our products and click the heart icon to save items you love. They'll appear here for easy access.
          </p>
          <Link to="/products">
            <Button variant="primary" size="lg">
              Browse Products
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
}
