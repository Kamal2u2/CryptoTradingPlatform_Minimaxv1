import React, { useMemo } from 'react';
import { Clock, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { getSignalColor, getSignalText, type CombinedResults, type OHLCVData } from '../utils/tradingCalculations';

interface SignalHistoryProps {
  data: OHLCVData;
  results: CombinedResults;
}

const SignalHistory: React.FC<SignalHistoryProps> = ({ data, results }) => {
  const signalHistory = useMemo(() => {
    const history = [];
    const numPoints = Math.min(20, results.combinedSignals.length); // Show last 20 signals
    
    for (let i = results.combinedSignals.length - numPoints; i < results.combinedSignals.length; i++) {
      if (i >= 0 && i < data.timestamps.length) {
        history.push({
          timestamp: data.timestamps[i],
          price: data.closings[i],
          rsiSignal: results.rsiSignals[i] || 0,
          macdSignal: results.macdSignals[i] || 0,
          combinedSignal: results.combinedSignals[i] || 0,
          rsiValue: results.rsi[i] || 0,
          macdValue: results.macd.macd[i] || 0,
        });
      }
    }
    
    return history.reverse(); // Most recent first
  }, [data, results]);

  const getSignalIcon = (signal: number) => {
    if (signal === 1) return <TrendingUp className="w-4 h-4" />;
    if (signal === -1) return <TrendingDown className="w-4 h-4" />;
    return <Minus className="w-4 h-4" />;
  };

  const formatTime = (date: Date) => {
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: price < 1 ? 6 : 2,
      maximumFractionDigits: price < 1 ? 6 : 2,
    }).format(price);
  };

  return (
    <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
      <div className="px-6 py-4 bg-gray-750 border-b border-gray-700">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white flex items-center">
            <Clock className="w-5 h-5 mr-2" />
            Signal History
          </h3>
          <div className="text-sm text-gray-400">
            Last {signalHistory.length} periods
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Legend */}
        <div className="flex items-center justify-center space-x-6 mb-6 text-xs">
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-green-400 rounded"></div>
            <span className="text-gray-400">BUY Signal</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-red-400 rounded"></div>
            <span className="text-gray-400">SELL Signal</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-yellow-400 rounded"></div>
            <span className="text-gray-400">HOLD Signal</span>
          </div>
        </div>

        {/* Signal Timeline */}
        <div className="space-y-3">
          {signalHistory.map((entry, index) => (
            <div
              key={index}
              className={`border rounded-lg p-4 transition-all duration-200 hover:bg-gray-750 ${
                entry.combinedSignal === 1 ? 'border-green-400/30 bg-green-400/5' :
                entry.combinedSignal === -1 ? 'border-red-400/30 bg-red-400/5' :
                'border-yellow-400/30 bg-yellow-400/5'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className={`${getSignalColor(entry.combinedSignal)}`}>
                    {getSignalIcon(entry.combinedSignal)}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className={`font-semibold ${getSignalColor(entry.combinedSignal)}`}>
                        {getSignalText(entry.combinedSignal)}
                      </span>
                      <span className="text-xs text-gray-400">
                        {formatTime(entry.timestamp)}
                      </span>
                    </div>
                    <div className="text-sm text-gray-400">
                      {formatPrice(entry.price)}
                    </div>
                  </div>
                </div>
                
                {/* Strategy Breakdown */}
                <div className="flex items-center space-x-4 text-xs">
                  <div className="text-center">
                    <div className="text-gray-400">RSI</div>
                    <div className={`font-medium ${getSignalColor(entry.rsiSignal)}`}>
                      {getSignalText(entry.rsiSignal)}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-gray-400">MACD</div>
                    <div className={`font-medium ${getSignalColor(entry.macdSignal)}`}>
                      {getSignalText(entry.macdSignal)}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-gray-400">Combined</div>
                    <div className={`font-semibold ${getSignalColor(entry.combinedSignal)}`}>
                      {getSignalText(entry.combinedSignal)}
                    </div>
                  </div>
                </div>
              </div>

              {/* Indicator Values */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                <div className="bg-gray-700 rounded p-2">
                  <div className="text-gray-400">RSI Value</div>
                  <div className="text-white font-mono">
                    {entry.rsiValue.toFixed(2)}
                  </div>
                </div>
                <div className="bg-gray-700 rounded p-2">
                  <div className="text-gray-400">MACD Value</div>
                  <div className="text-white font-mono">
                    {entry.macdValue.toFixed(4)}
                  </div>
                </div>
                <div className="bg-gray-700 rounded p-2">
                  <div className="text-gray-400">Price</div>
                  <div className="text-white font-mono">
                    {formatPrice(entry.price)}
                  </div>
                </div>
                <div className="bg-gray-700 rounded p-2">
                  <div className="text-gray-400">Time</div>
                  <div className="text-white font-mono">
                    {entry.timestamp.toLocaleTimeString('en-US', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Statistics */}
        <div className="mt-6 pt-4 border-t border-gray-700">
          <h4 className="text-sm font-semibold text-white mb-3">Recent Performance Summary</h4>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            <div className="text-center">
              <div className="text-gray-400">BUY Signals</div>
              <div className="text-lg font-bold text-green-400">
                {signalHistory.filter(entry => entry.combinedSignal === 1).length}
              </div>
            </div>
            <div className="text-center">
              <div className="text-gray-400">SELL Signals</div>
              <div className="text-lg font-bold text-red-400">
                {signalHistory.filter(entry => entry.combinedSignal === -1).length}
              </div>
            </div>
            <div className="text-center">
              <div className="text-gray-400">HOLD Signals</div>
              <div className="text-lg font-bold text-yellow-400">
                {signalHistory.filter(entry => entry.combinedSignal === 0).length}
              </div>
            </div>
            <div className="text-center">
              <div className="text-gray-400">Total Periods</div>
              <div className="text-lg font-bold text-white">
                {signalHistory.length}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignalHistory;
