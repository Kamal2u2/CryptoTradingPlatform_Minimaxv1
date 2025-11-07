import React, { useMemo, useRef, useEffect } from 'react';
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
import zoomPlugin from 'chartjs-plugin-zoom';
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
  ScatterController,
  zoomPlugin
);

interface TradingChartProps {
  data: OHLCVData;
  results: CombinedResults;
  isLoading: boolean;
  symbol: string;
  timeframe: string;
}

const TradingChart: React.FC<TradingChartProps> = ({ data, results, isLoading, symbol, timeframe }) => {
  const chartRef = useRef<any>(null);
  const previousChartData = useRef<any>(null);

  const resetZoom = () => {
    if (chartRef.current) {
      chartRef.current.resetZoom();
    }
  };

  // Compare chart data to prevent unnecessary updates (only price data, not signals)
  const isDataIdentical = (newData: any, oldData: any) => {
    if (!oldData) return false;
    
    // Only compare price data, not signal data (which updates frequently)
    const newPriceData = newData.datasets[0]?.data;
    const oldPriceData = oldData.datasets[0]?.data;
    
    if (!newPriceData || !oldPriceData) return false;
    if (newPriceData.length !== oldPriceData.length) return false;
    
    // Compare price data points
    for (let i = 0; i < newPriceData.length; i++) {
      if (JSON.stringify(newPriceData[i]) !== JSON.stringify(oldPriceData[i])) {
        return false;
      }
    }
    
    return true;
  };

  const chartData = useMemo(() => {
    const priceData = data.closings.map((price, index) => ({
      x: data.timestamps[index],
      y: price,
    }));

    // Get signal history for the current symbol and timeframe
    const signalHistory = getSignalHistory();
    const filteredSignals = signalHistory.filter(
      signal => signal.symbol === symbol && signal.timeframe === timeframe
    );

    // Generate signal points (entry points) with exact timestamps
    const signalPoints = filteredSignals.map(signal => ({
      x: signal.timestamp,
      y: signal.entryPrice,
      signal: signal,
    }));

    // Separate buy and sell signals for better visual distinction
    const buySignals = signalPoints.filter(point => point.signal.signal > 0);
    const sellSignals = signalPoints.filter(point => point.signal.signal < 0);

    const newChartData = {
      datasets: [
        // Clean price line only
        {
          label: 'Price',
          data: priceData,
          borderColor: '#3B82F6',
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          borderWidth: 2,
          yAxisID: 'y',
          tension: 0.1,
        },
        // Buy signals
        {
          label: 'Buy Signal',
          data: buySignals,
          type: 'scatter' as const,
          backgroundColor: '#10B981',
          borderColor: '#10B981',
          borderWidth: 2,
          pointRadius: 10,
          pointHoverRadius: 12,
          pointStyle: 'circle',
          yAxisID: 'y',
          showLine: false,
        },
        // Sell signals
        {
          label: 'Sell Signal',
          data: sellSignals,
          type: 'scatter' as const,
          backgroundColor: '#EF4444',
          borderColor: '#EF4444',
          borderWidth: 2,
          pointRadius: 10,
          pointHoverRadius: 12,
          pointStyle: 'circle',
          yAxisID: 'y',
          showLine: false,
        },
      ],
    };

    // Only update if data is actually different
    const shouldUpdate = !isDataIdentical(newChartData, previousChartData.current);
    if (shouldUpdate) {
      previousChartData.current = newChartData;
    }
    
    return shouldUpdate ? newChartData : (previousChartData.current || newChartData);
  }, [symbol, timeframe, data.closings.length]); // Only depend on stable data, not the changing signal history

  // Effect to preserve zoom state during chart updates
  useEffect(() => {
    if (chartRef.current && previousChartData.current) {
      const chart = chartRef.current;
      // Get current zoom state before potential recreation
      const currentZoom = chart.zoomPluginInstance ? {
        scaleX: chart.scales.x?.startAngle,
        scaleY: chart.scales.y?.startAngle,
        panX: chart.scales.x?.min,
        panY: chart.scales.y?.min,
        zoomX: chart.zoomPluginInstance.zoomX,
        zoomY: chart.zoomPluginInstance.zoomY
      } : null;
      
      if (currentZoom) {
        // Store zoom state for restoration after data update
        chartRef.current._preservedZoomState = currentZoom;
      }
    }
  }, [chartData]);

  // Effect to update signals on existing chart without recreating
  useEffect(() => {
    const updateChartSignals = () => {
      if (chartRef.current && chartRef.current.data) {
        const signalHistory = getSignalHistory();
        const filteredSignals = signalHistory.filter(
          signal => signal.symbol === symbol && signal.timeframe === timeframe
        );

        // Generate signal points
        const signalPoints = filteredSignals.map(signal => ({
          x: signal.timestamp,
          y: signal.entryPrice,
          signal: signal,
        }));

        // Separate buy and sell signals
        const buySignals = signalPoints.filter(point => point.signal.signal > 0);
        const sellSignals = signalPoints.filter(point => point.signal.signal < 0);

        // Update only the signal datasets, keeping the price data intact
        const chart = chartRef.current;
        chart.data.datasets[1].data = buySignals; // Buy signals dataset
        chart.data.datasets[2].data = sellSignals; // Sell signals dataset
        
        // Update chart without animation
        chart.update('none');
      }
    };

    // Update signals when they change
    const timer = setTimeout(updateChartSignals, 50);
    return () => clearTimeout(timer);
  }, [symbol, timeframe, data.closings.length]); // Only trigger on data changes, not signal history changes

  // Effect to restore zoom state after chart updates
  useEffect(() => {
    const restoreZoom = () => {
      if (chartRef.current && chartRef.current._preservedZoomState) {
        const chart = chartRef.current;
        const zoomState = chartRef.current._preservedZoomState;
        
        try {
          // Restore zoom state if chart supports it
          if (chart.zoomPluginInstance && chart.scales) {
            // Delay restoration to allow chart to fully update
            setTimeout(() => {
              try {
                chart.restoreZoom();
              } catch (error) {
                console.log('Zoom restoration not available, manual reset required');
              }
            }, 100);
          }
        } catch (error) {
          console.log('Could not restore zoom state:', error);
        }
      }
    };

    // Restore zoom after a short delay to ensure chart is ready
    const timer = setTimeout(restoreZoom, 100);
    return () => clearTimeout(timer);
  }, [chartData]);

  const options = useMemo(() => ({
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: 'index' as const,
      intersect: false,
    },
    animation: {
      duration: 0 // Disable animation to prevent chart reset
    },
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          color: '#D1D5DB',
          font: {
            size: 14,
          },
          padding: 20,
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
            if ((label === 'Buy Signal' || label === 'Sell Signal') && context.raw?.signal) {
              const signal = context.raw.signal;
              return [
                `${signal.signalText} Signal`,
                `Price: $${value.toFixed(2)}`,
                `Confidence: ${signal.confidence.toFixed(1)}%`,
                `Target: $${signal.target.toFixed(2)}`,
                `Stop Loss: $${signal.stopLoss.toFixed(2)}`,
                `Risk:Reward 1:${signal.riskRewardRatio}`,
                `Time: ${new Date(signal.timestamp).toLocaleString()}`
              ];
            }
            
            // Handle price tooltip
            if (label === 'Price') {
              return `Price: $${value.toFixed(2)}`;
            }
            
            return `${label}: ${value.toFixed(2)}`;
          },
        },
      },
      zoom: {
        zoom: {
          wheel: {
            enabled: true,
          },
          pinch: {
            enabled: true
          },
          mode: 'xy' as const,
        },
        pan: {
          enabled: true,
          mode: 'xy' as const,
        },
        limits: {
          zoom: {
            min: 0.1,
            max: 10
          }
        }
      },
    },
    scales: {
      x: {
        type: 'time' as const,
        time: {
          displayFormats: {
            minute: 'MMM dd HH:mm',
            hour: 'MMM dd HH:mm',
            day: 'MMM dd',
            week: 'MMM dd',
            month: 'MMM yyyy',
          },
        },
        ticks: {
          color: '#9CA3AF',
          maxRotation: 0,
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
          text: 'Price (USD)',
          color: '#3B82F6',
          font: {
            size: 14,
            weight: 'bold' as const,
          },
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
    },
  }), []); // Empty dependency array to prevent options recreation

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
          <h3 className="text-lg font-semibold text-white">Zoomable Price Chart with Signal History</h3>
          <div className="flex items-center space-x-4">
            <button
              onClick={resetZoom}
              className="bg-gray-600 hover:bg-gray-500 text-white px-3 py-1 rounded text-sm transition-colors"
              title="Reset Zoom"
            >
              Reset Zoom
            </button>
            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-blue-500 rounded mr-2"></div>
                <span>Price Line</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                <span>Buy Signals</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
                <span>Sell Signals</span>
              </div>
              <div className="text-xs text-gray-500">
                Scroll to zoom • Drag to pan • Click markers for details
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="p-6">
        <div className="h-[500px]">
          <Chart 
            key={`${symbol}-${timeframe}-${data.closings.length > 0 ? 'stable' : 'loading'}`} 
            ref={chartRef}
            type="line" 
            data={chartData as any} 
            options={options} 
          />
        </div>
      </div>

      {/* Signal Performance Info */}
      <div className="px-6 pb-4">
        <div className="text-xs text-gray-500">
          <span className="mr-4">Green markers = Buy signals</span>
          <span className="mr-4">Red markers = Sell signals</span>
          <span className="mr-4">Use mouse wheel or pinch to zoom</span>
          <span>Drag to pan around chart</span>
        </div>
      </div>
    </div>
  );
};

export default TradingChart;
