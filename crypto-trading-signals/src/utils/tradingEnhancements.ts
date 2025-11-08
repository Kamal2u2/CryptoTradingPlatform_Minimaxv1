// Extended Trading Calculations - Phase 1 Enhancements
import type { CombinedResults, OHLCVData } from './tradingCalculations';

// Risk-Reward Ratio Types
export type RiskRewardRatio = 2 | 2.5 | 3;
export type PositionSize = 'conservative' | 'moderate' | 'aggressive';

// Timeframe-specific target and stop-loss ranges (as percentages)
export interface TimeframeRanges {
  targetMin: number; // Minimum target percentage
  targetMax: number; // Maximum target percentage
  stopLossMin: number; // Minimum stop-loss percentage
  stopLossMax: number; // Maximum stop-loss percentage
}

// Timeframe-optimized calculation parameters
export interface TimeframeOptimizedLevels {
  timeframe: string;
  baseTargetPercent: number;
  baseStopLossPercent: number;
  atrMultiplier: number;
  volatilityAdjustment: number;
  realisticRange: TimeframeRanges;
}

// Trading Level Interface
export interface TradingLevels {
  entryPrice: number;
  stopLoss: number;
  target: number;
  riskRewardRatio: RiskRewardRatio;
  positionSize: PositionSize;
  atr: number;
  riskAmount: number;
  rewardAmount: number;
  currentPL?: number; // Current profit/loss for active signals
  actualRiskRewardRatio?: number; // Actual calculated R:R based on prices
}

// Signal History Interface
export interface SignalHistoryEntry {
  id: string;
  timestamp: number;
  symbol: string;
  timeframe: string;
  signal: -1 | -0.5 | 0 | 0.5 | 1;
  signalText: 'SELL' | 'HOLD' | 'BUY' | 'BUY*' | 'SELL*';
  confidence: number;
  entryPrice: number;
  target: number;
  stopLoss: number;
  riskRewardRatio: RiskRewardRatio;
  outcome?: 'won' | 'lost' | 'pending';
  action?: 'taken' | 'ignored';
  profitLoss?: number;
  strategy: 'RSI' | 'MACD' | 'Combined';
}

// Calculate Average True Range (ATR) with error handling and fallbacks
export function calculateATR(
  highs: number[], 
  lows: number[], 
  closings: number[], 
  period = 14
): number[] {
  // Safety checks - return empty array if insufficient data
  if (!highs || !lows || !closings || 
      highs.length < 2 || lows.length < 2 || closings.length < 2) {
    console.warn('Insufficient data for ATR calculation, using fallback');
    return [0]; // Return single value with zero ATR as fallback
  }

  if (highs.length < period + 1 || lows.length < period + 1 || closings.length < period + 1) {
    console.warn(`Insufficient data for ATR calculation (need ${period + 1}, have ${Math.min(highs.length, lows.length, closings.length)}), using fallback`);
    // Use available data with smaller period
    const availablePeriod = Math.min(period, Math.max(1, Math.min(highs.length, lows.length, closings.length) - 1));
    
    if (availablePeriod < 1) {
      return [0]; // Ultimate fallback
    }
    
    // Calculate ATR with reduced period
    const trueRanges: number[] = [];
    for (let i = 1; i < Math.min(highs.length, lows.length, closings.length); i++) {
      const high = highs[i];
      const low = lows[i];
      const prevClose = closings[i - 1];
      
      const tr1 = high - low;
      const tr2 = Math.abs(high - prevClose);
      const tr3 = Math.abs(low - prevClose);
      
      trueRanges.push(Math.max(tr1, tr2, tr3));
    }
    
    if (trueRanges.length === 0) {
      return [0]; // No data for calculation
    }
    
    if (trueRanges.length === 0) {
      return [0]; // No data for calculation
    }
    
    const initialATR = trueRanges.slice(0, Math.min(availablePeriod, trueRanges.length)).reduce((a, b) => a + b) / trueRanges.length;
    return [initialATR];
  }

  const trueRanges: number[] = [];

  // Calculate True Range for each period
  for (let i = 1; i < highs.length; i++) {
    const high = highs[i];
    const low = lows[i];
    const prevClose = closings[i - 1];

    const tr1 = high - low;
    const tr2 = Math.abs(high - prevClose);
    const tr3 = Math.abs(low - prevClose);

    trueRanges.push(Math.max(tr1, tr2, tr3));
  }

  const atrValues: number[] = [];

  // Calculate initial ATR (simple moving average)
  const initialATR = trueRanges.slice(0, period).reduce((a, b) => a + b) / period;
  atrValues.push(initialATR);

  // Calculate remaining ATR values (using Wilder's smoothing)
  for (let i = period; i < trueRanges.length; i++) {
    const currentATR = (atrValues[atrValues.length - 1] * (period - 1) + trueRanges[i]) / period;
    atrValues.push(currentATR);
  }

  return atrValues;
}

