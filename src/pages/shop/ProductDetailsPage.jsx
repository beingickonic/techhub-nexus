import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ShoppingCart,
  Star,
  Check,
  Heart,
  Share2,
  ChevronLeft,
  ChevronRight,
  Truck,
  Shield,
  RefreshCw,
  AlertTriangle,
  Package,
  Copy,
} from 'lucide-react';
import { useProducts } from '@/hooks/useProducts';
import { useCart } from '@/hooks/useCart';
import { useWishlist } from '@/hooks/useWishlist';
import { formatPrice, calculateDiscount, getStarRating } from '@/utils/formatters';
import ProductCard from '@/components/product/ProductCard';
import Button from '@/components/common/Button';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const { getProductById, getRelatedProducts } = useProducts();
  const { addToCart, isInCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  const product = getProductById(id);
  const relatedProducts = getRelatedProducts(id);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [showShareTooltip, setShowShareTooltip] = useState(false);

  useEffect(() => {
    setSelectedImage(0);
    setQuantity(1);
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="w-24 h-24 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6">
          <Package className="w-10 h-10 text-slate-400" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
          Product Not Found
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mb-8">
          The product you're looking for doesn't exist or has been removed.
        </p>
        <Link to="/products">
          <Button variant="primary">Browse Products</Button>
        </Link>
      </div>
    );
  }

  const images = product.images || [product.image];
  const discount = product.originalPrice
    ? calculateDiscount(product.originalPrice, product.price)
    : 0;
  const stars = getStarRating(product.rating);
  const inCart = isInCart(product.id);
  const wishlisted = isWishlisted(product.id);
  const lowStock = product.stockCount > 0 && product.stockCount < 10;

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
  };

  const handleShare = async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      setShowShareTooltip(true);
      setTimeout(() => setShowShareTooltip(false), 2000);
    } catch {
      // Fallback
      setShowShareTooltip(true);
      setTimeout(() => setShowShareTooltip(false), 2000);
    }
  };

  const nextImage = () => setSelectedImage((prev) => (prev + 1) % images.length);
  const prevImage = () => setSelectedImage((prev) => (prev - 1 + images.length) % images.length);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mb-8">
        <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
        <span>/</span>
        <Link to="/products" className="hover:text-blue-600 transition-colors">Products</Link>
        <span>/</span>
        <Link to={`/products?category=${product.category}`} className="hover:text-blue-600 transition-colors">{product.category}</Link>
        <span>/</span>
        <span className="text-slate-900 dark:text-white font-medium truncate max-w-xs">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Image Gallery */}
        <div>
          {/* Main Image */}
          <div className="relative bg-slate-100 dark:bg-slate-800 rounded-3xl overflow-hidden aspect-square mb-4 group">
            <img
              src={images[selectedImage]}
              alt={`${product.name} - Image ${selectedImage + 1}`}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />

            {/* Nav Arrows */}
            {images.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 dark:bg-slate-800/80 backdrop-blur rounded-full flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700 transition-all opacity-0 group-hover:opacity-100 shadow-lg"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 dark:bg-slate-800/80 backdrop-blur rounded-full flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700 transition-all opacity-0 group-hover:opacity-100 shadow-lg"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}

            {/* Discount Badge */}
            {discount > 0 && (
              <span className="absolute top-4 left-4 bg-red-500 text-white text-sm font-bold px-3 py-1.5 rounded-full">
                -{discount}% OFF
              </span>
            )}

            {/* Image Counter */}
            {images.length > 1 && (
              <div className="absolute bottom-4 right-4 bg-black/50 text-white text-xs px-3 py-1.5 rounded-full backdrop-blur">
                {selectedImage + 1} / {images.length}
              </div>
            )}
          </div>

          {/* Thumbnail Strip */}
          {images.length > 1 && (
            <div className="flex gap-3">
              {images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                    selectedImage === index
                      ? 'border-blue-500 ring-2 ring-blue-500/20 scale-105'
                      : 'border-slate-200 dark:border-slate-700 hover:border-slate-400 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img}
                    alt={`Thumbnail ${index + 1}`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          {/* Brand */}
          <p className="text-sm uppercase tracking-wider text-blue-600 dark:text-blue-400 font-semibold mb-2">
            {product.brand}
          </p>

          {/* Title */}
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-3 leading-tight">
            {product.name}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-3 mb-5">
            <div className="flex items-center gap-0.5">
              {stars.map((type, index) => (
                <Star
                  key={index}
                  className={`w-5 h-5 ${
                    type === 'full'
                      ? 'fill-amber-400 text-amber-400'
                      : type === 'half'
                      ? 'fill-amber-400/50 text-amber-400'
                      : 'fill-slate-200 text-slate-200 dark:fill-slate-600 dark:text-slate-600'
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-slate-600 dark:text-slate-400 font-medium">
              {product.rating}
            </span>
            <span className="text-sm text-slate-400">
              ({product.reviews?.toLocaleString()} reviews)
            </span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3 mb-6">
            <span className="text-4xl font-bold text-blue-600 dark:text-blue-400">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="line-through text-slate-400 text-xl">
                {formatPrice(product.originalPrice)}
              </span>
            )}
            {discount > 0 && (
              <span className="bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-400 text-sm font-bold px-2.5 py-1 rounded-lg">
                Save {formatPrice(product.originalPrice - product.price)}
              </span>
            )}
          </div>

          {/* Description */}
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
            {product.description}
          </p>

          {/* Stock Status */}
          <div className="mb-6">
            {product.inStock ? (
              lowStock ? (
                <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 px-4 py-2.5 rounded-xl border border-amber-200 dark:border-amber-800/50">
                  <AlertTriangle className="w-5 h-5 shrink-0" />
                  <span className="text-sm font-medium">
                    Only {product.stockCount} left in stock — order soon!
                  </span>
                </div>
              ) : (
                <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                  <Check className="w-5 h-5" />
                  <span className="text-sm font-medium">In Stock ({product.stockCount} available)</span>
                </div>
              )
            ) : (
              <div className="flex items-center gap-2 text-red-600 dark:text-red-400">
                <AlertTriangle className="w-5 h-5" />
                <span className="text-sm font-medium">Out of Stock</span>
              </div>
            )}
          </div>

          {/* SKU & Category */}
          <div className="flex gap-6 text-sm text-slate-500 dark:text-slate-400 mb-6">
            {product.sku && (
              <div>
                <span className="font-medium text-slate-700 dark:text-slate-300">SKU:</span> {product.sku}
              </div>
            )}
            <div>
              <span className="font-medium text-slate-700 dark:text-slate-300">Category:</span> {product.category}
            </div>
          </div>

          {/* Quantity + Actions */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            {/* Quantity Selector */}
            <div className="flex items-center border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden bg-white dark:bg-slate-800">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-4 py-3 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors font-bold text-lg"
              >
                −
              </button>
              <span className="px-5 py-3 font-semibold text-slate-900 dark:text-white text-center min-w-[3rem] border-x border-slate-200 dark:border-slate-700">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(Math.min(product.stockCount || 99, quantity + 1))}
                className="px-4 py-3 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors font-bold text-lg"
              >
                +
              </button>
            </div>

            {/* Add to Cart */}
            <button
              onClick={handleAddToCart}
              disabled={!product.inStock || inCart}
              className={`flex-1 flex items-center justify-center gap-3 px-6 py-3.5 rounded-xl text-base font-semibold transition-all duration-300 ${
                !product.inStock
                  ? 'bg-slate-200 dark:bg-slate-700 text-slate-400 cursor-not-allowed'
                  : inCart
                  ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 border-2 border-emerald-200 dark:border-emerald-800'
                  : 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50'
              }`}
            >
              {inCart ? (
                <>
                  <Check className="w-5 h-5" /> Added to Cart
                </>
              ) : (
                <>
                  <ShoppingCart className="w-5 h-5" /> Add to Cart
                </>
              )}
            </button>

            {/* Wishlist */}
            <button
              onClick={() => toggleWishlist(product)}
              className={`px-4 py-3 rounded-xl border-2 transition-all duration-300 ${
                wishlisted
                  ? 'bg-rose-50 dark:bg-rose-900/20 border-rose-300 dark:border-rose-700 text-rose-500'
                  : 'border-slate-200 dark:border-slate-700 text-slate-400 hover:border-rose-300 hover:text-rose-500'
              }`}
              aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              <Heart className={`w-5 h-5 ${wishlisted ? 'fill-current' : ''}`} />
            </button>

            {/* Share */}
            <div className="relative">
              <button
                onClick={handleShare}
                className="px-4 py-3 rounded-xl border-2 border-slate-200 dark:border-slate-700 text-slate-400 hover:border-blue-300 hover:text-blue-500 transition-all"
                aria-label="Share product"
              >
                <Share2 className="w-5 h-5" />
              </button>
              {showShareTooltip && (
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs px-3 py-1.5 rounded-lg whitespace-nowrap flex items-center gap-1.5">
                  <Copy className="w-3 h-3" /> Link copied!
                </div>
              )}
            </div>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-3 gap-3 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-700">
            <div className="flex flex-col items-center text-center gap-2">
              <Truck className="w-5 h-5 text-blue-600" />
              <span className="text-xs text-slate-600 dark:text-slate-400 font-medium">Free Shipping</span>
            </div>
            <div className="flex flex-col items-center text-center gap-2">
              <Shield className="w-5 h-5 text-blue-600" />
              <span className="text-xs text-slate-600 dark:text-slate-400 font-medium">1 Year Warranty</span>
            </div>
            <div className="flex flex-col items-center text-center gap-2">
              <RefreshCw className="w-5 h-5 text-blue-600" />
              <span className="text-xs text-slate-600 dark:text-slate-400 font-medium">30-Day Returns</span>
            </div>
          </div>
        </div>
      </div>

      {/* Specs Table */}
      {product.specs && (
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Specifications</h2>
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
            <table className="w-full">
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {Object.entries(product.specs).map(([key, value], index) => (
                  <tr
                    key={key}
                    className={index % 2 === 0 ? 'bg-slate-50/50 dark:bg-slate-800/50' : ''}
                  >
                    <td className="px-6 py-4 text-sm font-semibold text-slate-700 dark:text-slate-300 w-1/3">
                      {key}
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">
                      {value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mt-16">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Related Products</h2>
            <Link
              to={`/products?category=${product.category}`}
              className="text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
