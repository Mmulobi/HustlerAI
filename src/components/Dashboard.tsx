import React from 'react';
import { TrendingUp, TrendingDown, DollarSign, Users, Calendar, ArrowUpRight, Zap, Target, Lightbulb } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export function Dashboard() {
  const { t } = useLanguage();

  const stats = [
    {
      title: t('dashboard.today.sales'),
      value: 'KES 3,450',
      change: '+12%',
      trend: 'up',
      icon: DollarSign,
      color: 'emerald'
    },
    {
      title: t('dashboard.customers'),
      value: '24',
      change: '+3',
      trend: 'up',
      icon: Users,
      color: 'blue'
    },
    {
      title: t('dashboard.products'),
      value: '8',
      change: '-2',
      trend: 'down',
      icon: TrendingDown,
      color: 'amber'
    },
    {
      title: t('dashboard.week'),
      value: 'KES 18,200',
      change: '+8%',
      trend: 'up',
      icon: Calendar,
      color: 'purple'
    }
  ];

  const recentTransactions = [
    { item: 'Sukuma Wiki', amount: 'KES 50', time: '2 dakika zilizopita', customer: 'Mama Jane' },
    { item: 'Nyama ya Ng\'ombe', amount: 'KES 800', time: '15 dakika zilizopita', customer: 'Bwana Paul' },
    { item: 'Mahindi', amount: 'KES 120', time: '1 saa iliyopita', customer: 'Dada Mary' },
    { item: 'Viazi', amount: 'KES 200', time: '2 masaa yaliyopita', customer: 'Kaka John' }
  ];

  const aiInsights = [
    {
      icon: TrendingUp,
      title: 'Mauzo Yamepanda',
      description: 'Sukuma wiki ni bidhaa yako bora wiki hii. Ongeza stock!',
      action: 'Ona Bei za Soko',
      color: 'emerald'
    },
    {
      icon: Target,
      title: 'Wateja Wapya',
      description: 'Unaweza kupata wateja 5 zaidi ukitumia WhatsApp marketing.',
      action: 'Tengeneza Tangazo',
      color: 'blue'
    },
    {
      icon: Lightbulb,
      title: 'Mkopo Unapatikana',
      description: 'Credit score yako ni 720. Unastahili mkopo wa KES 15,000.',
      action: 'Angalia Mikopo',
      color: 'purple'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-emerald-500 to-blue-500 rounded-2xl p-6 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-12 -translate-x-12" />
        <div className="relative">
          <h2 className="text-2xl font-bold mb-2">{t('dashboard.welcome')}</h2>
          <p className="text-emerald-100 mb-4">{t('dashboard.subtitle')}</p>
          <div className="flex items-center space-x-2 text-emerald-100">
            <TrendingUp className="w-4 h-4" />
            <span className="text-sm">{t('dashboard.sales.up')}</span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          const colorClasses = {
            emerald: 'bg-emerald-50 text-emerald-600 border-emerald-200',
            blue: 'bg-blue-50 text-blue-600 border-blue-200',
            amber: 'bg-amber-50 text-amber-600 border-amber-200',
            purple: 'bg-purple-50 text-purple-600 border-purple-200'
          };

          return (
            <div key={index} className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200 group">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center border transition-transform duration-200 group-hover:scale-110 ${colorClasses[stat.color as keyof typeof colorClasses]}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className={`flex items-center space-x-1 text-sm ${stat.trend === 'up' ? 'text-emerald-600' : 'text-red-500'}`}>
                  {stat.trend === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                  <span className="font-medium">{stat.change}</span>
                </div>
              </div>
              <h3 className="text-gray-600 text-sm font-medium mb-1">{stat.title}</h3>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* AI Insights */}
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center space-x-2 mb-4">
            <Zap className="w-5 h-5 text-emerald-600" />
            <h3 className="text-lg font-semibold text-gray-900">{t('dashboard.ai.insights')}</h3>
          </div>
          <div className="space-y-4">
            {aiInsights.map((insight, index) => {
              const Icon = insight.icon;
              const colorClasses = {
                emerald: 'bg-emerald-50 text-emerald-600 border-emerald-200',
                blue: 'bg-blue-50 text-blue-600 border-blue-200',
                purple: 'bg-purple-50 text-purple-600 border-purple-200'
              };

              return (
                <div key={index} className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-150">
                  <div className="flex items-start space-x-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center border ${colorClasses[insight.color as keyof typeof colorClasses]}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900 mb-1">{insight.title}</h4>
                      <p className="text-sm text-gray-600 mb-2">{insight.description}</p>
                      <button className="text-xs text-emerald-600 hover:text-emerald-700 font-medium">
                        {insight.action} →
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="lg:col-span-2 bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">{t('dashboard.recent.sales')}</h3>
            <button className="text-emerald-600 hover:text-emerald-700 text-sm font-medium flex items-center space-x-1 transition-colors duration-150">
              <span>{t('dashboard.view.all')}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-3">
            {recentTransactions.map((transaction, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-all duration-150 group">
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900 group-hover:text-emerald-600 transition-colors duration-150">{transaction.item}</h4>
                  <p className="text-sm text-gray-500">{transaction.customer} • {transaction.time}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-emerald-600">{transaction.amount}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}