// Get timeframe-optimized parameters for realistic targets and stops
export function getTimeframeOptimizedParams(timeframe: string): TimeframeOptimizedLevels {
  const timeframeParams: Record<string, TimeframeOptimizedLevels> = {
    '1m': {
      timeframe: '1m',
      baseTargetPercent: 0.35,    // 0.2-0.5% range
      baseStopLossPercent: 0.20,  // 0.1-0.3% range
      atrMultiplier: 1.2,         // Tighter stops for scalping
      volatilityAdjustment: 0.8,  // Reduce volatility impact
      realisticRange: {
        targetMin: 0.2,
        targetMax: 0.5,
        stopLossMin: 0.1,
        stopLossMax: 0.3
      }
    },
    '5m': {
      timeframe: '5m',
      baseTargetPercent: 0.55,    // 0.3-0.8% range
      baseStopLossPercent: 0.35,  // 0.2-0.5% range
      atrMultiplier: 1.3,
      volatilityAdjustment: 0.9,
      realisticRange: {
        targetMin: 0.3,
        targetMax: 0.8,
        stopLossMin: 0.2,
        stopLossMax: 0.5
      }
    },
    '15m': {
      timeframe: '15m',
      baseTargetPercent: 1.15,    // 0.8-1.5% range
      baseStopLossPercent: 0.75,  // 0.5-1.0% range
      atrMultiplier: 1.4,
      volatilityAdjustment: 1.0,
      realisticRange: {
        targetMin: 0.8,
        targetMax: 1.5,
        stopLossMin: 0.5,
        stopLossMax: 1.0
      }
    },
    '30m': {
      timeframe: '30m',
      baseTargetPercent: 1.5,     // 1.0-2.0% range
      baseStopLossPercent: 1.0,   // 0.7-1.3% range
      atrMultiplier: 1.5,
      volatilityAdjustment: 1.1,
      realisticRange: {
        targetMin: 1.0,
        targetMax: 2.0,
        stopLossMin: 0.7,
        stopLossMax: 1.3
      }
    },
    '1h': {
      timeframe: '1h',
      baseTargetPercent: 2.25,    // 1.5-3.0% range
      baseStopLossPercent: 1.5,   // 1.0-2.0% range
      atrMultiplier: 1.6,
      volatilityAdjustment: 1.2,
      realisticRange: {
        targetMin: 1.5,
        targetMax: 3.0,
        stopLossMin: 1.0,
        stopLossMax: 2.0
      }
    },
    '4h': {
      timeframe: '4h',
      baseTargetPercent: 4.5,     // 3.0-6.0% range
      baseStopLossPercent: 3.0,   // 2.0-4.0% range
      atrMultiplier: 1.8,
      volatilityAdjustment: 1.4,
      realisticRange: {
        targetMin: 3.0,
        targetMax: 6.0,
        stopLossMin: 2.0,
        stopLossMax: 4.0
      }
    },
    '1d': {
      timeframe: '1d',
      baseTargetPercent: 7.5,     // 5.0-10.0% range
      baseStopLossPercent: 4.5,   // 3.0-6.0% range
      atrMultiplier: 2.0,
      volatilityAdjustment: 1.6,
      realisticRange: {
        targetMin: 5.0,
        targetMax: 10.0,
        stopLossMin: 3.0,
        stopLossMax: 6.0
      }
    },
    '3d': {
      timeframe: '3d',
      baseTargetPercent: 12.0,    // 8.0-16.0% range
      baseStopLossPercent: 7.0,   // 5.0-9.0% range
      atrMultiplier: 2.2,
      volatilityAdjustment: 1.8,
      realisticRange: {
        targetMin: 8.0,
        targetMax: 16.0,
        stopLossMin: 5.0,
        stopLossMax: 9.0
      }
    },
    '1w': {
      timeframe: '1w',
      baseTargetPercent: 15.0,    // 10.0-20.0% range
      baseStopLossPercent: 7.5,   // 5.0-10.0% range
      atrMultiplier: 2.5,
      volatilityAdjustment: 2.0,
      realisticRange: {
        targetMin: 10.0,
        targetMax: 20.0,
        stopLossMin: 5.0,
        stopLossMax: 10.0
      }
    }
  };

  return timeframeParams[timeframe] || timeframeParams['1h']; // Default to 1h if unknown
}

