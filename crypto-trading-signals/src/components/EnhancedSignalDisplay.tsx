import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Minus, Target, Shield, Calculator } from 'lucide-react';
import { 
  formatPrice, 
  formatPercent, 
  getSignalColor, 
  getSignalBgColor, 
  type CombinedResults,
  type OHLCVData
} from '../utils/tradingCalculations';
import { 
  calculateTradingLevels,
  calculateTimeframeOptimizedLevels,
  getRiskRewardOptions,
  getPositionSizeOptions,
  type RiskRewardRatio,
  type PositionSize,
  generateSignalId,
  getNotificationSettings
} from '../utils/tradingEnhancements';
import { 
  playSignalAlert,
  showBrowserNotification,
  requestNotificationPermission,
  hotkeyManager
} from '../utils/notificationSystem';
import { 
  shouldShowNotification
} from '../utils/tradingEnhancements';
import { professionalSignalManager } from '../utils/professionalSignalMonitoring';

interface EnhancedSignalDisplayProps {
  symbol: string;
  timeframe: string;
  results: CombinedResults;
  tradingData?: OHLCVData;
  onNotificationSettingsChange?: (settings: any) => void;
}

const EnhancedSignalDisplay: React.FC<EnhancedSignalDisplayProps> = ({
  symbol,
  timeframe,
  results,
  tradingData
}) => {
  const [riskRewardRatio, setRiskRewardRatio] = useState<RiskRewardRatio>(2.5);
  const [positionSize, setPositionSize] = useState<PositionSize>('moderate');
  const [tradingLevels, setTradingLevels] = useState<any>(null);
  const [notificationSettings, setNotificationSettings] = useState(getNotificationSettings());
  const [signalTaken, setSignalTaken] = useState<boolean>(false);

  const { 
    currentSignal, 
    currentPrice, 
    priceChange, 
    priceChangePercent,
    rsi,
    macd,
    rsiSignals,
    macdSignals 
  } = results;

  // Calculate enhanced trading levels with error handling
  useEffect(() => {
    try {
      // Use the comprehensive confidence calculation from the main signal system
      const confidence = results.currentSignal.confidence;

      // Use real trading data for ATR calculation with multiple fallbacks
      let atrCalculationData = null;
      
      if (tradingData && tradingData.highs && tradingData.lows && tradingData.closings) {
        try {
          const highs = tradingData.highs.filter(h => typeof h === 'number' && h > 0);
          const lows = tradingData.lows.filter(l => typeof l === 'number' && l > 0);
          const closes = tradingData.closings.filter(c => typeof c === 'number' && c > 0);
          
          if (highs.length >= 2 && lows.length >= 2 && closes.length >= 2) {
            atrCalculationData = {
              high: highs[highs.length - 1],
              low: lows[lows.length - 1],
              closes: closes
            };
          }
        } catch (error) {
          console.warn('Error processing trading data for ATR:', error);
        }
      }
      
      // Fallback to percentage-based calculation
      if (!atrCalculationData) {
        atrCalculationData = {
          high: currentPrice * 1.02, // 2% above current price
          low: currentPrice * 0.98,  // 2% below current price
          closes: [currentPrice]     // Single price point
        };
      }

      const levels = calculateTimeframeOptimizedLevels(
        currentPrice,
        atrCalculationData.high ? [atrCalculationData.high] : [currentPrice * 1.02],
        atrCalculationData.low ? [atrCalculationData.low] : [currentPrice * 0.98],
        atrCalculationData.closes,
        timeframe, // Pass the actual timeframe
        currentSignal.signal, // Pass signal direction: -1=SELL, 1=BUY, 0=HOLD
        confidence, // Pass the calculated confidence
        riskRewardRatio // Pass the user's selected R:R ratio
      );

      // Calculate actual R:R based on entry, target, and stop prices
      const actualRiskAmount = Math.abs(currentPrice - levels.stopLoss);
      const actualRewardAmount = Math.abs(levels.target - currentPrice);
      const actualRiskRewardRatio = actualRewardAmount / actualRiskAmount;

      // Store both the actual calculated R:R and the user's selected R:R
      const calculatedRR = Math.max(1.5, Math.min(3.0, actualRiskRewardRatio));

      setTradingLevels({
        entryPrice: currentPrice,
        stopLoss: levels.stopLoss,
        target: levels.target,
        riskRewardRatio: riskRewardRatio as 2 | 2.5 | 3, // Use user's selected R:R
        positionSize: positionSize,
        atr: levels.atr,
        riskAmount: actualRiskAmount,
        rewardAmount: actualRewardAmount,
        confidence: confidence,
        id: generateSignalId(),
        // Add current P&L calculation for active signals
        currentPL: calculateCurrentProfitLoss(currentPrice, currentPrice, currentSignal.signal),
        actualRiskRewardRatio: calculatedRR // Store actual calculated R:R for display
      });
    } catch (error) {
      console.error('Error calculating trading levels:', error);
      // Provide minimal fallback structure
      setTradingLevels({
        entryPrice: currentPrice,
        stopLoss: currentPrice * 0.95,
        target: currentPrice * 1.05,
        riskRewardRatio: 1,
        positionSize: 'moderate',
        atr: currentPrice * 0.02,
        riskAmount: currentPrice * 0.05,
        rewardAmount: currentPrice * 0.05,
        confidence: 50,
        id: generateSignalId(),
        currentPL: 0,
        actualRiskRewardRatio: 1
      });
    }
  }, [currentPrice, rsi, macd, rsiSignals, macdSignals, riskRewardRatio, positionSize, tradingData, timeframe]);

  // Calculate current P&L for active signals
  const calculateCurrentProfitLoss = (entryPrice: number, currentPrice: number, signal: number): number => {
    if (signal === 1) { // BUY signal
      return currentPrice - entryPrice; // Positive = profit, negative = loss
    } else if (signal === -1) { // SELL signal
      return entryPrice - currentPrice; // Positive = profit, negative = loss
    }
    return 0; // HOLD signal
  };

  // Initialize notification system
  useEffect(() => {
    const initNotifications = async () => {
      if (notificationSettings.browserNotifications) {
        await requestNotificationPermission();
      }
    };
    initNotifications();
  }, []);

  // Reset signal taken state when signal changes
  useEffect(() => {
    setSignalTaken(false);
  }, [currentSignal.signal, symbol, timeframe]);

  // Register hotkeys
  useEffect(() => {
    hotkeyManager.registerHotkey('t', () => {
      if (tradingLevels && currentSignal.signal !== 0 && !signalTaken) {
        handleSignalAction('taken');
      }
    });
    
    hotkeyManager.registerHotkey('i', () => {
      if (tradingLevels && currentSignal.signal !== 0 && !signalTaken) {
        handleSignalAction('ignored');
      }
    });

    return () => {
      hotkeyManager.cleanup();
    };
  }, [tradingLevels, currentSignal.signal, signalTaken]);

  const getSignalIcon = (signal: number) => {
    if (signal === 1) return <TrendingUp className="w-6 h-6" />;
    if (signal === -1) return <TrendingDown className="w-6 h-6" />;
    return <Minus className="w-6 h-6" />;
  };

  const getSignalBorder = (signal: number) => {
    if (signal === 1) return 'border-green-400';
    if (signal === -1) return 'border-red-400';
    return 'border-yellow-400';
  };

  const handleSignalAction = (action: 'taken' | 'ignored') => {
    if (!tradingLevels || currentSignal.signal === 0) return;

    console.log('🚨 [ENHANCED SIGNAL DISPLAY] Signal action triggered:', action);
    console.log('🚨 [ENHANCED SIGNAL DISPLAY] Current signal data:', {
      symbol, timeframe, signal: currentSignal.signal, entryPrice: currentPrice
    });

    if (action === 'taken') {
      // Check if this specific signal is already being created
      const signalCheckData = {
        symbol,
        timeframe,
        signal: currentSignal.signal,
        entryPrice: currentPrice
      };
      
      console.log('🚨 [ENHANCED SIGNAL DISPLAY] Checking if signal is being created...');
      console.log('🚨 [ENHANCED SIGNAL DISPLAY] Signal hash:', `${symbol}-${timeframe}-${currentSignal.signal}-${Math.round(currentPrice)}`);
      
      if (professionalSignalManager.isSignalBeingCreated(signalCheckData)) {
        console.log('🚨 [ENHANCED SIGNAL DISPLAY] BLOCKED - Signal is already being created');
        showBrowserNotification('Duplicate Prevention', 'This signal is already being created, please wait');
        return;
      }
      
      console.log('🚨 [ENHANCED SIGNAL DISPLAY] Proceeding to create signal...');
      
      // Add signal to Professional Signal Monitoring System
      const signalId = professionalSignalManager.addSignal({
        symbol,
        timeframe,
        signal: currentSignal.signal,
        signalText: currentSignal.signalText,
        confidence: tradingLevels.confidence,
        entryPrice: currentPrice,
        target: tradingLevels.target,
        stopLoss: tradingLevels.stopLoss,
        riskRewardRatio,
        strategy: 'Combined Enhanced'
      });

      if (signalId) {
        console.log(`✅ [ENHANCED SIGNAL DISPLAY] Signal created successfully: ${signalId}`);
        
        // Mark signal as taken to prevent duplicates
        setSignalTaken(true);
        
        // Show success notification
        showBrowserNotification('Signal Saved', `${currentSignal.signalText} signal saved to monitoring system`);
        
        // Play success alert
        playSignalAlert(
          currentSignal.signal === 1 ? 'buy' : 'sell',
          true
        );
      } else {
        console.log('❌ [ENHANCED SIGNAL DISPLAY] Failed to create signal');
        showBrowserNotification('Error', 'Failed to create signal. Please try again.');
      }
    } else {
      // For ignored signals, just show notification
      const message = 'Signal marked as ignored';
      showBrowserNotification('Signal Action', message);
    }
  };

  const handleRefresh = () => {
    // This will be connected to the parent component's refresh function
    window.location.reload();
  };

  if (!tradingLevels) {
    return (
      <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
        <div className="flex items-center justify-center h-32">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-400"></div>
          <span className="ml-3 text-gray-400">Calculating trading levels...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
      {/* Enhanced Header */}
      <div className="px-6 py-4 bg-gray-750 border-b border-gray-700">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-white">Trading Signal & Levels</h2>
          <div className="flex items-center space-x-4">
            <div className="text-sm text-gray-400">
              {symbol} • {timeframe.toUpperCase()}
            </div>
            <button
              onClick={handleRefresh}
              className="text-xs bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded transition-colors"
            >
              Refresh
            </button>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Signal Display */}
          <div className="lg:col-span-2">
            <div className={`bg-gray-700 rounded-lg border-2 ${getSignalBorder(currentSignal.signal)} p-6`}>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className={getSignalColor(currentSignal.signal)}>
                    {getSignalIcon(currentSignal.signal)}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">
                      {currentSignal.signalText}
                    </h3>
                    <p className="text-gray-400">
                      Enhanced Confidence Signal
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-400">Confidence</div>
                  <div className="text-2xl font-bold text-white">
                    {tradingLevels.confidence.toFixed(1)}%
                  </div>
                  <div className={`text-xs font-medium ${
                    tradingLevels.confidence >= 75 ? 'text-green-400' :
                    tradingLevels.confidence >= 60 ? 'text-yellow-400' : 'text-red-400'
                  }`}>
                    {tradingLevels.confidence >= 75 ? 'HIGH' : 
                     tradingLevels.confidence >= 60 ? 'MEDIUM' : 'LOW'}
                  </div>
                </div>
              </div>
              
              {/* Enhanced Confidence Bar */}
              <div className="w-full bg-gray-600 rounded-full h-3 mb-4">
                <div
                  className={`h-3 rounded-full transition-all duration-500 ${
                    currentSignal.signal === 1 ? 'bg-green-400' :
                    currentSignal.signal === -1 ? 'bg-red-400' : 'bg-yellow-400'
                  }`}
                  style={{ width: `${tradingLevels.confidence}%` }}
                ></div>
              </div>

              {/* Trading Levels Display */}
              <div className="grid grid-cols-3 gap-4 mt-6">
                <div className="bg-gray-600 rounded p-3 text-center">
                  <div className="text-xs text-gray-400 mb-1">ENTRY</div>
                  <div className="text-lg font-bold text-white">
                    {formatPrice(currentPrice)}
                  </div>
                </div>
                <div className="bg-green-900/50 rounded p-3 text-center border border-green-400">
                  <div className="text-xs text-green-400 mb-1">TARGET</div>
                  <div className="text-lg font-bold text-green-400">
                    {formatPrice(tradingLevels.target)}
                  </div>
                </div>
                <div className="bg-red-900/50 rounded p-3 text-center border border-red-400">
                  <div className="text-xs text-red-400 mb-1">STOP LOSS</div>
                  <div className="text-lg font-bold text-red-400">
                    {formatPrice(tradingLevels.stopLoss)}
                  </div>
                </div>
              </div>

              {/* Risk-Reward Ratio */}
              <div className="mt-4 text-center">
                <div className="text-sm text-gray-400 mb-1">Risk-Reward Ratio</div>
                <div className="text-xl font-bold text-blue-400">
                  1:{(tradingLevels.actualRiskRewardRatio || tradingLevels.riskRewardRatio).toFixed(1)}
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  (Selected: 1:{riskRewardRatio})
                </div>
              </div>
            </div>

            {/* Quick Trade Actions */}
            <div className="mt-4 grid grid-cols-2 gap-3">
              <button
                onClick={() => handleSignalAction('taken')}
                disabled={currentSignal.signal === 0 || signalTaken}
                className="flex items-center justify-center space-x-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white px-4 py-3 rounded-lg transition-colors"
              >
                <Target className="w-4 h-4" />
                <span className="font-medium">{signalTaken ? 'Trade Taken' : 'Take Trade (T)'}</span>
              </button>
              <button
                onClick={() => handleSignalAction('ignored')}
                disabled={currentSignal.signal === 0 || signalTaken}
                className="flex items-center justify-center space-x-2 bg-gray-600 hover:bg-gray-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white px-4 py-3 rounded-lg transition-colors"
              >
                <Shield className="w-4 h-4" />
                <span className="font-medium">Ignore (I)</span>
              </button>
            </div>
          </div>

          {/* Settings and Levels Panel */}
          <div className="lg:col-span-2 space-y-4">
            {/* Position Settings */}
            <div className="bg-gray-700 rounded-lg p-4">
              <h4 className="text-lg font-semibold text-white mb-3 flex items-center">
                <Calculator className="w-5 h-5 mr-2" />
                Position Settings
              </h4>
              
              <div className="space-y-4">
                {/* Risk-Reward Ratio */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Risk-Reward Ratio
                  </label>
                  <select
                    value={riskRewardRatio}
                    onChange={(e) => setRiskRewardRatio(Number(e.target.value) as RiskRewardRatio)}
                    className="w-full bg-gray-600 border border-gray-500 text-white px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {getRiskRewardOptions().map(option => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Position Size */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Position Size
                  </label>
                  <select
                    value={positionSize}
                    onChange={(e) => setPositionSize(e.target.value as PositionSize)}
                    className="w-full bg-gray-600 border border-gray-500 text-white px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {getPositionSizeOptions().map(option => (
                      <option key={option.value} value={option.value}>
                        {option.label} - {option.description}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Trade Calculations */}
            <div className="bg-gray-700 rounded-lg p-4">
              <h4 className="text-lg font-semibold text-white mb-3">Trade Calculations</h4>
              
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">ATR (14):</span>
                  <span className="text-white font-mono">
                    {tradingLevels.atr.toFixed(4)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Risk Amount:</span>
                  <span className="text-red-400 font-mono">
                    {formatPrice(tradingLevels.riskAmount)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Reward Amount:</span>
                  <span className="text-green-400 font-mono">
                    {formatPrice(tradingLevels.rewardAmount)}
                  </span>
                </div>
                {/* Current P&L for active signals */}
                <div className="flex justify-between">
                  <span className="text-gray-400">Current P&L:</span>
                  <span className={`font-bold ${
                    (tradingLevels.currentPL || 0) >= 0 ? 'text-green-400' : 'text-red-400'
                  }`}>
                    {tradingLevels.currentPL !== undefined ? 
                      `${(tradingLevels.currentPL >= 0 ? '+' : '')}${formatPrice(tradingLevels.currentPL)}` : 
                      '--'
                    }
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-gray-600">
                  <span className="text-gray-400">Potential Profit:</span>
                  <span className="text-green-400 font-bold">
                    {formatPrice(tradingLevels.rewardAmount - tradingLevels.riskAmount)}
                  </span>
                </div>
              </div>
            </div>

            {/* Price Information */}
            <div className="bg-gray-700 rounded-lg p-4">
              <h4 className="text-lg font-semibold text-white mb-3">Current Market</h4>
              
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-400">Current Price:</span>
                  <span className="text-white font-mono text-lg">
                    {formatPrice(currentPrice)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">24h Change:</span>
                  <span className={`font-mono ${
                    priceChangePercent >= 0 ? 'text-green-400' : 'text-red-400'
                  }`}>
                    {priceChangePercent >= 0 ? '+' : ''}{formatPrice(priceChange)} 
                    ({formatPercent(priceChangePercent)})
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">To Target:</span>
                  <span className={`font-mono ${
                    currentSignal.signal === 1 ? 'text-green-400' : 'text-red-400'
                  }`}>
                    {((tradingLevels.target - currentPrice) / currentPrice * 100).toFixed(2)}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">To Stop:</span>
                  <span className="text-red-400 font-mono">
                    {((currentPrice - tradingLevels.stopLoss) / currentPrice * 100).toFixed(2)}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnhancedSignalDisplay;
