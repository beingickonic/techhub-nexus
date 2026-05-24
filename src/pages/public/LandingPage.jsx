import React from 'react';
import { Link } from 'react-router-dom';
import { Package, Users, Award, Headphones, Shield, Truck } from 'lucide-react';
import { useProducts } from '@/hooks/useProducts';
import ProductCard from '@/components/product/ProductCard';
import Button from '@/components/common/Button';
import categoriesData from '@/data/categories.json';

export default function LandingPage() {
  const { featuredProducts } = useProducts();

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="w-full bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 text-center md:text-left animate-slideInLeft">
            <h1 className="text-4xl md:text-6xl font-bold gradient-text mb-6">
              The Future of Tech is Here
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-2xl">
              Discover cutting-edge devices, premium audio, and smart home solutions designed to elevate your everyday life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link to="/products">
                <Button variant="primary" size="lg" className="w-full sm:w-auto">Shop Now</Button>
              </Link>
              <a href="#categories">
                <Button variant="outline" size="lg" className="w-full sm:w-auto text-white border-white hover:bg-white hover:text-slate-900">Explore Categories</Button>
              </a>
            </div>
          </div>
          <div className="flex-1 animate-float hidden md:block">
            <div className="bg-gradient-to-tr from-blue-500/20 to-purple-500/20 p-4 rounded-3xl backdrop-blur-sm border border-white/10 shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&h=600&fit=crop" 
                alt="Premium Technology" 
                className="rounded-2xl shadow-lg w-full object-cover aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="max-w-7xl mx-auto px-4 relative z-10 -mt-10">
        <div className="bg-white dark:bg-slate-800 shadow-lg rounded-2xl p-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="flex flex-col items-center text-center">
            <Package className="w-8 h-8 text-blue-600 mb-2" />
            <span className="text-2xl font-bold text-slate-900 dark:text-white">10K+</span>
            <span className="text-slate-500 dark:text-slate-400 text-sm">Products</span>
          </div>
          <div className="flex flex-col items-center text-center">
            <Users className="w-8 h-8 text-blue-600 mb-2" />
            <span className="text-2xl font-bold text-slate-900 dark:text-white">50K+</span>
            <span className="text-slate-500 dark:text-slate-400 text-sm">Happy Customers</span>
          </div>
          <div className="flex flex-col items-center text-center">
            <Award className="w-8 h-8 text-blue-600 mb-2" />
            <span className="text-2xl font-bold text-slate-900 dark:text-white">100+</span>
            <span className="text-slate-500 dark:text-slate-400 text-sm">Brands</span>
          </div>
          <div className="flex flex-col items-center text-center">
            <Headphones className="w-8 h-8 text-blue-600 mb-2" />
            <span className="text-2xl font-bold text-slate-900 dark:text-white">24/7</span>
            <span className="text-slate-500 dark:text-slate-400 text-sm">Support</span>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section id="categories" className="max-w-7xl mx-auto px-4 py-20 animate-fadeIn-1">
        <h2 className="text-3xl font-bold text-center mb-12 text-slate-900 dark:text-white">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categoriesData.map((category) => (
            <Link to={`/products?category=${category.name}`} key={category.id} className="group">
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="aspect-video rounded-xl overflow-hidden mb-4">
                  <img src={category.image} alt={category.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-1">{category.name}</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm">{category.count} Products</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-slate-50 dark:bg-slate-900/50 py-20 animate-fadeIn-2">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Featured Products</h2>
            <Link to="/products" className="text-blue-600 hover:text-blue-700 font-medium hidden sm:block">
              View All Products &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {featuredProducts.slice(0, 4).map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center sm:hidden">
            <Link to="/products">
              <Button variant="outline">View All Products</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="max-w-7xl mx-auto px-4 py-20 animate-fadeIn-3">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-10 md:p-16 relative overflow-hidden text-white text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
          <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-black/10 rounded-full blur-3xl"></div>
          
          <div className="relative z-10 max-w-2xl">
            <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-sm font-semibold tracking-wider mb-4 uppercase backdrop-blur-md border border-white/30">
              Special Offer
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">Up to 30% Off on Selected Items</h2>
            <p className="text-lg text-blue-100 mb-8 max-w-lg">
              Upgrade your setup with our premium selection of laptops, accessories, and smart devices. Limited time offer.
            </p>
            <Link to="/products?sort=sale">
              <Button variant="primary" size="lg" className="bg-white text-blue-600 hover:bg-slate-50 border-none shadow-lg">
                Shop the Sale
              </Button>
            </Link>
          </div>
          
          <div className="relative z-10 hidden md:block">
            <img src="https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=500&h=400&fit=crop" alt="Promo Devices" className="rounded-2xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500" />
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-7xl mx-auto px-4 py-20 animate-fadeIn-4">
        <h2 className="text-3xl font-bold text-center mb-16 text-slate-900 dark:text-white">Why Choose Us</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 text-center shadow-lg hover:-translate-y-2 transition-transform duration-300">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 mb-6">
              <Truck className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">Free Shipping</h3>
            <p className="text-slate-500 dark:text-slate-400">Enjoy free standard shipping on all orders over $99.99. Fast and reliable delivery right to your door.</p>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 text-center shadow-lg hover:-translate-y-2 transition-transform duration-300">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 mb-6">
              <Shield className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">Secure Payments</h3>
            <p className="text-slate-500 dark:text-slate-400">Your transactions are protected by industry-leading encryption. We support all major credit cards and digital wallets.</p>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 text-center shadow-lg hover:-translate-y-2 transition-transform duration-300">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 mb-6">
              <Headphones className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">24/7 Support</h3>
            <p className="text-slate-500 dark:text-slate-400">Our dedicated customer service team is available around the clock to assist you with any questions or issues.</p>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="max-w-7xl mx-auto px-4 pb-20">
        <div className="bg-slate-100 dark:bg-slate-800/50 rounded-3xl p-12 text-center border border-slate-200 dark:border-slate-700">
          <h2 className="text-3xl font-bold mb-4 text-slate-900 dark:text-white">Stay Updated</h2>
          <p className="text-slate-600 dark:text-slate-300 mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter to receive the latest product announcements, exclusive deals, and tech news directly in your inbox.
          </p>
          <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-3" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className="flex-1 px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
            <Button type="submit" variant="primary" size="lg">Subscribe</Button>
          </form>
        </div>
      </section>
    </div>
  );
}
