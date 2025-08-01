import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Calendar, TrendingUp, Users, Clock, Eye, MoreVertical } from 'lucide-react';
import { mockSimulations } from '../data/mockData';

export const Dashboard: React.FC = () => {
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('recent');

  const filteredSimulations = mockSimulations.filter(sim => 
    filter === 'all' || sim.caseType === filter
  );

  const sortedSimulations = [...filteredSimulations].sort((a, b) => {
    if (sortBy === 'recent') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    if (sortBy === 'acceptance') return b.results.acceptanceRate - a.results.acceptanceRate;
    return a.title.localeCompare(b.title);
  });

  const stats = {
    total: mockSimulations.length,
    completed: mockSimulations.filter(s => s.status === 'completed').length,
    avgAcceptance: Math.round(mockSimulations.reduce((acc, s) => acc + s.results.acceptanceRate, 0) / mockSimulations.length),
    totalPersonas: mockSimulations.reduce((acc, s) => acc + s.personaCount, 0)
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600 mt-1">Monitor and analyze your simulation results</p>
          </div>
          <Link
            to="/cases"
            className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            <Plus className="h-5 w-5 mr-2" />
            New Simulation
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <TrendingUp className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Simulations</p>
                <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <Clock className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Completed</p>
                <p className="text-2xl font-bold text-gray-900">{stats.completed}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Users className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Personas</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalPersonas}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <div className="p-2 bg-orange-100 rounded-lg">
                <TrendingUp className="h-6 w-6 text-orange-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Avg Acceptance</p>
                <p className="text-2xl font-bold text-gray-900">{stats.avgAcceptance}%</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters and Sorting */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center space-x-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mr-2">Filter by Case:</label>
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Cases</option>
                  <option value="musicall">MusicALL</option>
                  <option value="vegan-restaurant">Vegan Restaurant</option>
                  <option value="metro-schedule">Metro Schedule</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mr-2">Sort by:</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="recent">Most Recent</option>
                  <option value="acceptance">Acceptance Rate</option>
                  <option value="name">Name</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Simulations Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {sortedSimulations.map((simulation) => (
            <div key={simulation.id} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      simulation.caseType === 'musicall' ? 'bg-blue-100' :
                      simulation.caseType === 'vegan-restaurant' ? 'bg-green-100' :
                      'bg-orange-100'
                    }`}>
                      <span className="text-lg">
                        {simulation.caseType === 'musicall' ? '🎵' :
                         simulation.caseType === 'vegan-restaurant' ? '🌱' : '🚇'}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{simulation.title}</h3>
                      <p className="text-sm text-gray-500">{simulation.caseType.replace('-', ' ')}</p>
                    </div>
                  </div>
                  <button className="text-gray-400 hover:text-gray-600">
                    <MoreVertical className="h-5 w-5" />
                  </button>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Acceptance Rate</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-green-500 to-emerald-600 rounded-full"
                          style={{ width: `${simulation.results.acceptanceRate}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium text-gray-900">
                        {simulation.results.acceptanceRate}%
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Sentiment</span>
                    <span className={`text-sm font-medium px-2 py-1 rounded-full ${
                      simulation.results.sentiment === 'Positive' ? 'bg-green-100 text-green-700' :
                      simulation.results.sentiment === 'Mixed' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {simulation.results.sentiment}
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Personas</span>
                    <span className="text-sm font-medium text-gray-900">{simulation.personaCount}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center text-sm text-gray-500">
                    <Calendar className="h-4 w-4 mr-1" />
                    {new Date(simulation.createdAt).toLocaleDateString()}
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      simulation.status === 'completed' ? 'bg-green-100 text-green-700' :
                      simulation.status === 'running' ? 'bg-blue-100 text-blue-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {simulation.status}
                    </span>
                    <Link
                      to={`/results/${simulation.id}?case=${simulation.caseType}`}
                      className="inline-flex items-center px-3 py-1 text-sm font-medium text-blue-600 hover:text-blue-700"
                    >
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {sortedSimulations.length === 0 && (
          <div className="text-center py-12">
            <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No simulations found</h3>
            <p className="text-gray-600 mb-6">
              {filter === 'all' 
                ? "You haven't created any simulations yet."
                : `No simulations found for ${filter.replace('-', ' ')}.`
              }
            </p>
            <Link
              to="/cases"
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="h-5 w-5 mr-2" />
              Create Your First Simulation
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};