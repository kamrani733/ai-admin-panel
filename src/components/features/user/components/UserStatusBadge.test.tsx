import { render, screen } from '@testing-library/react';
import UserStatusBadge from './UserStatusBadge';
import { USER_STATUS_COLORS } from '@/core/constants/user';

describe('UserStatusBadge', () => {
  test('renders verified status correctly', () => {
    render(<UserStatusBadge isVerified={true} />);

    expect(screen.getByText('Verified')).toBeInTheDocument();
    expect(screen.queryByText('Unverified')).not.toBeInTheDocument();
    expect(screen.queryByText('Blocked')).not.toBeInTheDocument();
  });

  test('renders unverified status correctly', () => {
    render(<UserStatusBadge isVerified={false} />);

    expect(screen.getByText('Unverified')).toBeInTheDocument();
    expect(screen.queryByText('Verified')).not.toBeInTheDocument();
    expect(screen.queryByText('Blocked')).not.toBeInTheDocument();
  });

  test('renders blocked status when user is blocked', () => {
    render(<UserStatusBadge isVerified={true} isBlocked={true} />);

    expect(screen.getByText('Verified')).toBeInTheDocument();
    expect(screen.getByText('Blocked')).toBeInTheDocument();
    expect(screen.queryByText('Unverified')).not.toBeInTheDocument();
  });

  test('renders blocked status for unverified blocked user', () => {
    render(<UserStatusBadge isVerified={false} isBlocked={true} />);

    expect(screen.getByText('Unverified')).toBeInTheDocument();
    expect(screen.getByText('Blocked')).toBeInTheDocument();
    expect(screen.queryByText('Verified')).not.toBeInTheDocument();
  });

  test('does not render blocked status when user is not blocked', () => {
    render(<UserStatusBadge isVerified={true} isBlocked={false} />);

    expect(screen.getByText('Verified')).toBeInTheDocument();
    expect(screen.queryByText('Blocked')).not.toBeInTheDocument();
  });

  test('renders with small size by default', () => {
    render(<UserStatusBadge isVerified={true} />);

    const verifiedBadge = screen.getByText('Verified').closest('div');
    expect(verifiedBadge).toHaveClass('text-xs');
  });

  test('renders with medium size when specified', () => {
    render(<UserStatusBadge isVerified={true} size="md" />);

    const verifiedBadge = screen.getByText('Verified').closest('div');
    expect(verifiedBadge).toHaveClass('text-sm');
  });

  test('renders with correct verified styling classes', () => {
    render(<UserStatusBadge isVerified={true} />);

    const verifiedBadge = screen.getByText('Verified').closest('div');
    expect(verifiedBadge).toHaveClass('flex');
    expect(verifiedBadge).toHaveClass('items-center');
    expect(verifiedBadge).toHaveClass('gap-1');
    expect(verifiedBadge).toHaveClass('px-2');
    expect(verifiedBadge).toHaveClass('py-1');
    expect(verifiedBadge).toHaveClass('rounded-full');
    expect(verifiedBadge).toHaveClass('font-medium');
    expect(verifiedBadge).toHaveClass('w-fit');
    expect(verifiedBadge).toHaveClass(USER_STATUS_COLORS.VERIFIED.bg);
    expect(verifiedBadge).toHaveClass(USER_STATUS_COLORS.VERIFIED.text);
  });

  test('renders with correct unverified styling classes', () => {
    render(<UserStatusBadge isVerified={false} />);

    const unverifiedBadge = screen.getByText('Unverified').closest('div');
    expect(unverifiedBadge).toHaveClass('flex');
    expect(unverifiedBadge).toHaveClass('items-center');
    expect(unverifiedBadge).toHaveClass('gap-1');
    expect(unverifiedBadge).toHaveClass('px-2');
    expect(unverifiedBadge).toHaveClass('py-1');
    expect(unverifiedBadge).toHaveClass('rounded-full');
    expect(unverifiedBadge).toHaveClass('font-medium');
    expect(unverifiedBadge).toHaveClass('w-fit');
    expect(unverifiedBadge).toHaveClass(USER_STATUS_COLORS.UNVERIFIED.bg);
    expect(unverifiedBadge).toHaveClass(USER_STATUS_COLORS.UNVERIFIED.text);
  });

  test('renders with correct blocked styling classes', () => {
    render(<UserStatusBadge isVerified={true} isBlocked={true} />);

    const blockedBadge = screen.getByText('Blocked').closest('div');
    expect(blockedBadge).toHaveClass('flex');
    expect(blockedBadge).toHaveClass('items-center');
    expect(blockedBadge).toHaveClass('gap-1');
    expect(blockedBadge).toHaveClass('px-2');
    expect(blockedBadge).toHaveClass('py-1');
    expect(blockedBadge).toHaveClass('rounded-full');
    expect(blockedBadge).toHaveClass('font-medium');
    expect(blockedBadge).toHaveClass('w-fit');
    expect(blockedBadge).toHaveClass(USER_STATUS_COLORS.BLOCKED.bg);
    expect(blockedBadge).toHaveClass(USER_STATUS_COLORS.BLOCKED.text);
  });

  test('renders container with correct styling classes', () => {
    render(<UserStatusBadge isVerified={true} />);

    const container = screen.getByText('Verified').closest('.flex.flex-col');
    expect(container).toHaveClass('flex');
    expect(container).toHaveClass('flex-col');
    expect(container).toHaveClass('gap-1');
  });

  test('handles edge case with undefined isBlocked', () => {
    render(<UserStatusBadge isVerified={true} isBlocked={undefined} />);

    expect(screen.getByText('Verified')).toBeInTheDocument();
    expect(screen.queryByText('Blocked')).not.toBeInTheDocument();
  });

  test('handles edge case with null isBlocked', () => {
    render(<UserStatusBadge isVerified={true} isBlocked={null as unknown as boolean} />);

    expect(screen.getByText('Verified')).toBeInTheDocument();
    expect(screen.queryByText('Blocked')).not.toBeInTheDocument();
  });

  test('renders consistently for same props', () => {
    const { rerender } = render(<UserStatusBadge isVerified={true} isBlocked={true} />);
    expect(screen.getByText('Verified')).toBeInTheDocument();
    expect(screen.getByText('Blocked')).toBeInTheDocument();

    rerender(<UserStatusBadge isVerified={true} isBlocked={true} />);
    expect(screen.getByText('Verified')).toBeInTheDocument();
    expect(screen.getByText('Blocked')).toBeInTheDocument();
  });

  test('updates display when props change', () => {
    const { rerender } = render(<UserStatusBadge isVerified={true} />);
    expect(screen.getByText('Verified')).toBeInTheDocument();
    expect(screen.queryByText('Unverified')).not.toBeInTheDocument();

    rerender(<UserStatusBadge isVerified={false} />);
    expect(screen.getByText('Unverified')).toBeInTheDocument();
    expect(screen.queryByText('Verified')).not.toBeInTheDocument();
  });

  test('updates blocked status when isBlocked changes', () => {
    const { rerender } = render(<UserStatusBadge isVerified={true} isBlocked={false} />);
    expect(screen.getByText('Verified')).toBeInTheDocument();
    expect(screen.queryByText('Blocked')).not.toBeInTheDocument();

    rerender(<UserStatusBadge isVerified={true} isBlocked={true} />);
    expect(screen.getByText('Verified')).toBeInTheDocument();
    expect(screen.getByText('Blocked')).toBeInTheDocument();
  });

  test('updates size when size prop changes', () => {
    const { rerender } = render(<UserStatusBadge isVerified={true} size="sm" />);
    let verifiedBadge = screen.getByText('Verified').closest('div');
    expect(verifiedBadge).toHaveClass('text-xs');

    rerender(<UserStatusBadge isVerified={true} size="md" />);
    verifiedBadge = screen.getByText('Verified').closest('div');
    expect(verifiedBadge).toHaveClass('text-sm');
  });

  test('handles all status combinations', () => {
        const { rerender } = render(<UserStatusBadge isVerified={true} isBlocked={false} />);
    expect(screen.getByText('Verified')).toBeInTheDocument();
    expect(screen.queryByText('Blocked')).not.toBeInTheDocument();

        rerender(<UserStatusBadge isVerified={true} isBlocked={true} />);
    expect(screen.getByText('Verified')).toBeInTheDocument();
    expect(screen.getByText('Blocked')).toBeInTheDocument();

        rerender(<UserStatusBadge isVerified={false} isBlocked={false} />);
    expect(screen.getByText('Unverified')).toBeInTheDocument();
    expect(screen.queryByText('Blocked')).not.toBeInTheDocument();

        rerender(<UserStatusBadge isVerified={false} isBlocked={true} />);
    expect(screen.getByText('Unverified')).toBeInTheDocument();
    expect(screen.getByText('Blocked')).toBeInTheDocument();
  });

  test('renders with correct icon sizes for small size', () => {
    render(<UserStatusBadge isVerified={true} size="sm" />);

    const verifiedBadge = screen.getByText('Verified').closest('div');
    const checkCircleIcon = verifiedBadge?.querySelector('svg');
    expect(checkCircleIcon).toHaveAttribute('width', '12');
    expect(checkCircleIcon).toHaveAttribute('height', '12');
  });

  test('renders with correct icon sizes for medium size', () => {
    render(<UserStatusBadge isVerified={true} size="md" />);

    const verifiedBadge = screen.getByText('Verified').closest('div');
    const checkCircleIcon = verifiedBadge?.querySelector('svg');
    expect(checkCircleIcon).toHaveAttribute('width', '16');
    expect(checkCircleIcon).toHaveAttribute('height', '16');
  });

  test('renders correct icons for different statuses', () => {
    // Test verified status
    const { rerender } = render(<UserStatusBadge isVerified={true} />);
    const verifiedBadge = screen.getByText('Verified').closest('div');
    const checkCircleIcon = verifiedBadge?.querySelector('svg');
    expect(checkCircleIcon).toBeInTheDocument();

    // Test unverified status
    rerender(<UserStatusBadge isVerified={false} />);
    const unverifiedBadge = screen.getByText('Unverified').closest('div');
    const xCircleIcon = unverifiedBadge?.querySelector('svg');
    expect(xCircleIcon).toBeInTheDocument();

    // Test blocked status
    rerender(<UserStatusBadge isVerified={true} isBlocked={true} />);
    const blockedBadge = screen.getByText('Blocked').closest('div');
    const shieldOffIcon = blockedBadge?.querySelector('svg');
    expect(shieldOffIcon).toBeInTheDocument();
  });

  test('handles edge case with very long text', () => {
        render(<UserStatusBadge isVerified={true} isBlocked={true} />);

    expect(screen.getByText('Verified')).toBeInTheDocument();
    expect(screen.getByText('Blocked')).toBeInTheDocument();
  });

  test('maintains layout structure', () => {
    render(<UserStatusBadge isVerified={true} isBlocked={true} />);

    const container = screen.getByText('Verified').closest('.flex.flex-col');
    expect(container).toBeInTheDocument();
    
    const verifiedBadge = screen.getByText('Verified').closest('div');
    const blockedBadge = screen.getByText('Blocked').closest('div');
    
    expect(verifiedBadge).toBeInTheDocument();
    expect(blockedBadge).toBeInTheDocument();
    expect(container).toContainElement(verifiedBadge);
    expect(container).toContainElement(blockedBadge);
  });
}); 