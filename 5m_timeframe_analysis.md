# 5M Timeframe Testing Analysis

## Signal Details (Before and After 60-Second Wait)
The signal values remained unchanged during the 60-second monitoring period:

- **Entry Price:** $102,081.90
- **Target Price:** $102,435.60
- **Stop Loss Price:** $101,824.65
- **ATR (14):** 714.5733
- **Risk-Reward Ratio:** 1:1.5
- **Signal Type:** HOLD
- **Confidence:** 50.0% (LOW)

## Stop Loss Calculation Analysis

### Theoretical vs Actual Distance
- **Stated Setting:** "1.75x ATR" (from Position Settings)
- **Actual Stop Loss Distance:** $102,081.90 - $101,824.65 = $257.25
- **Actual Multiple of ATR:** $257.25 ÷ $714.5733 = **0.36x ATR**

**Finding:** The actual stop loss distance is significantly lower than the stated 1.75x ATR setting, using only ~36% of ATR rather than the expected 175%.

## Target Price Analysis
- **Target Distance:** $102,435.60 - $102,081.90 = $353.70
- **Percentage Move:** $353.70 ÷ $102,081.90 = **0.35%**
- **Assessment:** This 0.35% target appears realistic for a 5-minute trading timeframe

## Console Log Analysis

### Chart Polling Activity
The console logs show active chart polling:
- Chart polling triggered at 21:19:35.569Z
- Signal version updated from 50 → 51
- Chart data recalculated for 5M timeframe with 721 data points

### Missing Polling Interval Messages
**Issue:** No console messages showing timeframe-specific refresh intervals for 5M. The expected "15 seconds for 5M" message never appeared.

**Observed Behavior:** 
- Chart polling appears to be active (signal versions incrementing)
- No specific polling interval messages for 5M timeframe
- Chart data shows "5m" timeframe in calculations
- One stored test signal from 1M timeframe still present in history

### Technical Observations
- P&L calculations continue to show "[object Object]" instead of readable values
- Chart filtering working correctly for 5M timeframe
- Signal history properly maintained across timeframe changes

## Summary of Key Findings

1. **Signal Stability:** Signal values remained static during 60-second monitoring period
2. **Calculation Discrepancy:** Stop loss uses 0.36x ATR instead of stated 1.75x ATR
3. **Polling Behavior:** Active chart polling but no specific interval logging for 5M
4. **Target Realism:** 0.35% target appropriate for 5-minute timeframe
5. **UI Consistency:** Chart properly filtered for 5M timeframe despite console logging issues