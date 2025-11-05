import React, { useState, useEffect } from 'react';
import { CheckCircle, XCircle, Clock, TrendingUp, TrendingDown, Activity, AlertCircle, Target, Shield } from 'lucide-react';
import { professionalSignalManager, ProfessionalSignalEntry } from '../utils/professionalSignalMonitoring';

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

    // Set up periodic updates (professional monitoring)
    const interval = setInterval(() => {
      updateSignals();
      updateStats();
    }, 2000); // Update every 2 seconds for real-time feel

    return () => clearInterval(interval);
  }, []);

  const updateSignals = () => {
    const allSignals = professionalSignalManager.getAllSignals();
    
    let filteredSignals = allSignals;
    if (selectedFilter === 'active') {
      filteredSignals = allSignals.filter(s => s.status === 'active');
    } else if (selectedFilter === 'completed') {
      filteredSignals = allSignals.filter(s => s.status === 'completed');
    }
    
    // Sort by timestamp (newest first)
    filteredSignals = filteredSignals.sort((a, b) => b.timestamp - a.timestamp);
    
    setSignals(filteredSignals);
    setCurrentPage(1); // Reset to first page when filter changes
  };

  // Pagination helpers
  const paginatedSignals = signals.slice(
    (currentPage - 1) * signalsPerPage,
    currentPage * signalsPerPage
  );
  const totalPages = Math.ceil(signals.length / signalsPerPage);

  // Clear all signals
  const clearAllSignals = () => {
    professionalSignalManager.clearAllSignals();
    updateSignals();
    updateStats();
    setShowClearConfirm(false);
    onSignalUpdate?.();
  };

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

  const updateStats = () => {
    setStats(professionalSignalManager.getProfessionalStats());
  };

  useEffect(() => {
    updateSignals();
  }, [selectedFilter]);

  useEffect(() => {
    updateSignals();
  }, [currentPage, signalsPerPage]);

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
    return `${value.toFixed(1)}%`;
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

  // Demo function to create professional signal
  const createDemoSignal = () => {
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
    
    const entryPrice = basePrice;
    const targetMultiplier = 1 + (Math.random() * 0.08 + 0.015); // 1.5-9.5% target
    const stopMultiplier = 1 - (Math.random() * 0.05 + 0.01); // 1-6% stop
    
    const signalId = professionalSignalManager.addSignal({
      symbol,
      timeframe,
      signal,
      signalText: signal === 1 ? 'BUY' : 'SELL',
      confidence: 70 + Math.random() * 25, // 70-95% confidence
      entryPrice,
      target: signal === 1 ? entryPrice * targetMultiplier : entryPrice / targetMultiplier,
      stopLoss: signal === 1 ? entryPrice * stopMultiplier : entryPrice / stopMultiplier,
      riskRewardRatio: 1.5 + Math.random() * 2.5, // 1.5-4.0 R:R ratio
      strategy
    });
    
    updateSignals();
    updateStats();
    onSignalUpdate?.();
    
    // Show success notification
    const newSignal = professionalSignalManager.getAllSignals().find(s => s.id === signalId);
    if (newSignal) {
      console.log(`🎯 New ${newSignal.signalText} signal created: ${newSignal.symbol} @ ${formatPrice(newSignal.entryPrice)}`);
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
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white flex items-center">
            <Target className="w-5 h-5 mr-2 text-blue-400" />
            Professional Signal Monitor
            <span className="ml-2 text-xs bg-green-600 text-white px-2 py-1 rounded-full">
              Real-Time
            </span>
          </h3>
          <div className="flex items-center space-x-3">
            <select
              value={selectedFilter}
              onChange={(e) => setSelectedFilter(e.target.value as any)}
              className="bg-gray-600 border border-gray-500 text-white px-3 py-1 rounded text-sm"
            >
              <option value="all">All Signals</option>
              <option value="active">Active</option>
              <option value="completed">Completed</option>
            </select>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => createMultipleDemoSignals(1)}
                className="text-xs bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded transition-colors"
              >
                Demo Signal
              </button>
              <button
                onClick={() => createMultipleDemoSignals(5)}
                className="text-xs bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded transition-colors"
                title="Create 5 demo signals"
              >
                +5 Signals
              </button>
              <button
                onClick={exportSignals}
                className="text-xs bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded transition-colors"
                title="Export signals to JSON"
              >
                Export
              </button>
              <button
                onClick={() => setShowClearConfirm(true)}
                className="text-xs bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded transition-colors"
                title="Clear all signals"
              >
                Clear All
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Professional Statistics */}
        {stats && (
          <div className="mb-6 bg-gray-800 rounded-lg p-4">
            <h4 className="text-lg font-semibold text-white mb-4 flex items-center">
              <Shield className="w-5 h-5 mr-2 text-green-400" />
              Professional Performance Metrics
            </h4>
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
              <div className="text-center">
                <div className="text-gray-400">Total Signals</div>
                <div className="text-2xl font-bold text-white">{stats.totalSignals}</div>
              </div>
              <div className="text-center">
                <div className="text-gray-400">Active</div>
                <div className="text-2xl font-bold text-blue-400">{stats.activeSignals}</div>
              </div>
              <div className="text-center">
                <div className="text-gray-400">Completed</div>
                <div className="text-2xl font-bold text-white">{stats.completedSignals}</div>
              </div>
              <div className="text-center">
                <div className="text-gray-400">Win Rate</div>
                <div className={`text-2xl font-bold ${
                  stats.winRate >= 60 ? 'text-green-400' : 
                  stats.winRate >= 40 ? 'text-yellow-400' : 'text-red-400'
                }`}>
                  {stats.winRate.toFixed(1)}%
                </div>
              </div>
            </div>

            {stats.completedSignals > 0 && (
              <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mt-4 text-xs">
                <div className="text-center">
                  <div className="text-gray-400">Won</div>
                  <div className="text-lg font-bold text-green-400">{stats.wonSignals}</div>
                </div>
                <div className="text-center">
                  <div className="text-gray-400">Lost</div>
                  <div className="text-lg font-bold text-red-400">{stats.lostSignals}</div>
                </div>
                <div className="text-center">
                  <div className="text-gray-400">Avg P&L</div>
                  <div className={`text-lg font-bold ${
                    stats.averageProfit >= 0 ? 'text-green-400' : 'text-red-400'
                  }`}>
                    {formatPrice(stats.averageProfit)}
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-gray-400">Total P&L</div>
                  <div className={`text-lg font-bold ${
                    stats.totalProfit >= 0 ? 'text-green-400' : 'text-red-400'
                  }`}>
                    {formatPrice(stats.totalProfit)}
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-gray-400">Best Trade</div>
                  <div className="text-lg font-bold text-green-400">
                    {formatPrice(stats.bestTrade)}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Professional Features Legend */}
        <div className="flex items-center justify-center space-x-6 mb-6 text-xs">
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-green-400 rounded"></div>
            <span className="text-gray-400">BUY Signal</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-red-400 rounded"></div>
            <span className="text-gray-400">SELL Signal</span>
          </div>
          <div className="flex items-center space-x-1">
            <CheckCircle className="w-3 h-3 text-green-400" />
            <span className="text-gray-400">Target Hit</span>
          </div>
          <div className="flex items-center space-x-1">
            <XCircle className="w-3 h-3 text-red-400" />
            <span className="text-gray-400">Stop Hit</span>
          </div>
          <div className="flex items-center space-x-1">
            <Activity className="w-3 h-3 text-blue-400" />
            <span className="text-gray-400">Active Monitoring</span>
          </div>
        </div>

        {/* Pagination Controls */}
        {signals.length > signalsPerPage && (
          <div className="flex items-center justify-between mb-4 p-3 bg-gray-800 rounded-lg">
            <div className="flex items-center space-x-3">
              <span className="text-sm text-gray-400">
                Showing {((currentPage - 1) * signalsPerPage) + 1}-{Math.min(currentPage * signalsPerPage, signals.length)} of {signals.length} signals
              </span>
              <select
                value={signalsPerPage}
                onChange={(e) => setSignalsPerPage(Number(e.target.value))}
                className="bg-gray-600 border border-gray-500 text-white px-2 py-1 rounded text-sm"
              >
                <option value={10}>10 per page</option>
                <option value={20}>20 per page</option>
                <option value={50}>50 per page</option>
                <option value={100}>100 per page</option>
              </select>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="px-3 py-1 text-sm bg-gray-600 hover:bg-gray-500 disabled:bg-gray-700 disabled:text-gray-500 text-white rounded transition-colors"
              >
                Previous
              </button>
              <span className="text-sm text-gray-400 px-2">
                Page {currentPage} of {totalPages}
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

        {/* Professional Signal List */}
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {signals.length === 0 ? (
            <div className="text-center text-gray-400 py-8">
              <Target className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>No professional signals yet</p>
              <p className="text-sm">Click "Demo Signal" to test the system</p>
            </div>
          ) : (
            paginatedSignals.map((signal) => (
              <div
                key={signal.id}
                className={`border rounded-lg p-4 transition-all duration-200 hover:bg-gray-750 ${getStatusColor(signal.status)}`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="text-white">
                      {getSignalIcon(signal.signal)}
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className={`font-semibold ${
                          signal.signal === 1 ? 'text-green-400' : 'text-red-400'
                        }`}>
                          {signal.signalText}
                        </span>
                        <span className="text-xs text-gray-400">
                          {formatTime(signal.timestamp)}
                        </span>
                        <span className="text-xs text-gray-500">
                          {signal.symbol} • {signal.timeframe.toUpperCase()}
                        </span>
                        {signal.entryValid && (
                          <span className="text-xs bg-green-600 text-white px-2 py-1 rounded-full">
                            ✓ Valid
                          </span>
                        )}
                      </div>
                      <div className="text-sm text-gray-400">
                        Confidence: {formatPercent(signal.confidence)} • {signal.strategy}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    {getOutcomeIcon(signal.outcome)}
                    <span className={`text-xs px-2 py-1 rounded ${
                      signal.status === 'active' ? 'bg-blue-900 text-blue-400' : 'bg-gray-600 text-gray-300'
                    }`}>
                      {signal.status.toUpperCase()}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-6 gap-3 text-xs">
                  <div className="bg-gray-700 rounded p-2">
                    <div className="text-gray-400">Entry</div>
                    <div className="text-white font-mono">{formatPrice(signal.entryPrice)}</div>
                  </div>
                  <div className="bg-green-900/50 border border-green-400 rounded p-2">
                    <div className="text-green-400">Target</div>
                    <div className="text-green-400 font-mono">{formatPrice(signal.target)}</div>
                  </div>
                  <div className="bg-red-900/50 border border-red-400 rounded p-2">
                    <div className="text-red-400">Stop</div>
                    <div className="text-red-400 font-mono">{formatPrice(signal.stopLoss)}</div>
                  </div>
                  <div className="bg-gray-700 rounded p-2">
                    <div className="text-gray-400">Current</div>
                    <div className="text-white font-mono">
                      {signal.currentPrice ? formatPrice(signal.currentPrice) : '--'}
                    </div>
                  </div>
                  {signal.profitLoss !== undefined && (
                    <div className="bg-gray-700 rounded p-2">
                      <div className="text-gray-400">P&L</div>
                      <div className={`font-mono ${
                        signal.profitLoss >= 0 ? 'text-green-400' : 'text-red-400'
                      }`}>
                        {formatPrice(signal.profitLoss)}
                      </div>
                    </div>
                  )}
                  <div className="bg-gray-700 rounded p-2">
                    <div className="text-gray-400">Peak/Loss</div>
                    <div className={`text-xs font-mono ${
                      (signal.peakGain || 0) > 0 ? 'text-green-400' : 'text-gray-400'
                    }`}>
                      +{formatPrice(signal.peakGain || 0)} / {formatPrice(signal.maxLoss || 0)}
                    </div>
                  </div>
                </div>

                {/* Professional Monitoring Conditions */}
                {signal.status === 'active' && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {getMonitoringConditionStatus(signal.monitoringConditions).map(condition => (
                      <span key={condition} className="text-xs bg-red-600/20 text-red-400 px-2 py-1 rounded">
                        <AlertCircle className="w-3 h-3 inline mr-1" />
                        {condition.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                      </span>
                    ))}
                    {signal.currentPrice && (
                      <span className="text-xs bg-blue-600/20 text-blue-400 px-2 py-1 rounded">
                        <Activity className="w-3 h-3 inline mr-1" />
                        Live Monitor
                      </span>
                    )}
                  </div>
                )}

                {/* Manual Controls for Testing */}
                {signal.status === 'active' && (
                  <div className="flex justify-end mt-3 space-x-2">
                    <button
                      onClick={() => {
                        professionalSignalManager.closeSignalManually(signal.id, 'won', 'Manual Win');
                        updateSignals();
                        updateStats();
                        onSignalUpdate?.();
                      }}
                      className="text-xs bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded"
                    >
                      Mark Won
                    </button>
                    <button
                      onClick={() => {
                        professionalSignalManager.closeSignalManually(signal.id, 'lost', 'Manual Loss');
                        updateSignals();
                        updateStats();
                        onSignalUpdate?.();
                      }}
                      className="text-xs bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
                    >
                      Mark Lost
                    </button>
                  </div>
                )}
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

export default ProfessionalSignalDashboard;