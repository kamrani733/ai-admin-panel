import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import WalletErrorState from '../WalletErrorState';

describe('WalletErrorState', () => {
  const mockOnRetry = jest.fn();
  const mockError = new Error('Test error message');

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders error state with title', () => {
    render(
      <WalletErrorState
        error={mockError}
        onRetry={mockOnRetry}
      />
    );

    expect(screen.getByText('Admin Wallet')).toBeInTheDocument();
    expect(screen.getByText('Error Loading Wallets')).toBeInTheDocument();
  });

  it('displays error message', () => {
    render(
      <WalletErrorState
        error={mockError}
        onRetry={mockOnRetry}
      />
    );

    expect(screen.getByText('Test error message')).toBeInTheDocument();
  });

  it('displays default error message when error message is empty', () => {
    const errorWithoutMessage = new Error('');
    render(
      <WalletErrorState
        error={errorWithoutMessage}
        onRetry={mockOnRetry}
      />
    );

    expect(screen.getByText('Failed to load wallet data')).toBeInTheDocument();
  });

  it('renders try again button', () => {
    render(
      <WalletErrorState
        error={mockError}
        onRetry={mockOnRetry}
      />
    );

    expect(screen.getByText('Try Again')).toBeInTheDocument();
  });

  it('calls onRetry when try again button is clicked', () => {
    render(
      <WalletErrorState
        error={mockError}
        onRetry={mockOnRetry}
      />
    );

    const tryAgainButton = screen.getByText('Try Again');
    fireEvent.click(tryAgainButton);

    expect(mockOnRetry).toHaveBeenCalledTimes(1);
  });

  it('renders refresh icon', () => {
    render(
      <WalletErrorState
        error={mockError}
        onRetry={mockOnRetry}
      />
    );

    expect(screen.getByTestId('refresh-icon')).toBeInTheDocument();
  });

  it('handles error without message property', () => {
    const errorWithoutMessage = {} as Error;
    render(
      <WalletErrorState
        error={errorWithoutMessage}
        onRetry={mockOnRetry}
      />
    );

    expect(screen.getByText('Failed to load wallet data')).toBeInTheDocument();
  });
});