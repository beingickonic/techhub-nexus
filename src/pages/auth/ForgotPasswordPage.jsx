import React, { useState } from 'react';
import { Mail, Lock, CheckCircle, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import Button from '@/components/common/Button';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const { clearError } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    clearError();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  return (
    <div className="w-full">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <Lock className="w-8 h-8" />
        </div>
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Forgot Password?</h2>
        <p className="text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
          No worries, we'll send you reset instructions.
        </p>
      </div>

      {isSuccess ? (
        <div className="text-center">
          <div className="bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 p-6 rounded-2xl mb-8 border border-emerald-100 dark:border-emerald-800 flex flex-col items-center">
            <CheckCircle className="w-10 h-10 mb-4" />
            <p className="font-medium text-lg">Reset link sent!</p>
            <p className="text-sm mt-2 text-emerald-700/80 dark:text-emerald-300">
              Please check your email <strong>{email}</strong> for instructions to reset your password.
            </p>
          </div>
          <Link to="/login">
            <Button variant="primary" fullWidth size="lg">
              Return to login
            </Button>
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Email Address</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Mail className="h-5 w-5 text-slate-400" />
              </div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="block w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all dark:text-white"
                placeholder="you@example.com"
              />
            </div>
          </div>

          <Button type="submit" variant="primary" fullWidth size="lg" isLoading={isSubmitting}>
            Reset Password
          </Button>

          <div className="mt-8 text-center">
            <Link to="/login" className="inline-flex items-center text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to login
            </Link>
          </div>
        </form>
      )}
    </div>
  );
}