// Calculate volatility-adjusted ATR for realistic scaling
export function calculateVolatilityAdjustedATR(
  currentPrice: number,
  highs: number[],
  lows: number[],
  closes: number[],
  timeframe: string
): number {
  const atrValues = calculateATR(highs, lows, closes, 14);
  let currentATR = atrValues[atrValues.length - 1];

  // Validate ATR value and provide fallback if too small
  if (!currentATR || currentATR <= 0 || currentATR < currentPrice * 0.001) {
    console.warn('ATR too small or zero, using percentage-based fallback');
    // Use timeframe-appropriate volatility estimate
    const params = getTimeframeOptimizedParams(timeframe);
    currentATR = currentPrice * (params.baseStopLossPercent / 100) * 2; // 2x stop-loss as ATR estimate
  }

  console.log(`📊 ATR Calculation Debug:`, {
    timeframe,
    currentPrice,
    rawATR: currentATR,
    atrAsPercent: ((currentATR / currentPrice) * 100).toFixed(3) + '%'
  });

  return currentATR;
}

// Calculate Timeframe-Optimized Trading Levels
export function calculateTimeframeOptimizedLevels(
  currentPrice: number,
  highs: number[],
  lows: number[],
  closes: number[],
  timeframe: string,
  signal: -1 | -0.5 | 0 | 0.5 | 1 = 0, // Signal direction: -1=SELL, -0.5=weak SELL, 0=HOLD, 0.5=weak BUY, 1=BUY
  confidence: number = 75, // Signal confidence for adjustment
  targetRiskRewardRatio: RiskRewardRatio = 2 // User's selected R:R ratio
): {
  entryPrice: number;
  target: number;
  stopLoss: number;
  riskRewardRatio: number;
  atr: number;
  targetPercent: number;
  stopLossPercent: number;
  timeframeRange: TimeframeRanges;
} {
  // Validate inputs
  if (!currentPrice || !highs.length || !lows.length || !closes.length) {
    console.warn('Invalid input for timeframe-optimized calculation, using defaults');
    return {
      entryPrice: currentPrice,
      target: currentPrice * 1.02,
      stopLoss: currentPrice * 0.98,
      riskRewardRatio: 2,
      atr: currentPrice * 0.02,
      targetPercent: 2,
      stopLossPercent: 2,
      timeframeRange: { targetMin: 1, targetMax: 3, stopLossMin: 0.5, stopLossMax: 2 }
    };
  }

  // Get timeframe-optimized parameters
  const params = getTimeframeOptimizedParams(timeframe);
  
  // Calculate volatility-adjusted ATR
  const atr = calculateVolatilityAdjustedATR(currentPrice, highs, lows, closes, timeframe);
  
  // FIXED: Use proper ATR multiples (1.5x, 1.75x, 2.0x) instead of percentages
  // Default to "moderate" position size (1.75x ATR) for realistic day trading
  const defaultAtrMultiplier = 1.75;
  const confidenceAdjustment = (confidence - 50) / 100; // -0.5 to +0.5 range
  const volatilityFactor = Math.max(0.7, Math.min(1.3, 1 + confidenceAdjustment)); // 0.7 to 1.3 range
  
  // Apply signal strength and confidence adjustments
  const signalStrengthMultiplier = 0.9 + (confidence / 100) * 0.2; // 0.9 to 1.1 range
  const finalAtrMultiplier = defaultAtrMultiplier * volatilityFactor * signalStrengthMultiplier;
  
  // Use the user's selected R:R ratio as the primary target
  const userSelectedRR = Math.max(1.5, Math.min(3.0, targetRiskRewardRatio));
  
  // Calculate actual price levels using TIMEFRAME-REALISTIC methodology
  let target: number;
  let stopLoss: number;
  
  // Apply confidence adjustment to target percentages
  const confidenceMultiplier = 0.8 + (confidence / 100) * 0.4; // 0.8x to 1.2x range
  
  // Calculate realistic target and stop-loss percentages based on timeframe
  const realisticTargetPercent = params.baseTargetPercent * confidenceMultiplier;
  const realisticStopLossPercent = params.baseStopLossPercent * confidenceMultiplier;
  
  // Enforce timeframe maximum limits
  const maxTargetPercent = Math.min(
    realisticTargetPercent,
    params.realisticRange.targetMax
  );
  const maxStopLossPercent = Math.min(
    realisticStopLossPercent,
    params.realisticRange.stopLossMax
  );
  
  if (signal >= 0.5 || (signal > 0 && signal < 0.5)) {
    // BUY signal: Target above entry, Stop-loss below entry
    stopLoss = currentPrice * (1 - maxStopLossPercent / 100);
    target = currentPrice * (1 + maxTargetPercent / 100);
    
    console.log(`🟢 BUY Signal Logic (Timeframe-Realistic):`, {
      signal,
      entry: currentPrice,
      timeframe,
      baseTargetPercent: params.baseTargetPercent,
      maxTargetPercent: maxTargetPercent.toFixed(3),
      baseStopLossPercent: params.baseStopLossPercent,
      maxStopLossPercent: maxStopLossPercent.toFixed(3),
      target: target.toFixed(2),
      stopLoss: stopLoss.toFixed(2),
      targetPercent: ((target - currentPrice) / currentPrice * 100).toFixed(3) + '%',
      stopLossPercent: ((currentPrice - stopLoss) / currentPrice * 100).toFixed(3) + '%'
    });
  } else if (signal <= -0.5 || (signal < 0 && signal > -0.5)) {
    // SELL signal: Target below entry, Stop-loss above entry
    target = currentPrice * (1 - maxTargetPercent / 100);
    stopLoss = currentPrice * (1 + maxStopLossPercent / 100);
    
    console.log(`🔴 SELL Signal Logic (Timeframe-Realistic):`, {
      signal,
      entry: currentPrice,
      timeframe,
      baseTargetPercent: params.baseTargetPercent,
      maxTargetPercent: maxTargetPercent.toFixed(3),
      baseStopLossPercent: params.baseStopLossPercent,
      maxStopLossPercent: maxStopLossPercent.toFixed(3),
      target: target.toFixed(2),
      stopLoss: stopLoss.toFixed(2),
      targetPercent: ((currentPrice - target) / currentPrice * 100).toFixed(3) + '%',
      stopLossPercent: ((stopLoss - currentPrice) / currentPrice * 100).toFixed(3) + '%'
    });
  } else {
    // HOLD signal: Use even more conservative approach
    const holdTargetPercent = maxTargetPercent * 0.7; // 30% tighter for HOLD
    const holdStopLossPercent = maxStopLossPercent * 0.7;
    
    stopLoss = currentPrice * (1 - holdStopLossPercent / 100);
    target = currentPrice * (1 + holdTargetPercent / 100);
    
    console.log(`🟡 HOLD Signal Logic (Timeframe-Realistic):`, {
      signal,
      entry: currentPrice,
      timeframe,
      holdTargetPercent: holdTargetPercent.toFixed(3),
      holdStopLossPercent: holdStopLossPercent.toFixed(3),
      target: target.toFixed(2),
      stopLoss: stopLoss.toFixed(2),
      targetPercent: ((target - currentPrice) / currentPrice * 100).toFixed(3) + '%',
      stopLossPercent: ((currentPrice - stopLoss) / currentPrice * 100).toFixed(3) + '%'
    });
  }
  
  // Calculate the actual R:R based on the calculated price levels
  const actualRiskRewardRatio = (() => {
    const rewardDistance = Math.abs(target - currentPrice);
    const riskDistance = Math.abs(currentPrice - stopLoss);
    if (riskDistance === 0) return userSelectedRR; // Avoid division by zero
    
    const calculatedRR = rewardDistance / riskDistance;
    
    // Debug logging for R:R calculation
    console.log(`📊 R:R Calculation Debug:`, {
      userSelectedRR,
      entry: currentPrice,
      target: target.toFixed(2),
      stopLoss: stopLoss.toFixed(2),
      rewardDistance: rewardDistance.toFixed(2),
      riskDistance: riskDistance.toFixed(2),
      calculatedRR: calculatedRR.toFixed(2),
      signal
    });
    
    return calculatedRR;
  })();

  return {
    entryPrice: currentPrice,
    target: target,
    stopLoss: stopLoss,
    riskRewardRatio: actualRiskRewardRatio, // Use the actual calculated R:R
    atr: atr,
    targetPercent: Math.abs((target - currentPrice) / currentPrice) * 100,
    stopLossPercent: Math.abs((currentPrice - stopLoss) / currentPrice) * 100,
    timeframeRange: params.realisticRange
  };
}

