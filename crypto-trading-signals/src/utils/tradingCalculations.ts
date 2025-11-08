// Crypto Trading Calculations - Core algorithms from proven MCP system

// Import comprehensive indicator and strategy systems
import { calculateAllIndicators } from '../lib/allIndicators';
import { calculateAllStrategies } from '../lib/allStrategies';

export interface OHLCVData {
  timestamps: Date[];
  openings: number[];
  highs: number[];
  lows: number[];
  closings: number[];
  volumes: number[];
  symbol: string;
  timeframe: string;
}

export interface TradingSignals {
  signal: -1 | 0 | 1;
  signalText: 'SELL' | 'HOLD' | 'BUY' | 'BUY*' | 'SELL*';
  confidence: number;
}

export interface CombinedResults {
  rsi: number[];
  macd: {
    macd: number[];
    signal: number[];
    histogram: number[];
  };
  rsiSignals: number[];
  macdSignals: number[];
  combinedSignals: number[];
  currentSignal: TradingSignals;
  currentPrice: number;
  priceChange: number;
  priceChangePercent: number;
}

// Enhanced RSI calculation with proper smoothing
export function calculateRSI(prices: number[], period = 14): number[] {
  if (prices.length < period + 1) {
    throw new Error(`Not enough data. Need at least ${period + 1} prices`);
  }
  
  const changes = [];
  for (let i = 1; i < prices.length; i++) {
    changes.push(prices[i] - prices[i - 1]);
  }
  
  const gains = changes.map(change => change > 0 ? change : 0);
  const losses = changes.map(change => change < 0 ? -change : 0);
  
  // Calculate initial averages
  let avgGain = gains.slice(0, period).reduce((a, b) => a + b) / period;
  let avgLoss = losses.slice(0, period).reduce((a, b) => a + b) / period;
  
  const rsiValues = [];
  
  // Calculate first RSI value
  let rs = avgLoss === 0 ? 100 : avgGain / avgLoss;
  let rsi = 100 - (100 / (1 + rs));
  rsiValues.push(rsi);
  
  // Calculate remaining RSI values using smoothed averages
  for (let i = period; i < changes.length; i++) {
    avgGain = (avgGain * (period - 1) + gains[i]) / period;
    avgLoss = (avgLoss * (period - 1) + losses[i]) / period;
    
    rs = avgLoss === 0 ? 100 : avgGain / avgLoss;
    rsi = 100 - (100 / (1 + rs));
    rsiValues.push(rsi);
  }
  
  return rsiValues;
}

// Enhanced MACD calculation
export function calculateMACD(prices: number[], fastPeriod = 12, slowPeriod = 26, signalPeriod = 9) {
  if (prices.length < slowPeriod) {
    throw new Error(`Not enough data for MACD calculation`);
  }
  
  // Calculate EMAs
  function calculateEMA(prices: number[], period: number): number[] {
    const k = 2 / (period + 1);
    const ema = [prices[0]];
    
    for (let i = 1; i < prices.length; i++) {
      ema.push(prices[i] * k + ema[i - 1] * (1 - k));
    }
    return ema;
  }
  
  const fastEMA = calculateEMA(prices, fastPeriod);
  const slowEMA = calculateEMA(prices, slowPeriod);
  
  // Calculate MACD line (difference of EMAs)
  const macd = [];
  for (let i = 0; i < fastEMA.length; i++) {
    macd.push(fastEMA[i] - slowEMA[i]);
  }
  
  // Calculate signal line (EMA of MACD)
  const signal = calculateEMA(macd, signalPeriod);
  
  // Calculate histogram
  const histogram = [];
  for (let i = 0; i < macd.length; i++) {
    histogram.push(macd[i] - signal[i]);
  }
  
  return { macd, signal, histogram };
}

// Market condition detection for signal accuracy
export function detectMarketCondition(prices: number[], volumes: number[], timeframe: string = '1h'): {
  condition: 'trending' | 'ranging' | 'high_volatility';
  strength: number;
  adx: number;
} {
  if (prices.length < 20) {
    return { condition: 'ranging', strength: 0, adx: 0 };
  }

  // Calculate SMA slopes for trend direction
  const sma20 = calculateSMA(prices, 20);
  const sma10 = calculateSMA(prices, 10);
  
  if (sma20.length < 2 || sma10.length < 2) {
    return { condition: 'ranging', strength: 0, adx: 0 };
  }

  const sma20Slope = (sma20[sma20.length - 1] - sma20[sma20.length - 10]) / sma20[sma20.length - 10];
  const sma10Slope = (sma10[sma10.length - 1] - sma10[sma10.length - 5]) / sma10[sma10.length - 5];
  
  // Simple ADX calculation for trend strength
  const highs = prices.slice(-14);
  const lows = prices.slice(-14);
  const closeDiff = prices.map((p, i) => i > 0 ? Math.abs(p - prices[i-1]) : 0);
  const avgCloseDiff = closeDiff.slice(-14).reduce((a, b) => a + b, 0) / 14;
  
  const priceChange = (prices[prices.length - 1] - prices[prices.length - 14]) / prices[prices.length - 14];
  const volatility = (Math.max(...prices.slice(-14)) - Math.min(...prices.slice(-14))) / prices[prices.length - 14];
  
  // ADX approximation
  const adx = Math.min(100, Math.abs(priceChange) * 1000 + volatility * 500);
  
  // Volume confirmation
  const recentVolume = volumes.slice(-10).reduce((a, b) => a + b, 0) / 10;
  const averageVolume = volumes.slice(0, -10).reduce((a, b) => a + b, 0) / Math.max(1, volumes.length - 10);
  const volumeRatio = recentVolume / averageVolume;
  
  // Determine market condition
  if (volatility > 0.05 || volumeRatio > 2) {
    return { condition: 'high_volatility', strength: volatility * 10, adx };
  } else if (adx > 25 && Math.abs(sma20Slope) > 0.01) {
    return { condition: 'trending', strength: Math.abs(sma20Slope) * 100, adx };
  } else {
    return { condition: 'ranging', strength: adx, adx };
  }
}

