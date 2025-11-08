/**
 * Real-Time Cryptocurrency Data from Kraken API
 * Fetches actual OHLCV data for production-ready trading analysis
 * NO SIMULATION - All data is real market data from Kraken
 */

import type { OHLCVData } from './tradingCalculations';
import { apiCache, rateLimiter, smartPolling } from './apiCache';

// Kraken REST API endpoints
const KRAKEN_API_BASE = 'https://api.kraken.com/0/public';

// Map our symbols to Kraken symbols (using USD pairs)
const SYMBOL_MAP: Record<string, string> = {
  'BTC/USDT': 'XBTUSD',
  'ETH/USDT': 'XETHUSD',
  'XRP/USDT': 'XXRPZUSD',
  'ADA/USDT': 'ADAUSD',
  'DOGE/USDT': 'XDGUSD',
  'SOL/USDT': 'SOLUSD',
  'TRX/USDT': 'TRXUSD',
  'DOT/USDT': 'DOTUSD',
  'AVAX/USDT': 'AVAXUSD',
  'NEAR/USDT': 'NEARUSD',
  'ATOM/USDT': 'ATOMUSD',
  'FTM/USDT': 'FTMUSD',
  'ALGO/USDT': 'ALGOUSD',
  'ICP/USDT': 'ICPUSD',
  'HBAR/USDT': 'HBARUSD',
  'VET/USDT': 'VETUSD',
  'KLAY/USDT': 'KLAYUSD',
  'FLOW/USDT': 'FLOWUSD',
  'UNI/USDT': 'UNIUSD',
  'AAVE/USDT': 'AAVEUSD',
  'COMP/USDT': 'COMPUSD',
  'MKR/USDT': 'MKRUSD',
  'CRV/USDT': 'CRVUSD',
  'SUSHI/USDT': 'SUSHIUSD',
  '1INCH/USDT': '1INCHUSD',
  'YFI/USDT': 'YFIUSD',
  'SNX/USDT': 'SNXUSD',
  'BAL/USDT': 'BALUSD',
  'AXS/USDT': 'AXSUSD',
  'SAND/USDT': 'SANDUSD',
  'MANA/USDT': 'MANAUSD',
  'GALA/USDT': 'GALAUSD',
  'ENJ/USDT': 'ENJUSD',
  'CHZ/USDT': 'CHZUSD',
  'ALICE/USDT': 'ALICEUSD',
  'OKB/USDT': 'OKBUSD',
  'HT/USDT': 'HTUSD',
  'KCS/USDT': 'KCSUSD',
  'CRO/USDT': 'CROUSD',
  'LEO/USDT': 'LEOUSD',
  'XMR/USDT': 'XMRUSD',
  'ZEC/USDT': 'ZECUSD',
  'DASH/USDT': 'DASHUSD',
  'QTUM/USDT': 'QTUMUSD',
  'FET/USDT': 'FETUSD',
  'AGIX/USDT': 'AGIXUSD',
  'OCEAN/USDT': 'OCEANUSD',
  'RENDER/USDT': 'RENDERUSD',
  'FIL/USDT': 'FILUSD',
  'AR/USDT': 'ARUSD',
  'STORJ/USDT': 'STORJUSD',
  'GRT/USDT': 'GRTUSD',
  'APE/USDT': 'APEUSD',
  'ENS/USDT': 'ENSUSD',
  'LRC/USDT': 'LRCUSD',
  'IMX/USDT': 'IMXUSD',
  'USDC/USDT': 'USDCUSD',
  'USDT/USDT': 'USDUSD',
  'DAI/USDT': 'DAIUSD',
  'APT/USDT': 'APTUSD',
  'OP/USDT': 'OPUSD',
  'ARB/USDT': 'ARBUSD',
  'GMX/USDT': 'GMXUSD',
  'LDO/USDT': 'LDOUSD',
  'JTO/USDT': 'JTOUSD',
  'WLD/USDT': 'WLDUSD',
  'PEPE/USDT': 'PEPEUSD',
  'SHIB/USDT': 'SHIBUSD',
  'FLOKI/USDT': 'FLOKIUSD'
};

