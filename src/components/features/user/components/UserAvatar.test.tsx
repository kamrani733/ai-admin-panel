import { render, screen } from '@testing-library/react';
import UserAvatar from './UserAvatar';

describe('UserAvatar Component', () => {
  test('renders with firstName initial', () => {
    render(<UserAvatar firstName="John" email="john@example.com" />);
    expect(screen.getByText('J')).toBeInTheDocument();
  });

  test('renders with email initial when firstName is missing', () => {
    render(<UserAvatar email="alice@example.com" />);
    expect(screen.getByText('A')).toBeInTheDocument();
  });

  test('renders default initial when both firstName and email are missing', () => {
    render(<UserAvatar email="" />);
    expect(screen.getByText('U')).toBeInTheDocument();
  });

  test('applies correct size class for lg', () => {
    render(<UserAvatar firstName="John" email="john@example.com" size="lg" />);
    const avatarContainer = screen.getByText('J');
    expect(avatarContainer).toHaveAttribute('class', expect.stringContaining('w-16 h-16 text-xl'));
  });
});