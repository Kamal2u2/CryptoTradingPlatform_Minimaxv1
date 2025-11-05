/**
 * Comprehensive Strategy Dashboard
 * Displays all 25 trading strategies organized by category
 * Shows real-time BUY/SELL/HOLD signals for each strategy
 */

import React, { useMemo } from 'react';
import type { OHLCVData } from '../utils/tradingCalculations';
import {
  calculateAllStrategies,
  getLatestSignal,
  getSignalText,
  STRATEGY_CATEGORIES,
  type AllStrategyResults,
} from '../lib/allStrategies';

interface StrategyDashboardProps {
  data: OHLCVData | null;
}

export default function StrategyDashboard({ data }: StrategyDashboardProps) {
  const strategies = useMemo(() => {
    if (!data) return null;
    return calculateAllStrategies(data);
  }, [data]);

  if (!data || !strategies) {
    return (
      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <p className="text-gray-400 text-center">No data available</p>
      </div>
    );
  }

  const getSignalColor = (signal: -1 | 0 | 1 | null) => {
    if (signal === 1) return 'text-green-400';
    if (signal === -1) return 'text-red-400';
    return 'text-yellow-400';
  };

  const getSignalBg = (signal: -1 | 0 | 1 | null) => {
    if (signal === 1) return 'bg-green-400/20';
    if (signal === -1) return 'bg-red-400/20';
    return 'bg-yellow-400/20';
  };

  // Calculate consensus
  const calculateConsensus = () => {
    const allSignals: (number | null)[] = [];
    
    Object.values(strategies.trend).forEach(s => {
      const signal = getLatestSignal(s);
      if (signal !== null) allSignals.push(signal);
    });
    Object.values(strategies.momentum).forEach(s => {
      const signal = getLatestSignal(s);
      if (signal !== null) allSignals.push(signal);
    });
    Object.values(strategies.volatility).forEach(s => {
      const signal = getLatestSignal(s);
      if (signal !== null) allSignals.push(signal);
    });
    Object.values(strategies.volume).forEach(s => {
      const signal = getLatestSignal(s);
      if (signal !== null) allSignals.push(signal);
    });

    const buyCount = allSignals.filter(s => s === 1).length;
    const sellCount = allSignals.filter(s => s === -1).length;
    const holdCount = allSignals.filter(s => s === 0).length;
    const total = allSignals.length;

    return { buyCount, sellCount, holdCount, total };
  };

  const consensus = calculateConsensus();
  const majoritySignal = consensus.buyCount > consensus.sellCount 
    ? (consensus.buyCount > consensus.total / 2 ? 'STRONG BUY' : 'BUY')
    : consensus.sellCount > consensus.total / 2 
      ? 'STRONG SELL' 
      : 'NEUTRAL';

  const totalCount = Object.keys(strategies.trend).length +
    Object.keys(strategies.momentum).length +
    Object.keys(strategies.volatility).length +
    Object.keys(strategies.volume).length;

  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 space-y-6">
      {/* Header with Consensus */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-white">Strategy Dashboard ({totalCount} Strategies)</h2>
        <div className="flex items-center space-x-4">
          <div className="text-sm text-gray-400">
            Consensus: <span className={`font-bold ${
              majoritySignal.includes('BUY') ? 'text-green-400' : 
              majoritySignal.includes('SELL') ? 'text-red-400' : 'text-yellow-400'
            }`}>{majoritySignal}</span>
          </div>
        </div>
      </div>

      {/* Consensus Summary */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-gray-700/50 rounded p-3">
          <div className="text-xs text-gray-400 mb-1">Total Strategies</div>
          <div className="text-2xl font-bold text-white">{consensus.total}</div>
        </div>
        <div className="bg-green-400/10 rounded p-3">
          <div className="text-xs text-gray-400 mb-1">Buy Signals</div>
          <div className="text-2xl font-bold text-green-400">{consensus.buyCount}</div>
          <div className="text-xs text-gray-400">{((consensus.buyCount / consensus.total) * 100).toFixed(1)}%</div>
        </div>
        <div className="bg-red-400/10 rounded p-3">
          <div className="text-xs text-gray-400 mb-1">Sell Signals</div>
          <div className="text-2xl font-bold text-red-400">{consensus.sellCount}</div>
          <div className="text-xs text-gray-400">{((consensus.sellCount / consensus.total) * 100).toFixed(1)}%</div>
        </div>
        <div className="bg-yellow-400/10 rounded p-3">
          <div className="text-xs text-gray-400 mb-1">Hold Signals</div>
          <div className="text-2xl font-bold text-yellow-400">{consensus.holdCount}</div>
          <div className="text-xs text-gray-400">{((consensus.holdCount / consensus.total) * 100).toFixed(1)}%</div>
        </div>
      </div>

      {/* Trend Strategies */}
      <div>
        <h3 className="text-lg font-semibold text-blue-400 mb-3 flex items-center">
          <span className="w-3 h-3 bg-blue-400 rounded-full mr-2"></span>
          {STRATEGY_CATEGORIES.trend.name} ({Object.keys(strategies.trend).length})
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {Object.entries(STRATEGY_CATEGORIES.trend.strategies).map(([key, label]) => {
            const signals = strategies.trend[key];
            const signal = getLatestSignal(signals);
            const signalText = getSignalText(signal);

            return (
              <div key={key} className={`rounded p-3 ${getSignalBg(signal)}`}>
                <div className="text-xs text-gray-400 mb-1">{label}</div>
                <div className={`text-sm font-bold ${getSignalColor(signal)}`}>{signalText}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Momentum Strategies */}
      <div>
        <h3 className="text-lg font-semibold text-purple-400 mb-3 flex items-center">
          <span className="w-3 h-3 bg-purple-400 rounded-full mr-2"></span>
          {STRATEGY_CATEGORIES.momentum.name} ({Object.keys(strategies.momentum).length})
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {Object.entries(STRATEGY_CATEGORIES.momentum.strategies).map(([key, label]) => {
            const signals = strategies.momentum[key];
            const signal = getLatestSignal(signals);
            const signalText = getSignalText(signal);

            return (
              <div key={key} className={`rounded p-3 ${getSignalBg(signal)}`}>
                <div className="text-xs text-gray-400 mb-1">{label}</div>
                <div className={`text-sm font-bold ${getSignalColor(signal)}`}>{signalText}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Volatility Strategies */}
      <div>
        <h3 className="text-lg font-semibold text-yellow-400 mb-3 flex items-center">
          <span className="w-3 h-3 bg-yellow-400 rounded-full mr-2"></span>
          {STRATEGY_CATEGORIES.volatility.name} ({Object.keys(strategies.volatility).length})
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {Object.entries(STRATEGY_CATEGORIES.volatility.strategies).map(([key, label]) => {
            const signals = strategies.volatility[key];
            const signal = getLatestSignal(signals);
            const signalText = getSignalText(signal);

            return (
              <div key={key} className={`rounded p-3 ${getSignalBg(signal)}`}>
                <div className="text-xs text-gray-400 mb-1">{label}</div>
                <div className={`text-sm font-bold ${getSignalColor(signal)}`}>{signalText}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Volume Strategies */}
      <div>
        <h3 className="text-lg font-semibold text-green-400 mb-3 flex items-center">
          <span className="w-3 h-3 bg-green-400 rounded-full mr-2"></span>
          {STRATEGY_CATEGORIES.volume.name} ({Object.keys(strategies.volume).length})
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {Object.entries(STRATEGY_CATEGORIES.volume.strategies).map(([key, label]) => {
            const signals = strategies.volume[key];
            const signal = getLatestSignal(signals);
            const signalText = getSignalText(signal);

            return (
              <div key={key} className={`rounded p-3 ${getSignalBg(signal)}`}>
                <div className="text-xs text-gray-400 mb-1">{label}</div>
                <div className={`text-sm font-bold ${getSignalColor(signal)}`}>{signalText}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
