'use client';

import type { SimulateResult, BalanceChange } from '@/types';

/** Format balance with decimals */
function formatBalance(value: string, decimals: number = 18): string {
  if (!value || value === '0') return '0';
  
  const isNegative = value.startsWith('-');
  const absValue = isNegative ? value.slice(1) : value;
  
  // Pad with leading zeros if needed
  const padded = absValue.padStart(decimals + 1, '0');
  const integerPart = padded.slice(0, -decimals) || '0';
  const decimalPart = padded.slice(-decimals);
  
  // Trim trailing zeros but keep at least 4 decimal places for small values
  let trimmedDecimal = decimalPart.replace(/0+$/, '');
  if (trimmedDecimal.length === 0) {
    trimmedDecimal = '0';
  } else if (trimmedDecimal.length < 4 && decimalPart.length >= 4) {
    trimmedDecimal = decimalPart.slice(0, 4).replace(/0+$/, '') || '0';
  }
  
  // Format integer part with commas
  const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  
  const result = trimmedDecimal === '0' 
    ? formattedInteger 
    : `${formattedInteger}.${trimmedDecimal}`;
  
  return isNegative ? `-${result}` : result;
}

/** Format with scientific notation for very small/large values */
function formatBalanceCompact(value: string, decimals: number = 18, symbol?: string): string {
  const formatted = formatBalance(value, decimals);
  const suffix = symbol ? ` ${symbol}` : '';
  
  // If the formatted value is very long, use scientific notation
  if (formatted.replace(/[,.-]/g, '').length > 12) {
    const num = parseFloat(value) / Math.pow(10, decimals);
    if (Math.abs(num) < 0.0001 && num !== 0) {
      return num.toExponential(4) + suffix;
    }
    if (Math.abs(num) >= 1e9) {
      return num.toExponential(4) + suffix;
    }
  }
  
  return formatted + suffix;
}

interface ResultPanelProps {
  result: SimulateResult;
}

/**
 * Display simulation results.
 */
export function ResultPanel({ result }: ResultPanelProps) {
  return (
    <div className="space-y-4 animate-fade-in">
      {/* Status Banner */}
      <div className={`
        p-4 rounded-xl border flex items-center gap-4
        ${result.success 
          ? 'bg-green-500/10 border-green-500/30' 
          : 'bg-red-500/10 border-red-500/30'
        }
      `}>
        <div className={`
          w-12 h-12 rounded-full flex items-center justify-center
          ${result.success ? 'bg-green-500/20' : 'bg-red-500/20'}
        `}>
          {result.success ? (
            <svg className="w-6 h-6 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          ) : (
            <svg className="w-6 h-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          )}
        </div>
        <div>
          <h3 className={`font-bold text-lg ${result.success ? 'text-green-400' : 'text-red-400'}`}>
            {result.success ? 'Transaction Would Succeed' : 'Transaction Would Fail'}
          </h3>
          {result.error && (
            <p className="text-red-300/80 text-sm mt-1 font-mono">{result.error}</p>
          )}
        </div>
      </div>

      {/* Gas Info */}
      {result.gasUsed && (
        <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800">
          <h4 className="text-sm font-medium text-zinc-400 uppercase tracking-wider mb-2">
            Gas / Compute Units
          </h4>
          <p className="text-2xl font-bold text-white font-mono">
            {parseInt(result.gasUsed).toLocaleString()}
          </p>
        </div>
      )}

      {/* Balance Changes */}
      {result.balanceChanges.length > 0 && (
        <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800">
          <h4 className="text-sm font-medium text-zinc-400 uppercase tracking-wider mb-4">
            Balance Changes
          </h4>
          <div className="space-y-3">
            {result.balanceChanges.map((change, index) => (
              <BalanceChangeRow key={index} change={change} />
            ))}
          </div>
        </div>
      )}

      {/* Return Data */}
      {result.returnData && (
        <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800">
          <h4 className="text-sm font-medium text-zinc-400 uppercase tracking-wider mb-2">
            Return Data
          </h4>
          <pre className="text-sm text-zinc-300 font-mono overflow-x-auto p-3 bg-black/50 rounded-lg">
            {result.returnData}
          </pre>
        </div>
      )}

      {/* Trace */}
      {result.trace && (
        <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800">
          <h4 className="text-sm font-medium text-zinc-400 uppercase tracking-wider mb-2 flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            Execution Trace
          </h4>
          <pre className="text-xs text-zinc-300 font-mono overflow-x-auto p-3 bg-black/50 rounded-lg max-h-80 overflow-y-auto whitespace-pre-wrap">
            {result.trace}
          </pre>
        </div>
      )}

      {/* Logs */}
      {result.logs && result.logs.length > 0 && (
        <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800">
          <h4 className="text-sm font-medium text-zinc-400 uppercase tracking-wider mb-4 flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
            </svg>
            Logs ({result.logs.length})
          </h4>
          <div className="space-y-2 max-h-60 overflow-y-auto">
            {result.logs.map((log, index) => (
              <div key={index} className="p-2 bg-black/50 rounded-lg text-xs font-mono">
                {log.address && (
                  <div className="text-cyber-400 mb-1">{log.address}</div>
                )}
                {log.topics && log.topics.length > 0 && (
                  <div className="text-zinc-500 mb-1">
                    {log.topics.map((t, i) => (
                      <span key={i} className="mr-2">[{t}]</span>
                    ))}
                  </div>
                )}
                <div className="text-zinc-400 break-all">{log.data}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

interface BalanceChangeRowProps {
  change: BalanceChange;
}

function BalanceChangeRow({ change }: BalanceChangeRowProps) {
  const decimals = change.decimals ?? 18;
  const isPositive = !change.diff.startsWith('-');
  
  // Format values with proper decimals
  const formattedDiff = formatBalance(change.diff, decimals);
  const displayDiff = isPositive ? `+${formattedDiff}` : formattedDiff;
  
  const formattedBefore = formatBalance(change.before, decimals);
  const formattedAfter = formatBalance(change.after, decimals);
  
  // Format address for display
  const shortAddress = change.address.length > 16 
    ? `${change.address.slice(0, 8)}...${change.address.slice(-6)}`
    : change.address;

  // Show before/after if available and non-zero
  const showBeforeAfter = change.before !== '0' || change.after !== '0';

  return (
    <div className="p-3 bg-black/30 rounded-lg">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-sm font-bold">
            {change.symbol?.[0] || '?'}
          </div>
          <div>
            <p className="text-sm font-medium text-white">{change.symbol || change.token}</p>
            <p className="text-xs text-zinc-500 font-mono">{shortAddress}</p>
          </div>
        </div>
        <div className={`text-right ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
          <p className="text-sm font-bold font-mono">{displayDiff}</p>
          <p className="text-xs text-zinc-600">{change.symbol || ''}</p>
        </div>
      </div>
      
      {showBeforeAfter && (
        <div className="mt-2 pt-2 border-t border-zinc-800/50 flex justify-between text-xs text-zinc-500 font-mono">
          <div>
            <span className="text-zinc-600">Before: </span>
            <span>{formattedBefore}</span>
          </div>
          <div>
            <span className="text-zinc-600">After: </span>
            <span>{formattedAfter}</span>
          </div>
        </div>
      )}
    </div>
  );
}
