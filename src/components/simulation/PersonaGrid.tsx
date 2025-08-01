import React, { useState } from 'react';
import { User, MapPin, Heart, DollarSign, MessageSquare, Eye } from 'lucide-react';

interface PersonaGridProps {
  personas: any[];
}

export const PersonaGrid: React.FC<PersonaGridProps> = ({ personas }) => {
  const [selectedPersona, setSelectedPersona] = useState<any>(null);
  const [filter, setFilter] = useState('all');

  const filteredPersonas = personas.filter(persona => {
    if (filter === 'all') return true;
    return persona.sentiment.toLowerCase() === filter;
  });

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm p-4">
        <div className="flex items-center space-x-4">
          <span className="text-sm font-medium text-gray-700">Filter by sentiment:</span>
          <div className="flex space-x-2">
            {['all', 'positive', 'negative', 'neutral'].map((sentiment) => (
              <button
                key={sentiment}
                onClick={() => setFilter(sentiment)}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                  filter === sentiment
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {sentiment.charAt(0).toUpperCase() + sentiment.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Personas Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPersonas.map((persona) => (
          <div
            key={persona.id}
            className="bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer group"
            onClick={() => setSelectedPersona(persona)}
          >
            <div className="p-6">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                    <User className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{persona.name}</h3>
                    <p className="text-sm text-gray-500 flex items-center">
                      <MapPin className="h-3 w-3 mr-1" />
                      {persona.location}
                    </p>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  persona.sentiment === 'Positive' ? 'bg-green-100 text-green-700' :
                  persona.sentiment === 'Negative' ? 'bg-red-100 text-red-700' :
                  'bg-yellow-100 text-yellow-700'
                }`}>
                  {persona.sentiment}
                </span>
              </div>

              {/* Demographics */}
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Age Group:</span>
                  <span className="font-medium text-gray-900">{persona.age}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Income Level:</span>
                  <span className="font-medium text-gray-900">{persona.income}</span>
                </div>
              </div>

              {/* Interests */}
              <div className="mb-4">
                <p className="text-sm font-medium text-gray-700 mb-2">Interests:</p>
                <div className="flex flex-wrap gap-1">
                  {persona.interests.slice(0, 3).map((interest: string, idx: number) => (
                    <span
                      key={idx}
                      className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-blue-50 text-blue-700"
                    >
                      <Heart className="h-2 w-2 mr-1" />
                      {interest}
                    </span>
                  ))}
                  {persona.interests.length > 3 && (
                    <span className="text-xs text-gray-500">+{persona.interests.length - 3} more</span>
                  )}
                </div>
              </div>

              {/* View Details Button */}
              <button className="w-full flex items-center justify-center px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors group-hover:bg-blue-100">
                <Eye className="h-4 w-4 mr-2" />
                View Responses
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Persona Detail Modal */}
      {selectedPersona && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              {/* Modal Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                    <User className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">{selectedPersona.name}</h2>
                    <p className="text-gray-600 flex items-center">
                      <MapPin className="h-4 w-4 mr-1" />
                      {selectedPersona.location}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedPersona(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <span className="sr-only">Close</span>
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Demographics */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-medium text-gray-900 mb-3">Demographics</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Age:</span>
                      <span className="font-medium">{selectedPersona.age}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Income:</span>
                      <span className="font-medium">{selectedPersona.income}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Sentiment:</span>
                      <span className={`font-medium ${
                        selectedPersona.sentiment === 'Positive' ? 'text-green-600' :
                        selectedPersona.sentiment === 'Negative' ? 'text-red-600' :
                        'text-yellow-600'
                      }`}>
                        {selectedPersona.sentiment}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-medium text-gray-900 mb-3">Personality</h3>
                  <div className="flex flex-wrap gap-1">
                    {selectedPersona.personality.map((trait: string, idx: number) => (
                      <span
                        key={idx}
                        className="px-2 py-1 rounded-full text-xs bg-purple-100 text-purple-700"
                      >
                        {trait}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Interests */}
              <div className="mb-6">
                <h3 className="font-medium text-gray-900 mb-3">Interests</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedPersona.interests.map((interest: string, idx: number) => (
                    <span
                      key={idx}
                      className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-700"
                    >
                      <Heart className="h-3 w-3 mr-1" />
                      {interest}
                    </span>
                  ))}
                </div>
              </div>

              {/* Responses */}
              <div>
                <h3 className="font-medium text-gray-900 mb-3 flex items-center">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Simulation Responses
                </h3>
                <div className="space-y-3">
                  {selectedPersona.responses.map((response: string, idx: number) => (
                    <div key={idx} className="bg-gray-50 rounded-lg p-4">
                      <div className="flex items-center mb-2">
                        <span className="text-xs font-medium text-gray-500 bg-gray-200 px-2 py-1 rounded">
                          Response {idx + 1}
                        </span>
                      </div>
                      <p className="text-gray-700 text-sm leading-relaxed">{response}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};