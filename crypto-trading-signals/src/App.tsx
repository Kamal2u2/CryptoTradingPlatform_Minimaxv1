import React, { useState, useEffect, useMemo } from 'react';
import {
  generateMockData,
  calculateCombinedStrategy,
  getSignalColor,
  getSignalBgColor,
  getSignalText,
  interpretRSI,
  interpretMACD,
  formatPrice,
  formatPercent,
  type CombinedResults,
  type OHLCVData
} from './utils/tradingCalculations';
import TradingChart from './components/TradingChart';
import SignalHistory from './components/SignalHistory';
import IndicatorValues from './components/IndicatorValues';
import TradingControls from './components/TradingControls';
import SignalDisplay from './components/SignalDisplay';

const SUPPORTED_SYMBOLS = [
  { value: 'BTC/USDT', label: 'Bitcoin (BTC)', basePrice: 50000 },
  { value: 'ETH/USDT', label: 'Ethereum (ETH)', basePrice: 3000 },
  { value: 'ADA/USDT', label: 'Cardano (ADA)', basePrice: 0.5 },
  { value: 'SOL/USDT', label: 'Solana (SOL)', basePrice: 100 },
  { value: 'DOT/USDT', label: 'Polkadot (DOT)', basePrice: 7 },
];

const SUPPORTED_TIMEFRAMES = [
  { value: '1m', label: '1 Minute' },
  { value: '5m', label: '5 Minutes' },
  { value: '15m', label: '15 Minutes' },
  { value: '1h', label: '1 Hour' },
  { value: '4h', label: '4 Hours' },
  { value: '1d', label: '1 Day' },
];

function App() {
  const [selectedSymbol, setSelectedSymbol] = useState('BTC/USDT');
  const [selectedTimeframe, setSelectedTimeframe] = useState('1h');
  const [tradingData, setTradingData] = useState<OHLCVData | null>(null);
  const [tradingResults, setTradingResults] = useState<CombinedResults | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Generate trading data when symbol or timeframe changes
  const generateTradingData = useMemo(() => {
    const symbolInfo = SUPPORTED_SYMBOLS.find(s => s.value === selectedSymbol);
    return () => {
      setIsLoading(true);
      const data = generateMockData(
        selectedSymbol,
        selectedTimeframe,
        100,
        symbolInfo?.basePrice || 50000
      );
      setTradingData(data);
      
      // Calculate all trading signals and indicators
      const results = calculateCombinedStrategy(data.closings);
      setTradingResults(results);
      setIsLoading(false);
    };
  }, [selectedSymbol, selectedTimeframe]);

  useEffect(() => {
    generateTradingData();
  }, [generateTradingData]);

  // Auto-refresh every 30 seconds to simulate real-time data
  useEffect(() => {
    const interval = setInterval(() => {
      generateTradingData();
    }, 30000);

    return () => clearInterval(interval);
  }, [generateTradingData]);

  const currentSymbol = SUPPORTED_SYMBOLS.find(s => s.value === selectedSymbol);
  const currentTimeframe = SUPPORTED_TIMEFRAMES.find(t => t.value === selectedTimeframe);

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Crypto Trading Signals</h1>
            <p className="text-gray-400 text-sm">Real-time indicator-based trading signals</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <div className="text-sm text-gray-400">Market Status</div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                <span className="text-green-400 font-medium">Live</span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-400">Last Update</div>
              <div className="text-white font-mono text-sm">
                {new Date().toLocaleTimeString()}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Trading Controls */}
      <TradingControls
        selectedSymbol={selectedSymbol}
        onSymbolChange={setSelectedSymbol}
        selectedTimeframe={selectedTimeframe}
        onTimeframeChange={setSelectedTimeframe}
        symbols={SUPPORTED_SYMBOLS}
        timeframes={SUPPORTED_TIMEFRAMES}
        onRefresh={generateTradingData}
      />

      <div className="flex flex-col lg:flex-row gap-6 p-6">
        {/* Main Trading Area */}
        <div className="flex-1 space-y-6">
          {/* Current Signal Display */}
          {tradingResults && (
            <SignalDisplay
              symbol={selectedSymbol}
              timeframe={selectedTimeframe}
              results={tradingResults}
            />
          )}

          {/* Trading Chart */}
          {tradingData && tradingResults && (
            <TradingChart
              data={tradingData}
              results={tradingResults}
              isLoading={isLoading}
            />
          )}

          {/* Signal History */}
          {tradingData && tradingResults && (
            <SignalHistory
              data={tradingData}
              results={tradingResults}
            />
          )}
        </div>

        {/* Sidebar */}
        <div className="lg:w-80 space-y-6">
          {/* Indicator Values */}
          {tradingResults && (
            <IndicatorValues
              results={tradingResults}
            />
          )}

          {/* Market Info */}
          {tradingData && (
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <h3 className="text-lg font-semibold mb-4">Market Information</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-400">Symbol:</span>
                  <span className="font-mono">{selectedSymbol}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Timeframe:</span>
                  <span>{currentTimeframe?.label}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Data Points:</span>
                  <span>{tradingData?.closings.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Current Price:</span>
                  <span className="font-mono">
                    {tradingResults ? formatPrice(tradingResults.currentPrice) : '--'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">24h Change:</span>
                  <span className={
                    tradingResults && tradingResults.priceChangePercent >= 0 
                      ? 'text-green-400' 
                      : 'text-red-400'
                  }>
                    {tradingResults ? formatPercent(tradingResults.priceChangePercent) : '--'}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Strategy Info */}
          <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
            <h3 className="text-lg font-semibold mb-4">Strategy Information</h3>
            <div className="space-y-3">
              <div>
                <h4 className="font-medium text-blue-400">RSI Strategy</h4>
                <p className="text-sm text-gray-400">
                  Uses Relative Strength Index with 14-period default. 
                  Buy signals below 30, Sell signals above 70.
                </p>
              </div>
              <div>
                <h4 className="font-medium text-purple-400">MACD Strategy</h4>
                <p className="text-sm text-gray-400">
                  Moving Average Convergence Divergence (12, 26, 9). 
                  Signals based on MACD line crossovers.
                </p>
              </div>
              <div>
                <h4 className="font-medium text-yellow-400">Combined Strategy</h4>
                <p className="text-sm text-gray-400">
                  Weighted combination of RSI and MACD signals 
                  for more reliable trading decisions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
