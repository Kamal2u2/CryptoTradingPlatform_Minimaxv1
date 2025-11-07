import React, { useMemo } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  LineController,
  Title,
  Tooltip,
  Legend,
  TimeScale,
  ScatterController,
} from 'chart.js';
import { Chart } from 'react-chartjs-2';
import 'chartjs-adapter-date-fns';
import { type CombinedResults, type OHLCVData } from '../utils/tradingCalculations';
import { getSignalHistory, type SignalHistoryEntry } from '../utils/tradingEnhancements';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  LineController,
  Title,
  Tooltip,
  Legend,
  TimeScale,
  ScatterController
);

interface TradingChartProps {
  data: OHLCVData;
  results: CombinedResults;
  isLoading: boolean;
  symbol: string;
  timeframe: string;
}

const TradingChart: React.FC<TradingChartProps> = ({ data, results, isLoading, symbol, timeframe }) => {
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

    // Get signal history for the current symbol and timeframe
    const signalHistory = getSignalHistory();
    const filteredSignals = signalHistory.filter(
      signal => signal.symbol === symbol && signal.timeframe === timeframe
    );

    // Generate signal points (entry points)
    const signalPoints = filteredSignals.map(signal => ({
      x: signal.timestamp,
      y: signal.entryPrice,
      signal: signal,
    }));

    // Generate target points
    const targetPoints = filteredSignals.map(signal => ({
      x: signal.timestamp,
      y: signal.target,
      signal: signal,
    }));

    // Generate stop-loss points
    const stopLossPoints = filteredSignals.map(signal => ({
      x: signal.timestamp,
      y: signal.stopLoss,
      signal: signal,
    }));

    return {
      datasets: [
        // Main price line
        {
          label: 'Price',
          data: priceData,
          borderColor: '#3B82F6',
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          borderWidth: 2,
          yAxisID: 'y',
          tension: 0.1,
        },
        // Signal entry points
        {
          label: 'Signal Entry',
          data: signalPoints,
          type: 'scatter' as const,
          backgroundColor: (context: any) => {
            const signal = context.raw?.signal;
            if (!signal) return '#6B7280';
            return signal.signal > 0 ? '#10B981' : signal.signal < 0 ? '#EF4444' : '#F59E0B';
          },
          borderColor: (context: any) => {
            const signal = context.raw?.signal;
            if (!signal) return '#6B7280';
            return signal.signal > 0 ? '#10B981' : signal.signal < 0 ? '#EF4444' : '#F59E0B';
          },
          borderWidth: 2,
          pointRadius: 8,
          pointHoverRadius: 10,
          yAxisID: 'y',
          showLine: false,
        },
        // Target points
        {
          label: 'Target',
          data: targetPoints,
          type: 'scatter' as const,
          backgroundColor: '#22C55E',
          borderColor: '#22C55E',
          borderWidth: 1,
          pointRadius: 6,
          pointHoverRadius: 8,
          pointStyle: 'triangle',
          yAxisID: 'y',
          showLine: false,
        },
        // Stop-loss points
        {
          label: 'Stop Loss',
          data: stopLossPoints,
          type: 'scatter' as const,
          backgroundColor: '#EF4444',
          borderColor: '#EF4444',
          borderWidth: 1,
          pointRadius: 6,
          pointHoverRadius: 8,
          pointStyle: 'triangle',
          rotation: 180,
          yAxisID: 'y',
          showLine: false,
        },
        // Technical indicators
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
  }, [data, results, symbol, timeframe]);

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
            
            // Handle signal point tooltips
            if (label === 'Signal Entry' && context.raw?.signal) {
              const signal = context.raw.signal;
              return [
                `${signal.signalText} Signal`,
                `Entry: $${value.toFixed(2)}`,
                `Confidence: ${signal.confidence.toFixed(1)}%`,
                `Target: $${signal.target.toFixed(2)}`,
                `Stop Loss: $${signal.stopLoss.toFixed(2)}`,
                `R:R: 1:${signal.riskRewardRatio}`
              ];
            }
            
            // Handle target and stop-loss tooltips
            if ((label === 'Target' || label === 'Stop Loss') && context.raw?.signal) {
              const signal = context.raw.signal;
              return [
                `${label} - ${signal.signalText}`,
                `${label}: $${value.toFixed(2)}`,
                `Signal: ${signal.signalText}`,
                `Confidence: ${signal.confidence.toFixed(1)}%`
              ];
            }
            
            // Handle regular chart data tooltips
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
          <h3 className="text-lg font-semibold text-white">Price Chart with Indicators & Signals</h3>
          <div className="flex items-center space-x-4 text-sm text-gray-400">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-blue-500 rounded mr-2"></div>
              <span>Price</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
              <span>Buy Signal</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
              <span>Sell Signal</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-green-400 rounded mr-2" style={{clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)'}}></div>
              <span>Target</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-red-400 rounded mr-2" style={{clipPath: 'polygon(0% 0%, 100% 0%, 50% 100%)'}}></div>
              <span>Stop Loss</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-yellow-500 rounded mr-2"></div>
              <span>RSI</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-purple-500 rounded mr-2"></div>
              <span>MACD</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="p-6">
        <div className="h-96">
          <Chart type="line" data={chartData as any} options={options} />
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
