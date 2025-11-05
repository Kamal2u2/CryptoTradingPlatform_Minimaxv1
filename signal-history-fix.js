/**
 * Signal History localStorage Fix
 * This script fixes the localStorage functionality in the crypto trading signals app
 */

(function() {
    'use strict';
    
    // Override the localStorage functions with debug logging
    const originalFg = window.Fg;
    const originalEa = window.ea;
    
    // Fixed save signal function with better error handling
    window.Fg = function(signal) {
        console.log('Attempting to save signal to localStorage:', signal);
        
        try {
            // Get existing signals
            const existing = localStorage.getItem('cryptoTradingSignals_history');
            let signals = [];
            
            if (existing) {
                try {
                    signals = JSON.parse(existing);
                    if (!Array.isArray(signals)) {
                        console.warn('Invalid signal history format, resetting');
                        signals = [];
                    }
                } catch (e) {
                    console.warn('Failed to parse existing signal history:', e);
                    signals = [];
                }
            }
            
            // Add new signal to the beginning
            const newSignals = [signal, ...signals].slice(0, 100);
            
            // Save to localStorage
            localStorage.setItem('cryptoTradingSignals_history', JSON.stringify(newSignals));
            
            console.log('Signal saved successfully. Total signals:', newSignals.length);
            
            // Trigger custom event to notify components
            const event = new CustomEvent('signalHistoryUpdated', {
                detail: { signal: signal, totalSignals: newSignals.length }
            });
            window.dispatchEvent(event);
            
            return true;
        } catch (error) {
            console.error('Failed to save signal to localStorage:', error);
            return false;
        }
    };
    
    // Enhanced load signal function with better error handling
    window.ea = function() {
        try {
            const stored = localStorage.getItem('cryptoTradingSignals_history');
            if (!stored) {
                console.log('No signal history found in localStorage');
                return [];
            }
            
            const signals = JSON.parse(stored);
            if (!Array.isArray(signals)) {
                console.warn('Signal history is not an array, resetting');
                localStorage.removeItem('cryptoTradingSignals_history');
                return [];
            }
            
            console.log('Loaded signal history from localStorage. Count:', signals.length);
            return signals;
        } catch (error) {
            console.error('Failed to load signal history:', error);
            // Clear corrupted data
            try {
                localStorage.removeItem('cryptoTradingSignals_history');
                console.log('Cleared corrupted signal history');
            } catch (e) {
                console.error('Failed to clear corrupted data:', e);
            }
            return [];
        }
    };
    
    // Fix the signal history update function
    window.xx = function(signalId, action) {
        console.log('Updating signal action:', signalId, '->', action);
        
        try {
            const signals = window.ea();
            const updatedSignals = signals.map(signal => 
                signal.id === signalId ? { ...signal, action: action } : signal
            );
            
            localStorage.setItem('cryptoTradingSignals_history', JSON.stringify(updatedSignals));
            
            // Trigger update event
            const event = new CustomEvent('signalHistoryUpdated', {
                detail: { action: 'updated', signalId: signalId, totalSignals: updatedSignals.length }
            });
            window.dispatchEvent(event);
            
            console.log('Signal action updated successfully');
            return true;
        } catch (error) {
            console.error('Failed to update signal action:', error);
            return false;
        }
    };
    
    // Fix the signal outcome update function
    window.yx = function(signalId, outcome, profitLoss) {
        console.log('Updating signal outcome:', signalId, '->', outcome, 'P&L:', profitLoss);
        
        try {
            const signals = window.ea();
            const updatedSignals = signals.map(signal => 
                signal.id === signalId ? { ...signal, outcome: outcome, profitLoss: profitLoss } : signal
            );
            
            localStorage.setItem('cryptoTradingSignals_history', JSON.stringify(updatedSignals));
            
            // Trigger update event
            const event = new CustomEvent('signalHistoryUpdated', {
                detail: { action: 'outcomeUpdated', signalId: signalId, totalSignals: updatedSignals.length }
            });
            window.dispatchEvent(event);
            
            console.log('Signal outcome updated successfully');
            return true;
        } catch (error) {
            console.error('Failed to update signal outcome:', error);
            return false;
        }
    };
    
    // Auto-refresh signal history when component loads
    function refreshSignalHistory() {
        console.log('Refreshing signal history display...');
        
        // Force React to re-render by triggering a custom event
        const event = new CustomEvent('refreshSignalHistory');
        window.dispatchEvent(event);
        
        // Also reload the page after a delay to force full refresh
        setTimeout(() => {
            console.log('Forcing page refresh to reload signal history');
            window.location.reload();
        }, 100);
    }
    
    // Listen for signal history updates
    window.addEventListener('signalHistoryUpdated', function(event) {
        console.log('Signal history updated event received:', event.detail);
        refreshSignalHistory();
    });
    
    // Add test signal function
    window.addTestSignal = function(action = 'taken') {
        const testSignal = {
            id: `signal_${Date.now()}_${Math.random().toString(36).substr(2,9)}`,
            timestamp: Date.now(),
            symbol: 'BTC/USDT',
            timeframe: '1h',
            signal: 1,
            signalText: 'BUY',
            confidence: 75.5,
            entryPrice: 50000,
            target: 51000,
            stopLoss: 49000,
            riskRewardRatio: 2.5,
            action: action,
            strategy: 'Combined',
            outcome: 'pending'
        };
        
        console.log('Adding test signal:', testSignal);
        const success = window.Fg(testSignal);
        
        if (success) {
            console.log('Test signal added successfully!');
            refreshSignalHistory();
        }
        
        return testSignal;
    };
    
    console.log('Signal History localStorage Fix loaded successfully!');
    console.log('Available commands:');
    console.log('- window.addTestSignal("taken") - Add test signal marked as taken');
    console.log('- window.addTestSignal("ignored") - Add test signal marked as ignored');
    console.log('- window.ea() - Load and display current signal history');
    console.log('- localStorage.getItem("cryptoTradingSignals_history") - Raw localStorage data');
})();