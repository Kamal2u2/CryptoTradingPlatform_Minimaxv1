import React, { useState, useEffect, useMemo, useCallback, Suspense } from 'react';
import {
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
import { 
  PerformanceMonitor,
  debounce,
  throttle
} from './utils/simplePerformance';
import { fetchRealCryptoData, checkBinanceConnection } from './utils/binanceApi';
import {
  generateSignalId,
  saveSignalToHistory,
  shouldShowNotification,
  getNotificationSettings,
  startSignalMonitoring,
  stopSignalMonitoring,
  updateCurrentPrice,
  calculateTimeframeOptimizedLevels,
  type SignalHistoryEntry,
  type NotificationSettings
} from './utils/tradingEnhancements';
// Lazy load heavy components for better performance
const ProfessionalSignalDashboard = React.lazy(() => import('./components/ProfessionalSignalDashboard'));
const TradingChart = React.lazy(() => import('./components/TradingChart'));
const SignalHistory = React.lazy(() => import('./components/SignalHistory'));
const IndicatorValues = React.lazy(() => import('./components/IndicatorValues'));
const EnhancedTradingControls = React.lazy(() => import('./components/EnhancedTradingControls'));
const SignalDisplay = React.lazy(() => import('./components/SignalDisplay'));
const IndicatorDashboard = React.lazy(() => import('./components/IndicatorDashboard'));
const StrategyDashboard = React.lazy(() => import('./components/StrategyDashboard'));

import {
  requestNotificationPermission,
  showBrowserNotification,
  playSignalAlert,
  formatSignalNotification,
  hotkeyManager
} from './utils/notificationSystem';

// New Phase 1 Components
import EnhancedSignalDisplay from './components/EnhancedSignalDisplay';
import SignalHistoryComponent from './components/SignalHistoryComponent';
import NotificationSettingsComponent from './components/NotificationSettingsComponent';
import QuickTradePanel from './components/QuickTradePanel';
import SignalFrequencyMonitor from './components/SignalFrequencyMonitor';
import LoadingFallback from './components/LoadingFallback';

// Performance optimization: Pre-define symbol list with metadata
const SUPPORTED_SYMBOLS = [
  // Major Cryptocurrencies (Top 50 by Market Cap)
  { value: 'BTC/USDT', label: 'Bitcoin (BTC)', basePrice: 50000, category: 'Major' },
  { value: 'ETH/USDT', label: 'Ethereum (ETH)', basePrice: 3000, category: 'Major' },
  { value: 'BNB/USDT', label: 'Binance Coin (BNB)', basePrice: 300, category: 'Major' },
  { value: 'XRP/USDT', label: 'Ripple (XRP)', basePrice: 0.6, category: 'Major' },
  { value: 'ADA/USDT', label: 'Cardano (ADA)', basePrice: 0.5, category: 'Major' },
  { value: 'DOGE/USDT', label: 'Dogecoin (DOGE)', basePrice: 0.08, category: 'Major' },
  { value: 'SOL/USDT', label: 'Solana (SOL)', basePrice: 100, category: 'Major' },
  { value: 'TRX/USDT', label: 'TRON (TRX)', basePrice: 0.1, category: 'Major' },
  { value: 'MATIC/USDT', label: 'Polygon (MATIC)', basePrice: 0.8, category: 'Major' },
  { value: 'DOT/USDT', label: 'Polkadot (DOT)', basePrice: 7, category: 'Major' },
  
  // Layer 1 & 2 Solutions
  { value: 'AVAX/USDT', label: 'Avalanche (AVAX)', basePrice: 25, category: 'Layer 1' },
  { value: 'NEAR/USDT', label: 'Near Protocol (NEAR)', basePrice: 4, category: 'Layer 1' },
  { value: 'ATOM/USDT', label: 'Cosmos (ATOM)', basePrice: 12, category: 'Layer 1' },
  { value: 'FTM/USDT', label: 'Fantom (FTM)', basePrice: 0.4, category: 'Layer 1' },
  { value: 'ALGO/USDT', label: 'Algorand (ALGO)', basePrice: 0.2, category: 'Layer 1' },
  { value: 'ICP/USDT', label: 'Internet Computer (ICP)', basePrice: 15, category: 'Layer 1' },
  { value: 'HBAR/USDT', label: 'Hedera (HBAR)', basePrice: 0.1, category: 'Layer 1' },
  { value: 'VET/USDT', label: 'VeChain (VET)', basePrice: 0.03, category: 'Layer 1' },
  { value: 'KLAY/USDT', label: 'Klaytn (KLAY)', basePrice: 0.2, category: 'Layer 1' },
  { value: 'FLOW/USDT', label: 'Flow (FLOW)', basePrice: 0.8, category: 'Layer 1' },
  
  // DeFi Protocols
  { value: 'UNI/USDT', label: 'Uniswap (UNI)', basePrice: 8, category: 'DeFi' },
  { value: 'AAVE/USDT', label: 'Aave (AAVE)', basePrice: 100, category: 'DeFi' },
  { value: 'COMP/USDT', label: 'Compound (COMP)', basePrice: 50, category: 'DeFi' },
  { value: 'MKR/USDT', label: 'Maker (MKR)', basePrice: 1500, category: 'DeFi' },
  { value: 'CRV/USDT', label: 'Curve (CRV)', basePrice: 0.6, category: 'DeFi' },
  { value: 'SUSHI/USDT', label: 'SushiSwap (SUSHI)', basePrice: 1.2, category: 'DeFi' },
  { value: '1INCH/USDT', label: '1inch (1INCH)', basePrice: 0.4, category: 'DeFi' },
  { value: 'YFI/USDT', label: 'yearn.finance (YFI)', basePrice: 8000, category: 'DeFi' },
  { value: 'SNX/USDT', label: 'Synthetix (SNX)', basePrice: 4, category: 'DeFi' },
  { value: 'BAL/USDT', label: 'Balancer (BAL)', basePrice: 4, category: 'DeFi' },
  
  // Gaming & Metaverse
  { value: 'AXS/USDT', label: 'Axie Infinity (AXS)', basePrice: 8, category: 'Gaming' },
  { value: 'SAND/USDT', label: 'The Sandbox (SAND)', basePrice: 0.4, category: 'Gaming' },
  { value: 'MANA/USDT', label: 'Decentraland (MANA)', basePrice: 0.4, category: 'Gaming' },
  { value: 'GALA/USDT', label: 'Gala (GALA)', basePrice: 0.02, category: 'Gaming' },
  { value: 'ENJ/USDT', label: 'Enjin Coin (ENJ)', basePrice: 0.3, category: 'Gaming' },
  { value: 'CHZ/USDT', label: 'Chiliz (CHZ)', basePrice: 0.1, category: 'Gaming' },
  { value: 'ALICE/USDT', label: 'My Neighbor Alice (ALICE)', basePrice: 2, category: 'Gaming' },
  
  // Exchange & Infrastructure
  { value: 'OKB/USDT', label: 'OKB (OKB)', basePrice: 50, category: 'Exchange' },
  { value: 'HT/USDT', label: 'Huobi Token (HT)', basePrice: 4, category: 'Exchange' },
  { value: 'KCS/USDT', label: 'KuCoin Token (KCS)', basePrice: 8, category: 'Exchange' },
  { value: 'CRO/USDT', label: 'Cronos (CRO)', basePrice: 0.1, category: 'Exchange' },
  { value: 'LEO/USDT', label: 'UNUS SED LEO (LEO)', basePrice: 4, category: 'Exchange' },
  
  // Privacy & Security
  { value: 'XMR/USDT', label: 'Monero (XMR)', basePrice: 150, category: 'Privacy' },
  { value: 'ZEC/USDT', label: 'Zcash (ZEC)', basePrice: 30, category: 'Privacy' },
  { value: 'DASH/USDT', label: 'Dash (DASH)', basePrice: 30, category: 'Privacy' },
  { value: 'QTUM/USDT', label: 'Qtum (QTUM)', basePrice: 3, category: 'Privacy' },
  
  // AI & Machine Learning
  { value: 'FET/USDT', label: 'Fetch.ai (FET)', basePrice: 0.8, category: 'AI' },
  { value: 'AGIX/USDT', label: 'SingularityNET (AGIX)', basePrice: 0.3, category: 'AI' },
  { value: 'OCEAN/USDT', label: 'Ocean Protocol (OCEAN)', basePrice: 0.4, category: 'AI' },
  { value: 'RENDER/USDT', label: 'Render Token (RENDER)', basePrice: 4, category: 'AI' },
  
  // Storage & Data
  { value: 'FIL/USDT', label: 'Filecoin (FIL)', basePrice: 5, category: 'Storage' },
  { value: 'AR/USDT', label: 'Arweave (AR)', basePrice: 8, category: 'Storage' },
  { value: 'STORJ/USDT', label: 'Storj (STORJ)', basePrice: 0.3, category: 'Storage' },
  { value: 'GRT/USDT', label: 'The Graph (GRT)', basePrice: 0.1, category: 'Storage' },
  
  // NFTs & Digital Assets
  { value: 'APE/USDT', label: 'ApeCoin (APE)', basePrice: 1.5, category: 'NFT' },
  { value: 'ENS/USDT', label: 'Ethereum Name Service (ENS)', basePrice: 8, category: 'NFT' },
  { value: 'LRC/USDT', label: 'Loopring (LRC)', basePrice: 0.3, category: 'NFT' },
  { value: 'IMX/USDT', label: 'Immutable X (IMX)', basePrice: 0.8, category: 'NFT' },
  
  // Traditional Finance Integration
  { value: 'USDC/USDT', label: 'USD Coin (USDC)', basePrice: 1, category: 'Stable' },
  { value: 'USDT/USDT', label: 'Tether (USDT)', basePrice: 1, category: 'Stable' },
  { value: 'DAI/USDT', label: 'Dai (DAI)', basePrice: 1, category: 'Stable' },
  
  // Emerging Projects
  { value: 'APT/USDT', label: 'Aptos (APT)', basePrice: 8, category: 'Emerging' },
  { value: 'OP/USDT', label: 'Optimism (OP)', basePrice: 2, category: 'Emerging' },
  { value: 'ARB/USDT', label: 'Arbitrum (ARB)', basePrice: 1.2, category: 'Emerging' },
  { value: 'GMX/USDT', label: 'GMX (GMX)', basePrice: 25, category: 'Emerging' },
  { value: 'LDO/USDT', label: 'Lido DAO (LDO)', basePrice: 2, category: 'Emerging' },
  { value: 'JTO/USDT', label: 'Jito (JTO)', basePrice: 3, category: 'Emerging' },
  { value: 'WLD/USDT', label: 'Worldcoin (WLD)', basePrice: 2, category: 'Emerging' },
  { value: 'PEPE/USDT', label: 'Pepe (PEPE)', basePrice: 0.000001, category: 'Meme' },
  { value: 'SHIB/USDT', label: 'Shiba Inu (SHIB)', basePrice: 0.000008, category: 'Meme' },
  { value: 'FLOKI/USDT', label: 'Floki (FLOKI)', basePrice: 0.0001, category: 'Meme' }
];

const SUPPORTED_TIMEFRAMES = [
  { value: '1m', label: '1 Minute' },
  { value: '5m', label: '5 Minutes' },
  { value: '15m', label: '15 Minutes' },
  { value: '30m', label: '30 Minutes' },
  { value: '1h', label: '1 Hour' },
  { value: '4h', label: '4 Hours' },
  { value: '1d', label: '1 Day' },
  { value: '3d', label: '3 Days' },
  { value: '1w', label: '1 Week' },
];

function App() {
  const [selectedSymbol, setSelectedSymbol] = useState('BTC/USDT');
  const [selectedTimeframe, setSelectedTimeframe] = useState('1h');
  const [tradingData, setTradingData] = useState<OHLCVData | null>(null);
  const [tradingResults, setTradingResults] = useState<CombinedResults | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [useRealData, setUseRealData] = useState(true); // Always real data
  const [dataSource, setDataSource] = useState<'kraken' | 'error'>('kraken');
  const [lastError, setLastError] = useState<string | null>(null);
  
  // Phase 1 Enhancement State
  const [notificationSettings, setNotificationSettings] = useState(getNotificationSettings());
  
  // Initialize notification system early
  useEffect(() => {
    const initializeNotifications = async () => {
      try {
        console.log('🔔 Initializing notification system...');
        
        // Request browser notification permission immediately
        const permission = await requestNotificationPermission();
        console.log('🔔 Browser notification permission result:', permission);
        
        if (permission === 'granted') {
          console.log('✅ Browser notifications granted, enabling audio system...');
          // Initialize audio context
          await import('./utils/notificationSystem').then(({ testAudioAlerts }) => {
            console.log('🔊 Audio system ready for signals');
          });
        } else if (permission === 'denied') {
          console.log('❌ Browser notifications denied by user');
        } else {
          console.log('⏳ Browser notifications not granted yet, user may need to allow manually');
        }
        
        // Show current settings
        console.log('📋 Current notification settings:', notificationSettings);
      } catch (error) {
        console.warn('❌ Failed to initialize notifications:', error);
      }
    };
    
    initializeNotifications();
  }, []);

  // Add user interaction handler to enable audio context
  const handleUserInteraction = async () => {
    console.log('👆 User interaction detected, enabling audio...');
    
    // Initialize audio context
    try {
      const { playSignalAlert, requestNotificationPermission } = await import('./utils/notificationSystem');
      
      // Request notification permission on user interaction
      const permission = await requestNotificationPermission();
      console.log('🔔 Notification permission after user interaction:', permission);
      
      // Test audio to initialize context
      await playSignalAlert('buy', false); // Silent test to initialize
      
      console.log('✅ Audio system initialized after user interaction');
    } catch (error) {
      console.warn('❌ Failed to initialize audio after user interaction:', error);
    }
    
    // This will be called when user clicks anywhere
    document.removeEventListener('click', handleUserInteraction);
  };

  useEffect(() => {
    document.addEventListener('click', handleUserInteraction);
    return () => {
      document.removeEventListener('click', handleUserInteraction);
    };
  }, []);
  const [showNotificationSettings, setShowNotificationSettings] = useState(false);
  const [lastSignalId, setLastSignalId] = useState<string | null>(null);

  // Optimized data fetching with simple performance monitoring
  const generateTradingData = useCallback(async () => {
    PerformanceMonitor.start('app-data-fetch');
    setIsLoading(true);
    setLastError(null);
    
    try {
      console.log(`🚀 OPTIMIZED: Fetching data for ${selectedSymbol} ${selectedTimeframe}`);
      
      // Use original API with performance monitoring
      const data = await fetchRealCryptoData(selectedSymbol, selectedTimeframe, 200);
      setDataSource('kraken');
      
      console.log(`✅ OPTIMIZED: ${data.closings.length} candles fetched`);
      setTradingData(data);
      
      // Use optimized calculations with throttling
      let results;
      try {
        PerformanceMonitor.start('app-calculations');
        results = calculateCombinedStrategy(data.closings, selectedTimeframe);
        PerformanceMonitor.end('app-calculations');
      } catch (error) {
        console.error('❌ ERROR in calculations:', error);
        throw error;
      }
      
      // Optimized logging
      console.log(`🎯 OPTIMIZED SIGNAL: ${results.currentSignal.signalText} (${results.currentSignal.confidence}%)`);
      
      setTradingResults(results);
      
      // Update current price for signal monitoring
      const currentPrice = data.closings[data.closings.length - 1];
      updateCurrentPrice(selectedSymbol, selectedTimeframe, currentPrice);
      
      // Check for new signals and trigger notifications
      handleSignalNotifications(results, data);
      
    } catch (error) {
      console.error('❌ OPTIMIZED: Error fetching data:', error);
      setDataSource('error');
      setLastError(error instanceof Error ? error.message : 'Unknown error');
    } finally {
      setIsLoading(false);
      PerformanceMonitor.end('app-data-fetch');
    }
  }, [selectedSymbol, selectedTimeframe]);

  // Optimized data loading with performance monitoring
  useEffect(() => {
    const loadData = async () => {
      PerformanceMonitor.start('app-initial-load');
      setIsLoading(true);
      setLastError(null);
      
      try {
        console.log(`🚀 OPTIMIZED: Initial load for ${selectedSymbol} ${selectedTimeframe}`);
        
        const data = await fetchRealCryptoData(selectedSymbol, selectedTimeframe, 200);
        setDataSource('kraken');
        console.log(`✅ OPTIMIZED: Initial load complete - ${data.closings.length} candles`);
        
        setTradingData(data);
        
        const results = calculateCombinedStrategy(data.closings, selectedTimeframe);
        console.log(`📊 OPTIMIZED: Initial signal ${results.currentSignal.signalText} (${results.currentSignal.confidence}%)`);
        
        setTradingResults(results);
        PerformanceMonitor.end('app-initial-load');
        
        const currentPrice = data.closings[data.closings.length - 1];
        updateCurrentPrice(selectedSymbol, selectedTimeframe, currentPrice);
        
        setIsLoading(false);
        handleSignalNotifications(results, data);
        
      } catch (error) {
        console.error('❌ Error:', error);
        setDataSource('error');
        setLastError(error instanceof Error ? error.message : 'Unknown error');
        setIsLoading(false);
      }
    };
    
    loadData();
  }, [selectedSymbol, selectedTimeframe]);

  // Debug: Track state changes
  useEffect(() => {
    console.log('🔄 === STATE CHANGE TRACKING ===');
    console.log('🔄 tradingData changed to:', tradingData);
    console.log('🔄 tradingResults changed to:', tradingResults);
    console.log('🔄 === END STATE CHANGE ===');
  }, [tradingData, tradingResults]);

  // Start automatic signal monitoring
  useEffect(() => {
    // Make notification function available globally for monitoring system
    (window as any).showBrowserNotification = showBrowserNotification;
    
    startSignalMonitoring();
    
    // Cleanup monitoring on unmount
    return () => {
      stopSignalMonitoring();
      delete (window as any).showBrowserNotification;
    };
  }, []);

  // Dynamic refresh rate based on timeframe for day trading optimization
  useEffect(() => {
    // Day trading optimization: faster refresh for short timeframes
    const getRefreshInterval = (timeframe: string) => {
      switch (timeframe) {
        case '1m': return 10000;  // 10 seconds for scalping
        case '5m': return 15000;  // 15 seconds for short-term
        case '15m': return 30000; // 30 seconds for moderate
        default: return 30000;    // 30 seconds for longer timeframes
      }
    };

    const refreshInterval = getRefreshInterval(selectedTimeframe);
    console.log(`⚡ Day Trading Mode: ${selectedTimeframe} refreshes every ${refreshInterval/1000}s`);
    
    const interval = setInterval(() => {
      generateTradingData();
    }, refreshInterval);

    return () => clearInterval(interval);
  }, [selectedTimeframe]); // FIXED: Remove generateTradingData from dependencies

  // Handle signal generation requests from chart
  useEffect(() => {
    const handleGenerateSignals = (event: CustomEvent) => {
      const { symbol, timeframe } = event.detail;
      console.log('🔄 [CHART REQUEST] Generating signals for:', symbol, timeframe);
      
      // Update the selected symbol and timeframe
      setSelectedSymbol(symbol);
      setSelectedTimeframe(timeframe);
      
      // Generate data for the requested symbol/timeframe
      setTimeout(() => {
        generateTradingData();
      }, 100);
    };

    window.addEventListener('generateSignalsForSymbol', handleGenerateSignals as EventListener);
    
    return () => {
      window.removeEventListener('generateSignalsForSymbol', handleGenerateSignals as EventListener);
    };
  }, [generateTradingData]);

  // Register hotkeys
  useEffect(() => {
    hotkeyManager.registerHotkey(' ', () => {
      generateTradingData();
    });

    return () => {
      hotkeyManager.cleanup();
    };
  }, [generateTradingData]);

  // Enhanced signal notification handler with timeframe optimization
  const handleSignalNotifications = (results: CombinedResults, data: OHLCVData) => {
    // Process signals with adaptive thresholds based on timeframe
    const signalStrength = Math.abs(results.currentSignal.signal);
    
    // Calibrated professional signal thresholds for realistic trading
    // FIXED: Reduced thresholds to allow signal processing while maintaining quality
    const getThreshold = (tf: string) => {
      switch (tf) {
        case '1m': return 0.4;  // Scalping - allows more signals for high frequency trading
        case '5m': return 0.5;  // Short-term - balanced approach
        case '15m': return 0.5; // Good balance for day trading
        case '30m': return 0.6; // Moderate confidence requirement
        case '1h': return 0.6;  // FIXED: Was 0.9, now 60% confidence (realistic)
        case '4h': return 0.7;  // FIXED: Was 1.0, now 70% confidence
        case '1d': return 0.8;  // FIXED: Was 1.1, now 80% confidence
        case '3d': return 0.8;  // FIXED: Was 1.2, now realistic threshold
        case '1w': return 0.9;  // FIXED: Was 1.4, now achievable threshold
        default: return 0.5;    // FIXED: Was 0.9, now reasonable default
      }
    };
    
    const threshold = getThreshold(data.timeframe);
    const shouldProcessSignal = signalStrength >= threshold;
    
    console.log(`📈 Signal Processing Check (CALIBRATED):`);
    console.log(`  Signal Strength: ${signalStrength} (threshold: ${threshold})`);
    console.log(`  Should Process: ${shouldProcessSignal}`);
    console.log(`  Timeframe: ${data.timeframe} (threshold fixed from 0.9 → ${threshold})`);
    
    if (!shouldProcessSignal) {
      console.log(`  ❌ Signal too weak for ${data.timeframe}, skipping...`);
      return;
    }

    console.log(`  ✅ Processing signal: ${results.currentSignal.signalText} (${signalStrength})`);

    // Use enhanced confidence calculation from results (already timeframe-optimized)
    const confidence = results.currentSignal.confidence;

    // Generate signal ID based on signal content, not just timestamp
    const signalContent = `${data.symbol}_${data.timeframe}_${results.currentSignal.signal}_${Math.round(confidence)}_${Math.round(results.currentPrice)}`;
    const signalId = btoa(signalContent).slice(0, 16); // Create consistent ID for same signals

    // Only process if this is a genuinely new signal (different content)
    if (lastSignalId === signalId) {
      console.log(`  🔄 Same signal ID, skipping...`);
      return;
    }
    
    console.log(`  🆕 New signal detected! ID: ${signalId}`);
    setLastSignalId(signalId);

    // Calculate timeframe-optimized trading levels
    console.log(`🎯 Signal Generation Debug:`, {
      rawSignal: results.currentSignal.signal,
      signalText: results.currentSignal.signalText,
      confidence: confidence,
      currentPrice: results.currentPrice,
      timeframe: data.timeframe
    });
    
    const optimizedLevels = calculateTimeframeOptimizedLevels(
      results.currentPrice,
      data.highs,
      data.lows,
      data.closings,
      data.timeframe,
      results.currentSignal.signal,
      confidence,
      2.5 // Default R:R ratio
    );
    
    console.log(`📊 Calculated Levels:`, {
      entryPrice: optimizedLevels.entryPrice,
      target: optimizedLevels.target,
      stopLoss: optimizedLevels.stopLoss,
      riskRewardRatio: optimizedLevels.riskRewardRatio,
      targetPercent: optimizedLevels.targetPercent,
      stopLossPercent: optimizedLevels.stopLossPercent
    });

    // Create signal entry for tracking
    const signalEntry: SignalHistoryEntry = {
      id: signalId,
      timestamp: Date.now(),
      symbol: data.symbol,
      timeframe: data.timeframe,
      signal: results.currentSignal.signal >= 0.5 ? 1 : results.currentSignal.signal <= -0.5 ? -1 : results.currentSignal.signal > 0.1 ? 0.5 : results.currentSignal.signal < -0.1 ? -0.5 : 0,
      signalText: getSignalText(results.currentSignal.signal),
      confidence: confidence,
      entryPrice: optimizedLevels.entryPrice,
      target: optimizedLevels.target,
      stopLoss: optimizedLevels.stopLoss,
      riskRewardRatio: Math.min(3, Math.max(1.5, optimizedLevels.riskRewardRatio)) as 2 | 2.5 | 3,
      strategy: 'Combined' as const
    };

    // Save to history (but don't mark as taken yet)
    saveSignalToHistory(signalEntry);
    console.log(`  💾 Signal saved to history: ${signalEntry.signalText} at $${signalEntry.entryPrice}`);

    // Check if notifications should be shown (with adjusted thresholds for short timeframes)
    const adjustedSettings = {
      ...notificationSettings,
      confidenceThreshold: data.timeframe === '1m' ? Math.max(35, notificationSettings.confidenceThreshold - 10) :
                          data.timeframe === '5m' ? Math.max(40, notificationSettings.confidenceThreshold - 5) :
                          notificationSettings.confidenceThreshold
    };

    if (shouldShowNotification(signalEntry, adjustedSettings)) {
      console.log('🔔 SIGNAL NOTIFICATION TRIGGERED:', {
        signal: signalEntry.signalText,
        confidence,
        symbol: data.symbol,
        settings: notificationSettings
      });
      
      const notification = formatSignalNotification(
        data.symbol,
        signalEntry.signalText,
        confidence,
        results.currentPrice
      );

      // Show browser notification
      if (notificationSettings.browserNotifications) {
        console.log('📱 Showing browser notification...');
        showBrowserNotification(notification.title, notification.message);
      } else {
        console.log('❌ Browser notifications disabled in settings');
      }

      // Play audio alert
      if (notificationSettings.soundEnabled) {
        console.log('🔊 Playing audio alert...');
        playSignalAlert(
          signalEntry.signal === 1 ? 'buy' : 'sell',
          true // Always enable audio for signals
        );
      } else {
        console.log('❌ Audio alerts disabled in settings');
      }
    } else {
      console.log('❌ Signal notification not shown (confidence threshold or other filter)');
    }
  };

  const handleNotificationSettingsChange = (newSettings: any) => {
    setNotificationSettings(newSettings);
  };

  const currentSymbol = SUPPORTED_SYMBOLS.find(s => s.value === selectedSymbol);
  const currentTimeframe = SUPPORTED_TIMEFRAMES.find(t => t.value === selectedTimeframe);

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Enhanced Header */}
      <header className="bg-gray-800 border-b border-gray-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Crypto Trading Platform - Live Kraken Data Only</h1>
            <p className="text-gray-400 text-sm">53 Technical Indicators | 24 Trading Strategies | Real-Time Market Data (Kraken API)</p>
          </div>
          <div className="flex items-center space-x-4">
            {/* Data Source Indicator - Kraken Only */}
            <div className="text-right">
              <div className="text-sm text-gray-400 mb-1">Data Source</div>
              <div className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full mr-2 ${dataSource === 'kraken' ? 'bg-green-400' : 'bg-red-400'}`}></div>
                <span className={`font-medium text-xs ${dataSource === 'kraken' ? 'text-green-400' : 'text-red-400'}`}>
                  {dataSource === 'kraken' ? 'Kraken Live' : 'Error'}
                </span>
              </div>
              {lastError && (
                <div className="text-xs text-red-400 mt-1">
                  {lastError}
                </div>
              )}
            </div>
            
            {/* Real-time status indicator */}
            <div className="text-right">
              <div className="text-sm text-gray-400">Real-Time Status</div>
              <div className="flex items-center">
                <div className={`w-2 h-2 rounded-full mr-2 ${dataSource === 'kraken' ? 'bg-green-400 animate-pulse' : 'bg-red-400'}`}></div>
                <span className={`font-medium ${dataSource === 'kraken' ? 'text-green-400' : 'text-red-400'}`}>
                  {dataSource === 'kraken' ? 'Live Data' : 'Disconnected'}
                </span>
              </div>
            </div>
            
            <div className="text-right">
              <div className="text-sm text-gray-400">Last Update</div>
              <div className="text-white font-mono text-sm">
                {new Date().toLocaleTimeString()}
              </div>
            </div>
            
            {/* Enhanced Settings Button */}
            <button
              onClick={() => setShowNotificationSettings(true)}
              className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded transition-colors"
            >
              <span className="text-sm">Settings</span>
            </button>
          </div>
        </div>
      </header>

      {/* Enhanced Trading Controls with Search */}
      <EnhancedTradingControls
        selectedSymbol={selectedSymbol}
        onSymbolChange={setSelectedSymbol}
        selectedTimeframe={selectedTimeframe}
        onTimeframeChange={setSelectedTimeframe}
        symbols={SUPPORTED_SYMBOLS}
        timeframes={SUPPORTED_TIMEFRAMES}
        onRefresh={generateTradingData}
      />

      {/* Real-time Data Alert */}
      {dataSource !== 'kraken' && (
        <div className="bg-red-900 border-l-4 border-red-500 p-4 mx-6 mt-6 rounded">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-red-800">
                Real-Time Data Connection Error
              </h3>
              <div className="mt-2 text-sm text-red-700">
                <p>Unable to connect to Kraken API. All trading signals are based on real market data only. Please check your internet connection and try refreshing the data.</p>
              </div>
              <div className="mt-4">
                <button
                  onClick={generateTradingData}
                  className="bg-red-800 hover:bg-red-900 text-white text-xs font-medium py-1 px-2 rounded"
                >
                  Retry Connection
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-col lg:flex-row gap-6 p-6">
        {/* Main Trading Area */}
        <div className="flex-1 space-y-6">
          {/* Enhanced Current Signal Display - Always Render */}
          <div className="bg-gray-800 rounded-lg border border-gray-700 p-4">
            <h3 className="text-lg font-semibold mb-4 text-white">
              🎆 Current Trading Signal
            </h3>
            {tradingResults && dataSource === 'kraken' ? (
              <EnhancedSignalDisplay
                symbol={selectedSymbol}
                timeframe={selectedTimeframe}
                results={tradingResults}
                tradingData={tradingData}
                onNotificationSettingsChange={handleNotificationSettingsChange}
              />
            ) : (
              <div className="h-48 flex items-center justify-center bg-gray-900 rounded">
                <div className="text-center">
                  <div className="text-gray-400 text-lg mb-2">
                    {isLoading ? '⏳ Loading Signal Data...' : '🎆 Signal Analysis Loading...'}
                  </div>
                  <div className="text-gray-500 text-sm">
                    Current trading signal will be displayed when data loads
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Professional Signal Monitoring System */}
          <div className="bg-gray-900 rounded-lg border border-gray-700">
            <div className="px-6 py-4 bg-gray-800 border-b border-gray-700">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-white">
                  🚀 Professional Signal Monitoring System - Live Data
                </h3>
                <div className="text-xs text-gray-400">
                  Real-time WebSocket monitoring with Kraken live data
                </div>
              </div>
            </div>
            <div className="p-6">
              <Suspense fallback={<LoadingFallback message="Loading Professional Dashboard..." />}>
                <ProfessionalSignalDashboard onSignalUpdate={() => {}} />
              </Suspense>
            </div>
          </div>

          {/* Trading Chart - Always Render */}
          <div className="bg-gray-800 rounded-lg border border-gray-700 p-4">
            <h3 className="text-lg font-semibold mb-4 text-white">
              📈 Trading Chart ({selectedSymbol} - {currentTimeframe?.label})
            </h3>
            {tradingData && tradingResults && dataSource === 'kraken' ? (
              <Suspense fallback={<LoadingFallback message="Loading Trading Chart..." />}>
                <TradingChart
                  data={tradingData}
                  results={tradingResults}
                  isLoading={isLoading}
                  symbol={selectedSymbol}
                  timeframe={selectedTimeframe}
                />
              </Suspense>
            ) : (
              <div className="h-96 flex items-center justify-center bg-gray-900 rounded">
                <div className="text-center">
                  <div className="text-gray-400 text-lg mb-2">
                    {isLoading ? '⏳ Loading Chart Data...' : '📊 Chart Data Loading...'}
                  </div>
                  <div className="text-gray-500 text-sm">
                    {isLoading ? 'Fetching real-time data from Kraken' : 'Chart will display when data loads'}
                  </div>
                  {lastError && (
                    <div className="text-red-400 text-xs mt-2">
                      Error: {lastError}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Comprehensive Indicator Dashboard - Always Render */}
          <div className="bg-gray-800 rounded-lg border border-gray-700 p-4">
            <h3 className="text-lg font-semibold mb-4 text-white">
              📊 Comprehensive Indicator Dashboard (53 Indicators)
            </h3>
            {tradingData && dataSource === 'kraken' ? (
              <IndicatorDashboard data={tradingData} />
            ) : (
              <div className="h-64 flex items-center justify-center bg-gray-900 rounded">
                <div className="text-center">
                  <div className="text-gray-400 text-lg mb-2">
                    {isLoading ? '⏳ Loading Indicators...' : '📊 Indicators Loading...'}
                  </div>
                  <div className="text-gray-500 text-sm">
                    53 Technical Indicators will be calculated from live data
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Enhanced Signal History - Always Render */}
          <div className="bg-gray-800 rounded-lg border border-gray-700 p-4">
            <h3 className="text-lg font-semibold mb-4 text-white">
              📋 Signal History & Performance Analytics
            </h3>
            {tradingData && tradingResults && dataSource === 'kraken' ? (
              <Suspense fallback={<LoadingFallback message="Loading Signal History..." />}>
                <SignalHistoryComponent
                  symbol={selectedSymbol}
                  timeframe={selectedTimeframe}
                  onSignalUpdate={() => {/* Refresh signal history if needed */}}
                />
              </Suspense>
            ) : (
              <div className="h-48 flex items-center justify-center bg-gray-900 rounded">
                <div className="text-center">
                  <div className="text-gray-400 text-lg mb-2">
                    {isLoading ? '⏳ Loading Signal History...' : '📋 Signal History Loading...'}
                  </div>
                  <div className="text-gray-500 text-sm">
                    Historical signals and performance metrics will appear here
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Signal Frequency Monitor - Always Render */}
          <div className="bg-gray-800 rounded-lg border border-gray-700 p-4">
            <h3 className="text-lg font-semibold mb-4 text-white">
              📈 Signal Frequency Monitor
            </h3>
            <SignalFrequencyMonitor 
              selectedSymbol={selectedSymbol}
              selectedTimeframe={selectedTimeframe}
            />
          </div>

          {/* Comprehensive Strategy Dashboard - Always Render */}
          <div className="bg-gray-800 rounded-lg border border-gray-700 p-4">
            <h3 className="text-lg font-semibold mb-4 text-white">
              🎯 Comprehensive Strategy Dashboard (24 Strategies)
            </h3>
            {tradingData && dataSource === 'kraken' ? (
              <StrategyDashboard data={tradingData} />
            ) : (
              <div className="h-48 flex items-center justify-center bg-gray-900 rounded">
                <div className="text-center">
                  <div className="text-gray-400 text-lg mb-2">
                    {isLoading ? '⏳ Loading Strategy Data...' : '🎯 Strategy Dashboard Loading...'}
                  </div>
                  <div className="text-gray-500 text-sm">
                    24 Trading Strategies will be analyzed from live data
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Enhanced Sidebar */}
        <div className="lg:w-80 space-y-6">
          {/* Quick Trade Panel - Always Render */}
          <div className="bg-gray-800 rounded-lg border border-gray-700 p-4">
            <h3 className="text-lg font-semibold mb-4 text-white">
              ⚡ Quick Trade Panel
            </h3>
            {tradingResults && dataSource === 'kraken' ? (
              <QuickTradePanel
                symbol={selectedSymbol}
                timeframe={selectedTimeframe}
                results={tradingResults}
                tradingData={tradingData}
                onNotificationSettingsOpen={() => setShowNotificationSettings(true)}
              />
            ) : (
              <div className="h-32 flex items-center justify-center bg-gray-900 rounded">
                <div className="text-center">
                  <div className="text-gray-400 text-sm mb-2">
                    {isLoading ? '⏳ Loading Trade Panel...' : '⚡ Trade Panel Loading...'}
                  </div>
                  <div className="text-gray-500 text-xs">
                    Quick trade controls will appear here
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Indicator Values - Always Render */}
          <div className="bg-gray-800 rounded-lg border border-gray-700 p-4">
            <h3 className="text-lg font-semibold mb-4 text-white">
              📈 Live Indicator Values
            </h3>
            {tradingResults && dataSource === 'kraken' ? (
              <IndicatorValues
                results={tradingResults}
              />
            ) : (
              <div className="h-32 flex items-center justify-center bg-gray-900 rounded">
                <div className="text-center">
                  <div className="text-gray-400 text-sm mb-2">
                    {isLoading ? '⏳ Loading Indicators...' : '📈 Live Values Loading...'}
                  </div>
                  <div className="text-gray-500 text-xs">
                    Real-time indicator values will be displayed
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Market Info */}
          {tradingData && dataSource === 'kraken' && (
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <h3 className="text-lg font-semibold mb-4">Market Information (Live Data)</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-400">Data Source:</span>
                  <span className="font-medium text-green-400">
                    Kraken API (Live)
                  </span>
                </div>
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

          {/* Enhanced Strategy Info */}
          <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
            <h3 className="text-lg font-semibold mb-4">Live Trading Features (Kraken Data)</h3>
            <div className="space-y-3">
              <div>
                <h4 className="font-medium text-green-400">Real Market Data</h4>
                <p className="text-sm text-gray-400">
                  All trading signals are based on real-time data from Kraken exchange. 
                  NO simulation or mock data - only live market information.
                </p>
              </div>
              <div>
                <h4 className="font-medium text-blue-400">Professional Signal Tracking</h4>
                <p className="text-sm text-gray-400">
                  Complete signal history with win rate calculation, 
                  performance analytics, and outcome tracking based on real market data.
                </p>
              </div>
              <div>
                <h4 className="font-medium text-purple-400">Smart Notifications</h4>
                <p className="text-sm text-gray-400">
                  Audio alerts and browser notifications with confidence-based filtering 
                  and customizable alert settings for live trading signals.
                </p>
              </div>
              <div>
                <h4 className="font-medium text-yellow-400">Hotkey Support</h4>
                <p className="text-sm text-gray-400">
                  Quick trade actions with keyboard shortcuts: T (Take), I (Ignore), 
                  Spacebar (Refresh live data).
                </p>
              </div>
            </div>
          </div>

          {/* Legacy Signal Display - Always Render */}
          <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
            <h3 className="text-lg font-semibold mb-4">Classic Signal Display</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-400">Current Signal:</span>
                <span className={`font-semibold ${
                  tradingResults?.currentSignal?.signal === 1 ? 'text-green-400' :
                  tradingResults?.currentSignal?.signal === -1 ? 'text-red-400' : 
                  'text-yellow-400'
                }`}>
                  {tradingResults ? tradingResults.currentSignal.signalText : 'Loading...'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Confidence:</span>
                <span className="text-white font-mono">
                  {tradingResults && tradingResults.currentSignal ? `${(tradingResults.currentSignal.confidence || 0).toFixed(1)}%` : 'Loading...'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Notification Settings Modal */}
      {showNotificationSettings && (
        <NotificationSettingsComponent
          onClose={() => setShowNotificationSettings(false)}
          onSettingsChange={handleNotificationSettingsChange}
        />
      )}
    </div>
  );
}

export default App;