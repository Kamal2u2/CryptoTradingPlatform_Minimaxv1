import React from 'react';
import { TrendingUp, TrendingDown, BarChart3 } from 'lucide-react';
import { 
  interpretRSI, 
  interpretMACD, 
  getSignalColor, 
  getSignalText,
  type CombinedResults 
} from '../utils/tradingCalculations';

interface IndicatorValuesProps {
  results: CombinedResults;
}

const IndicatorValues: React.FC<IndicatorValuesProps> = ({ results }) => {
  const currentRSI = results.rsi && results.rsi.length > 0 ? results.rsi[results.rsi.length - 1] : 0;
  const currentMACD = results.macd?.macd && results.macd.macd.length > 0 ? results.macd.macd[results.macd.macd.length - 1] : 0;
  const currentSignal = results.macd?.signal && results.macd.signal.length > 0 ? results.macd.signal[results.macd.signal.length - 1] : 0;
  const currentHistogram = results.macd?.histogram && results.macd.histogram.length > 0 ? results.macd.histogram[results.macd.histogram.length - 1] : 0;
  
  const rsiInterpretation = interpretRSI(currentRSI);
  const macdInterpretation = interpretMACD(currentMACD, currentSignal, currentHistogram);

  return (
    <div className="bg-gray-800 rounded-lg border border-gray-700">
      <div className="px-4 py-3 bg-gray-750 border-b border-gray-700">
        <h3 className="text-lg font-semibold text-white flex items-center">
          <BarChart3 className="w-5 h-5 mr-2" />
          Indicator Values
        </h3>
      </div>

      <div className="p-4 space-y-4">
        {/* RSI Section */}
        <div className="bg-gray-700 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm font-semibold text-white">RSI (14-period)</h4>
            <div className="flex items-center space-x-1">
              <TrendingUp className="w-4 h-4 text-blue-400" />
              <span className="text-xs text-blue-400">Momentum</span>
            </div>
          </div>
          
          <div className="space-y-3">
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm text-gray-400">Current Value</span>
                <span className="text-lg font-bold text-white">
                  {currentRSI.toFixed(2)}
                </span>
              </div>
              {/* RSI Progress Bar */}
              <div className="w-full bg-gray-600 rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all duration-500 ${
                    currentRSI <= 30 ? 'bg-green-400' :
                    currentRSI >= 70 ? 'bg-red-400' : 'bg-blue-400'
                  }`}
                  style={{ width: `${currentRSI}%` }}
                ></div>
              </div>
            </div>

            <div>
              <div className="text-sm text-gray-400 mb-1">Signal</div>
              <div className={`text-sm font-medium ${rsiInterpretation.color}`}>
                {rsiInterpretation.text}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-gray-600 rounded p-2">
                <div className="text-gray-400">Oversold</div>
                <div className="text-green-400 font-mono">≤ 30</div>
              </div>
              <div className="bg-gray-600 rounded p-2">
                <div className="text-gray-400">Overbought</div>
                <div className="text-red-400 font-mono">≥ 70</div>
              </div>
            </div>
          </div>
        </div>

        {/* MACD Section */}
        <div className="bg-gray-700 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm font-semibold text-white">MACD (12,26,9)</h4>
            <div className="flex items-center space-x-1">
              <TrendingDown className="w-4 h-4 text-purple-400" />
              <span className="text-xs text-purple-400">Trend</span>
            </div>
          </div>
          
          <div className="space-y-3">
            {/* MACD Line */}
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-400">MACD Line</span>
              <span className="text-sm font-mono text-white">
                {currentMACD.toFixed(4)}
              </span>
            </div>

            {/* Signal Line */}
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-400">Signal Line</span>
              <span className="text-sm font-mono text-white">
                {currentSignal.toFixed(4)}
              </span>
            </div>

            {/* Histogram */}
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-400">Histogram</span>
              <span className={`text-sm font-mono ${
                currentHistogram >= 0 ? 'text-green-400' : 'text-red-400'
              }`}>
                {currentHistogram.toFixed(4)}
              </span>
            </div>

            {/* MACD Signal Interpretation */}
            <div>
              <div className="text-sm text-gray-400 mb-1">Signal</div>
              <div className={`text-sm font-medium ${macdInterpretation.color}`}>
                {macdInterpretation.text}
              </div>
            </div>

            {/* Crossover Indicators */}
            <div className="grid grid-cols-1 gap-2 text-xs">
              <div className={`p-2 rounded ${
                currentMACD > currentSignal ? 'bg-green-900/50 text-green-400' : 'bg-red-900/50 text-red-400'
              }`}>
                <div className="flex justify-between">
                  <span>MACD vs Signal</span>
                  <span className="font-mono">
                    {currentMACD > currentSignal ? 'Above' : 'Below'}
                  </span>
                </div>
              </div>
              <div className={`p-2 rounded ${
                currentHistogram > 0 ? 'bg-green-900/50 text-green-400' : 'bg-red-900/50 text-red-400'
              }`}>
                <div className="flex justify-between">
                  <span>Momentum</span>
                  <span className="font-mono">
                    {currentHistogram > 0 ? 'Bullish' : 'Bearish'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Strategy Comparison */}
        <div className="bg-gray-700 rounded-lg p-4">
          <h4 className="text-sm font-semibold text-white mb-3">Strategy Comparison</h4>
          
          <div className="space-y-2">
            {/* RSI Strategy */}
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-400">RSI Strategy</span>
              <span className={`text-sm font-medium ${getSignalColor(results.rsiSignals[results.rsiSignals.length - 1])}`}>
                {getSignalText(results.rsiSignals[results.rsiSignals.length - 1])}
              </span>
            </div>

            {/* MACD Strategy */}
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-400">MACD Strategy</span>
              <span className={`text-sm font-medium ${getSignalColor(results.macdSignals[results.macdSignals.length - 1])}`}>
                {getSignalText(results.macdSignals[results.macdSignals.length - 1])}
              </span>
            </div>

            {/* Combined Strategy */}
            <div className="flex justify-between items-center pt-2 border-t border-gray-600">
              <span className="text-sm font-semibold text-white">Combined Strategy</span>
              <span className={`text-sm font-bold ${getSignalColor(results.combinedSignals[results.combinedSignals.length - 1])}`}>
                {getSignalText(results.combinedSignals[results.combinedSignals.length - 1])}
              </span>
            </div>
          </div>
        </div>

        {/* Indicator Statistics */}
        <div className="bg-gray-700 rounded-lg p-4">
          <h4 className="text-sm font-semibold text-white mb-3">Statistics</h4>
          
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <div className="text-gray-400">RSI Range</div>
              <div className="text-white font-mono">
                {results.rsi && results.rsi.length > 0 ? `${Math.min(...results.rsi).toFixed(1)} - ${Math.max(...results.rsi).toFixed(1)}` : '--'}
              </div>
            </div>
            <div>
              <div className="text-gray-400">MACD Range</div>
              <div className="text-white font-mono">
                {results.macd?.macd && results.macd.macd.length > 0 ? `${Math.min(...results.macd.macd).toFixed(3)} - ${Math.max(...results.macd.macd).toFixed(3)}` : '--'}
              </div>
            </div>
            <div>
              <div className="text-gray-400">Data Points</div>
              <div className="text-white font-mono">
                {results.rsi.length}
              </div>
            </div>
            <div>
              <div className="text-gray-400">Last Update</div>
              <div className="text-white font-mono">
                {new Date().toLocaleTimeString()}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IndicatorValues;
