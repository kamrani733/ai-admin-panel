import { render, screen, fireEvent } from '@testing-library/react';
import UserHeader from './UserHeader';
import { UserFilters, ViewMode } from '@/core/types/user.types';
import { USER_FILTER_OPTIONS } from '@/core/constants/user';

// Mock the UserFilterSelect component
jest.mock('./components/UserFilterSelect', () => {
  return function MockUserFilterSelect({ value, onChange, options }: { 
    value: string; 
    onChange: (value: string) => void; 
    options: Array<{ value: string; label: string }> 
  }) {
    return (
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        data-testid="user-filter-select"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    );
  };
});

describe('UserHeader', () => {
  const mockOnViewModeChange = jest.fn();
  const mockOnFiltersChange = jest.fn();
  const mockOnRefresh = jest.fn();
  const mockOnFilterUpdate = jest.fn();

  const defaultFilters: UserFilters = {
    search: '',
    accountVerified: USER_FILTER_OPTIONS.ACCOUNT_VERIFIED.ALL,
    isBlocked: USER_FILTER_OPTIONS.BLOCK_STATUS.ALL,
  };

  const defaultProps = {
    viewMode: 'grid' as ViewMode,
    onViewModeChange: mockOnViewModeChange,
    filters: defaultFilters,
    onFiltersChange: mockOnFiltersChange,
    onRefresh: mockOnRefresh,
    isRefreshing: false,
    totalUsers: 150,
    onFilterUpdate: mockOnFilterUpdate,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders the header with title and user count', () => {
    render(<UserHeader {...defaultProps} />);

    expect(screen.getByText('Users Management')).toBeInTheDocument();
    expect(screen.getByText('Total: 150 users')).toBeInTheDocument();
  });

  test('renders refresh button with correct state', () => {
    render(<UserHeader {...defaultProps} />);

    const refreshButton = screen.getByTestId('refresh-button');
    expect(refreshButton).toBeInTheDocument();
    expect(refreshButton).toHaveTextContent('Refresh');
    expect(refreshButton).not.toBeDisabled();
  });

  test('renders refresh button as disabled when refreshing', () => {
    render(<UserHeader {...defaultProps} isRefreshing={true} />);

    const refreshButton = screen.getByTestId('refresh-button');
    expect(refreshButton).toBeDisabled();
  });

  test('calls onRefresh when refresh button is clicked', () => {
    render(<UserHeader {...defaultProps} />);

    const refreshButton = screen.getByTestId('refresh-button');
    fireEvent.click(refreshButton);

    expect(mockOnRefresh).toHaveBeenCalledTimes(1);
  });

  test('renders view mode toggle buttons', () => {
    render(<UserHeader {...defaultProps} />);

    // Check that both grid and list buttons are present (they only contain icons, no text)
    const buttons = screen.getAllByRole('button');
    const viewModeButtons = buttons.filter(button => 
      button !== screen.getByTestId('refresh-button')
    );
    
    expect(viewModeButtons).toHaveLength(2);
  });

  test('shows correct active state for grid view mode', () => {
    render(<UserHeader {...defaultProps} viewMode="grid" />);

    const buttons = screen.getAllByRole('button');
    const viewModeButtons = buttons.filter(button => 
      button !== screen.getByTestId('refresh-button')
    );
    
    // First button should be active (grid), second should be inactive (list)
    expect(viewModeButtons[0]).toHaveClass('bg-primary');
    expect(viewModeButtons[1]).not.toHaveClass('bg-primary');
  });

  test('shows correct active state for table view mode', () => {
    render(<UserHeader {...defaultProps} viewMode="table" />);

    const buttons = screen.getAllByRole('button');
    const viewModeButtons = buttons.filter(button => 
      button !== screen.getByTestId('refresh-button')
    );
    
    // First button should be inactive (grid), second should be active (list)
    expect(viewModeButtons[0]).not.toHaveClass('bg-primary');
    expect(viewModeButtons[1]).toHaveClass('bg-primary');
  });

  test('calls onViewModeChange when grid button is clicked', () => {
    render(<UserHeader {...defaultProps} viewMode="table" />);

    const buttons = screen.getAllByRole('button');
    const gridButton = buttons.filter(button => 
      button !== screen.getByTestId('refresh-button')
    )[0];
    
    fireEvent.click(gridButton);

    expect(mockOnViewModeChange).toHaveBeenCalledWith('grid');
  });

  test('calls onViewModeChange when list button is clicked', () => {
    render(<UserHeader {...defaultProps} viewMode="grid" />);

    const buttons = screen.getAllByRole('button');
    const listButton = buttons.filter(button => 
      button !== screen.getByTestId('refresh-button')
    )[1];
    
    fireEvent.click(listButton);

    expect(mockOnViewModeChange).toHaveBeenCalledWith('table');
  });

  test('renders search input with correct placeholder', () => {
    render(<UserHeader {...defaultProps} />);

    const searchInput = screen.getByPlaceholderText('Search by name or email...');
    expect(searchInput).toBeInTheDocument();
  });

  test('renders search input with correct value', () => {
    const filtersWithSearch = {
      ...defaultFilters,
      search: 'john',
    };

    render(<UserHeader {...defaultProps} filters={filtersWithSearch} />);

    const searchInput = screen.getByPlaceholderText('Search by name or email...');
    expect(searchInput).toHaveValue('john');
  });

  test('calls onFilterUpdate when search input changes', () => {
    render(<UserHeader {...defaultProps} />);

    const searchInput = screen.getByPlaceholderText('Search by name or email...');
    fireEvent.change(searchInput, { target: { value: 'test search' } });

    expect(mockOnFilterUpdate).toHaveBeenCalledWith('search', 'test search');
  });

  test('calls onFiltersChange when search input changes and onFilterUpdate is not provided', () => {
    render(<UserHeader {...defaultProps} onFilterUpdate={undefined} />);

    const searchInput = screen.getByPlaceholderText('Search by name or email...');
    fireEvent.change(searchInput, { target: { value: 'test search' } });

    expect(mockOnFiltersChange).toHaveBeenCalledWith({
      ...defaultFilters,
      search: 'test search',
    });
  });

  test('renders filter select components', () => {
    render(<UserHeader {...defaultProps} />);

    const filterSelects = screen.getAllByTestId('user-filter-select');
    expect(filterSelects).toHaveLength(2);
  });

  test('renders account verification filter with correct options', () => {
    render(<UserHeader {...defaultProps} />);

    const filterSelects = screen.getAllByTestId('user-filter-select');
    const verificationFilter = filterSelects[0];

    expect(verificationFilter).toHaveValue(USER_FILTER_OPTIONS.ACCOUNT_VERIFIED.ALL);

    // Check that all options are present
    const options = verificationFilter.querySelectorAll('option');
    expect(options).toHaveLength(3);
    expect(options[0]).toHaveValue(USER_FILTER_OPTIONS.ACCOUNT_VERIFIED.ALL);
    expect(options[1]).toHaveValue(USER_FILTER_OPTIONS.ACCOUNT_VERIFIED.VERIFIED);
    expect(options[2]).toHaveValue(USER_FILTER_OPTIONS.ACCOUNT_VERIFIED.UNVERIFIED);
  });

  test('renders block status filter with correct options', () => {
    render(<UserHeader {...defaultProps} />);

    const filterSelects = screen.getAllByTestId('user-filter-select');
    const blockStatusFilter = filterSelects[1];

    expect(blockStatusFilter).toHaveValue(USER_FILTER_OPTIONS.BLOCK_STATUS.ALL);

    // Check that all options are present
    const options = blockStatusFilter.querySelectorAll('option');
    expect(options).toHaveLength(3);
    expect(options[0]).toHaveValue(USER_FILTER_OPTIONS.BLOCK_STATUS.ALL);
    expect(options[1]).toHaveValue(USER_FILTER_OPTIONS.BLOCK_STATUS.ACTIVE);
    expect(options[2]).toHaveValue(USER_FILTER_OPTIONS.BLOCK_STATUS.BLOCKED);
  });

  test('calls onFilterUpdate when verification filter changes', () => {
    render(<UserHeader {...defaultProps} />);

    const filterSelects = screen.getAllByTestId('user-filter-select');
    const verificationFilter = filterSelects[0];

    fireEvent.change(verificationFilter, {
      target: { value: USER_FILTER_OPTIONS.ACCOUNT_VERIFIED.VERIFIED },
    });

    expect(mockOnFilterUpdate).toHaveBeenCalledWith(
      'accountVerified',
      USER_FILTER_OPTIONS.ACCOUNT_VERIFIED.VERIFIED
    );
  });

  test('calls onFilterUpdate when block status filter changes', () => {
    render(<UserHeader {...defaultProps} />);

    const filterSelects = screen.getAllByTestId('user-filter-select');
    const blockStatusFilter = filterSelects[1];

    fireEvent.change(blockStatusFilter, {
      target: { value: USER_FILTER_OPTIONS.BLOCK_STATUS.BLOCKED },
    });

    expect(mockOnFilterUpdate).toHaveBeenCalledWith(
      'isBlocked',
      USER_FILTER_OPTIONS.BLOCK_STATUS.BLOCKED
    );
  });

  test('calls onFiltersChange when filters change and onFilterUpdate is not provided', () => {
    render(<UserHeader {...defaultProps} onFilterUpdate={undefined} />);

    const filterSelects = screen.getAllByTestId('user-filter-select');
    const verificationFilter = filterSelects[0];

    fireEvent.change(verificationFilter, {
      target: { value: USER_FILTER_OPTIONS.ACCOUNT_VERIFIED.VERIFIED },
    });

    expect(mockOnFiltersChange).toHaveBeenCalledWith({
      ...defaultFilters,
      accountVerified: USER_FILTER_OPTIONS.ACCOUNT_VERIFIED.VERIFIED,
    });
  });

  test('renders with correct responsive layout classes', () => {
    render(<UserHeader {...defaultProps} />);

    // Find the container with the responsive classes
    const container = screen.getByText('Users Management').closest('.flex.flex-col.sm\\:flex-row');
    expect(container).toBeInTheDocument();
  });

  test('renders filter grid with correct responsive classes', () => {
    render(<UserHeader {...defaultProps} />);

    const filterSelects = screen.getAllByTestId('user-filter-select');
    const filterGrid = filterSelects[0].closest('.grid');
    expect(filterGrid).toHaveClass('grid-cols-1');
    expect(filterGrid).toHaveClass('md:grid-cols-3');
  });

  test('renders with zero users count', () => {
    render(<UserHeader {...defaultProps} totalUsers={0} />);

    expect(screen.getByText('Total: 0 users')).toBeInTheDocument();
  });

  test('renders with undefined totalUsers', () => {
    render(<UserHeader {...defaultProps} totalUsers={undefined} />);

    expect(screen.getByText('Total: 0 users')).toBeInTheDocument();
  });

  test('renders with custom filters', () => {
    const customFilters: UserFilters = {
      search: 'test',
      accountVerified: USER_FILTER_OPTIONS.ACCOUNT_VERIFIED.VERIFIED,
      isBlocked: USER_FILTER_OPTIONS.BLOCK_STATUS.BLOCKED,
    };

    render(<UserHeader {...defaultProps} filters={customFilters} />);

    const searchInput = screen.getByPlaceholderText('Search by name or email...');
    expect(searchInput).toHaveValue('test');

    const filterSelects = screen.getAllByTestId('user-filter-select');
    expect(filterSelects[0]).toHaveValue(USER_FILTER_OPTIONS.ACCOUNT_VERIFIED.VERIFIED);
    expect(filterSelects[1]).toHaveValue(USER_FILTER_OPTIONS.BLOCK_STATUS.BLOCKED);
  });

  test('handles multiple rapid filter changes', () => {
    render(<UserHeader {...defaultProps} />);

    const searchInput = screen.getByPlaceholderText('Search by name or email...');
    
    fireEvent.change(searchInput, { target: { value: 'first' } });
    fireEvent.change(searchInput, { target: { value: 'second' } });
    fireEvent.change(searchInput, { target: { value: 'third' } });

    expect(mockOnFilterUpdate).toHaveBeenCalledTimes(3);
    expect(mockOnFilterUpdate).toHaveBeenLastCalledWith('search', 'third');
  });

  test('handles view mode changes with rapid clicks', () => {
    render(<UserHeader {...defaultProps} viewMode="grid" />);

    const buttons = screen.getAllByRole('button');
    const viewModeButtons = buttons.filter(button => 
      button !== screen.getByTestId('refresh-button')
    );
    const listButton = viewModeButtons[1];
    const gridButton = viewModeButtons[0];

    fireEvent.click(listButton);
    fireEvent.click(gridButton);
    fireEvent.click(listButton);

    expect(mockOnViewModeChange).toHaveBeenCalledTimes(3);
    expect(mockOnViewModeChange).toHaveBeenNthCalledWith(1, 'table');
    expect(mockOnViewModeChange).toHaveBeenNthCalledWith(2, 'grid');
    expect(mockOnViewModeChange).toHaveBeenNthCalledWith(3, 'table');
  });
}); 