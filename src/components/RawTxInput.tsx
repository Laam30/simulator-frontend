'use client';

import { useState } from 'react';
import type { ChainType } from '@/types';

interface RawTxInputProps {
  chain: ChainType;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

const PLACEHOLDERS: Record<ChainType, string> = {
  evm: '0x02f87001808459682f008459682f1082520894...',
  solana: 'Base58 or Base64 encoded transaction...',
  tron: '{"raw_data":{"contract":[...],...},"txID":"..."}',
  sui: 'Base64 encoded TransactionBlock...',
};

const FORMAT_HINTS: Record<ChainType, string> = {
  evm: 'Hex-encoded RLP transaction (with or without 0x prefix)',
  solana: 'Base58 or Base64 encoded signed/unsigned transaction',
  tron: 'JSON transaction object or hex-encoded transaction',
  sui: 'Base64 encoded BCS-serialized TransactionBlock',
};

/**
 * Raw transaction input textarea with chain-specific hints.
 */
export function RawTxInput({ chain, value, onChange, disabled }: RawTxInputProps) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="block text-sm font-medium text-zinc-400 uppercase tracking-wider">
          Raw Transaction
        </label>
        <span className="text-xs text-zinc-600">
          {FORMAT_HINTS[chain]}
        </span>
      </div>
      <div className={`
        relative rounded-xl overflow-hidden transition-all duration-200
        ${isFocused ? 'ring-2 ring-cyber-500/50' : ''}
      `}>
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          disabled={disabled}
          placeholder={PLACEHOLDERS[chain]}
          rows={6}
          className="
            w-full px-4 py-3
            bg-zinc-900 border border-zinc-800
            text-white font-mono text-sm
            placeholder:text-zinc-700
            focus:outline-none focus:border-cyber-500
            disabled:opacity-50 disabled:cursor-not-allowed
            rounded-xl
            transition-colors
          "
          spellCheck={false}
        />
        {value && (
          <button
            onClick={() => onChange('')}
            className="
              absolute top-3 right-3
              p-1.5 rounded-lg
              text-zinc-600 hover:text-zinc-400
              hover:bg-zinc-800
              transition-colors
            "
            title="Clear"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>
      <div className="flex items-center gap-4 text-xs text-zinc-600">
        <span>{value.length} characters</span>
        {value && (
          <button
            onClick={() => navigator.clipboard.writeText(value)}
            className="hover:text-zinc-400 transition-colors"
          >
            Copy to clipboard
          </button>
        )}
      </div>
    </div>
  );
}
