'use client';

import { useState } from 'react';
import type { ChainType, TransactionParams } from '@/types';

interface TxBuilderProps {
  chain: ChainType;
  onBuild: (params: TransactionParams) => void;
  disabled?: boolean;
}

/**
 * Transaction builder form for constructing transactions visually.
 */
export function TxBuilder({ chain, onBuild, disabled }: TxBuilderProps) {
  const [params, setParams] = useState<TransactionParams>({
    from: '',
    to: '',
    value: '',
    data: '',
    gasLimit: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onBuild(params);
  };

  const updateField = (field: keyof TransactionParams, value: string) => {
    setParams(prev => ({ ...prev, [field]: value }));
  };

  // EVM-specific fields
  const isEvm = chain === 'evm';

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex items-center justify-between mb-2">
        <label className="block text-sm font-medium text-zinc-400 uppercase tracking-wider">
          Build Transaction
        </label>
        <span className="text-xs text-zinc-600">
          Fill in the parameters to construct a transaction
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* From Address */}
        <div className="space-y-2">
          <label className="block text-xs text-zinc-500">From Address</label>
          <input
            type="text"
            value={params.from}
            onChange={(e) => updateField('from', e.target.value)}
            placeholder={isEvm ? '0x...' : 'Sender address'}
            disabled={disabled}
            className="
              w-full px-4 py-3 rounded-xl
              bg-zinc-900 border border-zinc-800
              text-white font-mono text-sm
              placeholder:text-zinc-700
              focus:outline-none focus:border-cyber-500 focus:ring-1 focus:ring-cyber-500
              disabled:opacity-50
              transition-colors
            "
          />
        </div>

        {/* To Address */}
        <div className="space-y-2">
          <label className="block text-xs text-zinc-500">To Address</label>
          <input
            type="text"
            value={params.to}
            onChange={(e) => updateField('to', e.target.value)}
            placeholder={isEvm ? '0x...' : 'Recipient address'}
            disabled={disabled}
            className="
              w-full px-4 py-3 rounded-xl
              bg-zinc-900 border border-zinc-800
              text-white font-mono text-sm
              placeholder:text-zinc-700
              focus:outline-none focus:border-cyber-500 focus:ring-1 focus:ring-cyber-500
              disabled:opacity-50
              transition-colors
            "
          />
        </div>

        {/* Value */}
        <div className="space-y-2">
          <label className="block text-xs text-zinc-500">Value (in wei/lamports)</label>
          <input
            type="text"
            value={params.value}
            onChange={(e) => updateField('value', e.target.value)}
            placeholder="0"
            disabled={disabled}
            className="
              w-full px-4 py-3 rounded-xl
              bg-zinc-900 border border-zinc-800
              text-white font-mono text-sm
              placeholder:text-zinc-700
              focus:outline-none focus:border-cyber-500 focus:ring-1 focus:ring-cyber-500
              disabled:opacity-50
              transition-colors
            "
          />
        </div>

        {/* Gas Limit (EVM only) */}
        {isEvm && (
          <div className="space-y-2">
            <label className="block text-xs text-zinc-500">Gas Limit</label>
            <input
              type="text"
              value={params.gasLimit}
              onChange={(e) => updateField('gasLimit', e.target.value)}
              placeholder="21000"
              disabled={disabled}
              className="
                w-full px-4 py-3 rounded-xl
                bg-zinc-900 border border-zinc-800
                text-white font-mono text-sm
                placeholder:text-zinc-700
                focus:outline-none focus:border-cyber-500 focus:ring-1 focus:ring-cyber-500
                disabled:opacity-50
                transition-colors
              "
            />
          </div>
        )}
      </div>

      {/* Data (for contract calls) */}
      <div className="space-y-2">
        <label className="block text-xs text-zinc-500">Data (hex, for contract calls)</label>
        <textarea
          value={params.data}
          onChange={(e) => updateField('data', e.target.value)}
          placeholder={isEvm ? '0x...' : 'Transaction data'}
          disabled={disabled}
          rows={3}
          className="
            w-full px-4 py-3 rounded-xl
            bg-zinc-900 border border-zinc-800
            text-white font-mono text-sm
            placeholder:text-zinc-700
            focus:outline-none focus:border-cyber-500 focus:ring-1 focus:ring-cyber-500
            disabled:opacity-50
            transition-colors
          "
        />
      </div>

      <button
        type="submit"
        disabled={disabled || !params.from || !params.to}
        className="
          w-full py-3 px-4 rounded-xl
          bg-zinc-800 hover:bg-zinc-700
          disabled:bg-zinc-900 disabled:cursor-not-allowed disabled:text-zinc-600
          text-white font-medium
          transition-colors
          flex items-center justify-center gap-2
        "
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
        Build & Simulate
      </button>
    </form>
  );
}