// Volume confirmation filter
export function checkVolumeConfirmation(volumes: number[], currentVolume: number): {
  confirmed: boolean;
  ratio: number;
  strength: number;
} {
  if (volumes.length < 20) {
    return { confirmed: false, ratio: 1, strength: 0 };
  }

  const averageVolume = volumes.slice(-20).reduce((a, b) => a + b, 0) / 20;
  const recentVolumes = volumes.slice(-5);
  const recentAverage = recentVolumes.reduce((a, b) => a + b, 0) / 5;
  
  const ratio = currentVolume / averageVolume;
  const strength = Math.min(100, (ratio - 1) * 50);
  
  // Require above-average volume for signal confirmation
  const confirmed = ratio >= 1.2 && recentAverage >= averageVolume * 0.9;
  
  return { confirmed, ratio, strength };
}

// ===== ENHANCEMENT 1: MARKET MOMENTUM ANALYSIS =====
// Calculate Rate of Change (ROC) for momentum confirmation
export function calculateROC(prices: number[], period: number = 12): number[] {
  if (prices.length < period + 1) {
    throw new Error(`Not enough data for ROC calculation`);
  }
  
  const rocValues = [];
  for (let i = period; i < prices.length; i++) {
    const currentPrice = prices[i];
    const pastPrice = prices[i - period];
    const roc = ((currentPrice - pastPrice) / pastPrice) * 100;
    rocValues.push(roc);
  }
  
  return rocValues;
}

// Enhanced market momentum analysis using RSI, MACD, and ROC
export function analyzeMarketMomentum(
  prices: number[],
  rsiValues: number[],
  macdData: { macd: number[]; signal: number[]; histogram: number[] },
  signal: number
): {
  momentumAligned: boolean;
  momentumStrength: number;
  momentumDirection: 'bullish' | 'bearish' | 'neutral';
} {
  if (prices.length < 13 || rsiValues.length === 0) {
    return { momentumAligned: false, momentumStrength: 0, momentumDirection: 'neutral' };
  }
  
  // Calculate ROC for momentum confirmation
  const rocValues = calculateROC(prices, 12);
  const currentROC = rocValues[rocValues.length - 1];
  const currentRSI = rsiValues[rsiValues.length - 1];
  const currentMACD = macdData.macd[macdData.macd.length - 1];
  const currentSignalLine = macdData.signal[macdData.signal.length - 1];
  const currentHistogram = macdData.histogram[macdData.histogram.length - 1];
  
  // Determine momentum direction from multiple indicators
  let bullishCount = 0;
  let bearishCount = 0;
  
  // ROC momentum
  if (currentROC > 0.5) bullishCount++;
  else if (currentROC < -0.5) bearishCount++;
  
  // RSI momentum (50 is neutral line)
  if (currentRSI > 50) bullishCount++;
  else if (currentRSI < 50) bearishCount++;
  
  // MACD momentum
  if (currentMACD > currentSignalLine && currentHistogram > 0) bullishCount++;
  else if (currentMACD < currentSignalLine && currentHistogram < 0) bearishCount++;
  
  // Determine overall momentum direction
  let momentumDirection: 'bullish' | 'bearish' | 'neutral';
  if (bullishCount >= 2) momentumDirection = 'bullish';
  else if (bearishCount >= 2) momentumDirection = 'bearish';
  else momentumDirection = 'neutral';
  
  // Calculate momentum strength (0-100)
  const rocStrength = Math.min(100, Math.abs(currentROC) * 5);
  const rsiStrength = Math.abs(currentRSI - 50) * 2;
  const macdStrength = Math.min(100, Math.abs(currentHistogram) * 20);
  const momentumStrength = (rocStrength + rsiStrength + macdStrength) / 3;
  
  // Check if signal aligns with momentum
  let momentumAligned = false;
  if (signal > 0.1 && momentumDirection === 'bullish') {
    momentumAligned = true;
  } else if (signal < -0.1 && momentumDirection === 'bearish') {
    momentumAligned = true;
  } else if (Math.abs(signal) <= 0.1 && momentumDirection === 'neutral') {
    momentumAligned = true;
  }
  
  return { momentumAligned, momentumStrength, momentumDirection };
}

// ===== ENHANCEMENT 2: TREND CONFIRMATION SYSTEM =====
// Calculate moving averages for trend analysis
export function calculateMovingAverages(prices: number[]): {
  ma20: number[];
  ma50: number[];
  ma200: number[];
} {
  const ma20 = prices.length >= 20 ? calculateSMA(prices, 20) : [];
  const ma50 = prices.length >= 50 ? calculateSMA(prices, 50) : [];
  const ma200 = prices.length >= 200 ? calculateSMA(prices, 200) : [];
  
  return { ma20, ma50, ma200 };
}

// Trend confirmation using MA alignment and price position
export function confirmTrend(
  prices: number[],
  signal: number
): {
  trendConfirmed: boolean;
  trendStrength: number;
  trendDirection: 'uptrend' | 'downtrend' | 'sideways';
  maAlignment: 'bullish' | 'bearish' | 'mixed';
} {
  if (prices.length < 20) {
    return {
      trendConfirmed: false,
      trendStrength: 0,
      trendDirection: 'sideways',
      maAlignment: 'mixed'
    };
  }
  
  const { ma20, ma50, ma200 } = calculateMovingAverages(prices);
  const currentPrice = prices[prices.length - 1];
  
  // Get current MA values (aligned to current price)
  const currentMA20 = ma20.length > 0 ? ma20[ma20.length - 1] : currentPrice;
  const currentMA50 = ma50.length > 0 ? ma50[ma50.length - 1] : currentPrice;
  const currentMA200 = ma200.length > 0 ? ma200[ma200.length - 1] : currentPrice;
  
  // Check MA alignment (bullish: MA20 > MA50 > MA200, bearish: opposite)
  let maAlignment: 'bullish' | 'bearish' | 'mixed';
  let alignmentScore = 0;
  
  if (ma50.length > 0 && ma200.length > 0) {
    // Full alignment check
    if (currentMA20 > currentMA50 && currentMA50 > currentMA200) {
      maAlignment = 'bullish';
      alignmentScore = 100;
    } else if (currentMA20 < currentMA50 && currentMA50 < currentMA200) {
      maAlignment = 'bearish';
      alignmentScore = 100;
    } else if (currentMA20 > currentMA50) {
      maAlignment = 'bullish';
      alignmentScore = 60; // Partial bullish alignment
    } else if (currentMA20 < currentMA50) {
      maAlignment = 'bearish';
      alignmentScore = 60; // Partial bearish alignment
    } else {
      maAlignment = 'mixed';
      alignmentScore = 30;
    }
  } else if (ma50.length > 0) {
    // Partial alignment check (only MA20 and MA50)
    if (currentMA20 > currentMA50) {
      maAlignment = 'bullish';
      alignmentScore = 50;
    } else if (currentMA20 < currentMA50) {
      maAlignment = 'bearish';
      alignmentScore = 50;
    } else {
      maAlignment = 'mixed';
      alignmentScore = 30;
    }
  } else {
    // Only MA20 available - check price relative to MA20
    if (currentPrice > currentMA20 * 1.01) {
      maAlignment = 'bullish';
      alignmentScore = 40;
    } else if (currentPrice < currentMA20 * 0.99) {
      maAlignment = 'bearish';
      alignmentScore = 40;
    } else {
      maAlignment = 'mixed';
      alignmentScore = 20;
    }
  }
  
  // Determine trend direction based on price position relative to MAs
  let trendDirection: 'uptrend' | 'downtrend' | 'sideways';
  if (currentPrice > currentMA20 && maAlignment === 'bullish') {
    trendDirection = 'uptrend';
  } else if (currentPrice < currentMA20 && maAlignment === 'bearish') {
    trendDirection = 'downtrend';
  } else {
    trendDirection = 'sideways';
  }
  
  // Calculate trend strength (0-100)
  const priceDistanceFromMA20 = Math.abs((currentPrice - currentMA20) / currentMA20) * 100;
  const trendStrength = Math.min(100, alignmentScore * 0.6 + priceDistanceFromMA20 * 4);
  
  // Check if signal aligns with trend
  let trendConfirmed = false;
  if (signal > 0.1 && (trendDirection === 'uptrend' || maAlignment === 'bullish')) {
    trendConfirmed = true;
  } else if (signal < -0.1 && (trendDirection === 'downtrend' || maAlignment === 'bearish')) {
    trendConfirmed = true;
  } else if (Math.abs(signal) <= 0.1) {
    // Neutral signals acceptable in any trend
    trendConfirmed = true;
  }
  
  return { trendConfirmed, trendStrength, trendDirection, maAlignment };
}

