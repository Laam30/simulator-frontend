'use client';

import { useState, useCallback } from 'react';
import { simulateTransaction } from '@/lib/api';
import type { ChainType, SimulateResult } from '@/types';

interface UseSimulateOptions {
  chain: ChainType;
  network: string;
}

interface UseSimulateReturn {
  result: SimulateResult | null;
  isLoading: boolean;
  error: string | null;
  simulate: (rawTransaction: string) => Promise<void>;
  reset: () => void;
}

/**
 * Hook for simulating transactions.
 */
export function useSimulate({ chain, network }: UseSimulateOptions): UseSimulateReturn {
  const [result, setResult] = useState<SimulateResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const simulate = useCallback(async (rawTransaction: string) => {
    if (!rawTransaction.trim()) {
      setError('Please enter a transaction');
      return;
    }

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await simulateTransaction({
        chain,
        network,
        rawTransaction: rawTransaction.trim(),
      });
      setResult(response);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Simulation failed');
    } finally {
      setIsLoading(false);
    }
  }, [chain, network]);

  const reset = useCallback(() => {
    setResult(null);
    setError(null);
  }, []);

  return { result, isLoading, error, simulate, reset };
}
