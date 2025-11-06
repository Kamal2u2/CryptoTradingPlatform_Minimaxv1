import React, { useState, useEffect } from 'react';
import { getSignalHistory, type SignalHistoryEntry } from '../utils/tradingEnhancements';

interface SignalFrequencyData {
  timeframe: string;
  signalCount: number;
  lastSignal: number;
  averageInterval: number;
  buySignals: number;
  sellSignals: number;
  holdSignals: number;
}

interface SignalFrequencyMonitorProps {
  selectedSymbol: string;
  selectedTimeframe: string;
}

const SignalFrequencyMonitor: React.FC<SignalFrequencyMonitorProps> = ({
  selectedSymbol,
  selectedTimeframe
}) => {
  const [frequencyData, setFrequencyData] = useState<SignalFrequencyData[]>([]);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const calculateFrequencies = () => {
      const history = getSignalHistory();
      const symbolHistory = history.filter(entry => entry.symbol === selectedSymbol);
      
      const timeframeData: Record<string, SignalHistoryEntry[]> = {};
      
      // Group signals by timeframe
      symbolHistory.forEach(entry => {
        if (!timeframeData[entry.timeframe]) {
          timeframeData[entry.timeframe] = [];
        }
        timeframeData[entry.timeframe].push(entry);
      });

      // Calculate frequency metrics for each timeframe
      const frequencies: SignalFrequencyData[] = Object.entries(timeframeData).map(([timeframe, signals]) => {
        const sortedSignals = signals.sort((a, b) => a.timestamp - b.timestamp);
        const buySignals = signals.filter(s => s.signal > 0).length;
        const sellSignals = signals.filter(s => s.signal < 0).length;
        const holdSignals = signals.filter(s => s.signal === 0).length;
        
        // Calculate average interval between signals
        let averageInterval = 0;
        if (sortedSignals.length > 1) {
          const intervals: number[] = [];
          for (let i = 1; i < sortedSignals.length; i++) {
            intervals.push(sortedSignals[i].timestamp - sortedSignals[i - 1].timestamp);
          }
          averageInterval = intervals.reduce((a, b) => a + b, 0) / intervals.length;
        }

        return {
          timeframe,
          signalCount: signals.length,
          lastSignal: sortedSignals.length > 0 ? sortedSignals[sortedSignals.length - 1].timestamp : 0,
          averageInterval,
          buySignals,
          sellSignals,
          holdSignals
        };
      });

      // Sort by timeframe frequency expectation (1m highest, 1w lowest)
      const timeframeOrder = ['1m', '5m', '15m', '30m', '1h', '4h', '1d', '3d', '1w'];
      frequencies.sort((a, b) => timeframeOrder.indexOf(a.timeframe) - timeframeOrder.indexOf(b.timeframe));
      
      setFrequencyData(frequencies);
    };

    calculateFrequencies();
    
    // Update every 5 seconds to show real-time signal generation
    const interval = setInterval(calculateFrequencies, 5000);
    return () => clearInterval(interval);
  }, [selectedSymbol]);

  const formatTimeAgo = (timestamp: number): string => {
    if (!timestamp) return 'Never';
    const now = Date.now();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);
    
    if (minutes > 0) return `${minutes}m ${seconds}s ago`;
    return `${seconds}s ago`;
  };

  const formatAverageInterval = (interval: number): string => {
    if (!interval) return 'N/A';
    const minutes = Math.floor(interval / 60000);
    const seconds = Math.floor((interval % 60000) / 1000);
    
    if (minutes > 0) return `${minutes}m ${seconds}s`;
    return `${seconds}s`;
  };

  const getExpectedFrequency = (timeframe: string): string => {
    switch (timeframe) {
      case '1m': return '20-50/day';
      case '5m': return '10-20/day';
      case '15m': return '5-10/day';
      case '30m': return '3-7/day';
      case '1h': return '2-5/day';
      case '4h': return '1-3/day';
      case '1d': return '1/2-3days';
      case '3d': return '1/week';
      case '1w': return '1/2weeks';
      default: return 'Unknown';
    }
  };

  const getFrequencyStatus = (data: SignalFrequencyData): { status: string; color: string } => {
    const timeframes = ['1m', '5m', '15m', '30m', '1h', '4h', '1d', '3d', '1w'];
    const expectedCounts = [35, 15, 7, 5, 3, 2, 1, 0.5, 0.25];
    const timeframeIndex = timeframes.indexOf(data.timeframe);
    const expectedCount = expectedCounts[timeframeIndex] || 1;
    
    // Calculate signals per day based on current count and time since first signal
    const history = getSignalHistory();
    const symbolHistory = history.filter(entry => 
      entry.symbol === selectedSymbol && entry.timeframe === data.timeframe
    );
    
    if (symbolHistory.length === 0) {
      return { status: 'No Signals', color: 'text-gray-400' };
    }

    const firstSignal = Math.min(...symbolHistory.map(s => s.timestamp));
    const daysSinceFirst = (Date.now() - firstSignal) / (1000 * 60 * 60 * 24);
    const signalsPerDay = daysSinceFirst > 0 ? symbolHistory.length / daysSinceFirst : 0;
    
    if (signalsPerDay >= expectedCount * 0.8) {
      return { status: 'Optimal', color: 'text-green-400' };
    } else if (signalsPerDay >= expectedCount * 0.3) {
      return { status: 'Low', color: 'text-yellow-400' };
    } else {
      return { status: 'Very Low', color: 'text-red-400' };
    }
  };

  return (
    <div className="bg-gray-800 rounded-lg border border-gray-700">
      <div className="px-4 py-3 bg-gray-700 border-b border-gray-600 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white flex items-center">
          📊 Signal Frequency Monitor
          <span className="ml-2 text-sm text-gray-300">
            ({selectedSymbol} • Real-time)
          </span>
        </h3>
        <button
          onClick={() => setIsVisible(!isVisible)}
          className="text-gray-400 hover:text-white text-sm"
        >
          {isVisible ? 'Hide' : 'Show'} Details
        </button>
      </div>
      
      {isVisible && (
        <div className="p-4 space-y-3">
          {frequencyData.length === 0 ? (
            <div className="text-center text-gray-400 py-8">
              <p>No signal history available yet.</p>
              <p className="text-sm mt-1">Switch between timeframes to generate signals.</p>
            </div>
          ) : (
            <>
              {frequencyData.map((data) => {
                const status = getFrequencyStatus(data);
                const isSelected = data.timeframe === selectedTimeframe;
                
                return (
                  <div
                    key={data.timeframe}
                    className={`p-3 rounded border ${
                      isSelected ? 'border-blue-500 bg-blue-900/20' : 'border-gray-600 bg-gray-700/50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <span className={`font-semibold ${isSelected ? 'text-blue-400' : 'text-white'}`}>
                          {data.timeframe}
                        </span>
                        {isSelected && (
                          <span className="text-xs bg-blue-600 text-white px-2 py-1 rounded">
                            Active
                          </span>
                        )}
                        <span className={`text-xs font-medium ${status.color}`}>
                          {status.status}
                        </span>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-gray-300">
                          {data.signalCount} signals
                        </div>
                        <div className="text-xs text-gray-400">
                          Avg: {formatAverageInterval(data.averageInterval)}
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="text-gray-400 mb-1">Signal Breakdown</div>
                        <div className="flex space-x-4">
                          <span className="text-green-400">↑ {data.buySignals}</span>
                          <span className="text-red-400">↓ {data.sellSignals}</span>
                          <span className="text-yellow-400">⏸ {data.holdSignals}</span>
                        </div>
                      </div>
                      <div>
                        <div className="text-gray-400 mb-1">Last Signal</div>
                        <div className="text-white">
                          {formatTimeAgo(data.lastSignal)}
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-2 text-xs text-gray-400">
                      Expected: {getExpectedFrequency(data.timeframe)} per day
                    </div>
                  </div>
                );
              })}
            </>
          )}
          
          <div className="mt-4 p-3 bg-gray-700/50 rounded border border-gray-600">
            <h4 className="text-sm font-semibold text-white mb-2">Signal Generation Status</h4>
            <div className="text-xs text-gray-300 space-y-1">
              <div>• 1M: Should generate signals every 2-5 minutes during active markets</div>
              <div>• 5M: Should generate 3-5 signals per hour</div>
              <div>• Signal frequency should scale properly with timeframe</div>
              <div>• Shorter timeframes have looser criteria for more opportunities</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SignalFrequencyMonitor;