// Kraken ticker uses different symbols for some pairs
const TICKER_SYMBOL_MAP: Record<string, string> = {
  'BTC/USDT': 'XXBTZUSD',
  'ETH/USDT': 'XETHZUSD',
  'XRP/USDT': 'XXRPZUSD',
  'ADA/USDT': 'ADAUSD',
  'DOGE/USDT': 'XDGZUSD',
  'SOL/USDT': 'SOLUSD',
  'TRX/USDT': 'TRXUSD',
  'DOT/USDT': 'DOTUSD',
  'AVAX/USDT': 'AVAXUSD',
  'NEAR/USDT': 'NEARUSD',
  'ATOM/USDT': 'ATOMUSD',
  'FTM/USDT': 'FTMUSD',
  'ALGO/USDT': 'ALGOUSD',
  'ICP/USDT': 'ICPUSD',
  'HBAR/USDT': 'HBARUSD',
  'VET/USDT': 'VETUSD',
  'KLAY/USDT': 'KLAYUSD',
  'FLOW/USDT': 'FLOWUSD',
  'UNI/USDT': 'UNIUSD',
  'AAVE/USDT': 'AAVEUSD',
  'COMP/USDT': 'COMPUSD',
  'MKR/USDT': 'MKRUSD',
  'CRV/USDT': 'CRVUSD',
  'SUSHI/USDT': 'SUSHIUSD',
  '1INCH/USDT': '1INCHUSD',
  'YFI/USDT': 'YFIUSD',
  'SNX/USDT': 'SNXUSD',
  'BAL/USDT': 'BALUSD',
  'AXS/USDT': 'AXSUSD',
  'SAND/USDT': 'SANDUSD',
  'MANA/USDT': 'MANAUSD',
  'GALA/USDT': 'GALAUSD',
  'ENJ/USDT': 'ENJUSD',
  'CHZ/USDT': 'CHZUSD',
  'ALICE/USDT': 'ALICEUSD',
  'OKB/USDT': 'OKBUSD',
  'HT/USDT': 'HTUSD',
  'KCS/USDT': 'KCSUSD',
  'CRO/USDT': 'CROUSD',
  'LEO/USDT': 'LEOUSD',
  'XMR/USDT': 'XXMRZUSD',
  'ZEC/USDT': 'XZECZUSD',
  'DASH/USDT': 'XDASHUSD',
  'QTUM/USDT': 'QTUMUSD',
  'FET/USDT': 'FETUSD',
  'AGIX/USDT': 'AGIXUSD',
  'OCEAN/USDT': 'OCEANUSD',
  'RENDER/USDT': 'RENDERUSD',
  'FIL/USDT': 'FILUSD',
  'AR/USDT': 'ARUSD',
  'STORJ/USDT': 'STORJUSD',
  'GRT/USDT': 'GRTUSD',
  'APE/USDT': 'APEUSD',
  'ENS/USDT': 'ENSUSD',
  'LRC/USDT': 'LRCUSD',
  'IMX/USDT': 'IMXUSD',
  'USDC/USDT': 'USDCUSD',
  'USDT/USDT': 'USDUSD',
  'DAI/USDT': 'DAIUSD',
  'APT/USDT': 'APTUSD',
  'OP/USDT': 'OPUSD',
  'ARB/USDT': 'ARBUSD',
  'GMX/USDT': 'GMXUSD',
  'LDO/USDT': 'LDOUSD',
  'JTO/USDT': 'JTOUSD',
  'WLD/USDT': 'WLDUSD',
  'PEPE/USDT': 'PEPEUSD',
  'SHIB/USDT': 'SHIBUSD',
  'FLOKI/USDT': 'FLOKIUSD'
};

// Map our timeframes to Kraken intervals
const TIMEFRAME_MAP: Record<string, string> = {
  '1m': '1',
  '5m': '5', 
  '15m': '15',
  '30m': '30',
  '1h': '60',
  '4h': '240',
  '1d': '1440',
  '3d': '4320',
  '1w': '10080',
};

/**
 * Fetch real OHLCV data from Kraken API
 * @param symbol Trading pair (e.g., 'BTC/USDT')
 * @param timeframe Timeframe (e.g., '1h', '1d')
 * @param limit Number of candles to fetch (default 200, max 720)
 * @returns OHLCVData with real market data from Kraken
 */
export async function fetchRealCryptoData(
  symbol: string,
  timeframe: string,
  limit = 200
): Promise<OHLCVData> {
  // Generate cache key for this request
  const cacheKey = apiCache.generateKey('ohlcv', {
    symbol,
    timeframe,
    limit
  });

  // Use cache with intelligent polling and deduplication
  return await apiCache.fetchWithCache(
    cacheKey,
    async () => {
      return await fetchRealCryptoDataInternal(symbol, timeframe, limit);
    },
    'ohlcv-data'
  );
}

/**
 * Internal function that does the actual API fetching
 * This is separated to allow for proper caching
 */
