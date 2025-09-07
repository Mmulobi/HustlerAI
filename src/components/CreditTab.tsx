import React, { useState } from 'react';
import { Shield, TrendingUp, Clock, CheckCircle, AlertTriangle, Star } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export function CreditTab() {
  const { t } = useLanguage();
  const [creditScore] = useState(720);
  const [showLoanOptions, setShowLoanOptions] = useState(false);

  const loanOptions = [
    {
      provider: 'SACCO ya Mama Mboga',
      amount: 'KES 15,000',
      interest: '12% kwa mwaka',
      period: '6 miezi',
      approval: 'Haraka - siku 1',
      requirements: ['Utambulisho', 'Historia ya mauzo'],
      recommended: true
    },
    {
      provider: 'Hustler Fund',
      amount: 'KES 5,000',
      interest: '8% kwa mwaka',
      period: '3 miezi',
      approval: 'Papo hapo',
      requirements: ['Simu ya smartphone'],
      recommended: false
    },
    {
      provider: 'Microfinance Bank',
      amount: 'KES 25,000',
      interest: '15% kwa mwaka',
      period: '12 miezi',
      approval: '3-5 siku',
      requirements: ['Dhamana', 'Mzamini', 'Bank statement'],
      recommended: false
    }
  ];

  const creditFactors = [
    { factor: 'Historia ya Mauzo', score: 85, description: 'Mauzo yako ni mazuri na ya kuaminika' },
    { factor: 'Uongozi wa Fedha', score: 78, description: 'Unajua kutumia pesa vizuri' },
    { factor: 'Muda wa Biashara', score: 65, description: 'Biashara yako ina miaka 2' },
    { factor: 'Wateja Waaminifu', score: 90, description: 'Una wateja wengi wanaorudi' }
  ];

  const getScoreColor = (score: number) => {
    if (score >= 700) return 'text-emerald-600';
    if (score >= 600) return 'text-amber-600';
    return 'text-red-600';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 700) return t('credit.excellent');
    if (score >= 600) return t('credit.good');
    return t('credit.needs.improvement');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">{t('credit.title')}</h2>
          <p className="text-gray-600">{t('credit.subtitle')}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Credit Score */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
            <div className="text-center mb-6">
              <div className="relative w-32 h-32 mx-auto mb-4">
                <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="#e5e7eb"
                    strokeWidth="2"
                  />
                  <path
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="2"
                    strokeDasharray={`${(creditScore / 850) * 100}, 100`}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className={`text-2xl font-bold ${getScoreColor(creditScore)}`}>{creditScore}</div>
                    <div className="text-xs text-gray-500">/ 850</div>
                  </div>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">{t('credit.score')}</h3>
              <p className={`text-sm font-medium ${getScoreColor(creditScore)}`}>{getScoreLabel(creditScore)}</p>
            </div>

            <div className="space-y-3">
              {creditFactors.map((factor, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-700">{factor.factor}</span>
                    <span className="text-sm font-semibold text-gray-900">{factor.score}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-emerald-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${factor.score}%` }}
                    />
                  </div>
                  <p className="text-xs text-gray-500">{factor.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Loan Options */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">{t('credit.eligible.loans')}</h3>
              <button
                onClick={() => setShowLoanOptions(!showLoanOptions)}
                className="px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors duration-200"
              >
                {showLoanOptions ? t('credit.hide') : t('credit.view.loans')}
              </button>
            </div>

            {showLoanOptions && (
              <div className="space-y-4">
                {loanOptions.map((loan, index) => (
                  <div key={index} className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                    loan.recommended 
                      ? 'border-emerald-200 bg-emerald-50' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}>
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="flex items-center space-x-2">
                          <h4 className="font-semibold text-gray-900">{loan.provider}</h4>
                          {loan.recommended && (
                            <span className="px-2 py-1 bg-emerald-100 text-emerald-700 text-xs rounded-full font-medium flex items-center space-x-1">
                              <Star className="w-3 h-3" />
                              <span>{t('credit.recommended')}</span>
                            </span>
                          )}
                        </div>
                        <p className="text-2xl font-bold text-gray-900 mt-1">{loan.amount}</p>
                      </div>
                      <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors duration-200 text-sm">
                        {t('credit.apply.now')}
                      </button>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-gray-500">{t('credit.interest')}</p>
                        <p className="font-medium text-gray-900">{loan.interest}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">{t('credit.period')}</p>
                        <p className="font-medium text-gray-900">{loan.period}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">{t('credit.approval')}</p>
                        <p className="font-medium text-gray-900">{loan.approval}</p>
                      </div>
                    </div>
                    
                    <div className="mt-3 pt-3 border-t border-gray-200">
                      <p className="text-xs text-gray-500 mb-2">{t('credit.requirements')}</p>
                      <div className="flex flex-wrap gap-2">
                        {loan.requirements.map((req, reqIndex) => (
                          <span key={reqIndex} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                            {req}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Credit Building Tips */}
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-6 text-white">
            <h3 className="text-lg font-semibold mb-4">Jinsi ya Kuboresha Credit Score</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 mt-0.5 text-blue-200" />
                <div>
                  <p className="font-medium">Rekodi Mauzo Kila Siku</p>
                  <p className="text-blue-100 text-sm">Tumia app hii kurekodi mauzo yako yote</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 mt-0.5 text-blue-200" />
                <div>
                  <p className="font-medium">Lipa Mikopo Kwa Wakati</p>
                  <p className="text-blue-100 text-sm">Lipa mikopo yako mapema au kwa wakati</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 mt-0.5 text-blue-200" />
                <div>
                  <p className="font-medium">Ongeza Wateja</p>
                  <p className="text-blue-100 text-sm">Wateja wengi wanamaanisha biashara imara</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}