// ===== ENHANCEMENT 3: MULTI-FRAME SIGNAL VALIDATION =====
// Simulate higher timeframe signal by aggregating data
export function getHigherTimeframeSignal(
  prices: number[],
  rsiValues: number[],
  macdData: { macd: number[]; signal: number[]; histogram: number[] },
  currentTimeframe: string,
  aggregationFactor: number
): number {
  // Aggregate data to simulate higher timeframe
  if (prices.length < aggregationFactor * 2) {
    return 0; // Not enough data
  }
  
  const aggregatedPrices = [];
  const aggregatedRSI = [];
  const aggregatedMACD = { macd: [], signal: [], histogram: [] };
  
  for (let i = 0; i < prices.length; i += aggregationFactor) {
    if (i + aggregationFactor <= prices.length) {
      // Use closing price of the aggregated period
      aggregatedPrices.push(prices[i + aggregationFactor - 1]);
      
      if (i + aggregationFactor - 1 < rsiValues.length) {
        aggregatedRSI.push(rsiValues[i + aggregationFactor - 1]);
      }
      
      if (i + aggregationFactor - 1 < macdData.macd.length) {
        aggregatedMACD.macd.push(macdData.macd[i + aggregationFactor - 1]);
        aggregatedMACD.signal.push(macdData.signal[i + aggregationFactor - 1]);
        aggregatedMACD.histogram.push(macdData.histogram[i + aggregationFactor - 1]);
      }
    }
  }
  
  if (aggregatedRSI.length === 0 || aggregatedMACD.macd.length === 0) {
    return 0;
  }
  
  // Calculate simple signal from aggregated data
  const currentRSI = aggregatedRSI[aggregatedRSI.length - 1];
  const currentMACD = aggregatedMACD.macd[aggregatedMACD.macd.length - 1];
  const currentSignalLine = aggregatedMACD.signal[aggregatedMACD.signal.length - 1];
  
  let signal = 0;
  
  // RSI signal
  if (currentRSI <= 35) signal += 0.5;
  else if (currentRSI >= 65) signal -= 0.5;
  
  // MACD signal
  if (currentMACD > currentSignalLine) signal += 0.5;
  else if (currentMACD < currentSignalLine) signal -= 0.5;
  
  return signal;
}

// Multi-timeframe validation requiring confirmation from 2+ timeframes
export function validateMultiTimeframe(
  prices: number[],
  rsiValues: number[],
  macdData: { macd: number[]; signal: number[]; histogram: number[] },
  currentSignal: number,
  currentTimeframe: string
): {
  multiFrameConfirmed: boolean;
  confirmingTimeframes: number;
  conflictingTimeframes: number;
  validationStrength: number;
} {
  if (prices.length < 50 || Math.abs(currentSignal) < 0.1) {
    // Skip validation for weak signals or insufficient data
    return {
      multiFrameConfirmed: true,
      confirmingTimeframes: 1,
      conflictingTimeframes: 0,
      validationStrength: 50
    };
  }
  
  // Define timeframe aggregation factors
  const timeframeFactors = {
    '1m': [5, 15, 60],    // 5m, 15m, 1h
    '5m': [3, 12, 48],    // 15m, 1h, 4h
    '15m': [2, 4, 16],    // 30m, 1h, 4h
    '30m': [2, 4, 8],     // 1h, 2h, 4h
    '1h': [4, 24, 168],   // 4h, 1d, 1w
    '4h': [6, 42, 168],   // 1d, 1w, 1mo
    '1d': [3, 7, 30],     // 3d, 1w, 1mo
    '3d': [2, 4, 10],     // 1w, 2w, 1mo
    '1w': [2, 4, 12]      // 2w, 1mo, 3mo
  };
  
  const factors = timeframeFactors[currentTimeframe] || [4, 24, 168];
  
  let confirmingTimeframes = 1; // Current timeframe always confirms itself
  let conflictingTimeframes = 0;
  
  // Check each higher timeframe
  for (const factor of factors) {
    const higherSignal = getHigherTimeframeSignal(prices, rsiValues, macdData, currentTimeframe, factor);
    
    // Check if higher timeframe confirms or conflicts
    if (currentSignal > 0.1 && higherSignal > -0.2) {
      // BUY signal confirmed (higher TF not strongly bearish)
      confirmingTimeframes++;
    } else if (currentSignal < -0.1 && higherSignal < 0.2) {
      // SELL signal confirmed (higher TF not strongly bullish)
      confirmingTimeframes++;
    } else if (Math.abs(higherSignal) > 0.3) {
      // Strong conflict with higher timeframe
      if ((currentSignal > 0 && higherSignal < -0.3) || (currentSignal < 0 && higherSignal > 0.3)) {
        conflictingTimeframes++;
      }
    }
  }
  
  // Require confirmation from at least 2 timeframes (current + 1 higher)
  const multiFrameConfirmed = confirmingTimeframes >= 2 && conflictingTimeframes === 0;
  
  // Calculate validation strength (0-100)
  const validationStrength = Math.min(100, (confirmingTimeframes / (factors.length + 1)) * 100);
  
  return {
    multiFrameConfirmed,
    confirmingTimeframes,
    conflictingTimeframes,
    validationStrength
  };
}

