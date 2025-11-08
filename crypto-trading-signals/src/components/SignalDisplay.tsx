import React, { useMemo } from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { formatPrice, formatPercent, getSignalColor, getSignalBgColor, type CombinedResults } from '../utils/tradingCalculations';

interface SignalDisplayProps {
  symbol: string;
  timeframe: string;
  results: CombinedResults;
}

const SignalDisplay: React.FC<SignalDisplayProps> = ({
  symbol,
  timeframe,
  results,
}) => {
  const { currentSignal, currentPrice, priceChange, priceChangePercent } = results;
  
  // Memoize derived values to prevent unnecessary calculations
  const signalIcon = useMemo(() => {
    if (currentSignal.signal === 1) return <TrendingUp className="w-6 h-6" />;
    if (currentSignal.signal === -1) return <TrendingDown className="w-6 h-6" />;
    return <Minus className="w-6 h-6" />;
  }, [currentSignal.signal]);

  const signalBorder = useMemo(() => {
    if (currentSignal.signal === 1) return 'border-green-400';
    if (currentSignal.signal === -1) return 'border-red-400';
    return 'border-yellow-400';
  }, [currentSignal.signal]);

  const formattedData = useMemo(() => ({
    formattedPrice: formatPrice(currentPrice),
    formattedChange: formatPrice(Math.abs(priceChange)),
    formattedPercent: formatPercent(priceChangePercent)
  }), [currentPrice, priceChange, priceChangePercent]);

  return (
    <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
      <div className="px-6 py-4 bg-gray-750 border-b border-gray-700">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-white">Current Signal</h2>
          <div className="text-sm text-gray-400">
            {symbol} • {timeframe.toUpperCase()}
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Signal Display */}
          <div className="lg:col-span-2">
            <div className={`bg-gray-700 rounded-lg border-2 ${signalBorder} p-6`}>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className={getSignalColor(currentSignal.signal)}>
                    {signalIcon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">
                      {currentSignal.signalText}
                    </h3>
                    <p className="text-gray-400">
                      Combined Strategy Signal
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-400">Confidence</div>
                  <div className="text-lg font-semibold text-white">
                    {(currentSignal?.confidence || 0).toFixed(1)}%
                  </div>
                </div>
              </div>
              
              {/* Confidence Bar */}
              <div className="w-full bg-gray-600 rounded-full h-2 mb-4">
                <div
                  className={`h-2 rounded-full transition-all duration-500 ${
                    currentSignal.signal === 1 ? 'bg-green-400' :
                    currentSignal.signal === -1 ? 'bg-red-400' : 'bg-yellow-400'
                  }`}
                  style={{ width: `${currentSignal.confidence}%` }}
                ></div>
              </div>

              {/* Strategy Breakdown */}
              <div className="grid grid-cols-3 gap-4 mt-6">
                <div className="text-center">
                  <div className="text-sm text-gray-400 mb-1">RSI Signal</div>
                  <div className={`text-lg font-semibold ${getSignalColor(results.rsiSignals[results.rsiSignals.length - 1])}`}>
                    {results.rsiSignals[results.rsiSignals.length - 1] === 1 ? 'BUY' : 
                     results.rsiSignals[results.rsiSignals.length - 1] === -1 ? 'SELL' : 'HOLD'}
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-sm text-gray-400 mb-1">MACD Signal</div>
                  <div className={`text-lg font-semibold ${getSignalColor(results.macdSignals[results.macdSignals.length - 1])}`}>
                    {results.macdSignals[results.macdSignals.length - 1] === 1 ? 'BUY' : 
                     results.macdSignals[results.macdSignals.length - 1] === -1 ? 'SELL' : 'HOLD'}
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-sm text-gray-400 mb-1">Combined</div>
                  <div className={`text-lg font-semibold ${getSignalColor(currentSignal.signal)}`}>
                    {currentSignal.signalText}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Price Information */}
          <div className="space-y-4">
            <div className="bg-gray-700 rounded-lg p-4">
              <div className="text-sm text-gray-400 mb-1">Current Price</div>
              <div className="text-2xl font-bold text-white mb-2">
                {formattedData.formattedPrice}
              </div>
              <div className={`text-sm flex items-center ${
                priceChangePercent >= 0 ? 'text-green-400' : 'text-red-400'
              }`}>
                {priceChangePercent >= 0 ? '+' : ''}{formattedData.formattedChange}
                ({formattedData.formattedPercent})
              </div>
            </div>

            <div className="bg-gray-700 rounded-lg p-4">
              <div className="text-sm text-gray-400 mb-2">Latest Indicators</div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-300">RSI:</span>
                  <span className="text-white font-mono">
                    {results.rsi && results.rsi.length > 0 ? results.rsi[results.rsi.length - 1].toFixed(2) : '--'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">MACD:</span>
                  <span className="text-white font-mono">
                    {results.macd?.macd && results.macd.macd.length > 0 ? results.macd.macd[results.macd.macd.length - 1].toFixed(4) : '--'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">Signal:</span>
                  <span className="text-white font-mono">
                    {results.macd?.signal && results.macd.signal.length > 0 ? results.macd.signal[results.macd.signal.length - 1].toFixed(4) : '--'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">Histogram:</span>
                  {(() => {
                    const lastValue = results.macd?.histogram && results.macd.histogram.length > 0 ? results.macd.histogram[results.macd.histogram.length - 1] : 0;
                    return (
                      <span className={`font-mono ${
                        lastValue >= 0 ? 'text-green-400' : 'text-red-400'
                      }`}>
                        {lastValue.toFixed(4)}
                      </span>
                    );
                  })()}
                </div>
              </div>
            </div>

            {/* Signal Legend */}
            <div className="bg-gray-700 rounded-lg p-4">
              <div className="text-sm text-gray-400 mb-2">Signal Legend</div>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-400 rounded"></div>
                  <span className="text-sm text-gray-300">BUY Signal</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-red-400 rounded"></div>
                  <span className="text-sm text-gray-300">SELL Signal</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-yellow-400 rounded"></div>
                  <span className="text-sm text-gray-300">HOLD Signal</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default React.memo(SignalDisplay);
