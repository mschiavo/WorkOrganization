import React, { useState } from 'react';
import { AuthProvider, useAuth } from './services/supabase/authContext';
import { WorkOrganizerProvider } from './context/WorkOrganizerContext';
import { Header } from './components/Header/Header';
import { LayoutContainer } from './layouts/LayoutContainer';
import { SettingsModal } from './features/settings/SettingsModal';
import { AuthModal } from './features/auth/AuthModal';

const AppContent: React.FC = () => {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  return (
    <div className="app-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenAuth={() => setIsAuthOpen(true)}
      />

      <div style={{ flex: 1 }}>
        <LayoutContainer />
      </div>

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />
    </div>
  );
};

const AuthAwareWorkOrganizer: React.FC = () => {
  const { loading } = useAuth();

  if (loading) {
    return (
      <div
        data-testid="session-loading"
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'var(--bg-primary, #0b132b)',
          color: 'var(--text-primary, #f8fafc)',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '6px' }}>WorkOrganizer</div>
          <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>Verifica sessione in corso...</div>
        </div>
      </div>
    );
  }

  return (
    <WorkOrganizerProvider>
      <AppContent />
    </WorkOrganizerProvider>
  );
};

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <AuthAwareWorkOrganizer />
    </AuthProvider>
  );
};

export default App;
