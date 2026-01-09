import React, { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { LoginView } from './components/LoginView';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  if (!isAuthenticated) {
    return <LoginView onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <div className="antialiased text-gray-900 bg-background min-h-screen">
      <Dashboard onLogout={() => setIsAuthenticated(false)} />
    </div>
  );
}

export default App;