// Multi-timeframe alignment check (enhanced with new validations)
export function checkTimeframeAlignment(
  currentTimeframe: string,
  signal: number,
  marketCondition: 'trending' | 'ranging' | 'high_volatility'
): {
  aligned: boolean;
  confidence: number;
} {
  // For now, adjust confidence based on market condition
  let confidence = 1.0;
  let aligned = true;
  
  switch (marketCondition) {
    case 'trending':
      // Strong signals are more reliable in trending markets
      confidence = signal > 0.3 ? 1.2 : 0.9;
      break;
    case 'ranging':
      // Only strong signals with high agreement in ranging markets
      confidence = signal > 0.5 ? 1.1 : 0.8;
      break;
    case 'high_volatility':
      // Be more conservative in high volatility
      confidence = 0.85;
      break;
  }
  
  return { aligned, confidence };
}

// Signal clustering detection to prevent rapid-fire false signals
export function checkSignalClustering(combinedSignals: number[]): {
  isClustered: boolean;
  adjustment: number;
} {
  if (combinedSignals.length < 5) {
    return { isClustered: false, adjustment: 1.0 };
  }
  
  const recentSignals = combinedSignals.slice(-5);
  const signalChanges = [];
  
  for (let i = 1; i < recentSignals.length; i++) {
    const change = Math.abs(recentSignals[i] - recentSignals[i-1]);
    signalChanges.push(change);
  }
  
  const avgChange = signalChanges.reduce((a, b) => a + b, 0) / signalChanges.length;
  const recentChange = Math.abs(recentSignals[recentSignals.length - 1] - recentSignals[recentSignals.length - 2]);
  
  // If recent change is much larger than average, it's likely a clustering signal
  if (recentChange > avgChange * 1.5) {
    return { isClustered: true, adjustment: 0.8 }; // Reduce confidence for clustered signals
  }
  
  return { isClustered: false, adjustment: 1.0 };
}
export function calculateSMA(prices: number[], period: number): number[] {
  if (prices.length < period) {
    throw new Error(`Not enough data for SMA calculation`);
  }
  
  const sma = [];
  for (let i = period - 1; i < prices.length; i++) {
    const sum = prices.slice(i - period + 1, i + 1).reduce((a, b) => a + b);
    sma.push(sum / period);
  }
  
  return sma;
}

// Timeframe-optimized RSI Strategy with adaptive thresholds
export function calculateRSIStrategy(
  rsiValues: number[], 
  timeframe: string = '1h',
  period = 3
): number[] {
  // Dynamic RSI thresholds based on timeframe for optimal signal frequency
  const getTimeframeThresholds = (tf: string) => {
    switch (tf) {
      case '1m': return { oversold: 25, overbought: 75 }; // Much looser for scalping
      case '5m': return { oversold: 28, overbought: 72 };
      case '15m': return { oversold: 30, overbought: 70 }; // Standard
      case '30m': return { oversold: 30, overbought: 70 };
      case '1h': return { oversold: 32, overbought: 68 };
      case '4h': return { oversold: 35, overbought: 65 };
      case '1d': return { oversold: 35, overbought: 65 };
      case '3d': return { oversold: 37, overbought: 63 };
      case '1w': return { oversold: 40, overbought: 60 }; // Strictest for long-term
      default: return { oversold: 30, overbought: 70 };
    }
  };
  
  const { oversold, overbought } = getTimeframeThresholds(timeframe);
  const signals = [];
  
  for (let i = 0; i < rsiValues.length; i++) {
    const rsi = rsiValues[i];
    
    // Adaptive signal generation based on market conditions
    let signal = 0; // HOLD
    
    // Strong oversold conditions
    if (rsi <= oversold) {
      if (i >= period) {
        const recentRSI = rsiValues.slice(i - period, i);
        // More aggressive signal generation for shorter timeframes
        const reversalThreshold = timeframe === '1m' ? 0.5 : 
                                 timeframe === '5m' ? 1.0 : 1.5;
        const isReversing = recentRSI.every(val => val <= oversold + 2) && 
                           rsi > recentRSI[recentRSI.length - 1] - reversalThreshold;
        signal = isReversing ? 1 : 0.5; // Allow weak signals for short timeframes
      } else {
        signal = 1; // BUY signal for oversold
      }
    } 
    // Strong overbought conditions
    else if (rsi >= overbought) {
      if (i >= period) {
        const recentRSI = rsiValues.slice(i - period, i);
        const reversalThreshold = timeframe === '1m' ? 0.5 : 
                                 timeframe === '5m' ? 1.0 : 1.5;
        const isReversing = recentRSI.every(val => val >= overbought - 2) && 
                           rsi < recentRSI[recentRSI.length - 1] + reversalThreshold;
        signal = isReversing ? -1 : -0.5; // Allow weak signals for short timeframes
      } else {
        signal = -1; // SELL signal for overbought
      }
    }
    // Additional signal generation for trending conditions
    else {
      // Strong momentum signals even without extreme RSI
      if (timeframe === '1m' && (rsi <= 35 || rsi >= 65)) {
        signal = rsi <= 35 ? 0.5 : -0.5;
      } else if (timeframe === '5m' && (rsi <= 32 || rsi >= 68)) {
        signal = rsi <= 32 ? 0.5 : -0.5;
      }
    }
    
    signals.push(signal);
  }
  
  return signals;
}

