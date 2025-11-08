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

// Multi-timeframe alignment check (simplified for current implementation)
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
  // Lowered thresholds to allow signal generation while maintaining quality
  const getSignalThresholds = (tf: string) => {
    switch (tf) {
      case '1m': return { strong: 0.4, weak: 0.2 };   // Scalping - more sensitive
      case '5m': return { strong: 0.5, weak: 0.25 };  // Short-term - balanced
      case '15m': return { strong: 0.6, weak: 0.3 };  // Day trading - moderate
      case '30m': return { strong: 0.7, weak: 0.35 }; // Swing trading
      case '1h': return { strong: 0.7, weak: 0.35 };  // FIXED: Was 0.9/0.45, now realistic
      case '4h': return { strong: 0.8, weak: 0.4 };   // FIXED: Was 1.0/0.5, now achievable
      case '1d': return { strong: 0.85, weak: 0.45 }; // FIXED: Was 1.1/0.55, now realistic
      case '3d': return { strong: 0.9, weak: 0.5 };   // FIXED: Was 1.2/0.6, now achievable
      case '1w': return { strong: 0.95, weak: 0.55 }; // FIXED: Was 1.4/0.7, now realistic
      default: return { strong: 0.7, weak: 0.35 };    // FIXED: Was 0.9/0.45, now reasonable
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
    
    // FIXED: Realistic strategy agreement requirements for professional trading
    // Lowered requirements to allow signal generation across all timeframes
    
    // Strong signals require moderate strategy agreement (REDUCED from 60% to 35%)
    if (Math.abs(totalSignal) >= strong && (buySignals >= totalSignals * 0.35 || sellSignals >= totalSignals * 0.35)) {
      finalSignal = totalSignal > 0 ? 1 : -1;
    }
    // Moderate signals need basic strategy support (REDUCED from 45% to 25%)
    else if (Math.abs(totalSignal) >= weak && (buySignals >= totalSignals * 0.25 || sellSignals >= totalSignals * 0.25)) {
      finalSignal = totalSignal > 0 ? 0.8 : -0.8;
    }
    // Allow weak signals for all timeframes with minimum 15% agreement (was 30% for short timeframes only)
    else if (Math.abs(totalSignal) >= 0.2) {
      if (buySignals >= totalSignals * 0.15 || sellSignals >= totalSignals * 0.15) {
        finalSignal = totalSignal > 0 ? 0.5 : -0.5;
      }
    }
    // Ultra-weak signals for aggressive trading with just 10% agreement
    else if (Math.abs(totalSignal) >= 0.1) {
      if (buySignals >= totalSignals * 0.1 || sellSignals >= totalSignals * 0.1) {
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
