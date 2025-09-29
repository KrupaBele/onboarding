import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { Auth } from './pages/Auth';
import { AppRoutes } from './routes';
import { AuthProvider, useAuth, useAuthContext } from './hooks/useAuth';

const AppContent: React.FC = () => {
  const authContext = useAuthContext();

  if (!authContext) {
    return null;
  }

  const { authState } = authContext;

  if (!authState.isAuthenticated) {
    return <Auth />;
  }

  return (
    <Router>
      <AppRoutes />
    </Router>
  );
};

const App: React.FC = () => {
  const { authState, login, logout, hasPermission, switchRole } = useAuth();

  return (
    <AuthProvider value={{ authState, login, logout, hasPermission, switchRole }}>
      <AppContent />
    </AuthProvider>
  );
};

export default App;