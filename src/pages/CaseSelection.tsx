import React from 'react';
import { Link } from 'react-router-dom';
import { Music, Utensils, Train, ArrowRight, Clock, Users, BarChart3 } from 'lucide-react';

const cases = [
  {
    id: 'musicall',
    title: 'MusicALL App',
    subtitle: 'Interactive Music Streaming',
    description: 'Evaluate app acceptability for customer-driven music selection in Montreal restaurants. Test willingness to pay $1 per song suggestion.',
    icon: Music,
    gradient: 'from-blue-500 to-purple-600',
    bgGradient: 'from-blue-50 to-purple-50',
    features: [
      'Music preference analysis',
      'Payment willingness assessment', 
      'Curator acceptance evaluation',
      'Restaurant atmosphere impact'
    ],
    metrics: {
      personas: '15-20',
      duration: '5-8 mins',
      insights: '12+'
    },
    mockResults: {
      acceptance: 73,
      concerns: 27,
      sentiment: 'Positive'
    }
  },
  {
    id: 'vegan-restaurant',
    title: "Marcelo's Vegan Restaurant",
    subtitle: 'Niche Market Validation',
    description: 'Validate market demand for vegan Mediterranean cuisine in Montreal. Assess location preferences and menu appeal.',
    icon: Utensils,
    gradient: 'from-green-500 to-emerald-600',
    bgGradient: 'from-green-50 to-emerald-50',
    features: [
      'Dietary preference analysis',
      'Location optimization',
      'Menu validation',
      'Price sensitivity assessment'
    ],
    metrics: {
      personas: '12-18',
      duration: '6-10 mins',
      insights: '15+'
    },
    mockResults: {
      acceptance: 68,
      concerns: 18,
      sentiment: 'Positive'
    }
  },
  {
    id: 'metro-schedule',
    title: 'Montreal Metro Schedule',
    subtitle: 'Public Policy Impact',
    description: 'Measure social impact of proposed metro operating hours changes. Analyze commuter reactions and accessibility concerns.',
    icon: Train,
    gradient: 'from-orange-500 to-red-600',
    bgGradient: 'from-orange-50 to-red-50',
    features: [
      'Public reaction analysis',
      'Commuter impact assessment',
      'Accessibility evaluation',
      'Policy optimization'
    ],
    metrics: {
      personas: '20-25',
      duration: '8-12 mins',
      insights: '18+'
    },
    mockResults: {
      acceptance: 45,
      concerns: 52,
      sentiment: 'Mixed'
    }
  }
];

export const CaseSelection: React.FC = () => {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Choose Your <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Use Case</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Select a simulation scenario to start generating AI-powered insights. 
            Each case includes pre-configured personas and analysis frameworks.
          </p>
        </div>

        {/* Cases Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {cases.map((caseItem, index) => {
            const IconComponent = caseItem.icon;
            return (
              <div
                key={caseItem.id}
                className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden transform hover:scale-105"
              >
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${caseItem.bgGradient} opacity-50`}></div>
                
                {/* Content */}
                <div className="relative p-8">
                  {/* Icon and Title */}
                  <div className="mb-6">
                    <div className={`w-16 h-16 bg-gradient-to-r ${caseItem.gradient} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      {caseItem.title}
                    </h3>
                    <p className="text-sm font-medium text-gray-600 mb-4">
                      {caseItem.subtitle}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-gray-700 mb-6 leading-relaxed">
                    {caseItem.description}
                  </p>

                  {/* Features */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Key Features:</h4>
                    <ul className="space-y-2">
                      {caseItem.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm text-gray-600">
                          <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-3"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Metrics */}
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="text-center">
                      <div className="flex items-center justify-center mb-1">
                        <Users className="h-4 w-4 text-gray-500 mr-1" />
                      </div>
                      <div className="text-sm font-semibold text-gray-900">{caseItem.metrics.personas}</div>
                      <div className="text-xs text-gray-500">Personas</div>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center mb-1">
                        <Clock className="h-4 w-4 text-gray-500 mr-1" />
                      </div>
                      <div className="text-sm font-semibold text-gray-900">{caseItem.metrics.duration}</div>
                      <div className="text-xs text-gray-500">Duration</div>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center mb-1">
                        <BarChart3 className="h-4 w-4 text-gray-500 mr-1" />
                      </div>
                      <div className="text-sm font-semibold text-gray-900">{caseItem.metrics.insights}</div>
                      <div className="text-xs text-gray-500">Insights</div>
                    </div>
                  </div>

                  {/* Mock Results Preview */}
                  <div className="bg-white/70 rounded-lg p-4 mb-6 border border-gray-100">
                    <h5 className="text-sm font-semibold text-gray-900 mb-3">Expected Results:</h5>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-600">Acceptance Rate</span>
                        <div className="flex items-center space-x-2">
                          <div className="w-16 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                            <div 
                              className={`h-full bg-gradient-to-r ${caseItem.gradient} rounded-full transition-all duration-1000`}
                              style={{ width: `${caseItem.mockResults.acceptance}%` }}
                            ></div>
                          </div>
                          <span className="text-xs font-medium text-gray-900">{caseItem.mockResults.acceptance}%</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-600">Overall Sentiment</span>
                        <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                          caseItem.mockResults.sentiment === 'Positive' ? 'bg-green-100 text-green-700' :
                          caseItem.mockResults.sentiment === 'Mixed' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {caseItem.mockResults.sentiment}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <Link
                    to={`/simulate/${caseItem.id}`}
                    className={`w-full inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r ${caseItem.gradient} text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-200 group-hover:scale-105`}
                  >
                    Start Simulation
                    <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Need a Custom Simulation?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Have a specific use case or scenario in mind? We can help you create 
              custom persona simulations tailored to your unique requirements.
            </p>
            <button className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl">
              Contact Us
              <ArrowRight className="h-5 w-5 ml-2" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};