import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { toast } from 'sonner';
import UsersPage from './page';
import { useUsers, useBlockUser, useUnblockUser } from '@/core/hook/user/useUsers';
import { useUsersPageState } from '@/core/hook/user/useUsersPageState';
import { useDebounce } from '@/lib/use-debounce';
import { USER_PAGINATION, USER_FILTER_OPTIONS } from '@/core/constants/user';
import { UserData } from '@/core/types/user.types';

// Mock dependencies with TypeScript types
jest.mock('sonner', () => ({
  toast: {
    success: jest.fn(),
  },
}));

jest.mock('@/core/hook/user/useUsers', () => ({
  useUsers: jest.fn(),
  useBlockUser: jest.fn(),
  useUnblockUser: jest.fn(),
}));

jest.mock('@/core/hook/user/useUsersPageState', () => ({
  useUsersPageState: jest.fn(),
}));

jest.mock('@/lib/use-debounce', () => ({
  useDebounce: jest.fn((value: string) => value),
}));

describe('UsersPage', () => {
  const mockUsersData = {
    data: {
      items: [
        {
          id: '1',
          firstName: 'John',
          lastName: 'Doe',
          email: 'john.doe@example.com',
          accountVerified: true,
          isBlocked: false,
          blocked: false,
          createdAt: '2023-01-01T00:00:00Z',
          updatedAt: '2023-01-01T00:00:00Z',
          signupMethod: 1,
          phone: '+1234567890',
          country: 'USA',
          city: 'New York',
          postalCode: '12345',
          language: 'en',
          tradeMethod: 'manual',
          timeframe: 'daily',
          tradeLevel: 'beginner',
          taxId: '123456789',
          activePlan: null,
          devices: [],
        },
        {
          id: '2',
          firstName: 'Jane',
          lastName: 'Smith',
          email: 'jane.smith@example.com',
          accountVerified: false,
          isBlocked: true,
          blocked: true,
          createdAt: '2023-02-01T00:00:00Z',
          updatedAt: '2023-02-01T00:00:00Z',
          signupMethod: 2,
          phone: '+0987654321',
          country: 'Canada',
          city: 'Toronto',
          postalCode: 'M5V 3A8',
          language: 'en',
          tradeMethod: 'automated',
          timeframe: 'weekly',
          tradeLevel: 'intermediate',
          taxId: '987654321',
          activePlan: null,
          devices: [],
        },
      ] as UserData[],
      meta: {
        totalItems: 2,
        totalPages: 1,
      },
    },
  };

  const mockState = {
    state: {
      viewMode: 'grid' as const,
      filters: {
        search: '',
        accountVerified: USER_FILTER_OPTIONS.ACCOUNT_VERIFIED.ALL,
        isBlocked: USER_FILTER_OPTIONS.BLOCK_STATUS.ALL,
      },
      currentPage: 1,
    },
    actions: {
      setViewMode: jest.fn(),
      setFilters: jest.fn(),
      setCurrentPage: jest.fn(),
    },
  };

  beforeEach(() => {
    jest.clearAllMocks();

    // Type-safe mock implementations
    (useUsersPageState as jest.Mock).mockReturnValue(mockState);
    (useUsers as jest.Mock).mockReturnValue({
      data: mockUsersData,
      isLoading: false,
      error: null,
      refetch: jest.fn(),
      isRefetching: false,
    });
    (useBlockUser as jest.Mock).mockReturnValue({ mutate: jest.fn() });
    (useUnblockUser as jest.Mock).mockReturnValue({ mutate: jest.fn() });
    (useDebounce as jest.Mock).mockImplementation((value: string) => value);
  });

  test('renders loading state when isLoading is true', () => {
    (useUsers as jest.Mock).mockReturnValue({
      data: null,
      isLoading: true,
      error: null,
      refetch: jest.fn(),
      isRefetching: false,
    });

    render(<UsersPage />);

    expect(screen.getByTestId('user-loading-state')).toBeInTheDocument();
  });

  test('renders error state when error exists', () => {
    const mockError = new Error('Failed to fetch users');
    (useUsers as jest.Mock).mockReturnValue({
      data: null,
      isLoading: false,
      error: mockError,
      refetch: jest.fn(),
      isRefetching: false,
    });

    render(<UsersPage />);

    expect(screen.getByTestId('user-error-state')).toBeInTheDocument();
    expect(screen.getByText(/failed to fetch users/i)).toBeInTheDocument();
  });

  test('renders user content when data is loaded', async () => {
    render(<UsersPage />);

    await waitFor(() => {
      expect(screen.getByTestId('user-content')).toBeInTheDocument();
      expect(screen.getByText('John Doe')).toBeInTheDocument();
      expect(screen.getByText('Jane Smith')).toBeInTheDocument();
      expect(screen.getByText('Jan 01, 2023')).toBeInTheDocument();
      expect(screen.getByText('Feb 01, 2023')).toBeInTheDocument();
    });
  });

  test('filters users based on accountVerified filter', () => {
    (useUsersPageState as jest.Mock).mockReturnValue({
      ...mockState,
      state: {
        ...mockState.state,
        filters: {
          ...mockState.state.filters,
          accountVerified: USER_FILTER_OPTIONS.ACCOUNT_VERIFIED.VERIFIED,
        },
      },
    });

    render(<UsersPage />);

    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.queryByText('Jane Smith')).not.toBeInTheDocument();
  });

  test('calls refetch and shows toast on handleRefresh', async () => {
    render(<UsersPage />);

    const refreshButton = screen.getByTestId('refresh-button');
    fireEvent.click(refreshButton);

    await waitFor(() => {
      expect((useUsers as jest.Mock)().refetch).toHaveBeenCalled();
      expect(toast.success).toHaveBeenCalledWith('Users refreshed successfully!');
    });
  });

  test('handles block user action', () => {
    render(<UsersPage />);

    const blockButton = screen.getByTestId('block-user-1');
    fireEvent.click(blockButton);

    expect((useBlockUser as jest.Mock)().mutate).toHaveBeenCalledWith('1');
  });

  test('handles unblock user action', () => {
    render(<UsersPage />);

    const unblockButton = screen.getByTestId('unblock-user-2');
    fireEvent.click(unblockButton);

    expect((useUnblockUser as jest.Mock)().mutate).toHaveBeenCalledWith('2');
  });

  test('renders pagination when multiple pages exist', () => {
    (useUsers as jest.Mock).mockReturnValue({
      data: {
        ...mockUsersData,
        data: {
          ...mockUsersData.data,
          meta: {
            ...mockUsersData.data.meta,
            totalPages: 2,
          },
        },
      },
      isLoading: false,
      error: null,
      refetch: jest.fn(),
      isRefetching: false,
    });

    render(<UsersPage />);

    expect(screen.getByTestId('user-pagination')).toBeInTheDocument();
  });

  test('handles page change in pagination', () => {
    (useUsers as jest.Mock).mockReturnValue({
      data: {
        ...mockUsersData,
        data: {
          ...mockUsersData.data,
          meta: {
            ...mockUsersData.data.meta,
            totalPages: 2,
          },
        },
      },
      isLoading: false,
      error: null,
      refetch: jest.fn(),
      isRefetching: false,
    });

    render(<UsersPage />);

    const nextPageButton = screen.getByTestId('next-page-button');
    fireEvent.click(nextPageButton);

    expect(mockState.actions.setCurrentPage).toHaveBeenCalledWith(2);
  });
});