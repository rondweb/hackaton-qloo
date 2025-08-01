import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { Home } from './pages/Home';
import { Dashboard } from './pages/Dashboard';
import { CaseSelection } from './pages/CaseSelection';
import { SimulationConfig } from './pages/SimulationConfig';
import { SimulationResults } from './pages/SimulationResults';
import { Toaster } from './components/ui/Toaster';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/dashboard" element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              } />
              <Route path="/cases" element={
                <ProtectedRoute>
                  <CaseSelection />
                </ProtectedRoute>
              } />
              <Route path="/simulate/:caseType" element={
                <ProtectedRoute>
                  <SimulationConfig />
                </ProtectedRoute>
              } />
              <Route path="/results/:simulationId" element={
                <ProtectedRoute>
                  <SimulationResults />
                </ProtectedRoute>
              } />
            </Routes>
          </main>
          <Footer />
          <Toaster />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;