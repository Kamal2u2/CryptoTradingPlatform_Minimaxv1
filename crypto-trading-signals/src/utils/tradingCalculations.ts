// Crypto Trading Calculations - Core algorithms from proven MCP system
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
  signalText: 'SELL' | 'HOLD' | 'BUY';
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

// Generate realistic mock OHLCV data for testing
export function generateMockData(
  symbol: string, 
  timeframe: string, 
  limit = 100, 
  basePrice = 50000
): OHLCVData {
  const data: Array<[number, number, number, number, number, number]> = [];
  const now = Date.now();
  
  // Calculate interval in milliseconds
  const intervalMs = {
    '1m': 60000,
    '5m': 300000,
    '15m': 900000,
    '30m': 1800000,
    '1h': 3600000,
    '4h': 14400000,
    '1d': 86400000,
    '3d': 259200000,
    '1w': 604800000
  }[timeframe] || 3600000;
  
  let currentPrice = basePrice;
  
  for (let i = limit - 1; i >= 0; i--) {
    const timestamp = now - (i * intervalMs);
    
    // Generate realistic price movements (random walk with trend)
    const volatility = 0.02; // 2% volatility
    const trend = Math.sin(i / 20) * 0.001; // Subtle trend
    const randomChange = (Math.random() - 0.5) * volatility + trend;
    
    const open = currentPrice;
    const change = open * randomChange;
    const close = open + change;
    
    // Generate high/low based on open/close
    const high = Math.max(open, close) * (1 + Math.random() * 0.01);
    const low = Math.min(open, close) * (1 - Math.random() * 0.01);
    
    // Generate volume
    const volume = Math.random() * 1000 + 500;
    
    data.push([timestamp, open, high, low, close, volume]);
    currentPrice = close;
  }
  
  return {
    timestamps: data.map(kline => new Date(kline[0])),
    openings: data.map(kline => kline[1]),
    highs: data.map(kline => kline[2]),
    lows: data.map(kline => kline[3]),
    closings: data.map(kline => kline[4]),
    volumes: data.map(kline => kline[5]),
    symbol: symbol,
    timeframe: timeframe
  };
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

// Simple Moving Average calculation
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

// Enhanced RSI Strategy with multiple signals
export function calculateRSIStrategy(
  rsiValues: number[], 
  oversold = 30, 
  overbought = 70, 
  period = 3
): number[] {
  const signals = [];
  
  for (let i = 0; i < rsiValues.length; i++) {
    const rsi = rsiValues[i];
    
    // Check for consecutive signals to reduce noise
    let signal = 0; // HOLD
    
    if (rsi <= oversold) {
      // Look for reversal pattern
      if (i >= period) {
        const recentRSI = rsiValues.slice(i - period, i);
        const isReversing = recentRSI.every(val => val <= oversold) && rsi > recentRSI[recentRSI.length - 1];
        signal = isReversing ? 1 : 0;
      } else {
        signal = 1; // BUY signal for oversold
      }
    } else if (rsi >= overbought) {
      // Look for reversal pattern
      if (i >= period) {
        const recentRSI = rsiValues.slice(i - period, i);
        const isReversing = recentRSI.every(val => val >= overbought) && rsi < recentRSI[recentRSI.length - 1];
        signal = isReversing ? -1 : 0;
      } else {
        signal = -1; // SELL signal for overbought
      }
    }
    
    signals.push(signal);
  }
  
  return signals;
}

// MACD Strategy
export function calculateMACDStrategy(
  macdData: { macd: number[]; signal: number[]; histogram: number[] }, 
  fastPeriod = 12, 
  slowPeriod = 26, 
  signalPeriod = 9
): number[] {
  const { macd, signal, histogram } = macdData;
  const signals = [];
  
  for (let i = 1; i < macd.length; i++) {
    let signal_val = 0; // HOLD
    
    // MACD line crossing above signal line
    if (macd[i] > signal[i] && macd[i - 1] <= signal[i - 1]) {
      signal_val = 1; // BUY
    }
    // MACD line crossing below signal line
    else if (macd[i] < signal[i] && macd[i - 1] >= signal[i - 1]) {
      signal_val = -1; // SELL
    }
    // Additional filter: histogram momentum
    else if (histogram[i] > 0 && histogram[i - 1] < 0) {
      signal_val = 1; // BUY on histogram crossover
    }
    else if (histogram[i] < 0 && histogram[i - 1] > 0) {
      signal_val = -1; // SELL on histogram crossover
    }
    
    signals.push(signal_val);
  }
  
  // Add HOLD for first data point
  signals.unshift(0);
  
  return signals;
}

// Combined Strategy (RSI + MACD)
export function calculateCombinedStrategy(
  prices: number[], 
  rsiPeriod = 14, 
  macdFast = 12, 
  macdSlow = 26, 
  macdSignal = 9
): CombinedResults {
  const rsiValues = calculateRSI(prices, rsiPeriod);
  const macdData = calculateMACD(prices, macdFast, macdSlow, macdSignal);
  const rsiSignals = calculateRSIStrategy(rsiValues);
  const macdSignals = calculateMACDStrategy(macdData, macdFast, macdSlow, macdSignal);
  
  const combinedSignals = [];
  
  for (let i = 0; i < prices.length; i++) {
    const rsiSignal = rsiSignals[i] || 0;
    const macdSignal = macdSignals[i] || 0;
    
    // Combine signals (weighted average approach)
    const totalSignal = rsiSignal + macdSignal;
    
    let finalSignal = 0; // HOLD
    if (totalSignal >= 1.5) {
      finalSignal = 1; // Strong BUY
    } else if (totalSignal <= -1.5) {
      finalSignal = -1; // Strong SELL
    } else if (rsiSignal !== 0 || macdSignal !== 0) {
      finalSignal = totalSignal > 0 ? 1 : -1; // Weak signal
    }
    
    combinedSignals.push(finalSignal);
  }
  
  // Calculate current signal and price data
  const currentPrice = prices[prices.length - 1];
  const previousPrice = prices[prices.length - 2];
  const priceChange = currentPrice - previousPrice;
  const priceChangePercent = ((priceChange / previousPrice) * 100);
  
  const latestCombinedSignal = combinedSignals[combinedSignals.length - 1];
  const signalText: 'SELL' | 'HOLD' | 'BUY' = 
    latestCombinedSignal === 1 ? 'BUY' : 
    latestCombinedSignal === -1 ? 'SELL' : 'HOLD';
  
  // Calculate confidence based on current signal strength and indicator agreement
  const currentRSI = rsiValues[rsiValues.length - 1];
  const currentMACD = macdData.macd[macdData.macd.length - 1];
  const currentSignalLine = macdData.signal[macdData.signal.length - 1];
  const currentHistogram = macdData.histogram[macdData.histogram.length - 1];
  const currentRSISignal = rsiSignals[rsiSignals.length - 1] || 0;
  const currentMACDSignal = macdSignals[macdSignals.length - 1] || 0;
  
  let confidence = 50; // Base confidence
  
  if (latestCombinedSignal !== 0) {
    // Signal strength based on indicator agreement
    const signalAlignment = Math.abs(currentRSISignal + currentMACDSignal);
    const momentumStrength = Math.abs(currentMACD - currentSignalLine);
    
    // Base confidence calculation
    confidence = Math.min(95, 50 + signalAlignment * 15 + momentumStrength * 2);
    
    // Boost confidence for strong signals
    if (latestCombinedSignal === 1) { // BUY
      if (currentRSI <= 30 || (currentMACD > currentSignalLine && currentHistogram > 0)) {
        confidence = Math.min(95, confidence + 10);
      }
    } else if (latestCombinedSignal === -1) { // SELL
      if (currentRSI >= 70 || (currentMACD < currentSignalLine && currentHistogram < 0)) {
        confidence = Math.min(95, confidence + 10);
      }
    }
    
    // Reduce confidence for weak signals
    if (Math.abs(momentumStrength) < 0.001) {
      confidence = Math.max(35, confidence - 15);
    }
  }
  
  // Ensure confidence is within bounds
  confidence = Math.max(25, Math.min(95, confidence));
  
  return {
    rsi: rsiValues,
    macd: macdData,
    rsiSignals: rsiSignals,
    macdSignals: macdSignals,
    combinedSignals: combinedSignals,
    currentSignal: {
      signal: latestCombinedSignal as -1 | 0 | 1,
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

// Get signal text
export function getSignalText(signal: number): 'BUY' | 'SELL' | 'HOLD' {
  if (signal === 1) return 'BUY';
  if (signal === -1) return 'SELL';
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
