import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import WalletContent from '../WalletContent';
import { WalletData } from '@/core/types/wallet.types';

// Mock child components
jest.mock('../WalletCard', () => {
  return function MockWalletCard({ wallet }: { wallet: WalletData }) {
    return <div data-testid={`wallet-card-${wallet.id}`}>{wallet.title}</div>;
  };
});

jest.mock('../WalletTable', () => {
  return function MockWalletTable({ wallets }: { wallets: WalletData[] }) {
    return (
      <div data-testid="wallet-table">
        {wallets.map(wallet => (
          <div key={wallet.id} data-testid={`wallet-row-${wallet.id}`}>
            {wallet.title}
          </div>
        ))}
      </div>
    );
  };
});

describe('WalletContent', () => {
  const mockWallets: WalletData[] = [
    {
      id: '1',
      title: 'Wallet 1',
      network: 'ethereum',
      mnemonic: 'test mnemonic 1',
      mainAddress: '0x123',
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z'
    },
    {
      id: '2',
      title: 'Wallet 2',
      network: 'bitcoin',
      mnemonic: 'test mnemonic 2',
      mainAddress: '0x456',
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z'
    }
  ];

  const mockProps = {
    onCopy: jest.fn(),
    onEdit: jest.fn(),
    onDelete: jest.fn(),
    onAddWallet: jest.fn()
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('when wallets array is empty', () => {
    it('renders empty state with message', () => {
      render(
        <WalletContent
          wallets={[]}
          viewMode="grid"
          {...mockProps}
        />
      );

      expect(screen.getByText('No Wallets Found')).toBeInTheDocument();
      expect(screen.getByText('Get started by creating your first wallet to manage your cryptocurrency assets.')).toBeInTheDocument();
    });

    it('renders create first wallet button', () => {
      render(
        <WalletContent
          wallets={[]}
          viewMode="grid"
          {...mockProps}
        />
      );

      expect(screen.getByText('Create Your First Wallet')).toBeInTheDocument();
    });

    it('calls onAddWallet when create button is clicked', () => {
      render(
        <WalletContent
          wallets={[]}
          viewMode="grid"
          {...mockProps}
        />
      );

      const createButton = screen.getByText('Create Your First Wallet');
      fireEvent.click(createButton);

      expect(mockProps.onAddWallet).toHaveBeenCalledTimes(1);
    });
  });

  describe('when wallets exist', () => {
    it('renders wallet cards in grid view mode', () => {
      render(
        <WalletContent
          wallets={mockWallets}
          viewMode="grid"
          {...mockProps}
        />
      );

      expect(screen.getByTestId('wallet-card-1')).toBeInTheDocument();
      expect(screen.getByTestId('wallet-card-2')).toBeInTheDocument();
      expect(screen.queryByTestId('wallet-table')).not.toBeInTheDocument();
    });

    it('renders wallet table in table view mode', () => {
      render(
        <WalletContent
          wallets={mockWallets}
          viewMode="table"
          {...mockProps}
        />
      );

      expect(screen.getByTestId('wallet-table')).toBeInTheDocument();
      expect(screen.getByTestId('wallet-row-1')).toBeInTheDocument();
      expect(screen.getByTestId('wallet-row-2')).toBeInTheDocument();
      expect(screen.queryByTestId('wallet-card-1')).not.toBeInTheDocument();
    });

    it('does not render empty state when wallets exist', () => {
      render(
        <WalletContent
          wallets={mockWallets}
          viewMode="grid"
          {...mockProps}
        />
      );

      expect(screen.queryByText('No Wallets Found')).not.toBeInTheDocument();
      expect(screen.queryByText('Create Your First Wallet')).not.toBeInTheDocument();
    });
  });
});