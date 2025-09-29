import React from 'react';

interface AuthLayoutProps {
  children: React.ReactNode;
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({ children }) => (
  <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4 relative overflow-hidden">
    {/* Geometric background patterns */}
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Diagonal lines */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10">
        <div className="absolute top-20 left-20 w-96 h-0.5 bg-white transform rotate-45"></div>
        <div className="absolute top-40 left-40 w-64 h-0.5 bg-white transform rotate-45"></div>
        <div className="absolute top-60 left-60 w-48 h-0.5 bg-white transform rotate-45"></div>
        <div className="absolute bottom-20 right-20 w-96 h-0.5 bg-white transform -rotate-45"></div>
        <div className="absolute bottom-40 right-40 w-64 h-0.5 bg-white transform -rotate-45"></div>
        <div className="absolute bottom-60 right-60 w-48 h-0.5 bg-white transform -rotate-45"></div>
      </div>
      
      {/* Dotted patterns */}
      <div className="absolute bottom-10 left-10 opacity-20">
        <div className="grid grid-cols-6 gap-2">
          {Array.from({ length: 24 }).map((_, i) => (
            <div key={i} className="w-1 h-1 bg-white rounded-full"></div>
          ))}
        </div>
      </div>
      
      {/* Geometric shapes */}
      <div className="absolute top-10 right-10 opacity-10">
        <div className="grid grid-cols-3 gap-1">
          {Array.from({ length: 9 }).map((_, i) => (
            <div key={i} className="w-3 h-3 border border-white"></div>
          ))}
        </div>
      </div>
    </div>

    <div className="w-full max-w-6xl mx-auto flex items-center justify-center">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
        {/* Left side - Branding */}
        <div className="text-left space-y-8">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">L</span>
            </div>
            <span className="text-white text-xl font-light">Legum AI</span>
          </div>

          {/* Main heading */}
          <div className="space-y-4">
            <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight">
              Legum<br />
              Compliance<br />
              Management
            </h1>
          </div>

          {/* Decorative elements */}
          <div className="flex items-center space-x-2 opacity-30">
            <div className="flex space-x-1">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="w-1 h-4 bg-white"></div>
              ))}
            </div>
          </div>
        </div>

        {/* Right side - Login form */}
        <div className="flex justify-center lg:justify-end">
          <div className="w-full max-w-md">
            {children}
          </div>
        </div>
      </div>
    </div>
  </div>
);