async function fetchRealCryptoDataInternal(
  symbol: string,
  timeframe: string,
  limit = 200
): Promise<OHLCVData> {
  try {
    // Check rate limit
    if (!rateLimiter.canMakeRequest('kraken-ohlcv')) {
      console.log('⏰ Rate limit reached, waiting...');
      // Wait a bit before retrying
      await new Promise(resolve => setTimeout(resolve, 1000));
    }

    const krakenSymbol = SYMBOL_MAP[symbol];
    if (!krakenSymbol) {
      throw new Error(`Symbol ${symbol} not supported by Kraken API`);
    }

    const krakenInterval = TIMEFRAME_MAP[timeframe];
    if (!krakenInterval) {
      throw new Error(`Timeframe ${timeframe} not supported by Kraken API`);
    }
    
    // Use Kraken OHLC endpoint for historical data
    const krakenUrl = `${KRAKEN_API_BASE}/OHLC?pair=${krakenSymbol}&interval=${krakenInterval}&count=${Math.min(limit, 720)}`;
    
    // Try multiple CORS proxies for reliability
    const corsProxies = [
      `https://api.allorigins.win/get?url=${encodeURIComponent(krakenUrl)}`,
      `https://corsproxy.io/?${encodeURIComponent(krakenUrl)}`,
      `https://cors-anywhere.herokuapp.com/${krakenUrl}`
    ];
    
    let proxyData;
    let data;
    let lastError;
    
    for (let i = 0; i < corsProxies.length; i++) {
      try {
        const url = corsProxies[i];
        console.log(`🌐 Attempting CORS proxy ${i + 1}/${corsProxies.length}: ${url}`);
        
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 10000);
        
        const response = await fetch(url, {
          signal: controller.signal
        });
        clearTimeout(timeoutId);
        
        if (!response.ok) {
          throw new Error(`Proxy ${i + 1} error: ${response.status} ${response.statusText}`);
        }
        
        const rawData = await response.json();
        
        // Handle different proxy response formats
        if (rawData.contents) {
          // allorigins format
          data = JSON.parse(rawData.contents);
        } else if (rawData.data) {
          // Some proxies use this format
          data = rawData.data;
        } else {
          // Direct response
          data = rawData;
        }
        
        console.log(`✅ Successfully fetched data via proxy ${i + 1}`);
        break;
        
      } catch (error) {
        lastError = error;
        console.log(`❌ Proxy ${i + 1} failed:`, error.message);
        if (i === corsProxies.length - 1) {
          throw new Error(`All CORS proxies failed. Last error: ${lastError.message}`);
        }
      }
    }
    
    // Check for Kraken API errors
    if (data.error && data.error.length > 0) {
      throw new Error(`Kraken API error: ${data.error.join(', ')}`);
    }
    
    if (!data.result || Object.keys(data.result).length === 0) {
      throw new Error('No data received from Kraken API');
    }
    
    // Kraken OHLC format: { "pair": [[timestamp, open, high, low, close, vwap, volume, count], ...] }
    const ohlcData = Object.values(data.result)[0] as any[][];
    
    if (!ohlcData || ohlcData.length === 0) {
      throw new Error('No OHLC data received from Kraken');
    }
    
    const timestamps: Date[] = [];
    const openings: number[] = [];
    const highs: number[] = [];
    const lows: number[] = [];
    const closings: number[] = [];
    const volumes: number[] = [];
    
    for (const candle of ohlcData) {
      timestamps.push(new Date(candle[0] * 1000)); // Kraken returns seconds, convert to milliseconds
      openings.push(parseFloat(candle[1]));
      highs.push(parseFloat(candle[2]));
      lows.push(parseFloat(candle[3]));
      closings.push(parseFloat(candle[4]));
      volumes.push(parseFloat(candle[6])); // Volume is at index 6 in Kraken format
    }
    
    console.log(`✅ Successfully fetched ${closings.length} real candles from Kraken for ${symbol}`);
    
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
    console.error('❌ Error fetching Kraken data:', error);
    throw new Error(`Failed to fetch real market data from Kraken: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

/**
 * Start intelligent polling for real-time data
 */
export function startRealTimePolling(
  symbol: string,
  timeframe: string,
  callback: (data: OHLCVData) => void,
  limit: number = 200
): void {
  const pollKey = `realtime-${symbol}-${timeframe}`;
  
  // Get appropriate polling interval based on timeframe
  const getPollInterval = (tf: string): number => {
    switch (tf) {
      case '1m': return 10000;   // 10 seconds
      case '5m': return 15000;   // 15 seconds
      case '15m': return 30000;  // 30 seconds
      case '30m': return 60000;  // 1 minute
      default: return 30000;     // 30 seconds default
    }
  };

  smartPolling.startPolling(
    pollKey,
    getPollInterval(timeframe),
    async () => {
      try {
        const data = await fetchRealCryptoData(symbol, timeframe, limit);
        callback(data);
      } catch (error) {
        console.error(`❌ Real-time polling error for ${pollKey}:`, error);
      }
    }
  );
}

/**
 * Stop real-time polling
 */
export function stopRealTimePolling(symbol: string, timeframe: string): void {
  const pollKey = `realtime-${symbol}-${timeframe}`;
  smartPolling.stopPolling(pollKey);
}

/**
 * Fetch current price for a symbol from Kraken
 * @param symbol Trading pair (e.g., 'BTC/USDT')
 * @returns Current price from Kraken
 */
export async function fetchCurrentPrice(symbol: string): Promise<number> {
  // Generate cache key for this request
  const cacheKey = apiCache.generateKey('price', { symbol });

  // Use cache with 5-second TTL for real-time price data
  return await apiCache.fetchWithCache(
    cacheKey,
    async () => {
      return await fetchCurrentPriceInternal(symbol);
    },
    'price-data'
  );
}

/**
 * Internal function that does the actual price fetching
 */
async function fetchCurrentPriceInternal(symbol: string): Promise<number> {
  try {
    // Get the ticker data using the correct ticker symbol mapping
    const tickerPair = TICKER_SYMBOL_MAP[symbol];
    const krakenUrl = `${KRAKEN_API_BASE}/Ticker?pair=${tickerPair}`;
    // Use CORS proxy to bypass browser restrictions
    const url = `https://api.allorigins.win/get?url=${encodeURIComponent(krakenUrl)}`;
    
    console.log(`💰 Fetching real price from Kraken via CORS proxy: ${url}`);
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`Kraken API error: ${response.status}`);
    }
    
    const proxyData = await response.json();
    // Parse the actual Kraken response from the proxy
    const data = JSON.parse(proxyData.contents);
    
    // Check for Kraken API errors
    if (data.error && data.error.length > 0) {
      throw new Error(`Kraken API error: ${data.error.join(', ')}`);
    }
    
    if (!data.result || Object.keys(data.result).length === 0) {
      throw new Error('No ticker data received from Kraken');
    }
    
    // Get the first ticker result
    const tickerData = Object.values(data.result)[0] as any;
    const price = parseFloat(tickerData.c[0]); // c[0] is the last trade price in Kraken format
    
    if (isNaN(price)) {
      throw new Error('Invalid price data received from Kraken');
    }
    
    console.log(`💰 Real price from Kraken: ${symbol} = ${price}`);
    return price;
  } catch (error) {
    console.error('❌ Error fetching current price from Kraken:', error);
    throw error;
  }
}

