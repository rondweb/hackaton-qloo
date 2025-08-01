import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowRight, Users, MapPin, Settings, Loader2 } from 'lucide-react';
import { cases } from '../data/mockData';

export const SimulationConfig: React.FC = () => {
  const { caseType } = useParams<{ caseType: string }>();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  
  const caseData = cases.find(c => c.id === caseType);
  
  const [config, setConfig] = useState({
    personaCount: 15,
    location: 'Montreal, QC, Canada',
    ageRange: '18-65',
    incomeLevel: 'mixed',
    specificSettings: getDefaultSettings(caseType || '')
  });

  function getDefaultSettings(caseType: string) {
    switch (caseType) {
      case 'musicall':
        return {
          pricePerSong: 1.00,
          hasCurator: true,
          restaurantType: 'trendy'
        };
      case 'vegan-restaurant':
        return {
          cuisineType: 'mediterranean',
          targetNeighborhood: 'Plateau Mont-Royal',
          priceRange: 'mid-range'
        };
      case 'metro-schedule':
        return {
          currentHours: '5:15 AM - 12:00 AM',
          proposedHours: '6:30 AM - 2:00 AM',
          affectedLines: ['Green', 'Orange', 'Blue', 'Yellow']
        };
      default:
        return {};
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Generate mock simulation ID and navigate to results
    const simulationId = `sim_${Date.now()}`;
    navigate(`/results/${simulationId}?case=${caseType}`);
  };

  if (!caseData) {
    return <div className="min-h-screen flex items-center justify-center">Case not found</div>;
  }

  const IconComponent = caseData.icon;

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-4 mb-6">
            <div className={`w-12 h-12 bg-gradient-to-r ${caseData.gradient} rounded-xl flex items-center justify-center`}>
              <IconComponent className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{caseData.title}</h1>
              <p className="text-gray-600">{caseData.subtitle}</p>
            </div>
          </div>
          <div className={`bg-gradient-to-r ${caseData.bgGradient} rounded-lg p-4 border border-gray-100`}>
            <p className="text-gray-700">{caseData.description}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* General Configuration */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center space-x-3 mb-6">
              <Users className="h-6 w-6 text-blue-600" />
              <h2 className="text-xl font-semibold text-gray-900">Persona Configuration</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Number of Personas
                </label>
                <input
                  type="number"
                  min="5"
                  max="30"
                  value={config.personaCount}
                  onChange={(e) => setConfig({...config, personaCount: parseInt(e.target.value)})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <p className="text-sm text-gray-500 mt-1">More personas provide more diverse insights</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Age Range
                </label>
                <select
                  value={config.ageRange}
                  onChange={(e) => setConfig({...config, ageRange: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="18-25">18-25 (Young Adults)</option>
                  <option value="26-35">26-35 (Young Professionals)</option>
                  <option value="36-50">36-50 (Middle Age)</option>
                  <option value="51-65">51-65 (Mature Adults)</option>
                  <option value="18-65">18-65 (All Adults)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Location Configuration */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center space-x-3 mb-6">
              <MapPin className="h-6 w-6 text-green-600" />
              <h2 className="text-xl font-semibold text-gray-900">Location & Demographics</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Primary Location
                </label>
                <input
                  type="text"
                  value={config.location}
                  onChange={(e) => setConfig({...config, location: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Income Distribution
                </label>
                <select
                  value={config.incomeLevel}
                  onChange={(e) => setConfig({...config, incomeLevel: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  <option value="low">Low Income Focus</option>
                  <option value="middle">Middle Income Focus</option>
                  <option value="high">High Income Focus</option>
                  <option value="mixed">Mixed Income Levels</option>
                </select>
              </div>
            </div>
          </div>

          {/* Case-Specific Configuration */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center space-x-3 mb-6">
              <Settings className="h-6 w-6 text-purple-600" />
              <h2 className="text-xl font-semibold text-gray-900">Scenario Settings</h2>
            </div>
            
            {caseType === 'musicall' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Price per Song ($)
                  </label>
                  <input
                    type="number"
                    step="0.10"
                    min="0.50"
                    max="5.00"
                    value={config.specificSettings.pricePerSong}
                    onChange={(e) => setConfig({
                      ...config,
                      specificSettings: {...config.specificSettings, pricePerSong: parseFloat(e.target.value)}
                    })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Restaurant Type
                  </label>
                  <select
                    value={config.specificSettings.restaurantType}
                    onChange={(e) => setConfig({
                      ...config,
                      specificSettings: {...config.specificSettings, restaurantType: e.target.value}
                    })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="casual">Casual Dining</option>
                    <option value="trendy">Trendy/Hip</option>
                    <option value="upscale">Upscale</option>
                    <option value="fast-casual">Fast Casual</option>
                  </select>
                </div>
                <div className="col-span-1 md:col-span-2">
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={config.specificSettings.hasCurator}
                      onChange={(e) => setConfig({
                        ...config,
                        specificSettings: {...config.specificSettings, hasCurator: e.target.checked}
                      })}
                      className="rounded text-purple-600 focus:ring-purple-500"
                    />
                    <span className="text-sm font-medium text-gray-700">Include Music Curator</span>
                  </label>
                  <p className="text-sm text-gray-500 mt-1">Songs must be approved by a curator before playing</p>
                </div>
              </div>
            )}

            {caseType === 'vegan-restaurant' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Target Neighborhood
                  </label>
                  <select
                    value={config.specificSettings.targetNeighborhood}
                    onChange={(e) => setConfig({
                      ...config,
                      specificSettings: {...config.specificSettings, targetNeighborhood: e.target.value}
                    })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="Plateau Mont-Royal">Plateau Mont-Royal</option>
                    <option value="Mile End">Mile End</option>
                    <option value="Downtown">Downtown</option>
                    <option value="Griffintown">Griffintown</option>
                    <option value="Old Montreal">Old Montreal</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Price Range
                  </label>
                  <select
                    value={config.specificSettings.priceRange}
                    onChange={(e) => setConfig({
                      ...config,
                      specificSettings: {...config.specificSettings, priceRange: e.target.value}
                    })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="budget">Budget Friendly ($15-25)</option>
                    <option value="mid-range">Mid Range ($25-40)</option>
                    <option value="upscale">Upscale ($40+)</option>
                  </select>
                </div>
              </div>
            )}

            {caseType === 'metro-schedule' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Current Operating Hours
                    </label>
                    <input
                      type="text"
                      value={config.specificSettings.currentHours}
                      onChange={(e) => setConfig({
                        ...config,
                        specificSettings: {...config.specificSettings, currentHours: e.target.value}
                      })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Proposed New Hours
                    </label>
                    <input
                      type="text"
                      value={config.specificSettings.proposedHours}
                      onChange={(e) => setConfig({
                        ...config,
                        specificSettings: {...config.specificSettings, proposedHours: e.target.value}
                      })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Affected Metro Lines
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {['Green', 'Orange', 'Blue', 'Yellow'].map(line => (
                      <label key={line} className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          checked={config.specificSettings.affectedLines.includes(line)}
                          onChange={(e) => {
                            const lines = e.target.checked
                              ? [...config.specificSettings.affectedLines, line]
                              : config.specificSettings.affectedLines.filter(l => l !== line);
                            setConfig({
                              ...config,
                              specificSettings: {...config.specificSettings, affectedLines: lines}
                            });
                          }}
                          className="rounded text-purple-600 focus:ring-purple-500"
                        />
                        <span className="text-sm font-medium text-gray-700">{line} Line</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Submit Button */}
          <div className="flex justify-center">
            <button
              type="submit"
              disabled={isLoading}
              className={`inline-flex items-center px-8 py-3 bg-gradient-to-r ${caseData.gradient} text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                  Running Simulation...
                </>
              ) : (
                <>
                  Start Simulation
                  <ArrowRight className="h-5 w-5 ml-2" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};