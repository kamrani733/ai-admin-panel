import { render, screen } from '@testing-library/react';
import UserStatusBadge from './UserStatusBadge';

// Mock the USER_STATUS_COLORS constant
jest.mock('@/core/constants/user', () => ({
  USER_STATUS_COLORS: {
    VERIFIED: { bg: 'bg-green-100', text: 'text-green-800' },
    UNVERIFIED: { bg: 'bg-red-100', text: 'text-red-800' },
    BLOCKED: { bg: 'bg-gray-100', text: 'text-gray-800' },
  },
}));

describe('UserStatusBadge Component', () => {
  test('renders Verified badge when isVerified is true', () => {
    render(<UserStatusBadge isVerified={true} />);
    expect(screen.getByText('Verified')).toBeInTheDocument();
    expect(screen.getByTestId('check-circle')).toBeInTheDocument();
  });

  test('renders Unverified badge when isVerified is false', () => {
    render(<UserStatusBadge isVerified={false} />);
    expect(screen.getByText('Unverified')).toBeInTheDocument();
    expect(screen.getByTestId('x-circle')).toBeInTheDocument();
  });

  test('renders Blocked badge when isBlocked is true', () => {
    render(<UserStatusBadge isVerified={false} isBlocked={true} />);
    expect(screen.getByText('Blocked')).toBeInTheDocument();
    expect(screen.getByTestId('shield-off')).toBeInTheDocument();
  });

  test('applies correct size class for md', () => {
    render(<UserStatusBadge isVerified={true} size="md" />);
    const badge = screen.getByText('Verified').closest('div');
    expect(badge).toHaveAttribute('class', expect.stringContaining('text-sm'));
  });
});