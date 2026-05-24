import React from 'react';
import { Target, Eye, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AboutPage() {
  return (
    <div className="w-full min-h-screen bg-slate-50 dark:bg-slate-900 pb-20">
      {/* Hero */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Nexus TechHub</h1>
          <div className="text-blue-100 text-sm">
            <Link to="/" className="hover:text-white">Home</Link> <span className="mx-2">&gt;</span> <span>About Us</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        {/* Story Section */}
        <div className="flex flex-col md:flex-row items-center gap-12 mb-20">
          <div className="md:w-1/2">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">Our Story</h2>
            <div className="prose dark:prose-invert text-slate-600 dark:text-slate-300">
              <p>
                Founded in 2024, Nexus TechHub started with a simple vision: to make premium technology accessible to everyone. We believe that the right tech can empower people to work smarter, create better, and live more fully.
              </p>
              <p className="mt-4">
                What began as a small curated collection of tech accessories has quickly grown into a comprehensive platform featuring the latest innovations from world-renowned brands. Our team of tech enthusiasts handpicks every product to ensure we only offer the best to our community.
              </p>
            </div>
          </div>
          <div className="md:w-1/2">
            <div className="bg-slate-200 dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg aspect-video">
              <img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&h=450&fit=crop" alt="Team working" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
            <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-xl flex items-center justify-center mb-6">
              <Target className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Our Mission</h3>
            <p className="text-slate-600 dark:text-slate-400">To provide seamless access to innovative technology products with exceptional customer service and technical expertise.</p>
          </div>
          <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
            <div className="w-14 h-14 bg-purple-100 dark:bg-purple-900/30 text-purple-600 rounded-xl flex items-center justify-center mb-6">
              <Eye className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Our Vision</h3>
            <p className="text-slate-600 dark:text-slate-400">To become the world's most trusted destination for discovering and adopting next-generation technology.</p>
          </div>
          <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
            <div className="w-14 h-14 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 rounded-xl flex items-center justify-center mb-6">
              <Heart className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Our Values</h3>
            <p className="text-slate-600 dark:text-slate-400">Customer obsession, unwavering quality, constant innovation, and building a sustainable tech ecosystem.</p>
          </div>
        </div>

        {/* Team */}
        <h2 className="text-3xl font-bold text-center text-slate-900 dark:text-white mb-12">Meet the Leadership</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
          {[
            { name: "Sarah Connor", role: "CEO & Founder", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop" },
            { name: "David Chen", role: "CTO", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop" },
            { name: "Emily Parker", role: "Head of Design", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop" },
            { name: "Marcus Johnson", role: "Head of Operations", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop" }
          ].map((member, i) => (
            <div key={i} className="text-center group">
              <div className="w-48 h-48 mx-auto rounded-full overflow-hidden mb-4 border-4 border-white dark:border-slate-800 shadow-lg group-hover:border-blue-500 transition-colors">
                <img src={member.img} alt={member.name} className="w-full h-full object-cover" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">{member.name}</h3>
              <p className="text-blue-600 dark:text-blue-400 font-medium">{member.role}</p>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="bg-slate-900 text-white rounded-3xl p-12 overflow-hidden relative shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl"></div>
          <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2 text-blue-400">10K+</div>
              <div className="text-slate-400 text-sm tracking-wider uppercase">Products</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2 text-purple-400">50K+</div>
              <div className="text-slate-400 text-sm tracking-wider uppercase">Customers</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2 text-emerald-400">24/7</div>
              <div className="text-slate-400 text-sm tracking-wider uppercase">Support</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2 text-amber-400">50+</div>
              <div className="text-slate-400 text-sm tracking-wider uppercase">Countries</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
