// Extended Trading Calculations - Phase 1 Enhancements
import type { CombinedResults, OHLCVData } from './tradingCalculations';

// Risk-Reward Ratio Types
export type RiskRewardRatio = 2 | 2.5 | 3;
export type PositionSize = 'conservative' | 'moderate' | 'aggressive';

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
}

// Signal History Interface
export interface SignalHistoryEntry {
  id: string;
  timestamp: number;
  symbol: string;
  timeframe: string;
  signal: -1 | 0 | 1;
  signalText: 'SELL' | 'HOLD' | 'BUY';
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

// Calculate Trading Levels based on ATR and Risk-Reward Ratios with fallbacks
export function calculateTradingLevels(
  currentPrice: number,
  high: number,
  low: number,
  closes: number[],
  signal: -1 | 0 | 1 = 0, // Added signal direction: -1=SELL, 1=BUY, 0=HOLD
  riskRewardRatio: RiskRewardRatio = 2,
  positionSize: PositionSize = 'moderate'
): TradingLevels {
  // Validate inputs
  if (!currentPrice || !high || !low || !closes || closes.length === 0) {
    console.warn('Invalid input for trading levels calculation, using defaults');
    // Return default trading levels (BUY direction)
    const defaultStop = currentPrice * 0.95; // 5% stop loss
    const defaultTarget = currentPrice * 1.05; // 5% target
    return {
      entryPrice: currentPrice,
      stopLoss: defaultStop,
      target: defaultTarget,
      riskRewardRatio: 2,
      positionSize: 'moderate',
      atr: currentPrice * 0.02, // Assume 2% volatility
      riskAmount: currentPrice - defaultStop,
      rewardAmount: defaultTarget - currentPrice
    };
  }

  // Calculate ATR
  const atrValues = calculateATR([high], [low], closes, 14);
  const currentATR = atrValues[atrValues.length - 1];

  // Validate ATR value and provide fallback if too small
  let effectiveATR = currentATR;
  if (!effectiveATR || effectiveATR <= 0 || effectiveATR < currentPrice * 0.001) {
    console.warn('ATR too small or zero, using percentage-based fallback');
    // Use 2% of current price as fallback volatility estimate
    effectiveATR = currentPrice * 0.02;
  }

  // Adjust ATR multiplier based on position size
  const atrMultiplier = {
    conservative: 1.5,
    moderate: 1.75,
    aggressive: 2.0
  }[positionSize];

  // Calculate stop loss and target based on signal direction
  const stopLossDistance = effectiveATR * atrMultiplier;
  let stopLoss: number;
  let target: number;
  let riskAmount: number;
  let rewardAmount: number;

  if (signal === 1) {
    // BUY signal: Target above entry, Stop-loss below entry
    stopLoss = currentPrice - stopLossDistance;
    const targetDistance = stopLossDistance * riskRewardRatio;
    target = currentPrice + targetDistance;
    riskAmount = stopLossDistance;
    rewardAmount = targetDistance;
  } else if (signal === -1) {
    // SELL signal: Target below entry, Stop-loss above entry
    stopLoss = currentPrice + stopLossDistance;
    const targetDistance = stopLossDistance * riskRewardRatio;
    target = currentPrice - targetDistance;
    riskAmount = stopLossDistance;
    rewardAmount = targetDistance;
  } else {
    // HOLD signal: Default to BUY calculation but mark as neutral
    stopLoss = currentPrice - stopLossDistance;
    const targetDistance = stopLossDistance * riskRewardRatio;
    target = currentPrice + targetDistance;
    riskAmount = stopLossDistance;
    rewardAmount = targetDistance;
  }

  return {
    entryPrice: currentPrice,
    stopLoss: stopLoss,
    target: target,
    riskRewardRatio: riskRewardRatio,
    positionSize: positionSize,
    atr: effectiveATR,
    riskAmount: riskAmount,
    rewardAmount: rewardAmount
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
    const existingHistory = getSignalHistory();
    const updatedHistory = [entry, ...existingHistory].slice(0, 100); // Keep last 100 signals
    localStorage.setItem(SIGNAL_HISTORY_KEY, JSON.stringify(updatedHistory));
  } catch (error) {
    console.warn('Failed to save signal to history:', error);
  }
}

export function getSignalHistory(): SignalHistoryEntry[] {
  try {
    const history = localStorage.getItem(SIGNAL_HISTORY_KEY);
    return history ? JSON.parse(history) : [];
  } catch (error) {
    console.warn('Failed to load signal history:', error);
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
