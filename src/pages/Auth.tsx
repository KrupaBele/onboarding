import React, { useState } from 'react';
import { AuthLayout } from '../components/auth/AuthLayout';
import { LoginForm } from '../components/auth/LoginForm';
import { RegisterForm } from '../components/auth/RegisterForm';
import { ForgotPasswordForm } from '../components/auth/ForgotPasswordForm';
import { useAuthContext } from '../hooks/useAuth';

type AuthView = 'login' | 'register' | 'forgot-password';

export const Auth: React.FC = () => {
  const [view, setView] = useState<AuthView>('login');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const authContext = useAuthContext();

  if (!authContext) {
    return null;
  }

  const { login } = authContext;

  const handleLogin = async (email: string, password?: string) => {
    console.log('Auth.tsx - handleLogin called with:', email);
    setIsLoading(true);
    setError(null);
    
    try {
      const success = await login(email, password);
      console.log('Auth.tsx - login result:', success);
      
      if (!success) {
        setError('Login failed. Please check your credentials and try again.');
      }
    } catch (error) {
      console.error('Auth.tsx - Login error:', error);
      setError('An error occurred during login. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = (name: string, email: string, password: string) => {
    setIsLoading(true);
    // Simulate registration process
    setTimeout(() => {
      alert('Registration successful! Please check your email for verification.');
      setView('login');
      setIsLoading(false);
    }, 1000);
  };

  const handleResetPassword = (email: string) => {
    setIsLoading(true);
    // Simulate password reset process
    setTimeout(() => {
      alert('Password reset instructions have been sent to your email.');
      setView('login');
      setIsLoading(false);
    }, 1000);
  };

  return (
    <AuthLayout>
      {/* Demo Credentials Info */}
      <div className="mb-6 bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
        <h3 className="text-white font-semibold mb-4">Demo Login Credentials:</h3>
        <div className="space-y-2 text-sm text-white/90">
          <div><strong>Admin:</strong> admin@company.com</div>
          <div><strong>Compliance Officer:</strong> compliance@company.com</div>
          <div><strong>Risk Analyst:</strong> analyst@contractor.com</div>
          <div><strong>Client User:</strong> client@skytech.com</div>
          <div className="text-white/70 text-xs mt-3">Password: Any password (demo mode)</div>
        </div>
      </div>
      
      {error && (
        <div className="mb-6 p-4 bg-red-500/20 border border-red-500/30 rounded-2xl backdrop-blur-sm">
          <p className="text-red-200 text-sm text-center">{error}</p>
        </div>
      )}
      
      {view === 'login' && (
        <LoginForm
          onLogin={handleLogin}
          onSwitchToRegister={() => setView('register')}
          onSwitchToForgotPassword={() => setView('forgot-password')}
          isLoading={isLoading}
        />
      )}
      {view === 'register' && (
        <RegisterForm
          onRegister={handleRegister}
          onSwitchToLogin={() => setView('login')}
          isLoading={isLoading}
        />
      )}
      {view === 'forgot-password' && (
        <ForgotPasswordForm
          onResetPassword={handleResetPassword}
          onSwitchToLogin={() => setView('login')}
          isLoading={isLoading}
        />
      )}
    </AuthLayout>
  );
};