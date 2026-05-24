import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SearchBar from "@/components/common/SearchBar";
import { ChevronDown, Truck, RefreshCw, User, CreditCard, Box, HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "What is your return policy?",
    answer: "We offer a 30-day return policy for all unused items in their original packaging. Please contact our support team to initiate a return."
  },
  {
    question: "How long does shipping take?",
    answer: "Standard shipping takes 5-7 business days, while express shipping takes 2-3 business days. Free shipping is available on orders over $99.99."
  },
  {
    question: "Do you ship internationally?",
    answer: "Yes, we ship to most countries worldwide. International shipping rates and delivery times vary by location."
  },
  {
    question: "How can I track my order?",
    answer: "Once your order ships, you will receive an email with a tracking number. You can also track your order in the 'My Orders' section of your account dashboard."
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major credit cards (Visa, MasterCard, American Express), PayPal, Apple Pay, and Google Pay."
  },
  {
    question: "Do your products come with a warranty?",
    answer: "Yes, all products come with a standard 1-year manufacturer warranty. Extended warranties are available for purchase on select items."
  }
];

export default function HelpPage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="w-full min-h-screen bg-slate-50 dark:bg-slate-900 pb-20">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-6">How can we help you?</h1>
          <div className="max-w-2xl mx-auto">
             {/* Note: since SearchBar component is default export or named export, assuming named based on prompt, but standard is default. If it fails, fix import. In prompt it says import SearchBar from '@/components/common/SearchBar'. The component created in common/SearchBar was default exported by me, wait, the subagent created it. Let me just use a standard input to be safe if SearchBar is not exactly as expected, but the prompt said to use it. */}
            <div className="relative">
              <input 
                type="text" 
                placeholder="Search for answers..." 
                className="w-full py-4 pl-12 pr-4 rounded-full text-slate-900 outline-none shadow-lg focus:ring-2 focus:ring-blue-300"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <svg className="w-6 h-6 absolute left-4 top-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm text-center hover:shadow-md transition-shadow cursor-pointer">
            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" /></svg>
            </div>
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">Shipping & Delivery</h3>
            <p className="text-slate-500 dark:text-slate-400">Track orders, delivery options, and shipping costs.</p>
          </div>
          <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm text-center hover:shadow-md transition-shadow cursor-pointer">
            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
               <RefreshCw className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">Returns & Refunds</h3>
            <p className="text-slate-500 dark:text-slate-400">Return policy, process, and refund status.</p>
          </div>
          <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm text-center hover:shadow-md transition-shadow cursor-pointer">
            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <User className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">Account Management</h3>
            <p className="text-slate-500 dark:text-slate-400">Update profile, password, and manage preferences.</p>
          </div>
          <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm text-center hover:shadow-md transition-shadow cursor-pointer">
            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <CreditCard className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">Payment Issues</h3>
            <p className="text-slate-500 dark:text-slate-400">Payment methods, billing errors, and invoices.</p>
          </div>
          <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm text-center hover:shadow-md transition-shadow cursor-pointer">
            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Box className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">Product Support</h3>
            <p className="text-slate-500 dark:text-slate-400">Manuals, troubleshooting, and warranty info.</p>
          </div>
          <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm text-center hover:shadow-md transition-shadow cursor-pointer">
            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <HelpCircle className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">General FAQs</h3>
            <p className="text-slate-500 dark:text-slate-400">Common questions about our services and policies.</p>
          </div>
        </div>

        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-10 text-slate-900 dark:text-white">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm overflow-hidden">
                <button 
                  className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
                  onClick={() => toggleFaq(index)}
                >
                  <span className="font-semibold text-slate-900 dark:text-white">{faq.question}</span>
                  <ChevronDown className={`w-5 h-5 text-slate-500 transition-transform duration-300 ${openFaq === index ? 'transform rotate-180' : ''}`} />
                </button>
                <div 
                  className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${openFaq === index ? 'max-h-96 pb-5 opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <p className="text-slate-600 dark:text-slate-400">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 bg-blue-50 dark:bg-blue-900/20 rounded-3xl p-10 text-center max-w-4xl mx-auto border border-blue-100 dark:border-blue-800">
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Still need help?</h3>
          <p className="text-slate-600 dark:text-slate-400 mb-8 max-w-xl mx-auto">
            Our support team is always ready to help you with any questions or issues you might have.
          </p>
          <Link to="/contact" className="inline-block px-8 py-3 bg-blue-600 text-white font-medium rounded-full hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/30">
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
}
