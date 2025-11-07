import React, { useState, useMemo } from 'react';
import { RefreshCw, Search, Filter } from 'lucide-react';

interface Symbol {
  value: string;
  label: string;
  basePrice: number;
  category: string;
}

interface EnhancedTradingControlsProps {
  selectedSymbol: string;
  onSymbolChange: (symbol: string) => void;
  selectedTimeframe: string;
  onTimeframeChange: (timeframe: string) => void;
  symbols: Symbol[];
  timeframes: Array<{ value: string; label: string }>;
  onRefresh: () => void;
}

const CATEGORIES = [
  'All',
  'Major',
  'Layer 1', 
  'DeFi',
  'Gaming',
  'Exchange',
  'Privacy',
  'AI',
  'Storage',
  'NFT',
  'Stable',
  'Emerging',
  'Meme'
];

const EnhancedTradingControls: React.FC<EnhancedTradingControlsProps> = ({
  selectedSymbol,
  onSymbolChange,
  selectedTimeframe,
  onTimeframeChange,
  symbols,
  timeframes,
  onRefresh,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showDropdown, setShowDropdown] = useState(false);

  // Filter symbols based on search term and category
  const filteredSymbols = useMemo(() => {
    let filtered = symbols;
    
    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(symbol => symbol.category === selectedCategory);
    }
    
    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(symbol => 
        symbol.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
        symbol.value.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Sort by category then by name
    return filtered.sort((a, b) => {
      if (a.category !== b.category) {
        return a.category.localeCompare(b.category);
      }
      return a.label.localeCompare(b.label);
    });
  }, [symbols, searchTerm, selectedCategory]);

  const currentSymbol = symbols.find(s => s.value === selectedSymbol);
  const currentTimeframe = timeframes.find(t => t.value === selectedTimeframe);

  const handleSymbolSelect = (symbol: Symbol) => {
    onSymbolChange(symbol.value);
    setShowDropdown(false);
    setSearchTerm('');
  };

  const handleDropdownToggle = () => {
    setShowDropdown(!showDropdown);
    if (!showDropdown) {
      setSearchTerm('');
    }
  };

  return (
    <div className="bg-gray-800 border-b border-gray-700 px-6 py-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Enhanced Symbol Selector with Search */}
          <div className="relative">
            <label className="text-sm font-medium text-gray-300 whitespace-nowrap block mb-2">
              Cryptocurrency:
            </label>
            <div className="relative">
              <button
                onClick={handleDropdownToggle}
                className="w-full bg-gray-700 border border-gray-600 text-white px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-left flex items-center justify-between hover:bg-gray-600 transition-colors"
              >
                <span className="truncate">
                  {currentSymbol ? currentSymbol.label : 'Select a coin...'}
                </span>
                <svg
                  className={`w-4 h-4 transition-transform ${showDropdown ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {showDropdown && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-gray-700 border border-gray-600 rounded-md shadow-lg z-50 max-h-96 overflow-hidden">
                  {/* Search Input */}
                  <div className="p-3 border-b border-gray-600">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search coins..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-3 py-2 bg-gray-600 border border-gray-500 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        autoFocus
                      />
                    </div>
                  </div>

                  {/* Category Filter */}
                  <div className="p-2 border-b border-gray-600">
                    <div className="flex items-center mb-2">
                      <Filter className="w-4 h-4 text-gray-400 mr-2" />
                      <span className="text-sm text-gray-400">Category:</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {CATEGORIES.map(category => (
                        <button
                          key={category}
                          onClick={() => setSelectedCategory(category)}
                          className={`px-2 py-1 text-xs rounded transition-colors ${
                            selectedCategory === category
                              ? 'bg-blue-600 text-white'
                              : 'bg-gray-600 text-gray-300 hover:bg-gray-500'
                          }`}
                        >
                          {category}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Symbols List */}
                  <div className="max-h-64 overflow-y-auto">
                    {filteredSymbols.length === 0 ? (
                      <div className="p-4 text-center text-gray-400 text-sm">
                        No coins found matching your search
                      </div>
                    ) : (
                      filteredSymbols.map(symbol => (
                        <button
                          key={symbol.value}
                          onClick={() => handleSymbolSelect(symbol)}
                          className={`w-full text-left px-4 py-3 hover:bg-gray-600 transition-colors border-b border-gray-600 last:border-b-0 ${
                            selectedSymbol === symbol.value ? 'bg-blue-600 text-white' : 'text-gray-200'
                          }`}
                        >
                          <div className="flex justify-between items-center">
                            <div>
                              <div className="font-medium">{symbol.label}</div>
                              <div className="text-xs text-gray-400">{symbol.value}</div>
                            </div>
                            <div className="text-right">
                              <span className="text-xs px-2 py-1 rounded bg-gray-600 text-gray-300">
                                {symbol.category}
                              </span>
                            </div>
                          </div>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Timeframe Selector */}
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-gray-300 whitespace-nowrap">
              Timeframe:
            </label>
            <select
              value={selectedTimeframe}
              onChange={(e) => onTimeframeChange(e.target.value)}
              className="bg-gray-700 border border-gray-600 text-white px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {timeframes.map((timeframe) => (
                <option key={timeframe.value} value={timeframe.value}>
                  {timeframe.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Refresh Button */}
        <button
          onClick={onRefresh}
          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-800"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Refresh Data</span>
        </button>
      </div>

      {/* Quick Stats */}
      <div className="mt-4 flex flex-wrap gap-4 text-sm text-gray-400">
        <div className="flex items-center">
          <div className="w-2 h-2 bg-blue-400 rounded-full mr-2"></div>
          <span>Real-time signals ({symbols.length} coins)</span>
        </div>
        <div className="flex items-center">
          <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
          <span>RSI + MACD strategies</span>
        </div>
        <div className="flex items-center">
          <div className="w-2 h-2 bg-purple-400 rounded-full mr-2"></div>
          <span>Combined signals</span>
        </div>
        {searchTerm && (
          <div className="flex items-center">
            <div className="w-2 h-2 bg-yellow-400 rounded-full mr-2"></div>
            <span>Filtered: {filteredSymbols.length} results</span>
          </div>
        )}
      </div>

      {/* Click outside to close dropdown */}
      {showDropdown && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowDropdown(false)}
        />
      )}
    </div>
  );
};

export default EnhancedTradingControls;