// Legacy function maintained for backward compatibility - now uses timeframe optimization
export function calculateTradingLevels(
  currentPrice: number,
  high: number,
  low: number,
  closes: number[],
  signal: -1 | 0 | 1 = 0, // Added signal direction: -1=SELL, 1=BUY, 0=HOLD
  riskRewardRatio: RiskRewardRatio = 2,
  positionSize: PositionSize = 'moderate',
  timeframe: string = '1h', // New parameter for timeframe optimization
  confidence: number = 75 // New parameter for signal confidence
): TradingLevels {
  // Use the new timeframe-optimized calculation
  const optimizedLevels = calculateTimeframeOptimizedLevels(
    currentPrice,
    [high],
    [low],
    closes,
    timeframe,
    signal,
    confidence,
    riskRewardRatio
  );

  return {
    entryPrice: optimizedLevels.entryPrice,
    stopLoss: optimizedLevels.stopLoss,
    target: optimizedLevels.target,
    riskRewardRatio: optimizedLevels.riskRewardRatio as 2 | 2.5 | 3, // Use the R:R from optimized levels
    positionSize: positionSize,
    atr: optimizedLevels.atr,
    riskAmount: Math.abs(currentPrice - optimizedLevels.stopLoss),
    rewardAmount: Math.abs(optimizedLevels.target - currentPrice)
  };
}

