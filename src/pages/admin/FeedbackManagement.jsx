import React from 'react';
import { MessageSquare, Star, Reply, Trash2, CheckCircle } from 'lucide-react';
import Button from '@/components/common/Button';

// Mock data
const feedbacks = [
  { id: 1, user: 'Sarah Connor', rating: 5, date: '2024-05-20', subject: 'Great service', comment: 'The delivery was very fast and the product arrived in perfect condition.', status: 'New' },
  { id: 2, user: 'John Doe', rating: 3, date: '2024-05-18', subject: 'Product issue', comment: 'The item works fine but the packaging was slightly damaged upon arrival.', status: 'Reviewed' },
  { id: 3, user: 'Emily Parker', rating: 4, date: '2024-05-15', subject: 'Appreciate the quick response', comment: 'Customer support helped me resolve my issue within hours. Thanks!', status: 'Replied' }
];

export default function FeedbackManagement() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-2">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Customer Feedback</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-700">
          <div className="flex items-center gap-4 mb-2">
            <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 text-blue-600 flex items-center justify-center">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div>
              <p className="text-3xl font-bold text-slate-900 dark:text-white">1,245</p>
              <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium">Total Reviews</h3>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-700">
          <div className="flex items-center gap-4 mb-2">
            <div className="w-12 h-12 rounded-xl bg-amber-100 dark:bg-amber-900/30 text-amber-500 flex items-center justify-center">
              <Star className="w-6 h-6 fill-current" />
            </div>
            <div>
              <p className="text-3xl font-bold text-slate-900 dark:text-white">4.8</p>
              <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium">Average Rating</h3>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-700">
          <div className="flex items-center gap-4 mb-2">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 flex items-center justify-center">
              <CheckCircle className="w-6 h-6" />
            </div>
            <div>
              <p className="text-3xl font-bold text-slate-900 dark:text-white">95%</p>
              <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium">Positive Feedback</h3>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50">
          <h2 className="font-semibold text-slate-900 dark:text-white">Recent Feedback</h2>
          <select className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1.5 text-sm outline-none">
            <option>All Feedback</option>
            <option>5 Stars</option>
            <option>1-2 Stars</option>
            <option>Unread</option>
          </select>
        </div>
        <div className="divide-y divide-slate-100 dark:divide-slate-700">
          {feedbacks.map(fb => (
            <div key={fb.id} className="p-6 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-slate-900 dark:text-white">{fb.user}</span>
                    <span className="text-slate-400 text-xs">•</span>
                    <span className="text-slate-500 text-sm">{fb.date}</span>
                  </div>
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-4 h-4 ${i < fb.rating ? 'fill-current' : 'text-slate-200 dark:text-slate-700'}`} />
                    ))}
                  </div>
                </div>
                <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${fb.status === 'New' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' : fb.status === 'Reviewed' ? 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300' : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'}`}>
                  {fb.status}
                </span>
              </div>
              <h4 className="font-medium text-slate-900 dark:text-white mb-1">{fb.subject}</h4>
              <p className="text-slate-600 dark:text-slate-300 text-sm mb-4">{fb.comment}</p>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" leftIcon={Reply}>Reply</Button>
                <Button variant="outline" size="sm" leftIcon={CheckCircle} className="text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 border-emerald-200">Mark Reviewed</Button>
                <Button variant="outline" size="sm" className="ml-auto text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 border-red-200"><Trash2 className="w-4 h-4" /></Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
