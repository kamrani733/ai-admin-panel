export interface WalletData {
  id: string;
  title: string;
  network: string;
  mnemonic: string;
  mainAddress: string;
  createdAt: string;
  updatedAt: string;
}

export interface WalletResponse {
  success: boolean;
  data: WalletData[];
  message: string;
  code: number;
}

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

export interface SingleWalletResponse {
  success: boolean;
  data: WalletData;
  message: string;
  code: number;
}

export interface DeleteWalletResponse {
  success: boolean;
  message: string;
  code: number;
}