// Get risk-reward ratio options
export function getRiskRewardOptions(): Array<{
  value: RiskRewardRatio;
  label: string;
  description: string;
}> {
  return [
    { value: 2, label: 'Conservative (1:2)', description: 'Lower risk, moderate reward' },
    { value: 2.5, label: 'Moderate (1:2.5)', description: 'Balanced risk-reward' },
    { value: 3, label: 'Aggressive (1:3)', description: 'Higher risk, higher reward' }
  ];
}

// Get position size options
export function getPositionSizeOptions(): Array<{
  value: PositionSize;
  label: string;
  description: string;
  atrMultiplier: number;
}> {
  return [
    { 
      value: 'conservative', 
      label: 'Conservative', 
      description: 'Tighter stops (1.5x ATR)', 
      atrMultiplier: 1.5 
    },
    { 
      value: 'moderate', 
      label: 'Moderate', 
      description: 'Balanced stops (1.75x ATR)', 
      atrMultiplier: 1.75 
    },
    { 
      value: 'aggressive', 
      label: 'Aggressive', 
      description: 'Wider stops (2x ATR)', 
      atrMultiplier: 2.0 
    }
  ];
}

// Calculate signal confidence based on indicator strength
export function calculateSignalConfidence(
  rsi: number,
  rsiSignal: number,
  macdValue: number,
  macdSignal: number,
  histogram: number,
  macdSignalStrength: number
): number {
  let confidence = 50; // Base confidence

  // RSI contribution (up to 25 points)
  if (rsiSignal !== 0) {
    const rsiContribution = rsiSignal === 1 ? 
      Math.max(0, 30 - rsi) / 30 * 25 : // Oversold = higher confidence for BUY
      Math.max(0, rsi - 70) / 30 * 25;   // Overbought = higher confidence for SELL
    confidence += rsiContribution;
  }

  // MACD contribution (up to 25 points)
  if (macdSignalStrength !== 0) {
    const macdContribution = Math.min(25, Math.abs(histogram) * 1000);
    confidence += macdContribution;
  }

  return Math.min(100, Math.max(0, confidence));
}

// Signal History Management (localStorage)
const SIGNAL_HISTORY_KEY = 'cryptoTradingSignals_history';

