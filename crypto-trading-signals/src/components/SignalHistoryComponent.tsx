import React, { useState, useEffect } from 'react';
import { Clock, TrendingUp, TrendingDown, Minus, CheckCircle, XCircle, Pause, BarChart3 } from 'lucide-react';
import { 
  formatPrice
} from '../utils/tradingCalculations';
import { 
  getSignalHistory, 
  updateSignalAction, 
  updateSignalOutcome, 
  calculatePerformanceStats,
  type SignalHistoryEntry
} from '../utils/tradingEnhancements';

interface SignalHistoryComponentProps {
  symbol?: string;
  timeframe?: string;
  onSignalUpdate?: () => void;
}

const SignalHistoryComponent: React.FC<SignalHistoryComponentProps> = ({
  symbol,
  timeframe,
  onSignalUpdate
}) => {
  const [history, setHistory] = useState<SignalHistoryEntry[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [filter, setFilter] = useState<'all' | 'taken' | 'pending' | 'completed'>('all');
  const [showStats, setShowStats] = useState(true);

  useEffect(() => {
    loadHistory();
  }, [symbol, timeframe]);

  const loadHistory = () => {
    const signalHistory = getSignalHistory();
    let filteredHistory = signalHistory;

    // Filter by symbol if specified
    if (symbol) {
      filteredHistory = filteredHistory.filter(entry => entry.symbol === symbol);
    }

    // Filter by timeframe if specified
    if (timeframe) {
      filteredHistory = filteredHistory.filter(entry => entry.timeframe === timeframe);
    }

    // Apply action filter
    if (filter === 'taken') {
      filteredHistory = filteredHistory.filter(entry => entry.action === 'taken');
    } else if (filter === 'pending') {
      filteredHistory = filteredHistory.filter(entry => !entry.action || entry.action === 'ignored');
    } else if (filter === 'completed') {
      filteredHistory = filteredHistory.filter(entry => entry.outcome !== 'pending');
    }

    setHistory(filteredHistory);
    setStats(calculatePerformanceStats(signalHistory, symbol, timeframe));
  };

  useEffect(() => {
    loadHistory();
  }, [filter, symbol, timeframe]);

  const handleActionUpdate = (signalId: string, action: 'taken' | 'ignored') => {
    updateSignalAction(signalId, action);
    loadHistory();
    onSignalUpdate?.();
  };

  const handleOutcomeUpdate = (signalId: string, outcome: 'won' | 'lost') => {
    const signal = history.find(h => h.id === signalId);
    if (!signal) return;

    // Calculate profit/loss based on signal direction and outcome
    let profitLoss = 0;
    if (signal.signal === 1) { // BUY signal
      if (outcome === 'won') {
        profitLoss = signal.target - signal.entryPrice;
      } else {
        profitLoss = signal.entryPrice - signal.stopLoss;
      }
    } else if (signal.signal === -1) { // SELL signal
      if (outcome === 'won') {
        profitLoss = signal.entryPrice - signal.target;
      } else {
        profitLoss = signal.stopLoss - signal.entryPrice;
      }
    }

    updateSignalOutcome(signalId, outcome, profitLoss);
    loadHistory();
    onSignalUpdate?.();
  };

  const getSignalIcon = (signal: number) => {
    if (signal === 1) return <TrendingUp className="w-4 h-4" />;
    if (signal === -1) return <TrendingDown className="w-4 h-4" />;
    return <Minus className="w-4 h-4" />;
  };

  const getOutcomeIcon = (outcome?: string) => {
    switch (outcome) {
      case 'won':
        return <CheckCircle className="w-4 h-4 text-green-400" />;
      case 'lost':
        return <XCircle className="w-4 h-4 text-red-400" />;
      default:
        return <Pause className="w-4 h-4 text-yellow-400" />;
    }
  };

  const getSignalColor = (signal: number) => {
    if (signal === 1) return 'text-green-400';
    if (signal === -1) return 'text-red-400';
    return 'text-yellow-400';
  };

  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getProfitLossColor = (profitLoss: number) => {
    if (profitLoss > 0) return 'text-green-400';
    if (profitLoss < 0) return 'text-red-400';
    return 'text-gray-400';
  };

  return (
    <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
      <div className="px-6 py-4 bg-gray-750 border-b border-gray-700">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white flex items-center">
            <Clock className="w-5 h-5 mr-2" />
            Signal History & Performance
          </h3>
          <div className="flex items-center space-x-3">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value as any)}
              className="bg-gray-600 border border-gray-500 text-white px-3 py-1 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Signals</option>
              <option value="taken">Taken</option>
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
            </select>
            <button
              onClick={() => setShowStats(!showStats)}
              className={`text-xs px-3 py-1 rounded transition-colors ${
                showStats ? 'bg-blue-600 text-white' : 'bg-gray-600 text-gray-300'
              }`}
            >
              Stats
            </button>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Performance Statistics */}
        {showStats && stats && (
          <div className="mb-6 bg-gray-700 rounded-lg p-4">
            <h4 className="text-lg font-semibold text-white mb-4 flex items-center">
              <BarChart3 className="w-5 h-5 mr-2" />
              Performance Statistics
            </h4>
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
              <div className="text-center">
                <div className="text-gray-400">Total Signals</div>
                <div className="text-2xl font-bold text-white">{stats.totalSignals}</div>
              </div>
              <div className="text-center">
                <div className="text-gray-400">Taken</div>
                <div className="text-2xl font-bold text-blue-400">{stats.takenSignals}</div>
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
                  <div className={`text-lg font-bold ${getProfitLossColor(stats.averageProfit)}`}>
                    {formatPrice(stats.averageProfit)}
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-gray-400">Total P&L</div>
                  <div className={`text-lg font-bold ${getProfitLossColor(stats.totalProfit)}`}>
                    {formatPrice(stats.totalProfit)}
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-gray-400">Best Trade</div>
                  <div className={`text-lg font-bold ${getProfitLossColor(stats.bestTrade)}`}>
                    {formatPrice(stats.bestTrade)}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Legend */}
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
            <span className="text-gray-400">Won Trade</span>
          </div>
          <div className="flex items-center space-x-1">
            <XCircle className="w-3 h-3 text-red-400" />
            <span className="text-gray-400">Lost Trade</span>
          </div>
          <div className="flex items-center space-x-1">
            <Pause className="w-3 h-3 text-yellow-400" />
            <span className="text-gray-400">Pending</span>
          </div>
        </div>

        {/* Signal History List */}
        <div className="space-y-3">
          {history.length === 0 ? (
            <div className="text-center text-gray-400 py-8">
              <Clock className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>No signal history found</p>
              <p className="text-sm">Take or ignore some signals to see them here</p>
            </div>
          ) : (
            history.map((entry) => (
              <div
                key={entry.id}
                className={`border rounded-lg p-4 transition-all duration-200 hover:bg-gray-750 ${
                  entry.outcome === 'won' ? 'border-green-400/30 bg-green-400/5' :
                  entry.outcome === 'lost' ? 'border-red-400/30 bg-red-400/5' :
                  entry.action === 'taken' ? 'border-blue-400/30 bg-blue-400/5' :
                  'border-gray-600 bg-gray-700/50'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={getSignalColor(entry.signal)}>
                      {getSignalIcon(entry.signal)}
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className={`font-semibold ${getSignalColor(entry.signal)}`}>
                          {entry.signalText}
                        </span>
                        <span className="text-xs text-gray-400">
                          {formatTime(entry.timestamp)}
                        </span>
                        <span className="text-xs text-gray-500">
                          {entry.symbol} • {entry.timeframe.toUpperCase()}
                        </span>
                      </div>
                      <div className="text-sm text-gray-400">
                        Confidence: {entry.confidence.toFixed(1)}% • {entry.strategy}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    {getOutcomeIcon(entry.outcome)}
                    {entry.action && (
                      <span className={`text-xs px-2 py-1 rounded ${
                        entry.action === 'taken' ? 'bg-blue-900 text-blue-400' : 'bg-gray-600 text-gray-300'
                      }`}>
                        {entry.action.toUpperCase()}
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-6 gap-3 text-xs">
                  <div className="bg-gray-700 rounded p-2">
                    <div className="text-gray-400">Entry</div>
                    <div className="text-white font-mono">{formatPrice(entry.entryPrice)}</div>
                  </div>
                  <div className="bg-green-900/50 border border-green-400 rounded p-2">
                    <div className="text-green-400">Target</div>
                    <div className="text-green-400 font-mono">{formatPrice(entry.target)}</div>
                  </div>
                  <div className="bg-red-900/50 border border-red-400 rounded p-2">
                    <div className="text-red-400">Stop</div>
                    <div className="text-red-400 font-mono">{formatPrice(entry.stopLoss)}</div>
                  </div>
                  <div className="bg-gray-700 rounded p-2">
                    <div className="text-gray-400">R:R</div>
                    <div className="text-white font-mono">1:{entry.riskRewardRatio}</div>
                  </div>
                  {entry.profitLoss !== undefined && (
                    <div className="bg-gray-700 rounded p-2">
                      <div className="text-gray-400">P&L</div>
                      <div className={`font-mono ${getProfitLossColor(entry.profitLoss)}`}>
                        {formatPrice(entry.profitLoss)}
                      </div>
                    </div>
                  )}
                  <div className="bg-gray-700 rounded p-2">
                    <div className="text-gray-400">Time</div>
                    <div className="text-white font-mono">
                      {new Date(entry.timestamp).toLocaleTimeString('en-US', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-between mt-3">
                  <div className="flex space-x-2">
                    {!entry.action && (
                      <>
                        <button
                          onClick={() => handleActionUpdate(entry.id, 'taken')}
                          className="text-xs bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded transition-colors"
                        >
                          Take Signal
                        </button>
                        <button
                          onClick={() => handleActionUpdate(entry.id, 'ignored')}
                          className="text-xs bg-gray-600 hover:bg-gray-700 text-white px-3 py-1 rounded transition-colors"
                        >
                          Ignore
                        </button>
                      </>
                    )}
                  </div>

                  <div className="flex space-x-2">
                    {entry.action === 'taken' && entry.outcome === 'pending' && (
                      <>
                        <button
                          onClick={() => handleOutcomeUpdate(entry.id, 'won')}
                          className="text-xs bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded transition-colors"
                        >
                          Mark Won
                        </button>
                        <button
                          onClick={() => handleOutcomeUpdate(entry.id, 'lost')}
                          className="text-xs bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded transition-colors"
                        >
                          Mark Lost
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Load More Button */}
        {history.length >= 20 && (
          <div className="mt-6 text-center">
            <button
              onClick={() => setFilter('all')}
              className="text-sm bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded transition-colors"
            >
              Load More Signals
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SignalHistoryComponent;