// Enhanced MACD Strategy with timeframe optimization
export function calculateMACDStrategy(
  macdData: { macd: number[]; signal: number[]; histogram: number[] }, 
  timeframe: string = '1h',
  fastPeriod = 12, 
  slowPeriod = 26, 
  signalPeriod = 9
): number[] {
  const { macd, signal, histogram } = macdData;
  const signals = [];
  
  // Adaptive sensitivity based on timeframe
  const getSensitivityMultiplier = (tf: string) => {
    switch (tf) {
      case '1m': return 0.3; // Very sensitive for scalping
      case '5m': return 0.5;
      case '15m': return 0.7;
      case '30m': return 0.8;
      case '1h': return 1.0; // Standard
      case '4h': return 1.2;
      case '1d': return 1.5;
      case '3d': return 1.8;
      case '1w': return 2.0; // Least sensitive
      default: return 1.0;
    }
  };
  
  const sensitivity = getSensitivityMultiplier(timeframe);
  
  for (let i = 1; i < macd.length; i++) {
    let signal_val = 0; // HOLD
    
    // MACD line crossing above signal line (with sensitivity adjustment)
    const crossThreshold = sensitivity * 0.5;
    if (macd[i] > signal[i] + crossThreshold && macd[i - 1] <= signal[i - 1] + crossThreshold) {
      signal_val = 1; // BUY
    }
    // MACD line crossing below signal line
    else if (macd[i] < signal[i] - crossThreshold && macd[i - 1] >= signal[i - 1] - crossThreshold) {
      signal_val = -1; // SELL
    }
    // Histogram momentum crossover (more sensitive for short timeframes)
    else if (histogram[i] > 0 && histogram[i - 1] <= 0) {
      signal_val = timeframe === '1m' || timeframe === '5m' ? 0.7 : 0.5; // BUY on histogram crossover
    }
    else if (histogram[i] < 0 && histogram[i - 1] >= 0) {
      signal_val = timeframe === '1m' || timeframe === '5m' ? -0.7 : -0.5; // SELL on histogram crossover
    }
    // Strong trend continuation signals
    else if (Math.abs(histogram[i]) > sensitivity * 10) {
      signal_val = histogram[i] > 0 ? 0.3 : -0.3; // Weak trend signals
    }
    
    signals.push(signal_val);
  }
  
  // Add HOLD for first data point
  signals.unshift(0);
  
  return signals;
}