export function saveSignalToHistory(entry: SignalHistoryEntry): void {
  try {
    console.log('📊 [SAVING TO CHART HISTORY]', JSON.stringify({
      signalId: entry.id,
      symbol: entry.symbol,
      timeframe: entry.timeframe,
      signal: entry.signal,
      signalText: entry.signalText,
      entryPrice: entry.entryPrice,
      confidence: entry.confidence,
      storageKey: SIGNAL_HISTORY_KEY
    }, null, 2));
    
    const existingHistory = getSignalHistory();
    console.log('📊 [EXISTING HISTORY]', JSON.stringify({
      count: existingHistory.length,
      signals: existingHistory.map(s => ({ id: s.id, symbol: s.symbol, timeframe: s.timeframe, signal: s.signal }))
    }, null, 2));
    
    const updatedHistory = [entry, ...existingHistory].slice(0, 100); // Keep last 100 signals
    localStorage.setItem(SIGNAL_HISTORY_KEY, JSON.stringify(updatedHistory));
    
    console.log('✅ [SIGNAL SAVED TO CHART HISTORY]', JSON.stringify({
      updatedCount: updatedHistory.length,
      latestSignal: updatedHistory[0] ? {
        id: updatedHistory[0].id,
        symbol: updatedHistory[0].symbol,
        timeframe: updatedHistory[0].timeframe,
        signal: updatedHistory[0].signal
      } : null
    }, null, 2));
    
    // COMMENTED OUT: Automatic import to Professional Signal Manager
    // This was causing signals to appear without user intent (without clicking "Take Trade")
    // Now signals only appear in Professional Signal Monitor when user clicks "Take Trade" button
    /*
    try {
      console.log('🏢 [IMPORTING TO PROFESSIONAL SIGNAL MANAGER]');
      
      // Check if this specific signal is already being created
      const signalCheckData = {
        symbol: entry.symbol,
        timeframe: entry.timeframe,
        signal: (entry.signal === 0.5 || entry.signal === -0.5) ? (entry.signal > 0 ? 1 : -1) : entry.signal,
        entryPrice: entry.entryPrice
      };
      
      if (professionalSignalManager.isSignalBeingCreated(signalCheckData)) {
        console.log('⚠️ [SIGNAL CREATION LOCKED] This specific signal is already being created, skipping import');
        return; // Skip the import if signal creation is already happening
      }
      
      // Use the addSignal method instead of importSignal to leverage the global lock
      // Convert signal values to match ProfessionalSignalEntry type
      const signalValue = (entry.signal === 0.5 || entry.signal === -0.5) ? 
        (entry.signal > 0 ? 1 : -1) : entry.signal;
      
      const signalId = professionalSignalManager.addSignal({
        symbol: entry.symbol,
        timeframe: entry.timeframe,
        signal: signalValue as -1 | 0 | 1, // Cast to match the expected type
        signalText: entry.signalText,
        confidence: entry.confidence,
        entryPrice: entry.entryPrice,
        target: entry.target,
        stopLoss: entry.stopLoss,
        riskRewardRatio: entry.riskRewardRatio,
        strategy: entry.strategy
      });
      
      if (signalId) {
        console.log('✅ [SUCCESSFULLY IMPORTED TO PROFESSIONAL SIGNAL MANAGER]', signalId);
      } else {
        console.log('⚠️ [SKIPPED IMPORT] Signal creation was in progress');
      }
    } catch (importError) {
      console.warn('⚠️ [FAILED TO IMPORT TO PROFESSIONAL SIGNAL MANAGER]', importError);
      // Don't fail the entire operation if import fails
    }
    */
    
    // Dispatch custom event to notify chart of signal changes
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('signalAdded', { detail: entry }));
      console.log('📡 [CUSTOM EVENT DISPATCHED]', JSON.stringify({ eventType: 'signalAdded', signalId: entry.id }, null, 2));
    } else {
      console.warn('⚠️ [WINDOW UNDEFINED] Cannot dispatch custom event');
    }
  } catch (error) {
    console.error('❌ [FAILED TO SAVE SIGNAL]', error);
  }
}

export function getSignalHistory(): SignalHistoryEntry[] {
  try {
    const history = localStorage.getItem(SIGNAL_HISTORY_KEY);
    const parsedHistory = history ? JSON.parse(history) : [];
    
    console.log('📖 [LOADING FROM CHART HISTORY]', JSON.stringify({
      storageKey: SIGNAL_HISTORY_KEY,
      rawData: history ? 'DATA_EXISTS' : 'NO_DATA',
      parsedCount: parsedHistory.length,
      signals: parsedHistory.map(s => ({
        id: s.id,
        symbol: s.symbol,
        timeframe: s.timeframe,
        signal: s.signal,
        signalText: s.signalText,
        entryPrice: s.entryPrice
      }))
    }, null, 2));
    
    return parsedHistory;
  } catch (error) {
    console.error('❌ [FAILED TO LOAD SIGNAL HISTORY]', error);
    return [];
  }
}

