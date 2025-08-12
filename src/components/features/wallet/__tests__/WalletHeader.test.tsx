import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import WalletHeader from '../WalletHeader';

describe('WalletHeader', () => {
  const mockOnRefresh = jest.fn();
  const mockOnAddWallet = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders wallet header with title and description', () => {
    render(
      <WalletHeader
        onRefresh={mockOnRefresh}
        onAddWallet={mockOnAddWallet}
        isRefetching={false}
      />
    );

    expect(screen.getByText('Admin Wallet')).toBeInTheDocument();
    expect(screen.getByText('Manage and monitor your cryptocurrency wallets')).toBeInTheDocument();
  });

  it('renders refresh and add wallet buttons', () => {
    render(
      <WalletHeader
        onRefresh={mockOnRefresh}
        onAddWallet={mockOnAddWallet}
        isRefetching={false}
      />
    );

    expect(screen.getByText('Refresh')).toBeInTheDocument();
    expect(screen.getByText('Add Wallet')).toBeInTheDocument();
  });

  it('calls onRefresh when refresh button is clicked', () => {
    render(
      <WalletHeader
        onRefresh={mockOnRefresh}
        onAddWallet={mockOnAddWallet}
        isRefetching={false}
      />
    );

    const refreshButton = screen.getByText('Refresh');
    fireEvent.click(refreshButton);

    expect(mockOnRefresh).toHaveBeenCalledTimes(1);
  });

  it('calls onAddWallet when add wallet button is clicked', () => {
    render(
      <WalletHeader
        onRefresh={mockOnRefresh}
        onAddWallet={mockOnAddWallet}
        isRefetching={false}
      />
    );

    const addButton = screen.getByText('Add Wallet');
    fireEvent.click(addButton);

    expect(mockOnAddWallet).toHaveBeenCalledTimes(1);
  });

  it('disables refresh button when isRefetching is true', () => {
    render(
      <WalletHeader
        onRefresh={mockOnRefresh}
        onAddWallet={mockOnAddWallet}
        isRefetching={true}
      />
    );

    const refreshButton = screen.getByText('Refresh');
    expect(refreshButton).toBeDisabled();
  });

  it('enables refresh button when isRefetching is false', () => {
    render(
      <WalletHeader
        onRefresh={mockOnRefresh}
        onAddWallet={mockOnAddWallet}
        isRefetching={false}
      />
    );

    const refreshButton = screen.getByText('Refresh');
    expect(refreshButton).not.toBeDisabled();
  });
});