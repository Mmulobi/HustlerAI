import React, { useState } from 'react';
import { Plus, Mic, MessageSquare, Download, Filter } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export function BookkeepingTab() {
  const { t } = useLanguage();
  const [isRecording, setIsRecording] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('leo');

  const transactions = [
    { id: 1, type: 'sale', item: 'Sukuma Wiki', amount: 50, customer: 'Mama Jane', time: '09:30', method: 'voice' },
    { id: 2, type: 'sale', item: 'Nyama ya Ng\'ombe', amount: 800, customer: 'Bwana Paul', time: '10:15', method: 'sms' },
    { id: 3, type: 'expense', item: 'Nauli ya Boda', amount: 100, customer: '', time: '11:00', method: 'manual' },
    { id: 4, type: 'sale', item: 'Mahindi', amount: 120, customer: 'Dada Mary', time: '12:30', method: 'whatsapp' },
    { id: 5, type: 'sale', item: 'Viazi', amount: 200, customer: 'Kaka John', time: '14:00', method: 'voice' }
  ];

  const filters = [
    { id: 'leo', label: 'Leo' },
    { id: 'wiki', label: 'Wiki Hii' },
    { id: 'mwezi', label: 'Mwezi Huu' }
  ];

  const totalSales = transactions.filter(t => t.type === 'sale').reduce((sum, t) => sum + t.amount, 0);
  const totalExpenses = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
  const profit = totalSales - totalExpenses;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">{t('bookkeeping.title')}</h2>
          <p className="text-gray-600">{t('bookkeeping.subtitle')}</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <select 
            value={selectedFilter}
            onChange={(e) => setSelectedFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
          >
            {filters.map(filter => (
              <option key={filter.id} value={filter.id}>{filter.label}</option>
            ))}
          </select>
          
          <button className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors duration-200">
            <Download className="w-4 h-4" />
            <span>{t('common.export')}</span>
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <h3 className="text-sm font-medium text-gray-600 mb-2">{t('bookkeeping.total.sales')}</h3>
          <p className="text-2xl font-bold text-emerald-600">KES {totalSales.toLocaleString()}</p>
        </div>
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <h3 className="text-sm font-medium text-gray-600 mb-2">{t('bookkeeping.expenses')}</h3>
          <p className="text-2xl font-bold text-red-500">KES {totalExpenses.toLocaleString()}</p>
        </div>
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <h3 className="text-sm font-medium text-gray-600 mb-2">{t('bookkeeping.profit')}</h3>
          <p className="text-2xl font-bold text-blue-600">KES {profit.toLocaleString()}</p>
        </div>
      </div>

      {/* Quick Entry */}
      <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">{t('bookkeeping.quick.entry')}</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            onClick={() => setIsRecording(!isRecording)}
            className={`flex items-center justify-center space-x-3 p-4 rounded-lg border-2 border-dashed transition-all duration-200 ${
              isRecording 
                ? 'border-red-300 bg-red-50 text-red-600' 
                : 'border-emerald-300 bg-emerald-50 text-emerald-600 hover:bg-emerald-100'
            }`}
          >
            <Mic className={`w-5 h-5 ${isRecording ? 'animate-pulse' : ''}`} />
            <span className="font-medium">
              {isRecording ? t('bookkeeping.listening') : t('bookkeeping.voice.sales')}
            </span>
          </button>

          <button className="flex items-center justify-center space-x-3 p-4 rounded-lg border-2 border-dashed border-blue-300 bg-blue-50 text-blue-600 hover:bg-blue-100 transition-all duration-200">
            <MessageSquare className="w-5 h-5" />
            <span className="font-medium">WhatsApp</span>
          </button>

          <button className="flex items-center justify-center space-x-3 p-4 rounded-lg border-2 border-dashed border-purple-300 bg-purple-50 text-purple-600 hover:bg-purple-100 transition-all duration-200">
            <Plus className="w-5 h-5" />
            <span className="font-medium">Andika Mwenyewe</span>
          </button>
        </div>
      </div>

      {/* Transactions List */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900">{t('bookkeeping.today.activities')}</h3>
        </div>
        <div className="divide-y divide-gray-100">
          {transactions.map((transaction) => (
            <div key={transaction.id} className="p-6 hover:bg-gray-50 transition-colors duration-150">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${
                      transaction.type === 'sale' ? 'bg-emerald-500' : 'bg-red-500'
                    }`} />
                    <h4 className="font-medium text-gray-900">{transaction.item}</h4>
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      transaction.method === 'voice' ? 'bg-emerald-100 text-emerald-700' :
                      transaction.method === 'sms' ? 'bg-blue-100 text-blue-700' :
                      transaction.method === 'whatsapp' ? 'bg-green-100 text-green-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {transaction.method === 'voice' ? 'Sauti' :
                       transaction.method === 'sms' ? 'SMS' :
                       transaction.method === 'whatsapp' ? 'WhatsApp' : 'Manual'}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">
                    {transaction.customer && `${transaction.customer} • `}{transaction.time}
                  </p>
                </div>
                <div className="text-right">
                  <p className={`font-semibold ${
                    transaction.type === 'sale' ? 'text-emerald-600' : 'text-red-500'
                  }`}>
                    {transaction.type === 'sale' ? '+' : '-'}KES {transaction.amount}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}