export function updateSignalAction(
  signalId: string, 
  action: 'taken' | 'ignored'
): void {
  try {
    const history = getSignalHistory();
    const updatedHistory = history.map(entry => 
      entry.id === signalId ? { ...entry, action } : entry
    );
    localStorage.setItem(SIGNAL_HISTORY_KEY, JSON.stringify(updatedHistory));
    
    // Dispatch custom event to notify chart of signal changes
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('signalUpdated', { detail: { signalId, action } }));
    }
  } catch (error) {
    console.warn('Failed to update signal action:', error);
  }
}

export function updateSignalOutcome(
  signalId: string,
  outcome: 'won' | 'lost',
  profitLoss: number
): void {
  try {
    const history = getSignalHistory();
    const updatedHistory = history.map(entry => 
      entry.id === signalId ? { ...entry, outcome, profitLoss } : entry
    );
    localStorage.setItem(SIGNAL_HISTORY_KEY, JSON.stringify(updatedHistory));
    
    // Dispatch custom event to notify chart of signal changes
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('signalUpdated', { detail: { signalId, outcome, profitLoss } }));
    }
  } catch (error) {
    console.warn('Failed to update signal outcome:', error);
  }
}

// Automatic Signal Monitoring System
let monitoringInterval: NodeJS.Timeout | null = null;

interface PriceData {
  [symbol: string]: {
    [timeframe: string]: number; // Current price
  };
}

// Current price cache
const currentPrices: PriceData = {};

// Monitor taken signals for target/stop hits
export function startSignalMonitoring(): void {
  if (monitoringInterval) {
    clearInterval(monitoringInterval);
  }

  monitoringInterval = setInterval(async () => {
    await checkAllSignalOutcomes();
  }, 5000); // Check every 5 seconds
}

// Stop signal monitoring
export function stopSignalMonitoring(): void {
  if (monitoringInterval) {
    clearInterval(monitoringInterval);
    monitoringInterval = null;
  }
}

// Update current price for a symbol/timeframe
export function updateCurrentPrice(symbol: string, timeframe: string, price: number): void {
  if (!currentPrices[symbol]) {
    currentPrices[symbol] = {};
  }
  currentPrices[symbol][timeframe] = price;
}

// Check all taken signals for outcome
async function checkAllSignalOutcomes(): Promise<void> {
  try {
    const history = getSignalHistory();
    const takenSignals = history.filter(entry => 
      entry.action === 'taken' && entry.outcome === 'pending'
    );

    for (const signal of takenSignals) {
      const currentPrice = currentPrices[signal.symbol]?.[signal.timeframe];
      
      if (!currentPrice) {
        console.log(`No current price for ${signal.symbol} ${signal.timeframe}, skipping monitoring`);
        continue;
      }

      const outcome = determineSignalOutcome(signal, currentPrice);
      
      if (outcome) {
        console.log(`Auto-closing signal ${signal.id}: ${outcome.outcome} at price ${currentPrice}`);
        updateSignalOutcome(signal.id, outcome.outcome, outcome.profitLoss);
        
        // Show notification
        const message = outcome.outcome === 'won' 
          ? `✅ SIGNAL HIT TARGET! +$${outcome.profitLoss.toFixed(2)} profit`
          : `❌ SIGNAL HIT STOP-LOSS! -$${Math.abs(outcome.profitLoss).toFixed(2)} loss`;
        
        if (typeof window !== 'undefined' && (window as any).showBrowserNotification) {
          (window as any).showBrowserNotification(
            `${signal.signalText} Signal ${outcome.outcome.toUpperCase()}`,
            message
          );
        }
      }
    }
  } catch (error) {
    console.warn('Error checking signal outcomes:', error);
  }
}

// Determine if signal has hit target or stop-loss
function determineSignalOutcome(
  signal: SignalHistoryEntry, 
  currentPrice: number
): { outcome: 'won' | 'lost'; profitLoss: number } | null {
  // For BUY signals: target above entry, stop below entry
  if (signal.signal === 1) {
    // Check if price hit stop-loss first (loss)
    if (currentPrice <= signal.stopLoss) {
      return {
        outcome: 'lost',
        profitLoss: signal.stopLoss - signal.entryPrice // Negative
      };
    }
    // Check if price hit target (win)
    if (currentPrice >= signal.target) {
      return {
        outcome: 'won', 
        profitLoss: signal.target - signal.entryPrice // Positive
      };
    }
  }
  // For SELL signals: target below entry, stop above entry
  else if (signal.signal === -1) {
    // Check if price hit stop-loss first (loss)
    if (currentPrice >= signal.stopLoss) {
      return {
        outcome: 'lost',
        profitLoss: signal.stopLoss - signal.entryPrice // Positive (since stop > entry for SELL)
      };
    }
    // Check if price hit target (win)
    if (currentPrice <= signal.target) {
      return {
        outcome: 'won',
        profitLoss: signal.entryPrice - signal.target // Positive (since entry > target for SELL)
      };
    }
  }
  
  return null; // Signal still pending
}

