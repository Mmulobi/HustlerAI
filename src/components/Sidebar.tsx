import React from 'react';
import { TabType } from '../App';
import { BarChart3, Calculator, TrendingUp, Megaphone, CreditCard, Home, Languages, Menu, X, LogOut } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { User } from '../contexts/AuthContext';

interface SidebarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
  user: User | null;
  onLogout: () => void;
}

export function Sidebar({ activeTab, setActiveTab, collapsed, setCollapsed, user, onLogout }: SidebarProps) {
  const { language, setLanguage, t } = useLanguage();

  const tabs = [
    { id: 'dashboard' as TabType, label: t('nav.dashboard'), icon: Home },
    { id: 'bookkeeping' as TabType, label: t('nav.bookkeeping'), icon: Calculator },
    { id: 'pricing' as TabType, label: t('nav.pricing'), icon: TrendingUp },
    { id: 'marketing' as TabType, label: t('nav.marketing'), icon: Megaphone },
    { id: 'credit' as TabType, label: t('nav.credit'), icon: CreditCard },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {!collapsed && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setCollapsed(true)}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed left-0 top-0 h-full bg-white/95 backdrop-blur-md border-r border-gray-200 shadow-xl z-50 transition-all duration-300 ${
        collapsed ? 'w-16' : 'w-64'
      }`}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              {!collapsed && (
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-xl flex items-center justify-center">
                    <BarChart3 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-xl font-bold text-gray-900">{t('app.name')}</h1>
                    <p className="text-xs text-gray-500">{t('app.tagline')}</p>
                  </div>
                </div>
              )}
              
              <button
                onClick={() => setCollapsed(!collapsed)}
                className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-all duration-200"
              >
                {collapsed ? <Menu className="w-5 h-5" /> : <X className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-emerald-500 to-blue-500 text-white shadow-lg'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                  title={collapsed ? tab.label : undefined}
                >
                  <Icon className={`w-5 h-5 ${collapsed ? 'mx-auto' : ''} ${
                    activeTab === tab.id ? 'text-white' : 'text-gray-500 group-hover:text-gray-700'
                  }`} />
                  {!collapsed && (
                    <span className="font-medium">{tab.label}</span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Language Toggle */}
          <div className="p-4 border-t border-gray-200">
            <button
              onClick={() => setLanguage(language === 'en' ? 'sw' : 'en')}
              className={`w-full flex items-center space-x-3 px-4 py-3 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-all duration-200 ${
                collapsed ? 'justify-center' : ''
              }`}
              title={collapsed ? (language === 'en' ? 'Kiswahili' : 'English') : undefined}
            >
              <Languages className="w-5 h-5 text-gray-500" />
              {!collapsed && (
                <div className="flex flex-col items-start">
                  <span className="text-sm font-medium">
                    {language === 'en' ? 'Switch to Kiswahili' : 'Badili kuwa English'}
                  </span>
                  <span className="text-xs text-gray-400">
                    {language === 'en' ? 'Currently: English' : 'Sasa: Kiswahili'}
                  </span>
                </div>
              )}
            </button>
          </div>

          {/* User Profile Section */}
          <div className="p-4 border-t border-gray-200">
            <div className={`flex items-center space-x-3 ${collapsed ? 'justify-center' : ''}`}>
              <div className="w-10 h-10 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">
                  {user?.name ? user.name.split(' ').map(n => n[0]).join('').toUpperCase() : 'U'}
                </span>
              </div>
              {!collapsed && (
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{user?.name || 'User'}</p>
                  <p className="text-xs text-gray-500">{user?.email || 'user@example.com'}</p>
                </div>
              )}
              {!collapsed && (
                <button
                  onClick={onLogout}
                  className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Toggle Button */}
      <button
        onClick={() => setCollapsed(false)}
        className={`fixed top-4 left-4 z-40 p-2 bg-white rounded-lg shadow-lg border border-gray-200 lg:hidden transition-all duration-300 ${
          collapsed ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <Menu className="w-5 h-5 text-gray-600" />
      </button>
    </>
  );
}