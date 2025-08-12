import React from 'react';
import { render, screen } from '@testing-library/react';
import WalletStats from '../WalletStats';

describe('WalletStats', () => {
  const defaultProps = {
    totalWallets: 10,
    networksCount: 3,
    filteredCount: 8
  };

  it('renders all stat cards with correct labels', () => {
    render(<WalletStats {...defaultProps} />);

    expect(screen.getByText('Total Wallets')).toBeInTheDocument();
    expect(screen.getByText('Networks')).toBeInTheDocument();
    expect(screen.getByText('Filtered Results')).toBeInTheDocument();
  });

  it('displays correct total wallets count', () => {
    render(<WalletStats {...defaultProps} />);

    expect(screen.getByText('10')).toBeInTheDocument();
  });

  it('displays correct networks count', () => {
    render(<WalletStats {...defaultProps} />);

    expect(screen.getByText('3')).toBeInTheDocument();
  });

  it('displays correct filtered count', () => {
    render(<WalletStats {...defaultProps} />);

    expect(screen.getByText('8')).toBeInTheDocument();
  });

  it('renders with zero values', () => {
    render(
      <WalletStats
        totalWallets={0}
        networksCount={0}
        filteredCount={0}
      />
    );

    const zeroElements = screen.getAllByText('0');
    expect(zeroElements).toHaveLength(3);
  });

  it('renders with large numbers', () => {
    render(
      <WalletStats
        totalWallets={1000}
        networksCount={50}
        filteredCount={999}
      />
    );

    expect(screen.getByText('1000')).toBeInTheDocument();
    expect(screen.getByText('50')).toBeInTheDocument();
    expect(screen.getByText('999')).toBeInTheDocument();
  });

  it('renders all required icons', () => {
    render(<WalletStats {...defaultProps} />);

    expect(screen.getByTestId('grid-icon')).toBeInTheDocument();
    expect(screen.getByTestId('list-icon')).toBeInTheDocument();
    expect(screen.getByTestId('filter-icon')).toBeInTheDocument();
  });
});