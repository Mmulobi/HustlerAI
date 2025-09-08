import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { BookkeepingTab } from './components/BookkeepingTab';
import { PricingTab } from './components/PricingTab';
import { MarketingTab } from './components/MarketingTab';
import { CreditTab } from './components/CreditTab';
import { AIAssistant } from './components/AIAssistant';
import { HomePage } from './components/HomePage';
import { LoadingScreen } from './components/LoadingScreen';
import { DebugAuth } from './components/DebugAuth';
import { useAuth } from './contexts/AuthContext';
import { LogOut } from 'lucide-react';

export type TabType = 'dashboard' | 'bookkeeping' | 'pricing' | 'marketing' | 'credit';

function App() {
  const { user, isAuthenticated, logout, isLoading } = useAuth();
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [showAI, setShowAI] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'bookkeeping':
        return <BookkeepingTab />;
      case 'pricing':
        return <PricingTab />;
      case 'marketing':
        return <MarketingTab />;
      case 'credit':
        return <CreditTab />;
      default:
        return <Dashboard />;
    }
  };

  // Show loading screen while checking authentication
  if (isLoading) {
    return <LoadingScreen />;
  }

  // Show homepage if not authenticated
  if (!isAuthenticated) {
    return <HomePage onAuthenticate={() => {}} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-blue-50">
      <DebugAuth />
      
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        collapsed={sidebarCollapsed}
        setCollapsed={setSidebarCollapsed}
        user={user}
        onLogout={logout}
      />
      
      <main className={`flex-1 transition-all duration-300 ${
        sidebarCollapsed ? 'ml-16' : 'ml-64'
      }`}>
        <div className="p-6 lg:p-8">
          {renderContent()}
        </div>
      </main>

      <AIAssistant isOpen={showAI} onToggle={() => setShowAI(!showAI)} />
      
      {/* Floating AI Button */}
      <button
        onClick={() => setShowAI(!showAI)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-emerald-500 to-blue-500 text-white rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 flex items-center justify-center z-40"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      </button>
    </div>
  );
}

export default App;