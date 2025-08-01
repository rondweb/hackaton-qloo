import React from 'react';
import { Clock, Play, Users, MessageSquare, BarChart3, CheckCircle } from 'lucide-react';

interface SimulationTimelineProps {
  timeline: any[];
}

export const SimulationTimeline: React.FC<SimulationTimelineProps> = ({ timeline }) => {
  const getEventIcon = (type: string) => {
    switch (type) {
      case 'start': return Play;
      case 'milestone': return Users;
      case 'scenario': return MessageSquare;
      case 'response': return MessageSquare;
      case 'interaction': return Users;
      case 'complete': return CheckCircle;
      default: return Clock;
    }
  };

  const getEventColor = (type: string) => {
    switch (type) {
      case 'start': return 'blue';
      case 'milestone': return 'green';
      case 'scenario': return 'purple';
      case 'response': return 'orange';
      case 'interaction': return 'indigo';
      case 'complete': return 'emerald';
      default: return 'gray';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex items-center mb-6">
        <Clock className="h-6 w-6 text-blue-600 mr-3" />
        <h2 className="text-xl font-semibold text-gray-900">Simulation Timeline</h2>
      </div>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200"></div>
        
        <div className="space-y-6">
          {timeline.map((event, index) => {
            const IconComponent = getEventIcon(event.type);
            const color = getEventColor(event.type);
            
            return (
              <div key={index} className="relative flex items-start space-x-4">
                {/* Timeline dot */}
                <div className={`relative z-10 w-8 h-8 bg-${color}-100 rounded-full flex items-center justify-center`}>
                  <IconComponent className={`h-4 w-4 text-${color}-600`} />
                </div>
                
                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-gray-900">{event.event}</h3>
                    <time className="text-sm text-gray-500 font-mono">{event.timestamp}</time>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{event.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Summary Stats */}
      <div className="mt-8 pt-6 border-t border-gray-200">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Simulation Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-blue-50 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-blue-600 mb-1">8m 25s</div>
            <div className="text-sm text-gray-600">Total Duration</div>
          </div>
          <div className="bg-green-50 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-green-600 mb-1">18</div>
            <div className="text-sm text-gray-600">Personas Simulated</div>
          </div>
          <div className="bg-purple-50 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-purple-600 mb-1">156</div>
            <div className="text-sm text-gray-600">Total Responses</div>
          </div>
        </div>
      </div>
    </div>
  );
};