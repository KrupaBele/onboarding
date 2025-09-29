import React, { useState } from 'react';
import { Mail, ArrowRight, ArrowLeft } from 'lucide-react';

interface ForgotPasswordFormProps {
  onResetPassword: (email: string) => void;
  onSwitchToLogin: () => void;
  isLoading?: boolean;
}

export const ForgotPasswordForm: React.FC<ForgotPasswordFormProps> = ({
  onResetPassword,
  onSwitchToLogin,
  isLoading = false,
}) => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      onResetPassword(email);
    }
  };

  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-white mb-2">Reset Password</h2>
        <p className="text-white/70">Enter your email to receive reset instructions</p>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-white/80 mb-2 uppercase tracking-wide">
            Email
          </label>
          <div className="relative">
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-4 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent backdrop-blur-sm"
              placeholder="hello@reallygreatsite.com"
              disabled={isLoading}
            />
            <Mail className="w-5 h-5 text-white/50 absolute right-4 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        <button
          type="submit"
          disabled={!email.trim() || isLoading}
          className="w-full py-4 px-6 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-2xl font-semibold text-lg hover:from-orange-600 hover:to-orange-700 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-transparent transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
        >
          {isLoading ? 'Sending...' : 'Send Reset Instructions'}
        </button>
      </form>

      <div className="mt-8 text-center">
        <button
          type="button"
          onClick={onSwitchToLogin}
          className="text-white/70 hover:text-white transition-colors text-sm font-medium flex items-center justify-center space-x-2 mx-auto"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to sign in</span>
        </button>
      </div>
    </div>
  );
};