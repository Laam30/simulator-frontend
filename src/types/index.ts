/** Supported blockchain types */
export type ChainType = 'evm' | 'solana' | 'tron' | 'sui';

/** Chain display information */
export interface ChainInfo {
  id: ChainType;
  name: string;
  icon: string;
  color: string;
  networks: NetworkInfo[];
}

/** Network display information */
export interface NetworkInfo {
  id: string;
  name: string;
  isTestnet?: boolean;
}

/** Request to simulate a transaction */
export interface SimulateRequest {
  chain: ChainType;
  network: string;
  rawTransaction?: string;
  transaction?: TransactionParams;
}

/** Parameters for building a transaction */
export interface TransactionParams {
  from: string;
  to: string;
  value?: string;
  data?: string;
  gasLimit?: string;
}

/** Balance change for a single address/token */
export interface BalanceChange {
  address: string;
  token: string;
  symbol?: string;
  decimals?: number;
  before: string;
  after: string;
  diff: string;
}

/** Log entry from transaction execution */
export interface LogEntry {
  address: string;
  topics: string[];
  data: string;
}

/** Result of transaction simulation */
export interface SimulateResult {
  success: boolean;
  error?: string;
  gasUsed?: string;
  balanceChanges: BalanceChange[];
  logs?: LogEntry[];
  returnData?: string;
  trace?: string;
}

/** Chain configurations for display */
export const CHAINS: ChainInfo[] = [
  {
    id: 'evm',
    name: 'EVM',
    icon: '⟠',
    color: '#627EEA',
    networks: [
      { id: 'ethereum', name: 'Ethereum' },
      { id: 'bsc', name: 'BNB Chain' },
      { id: 'polygon', name: 'Polygon' },
      { id: 'arbitrum', name: 'Arbitrum' },
      { id: 'base', name: 'Base' },
    ],
  },
  {
    id: 'solana',
    name: 'Solana',
    icon: '◎',
    color: '#14F195',
    networks: [
      { id: 'mainnet', name: 'Mainnet' },
      { id: 'devnet', name: 'Devnet', isTestnet: true },
    ],
  },
  {
    id: 'tron',
    name: 'Tron',
    icon: '⚡',
    color: '#FF0013',
    networks: [
      { id: 'mainnet', name: 'Mainnet' },
      { id: 'shasta', name: 'Shasta', isTestnet: true },
    ],
  },
  {
    id: 'sui',
    name: 'Sui',
    icon: '💧',
    color: '#4DA2FF',
    networks: [
      { id: 'mainnet', name: 'Mainnet' },
      { id: 'testnet', name: 'Testnet', isTestnet: true },
    ],
  },
];
