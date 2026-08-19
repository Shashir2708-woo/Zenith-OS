import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { SystemProvider } from './context/SystemContext';
import { MemoryProvider } from './context/MemoryContext';
import { ChatProvider } from './context/ChatContext';
import { AcademicProvider } from './context/AcademicContext';

import { AppLayout } from './components/layout/AppLayout';
import { Dashboard } from './pages/Dashboard';
import { AICore } from './pages/AICore';
import { ChatHistory } from './pages/ChatHistory';
import { MemoryVault } from './pages/MemoryVault';
import { AcademicHub } from './pages/AcademicHub';
import { Goals } from './pages/Goals';
import { Projects } from './pages/Projects';
import { DailyBriefing } from './pages/DailyBriefing';
import { Analytics } from './pages/Analytics';
import { AnimeRecovery } from './pages/AnimeRecovery';
import { Settings } from './pages/Settings';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { Onboarding } from './pages/Onboarding';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading, isOnboarded } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen bg-clay-bg flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-full border-3 border-indigo-600 border-t-transparent animate-spin" />
          <p className="text-xs font-mono font-bold text-indigo-600 tracking-wider">
            SYNCHRONIZING ZENITH OS...
          </p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  // Redirect to Onboarding if profile is not completed
  if (!isOnboarded && location.pathname !== '/onboarding') {
    return <Navigate to="/onboarding" replace />;
  }

  return <>{children}</>;
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <SystemProvider>
          <MemoryProvider>
            <ChatProvider>
              <AcademicProvider>
                <Routes>
                  {/* Public Auth Routes */}
                  <Route path="/login" element={<Login />} />
                  <Route path="/signup" element={<Signup />} />

                  {/* Mandatory Onboarding Route */}
                  <Route
                    path="/onboarding"
                    element={
                      <ProtectedRoute>
                        <Onboarding />
                      </ProtectedRoute>
                    }
                  />

                  {/* Protected Application Routes */}
                  <Route
                    path="/"
                    element={
                      <ProtectedRoute>
                        <AppLayout />
                      </ProtectedRoute>
                    }
                  >
                    <Route index element={<Navigate to="/dashboard" replace />} />
                    <Route path="dashboard" element={<Dashboard />} />
                    <Route path="ai" element={<AICore />} />
                    <Route path="chat" element={<ChatHistory />} />
                    <Route path="memory" element={<MemoryVault />} />
                    <Route path="goals" element={<Goals />} />
                    <Route path="study" element={<AcademicHub />} />
                    <Route path="projects" element={<Projects />} />
                    <Route path="daily" element={<DailyBriefing />} />
                    <Route path="analytics" element={<Analytics />} />
                    <Route path="anime" element={<AnimeRecovery />} />
                    <Route path="settings" element={<Settings />} />
                  </Route>

                  {/* Fallback */}
                  <Route path="*" element={<Navigate to="/dashboard" replace />} />
                </Routes>
              </AcademicProvider>
            </ChatProvider>
          </MemoryProvider>
        </SystemProvider>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;
