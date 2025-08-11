import { render, screen, fireEvent } from '@testing-library/react';
import UserCard from './UserCard';

jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: jest.fn(),
  }),
}));

jest.mock('date-fns', () => ({
  format: jest.fn(() => 'Aug 01, 2025'),
}));

describe('UserCard Component', () => {
  const mockUser = {
    id: '1',
    firstName: 'John',
    lastName: 'Doe',
    email: 'test@example.com',
    signupMethod: 1,
    accountVerified: true,
    isBlocked: false,
    createdAt: '2025-08-01T00:00:00Z',
    phone: '1234567890',
    country: 'USA',
    city: 'New York',
    postalCode: null,
    language: null,
    tradeMethod: null,
    timeframe: null,
    tradeLevel: null,
    taxId: null,
    blocked: false,
    updatedAt: '2025-08-01T00:00:00Z',
    activePlan: null,
    devices: [],
  };

  const mockOnBlock = jest.fn();
  const mockOnUnblock = jest.fn();

  test('renders user details', () => {
    render(<UserCard user={mockUser} onBlock={mockOnBlock} onUnblock={mockOnUnblock} />);
    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('test@example.com')).toBeInTheDocument();
    expect(screen.getByText('Aug 01, 2025')).toBeInTheDocument();
  });
});