export function calculateCombinedStrategy(
  prices: number[], 
  timeframe: string = '1h',
  rsiPeriod = 14, 
  macdFast = 12, 
  macdSlow = 26, 
  macdSignal = 9
): CombinedResults {
  // Create OHLCV data structure for comprehensive analysis
  const data: OHLCVData = {
    timestamps: prices.map((_, i) => new Date(Date.now() - (prices.length - i) * 60000)),
    openings: prices,
    highs: prices.map(p => p * 1.02), // Approximate for now
    lows: prices.map(p => p * 0.98),  // Approximate for now
    closings: prices,
    volumes: prices.map(() => 1000000), // Default volume
    symbol: 'BTC/USDT',
    timeframe: timeframe
  };
  
  // Calculate ALL 53 indicators
  const allIndicators = calculateAllIndicators(data);
  
  // Calculate ALL 24 strategies
  const allStrategies = calculateAllStrategies(data);
  
  // Original comprehensive signal generation
  const rsiValues = calculateRSI(prices, rsiPeriod);
  const macdData = calculateMACD(prices, macdFast, macdSlow, macdSignal);
  const rsiSignals = calculateRSIStrategy(rsiValues, timeframe);
  const macdSignals = calculateMACDStrategy(macdData, timeframe, macdFast, macdSlow, macdSignal);
  
  const combinedSignals = [];
  
  // FIXED: Realistic signal thresholds for professional trading
  // DAY TRADING OPTIMIZED: More lenient thresholds for short timeframes
  const getSignalThresholds = (tf: string) => {
    switch (tf) {
      // ULTRA-SENSITIVE for day trading
      case '1m': return { strong: 0.3, weak: 0.15 };   // Scalping - very sensitive
      case '5m': return { strong: 0.35, weak: 0.2 };   // Short-term - highly sensitive
      // MODERATE for day trading
      case '15m': return { strong: 0.45, weak: 0.25 };  // Day trading - balanced
      case '30m': return { strong: 0.6, weak: 0.3 };    // Swing trading
      // STANDARD for longer timeframes
      case '1h': return { strong: 0.7, weak: 0.35 };    // Standard
      case '4h': return { strong: 0.8, weak: 0.4 };     // Conservative
      case '1d': return { strong: 0.85, weak: 0.45 };   // Conservative
      case '3d': return { strong: 0.9, weak: 0.5 };     // Very conservative
      case '1w': return { strong: 0.95, weak: 0.55 };   // Maximum conservative
      default: return { strong: 0.6, weak: 0.3 };       // Balanced default
    }
  };
  
  const { strong, weak } = getSignalThresholds(timeframe);
  
  for (let i = 0; i < prices.length; i++) {
    // Calculate consensus from ALL 24 strategies
    const strategySignals: number[] = [];
    
    // Collect signals from all strategy categories
    Object.values(allStrategies.trend).forEach((strategy: any) => {
      if (strategy && strategy.length > i) {
        const signal = strategy[i];
        if (typeof signal === 'number') strategySignals.push(signal);
      }
    });
    Object.values(allStrategies.momentum).forEach((strategy: any) => {
      if (strategy && strategy.length > i) {
        const signal = strategy[i];
        if (typeof signal === 'number') strategySignals.push(signal);
      }
    });
    Object.values(allStrategies.volatility).forEach((strategy: any) => {
      if (strategy && strategy.length > i) {
        const signal = strategy[i];
        if (typeof signal === 'number') strategySignals.push(signal);
      }
    });
    Object.values(allStrategies.volume).forEach((strategy: any) => {
      if (strategy && strategy.length > i) {
        const signal = strategy[i];
        if (typeof signal === 'number') strategySignals.push(signal);
      }
    });
    
    // Traditional RSI + MACD signals
    const rsiSignal = rsiSignals[i] || 0;
    const macdSignal = macdSignals[i] || 0;
    
    // Original comprehensive weight distribution
    // Strategy consensus gets 60% weight, RSI+MACD gets 40% weight
    const strategyConsensus = strategySignals.length > 0 
      ? strategySignals.reduce((a, b) => a + b, 0) / strategySignals.length 
      : 0;
    
    const traditionalSignal = (rsiSignal + macdSignal) / 2;
    
    // Original combined signal with proper weighting
    const totalSignal = (strategyConsensus * 0.6) + (traditionalSignal * 0.4);
    
    let finalSignal = 0; // HOLD
    
    // Enhanced signal determination with comprehensive confirmation
    const buySignals = strategySignals.filter(s => s === 1).length;
    const sellSignals = strategySignals.filter(s => s === -1).length;
    const totalSignals = strategySignals.length;
    
    // DAY TRADING OPTIMIZED: Ultra-lenient requirements for short timeframes
    const isShortTimeframe = (timeframe === '1m' || timeframe === '5m');
    const isMediumTimeframe = (timeframe === '15m' || timeframe === '30m');
    
    // Adaptive agreement requirements
    const getAgreementRequirement = (type: 'strong' | 'moderate' | 'weak' | 'ultra_weak') => {
      if (isShortTimeframe) {
        switch (type) {
          case 'strong': return 0.2;    // 20% agreement (was 35%)
          case 'moderate': return 0.15; // 15% agreement (was 25%)
          case 'weak': return 0.1;      // 10% agreement (was 15%)
          case 'ultra_weak': return 0.05; // 5% agreement (was 10%)
        }
      } else if (isMediumTimeframe) {
        switch (type) {
          case 'strong': return 0.25;   // 25% agreement
          case 'moderate': return 0.2;  // 20% agreement
          case 'weak': return 0.12;     // 12% agreement
          case 'ultra_weak': return 0.08; // 8% agreement
        }
      } else {
        switch (type) {
          case 'strong': return 0.35;   // 35% agreement (original)
          case 'moderate': return 0.25; // 25% agreement (original)
          case 'weak': return 0.15;     // 15% agreement (original)
          case 'ultra_weak': return 0.1; // 10% agreement (original)
        }
      }
    };
    
    // Strong signals with very lenient requirements for day trading
    if (Math.abs(totalSignal) >= strong && (buySignals >= totalSignals * getAgreementRequirement('strong') || sellSignals >= totalSignals * getAgreementRequirement('strong'))) {
      finalSignal = totalSignal > 0 ? 1 : -1;
    }
    // Moderate signals with minimal requirements
    else if (Math.abs(totalSignal) >= weak && (buySignals >= totalSignals * getAgreementRequirement('moderate') || sellSignals >= totalSignals * getAgreementRequirement('moderate'))) {
      finalSignal = totalSignal > 0 ? 0.8 : -0.8;
    }
    // Weak signals with ultra-lenient requirements
    else if (Math.abs(totalSignal) >= 0.2) {
      if (buySignals >= totalSignals * getAgreementRequirement('weak') || sellSignals >= totalSignals * getAgreementRequirement('weak')) {
        finalSignal = totalSignal > 0 ? 0.5 : -0.5;
      }
    }
    // Ultra-weak signals for maximum day trading opportunities
    else if (Math.abs(totalSignal) >= 0.1) {
      if (buySignals >= totalSignals * getAgreementRequirement('ultra_weak') || sellSignals >= totalSignals * getAgreementRequirement('ultra_weak')) {
        finalSignal = totalSignal > 0 ? 0.3 : -0.3;
      }
    }
    
    combinedSignals.push(finalSignal);
  }
  
  // ADVANCED SIGNAL VALIDATION LAYERS
  // 1. Market Condition Detection
  const marketCondition = detectMarketCondition(prices, data.volumes, timeframe);
  
  // 2. Volume Confirmation for current signal
  const currentVolume = data.volumes[data.volumes.length - 1];
  const volumeConfirmation = checkVolumeConfirmation(data.volumes, currentVolume);
  
  // 3. Timeframe Alignment Check
  const alignment = checkTimeframeAlignment(timeframe, combinedSignals[combinedSignals.length - 1], marketCondition.condition);
  
  // 4. Signal Clustering Detection
  const clustering = checkSignalClustering(combinedSignals);
  
  // === NEW ENHANCEMENT 1: Market Momentum Analysis ===
  const momentumAnalysis = analyzeMarketMomentum(
    prices,
    rsiValues,
    macdData,
    combinedSignals[combinedSignals.length - 1]
  );
  
  // === NEW ENHANCEMENT 2: Trend Confirmation System ===
  const trendConfirmation = confirmTrend(
    prices,
    combinedSignals[combinedSignals.length - 1]
  );
  
  // === NEW ENHANCEMENT 3: Multi-Frame Signal Validation ===
  const multiFrameValidation = validateMultiTimeframe(
    prices,
    rsiValues,
    macdData,
    combinedSignals[combinedSignals.length - 1],
    timeframe
  );
  
  // Apply validation filters to reduce false signals
  let validatedSignal = combinedSignals[combinedSignals.length - 1];
  
  // Filter out signals in high volatility without strong volume confirmation
  if (marketCondition.condition === 'high_volatility' && !volumeConfirmation.confirmed) {
    validatedSignal *= 0.7; // Reduce signal strength
  }
  
  // Filter out weak signals without volume confirmation
  if (Math.abs(validatedSignal) < 0.4 && !volumeConfirmation.confirmed) {
    validatedSignal *= 0.5; // Further reduce weak signals
  }
  
  // Adjust for market condition
  if (marketCondition.condition === 'ranging' && Math.abs(validatedSignal) < 0.3) {
    validatedSignal = 0; // Eliminate weak signals in ranging markets
  }
  
  // Apply signal clustering adjustment
  if (clustering.isClustered) {
    validatedSignal *= clustering.adjustment; // Reduce clustered signals
  }
  
  // === DAY TRADING OPTIMIZED ENHANCEMENT FILTERS ===
  // Adaptive filtering based on timeframe for practical day trading
  
  const isShortTimeframe = (timeframe === '1m' || timeframe === '5m');
  const isMediumTimeframe = (timeframe === '15m' || timeframe === '30m');
  
  // ENHANCEMENT 1: Momentum alignment filter (DAY TRADING FRIENDLY)
  if (!momentumAnalysis.momentumAligned) {
    // Much lighter penalties for day trading
    const momentumPenalty = isShortTimeframe ? 0.85 : 0.75; // 15% vs 25% penalty
    validatedSignal *= momentumPenalty;
  }
  // Boost signals with strong momentum alignment
  if (momentumAnalysis.momentumAligned && momentumAnalysis.momentumStrength > 60) {
    const momentumBoost = isShortTimeframe ? 1.05 : 1.1; // 5% vs 10% boost
    validatedSignal *= momentumBoost;
  }
  
  // ENHANCEMENT 2: Trend confirmation filter (ADAPTIVE STRENGTH)
  if (!trendConfirmation.trendConfirmed) {
    // Reduced penalties for shorter timeframes
    const trendPenalty = isShortTimeframe ? 0.8 : isMediumTimeframe ? 0.75 : 0.7; // 20% vs 25% vs 30%
    validatedSignal *= trendPenalty;
  }
  // Boost signals that align with strong trends
  if (trendConfirmation.trendConfirmed && trendConfirmation.trendStrength > 70) {
    const trendBoost = isShortTimeframe ? 1.08 : 1.15; // 8% vs 15% boost
    validatedSignal *= trendBoost;
  }
  
  // ENHANCEMENT 3: Multi-timeframe validation filter (LEAST RESTRICTIVE FOR DAY TRADING)
  if (!multiFrameValidation.multiFrameConfirmed) {
    // Minimal penalties for day trading - more opportunities
    const multiFramePenalty = isShortTimeframe ? 0.8 : 0.6; // 20% vs 40% penalty
    validatedSignal *= multiFramePenalty;
  }
  // Boost signals with strong multi-timeframe agreement
  if (multiFrameValidation.multiFrameConfirmed && multiFrameValidation.confirmingTimeframes >= 3) {
    const multiFrameBoost = isShortTimeframe ? 1.1 : 1.2; // 10% vs 20% boost
    validatedSignal *= multiFrameBoost;
  }
  
  // Calculate current signal and price data
  const currentPrice = prices[prices.length - 1];
  const previousPrice = prices[prices.length - 2];
  const priceChange = currentPrice - previousPrice;
  const priceChangePercent = ((priceChange / previousPrice) * 100);
  
  const finalSignal = validatedSignal;
  const signalText: 'SELL' | 'HOLD' | 'BUY' | 'BUY*' | 'SELL*' = 
    finalSignal >= 0.5 ? 'BUY' : 
    finalSignal <= -0.5 ? 'SELL' :
    finalSignal > 0.1 ? 'BUY*' :
    finalSignal < -0.1 ? 'SELL*' : 'HOLD';
  
  // Calculate enhanced confidence based on signal strength and timeframe
  const currentRSI = rsiValues[rsiValues.length - 1];
  const currentMACD = macdData.macd[macdData.macd.length - 1];
  const currentSignalLine = macdData.signal[macdData.signal.length - 1];
  const currentHistogram = macdData.histogram[macdData.histogram.length - 1];
  const currentRSISignal = rsiSignals[rsiSignals.length - 1] || 0;
  const currentMACDSignal = macdSignals[macdSignals.length - 1] || 0;
  
  let confidence = 50; // Base confidence
  
  if (Math.abs(finalSignal) > 0.1) { // Non-zero validated signal
    // Calculate comprehensive strategy consensus for confidence
    const latestStrategySignals: number[] = [];
    
    // Collect latest signals from all strategy categories
    Object.values(allStrategies.trend).forEach((strategy: any) => {
      if (strategy && strategy.length > 0) {
        const signal = strategy[strategy.length - 1];
        if (typeof signal === 'number') latestStrategySignals.push(signal);
      }
    });
    Object.values(allStrategies.momentum).forEach((strategy: any) => {
      if (strategy && strategy.length > 0) {
        const signal = strategy[strategy.length - 1];
        if (typeof signal === 'number') latestStrategySignals.push(signal);
      }
    });
    Object.values(allStrategies.volatility).forEach((strategy: any) => {
      if (strategy && strategy.length > 0) {
        const signal = strategy[strategy.length - 1];
        if (typeof signal === 'number') latestStrategySignals.push(signal);
      }
    });
    Object.values(allStrategies.volume).forEach((strategy: any) => {
      if (strategy && strategy.length > 0) {
        const signal = strategy[strategy.length - 1];
        if (typeof signal === 'number') latestStrategySignals.push(signal);
      }
    });
    
    // Original comprehensive confidence calculation
    const strategyConsensus = latestStrategySignals.length > 0 
      ? latestStrategySignals.reduce((a, b) => a + b, 0) / latestStrategySignals.length 
      : 0;
    
    // Signal strength based on comprehensive multi-indicator agreement
    const signalAlignment = Math.abs(currentRSISignal + currentMACDSignal);
    const strategyAgreement = Math.abs(strategyConsensus);
    const momentumStrength = Math.abs(currentMACD - currentSignalLine);
    
    // Timeframe-adjusted confidence calculation with comprehensive system
    const timeframeMultiplier = timeframe === '1m' ? 1.2 : 
                               timeframe === '5m' ? 1.1 : 
                               timeframe === '15m' ? 1.0 : 0.9;
    
    // Base confidence with comprehensive strategy weighting (60% strategy, 40% traditional)
    const comprehensiveAlignment = (strategyAgreement * 0.6) + (signalAlignment * 0.4);
    confidence = Math.min(95, 50 + comprehensiveAlignment * 15 * timeframeMultiplier + momentumStrength * 2);
    
    // Adjust confidence based on signal strength and strategy consensus
    const signalStrength = Math.abs(finalSignal);
    const consensusStrength = latestStrategySignals.length > 0 
      ? Math.abs(latestStrategySignals.filter(s => s === finalSignal).length / latestStrategySignals.length)
      : 0;
    
    // INCREASED confidence requirements for signal quality
    if (signalStrength >= 0.8 && consensusStrength >= 0.65) {
      confidence = Math.min(95, confidence + 25); // Very strong signals
    } else if (signalStrength >= 0.6 && consensusStrength >= 0.5) {
      confidence = Math.min(95, confidence + 15); // Strong signals
    } else if (signalStrength >= 0.4 && consensusStrength >= 0.4) {
      confidence = Math.min(95, confidence + 10); // Moderate signals
    } else if (signalStrength >= 0.2 && consensusStrength >= 0.3) {
      confidence = Math.min(95, confidence + 5);  // Weak signals
    } else {
      confidence = Math.max(35, confidence - 15); // Very weak signals without consensus
    }
    
    // ENHANCED VALIDATION FACTORS
    // Market condition adjustment
    if (marketCondition.condition === 'trending') {
      confidence = Math.min(95, confidence * 1.1); // Boost confidence in trending markets
    } else if (marketCondition.condition === 'ranging') {
      confidence = Math.max(30, confidence * 0.9); // Reduce confidence in ranging markets
    } else if (marketCondition.condition === 'high_volatility') {
      confidence = Math.max(25, confidence * 0.8); // Significantly reduce in high volatility
    }
    
    // Volume confirmation bonus/penalty
    if (volumeConfirmation.confirmed) {
      confidence = Math.min(95, confidence + Math.min(15, volumeConfirmation.strength * 0.3));
    } else {
      confidence = Math.max(30, confidence - 10); // Penalize signals without volume
    }
    
    // Alignment check
    if (!alignment.aligned) {
      confidence = Math.max(25, confidence * 0.85);
    } else {
      confidence = Math.min(95, confidence * alignment.confidence);
    }
    
    // Signal clustering adjustment
    if (clustering.isClustered) {
      confidence = Math.max(30, confidence * clustering.adjustment);
    }
    
    // === NEW ENHANCEMENT CONFIDENCE ADJUSTMENTS ===
    
    // ENHANCEMENT 1: Momentum alignment confidence boost/penalty
    if (momentumAnalysis.momentumAligned) {
      // Boost confidence for momentum-aligned signals
      const momentumBonus = Math.min(15, momentumAnalysis.momentumStrength * 0.15);
      confidence = Math.min(95, confidence + momentumBonus);
    } else {
      // Penalty for momentum misalignment
      confidence = Math.max(25, confidence - 12);
    }
    
    // ENHANCEMENT 2: Trend confirmation confidence boost/penalty
    if (trendConfirmation.trendConfirmed) {
      // Boost confidence for trend-aligned signals
      const trendBonus = Math.min(15, trendConfirmation.trendStrength * 0.12);
      confidence = Math.min(95, confidence + trendBonus);
    } else {
      // Penalty for trend misalignment
      confidence = Math.max(25, confidence - 15);
    }
    
    // ENHANCEMENT 3: Multi-timeframe validation confidence boost/penalty (MOST IMPORTANT)
    if (multiFrameValidation.multiFrameConfirmed) {
      // Significant boost for multi-timeframe confirmation
      const multiFrameBonus = Math.min(20, multiFrameValidation.validationStrength * 0.2);
      confidence = Math.min(95, confidence + multiFrameBonus);
      
      // Extra boost for 3+ timeframe confirmation
      if (multiFrameValidation.confirmingTimeframes >= 3) {
        confidence = Math.min(95, confidence + 10);
      }
    } else {
      // Significant penalty for multi-timeframe conflict
      const penalty = 15 + (multiFrameValidation.conflictingTimeframes * 5);
      confidence = Math.max(25, confidence - penalty);
    }
    
    // Boost confidence for extreme RSI conditions (timeframe-adjusted)
    const rsiThresholds = getTimeframeThresholds(timeframe);
    if (finalSignal > 0) { // BUY
      if (currentRSI <= rsiThresholds.oversold || 
          (currentMACD > currentSignalLine && currentHistogram > 0)) {
        confidence = Math.min(95, confidence + 10);
      }
    } else if (finalSignal < 0) { // SELL
      if (currentRSI >= rsiThresholds.overbought || 
          (currentMACD < currentSignalLine && currentHistogram < 0)) {
        confidence = Math.min(95, confidence + 10);
      }
    }
    
    // Reduce confidence for weak momentum
    if (Math.abs(momentumStrength) < 0.001) {
      confidence = Math.max(35, confidence - 15);
    }
  }
  
  // Ensure confidence is within bounds
  confidence = Math.max(25, Math.min(95, confidence));
  
  // Helper function for timeframe thresholds
  function getTimeframeThresholds(tf: string) {
    switch (tf) {
      case '1m': return { oversold: 25, overbought: 75 };
      case '5m': return { oversold: 28, overbought: 72 };
      case '15m': return { oversold: 30, overbought: 70 };
      case '30m': return { oversold: 30, overbought: 70 };
      case '1h': return { oversold: 32, overbought: 68 };
      case '4h': return { oversold: 35, overbought: 65 };
      case '1d': return { oversold: 35, overbought: 65 };
      case '3d': return { oversold: 37, overbought: 63 };
      case '1w': return { oversold: 40, overbought: 60 };
      default: return { oversold: 30, overbought: 70 };
    }
  }
  
  return {
    rsi: rsiValues,
    macd: macdData,
    rsiSignals: rsiSignals,
    macdSignals: macdSignals,
    combinedSignals: combinedSignals,
    currentSignal: {
      signal: finalSignal as -1 | 0 | 1,
      signalText: signalText,
      confidence: confidence
    },
    currentPrice: currentPrice,
    priceChange: priceChange,
    priceChangePercent: priceChangePercent
  };
}

