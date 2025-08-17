import { APIResponse } from '../common.types';

export interface WalletData {
  id: string;
  title: string;
  network: string;
  mnemonic: string;
  mainAddress: string;
  createdAt: string;
  updatedAt: string;
}

export type WalletResponse = APIResponse<WalletData[]>;

export type ViewMode = 'grid' | 'table';

export interface WalletCardProps {
  wallet: WalletData;
  onCopy?: (text: string, type: 'address' | 'mnemonic') => void;
  onEdit?: (wallet: WalletData) => void;
  onDelete?: (wallet: WalletData) => void;
}

export interface WalletTableProps {
  wallets: WalletData[];
  onCopy?: (text: string, type: 'address' | 'mnemonic') => void;
  onEdit?: (wallet: WalletData) => void;
  onDelete?: (wallet: WalletData) => void;
}

export interface WalletFilters {
  search: string;
  network: string;
}

// New types for CRUD operations
export interface CreateWalletRequest {
  title: string;
  network: string;
  mnemonic: string;
  mainAddress: string;
}

export interface UpdateWalletRequest {
  title: string;
  network: string;
  mnemonic: string;
  mainAddress: string;
}

export type SingleWalletResponse = APIResponse<WalletData>;
export type DeleteWalletResponse = APIResponse<null>;
