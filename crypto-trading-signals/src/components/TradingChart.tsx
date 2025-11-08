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
import { getSignalHistory, saveSignalToHistory, type SignalHistoryEntry } from '../utils/tradingEnhancements';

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

  const resetZoom = () => {
    if (chartRef.current) {
      chartRef.current.resetZoom();
    }
  };

  // Track signal changes to force chart updates
  const [signalVersion, setSignalVersion] = React.useState(0);
  
  // Update signal version when signal history changes
  React.useEffect(() => {
    console.log('🎯 [CHART SIGNAL LISTENER] Setting up signal change listeners');
    
    const updateSignalVersion = () => {
      console.log('🔄 [CHART SIGNAL LISTENER] Signal version updated, incrementing...');
      setSignalVersion(prev => {
        const newVersion = prev + 1;
        console.log('🔢 [CHART SIGNAL LISTENER] Version changed:', JSON.stringify({ oldVersion: prev, newVersion }, null, 2));
        return newVersion;
      });
    };
    
    // Listen for signal storage changes
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'cryptoTradingSignals_history') {
        console.log('💾 [CHART STORAGE LISTENER] Storage change detected:', JSON.stringify({ key: e.key, newValue: e.newValue ? 'DATA_EXISTS' : 'NO_DATA' }, null, 2));
        updateSignalVersion();
      }
    };
    
    // Listen for custom signal events
    const handleSignalAdded = (event: CustomEvent) => {
      console.log('📡 [CHART CUSTOM LISTENER] signalAdded received:', JSON.stringify({ 
        signalId: event.detail?.id, 
        symbol: event.detail?.symbol, 
        timeframe: event.detail?.timeframe 
      }, null, 2));
      updateSignalVersion();
    };
    
    const handleSignalUpdated = (event: CustomEvent) => {
      console.log('📡 [CHART CUSTOM LISTENER] signalUpdated received:', JSON.stringify({ 
        signalId: event.detail?.signalId, 
        action: event.detail?.action 
      }, null, 2));
      updateSignalVersion();
    };
    
    const handleSignalRemoved = (event: CustomEvent) => {
      console.log('📡 [CHART CUSTOM LISTENER] signalRemoved received:', JSON.stringify({ 
        signalId: event.detail?.signalId 
      }, null, 2));
      updateSignalVersion();
    };
    
    // Add event listeners
    window.addEventListener('signalUpdated', handleSignalUpdated);
    window.addEventListener('signalAdded', handleSignalAdded);
    window.addEventListener('signalRemoved', handleSignalRemoved);
    window.addEventListener('storage', handleStorageChange);
    
    console.log('✅ [CHART SIGNAL LISTENER] All listeners set up');
    
    // Poll for changes with timeframe-optimized intervals
    const getPollInterval = (timeframe: string) => {
      switch (timeframe) {
        case '1m': return 10000;  // 10 seconds for scalping
        case '5m': return 15000;  // 15 seconds for short-term
        case '15m': return 30000; // 30 seconds for moderate
        default: return 30000;    // 30 seconds for longer timeframes
      }
    };

    const pollInterval = setInterval(() => {
      console.log(`⏰ [CHART POLLING] Poll update triggered (${timeframe} = ${getPollInterval(timeframe)/1000}s)`);
      updateSignalVersion();
    }, getPollInterval(timeframe));
    
    return () => {
      console.log('🧹 [CHART SIGNAL LISTENER] Cleaning up listeners');
      window.removeEventListener('signalUpdated', handleSignalUpdated);
      window.removeEventListener('signalAdded', handleSignalAdded);
      window.removeEventListener('signalRemoved', handleSignalRemoved);
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(pollInterval);
    };
  }, []);

  const chartData = useMemo(() => {
    console.log('📊 [CHART DATA CALCULATION] Recalculating for:', JSON.stringify({ symbol, timeframe, signalVersion, dataCount: data?.closings?.length || 0 }, null, 2));
    
    // Always get fresh signal history
    const signalHistory = getSignalHistory();
    console.log('📊 [CHART DATA] Total signals in history:', JSON.stringify({ totalCount: signalHistory.length }, null, 2));
    
    // Flexible signal filtering: show signals for current symbol, or all recent signals if none exist for current symbol
    const symbolSignals = signalHistory.filter(signal => signal.symbol === symbol);
    const filteredSignals = symbolSignals.length > 0 ? symbolSignals : signalHistory.slice(-5); // Show last 5 signals if no current symbol signals
    const showFallbackMessage = symbolSignals.length === 0;
    
    console.log('📊 [CHART FILTER]', JSON.stringify({ 
      totalSignals: signalHistory.length,
      currentSymbolSignals: symbolSignals.length,
      usingFallback: showFallbackMessage,
      reason: symbolSignals.length > 0 ? 'Same symbol' : 'No signals for current symbol - showing recent signals'
    }, null, 2));
    
    console.log('📊 [CHART DATA] Filtered signals for', JSON.stringify({ symbol, timeframe, count: filteredSignals.length }, null, 2));

    // Generate signal points (entry points) with exact timestamps
    const signalPoints = filteredSignals.map(signal => ({
      x: signal.timestamp,
      y: signal.entryPrice,
      signal: signal,
    }));

    // Separate buy and sell signals for better visual distinction
    const buySignals = signalPoints.filter(point => point.signal.signal > 0);
    const sellSignals = signalPoints.filter(point => point.signal.signal < 0);

    console.log('📊 [CHART DATA] Signal breakdown:', JSON.stringify({ 
      totalPoints: signalPoints.length, 
      buySignals: buySignals.length, 
      sellSignals: sellSignals.length,
      buyData: buySignals.map(s => ({ x: s.x, y: s.y, signalText: s.signal.signalText })),
      sellData: sellSignals.map(s => ({ x: s.x, y: s.y, signalText: s.signal.signalText }))
    }, null, 2));

    // Create price data only if we have valid data
    const priceData = data && data.closings && data.timestamps && data.closings.length > 0 
      ? data.closings.map((price, index) => ({
          x: data.timestamps[index],
          y: price,
        }))
      : [];

    return {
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
  }, [symbol, timeframe, signalVersion, data.closings?.length, data.timestamps?.length]);

  // Force chart update when data changes
  useEffect(() => {
    const updateChart = () => {
      if (chartRef.current && chartData) {
        // Ensure chart is updated with new data
        chartRef.current.update('none');
      }
    };

    // Small delay to ensure chart is ready
    const timer = setTimeout(updateChart, 50);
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

  // Always show chart, even if data is loading - this ensures signals are visible
  const hasData = data && data.closings && data.timestamps && data.closings.length > 0;
  const hasSignals = getSignalHistory().filter(signal => signal.symbol === symbol && signal.timeframe === timeframe).length > 0;
  
  // Check if we need to show fallback signals
  const showFallbackMessage = getSignalHistory().filter(signal => signal.symbol === symbol).length === 0;

  if (isLoading && !hasSignals) {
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
        <div className="h-[500px] relative">
          <Chart 
            key={`trading-chart-${symbol}-${timeframe}`} 
            ref={chartRef}
            type="line" 
            data={chartData as any} 
            options={options} 
          />
          
          {/* Show loading indicator if data is not available but signals exist */}
          {(!hasData && hasSignals) && (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50 rounded">
              <div className="text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-400 mx-auto mb-2"></div>
                <div className="text-sm text-gray-400">
                  Loading price data...
                  <br />
                  <span className="text-xs">Signals are available and will display once data loads</span>
                </div>
              </div>
            </div>
          )}
          
          {/* Signal fallback notification */}
          {showFallbackMessage && (
            <div className="absolute top-2 left-2 bg-blue-900 bg-opacity-75 rounded p-2 text-xs text-blue-200 max-w-xs">
              <div className="font-medium">📊 Signal Notice</div>
              <div>No signals for {symbol} yet.</div>
              <div>Showing recent signals from other symbols.</div>
              <div className="mt-1">
                <button 
                  onClick={() => {
                    console.log('🔄 [GENERATE SIGNALS] Triggering signal generation for current symbol');
                    window.dispatchEvent(new CustomEvent('generateSignalsForSymbol', { detail: { symbol, timeframe } }));
                  }}
                  className="bg-blue-600 text-white px-2 py-1 rounded text-xs mt-1"
                >
                  Generate Signals
                </button>
              </div>
            </div>
          )}

          {/* Debug info - remove in production */}
          <div className="absolute top-2 right-2 bg-gray-900 bg-opacity-75 rounded p-2 text-xs text-gray-400 max-w-xs">
            <div>Data: {hasData ? '✅' : '❌'} ({data?.closings?.length || 0} points)</div>
            <div>Signals: {hasSignals ? '✅' : '❌'} ({getSignalHistory().length} total)</div>
            <div>Filtered: {getSignalHistory().filter(s => s.symbol === symbol && s.timeframe === timeframe).length}</div>
            <div>Version: {signalVersion}</div>
            <div>Symbol: {symbol}</div>
            <div>Timeframe: {timeframe}</div>
            <div className="mt-1 text-yellow-400">Quick Signal Actions</div>
            <button 
              onClick={() => {
                console.log('🔧 [QUICK SIGNAL] Adding signal for current chart symbol/timeframe');
                const testSignal = {
                  id: 'quick_' + Date.now(),
                  timestamp: Date.now() - 30000, // 30 seconds ago
                  symbol: symbol,
                  timeframe: timeframe,
                  signal: 1 as -1 | -0.5 | 0 | 0.5 | 1,
                  signalText: 'BUY' as 'SELL' | 'HOLD' | 'BUY' | 'BUY*' | 'SELL*',
                  confidence: 78,
                  entryPrice: data?.closings?.[data.closings.length - 1] || 50000,
                  target: (data?.closings?.[data.closings.length - 1] || 50000) * 1.02,
                  stopLoss: (data?.closings?.[data.closings.length - 1] || 50000) * 0.98,
                  riskRewardRatio: 2.5 as 2 | 2.5 | 3,
                  strategy: 'Combined' as const
                };
                saveSignalToHistory(testSignal);
                window.dispatchEvent(new CustomEvent('signalAdded', { detail: testSignal }));
              }}
              className="bg-green-600 text-white px-1 py-0.5 rounded text-xs mt-1 mr-1"
            >
              Quick Signal
            </button>
            <button 
              onClick={() => {
                console.log('🔧 [FORCE SIGNAL TEST] Adding test signal for current chart symbol/timeframe');
                const testSignal = {
                  id: 'test_' + Date.now(),
                  timestamp: Date.now() - 60000, // 1 minute ago
                  symbol: symbol,
                  timeframe: timeframe,
                  signal: 1 as -1 | -0.5 | 0 | 0.5 | 1,
                  signalText: 'BUY' as 'SELL' | 'HOLD' | 'BUY' | 'BUY*' | 'SELL*',
                  confidence: 85,
                  entryPrice: data?.closings?.[data.closings.length - 1] || 50000,
                  target: (data?.closings?.[data.closings.length - 1] || 50000) * 1.02,
                  stopLoss: (data?.closings?.[data.closings.length - 1] || 50000) * 0.98,
                  riskRewardRatio: 2.5 as 2 | 2.5 | 3,
                  strategy: 'Combined' as const
                };
                saveSignalToHistory(testSignal);
                window.dispatchEvent(new CustomEvent('signalAdded', { detail: testSignal }));
              }}
              className="bg-blue-600 text-white px-1 py-0.5 rounded text-xs mt-1"
            >
              Add Test Signal
            </button>
            {signalVersion === 0 && (
              <div className="text-yellow-400">⚠️ No signal changes detected</div>
            )}
          </div>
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
