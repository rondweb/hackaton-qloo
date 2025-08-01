import React from 'react';
import { Lightbulb, AlertTriangle, TrendingUp, Target, Users, BarChart3 } from 'lucide-react';

interface InsightsPanelProps {
  insights: any;
  caseType: string;
}

export const InsightsPanel: React.FC<InsightsPanelProps> = ({ insights, caseType }) => {
  const getActionableInsights = () => {
    switch (caseType) {
      case 'musicall':
        return [
          {
            type: 'opportunity',
            title: 'Pricing Strategy Optimization',
            description: 'Consider implementing tiered pricing based on song popularity and restaurant type.',
            impact: 'High',
            effort: 'Medium'
          },
          {
            type: 'risk',
            title: 'Curator System Concerns',
            description: '42% of personas prefer no curation. Consider making it optional or community-driven.',
            impact: 'Medium',
            effort: 'High'
          },
          {
            type: 'feature',
            title: 'Social Features',
            description: 'Add group payment and collaborative playlist features to enhance social dining.',
            impact: 'High',
            effort: 'Medium'
          }
        ];
      
      case 'vegan-restaurant':
        return [
          {
            type: 'opportunity',
            title: 'Location Strategy',
            description: 'Plateau Mont-Royal shows highest acceptance rate (78%) among target demographics.',
            impact: 'High',
            effort: 'Low'
          },
          {
            type: 'feature',
            title: 'Menu Authenticity',
            description: 'Emphasize traditional Mediterranean preparation methods and local sourcing.',
            impact: 'Medium',
            effort: 'Medium'
          },
          {
            type: 'strategy',
            title: 'Target Market Focus',
            description: 'Focus marketing on environmentally conscious professionals aged 26-35.',
            impact: 'High',
            effort: 'Low'
          }
        ];
      
      default:
        return [
          {
            type: 'risk',
            title: 'Safety Concerns Dominate',
            description: '65% of negative feedback relates to safety during extended hours.',
            impact: 'High',
            effort: 'High'
          },
          {
            type: 'opportunity',
            title: 'Weekend Extension Support',
            description: 'Weekend service extensions receive 72% approval vs 45% for weekdays.',
            impact: 'Medium',
            effort: 'Medium'
          },
          {
            type: 'strategy',
            title: 'Phased Implementation',
            description: 'Start with weekend-only extensions to build public trust and gather data.',
            impact: 'Medium',
            effort: 'Low'
          }
        ];
    }
  };

  const actionableInsights = getActionableInsights();

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'opportunity': return TrendingUp;
      case 'risk': return AlertTriangle;
      case 'feature': return Target;
      case 'strategy': return Users;
      default: return Lightbulb;
    }
  };

  const getInsightColor = (type: string) => {
    switch (type) {
      case 'opportunity': return 'green';
      case 'risk': return 'red';
      case 'feature': return 'blue';
      case 'strategy': return 'purple';
      default: return 'gray';
    }
  };

  return (
    <div className="space-y-8">
      {/* Strategic Insights */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center mb-6">
          <Lightbulb className="h-6 w-6 text-yellow-500 mr-3" />
          <h2 className="text-xl font-semibold text-gray-900">Strategic Insights</h2>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {actionableInsights.map((insight, index) => {
            const IconComponent = getInsightIcon(insight.type);
            const color = getInsightColor(insight.type);
            
            return (
              <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start space-x-3">
                  <div className={`p-2 rounded-lg bg-${color}-100`}>
                    <IconComponent className={`h-5 w-5 text-${color}-600`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-gray-900 text-sm">{insight.title}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${
                        insight.type === 'opportunity' ? 'bg-green-100 text-green-700' :
                        insight.type === 'risk' ? 'bg-red-100 text-red-700' :
                        insight.type === 'feature' ? 'bg-blue-100 text-blue-700' :
                        'bg-purple-100 text-purple-700'
                      }`}>
                        {insight.type}
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm mb-3">{insight.description}</p>
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-500">Impact: <span className="font-medium">{insight.impact}</span></span>
                      <span className="text-gray-500">Effort: <span className="font-medium">{insight.effort}</span></span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Detailed Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Key Findings */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center mb-4">
            <BarChart3 className="h-5 w-5 text-blue-600 mr-2" />
            <h3 className="text-lg font-semibold text-gray-900">Key Findings</h3>
          </div>
          <div className="space-y-4">
            {insights.keyFindings.map((finding: string, index: number) => (
              <div key={index} className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-sm font-medium text-blue-600">{index + 1}</span>
                </div>
                <p className="text-gray-700 text-sm leading-relaxed">{finding}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Recommendations */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center mb-4">
            <Target className="h-5 w-5 text-green-600 mr-2" />
            <h3 className="text-lg font-semibold text-gray-900">Recommendations</h3>
          </div>
          <div className="space-y-4">
            {insights.recommendations.map((rec: string, index: number) => (
              <div key={index} className="flex items-start space-x-3">
                <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <p className="text-gray-700 text-sm leading-relaxed">{rec}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Market Sizing */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Market Opportunity Assessment</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">{insights.acceptanceRate}%</div>
            <div className="text-sm text-gray-600">Acceptance Rate</div>
            <div className="text-xs text-gray-500 mt-1">
              {insights.acceptanceRate > 70 ? 'Strong Market Fit' : 
               insights.acceptanceRate > 50 ? 'Moderate Interest' : 'Niche Market'}
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">
              {insights.overallSentiment === 'Positive' ? '85%' : 
               insights.overallSentiment === 'Mixed' ? '55%' : '25%'}
            </div>
            <div className="text-sm text-gray-600">Positive Sentiment</div>
            <div className="text-xs text-gray-500 mt-1">Likelihood to Recommend</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">
              {caseType === 'musicall' ? '$2.1M' : 
               caseType === 'vegan-restaurant' ? '$850K' : 'High'}
            </div>
            <div className="text-sm text-gray-600">
              {caseType === 'metro-schedule' ? 'Public Impact' : 'Market Size Est.'}
            </div>
            <div className="text-xs text-gray-500 mt-1">
              {caseType === 'metro-schedule' ? 'Citizens Affected' : 'Annual Revenue Potential'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};