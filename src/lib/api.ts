import type { SimulateRequest, SimulateResult } from '@/types';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

/**
 * Simulate a transaction via the backend API.
 */
export async function simulateTransaction(request: SimulateRequest): Promise<SimulateResult> {
  const response = await fetch(`${API_BASE}/api/simulate`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: response.statusText }));
    return {
      success: false,
      error: error.error || `Request failed: ${response.status}`,
      balanceChanges: [],
    };
  }

  return response.json();
}

/**
 * Get supported chains from the backend.
 */
export async function getSupportedChains(): Promise<string[]> {
  const response = await fetch(`${API_BASE}/api/simulate/chains`);
  if (!response.ok) {
    return [];
  }
  const data = await response.json();
  return data.chains || [];
}

/**
 * Get networks for a specific chain.
 */
export async function getNetworks(chain: string): Promise<string[]> {
  const response = await fetch(`${API_BASE}/api/simulate/networks/${chain}`);
  if (!response.ok) {
    return [];
  }
  const data = await response.json();
  return data.networks || [];
}
