import React, { useState } from 'react';
import { Wand2, Download, Share2, Copy, Image, Type, Palette } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export function MarketingTab() {
  const { t } = useLanguage();
  const [selectedTemplate, setSelectedTemplate] = useState('poster');
  const [generatedContent, setGeneratedContent] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const templates = [
    { id: 'poster', name: t('marketing.poster'), icon: Image },
    { id: 'whatsapp', name: t('marketing.whatsapp'), icon: Type },
    { id: 'social', name: 'Social Media Post', icon: Share2 }
  ];

  const samplePosters = [
    {
      title: '🥬 SUKUMA WIKI FRESH! 🥬',
      content: 'Sukuma wiki safi kutoka shambani!\n\n💰 Bei: KES 50 tu!\n📍 Mahali: Kwa Mama Grace\n⏰ Wakati: 6am - 8pm\n\n#SukumaWiki #Fresh #Affordable',
      style: 'bg-gradient-to-br from-green-400 to-emerald-600 text-white'
    },
    {
      title: '🍖 NYAMA HALALI! 🍖',
      content: 'Nyama safi ya ng\'ombe!\n\n💰 Bei nzuri: KES 800/kg\n🥩 Fresh kutoka kwa mfugaji\n📞 Piga: 0712345678\n\n#Nyama #Halali #Quality',
      style: 'bg-gradient-to-br from-red-400 to-pink-600 text-white'
    }
  ];

  const handleGenerate = () => {
    setIsGenerating(true);
    // Simulate AI generation
    setTimeout(() => {
      if (selectedTemplate === 'poster') {
        setGeneratedContent('🌽 MAHINDI TAMU! 🌽\n\nMahindi mazuri kutoka shambani!\n\n💰 Bei: KES 120 tu!\n📍 Kwa Mama Grace\n⏰ Kila siku 7am-7pm\n\n#Mahindi #Fresh #Tamu');
      } else if (selectedTemplate === 'whatsapp') {
        setGeneratedContent('Habari za asubuhi! 🌅\n\nNina mahindi mazuri leo - tamu na fresh kutoka shambani. Bei ni KES 120 tu!\n\nKama unahitaji, nipigie 📞 au uje direct.\n\nAsante! 🙏');
      } else {
        setGeneratedContent('Fresh corn available today! 🌽\n\nSweet and fresh from the farm\nOnly KES 120\n\nDM for orders 📱\n\n#FreshCorn #LocalFarm #QualityProduce');
      }
      setIsGenerating(false);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">{t('marketing.title')}</h2>
          <p className="text-gray-600">{t('marketing.subtitle')}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Template Selection */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">{t('marketing.choose.type')}</h3>
            <div className="space-y-3">
              {templates.map((template) => {
                const Icon = template.icon;
                return (
                  <button
                    key={template.id}
                    onClick={() => setSelectedTemplate(template.id)}
                    className={`w-full flex items-center space-x-3 p-4 rounded-lg border-2 transition-all duration-200 ${
                      selectedTemplate === template.id
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{template.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Product Input */}
          <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">{t('marketing.product.info')}</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">{t('marketing.product.name')}</label>
                <input
                  type="text"
                  placeholder="Mfano: Sukuma Wiki"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">{t('marketing.price')}</label>
                <input
                  type="text"
                  placeholder="Mfano: KES 50"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">{t('marketing.description')}</label>
                <textarea
                  placeholder="Mfano: Fresh kutoka shambani, quality nzuri"
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                />
              </div>
              <button
                onClick={handleGenerate}
                disabled={isGenerating}
                className="w-full flex items-center justify-center space-x-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-blue-500 text-white rounded-lg hover:from-emerald-600 hover:to-blue-600 transition-all duration-200 disabled:opacity-50"
              >
                <Wand2 className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
                <span>{isGenerating ? t('marketing.generating') : t('marketing.generate')}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Generated Content */}
        <div className="space-y-6">
          {generatedContent ? (
            <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">{t('marketing.your.ad')}</h3>
                <div className="flex items-center space-x-2">
                  <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors duration-150">
                    <Copy className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors duration-150">
                    <Download className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors duration-150">
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              {selectedTemplate === 'poster' ? (
                <div className="bg-gradient-to-br from-amber-400 to-orange-600 text-white p-6 rounded-lg text-center">
                  <pre className="whitespace-pre-wrap font-medium text-lg leading-relaxed">{generatedContent}</pre>
                </div>
              ) : (
                <div className="bg-gray-50 p-4 rounded-lg">
                  <pre className="whitespace-pre-wrap text-gray-800 leading-relaxed">{generatedContent}</pre>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">{t('marketing.examples')}</h3>
              <div className="space-y-4">
                {samplePosters.map((poster, index) => (
                  <div key={index} className={`p-4 rounded-lg ${poster.style}`}>
                    <pre className="whitespace-pre-wrap font-medium text-sm leading-relaxed">{poster.content}</pre>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tips */}
          <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
            <h3 className="text-lg font-semibold text-blue-900 mb-3">Vidokezo vya Uuzaji</h3>
            <ul className="space-y-2 text-blue-800">
              <li className="flex items-start space-x-2">
                <CheckCircle className="w-4 h-4 mt-0.5 text-blue-600" />
                <span className="text-sm">Tumia picha za bidhaa zako za kweli</span>
              </li>
              <li className="flex items-start space-x-2">
                <CheckCircle className="w-4 h-4 mt-0.5 text-blue-600" />
                <span className="text-sm">Weka bei wazi na mahali pa kukutana</span>
              </li>
              <li className="flex items-start space-x-2">
                <CheckCircle className="w-4 h-4 mt-0.5 text-blue-600" />
                <span className="text-sm">Tumia lugha rahisi inayoeleweka</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}