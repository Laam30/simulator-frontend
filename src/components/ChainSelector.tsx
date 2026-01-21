'use client';

import { CHAINS, type ChainInfo, type ChainType } from '@/types';

interface ChainSelectorProps {
  selected: ChainType;
  onSelect: (chain: ChainType) => void;
}

/**
 * Chain selection component with visual cards.
 */
export function ChainSelector({ selected, onSelect }: ChainSelectorProps) {
  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-zinc-400 uppercase tracking-wider">
        Select Chain
      </label>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {CHAINS.map((chain) => (
          <ChainCard
            key={chain.id}
            chain={chain}
            isSelected={selected === chain.id}
            onClick={() => onSelect(chain.id)}
          />
        ))}
      </div>
    </div>
  );
}

interface ChainCardProps {
  chain: ChainInfo;
  isSelected: boolean;
  onClick: () => void;
}

function ChainCard({ chain, isSelected, onClick }: ChainCardProps) {
  return (
    <button
      onClick={onClick}
      className={`
        relative p-4 rounded-xl border transition-all duration-200
        flex flex-col items-center gap-2 group
        ${isSelected 
          ? 'border-cyber-500 bg-cyber-500/10 shadow-lg shadow-cyber-500/20' 
          : 'border-zinc-800 bg-zinc-900/50 hover:border-zinc-700 hover:bg-zinc-800/50'
        }
      `}
      style={{
        '--chain-color': chain.color,
      } as React.CSSProperties}
    >
      <span 
        className="text-3xl transition-transform group-hover:scale-110"
        style={{ filter: isSelected ? `drop-shadow(0 0 8px ${chain.color})` : undefined }}
      >
        {chain.icon}
      </span>
      <span className={`font-medium ${isSelected ? 'text-white' : 'text-zinc-400'}`}>
        {chain.name}
      </span>
      {isSelected && (
        <div 
          className="absolute inset-0 rounded-xl opacity-20 pointer-events-none"
          style={{ 
            background: `radial-gradient(circle at center, ${chain.color} 0%, transparent 70%)` 
          }}
        />
      )}
    </button>
  );
}
