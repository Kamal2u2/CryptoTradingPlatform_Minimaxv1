import React, { useState, useEffect } from 'react';
import { Target, Shield, TrendingUp, TrendingDown, Calculator, Settings } from 'lucide-react';
import {
  formatPrice,
  formatPercent,
  type CombinedResults,
  type OHLCVData
} from '../utils/tradingCalculations';
import {
  calculateTradingLevels,
  getRiskRewardOptions,
  getPositionSizeOptions,
  generateSignalId,
  type RiskRewardRatio,
  type PositionSize
} from '../utils/tradingEnhancements';
import { showBrowserNotification } from '../utils/notificationSystem';
import { professionalSignalManager } from '../utils/professionalSignalMonitoring';
import { playSignalAlert } from '../utils/notificationSystem';

interface QuickTradePanelProps {
  symbol: string;
  timeframe: string;
  results: CombinedResults;
  tradingData?: OHLCVData;
  onNotificationSettingsOpen: () => void;
}

const QuickTradePanel: React.FC<QuickTradePanelProps> = ({
  symbol,
  timeframe,
  results,
  tradingData,
  onNotificationSettingsOpen
}) => {
  const [riskRewardRatio, setRiskRewardRatio] = useState<RiskRewardRatio>(2.5);
  const [positionSize, setPositionSize] = useState<PositionSize>('moderate');
  const [tradingLevels, setTradingLevels] = useState<any>(null);
  const [expanded, setExpanded] = useState(false);

  const { 
    currentSignal, 
    currentPrice, 
    priceChange, 
    priceChangePercent 
  } = results;

  // Calculate trading levels
  useEffect(() => {
    // Use real trading data for ATR calculation
    let atrCalculationData = null;
    
    if (tradingData && tradingData.highs.length >= 15 && tradingData.lows.length >= 15) {
      // Use the last 15 periods for ATR calculation
      const last15Highs = tradingData.highs.slice(-15);
      const last15Lows = tradingData.lows.slice(-15);
      const last15Closes = tradingData.closings.slice(-15);
      
      atrCalculationData = {
        high: last15Highs[last15Highs.length - 1],
        low: last15Lows[last15Lows.length - 1],
        closes: last15Closes
      };
    } else {
      // Fallback to simplified calculation with current price
      atrCalculationData = {
        high: currentPrice * 1.02, // 2% above current price
        low: currentPrice * 0.98,  // 2% below current price
        closes: [currentPrice]     // Single price point
      };
    }

    const levels = calculateTradingLevels(
      currentPrice,
      atrCalculationData.high,
      atrCalculationData.low,
      atrCalculationData.closes,
      results.currentSignal.signal, // Pass signal direction: -1=SELL, 1=BUY, 0=HOLD
      riskRewardRatio,
      positionSize
    );

    setTradingLevels(levels);
  }, [currentPrice, results.rsi, riskRewardRatio, positionSize, tradingData]);

  const getSignalIcon = (signal: number) => {
    if (signal === 1) return <TrendingUp className="w-5 h-5" />;
    if (signal === -1) return <TrendingDown className="w-5 h-5" />;
    return <Target className="w-5 h-5" />;
  };

  const getSignalColor = (signal: number) => {
    if (signal === 1) return 'text-green-400';
    if (signal === -1) return 'text-red-400';
    return 'text-yellow-400';
  };

  const getSignalBgColor = (signal: number) => {
    if (signal === 1) return 'bg-green-900/50 border-green-400';
    if (signal === -1) return 'bg-red-900/50 border-red-400';
    return 'bg-yellow-900/50 border-yellow-400';
  };

  if (!tradingLevels) {
    return (
      <div className="bg-gray-800 rounded-lg border border-gray-700 p-4">
        <div className="flex items-center justify-center h-16">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-400"></div>
          <span className="ml-2 text-gray-400">Calculating...</span>
        </div>
      </div>
    );
  }

  const signalActive = currentSignal.signal !== 0;

  const handleSignalAction = (action: 'taken' | 'ignored') => {
    if (!tradingLevels || currentSignal.signal === 0) return;

    console.log('🚨 [QUICK TRADE PANEL] Signal action triggered:', action);
    console.log('🚨 [QUICK TRADE PANEL] Current signal data:', {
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
      
      console.log('🚨 [QUICK TRADE PANEL] Checking if signal is being created...');
      console.log('🚨 [QUICK TRADE PANEL] Signal hash:', `${symbol}-${timeframe}-${currentSignal.signal}-${Math.round(currentPrice)}`);
      
      if (professionalSignalManager.isSignalBeingCreated(signalCheckData)) {
        console.log('🚨 [QUICK TRADE PANEL] BLOCKED - Signal is already being created');
        showBrowserNotification('Duplicate Prevention', 'This signal is already being created, please wait');
        return;
      }
      
      console.log('🚨 [QUICK TRADE PANEL] Proceeding to create signal...');
      
      // Add signal to Professional Signal Monitoring System
      const signalId = professionalSignalManager.addSignal({
        symbol,
        timeframe,
        signal: currentSignal.signal,
        signalText: currentSignal.signalText,
        confidence: tradingLevels.confidence || 50,
        entryPrice: currentPrice,
        target: tradingLevels.target,
        stopLoss: tradingLevels.stopLoss,
        riskRewardRatio,
        strategy: 'Quick Trade Panel'
      });

      if (signalId) {
        console.log(`✅ [QUICK TRADE PANEL] Signal created successfully: ${signalId}`);
        
        // Show success notification
        showBrowserNotification('Signal Saved', `${currentSignal.signalText} signal saved to monitoring system`);
        
        // Play success alert
        playSignalAlert(
          currentSignal.signal === 1 ? 'buy' : 'sell',
          true
        );
      } else {
        console.log('❌ [QUICK TRADE PANEL] Failed to create signal');
        showBrowserNotification('Error', 'Failed to create signal. Please try again.');
      }
    } else {
      // For ignored signals, just show notification
      const message = 'Signal marked as ignored';
      showBrowserNotification('Signal Action', message);
    }
  };

  return (
    <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
      {/* Compact Header */}
      <div 
        className="px-4 py-3 bg-gray-750 border-b border-gray-700 cursor-pointer hover:bg-gray-700 transition-colors"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className={getSignalColor(currentSignal.signal)}>
              {getSignalIcon(currentSignal.signal)}
            </div>
            <div>
              <div className="font-semibold text-white">
                {currentSignal.signalText} Signal
              </div>
              <div className="text-sm text-gray-400">
                {symbol} • {timeframe.toUpperCase()} • {formatPrice(currentPrice)}
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            {signalActive && (
              <div className={`px-2 py-1 rounded text-xs font-medium ${getSignalBgColor(currentSignal.signal)} border`}>
                Ready to Trade
              </div>
            )}
            <button className="text-gray-400 hover:text-white">
              {expanded ? '−' : '+'}
            </button>
          </div>
        </div>
      </div>

      {/* Quick Stats Row */}
      {expanded && (
        <div className="p-4 bg-gray-750">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-xs text-gray-400">Entry</div>
              <div className="text-lg font-bold text-white">{formatPrice(currentPrice)}</div>
            </div>
            <div>
              <div className="text-xs text-gray-400">Target</div>
              <div className="text-lg font-bold text-green-400">
                {formatPrice(tradingLevels.target)}
              </div>
            </div>
            <div>
              <div className="text-xs text-gray-400">Stop</div>
              <div className="text-lg font-bold text-red-400">
                {formatPrice(tradingLevels.stopLoss)}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Expanded Panel */}
      {expanded && (
        <div className="p-4 space-y-4">
          {/* Signal Strength Indicator */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-400">Signal Strength</span>
              <span className="text-sm text-white font-medium">
                {tradingLevels.confidence?.toFixed(1) || 'N/A'}%
              </span>
            </div>
            <div className="w-full bg-gray-600 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all duration-500 ${
                  currentSignal.signal === 1 ? 'bg-green-400' :
                  currentSignal.signal === -1 ? 'bg-red-400' : 'bg-yellow-400'
                }`}
                style={{ width: `${tradingLevels.confidence || 0}%` }}
              ></div>
            </div>
          </div>

          {/* Quick Settings */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-gray-400 mb-1">Risk:Reward</label>
              <select
                value={riskRewardRatio}
                onChange={(e) => setRiskRewardRatio(Number(e.target.value) as RiskRewardRatio)}
                className="w-full bg-gray-700 border border-gray-600 text-white px-2 py-1 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                {getRiskRewardOptions().map(option => (
                  <option key={option.value} value={option.value}>
                    1:{option.value}
                  </option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-xs text-gray-400 mb-1">Position</label>
              <select
                value={positionSize}
                onChange={(e) => setPositionSize(e.target.value as PositionSize)}
                className="w-full bg-gray-700 border border-gray-600 text-white px-2 py-1 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                {getPositionSizeOptions().map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Trade Metrics */}
          <div className="bg-gray-700 rounded p-3">
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-400">Risk:</span>
                <span className="text-red-400 font-mono">
                  {formatPrice(tradingLevels.riskAmount)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Reward:</span>
                <span className="text-green-400 font-mono">
                  {formatPrice(tradingLevels.rewardAmount)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">ATR:</span>
                <span className="text-white font-mono">
                  {tradingLevels.atr.toFixed(4)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">R:R:</span>
                <span className="text-blue-400 font-mono">
                  1:{riskRewardRatio}
                </span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 gap-3">
            <button
              className="flex items-center justify-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded transition-colors text-sm"
              disabled={!signalActive}
              onClick={() => handleSignalAction('taken')}
            >
              <Target className="w-4 h-4" />
              <span>Take Trade</span>
            </button>
            <button
              className="flex items-center justify-center space-x-2 bg-gray-600 hover:bg-gray-700 text-white px-3 py-2 rounded transition-colors text-sm"
              onClick={onNotificationSettingsOpen}
            >
              <Settings className="w-4 h-4" />
              <span>Settings</span>
            </button>
          </div>

          {/* Market Status */}
          <div className="bg-gray-700 rounded p-3">
            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-400">24h Change:</span>
              <span className={`font-mono ${priceChangePercent >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {priceChangePercent >= 0 ? '+' : ''}{formatPercent(priceChangePercent)}
              </span>
            </div>
            <div className="flex justify-between items-center text-xs mt-1">
              <span className="text-gray-400">To Target:</span>
              <span className={`font-mono ${
                currentSignal.signal === 1 ? 'text-green-400' : 'text-red-400'
              }`}>
                {((tradingLevels.target - currentPrice) / currentPrice * 100).toFixed(2)}%
              </span>
            </div>
          </div>

          {/* Hotkeys Reminder */}
          <div className="text-xs text-gray-500 text-center pt-2 border-t border-gray-600">
            Press T to take trade • Press I to ignore
          </div>
        </div>
      )}
    </div>
  );
};

export default QuickTradePanel;
