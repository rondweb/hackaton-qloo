import React from 'react';
import { Bar, Doughnut, Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement
);

interface ResultsChartProps {
  results: any;
}

export const ResultsChart: React.FC<ResultsChartProps> = ({ results }) => {
  const sentimentData = {
    labels: ['Positive', 'Negative', 'Neutral'],
    datasets: [
      {
        data: [
          results.charts.sentimentDistribution.positive,
          results.charts.sentimentDistribution.negative,
          results.charts.sentimentDistribution.neutral
        ],
        backgroundColor: [
          '#10B981', // Green
          '#EF4444', // Red
          '#F59E0B'  // Yellow
        ],
        borderWidth: 0
      }
    ]
  };

  const concernsData = {
    labels: Object.keys(results.charts.concernsAnalysis).map(key => 
      key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')
    ),
    datasets: [
      {
        label: 'Concern Level (%)',
        data: Object.values(results.charts.concernsAnalysis),
        backgroundColor: 'rgba(59, 130, 246, 0.8)',
        borderColor: 'rgba(59, 130, 246, 1)',
        borderWidth: 1
      }
    ]
  };

  const demographicsData = {
    labels: Object.keys(results.charts.demographicBreakdown.age),
    datasets: [
      {
        label: 'Age Distribution (%)',
        data: Object.values(results.charts.demographicBreakdown.age),
        backgroundColor: [
          'rgba(147, 51, 234, 0.8)',
          'rgba(59, 130, 246, 0.8)', 
          'rgba(16, 185, 129, 0.8)',
          'rgba(245, 158, 11, 0.8)'
        ],
        borderWidth: 1
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
    },
  };

  const doughnutOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'right' as const,
      },
    },
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
      {/* Sentiment Distribution */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Sentiment Distribution</h3>
        <div className="h-64">
          <Doughnut data={sentimentData} options={doughnutOptions} />
        </div>
      </div>

      {/* Concerns Analysis */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Main Concerns</h3>
        <div className="h-64">
          <Bar data={concernsData} options={chartOptions} />
        </div>
      </div>

      {/* Demographics */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Age Demographics</h3>
        <div className="h-64">
          <Bar data={demographicsData} options={chartOptions} />
        </div>
      </div>
    </div>
  );
};