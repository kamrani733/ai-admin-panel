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

  test('renders blocked status when isBlocked is true', () => {
    render(<UserStatusBadge isVerified={true} isBlocked={true} />);

    expect(screen.getByText('Verified')).toBeInTheDocument();
    expect(screen.getByText('Blocked')).toBeInTheDocument();
  });

  test('does not render blocked status when isBlocked is false', () => {
    render(<UserStatusBadge isVerified={false} isBlocked={false} />);

    expect(screen.getByText('Unverified')).toBeInTheDocument();
    expect(screen.queryByText('Blocked')).not.toBeInTheDocument();
  });

  test('does not render blocked status when isBlocked is undefined', () => {
    render(<UserStatusBadge isVerified={false} />);

    expect(screen.getByText('Unverified')).toBeInTheDocument();
    expect(screen.queryByText('Blocked')).not.toBeInTheDocument();
  });

  test('renders with small size by default', () => {
    render(<UserStatusBadge isVerified={true} />);

    const verifiedBadge = screen.getByText('Verified').closest('div');
    expect(verifiedBadge).toHaveClass('text-xs');
  });

  test('renders with small size when specified', () => {
    render(<UserStatusBadge isVerified={true} size="sm" />);

    const verifiedBadge = screen.getByText('Verified').closest('div');
    expect(verifiedBadge).toHaveClass('text-xs');
  });

  test('renders with medium size when specified', () => {
    render(<UserStatusBadge isVerified={true} size="md" />);

    const verifiedBadge = screen.getByText('Verified').closest('div');
    expect(verifiedBadge).toHaveClass('text-sm');
  });

  test('renders with correct styling classes for verified status', () => {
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

  test('renders with correct styling classes for unverified status', () => {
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

  test('renders with correct styling classes for blocked status', () => {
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

  test('handles verified and blocked combination', () => {
    render(<UserStatusBadge isVerified={true} isBlocked={true} />);

    expect(screen.getByText('Verified')).toBeInTheDocument();
    expect(screen.getByText('Blocked')).toBeInTheDocument();
    expect(screen.queryByText('Unverified')).not.toBeInTheDocument();
  });

  test('handles unverified and blocked combination', () => {
    render(<UserStatusBadge isVerified={false} isBlocked={true} />);

    expect(screen.getByText('Unverified')).toBeInTheDocument();
    expect(screen.getByText('Blocked')).toBeInTheDocument();
    expect(screen.queryByText('Verified')).not.toBeInTheDocument();
  });

  test('renders consistently for same props', () => {
    const { rerender } = render(<UserStatusBadge isVerified={true} />);
    expect(screen.getByText('Verified')).toBeInTheDocument();

    rerender(<UserStatusBadge isVerified={true} />);
    expect(screen.getByText('Verified')).toBeInTheDocument();
  });

  test('renders different statuses correctly', () => {
    const { rerender } = render(<UserStatusBadge isVerified={true} />);
    expect(screen.getByText('Verified')).toBeInTheDocument();
    expect(screen.queryByText('Unverified')).not.toBeInTheDocument();

    rerender(<UserStatusBadge isVerified={false} />);
    expect(screen.getByText('Unverified')).toBeInTheDocument();
    expect(screen.queryByText('Verified')).not.toBeInTheDocument();
  });

  test('renders different sizes correctly', () => {
    const { rerender } = render(<UserStatusBadge isVerified={true} size="sm" />);
    let verifiedBadge = screen.getByText('Verified').closest('div');
    expect(verifiedBadge).toHaveClass('text-xs');

    rerender(<UserStatusBadge isVerified={true} size="md" />);
    verifiedBadge = screen.getByText('Verified').closest('div');
    expect(verifiedBadge).toHaveClass('text-sm');
  });

  test('handles edge case with null isBlocked', () => {
    render(<UserStatusBadge isVerified={true} isBlocked={null as unknown as boolean} />);

    expect(screen.getByText('Verified')).toBeInTheDocument();
    expect(screen.queryByText('Blocked')).not.toBeInTheDocument();
  });

  test('handles edge case with undefined isBlocked', () => {
    render(<UserStatusBadge isVerified={true} isBlocked={undefined} />);

    expect(screen.getByText('Verified')).toBeInTheDocument();
    expect(screen.queryByText('Blocked')).not.toBeInTheDocument();
  });

  test('handles edge case with null isVerified', () => {
    render(<UserStatusBadge isVerified={null as unknown as boolean} />);

    expect(screen.getByText('Unverified')).toBeInTheDocument();
    expect(screen.queryByText('Verified')).not.toBeInTheDocument();
  });

  test('handles edge case with undefined isVerified', () => {
    render(<UserStatusBadge isVerified={undefined as unknown as boolean} />);

    expect(screen.getByText('Unverified')).toBeInTheDocument();
    expect(screen.queryByText('Verified')).not.toBeInTheDocument();
  });

  test('renders both badges when verified and blocked', () => {
    render(<UserStatusBadge isVerified={true} isBlocked={true} />);

    const container = screen.getByText('Verified').closest('.flex.flex-col');
    expect(container?.children.length).toBe(2);
  });

  test('renders single badge when not blocked', () => {
    render(<UserStatusBadge isVerified={true} isBlocked={false} />);

    const container = screen.getByText('Verified').closest('.flex.flex-col');
    expect(container?.children.length).toBe(1);
  });

  test('renders single badge when blocked is undefined', () => {
    render(<UserStatusBadge isVerified={true} />);

    const container = screen.getByText('Verified').closest('.flex.flex-col');
    expect(container?.children.length).toBe(1);
  });

  test('maintains selected status after re-render', () => {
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
}); 