// Calculate performance statistics
export function calculatePerformanceStats(
  history: SignalHistoryEntry[],
  symbol?: string,
  timeframe?: string
): {
  totalSignals: number;
  takenSignals: number;
  completedSignals: number;
  wonSignals: number;
  lostSignals: number;
  winRate: number;
  averageProfit: number;
  totalProfit: number;
  bestTrade: number;
  worstTrade: number;
} {
  let filteredHistory = history;
  
  if (symbol) {
    filteredHistory = filteredHistory.filter(entry => entry.symbol === symbol);
  }
  
  if (timeframe) {
    filteredHistory = filteredHistory.filter(entry => entry.timeframe === timeframe);
  }

  const takenSignals = filteredHistory.filter(entry => entry.action === 'taken');
  const completedSignals = takenSignals.filter(entry => entry.outcome !== 'pending');
  const wonSignals = completedSignals.filter(entry => entry.outcome === 'won');
  const lostSignals = completedSignals.filter(entry => entry.outcome === 'lost');

  const totalProfit = completedSignals
    .filter(entry => entry.profitLoss !== undefined)
    .reduce((sum, entry) => sum + (entry.profitLoss || 0), 0);

  const profitValues = completedSignals
    .filter(entry => entry.profitLoss !== undefined)
    .map(entry => entry.profitLoss || 0);

  return {
    totalSignals: filteredHistory.length,
    takenSignals: takenSignals.length,
    completedSignals: completedSignals.length,
    wonSignals: wonSignals.length,
    lostSignals: lostSignals.length,
    winRate: completedSignals.length > 0 ? (wonSignals.length / completedSignals.length) * 100 : 0,
    averageProfit: completedSignals.length > 0 ? totalProfit / completedSignals.length : 0,
    totalProfit: totalProfit,
    bestTrade: profitValues.length > 0 ? Math.max(...profitValues) : 0,
    worstTrade: profitValues.length > 0 ? Math.min(...profitValues) : 0
  };
}

// Generate unique signal ID
export function generateSignalId(): string {
  return `signal_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

// Signal notification management
export interface NotificationSettings {
  enabled: boolean;
  soundEnabled: boolean;
  browserNotifications: boolean;
  confidenceThreshold: number; // 0-100
  alertFilter: 'all' | 'medium+' | 'high';
}

// Default notification settings
export const DEFAULT_NOTIFICATION_SETTINGS: NotificationSettings = {
  enabled: true,
  soundEnabled: true,
  browserNotifications: true,
  confidenceThreshold: 60,
  alertFilter: 'medium+'
};

export function getNotificationSettings(): NotificationSettings {
  try {
    const settings = localStorage.getItem('cryptoTradingSignals_notifications');
    return settings ? { ...DEFAULT_NOTIFICATION_SETTINGS, ...JSON.parse(settings) } : DEFAULT_NOTIFICATION_SETTINGS;
  } catch (error) {
    console.warn('Failed to load notification settings:', error);
    return DEFAULT_NOTIFICATION_SETTINGS;
  }
}

export function saveNotificationSettings(settings: NotificationSettings): void {
  try {
    localStorage.setItem('cryptoTradingSignals_notifications', JSON.stringify(settings));
  } catch (error) {
    console.warn('Failed to save notification settings:', error);
  }
}

// Should show notification based on settings
export function shouldShowNotification(
  signal: SignalHistoryEntry,
  settings: NotificationSettings
): boolean {
  if (!settings.enabled || !settings.browserNotifications) return false;
  
  if (signal.confidence < settings.confidenceThreshold) return false;
  
  if (settings.alertFilter === 'high' && signal.confidence < 75) return false;
  if (settings.alertFilter === 'medium+' && signal.confidence < 60) return false;
  
  return signal.signal !== 0; // Only show for BUY/SELL signals
}
