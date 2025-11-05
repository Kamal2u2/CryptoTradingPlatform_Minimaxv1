/**
 * Comprehensive Indicator Dashboard
 * Displays all 50+ indicators organized by category
 */

import React, { useMemo } from 'react';
import type { OHLCVData } from '../utils/tradingCalculations';
import {
  calculateAllIndicators,
  getLatestValue,
  INDICATOR_CATEGORIES,
  type AllIndicatorResults,
} from '../lib/allIndicators';

interface IndicatorDashboardProps {
  data: OHLCVData | null;
}

export default function IndicatorDashboard({ data }: IndicatorDashboardProps) {
  const indicators = useMemo(() => {
    if (!data) return null;
    return calculateAllIndicators(data);
  }, [data]);

  if (!data || !indicators) {
    return (
      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <p className="text-gray-400 text-center">No data available</p>
      </div>
    );
  }

  const totalCount = Object.keys(indicators.trend).length +
    Object.keys(indicators.momentum).length +
    Object.keys(indicators.volatility).length +
    Object.keys(indicators.volume).length;

  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 space-y-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-white">Comprehensive Indicator Dashboard</h2>
        <div className="text-sm text-gray-400">{totalCount} indicators calculated</div>
      </div>

      {/* Trend Indicators */}
      <div>
        <h3 className="text-lg font-semibold text-blue-400 mb-3 flex items-center">
          <span className="w-3 h-3 bg-blue-400 rounded-full mr-2"></span>
          {INDICATOR_CATEGORIES.trend.name} ({Object.keys(indicators.trend).length})
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {Object.entries(INDICATOR_CATEGORIES.trend.indicators).map(([key, label]) => {
            const value = getLatestValue(indicators.trend[key]);
            return (
              <div key={key} className="bg-gray-700/50 rounded p-2">
                <div className="text-xs text-gray-400 mb-1">{label}</div>
                <div className="text-sm font-mono text-white">{value}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Momentum Indicators */}
      <div>
        <h3 className="text-lg font-semibold text-purple-400 mb-3 flex items-center">
          <span className="w-3 h-3 bg-purple-400 rounded-full mr-2"></span>
          {INDICATOR_CATEGORIES.momentum.name} ({Object.keys(indicators.momentum).length})
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {Object.entries(INDICATOR_CATEGORIES.momentum.indicators).map(([key, label]) => {
            const value = getLatestValue(indicators.momentum[key]);
            return (
              <div key={key} className="bg-gray-700/50 rounded p-2">
                <div className="text-xs text-gray-400 mb-1">{label}</div>
                <div className="text-sm font-mono text-white">{value}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Volatility Indicators */}
      <div>
        <h3 className="text-lg font-semibold text-yellow-400 mb-3 flex items-center">
          <span className="w-3 h-3 bg-yellow-400 rounded-full mr-2"></span>
          {INDICATOR_CATEGORIES.volatility.name} ({Object.keys(indicators.volatility).length})
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {Object.entries(INDICATOR_CATEGORIES.volatility.indicators).map(([key, label]) => {
            const value = getLatestValue(indicators.volatility[key]);
            return (
              <div key={key} className="bg-gray-700/50 rounded p-2">
                <div className="text-xs text-gray-400 mb-1">{label}</div>
                <div className="text-sm font-mono text-white">{value}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Volume Indicators */}
      <div>
        <h3 className="text-lg font-semibold text-green-400 mb-3 flex items-center">
          <span className="w-3 h-3 bg-green-400 rounded-full mr-2"></span>
          {INDICATOR_CATEGORIES.volume.name} ({Object.keys(indicators.volume).length})
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {Object.entries(INDICATOR_CATEGORIES.volume.indicators).map(([key, label]) => {
            const value = getLatestValue(indicators.volume[key]);
            return (
              <div key={key} className="bg-gray-700/50 rounded p-2">
                <div className="text-xs text-gray-400 mb-1">{label}</div>
                <div className="text-sm font-mono text-white">{value}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
