import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from 'lucide-react';
import Button from '@/components/common/Button';

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: 'General Inquiry', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: '', email: '', subject: 'General Inquiry', message: '' });
    }, 1500);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="w-full min-h-screen bg-slate-50 dark:bg-slate-900 pb-20">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Get In Touch</h1>
          <p className="text-blue-100 max-w-2xl mx-auto">Have a question or feedback? We'd love to hear from you. Fill out the form below and our team will get back to you within 24 hours.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Left: Form */}
          <div className="lg:w-7/12">
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm p-8 border border-slate-200 dark:border-slate-700">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Send us a message</h2>
              
              {isSuccess ? (
                <div className="bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 p-6 rounded-xl text-center border border-emerald-200 dark:border-emerald-800 py-12">
                  <CheckCircle className="w-12 h-12 mx-auto mb-4 text-emerald-500" />
                  <h3 className="text-xl font-bold mb-2">Message Sent Successfully!</h3>
                  <p>Thank you for reaching out. We will get back to you shortly.</p>
                  <Button variant="outline" className="mt-6" onClick={() => setIsSuccess(false)}>Send another message</Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Your Name</label>
                      <input required type="text" name="name" value={formData.name} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 dark:text-white transition-shadow" placeholder="John Doe" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Email Address</label>
                      <input required type="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 dark:text-white transition-shadow" placeholder="john@example.com" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Subject</label>
                    <select name="subject" value={formData.subject} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 dark:text-white transition-shadow">
                      <option>General Inquiry</option>
                      <option>Order Status</option>
                      <option>Returns & Refunds</option>
                      <option>Technical Support</option>
                      <option>Partnership</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Message</label>
                    <textarea required name="message" value={formData.message} onChange={handleChange} rows="5" className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 dark:text-white transition-shadow resize-none" placeholder="How can we help you?"></textarea>
                  </div>
                  <Button type="submit" variant="primary" size="lg" isLoading={isSubmitting} leftIcon={Send}>
                    Send Message
                  </Button>
                </form>
              )}
            </div>
          </div>

          {/* Right: Info */}
          <div className="lg:w-5/12 space-y-6">
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm p-8 border border-slate-200 dark:border-slate-700">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/30 text-blue-600 rounded-full flex items-center justify-center shrink-0 mr-4">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Email Us</p>
                    <p className="text-slate-900 dark:text-white font-medium">support@nexustechhub.com</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-10 h-10 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 rounded-full flex items-center justify-center shrink-0 mr-4">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Call Us</p>
                    <p className="text-slate-900 dark:text-white font-medium">+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-10 h-10 bg-purple-50 dark:bg-purple-900/30 text-purple-600 rounded-full flex items-center justify-center shrink-0 mr-4">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Visit Us</p>
                    <p className="text-slate-900 dark:text-white font-medium">123 Tech Street, Silicon Valley<br/>CA 94025, United States</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-10 h-10 bg-amber-50 dark:bg-amber-900/30 text-amber-600 rounded-full flex items-center justify-center shrink-0 mr-4">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Business Hours</p>
                    <p className="text-slate-900 dark:text-white font-medium">Mon-Fri: 9:00 AM - 6:00 PM (PST)<br/>Sat-Sun: Closed</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-200 dark:bg-slate-800 rounded-2xl h-64 overflow-hidden relative flex items-center justify-center">
              {/* Map placeholder */}
              <div className="absolute inset-0 opacity-50 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80')] bg-cover bg-center mix-blend-overlay"></div>
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-blue-600 shadow-lg mb-2 animate-bounce">
                  <MapPin className="w-6 h-6" />
                </div>
                <div className="bg-white dark:bg-slate-900 px-4 py-2 rounded-lg shadow-md font-semibold text-sm text-slate-900 dark:text-white">
                  Nexus HQ
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