/**
 * Check if Kraken API is accessible
 * @returns true if API is accessible
 */
export async function checkBinanceConnection(): Promise<boolean> {
  try {
    // Check Kraken system status endpoint via CORS proxy
    const krakenUrl = `${KRAKEN_API_BASE}/SystemStatus`;
    const url = `https://api.allorigins.win/get?url=${encodeURIComponent(krakenUrl)}`;
    const response = await fetch(url);
    const proxyData = await response.json();
    const data = JSON.parse(proxyData.contents);
    
    // Kraken returns { "error": [], "result": { "status": "online" } }
    return data.result && data.result.status === 'online';
  } catch {
    return false;
  }
}

/**
 * Get supported Kraken trading pairs
 * @returns Array of supported trading pairs
 */
export async function getSupportedPairs(): Promise<string[]> {
  try {
    const krakenUrl = `${KRAKEN_API_BASE}/AssetPairs`;
    const url = `https://api.allorigins.win/get?url=${encodeURIComponent(krakenUrl)}`;
    const response = await fetch(url);
    const proxyData = await response.json();
    const data = JSON.parse(proxyData.contents);
    
    if (data.error && data.error.length > 0) {
      throw new Error(`Kraken API error: ${data.error.join(', ')}`);
    }
    
    const pairs = Object.keys(data.result || {}).map(pair => {
      // Convert Kraken format back to our format
      const reverseMap: Record<string, string> = {};
      Object.entries(SYMBOL_MAP).forEach(([ourSymbol, krakenSymbol]) => {
        reverseMap[krakenSymbol] = ourSymbol;
      });
      return reverseMap[pair] || pair;
    });
    
    return pairs.filter(symbol => symbol in SYMBOL_MAP);
  } catch (error) {
    console.error('Error fetching supported pairs:', error);
    return Object.keys(SYMBOL_MAP);
  }
}