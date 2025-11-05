import React, { useMemo } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  TimeScale,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import 'chartjs-adapter-date-fns';
import { type CombinedResults, type OHLCVData } from '../utils/tradingCalculations';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  TimeScale
);

interface TradingChartProps {
  data: OHLCVData;
  results: CombinedResults;
  isLoading: boolean;
}

const TradingChart: React.FC<TradingChartProps> = ({ data, results, isLoading }) => {
  const chartData = useMemo(() => {
    const priceData = data.closings.map((price, index) => ({
      x: data.timestamps[index],
      y: price,
    }));

    const rsiData = results.rsi.map((rsi, index) => ({
      x: data.timestamps[index + 1], // RSI starts from index 1
      y: rsi,
    }));

    const macdLineData = results.macd.macd.map((macd, index) => ({
      x: data.timestamps[index],
      y: macd,
    }));

    const macdSignalData = results.macd.signal.map((signal, index) => ({
      x: data.timestamps[index],
      y: signal,
    }));

    const histogramData = results.macd.histogram.map((hist, index) => ({
      x: data.timestamps[index],
      y: hist,
    }));

    return {
      datasets: [
        {
          label: 'Price',
          data: priceData,
          borderColor: '#3B82F6',
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          borderWidth: 2,
          yAxisID: 'y',
          tension: 0.1,
        },
        {
          label: 'RSI',
          data: rsiData,
          borderColor: '#10B981',
          backgroundColor: 'rgba(16, 185, 129, 0.1)',
          borderWidth: 1,
          yAxisID: 'y1',
          tension: 0.1,
        },
        {
          label: 'MACD Line',
          data: macdLineData,
          borderColor: '#8B5CF6',
          backgroundColor: 'rgba(139, 92, 246, 0.1)',
          borderWidth: 1,
          yAxisID: 'y2',
          tension: 0.1,
        },
        {
          label: 'MACD Signal',
          data: macdSignalData,
          borderColor: '#F59E0B',
          backgroundColor: 'rgba(245, 158, 11, 0.1)',
          borderWidth: 1,
          yAxisID: 'y2',
          tension: 0.1,
        },
      ],
    };
  }, [data, results]);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: 'index' as const,
      intersect: false,
    },
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          color: '#D1D5DB',
          font: {
            size: 12,
          },
        },
      },
      tooltip: {
        backgroundColor: 'rgba(31, 41, 55, 0.95)',
        titleColor: '#F9FAFB',
        bodyColor: '#D1D5DB',
        borderColor: '#374151',
        borderWidth: 1,
        callbacks: {
          title: function(context: any) {
            return new Date(context[0].parsed.x).toLocaleString();
          },
          label: function(context: any) {
            const label = context.dataset.label || '';
            const value = context.parsed.y;
            
            if (label === 'Price') {
              return `${label}: $${value.toFixed(2)}`;
            } else if (label === 'RSI') {
              return `${label}: ${value.toFixed(2)}`;
            } else {
              return `${label}: ${value.toFixed(4)}`;
            }
          },
        },
      },
    },
    scales: {
      x: {
        type: 'time' as const,
        time: {
          displayFormats: {
            hour: 'MMM dd HH:mm',
            day: 'MMM dd',
          },
        },
        ticks: {
          color: '#9CA3AF',
        },
        grid: {
          color: 'rgba(75, 85, 99, 0.3)',
        },
      },
      y: {
        type: 'linear' as const,
        display: true,
        position: 'left' as const,
        title: {
          display: true,
          text: 'Price',
          color: '#3B82F6',
        },
        ticks: {
          color: '#3B82F6',
          callback: function(value: any) {
            return '$' + value.toFixed(2);
          },
        },
        grid: {
          color: 'rgba(59, 130, 246, 0.2)',
        },
      },
      y1: {
        type: 'linear' as const,
        display: true,
        position: 'right' as const,
        title: {
          display: true,
          text: 'RSI',
          color: '#10B981',
        },
        min: 0,
        max: 100,
        ticks: {
          color: '#10B981',
        },
        grid: {
          drawOnChartArea: false,
        },
      },
      y2: {
        type: 'linear' as const,
        display: false,
        position: 'right' as const,
      },
    },
  };

  if (isLoading) {
    return (
      <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
        <div className="flex items-center justify-center h-96">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-400"></div>
          <span className="ml-3 text-gray-400">Loading chart data...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
      <div className="px-6 py-4 bg-gray-750 border-b border-gray-700">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white">Price Chart with Indicators</h3>
          <div className="flex items-center space-x-4 text-sm text-gray-400">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-blue-500 rounded mr-2"></div>
              <span>Price</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-green-500 rounded mr-2"></div>
              <span>RSI</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-purple-500 rounded mr-2"></div>
              <span>MACD</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-yellow-500 rounded mr-2"></div>
              <span>Signal</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="p-6">
        <div className="h-96">
          <Line data={chartData} options={options} />
        </div>
      </div>

      {/* RSI Reference Lines */}
      <div className="px-6 pb-4">
        <div className="flex items-center justify-between text-xs text-gray-500">
          <span>RSI Oversold (30)</span>
          <span>RSI Overbought (70)</span>
        </div>
      </div>
    </div>
  );
};

export default TradingChart;
