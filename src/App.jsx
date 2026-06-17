import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext';
import { Sidebar } from './components/Sidebar';
import { Navbar } from './components/Navbar';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { Portfolio } from './pages/Portfolio';
import { Analysis } from './pages/Analysis';
import { Transactions } from './pages/Transactions';
import { Profile } from './pages/Profile';

// Protected Route Wrapper
const MainLayout = ({ children }) => {
  const { isLoggedIn } = usePortfolio();

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen w-full relative overflow-hidden flex flex-col md:flex-row bg-[#0b0f19] dark:bg-[#0b0f19] light:bg-slate-100 transition-colors duration-500">
      
      {/* Dynamic Background Glow Orbs (Global Visuals) */}
      <div className="bg-glow-orb w-[500px] h-[500px] bg-brand-indigo top-[-5%] left-[-5%] animate-float-slow" />
      <div className="bg-glow-orb w-[500px] h-[500px] bg-brand-violet bottom-[-5%] right-[-5%] animate-float-medium" />
      <div className="bg-glow-orb w-[400px] h-[400px] bg-brand-cyan top-[25%] left-[40%] opacity-[0.05]" />

      {/* Navigation Layout */}
      <Sidebar />
      
      <div className="flex-1 flex flex-col min-h-screen max-h-screen overflow-hidden z-10">
        <Navbar />
        
        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto px-6 py-2 md:py-6 no-scrollbar">
          <div className="max-w-6xl mx-auto w-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

// Login Route Wrapper
const LoginRoute = () => {
  const { isLoggedIn } = usePortfolio();

  if (isLoggedIn) {
    return <Navigate to="/" replace />;
  }

  return <Login />;
};

function AppContent() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth Route */}
        <Route path="/login" element={<LoginRoute />} />

        {/* Protected Dashboard/App Routes */}
        <Route path="/" element={<MainLayout><Dashboard /></MainLayout>} />
        <Route path="/portfolio" element={<MainLayout><Portfolio /></MainLayout>} />
        <Route path="/analysis" element={<MainLayout><Analysis /></MainLayout>} />
        <Route path="/transactions" element={<MainLayout><Transactions /></MainLayout>} />
        <Route path="/profile" element={<MainLayout><Profile /></MainLayout>} />

        {/* Catch-all redirect */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default function App() {
  return (
    <PortfolioProvider>
      <AppContent />
    </PortfolioProvider>
  );
}
