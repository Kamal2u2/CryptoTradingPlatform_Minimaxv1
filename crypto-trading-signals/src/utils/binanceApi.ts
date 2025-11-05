/**
 * Real-Time Cryptocurrency Data from Binance API
 * Fetches actual OHLCV data for production-ready trading analysis
 */

import type { OHLCVData } from './tradingCalculations';

// Binance API endpoint for klines (candlestick data)
const BINANCE_API = 'https://api.binance.com/api/v3/klines';

// Map our timeframes to Binance intervals
const TIMEFRAME_MAP: Record<string, string> = {
  '1m': '1m',
  '5m': '5m',
  '15m': '15m',
  '30m': '30m',
  '1h': '1h',
  '4h': '4h',
  '1d': '1d',
  '3d': '3d',
  '1w': '1w',
};

// Map our symbols to Binance symbols (remove slash)
function toBinanceSymbol(symbol: string): string {
  return symbol.replace('/', '');
}

/**
 * Fetch real OHLCV data from Binance API
 * @param symbol Trading pair (e.g., 'BTC/USDT')
 * @param timeframe Timeframe (e.g., '1h', '1d')
 * @param limit Number of candles to fetch (default 200, max 1000)
 * @returns OHLCVData with real market data
 */
export async function fetchRealCryptoData(
  symbol: string,
  timeframe: string,
  limit = 200
): Promise<OHLCVData> {
  try {
    const binanceSymbol = toBinanceSymbol(symbol);
    const binanceInterval = TIMEFRAME_MAP[timeframe] || '1h';
    
    const url = `${BINANCE_API}?symbol=${binanceSymbol}&interval=${binanceInterval}&limit=${limit}`;
    
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`Binance API error: ${response.status} ${response.statusText}`);
    }
    
    const data = await response.json();
    
    // Binance kline format: [timestamp, open, high, low, close, volume, ...]
    const timestamps: Date[] = [];
    const openings: number[] = [];
    const highs: number[] = [];
    const lows: number[] = [];
    const closings: number[] = [];
    const volumes: number[] = [];
    
    for (const kline of data) {
      timestamps.push(new Date(kline[0]));
      openings.push(parseFloat(kline[1]));
      highs.push(parseFloat(kline[2]));
      lows.push(parseFloat(kline[3]));
      closings.push(parseFloat(kline[4]));
      volumes.push(parseFloat(kline[5]));
    }
    
    return {
      timestamps,
      openings,
      highs,
      lows,
      closings,
      volumes,
      symbol,
      timeframe,
    };
  } catch (error) {
    console.error('Error fetching Binance data:', error);
    throw new Error(`Failed to fetch real market data: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

/**
 * Fetch current price for a symbol
 * @param symbol Trading pair (e.g., 'BTC/USDT')
 * @returns Current price
 */
export async function fetchCurrentPrice(symbol: string): Promise<number> {
  try {
    const binanceSymbol = toBinanceSymbol(symbol);
    const url = `https://api.binance.com/api/v3/ticker/price?symbol=${binanceSymbol}`;
    
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`Binance API error: ${response.status}`);
    }
    
    const data = await response.json();
    return parseFloat(data.price);
  } catch (error) {
    console.error('Error fetching current price:', error);
    throw error;
  }
}

/**
 * Check if Binance API is accessible
 * @returns true if API is accessible
 */
export async function checkBinanceConnection(): Promise<boolean> {
  try {
    const response = await fetch('https://api.binance.com/api/v3/ping');
    return response.ok;
  } catch {
    return false;
  }
}
