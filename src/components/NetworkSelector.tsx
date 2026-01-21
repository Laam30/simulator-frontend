'use client';

import { CHAINS, type ChainType } from '@/types';

interface NetworkSelectorProps {
  chain: ChainType;
  selected: string;
  onSelect: (network: string) => void;
}

/**
 * Network selection dropdown.
 */
export function NetworkSelector({ chain, selected, onSelect }: NetworkSelectorProps) {
  const chainInfo = CHAINS.find(c => c.id === chain);
  const networks = chainInfo?.networks || [];

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-zinc-400 uppercase tracking-wider">
        Network
      </label>
      <div className="relative">
        <select
          value={selected}
          onChange={(e) => onSelect(e.target.value)}
          className="
            w-full px-4 py-3 rounded-xl
            bg-zinc-900 border border-zinc-800
            text-white font-medium
            focus:outline-none focus:border-cyber-500 focus:ring-1 focus:ring-cyber-500
            appearance-none cursor-pointer
            transition-colors
          "
        >
          {networks.map((network) => (
            <option key={network.id} value={network.id}>
              {network.name} {network.isTestnet && '(Testnet)'}
            </option>
          ))}
        </select>
        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-500">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </div>
  );
}
