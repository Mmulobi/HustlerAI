import React, { useState } from 'react';
import { SignIn } from './SignIn';
import { SignUp } from './SignUp';
import { BarChart3, Sparkles, Users, TrendingUp, Shield, Zap, ArrowRight, Star, CheckCircle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface HomePageProps {
  onAuthenticate: (user: { name: string; email: string }) => void;
}

export function HomePage({ onAuthenticate }: HomePageProps) {
  const { signIn, signUp, isLoading } = useAuth();
  const [isSignUp, setIsSignUp] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const handleSignIn = async (email: string, password: string) => {
    setAuthError(null);
    const { error } = await signIn({ email, password });
    if (error) {
      setAuthError(error);
    } else {
      onAuthenticate({ name: '', email: '' }); // This will be handled by AuthContext
    }
  };

  const handleSignUp = async (name: string, email: string, password: string, businessName?: string, businessType?: string, phoneNumber?: string, location?: string) => {
    setAuthError(null);
    const { error } = await signUp({ 
      email, 
      password, 
      fullName: name,
      businessName,
      businessType,
      phoneNumber,
      location
    });
    if (error) {
      setAuthError(error);
    } else {
      onAuthenticate({ name: '', email: '' }); // This will be handled by AuthContext
    }
  };

  const features = [
    {
      icon: BarChart3,
      title: 'Smart Bookkeeping',
      description: 'AI-powered accounting that tracks your sales, expenses, and profits automatically.',
      color: 'emerald'
    },
    {
      icon: TrendingUp,
      title: 'Price Intelligence',
      description: 'Get real-time market prices and AI recommendations for optimal pricing strategies.',
      color: 'blue'
    },
    {
      icon: Users,
      title: 'Marketing Assistant',
      description: 'Create compelling ads and WhatsApp messages to attract more customers.',
      color: 'purple'
    },
    {
      icon: Shield,
      title: 'Credit Management',
      description: 'Build your credit score and access business loans with personalized recommendations.',
      color: 'amber'
    }
  ];

  const testimonials = [
    {
      name: 'Mama Grace',
      business: 'Vegetable Vendor',
      content: 'HustleAI has transformed my business! I can now track everything and get loans easily.',
      rating: 5
    },
    {
      name: 'Bwana Paul',
      business: 'Small Shop Owner',
      content: 'The AI assistant helps me price my products perfectly. Sales have increased by 40%!',
      rating: 5
    },
    {
      name: 'Dada Mary',
      business: 'Market Trader',
      content: 'Voice input makes everything so easy. I can record sales even while serving customers.',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-blue-50">
      {/* Header */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-blue-500/10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-xl flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">HustleAI</h1>
                <p className="text-sm text-gray-600">Your Business Assistant</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button className="text-gray-600 hover:text-gray-900 font-medium transition-colors duration-200">
                Features
              </button>
              <button className="text-gray-600 hover:text-gray-900 font-medium transition-colors duration-200">
                Pricing
              </button>
              <button className="text-gray-600 hover:text-gray-900 font-medium transition-colors duration-200">
                About
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 to-blue-500/5" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center space-x-2 px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium">
                  <Sparkles className="w-4 h-4" />
                  <span>AI-Powered Business Management</span>
                </div>
                <h2 className="text-5xl font-bold text-gray-900 leading-tight">
                  Grow Your Business with{' '}
                  <span className="bg-gradient-to-r from-emerald-500 to-blue-500 bg-clip-text text-transparent">
                    AI Intelligence
                  </span>
                </h2>
                <p className="text-xl text-gray-600 leading-relaxed">
                  HustleAI helps small business owners in Kenya manage their finances, 
                  optimize pricing, create marketing content, and access credit - all with 
                  the power of artificial intelligence.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => setIsSignUp(true)}
                  className="flex items-center justify-center space-x-2 px-8 py-4 bg-gradient-to-r from-emerald-500 to-blue-500 text-white rounded-xl hover:from-emerald-600 hover:to-blue-600 focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 transform hover:scale-105 transition-all duration-200 font-medium"
                >
                  <span>Start Free Trial</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button className="flex items-center justify-center space-x-2 px-8 py-4 border-2 border-gray-300 text-gray-700 rounded-xl hover:border-gray-400 hover:bg-gray-50 transition-all duration-200 font-medium">
                  <span>Watch Demo</span>
                </button>
              </div>

              <div className="flex items-center space-x-6 text-sm text-gray-600">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                  <span>Free 14-day trial</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                  <span>No credit card required</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                  <span>Cancel anytime</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-100">
                {isSignUp ? (
                  <SignUp 
                    onSignUp={handleSignUp}
                    onSwitchToSignIn={() => setIsSignUp(false)}
                    isLoading={isLoading}
                    error={authError}
                  />
                ) : (
                  <SignIn 
                    onSignIn={handleSignIn}
                    onSwitchToSignUp={() => setIsSignUp(true)}
                    isLoading={isLoading}
                    error={authError}
                  />
                )}
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-emerald-500 rounded-full animate-pulse" />
              <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-blue-500 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-gray-900 mb-4">
              Everything You Need to Succeed
            </h3>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our AI-powered platform provides all the tools small business owners need 
              to manage, grow, and scale their operations effectively.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              const colorClasses = {
                emerald: 'bg-emerald-50 text-emerald-600 border-emerald-200',
                blue: 'bg-blue-50 text-blue-600 border-blue-200',
                purple: 'bg-purple-50 text-purple-600 border-purple-200',
                amber: 'bg-amber-50 text-amber-600 border-amber-200'
              };

              return (
                <div key={index} className="group p-6 bg-white rounded-xl border border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center border mb-4 transition-transform duration-200 group-hover:scale-110 ${colorClasses[feature.color as keyof typeof colorClasses]}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-r from-emerald-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-gray-900 mb-4">
              Loved by Business Owners
            </h3>
            <p className="text-xl text-gray-600">
              See how HustleAI is transforming businesses across Kenya
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">"{testimonial.content}"</p>
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.business}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-emerald-500 to-blue-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-4xl font-bold text-white mb-4">
            Ready to Transform Your Business?
          </h3>
          <p className="text-xl text-emerald-100 mb-8">
            Join thousands of business owners who are already using HustleAI to grow their businesses.
          </p>
          <button
            onClick={() => setIsSignUp(true)}
            className="inline-flex items-center space-x-2 px-8 py-4 bg-white text-emerald-600 rounded-xl hover:bg-gray-50 focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-emerald-500 transform hover:scale-105 transition-all duration-200 font-medium"
          >
            <span>Get Started Now</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-lg flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">HustleAI</span>
              </div>
              <p className="text-gray-400 text-sm">
                Empowering small businesses with AI-powered tools for growth and success.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors duration-200">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-200">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-200">API</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors duration-200">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-200">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-200">Status</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors duration-200">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-200">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-200">Careers</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2024 HustleAI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
