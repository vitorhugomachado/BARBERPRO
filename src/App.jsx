import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Clients from './pages/Clients';
import Scheduler from './pages/Scheduler';
import LoginPage from './pages/LoginPage';
import PublicBooking from './pages/PublicBooking';
import Finance from './pages/Finance';
import Users from './pages/Users';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [user, setUser] = useState(null);
  const [viewMode, setViewMode] = useState('public'); // 'public' or 'admin'

  const handleLogin = (userData) => {
    setUser(userData);
    setViewMode('admin');
  };

  const handleLogout = () => {
    setUser(null);
    setViewMode('public');
  };

  if (viewMode === 'public') {
    return (
      <>
        <PublicBooking />
        <button 
          onClick={() => setViewMode('login')} 
          style={{ 
            position: 'fixed', 
            bottom: '20px', 
            right: '20px', 
            background: '#000', 
            color: '#fff', 
            padding: '10px 20px', 
            borderRadius: '20px',
            fontSize: '0.8rem',
            fontWeight: 600,
            cursor: 'pointer',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
          }}
        >
          Área do Profissional
        </button>
      </>
    );
  }

  if (viewMode === 'login') {
    return <LoginPage onLogin={handleLogin} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'clients':
        return <Clients />;
      case 'scheduler':
        return <Scheduler />;
      case 'finance':
        return <Finance />;
      case 'users':
        return <Users />;
      case 'settings':
        return (
          <div className="glass-card" style={{ padding: '2rem' }}>
            <h1 style={{ marginBottom: '1rem' }}>Configurações</h1>
            <p style={{ color: 'var(--text-secondary)' }}>Personalize seu perfil e as configurações do estabelecimento.</p>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="layout">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="main-content">
        <header style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '20px', marginBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '32px', height: '32px', background: '#000', color: '#fff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 600 }}>
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <span style={{ fontSize: '0.9rem', fontWeight: 600, textTransform: 'capitalize' }}>{user?.name}</span>
          </div>
          <button className="btn-secondary" onClick={handleLogout} style={{ fontSize: '0.8rem' }}>Sair</button>
        </header>
        {renderContent()}
      </main>
    </div>
  );
}

export default App;