// Helper function for confidence calculation
function totalWeight(rsiSignals: number[], macdSignals: number[], index: number): number {
  const rsiWeight = rsiSignals[index] || 0;
  const macdWeight = macdSignals[index] || 0;
  return rsiWeight + macdWeight;
}

// Get signal color based on signal value
export function getSignalColor(signal: number): string {
  if (signal === 1) return 'text-green-400'; // BUY
  if (signal === -1) return 'text-red-400'; // SELL
  return 'text-yellow-400'; // HOLD
}

// Get signal background color
export function getSignalBgColor(signal: number): string {
  if (signal === 1) return 'bg-green-400/20'; // BUY
  if (signal === -1) return 'bg-red-400/20'; // SELL
  return 'bg-yellow-400/20'; // HOLD
}

// Enhanced signal text with strength indication
export function getSignalText(signal: number): 'BUY' | 'SELL' | 'HOLD' | 'BUY*' | 'SELL*' {
  if (signal >= 0.5) return 'BUY';
  if (signal <= -0.5) return 'SELL';
  if (signal > 0.1) return 'BUY*'; // Weak buy signal
  if (signal < -0.1) return 'SELL*'; // Weak sell signal
  return 'HOLD';
}

// Interpret RSI value
export function interpretRSI(rsi: number): { text: string; color: string } {
  if (rsi <= 30) return { text: 'Oversold (Potential Buy)', color: 'text-green-400' };
  if (rsi >= 70) return { text: 'Overbought (Potential Sell)', color: 'text-red-400' };
  if (rsi >= 50) return { text: 'Bullish Territory', color: 'text-blue-400' };
  return { text: 'Bearish Territory', color: 'text-purple-400' };
}

// Interpret MACD
export function interpretMACD(macd: number, signal: number, histogram: number): { text: string; color: string } {
  if (macd > signal && histogram > 0) {
    return { text: 'Bullish (Potential Buy)', color: 'text-green-400' };
  } else if (macd < signal && histogram < 0) {
    return { text: 'Bearish (Potential Sell)', color: 'text-red-400' };
  } else {
    return { text: 'Neutral', color: 'text-yellow-400' };
  }
}

// Format price display
export function formatPrice(price: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: price < 1 ? 6 : 2,
    maximumFractionDigits: price < 1 ? 6 : 2,
  }).format(price);
}

// Format percentage display
export function formatPercent(percent: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'percent',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(percent / 100);
}
