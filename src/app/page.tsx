'use client';

import { useState, useCallback } from 'react';
import { ChainSelector } from '@/components/ChainSelector';
import { NetworkSelector } from '@/components/NetworkSelector';
import { RawTxInput } from '@/components/RawTxInput';
import { TxBuilder } from '@/components/TxBuilder';
import { SimulateButton } from '@/components/SimulateButton';
import { ResultPanel } from '@/components/ResultPanel';
import { useSimulate } from '@/hooks/useSimulate';
import { CHAINS, type ChainType, type TransactionParams } from '@/types';
import { simulateTransaction } from '@/lib/api';
import type { SimulateResult } from '@/types';

type InputMode = 'raw' | 'builder';

export default function Home() {
  // Chain and network selection
  const [chain, setChain] = useState<ChainType>('evm');
  const [network, setNetwork] = useState('ethereum');
  
  // Input mode
  const [inputMode, setInputMode] = useState<InputMode>('raw');
  const [rawTx, setRawTx] = useState('');
  
  // Simulation state
  const { result, isLoading, error, simulate, reset } = useSimulate({ chain, network });
  
  // Builder simulation state (separate from raw tx)
  const [builderResult, setBuilderResult] = useState<SimulateResult | null>(null);
  const [builderLoading, setBuilderLoading] = useState(false);

  // Handle chain change - also update default network
  const handleChainChange = (newChain: ChainType) => {
    setChain(newChain);
    const chainInfo = CHAINS.find(c => c.id === newChain);
    if (chainInfo?.networks[0]) {
      setNetwork(chainInfo.networks[0].id);
    }
    reset();
    setBuilderResult(null);
  };

  // Handle raw transaction simulation
  const handleSimulate = useCallback(() => {
    simulate(rawTx);
  }, [simulate, rawTx]);

  // Handle builder simulation
  const handleBuilderSimulate = useCallback(async (params: TransactionParams) => {
    setBuilderLoading(true);
    setBuilderResult(null);
    try {
      const response = await simulateTransaction({
        chain,
        network,
        transaction: params,
      });
      setBuilderResult(response);
    } catch (err) {
      setBuilderResult({
        success: false,
        error: err instanceof Error ? err.message : 'Simulation failed',
        balanceChanges: [],
      });
    } finally {
      setBuilderLoading(false);
    }
  }, [chain, network]);

  const currentResult = inputMode === 'raw' ? result : builderResult;
  const currentLoading = inputMode === 'raw' ? isLoading : builderLoading;

  return (
    <main className="min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <header className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-display font-bold gradient-text">
            TX Simulator
          </h1>
          <p className="text-zinc-500 max-w-xl mx-auto">
            Simulate transactions across multiple chains before sending them on-chain.
            Check if your transaction will succeed and preview balance changes.
          </p>
        </header>

        {/* Main Card */}
        <div className="bg-zinc-900/80 backdrop-blur-sm border border-zinc-800 rounded-2xl p-6 md:p-8 space-y-6 shadow-2xl">
          {/* Chain Selection */}
          <ChainSelector selected={chain} onSelect={handleChainChange} />
          
          {/* Network Selection */}
          <NetworkSelector chain={chain} selected={network} onSelect={setNetwork} />
          
          {/* Input Mode Tabs */}
          <div className="flex gap-2 p-1 bg-zinc-800/50 rounded-xl">
            <button
              onClick={() => setInputMode('raw')}
              className={`
                flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all
                ${inputMode === 'raw' 
                  ? 'bg-cyber-600 text-white shadow-lg' 
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-700/50'
                }
              `}
            >
              Raw Transaction
            </button>
            <button
              onClick={() => setInputMode('builder')}
              className={`
                flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all
                ${inputMode === 'builder' 
                  ? 'bg-cyber-600 text-white shadow-lg' 
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-700/50'
                }
              `}
            >
              Build Transaction
            </button>
          </div>

          {/* Input Area */}
          {inputMode === 'raw' ? (
            <>
              <RawTxInput 
                chain={chain} 
                value={rawTx} 
                onChange={setRawTx}
                disabled={isLoading}
              />
              <SimulateButton 
                onClick={handleSimulate} 
                isLoading={isLoading}
                disabled={!rawTx.trim()}
              />
            </>
          ) : (
            <TxBuilder 
              chain={chain} 
              onBuild={handleBuilderSimulate}
              disabled={builderLoading}
            />
          )}

          {/* Error Display */}
          {error && (
            <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 animate-fade-in">
              <p className="font-medium">Error</p>
              <p className="text-sm mt-1 opacity-80">{error}</p>
            </div>
          )}
        </div>

        {/* Results */}
        {currentResult && (
          <div className="bg-zinc-900/80 backdrop-blur-sm border border-zinc-800 rounded-2xl p-6 md:p-8 shadow-2xl">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyber-500 animate-pulse" />
              Simulation Result
            </h2>
            <ResultPanel result={currentResult} />
          </div>
        )}

        {/* Footer */}
        <footer className="text-center text-zinc-600 text-sm">
          <p>
            Supports EVM (Ethereum, BSC, Polygon, Arbitrum, Base), Solana, Tron, and Sui
          </p>
        </footer>
      </div>
    </main>
  );
}
