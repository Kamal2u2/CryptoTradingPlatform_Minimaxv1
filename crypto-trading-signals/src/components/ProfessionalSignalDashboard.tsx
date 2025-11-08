import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { CheckCircle, XCircle, Clock, TrendingUp, TrendingDown, Activity, AlertCircle, Target, Shield } from 'lucide-react';
import { professionalSignalManager, ProfessionalSignalEntry } from '../utils/professionalSignalMonitoring';
import { calculateTimeframeOptimizedLevels, saveSignalToHistory } from '../utils/tradingEnhancements';

interface ProfessionalSignalDashboardProps {
  onSignalUpdate?: () => void;
}

const ProfessionalSignalDashboard: React.FC<ProfessionalSignalDashboardProps> = ({
  onSignalUpdate
}) => {
  const [signals, setSignals] = useState<ProfessionalSignalEntry[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'active' | 'completed'>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [signalsPerPage, setSignalsPerPage] = useState(20);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  useEffect(() => {
    // Load initial data
    updateSignals();
    updateStats();
    
    // Validate and fix any saved signals with incorrect target/stop placements
    validateAndFixSavedSignals();

    // Set up periodic updates (professional monitoring)
    const interval = setInterval(() => {
      updateSignals();
      updateStats();
    }, 2000); // Update every 2 seconds for real-time feel

    return () => clearInterval(interval);
  }, []);

  // Signal validation is now handled in tradingEnhancements.ts during initial calculation
  // This prevents double-calculation and ensures consistent logic
  const validateAndFixSavedSignals = () => {
    // Signals are now calculated correctly in the core system
    // No need for post-processing fixes that could override proper calculations
    console.log('✅ Signal validation handled in core calculation system');
  };

  // Memoized signal update function to prevent unnecessary re-renders
  const updateSignals = useCallback(() => {
    const allSignals = professionalSignalManager.getAllSignals();
    
    let filteredSignals = allSignals;
    if (selectedFilter === 'active') {
      filteredSignals = allSignals.filter(s => s.status === 'active');
    } else if (selectedFilter === 'completed') {
      filteredSignals = allSignals.filter(s => s.status === 'completed');
    }
    
    // Sort signals by timestamp (newest first)
    const sortedSignals = filteredSignals.sort((a, b) => 
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
    
    // Pagination
    const startIndex = (currentPage - 1) * signalsPerPage;
    const paginatedSignals = sortedSignals.slice(startIndex, startIndex + signalsPerPage);
    
    setSignals(paginatedSignals);
  }, [selectedFilter, currentPage, signalsPerPage]);

  // Memoized statistics calculation
  const updateStats = useCallback(() => {
    const allSignals = professionalSignalManager.getAllSignals();
    
    const activeCount = allSignals.filter(s => s.status === 'active').length;
    const completedCount = allSignals.filter(s => s.status === 'completed').length;
    const totalCount = allSignals.length;
    
    // Calculate success rate from completed signals
    const successfulSignals = allSignals.filter(s => 
      s.status === 'completed' && s.outcome === 'won'
    ).length;
    const successRate = completedCount > 0 ? (successfulSignals / completedCount * 100) : 0;
    
    // Calculate average R:R from completed signals
    const completedSignals = allSignals.filter(s => s.status === 'completed');
    const wonSignals = allSignals.filter(s => s.status === 'completed' && s.outcome === 'won').length;
    const lostSignals = allSignals.filter(s => s.status === 'completed' && s.outcome === 'lost').length;
    const avgRR = completedSignals.length > 0 
      ? completedSignals.reduce((sum, s) => sum + (s.riskRewardRatio || 0), 0) / completedSignals.length 
      : 0;
    
    setStats({
      total: totalCount,
      active: activeCount,
      completed: completedCount,
      wonSignals: wonSignals,
      lostSignals: lostSignals,
      successRate: Math.round(successRate * 10) / 10,
      avgRR: Math.round(avgRR * 100) / 100,
      totalReturn: totalCount > 0 ? Math.round((successRate - 50) * totalCount * 100) / 100 : 0, // Simplified return calculation
      bestTrade: completedSignals.length > 0 ? Math.max(...completedSignals.map(s => s.profitLoss || 0)) : 0
    });
  }, []);

  // Memoized pagination calculation
  const paginatedSignals = useMemo(() => {
    const startIndex = (currentPage - 1) * signalsPerPage;
    return signals.slice(startIndex, startIndex + signalsPerPage);
  }, [signals, currentPage, signalsPerPage]);

  const totalPages = useMemo(() => {
    return Math.ceil(signals.length / signalsPerPage);
  }, [signals.length, signalsPerPage]);

  // Memoized event handlers to prevent unnecessary re-renders
  const clearAllSignals = useCallback(() => {
    professionalSignalManager.clearAllSignals();
    updateSignals();
    updateStats();
    setShowClearConfirm(false);
    onSignalUpdate?.();
  }, [updateSignals, updateStats, onSignalUpdate]);

  const handleFilterChange = useCallback((filter: 'all' | 'active' | 'completed') => {
    setSelectedFilter(filter);
    setCurrentPage(1); // Reset to first page when filter changes
    // updateSignals will be called by useEffect when selectedFilter changes
  }, []);

  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
  }, []);

  const handleSignalsPerPageChange = useCallback((perPage: number) => {
    setSignalsPerPage(perPage);
    setCurrentPage(1); // Reset to first page when page size changes
  }, []);

  const markSignalAsCompleted = useCallback((signalId: string, outcome: 'won' | 'lost') => {
    professionalSignalManager.closeSignalManually(signalId, outcome, `Manual ${outcome}`);
    updateSignals();
    updateStats();
    onSignalUpdate?.();
  }, [updateSignals, updateStats, onSignalUpdate]);

  // Export signals to JSON
  const exportSignals = () => {
    const exportData = {
      signals: professionalSignalManager.getAllSignals(),
      exportDate: new Date().toISOString(),
      version: '2.0'
    };
    
    const dataStr = JSON.stringify(exportData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `signals-export-${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };



  const getSignalIcon = (signal: number) => {
    if (signal === 1) return <TrendingUp className="w-4 h-4 text-green-400" />;
    if (signal === -1) return <TrendingDown className="w-4 h-4 text-red-400" />;
    return <Activity className="w-4 h-4 text-yellow-400" />;
  };

  const getOutcomeIcon = (outcome?: string) => {
    switch (outcome) {
      case 'won':
        return <CheckCircle className="w-4 h-4 text-green-400" />;
      case 'lost':
        return <XCircle className="w-4 h-4 text-red-400" />;
      default:
        return <Clock className="w-4 h-4 text-yellow-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'border-blue-400/30 bg-blue-400/5';
      case 'completed':
        return 'border-gray-400/30 bg-gray-400/5';
      default:
        return 'border-gray-600 bg-gray-700/50';
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(price);
  };

  const formatPercent = (value: number) => {
    return `${(value || 0).toFixed(1)}%`;
  };

  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getMonitoringConditionStatus = (conditions: any) => {
    const activeConditions = Object.entries(conditions)
      .filter(([key, value]) => value === true)
      .map(([key]) => key);
    
    return activeConditions;
  };

  // Demo function to create professional signal with timeframe optimization
  const createDemoSignal = () => {
    console.log('🚀 [DEMO SIGNAL] Starting signal creation');
    
    const symbols = ['BTC/USDT', 'ETH/USDT', 'BNB/USDT', 'ADA/USDT', 'DOT/USDT', 'SOL/USDT', 'AVAX/USDT', 'MATIC/USDT'];
    const timeframes = ['1m', '5m', '15m', '1h', '4h', '1d'];
    const signalTypes = [1, -1] as const;
    const strategies = [
      'Professional Multi-Layer',
      'Advanced Trend Following', 
      'Smart Momentum Detection',
      'Multi-Timeframe Analysis',
      'AI-Enhanced Signal',
      'Precision Entry System',
      'Dynamic Risk Management',
      'Institutional Grade'
    ];
    
    const symbol = symbols[Math.floor(Math.random() * symbols.length)];
    const timeframe = timeframes[Math.floor(Math.random() * timeframes.length)];
    const signal = signalTypes[Math.floor(Math.random() * signalTypes.length)];
    const strategy = strategies[Math.floor(Math.random() * strategies.length)];
    const basePrice = 50000 + Math.random() * 80000; // More realistic price range
    
    console.log('🎯 [DEMO SIGNAL] Generated parameters:', { symbol, timeframe, signal: signal === 1 ? 'BUY' : 'SELL', strategy, basePrice: basePrice.toFixed(2) });
    
    // Generate realistic confidence based on signal strength
    const baseConfidence = 65 + Math.random() * 25; // 65-90% base confidence
    const signalStrengthBonus = Math.random() * 10; // Additional 0-10% for strong signals
    const confidence = Math.min(95, baseConfidence + signalStrengthBonus);
    
    // Create realistic market data for ATR calculation
    const volatility = basePrice * (0.01 + Math.random() * 0.03); // 1-4% volatility
    const highs = [basePrice + volatility];
    const lows = [basePrice - volatility];
    const closes = [basePrice];
    
    console.log('📊 [DEMO SIGNAL] Market data:', { basePrice: basePrice.toFixed(2), volatility: volatility.toFixed(2), confidence: confidence.toFixed(1) });
    
    // Calculate timeframe-optimized levels
    const optimizedLevels = calculateTimeframeOptimizedLevels(
      basePrice,
      highs,
      lows,
      closes,
      timeframe,
      signal,
      confidence,
      2.5 // Default R:R ratio for demo signals
    );
    
    console.log('💰 [DEMO SIGNAL] Calculated levels:', { 
      entry: optimizedLevels.entryPrice.toFixed(2), 
      target: optimizedLevels.target.toFixed(2), 
      stopLoss: optimizedLevels.stopLoss.toFixed(2), 
      riskRewardRatio: optimizedLevels.riskRewardRatio.toFixed(2) 
    });
    
    // Step 1: Add to Professional Signal Manager (with duplicate prevention)
    
    // Check if this specific signal is already being created
    const signalCheckData = {
      symbol,
      timeframe,
      signal,
      entryPrice: optimizedLevels.entryPrice
    };
    
    if (professionalSignalManager.isSignalBeingCreated(signalCheckData)) {
      return;
    }
    
    const signalId = professionalSignalManager.addSignal({
      symbol,
      timeframe,
      signal,
      signalText: signal === 1 ? 'BUY' : 'SELL',
      confidence,
      entryPrice: optimizedLevels.entryPrice,
      target: optimizedLevels.target,
      stopLoss: optimizedLevels.stopLoss,
      riskRewardRatio: optimizedLevels.riskRewardRatio,
      strategy
    });

    // Step 2: Also save to Signal History System for Chart.js visualization
    // This ensures signals appear on the chart as markers
    try {
      const signalHistoryEntry = {
        id: signalId,
        timestamp: Date.now(),
        symbol,
        timeframe,
        signal: signal as -1 | -0.5 | 0 | 0.5 | 1,
        signalText: (signal === 1 ? 'BUY' : 'SELL') as 'SELL' | 'HOLD' | 'BUY' | 'BUY*' | 'SELL*',
        confidence,
        entryPrice: optimizedLevels.entryPrice,
        target: optimizedLevels.target,
        stopLoss: optimizedLevels.stopLoss,
        riskRewardRatio: optimizedLevels.riskRewardRatio as 2 | 2.5 | 3,
        strategy: 'Combined' as const
      };
      
      // Save to chart history storage
      saveSignalToHistory(signalHistoryEntry);
      
      // Dispatch custom event to trigger chart update
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('signalAdded', { detail: signalHistoryEntry }));
      }
      
      console.log(`📊 [DEMO SIGNAL] ✅ Signal saved to Chart History: ${symbol} ${timeframe} ${signal === 1 ? 'BUY' : 'SELL'} @ ${formatPrice(optimizedLevels.entryPrice)}`);
    } catch (error) {
      console.error('❌ [DEMO SIGNAL] Failed to save signal to Chart History:', error);
    }
    
    // Update dashboard
    console.log('🔄 [DEMO SIGNAL] Updating dashboard...');
    updateSignals();
    updateStats();
    onSignalUpdate?.();
    
    // Show success notification
    const newSignal = professionalSignalManager.getAllSignals().find(s => s.id === signalId);
    if (newSignal) {
      console.log(`✅ New ${newSignal.signalText} signal created: ${newSignal.symbol} @ ${formatPrice(newSignal.entryPrice)}`);
    }
  };

  // Create multiple demo signals at once
  const createMultipleDemoSignals = (count: number = 5) => {
    for (let i = 0; i < count; i++) {
      setTimeout(() => createDemoSignal(), i * 100); // Stagger creation
    }
  };

  return (
    <div className="bg-gray-900 rounded-lg border border-gray-700 overflow-hidden">
      <div className="px-6 py-4 bg-gray-800 border-b border-gray-700">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold text-white flex items-center">
            <Target className="w-4 h-4 mr-2 text-blue-400" />
            Professional Signal Monitor
            <span className="ml-2 text-xs bg-green-600 text-white px-2 py-0.5 rounded-full">
              Real-Time
            </span>
          </h3>
        </div>
        
        {/* Top Bar: Filters and Actions */}
        <div className="flex items-center justify-between">
          {/* Left Side: Filter Controls */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-400">Filter:</span>
              <select
                value={selectedFilter}
                onChange={(e) => setSelectedFilter(e.target.value as any)}
                className="bg-gray-600 border border-gray-500 text-white px-3 py-1.5 rounded text-sm"
              >
                <option value="all">All Signals</option>
                <option value="active">Active</option>
                <option value="completed">Completed</option>
              </select>
            </div>
            
            {/* Compact Feature Legend */}
            <div className="flex items-center space-x-3 text-xs">
              <div className="flex items-center space-x-1">
                <div className="w-1.5 h-1.5 bg-green-400 rounded-full"></div>
                <span className="text-gray-500">Buy</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-1.5 h-1.5 bg-red-400 rounded-full"></div>
                <span className="text-gray-500">Sell</span>
              </div>
              <div className="flex items-center space-x-1">
                <CheckCircle className="w-2.5 h-2.5 text-green-400" />
                <span className="text-gray-500">Target</span>
              </div>
              <div className="flex items-center space-x-1">
                <XCircle className="w-2.5 h-2.5 text-red-400" />
                <span className="text-gray-500">Stop</span>
              </div>
            </div>
          </div>

          {/* Right Side: Action Buttons with Divider */}
          <div className="flex items-center space-x-1">
            {/* Visual Divider */}
            <div className="h-6 w-px bg-gray-600 mr-2"></div>
            
            <button
              onClick={() => createMultipleDemoSignals(1)}
              className="text-sm bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded transition-colors"
            >
              Demo
            </button>
            <button
              onClick={() => createMultipleDemoSignals(5)}
              className="text-sm bg-blue-500 hover:bg-blue-600 text-white px-3 py-1.5 rounded transition-colors"
              title="Create 5 demo signals"
            >
              +5
            </button>
            <button
              onClick={exportSignals}
              className="text-sm bg-green-600 hover:bg-green-700 text-white px-3 py-1.5 rounded transition-colors"
              title="Export signals to JSON"
            >
              Export
            </button>
            <button
              onClick={() => setShowClearConfirm(true)}
              className="text-sm bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded transition-colors"
              title="Clear all signals"
            >
              Clear
            </button>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Compact Professional Statistics */}
        {stats && (
          <div className="mb-4 bg-gray-800 rounded-lg p-3 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-sm font-semibold text-white flex items-center">
                <Shield className="w-4 h-4 mr-2 text-green-400" />
                Performance Metrics
              </h4>
              {stats.completed > 0 && (
                <div className="flex items-center space-x-4 text-xs">
                  <div className="text-center">
                    <div className="text-gray-500">Won</div>
                    <div className="text-sm font-bold text-green-400">{stats.wonSignals}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-gray-500">Lost</div>
                    <div className="text-sm font-bold text-red-400">{stats.lostSignals}</div>
                  </div>
                </div>
              )}
            </div>
            
            <div className="grid grid-cols-4 gap-4 text-xs">
              <div className="text-center">
                <div className="text-gray-400">Total</div>
                <div className="text-xl font-bold text-white">{stats.total}</div>
              </div>
              <div className="text-center">
                <div className="text-gray-400">Active</div>
                <div className="text-xl font-bold text-blue-400">{stats.active}</div>
              </div>
              <div className="text-center">
                <div className="text-gray-400">Win Rate</div>
                <div className={`text-xl font-bold ${
                  (stats.successRate || 0) >= 60 ? 'text-green-400' : 
                  (stats.successRate || 0) >= 40 ? 'text-yellow-400' : 'text-red-400'
                }`}>
                  {(stats.successRate || 0).toFixed(0)}%
                </div>
              </div>
              <div className="text-center">
                <div className="text-gray-400">Total P&L</div>
                <div className={`text-xl font-bold ${
                  (stats.totalReturn || 0) >= 0 ? 'text-green-400' : 'text-red-400'
                }`}>
                  {formatPrice(stats.totalReturn || 0)}
                </div>
              </div>
            </div>

            {stats.completed > 0 && (
              <div className="mt-2 text-center">
                <span className="text-xs text-gray-500">
                  Best Trade: <span className="text-green-400 font-mono">{formatPrice(stats.bestTrade || 0)}</span>
                </span>
              </div>
            )}
          </div>
        )}

        {/* Compact Pagination Controls */}
        {signals.length > signalsPerPage && (
          <div className="flex items-center justify-between mb-4 p-3 bg-gray-800 rounded-lg">
            <div className="flex items-center space-x-3">
              <span className="text-sm text-gray-400">
                Showing {((currentPage - 1) * signalsPerPage) + 1}-{Math.min(currentPage * signalsPerPage, signals.length)} of {signals.length}
              </span>
              <select
                value={signalsPerPage}
                onChange={(e) => setSignalsPerPage(Number(e.target.value))}
                className="bg-gray-600 border border-gray-500 text-white px-2 py-1 rounded text-sm"
              >
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={50}>50</option>
                <option value={100}>100</option>
              </select>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="px-3 py-1 text-sm bg-gray-600 hover:bg-gray-500 disabled:bg-gray-700 disabled:text-gray-500 text-white rounded transition-colors"
              >
                Prev
              </button>
              <span className="text-sm text-gray-400 px-2">
                {currentPage}/{totalPages}
              </span>
              <button
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="px-3 py-1 text-sm bg-gray-600 hover:bg-gray-500 disabled:bg-gray-700 disabled:text-gray-500 text-white rounded transition-colors"
              >
                Next
              </button>
            </div>
          </div>
        )}

        {/* Compact Professional Signal List */}
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {signals.length === 0 ? (
            <div className="text-center text-gray-400 py-8">
              <Target className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p className="text-sm">No professional signals yet</p>
              <p className="text-xs">Click "Demo" to test the system</p>
            </div>
          ) : (
            paginatedSignals.map((signal) => (
              <div
                key={signal.id}
                className={`border-l-4 rounded-lg p-4 transition-all duration-200 hover:bg-gray-800/50 ${
                  signal.signal === 1 ? 'border-green-400 bg-green-400/5' : 'border-red-400 bg-red-400/5'
                } ${signal.status === 'active' ? 'border-l-blue-400 bg-blue-400/5' : 'border-l-gray-400 bg-gray-400/5'}`}
              >
                {/* Top Row: Signal Info and Status */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    {/* Colored indicator */}
                    <div className={`w-2 h-2 rounded-full ${
                      signal.signal === 1 ? 'bg-green-400' : 'bg-red-400'
                    }`}></div>
                    
                    {/* Signal and Symbol */}
                    <div className="flex items-center space-x-2">
                      <span className={`font-bold text-sm ${
                        signal.signal === 1 ? 'text-green-400' : 'text-red-400'
                      }`}>
                        {signal.signalText}
                      </span>
                      <span className="text-gray-400">•</span>
                      <span className="font-mono text-sm text-white">{signal.symbol}</span>
                    </div>
                    
                    {/* Timeframe and Strategy */}
                    <div className="text-xs text-gray-500">
                      {signal.timeframe.toUpperCase()} • {signal.strategy}
                    </div>
                  </div>
                  
                  {/* Status and Time (Top-Right) */}
                  <div className="flex items-center space-x-2">
                    <span className="text-xs text-gray-500">
                      {formatTime(signal.timestamp)}
                    </span>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      signal.status === 'active' ? 'bg-blue-900 text-blue-300' : 'bg-gray-700 text-gray-300'
                    }`}>
                      {signal.status.toUpperCase()}
                    </span>
                    {getOutcomeIcon(signal.outcome)}
                  </div>
                </div>

                {/* Horizontal Price Grid */}
                <div className="grid grid-cols-5 gap-3 mb-3">
                  <div className="bg-gray-700/50 rounded-lg p-2 text-center">
                    <div className="text-xs text-gray-400 mb-1">Entry</div>
                    <div className="font-bold font-mono text-sm text-white">{formatPrice(signal.entryPrice)}</div>
                  </div>
                  <div className="bg-green-900/30 border border-green-400/50 rounded-lg p-2 text-center">
                    <div className="text-xs text-green-400 mb-1">Target</div>
                    <div className="font-bold font-mono text-sm text-green-400">{formatPrice(signal.target)}</div>
                  </div>
                  <div className="bg-red-900/30 border border-red-400/50 rounded-lg p-2 text-center">
                    <div className="text-xs text-red-400 mb-1">Stop</div>
                    <div className="font-bold font-mono text-sm text-red-400">{formatPrice(signal.stopLoss)}</div>
                  </div>
                  <div className="bg-gray-700/50 rounded-lg p-2 text-center">
                    <div className="text-xs text-gray-400 mb-1">Current</div>
                    <div className="font-bold font-mono text-sm text-white">
                      {signal.currentPrice ? formatPrice(signal.currentPrice) : '--'}
                    </div>
                  </div>
                  <div className="bg-gray-700/50 rounded-lg p-2 text-center">
                    <div className="text-xs text-gray-400 mb-1">P&L</div>
                    {(() => {
                      // Calculate P&L for all signals to ensure accuracy
                      let currentPL: number;
                      
                      if (signal.status === 'active' && signal.currentPrice && signal.entryPrice) {
                        // For active signals, calculate P&L in real-time
                        if (signal.signal === 1) { // BUY signal
                          currentPL = signal.currentPrice - signal.entryPrice;
                        } else { // SELL signal
                          currentPL = signal.entryPrice - signal.currentPrice;
                        }
                      } else if (signal.profitLoss !== undefined) {
                        // For completed signals, use stored P&L
                        currentPL = signal.profitLoss;
                      } else {
                        // No P&L available
                        return <div className="text-sm text-gray-500">--</div>;
                      }
                      
                      // Debug logging for P&L calculation validation
                      console.log(`💰 P&L Display Check for ${signal.symbol}:`, {
                        signal: signal.signalText,
                        status: signal.status,
                        entry: (signal.entryPrice || 0).toFixed(2),
                        current: signal.currentPrice?.toFixed(2),
                        calculatedPL: (currentPL || 0).toFixed(2),
                        signalDirection: signal.signal === 1 ? 'BUY' : 'SELL',
                        shouldBeProfit: currentPL > 0,
                        isProfit: currentPL > 0
                      });
                      
                      return (
                        <div className={`font-bold font-mono text-sm ${
                          currentPL >= 0 ? 'text-green-400' : 'text-red-400'
                        }`}>
                          {formatPrice(currentPL)}
                        </div>
                      );
                    })()}
                  </div>
                </div>

                {/* Bottom Row: Confidence and Manual Controls */}
                <div className="flex items-center justify-between">
                  {/* Confidence and Risk/Reward */}
                  <div className="flex items-center space-x-4 text-xs">
                    <span className="text-gray-400">
                      Confidence: <span className="text-white font-mono">{formatPercent(signal.confidence)}</span>
                    </span>
                    <span className="text-gray-400">
                      R:R: <span className="text-white font-mono">{(signal.riskRewardRatio || 0).toFixed(1)}</span>
                    </span>
                  </div>

                  {/* Manual Controls for Active Signals */}
                  {signal.status === 'active' && (
                    <div className="flex items-center space-x-2">
                      {/* Monitoring Conditions */}
                      <div className="flex space-x-1">
                        {getMonitoringConditionStatus(signal.monitoringConditions).slice(0, 1).map(condition => (
                          <span key={condition} className="text-xs bg-red-600/20 text-red-400 px-2 py-1 rounded">
                            {condition.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                          </span>
                        ))}
                      </div>
                      
                      {/* Action Buttons */}
                      <div className="flex space-x-1">
                        <button
                          onClick={() => markSignalAsCompleted(signal.id, 'won')}
                          className="text-xs bg-green-600 hover:bg-green-700 text-white px-2 py-1 rounded"
                        >
                          Won
                        </button>
                        <button
                          onClick={() => markSignalAsCompleted(signal.id, 'lost')}
                          className="text-xs bg-red-600 hover:bg-red-700 text-white px-2 py-1 rounded"
                        >
                          Lost
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Clear Confirmation Modal */}
        {showClearConfirm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-gray-800 rounded-lg p-6 max-w-md w-full mx-4">
              <h3 className="text-lg font-semibold text-white mb-4">Clear All Signals</h3>
              <p className="text-gray-400 mb-6">
                This will permanently delete all signals and their performance data. This action cannot be undone.
              </p>
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setShowClearConfirm(false)}
                  className="px-4 py-2 bg-gray-600 hover:bg-gray-500 text-white rounded transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={clearAllSignals}
                  className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded transition-colors"
                >
                  Clear All Signals
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default React.memo(ProfessionalSignalDashboard);