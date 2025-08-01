import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Brain, Users, BarChart3, Zap, CheckCircle, Star } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { AuthModal } from '../components/auth/AuthModal';

export const Home: React.FC = () => {
  const [showAuthModal, setShowAuthModal] = React.useState(false);
  const [authMode, setAuthMode] = React.useState<'signin' | 'signup'>('signin');
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  // Show auth modal if redirected from protected route
  React.useEffect(() => {
    if (location.state?.showAuth) {
      setShowAuthModal(true);
    }
  }, [location.state]);
  
  const handleGetStarted = () => {
    if (isAuthenticated) {
      // User is authenticated, navigate to cases
      window.location.href = '/cases';
    } else {
      // Show sign up modal
      setAuthMode('signup');
      setShowAuthModal(true);
    }
  };

  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Personas',
      description: 'Generate realistic personas using TinyTroupe and Qloo\'s Taste AI™ for authentic behavioral simulation.'
    },
    {
      icon: Users,
      title: 'Multi-Agent Simulation',
      description: 'Simulate complex social interactions and group dynamics with multiple AI personas.'
    },
    {
      icon: BarChart3,
      title: 'Actionable Insights',
      description: 'Get detailed analytics and recommendations based on simulated public reactions.'
    }
  ];

  const useCases = [
    {
      title: 'MusicALL App',
      description: 'Test app acceptability for interactive music streaming in restaurants',
      icon: '🎵',
      metrics: { acceptance: '73%', concerns: '27%', sentiment: 'Positive' }
    },
    {
      title: 'Vegan Restaurant',
      description: 'Validate market demand for specialized cuisine concepts',
      icon: '🌱',
      metrics: { acceptance: '68%', concerns: '18%', sentiment: 'Positive' }
    },
    {
      title: 'Metro Schedule',
      description: 'Measure social impact of public transportation changes',
      icon: '🚇',
      metrics: { acceptance: '45%', concerns: '52%', sentiment: 'Mixed' }
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'Product Manager',
      company: 'TechFlow Inc',
      quote: 'VibeFlow helped us validate our app concept before investing in development. The insights were incredibly accurate.',
      rating: 5
    },
    {
      name: 'Marcus Rodriguez',
      role: 'Policy Analyst',
      company: 'Montreal City Council',
      quote: 'The public reaction simulations gave us confidence in our policy decisions. A game-changer for public consultation.',
      rating: 5
    }
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="inline-flex items-center px-4 py-2 bg-blue-50 rounded-full text-blue-700 text-sm font-medium">
                  <Zap className="h-4 w-4 mr-2" />
                  Powered by TinyTroupe & Qloo AI
                </div>
                <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  Simulate Public
                  <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    {" "}Reactions
                  </span>
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Get actionable insights for your business ideas and public policies through 
                  advanced AI persona simulation. Make informed decisions with confidence.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleGetStarted}
                  className="inline-flex items-center justify-center px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  {isAuthenticated ? 'Start Free Simulation' : 'Get Started Free'}
                  <ArrowRight className="h-5 w-5 ml-2" />
                </button>
                {isAuthenticated && (
                <Link
                  to="/dashboard"
                  className="inline-flex items-center justify-center px-8 py-3 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
                >
                  View Dashboard
                </Link>
                )}
              </div>
            </div>
            
            {/* Hero Visualization */}
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-2xl p-8 transform rotate-3 hover:rotate-0 transition-transform duration-300">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-gray-900">Live Simulation</h3>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-sm text-gray-500">Running</span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <Users className="h-4 w-4 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <div className="h-2 bg-blue-200 rounded-full">
                          <div className="h-2 bg-blue-600 rounded-full w-3/4 animate-pulse"></div>
                        </div>
                      </div>
                      <span className="text-sm font-medium text-gray-900">73%</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      </div>
                      <div className="flex-1">
                        <div className="h-2 bg-green-200 rounded-full">
                          <div className="h-2 bg-green-600 rounded-full w-4/5 animate-pulse"></div>
                        </div>
                      </div>
                      <span className="text-sm font-medium text-gray-900">82%</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                        <BarChart3 className="h-4 w-4 text-purple-600" />
                      </div>
                      <div className="flex-1">
                        <div className="h-2 bg-purple-200 rounded-full">
                          <div className="h-2 bg-purple-600 rounded-full w-2/3 animate-pulse"></div>
                        </div>
                      </div>
                      <span className="text-sm font-medium text-gray-900">68%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Choose VibeFlow?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Leverage cutting-edge AI technology to simulate authentic human reactions 
              and make data-driven decisions with confidence.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl p-8 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Proven Use Cases
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See how VibeFlow has helped businesses and organizations make better decisions 
              across various scenarios.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {useCases.map((useCase, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group"
              >
                <div className="p-8">
                  <div className="text-4xl mb-4">{useCase.icon}</div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {useCase.title}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {useCase.description}
                  </p>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-500">Acceptance Rate</span>
                      <span className="text-sm font-medium text-green-600">{useCase.metrics.acceptance}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-500">Concerns</span>
                      <span className="text-sm font-medium text-orange-600">{useCase.metrics.concerns}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-500">Sentiment</span>
                      <span className={`text-sm font-medium ${
                        useCase.metrics.sentiment === 'Positive' ? 'text-green-600' : 
                        useCase.metrics.sentiment === 'Mixed' ? 'text-yellow-600' : 'text-red-600'
                      }`}>
                        {useCase.metrics.sentiment}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Trusted by Industry Leaders
            </h2>
            <p className="text-xl text-gray-600">
              See what our customers say about VibeFlow's impact on their decision-making process.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-8 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <blockquote className="text-gray-700 mb-6 text-lg italic">
                  "{testimonial.quote}"
                </blockquote>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-gray-600">{testimonial.role}, {testimonial.company}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Join hundreds of organizations using VibeFlow to make smarter, data-driven decisions 
            through AI-powered persona simulation.
          </p>
          <button
            onClick={handleGetStarted}
            className="inline-flex items-center px-8 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-50 transition-colors shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            {isAuthenticated ? 'Start Your First Simulation' : 'Join VibeFlow Today'}
            <ArrowRight className="h-5 w-5 ml-2" />
          </button>
        </div>
      </section>

      <AuthModal 
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        initialMode={authMode}
      />
    </div>
  );
};