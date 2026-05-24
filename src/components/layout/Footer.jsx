import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Cpu,
  Globe,
  Mail,
  Phone,
  MapPin,
  Send,
  CreditCard,
  Shield,
} from 'lucide-react';

const quickLinks = [
  { label: 'Home', path: '/' },
  { label: 'Products', path: '/products' },
  { label: 'About Us', path: '/about' },
  { label: 'Help Center', path: '/help' },
  { label: 'Contact', path: '/contact' },
];

const customerServiceLinks = [
  { label: 'My Account', path: '/dashboard' },
  { label: 'Order Tracking', path: '/dashboard/orders' },
  { label: 'Returns & Refunds', path: '/help' },
  { label: 'Shipping Info', path: '/help' },
  { label: 'FAQs', path: '/help' },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-slate-300">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1: Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
                <Cpu className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">
                Nexus TechHub
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Your premier destination for cutting-edge technology products. We bring you the latest
              gadgets, devices, and accessories from the world&apos;s top brands with unbeatable
              prices and exceptional service.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-colors">
                <Globe className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="text-slate-400 hover:text-white text-sm transition-colors inline-flex items-center gap-1 group"
                  >
                    <span className="w-0 h-px bg-blue-500 group-hover:w-3 transition-all duration-300" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Customer Service */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Customer Service
            </h3>
            <ul className="space-y-3">
              {customerServiceLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="text-slate-400 hover:text-white text-sm transition-colors inline-flex items-center gap-1 group"
                  >
                    <span className="w-0 h-px bg-blue-500 group-hover:w-3 transition-all duration-300" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Contact Info
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-slate-500 mb-0.5">Email</p>
                  <a
                    href="mailto:support@nexustechhub.com"
                    className="text-sm text-slate-300 hover:text-white transition-colors"
                  >
                    support@nexustechhub.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-slate-500 mb-0.5">Phone</p>
                  <a
                    href="tel:+15551234567"
                    className="text-sm text-slate-300 hover:text-white transition-colors"
                  >
                    +1 (555) 123-4567
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-slate-500 mb-0.5">Address</p>
                  <p className="text-sm text-slate-300">
                    123 Tech Street,
                    <br />
                    Silicon Valley, CA
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="mt-12 pt-8 border-t border-slate-800">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-white font-semibold text-lg mb-1">
                Subscribe to our newsletter
              </h3>
              <p className="text-slate-400 text-sm">
                Get the latest deals, new arrivals, and exclusive offers delivered to your inbox.
              </p>
            </div>
            <form
              onSubmit={handleSubscribe}
              className="flex w-full md:w-auto"
            >
              <div className="relative flex w-full md:w-auto">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="w-full md:w-72 px-4 py-3 bg-slate-800 border border-slate-700 rounded-l-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                />
                <button
                  type="submit"
                  className="px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-r-xl transition-colors flex items-center gap-2 shrink-0"
                >
                  <Send className="w-4 h-4" />
                  Subscribe
                </button>
              </div>
            </form>
          </div>
          {subscribed && (
            <p className="mt-3 text-emerald-400 text-sm text-center md:text-right">
              Thank you for subscribing! You&apos;ll receive our latest updates soon.
            </p>
          )}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-slate-500">
              &copy; {new Date().getFullYear()} Nexus TechHub. All rights reserved.
            </p>
            <div className="flex items-center gap-4 text-slate-500">
              <div className="flex items-center gap-2 text-xs">
                <Shield className="w-4 h-4" />
                <span>Secure Checkout</span>
              </div>
              <div className="w-px h-4 bg-slate-700" />
              <div className="flex items-center gap-2 text-xs">
                <CreditCard className="w-4 h-4" />
                <span>Visa</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <CreditCard className="w-4 h-4" />
                <span>Mastercard</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <CreditCard className="w-4 h-4" />
                <span>PayPal</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
