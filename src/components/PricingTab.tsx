import React, { useState } from 'react';
import { Search, TrendingUp, AlertCircle, CheckCircle, Zap } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export function PricingTab() {
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState('sukuma-wiki');

  const products = [
    {
      id: 'sukuma-wiki',
      name: 'Sukuma Wiki',
      currentPrice: 'KES 40-60',
      suggestedPrice: 'KES 55',
      trend: 'up',
      confidence: 'high',
      reason: 'Mvua imenyesha, bei zimepanda sokoni',
      marketData: {
        wholesale: 'KES 35',
        retail: 'KES 50-70',
        season: 'Joto - bei za juu'
      }
    },
    {
      id: 'nyama',
      name: 'Nyama ya Ng\'ombe',
      currentPrice: 'KES 700-900',
      suggestedPrice: 'KES 820',
      trend: 'stable',
      confidence: 'medium',
      reason: 'Bei imara, hakuna mabadiliko makubwa',
      marketData: {
        wholesale: 'KES 650',
        retail: 'KES 800-950',
        season: 'Kawaida'
      }
    },
    {
      id: 'mahindi',
      name: 'Mahindi',
      currentPrice: 'KES 100-150',
      suggestedPrice: 'KES 130',
      trend: 'down',
      confidence: 'high',
      reason: 'Mavuno mapya yameingia sokoni',
      marketData: {
        wholesale: 'KES 80',
        retail: 'KES 120-160',
        season: 'Mavuno - bei za chini'
      }
    }
  ];

  const selectedProductData = products.find(p => p.id === selectedProduct) || products[0];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">{t('pricing.title')}</h2>
          <p className="text-gray-600">{t('pricing.subtitle')}</p>
        </div>
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder={t('pricing.search')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 w-full md:w-64"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Product List */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-gray-100">
           <h3 className="font-semibold text-gray-900">{t('pricing.your.products')}</h3>
          </div>
          <div className="divide-y divide-gray-100">
            {products.map((product) => (
              <button
                key={product.id}
                onClick={() => setSelectedProduct(product.id)}
                className={`w-full p-4 text-left hover:bg-gray-50 transition-colors duration-150 ${
                  selectedProduct === product.id ? 'bg-emerald-50 border-r-4 border-emerald-500' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-gray-900">{product.name}</h4>
                    <p className="text-sm text-gray-500">{product.currentPrice}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    {product.trend === 'up' && <TrendingUp className="w-4 h-4 text-emerald-500" />}
                    {product.trend === 'down' && <TrendingUp className="w-4 h-4 text-red-500 rotate-180" />}
                    {product.trend === 'stable' && <div className="w-4 h-4 bg-gray-400 rounded-full" />}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Pricing Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* AI Recommendation */}
          <div className="bg-gradient-to-r from-emerald-500 to-blue-500 rounded-xl p-6 text-white">
            <div className="flex items-center space-x-3 mb-4">
              <Zap className="w-6 h-6" />
              <h3 className="text-lg font-semibold">{t('pricing.ai.recommendation')}</h3>
            </div>
            <div className="space-y-3">
              <div>
                <p className="text-emerald-100 text-sm">{t('pricing.suggested.price')} {selectedProductData.name}:</p>
                <p className="text-3xl font-bold">{selectedProductData.suggestedPrice}</p>
              </div>
              <div className="flex items-center space-x-2">
                {selectedProductData.confidence === 'high' ? (
                  <CheckCircle className="w-4 h-4 text-emerald-200" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-amber-200" />
                )}
                <span className="text-emerald-100 text-sm">
                  {t('pricing.confidence')}: {selectedProductData.confidence === 'high' ? t('pricing.high') : t('pricing.medium')}
                </span>
              </div>
              <p className="text-emerald-100 text-sm">{selectedProductData.reason}</p>
            </div>
          </div>

          {/* Market Data */}
          <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">{t('pricing.market.data')}</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="text-sm font-medium text-blue-700 mb-1">{t('pricing.wholesale')}</h4>
                <p className="text-lg font-semibold text-blue-900">{selectedProductData.marketData.wholesale}</p>
              </div>
              <div className="p-4 bg-emerald-50 rounded-lg">
                <h4 className="text-sm font-medium text-emerald-700 mb-1">{t('pricing.retail')}</h4>
                <p className="text-lg font-semibold text-emerald-900">{selectedProductData.marketData.retail}</p>
              </div>
              <div className="p-4 bg-amber-50 rounded-lg">
                <h4 className="text-sm font-medium text-amber-700 mb-1">{t('pricing.season')}</h4>
                <p className="text-lg font-semibold text-amber-900">{selectedProductData.marketData.season}</p>
              </div>
            </div>
          </div>

          {/* Voice Input */}
          <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Uliza AI Kuhusu Bei</h3>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setIsRecording(!isRecording)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                  isRecording
                    ? 'bg-red-500 text-white hover:bg-red-600'
                    : 'bg-emerald-500 text-white hover:bg-emerald-600'
                }`}
              >
                <Mic className={`w-4 h-4 ${isRecording ? 'animate-pulse' : ''}`} />
                <span>{isRecording ? 'Acha Kurekodi' : 'Anza Kuongea'}</span>
              </button>
              <p className="text-gray-600 text-sm">
                {isRecording 
                  ? 'Sema kitu kama: "Bei gani ya sukuma wiki leo?"'
                  : 'Bonyeza kuuliza AI kuhusu bei za bidhaa'
                }
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}