import { render, screen, fireEvent } from '@testing-library/react';
import UserPagination from './UserPagination';

describe('UserPagination', () => {
  const mockOnPageChange = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders pagination component with correct info', () => {
    render(
      <UserPagination
        currentPage={1}
        totalPages={5}
        totalItems={50}
        itemsPerPage={10}
        onPageChange={mockOnPageChange}
      />
    );

    expect(screen.getByTestId('user-pagination')).toBeInTheDocument();
    expect(screen.getByText('Showing 1 to 10 of 50 results')).toBeInTheDocument();
  });

  test('renders all page numbers when total pages is small', () => {
    render(
      <UserPagination
        currentPage={1}
        totalPages={3}
        totalItems={30}
        itemsPerPage={10}
        onPageChange={mockOnPageChange}
      />
    );

    expect(screen.getByTestId('page-1-button')).toBeInTheDocument();
    expect(screen.getByTestId('page-2-button')).toBeInTheDocument();
    expect(screen.getByTestId('page-3-button')).toBeInTheDocument();
  });

  test('renders ellipsis when total pages is large', () => {
    render(
      <UserPagination
        currentPage={5}
        totalPages={10}
        totalItems={100}
        itemsPerPage={10}
        onPageChange={mockOnPageChange}
      />
    );

    // Should show ellipsis for large page counts
    expect(screen.getByTestId('page-1-button')).toBeInTheDocument();
    expect(screen.getByTestId('page-4-button')).toBeInTheDocument();
    expect(screen.getByTestId('page-5-button')).toBeInTheDocument();
    expect(screen.getByTestId('page-6-button')).toBeInTheDocument();
    expect(screen.getByTestId('page-10-button')).toBeInTheDocument();
  });

  test('calls onPageChange when page button is clicked', () => {
    render(
      <UserPagination
        currentPage={1}
        totalPages={5}
        totalItems={50}
        itemsPerPage={10}
        onPageChange={mockOnPageChange}
      />
    );

    const page2Button = screen.getByTestId('page-2-button');
    fireEvent.click(page2Button);

    expect(mockOnPageChange).toHaveBeenCalledWith(2);
    expect(mockOnPageChange).toHaveBeenCalledTimes(1);
  });

  test('calls onPageChange when next button is clicked', () => {
    render(
      <UserPagination
        currentPage={1}
        totalPages={5}
        totalItems={50}
        itemsPerPage={10}
        onPageChange={mockOnPageChange}
      />
    );

    const nextButton = screen.getByTestId('next-page-button');
    fireEvent.click(nextButton);

    expect(mockOnPageChange).toHaveBeenCalledWith(2);
    expect(mockOnPageChange).toHaveBeenCalledTimes(1);
  });

  test('calls onPageChange when previous button is clicked', () => {
    render(
      <UserPagination
        currentPage={3}
        totalPages={5}
        totalItems={50}
        itemsPerPage={10}
        onPageChange={mockOnPageChange}
      />
    );

    const prevButton = screen.getByTestId('prev-page-button');
    fireEvent.click(prevButton);

    expect(mockOnPageChange).toHaveBeenCalledWith(2);
    expect(mockOnPageChange).toHaveBeenCalledTimes(1);
  });

  test('disables previous button on first page', () => {
    render(
      <UserPagination
        currentPage={1}
        totalPages={5}
        totalItems={50}
        itemsPerPage={10}
        onPageChange={mockOnPageChange}
      />
    );

    const prevButton = screen.getByTestId('prev-page-button');
    fireEvent.click(prevButton);

    expect(mockOnPageChange).not.toHaveBeenCalled();
  });

  test('disables next button on last page', () => {
    render(
      <UserPagination
        currentPage={5}
        totalPages={5}
        totalItems={50}
        itemsPerPage={10}
        onPageChange={mockOnPageChange}
      />
    );

    const nextButton = screen.getByTestId('next-page-button');
    fireEvent.click(nextButton);

    expect(mockOnPageChange).not.toHaveBeenCalled();
  });

  test('shows correct item range for first page', () => {
    render(
      <UserPagination
        currentPage={1}
        totalPages={5}
        totalItems={50}
        itemsPerPage={10}
        onPageChange={mockOnPageChange}
      />
    );

    expect(screen.getByText('Showing 1 to 10 of 50 results')).toBeInTheDocument();
  });

  test('shows correct item range for middle page', () => {
    render(
      <UserPagination
        currentPage={3}
        totalPages={5}
        totalItems={50}
        itemsPerPage={10}
        onPageChange={mockOnPageChange}
      />
    );

    expect(screen.getByText('Showing 21 to 30 of 50 results')).toBeInTheDocument();
  });

  test('shows correct item range for last page', () => {
    render(
      <UserPagination
        currentPage={5}
        totalPages={5}
        totalItems={50}
        itemsPerPage={10}
        onPageChange={mockOnPageChange}
      />
    );

    expect(screen.getByText('Showing 41 to 50 of 50 results')).toBeInTheDocument();
  });

  test('handles edge case with single page', () => {
    render(
      <UserPagination
        currentPage={1}
        totalPages={1}
        totalItems={5}
        itemsPerPage={10}
        onPageChange={mockOnPageChange}
      />
    );

    expect(screen.getByText('Showing 1 to 5 of 5 results')).toBeInTheDocument();
    expect(screen.getByTestId('page-1-button')).toBeInTheDocument();
    expect(screen.queryByTestId('page-2-button')).not.toBeInTheDocument();
  });

  test('handles edge case with empty results', () => {
    render(
      <UserPagination
        currentPage={1}
        totalPages={0}
        totalItems={0}
        itemsPerPage={10}
        onPageChange={mockOnPageChange}
      />
    );

    expect(screen.getByText('Showing 1 to 0 of 0 results')).toBeInTheDocument();
  });

  test('handles edge case with items less than items per page', () => {
    render(
      <UserPagination
        currentPage={1}
        totalPages={1}
        totalItems={3}
        itemsPerPage={10}
        onPageChange={mockOnPageChange}
      />
    );

    expect(screen.getByText('Showing 1 to 3 of 3 results')).toBeInTheDocument();
  });

  test('renders with correct styling classes', () => {
    render(
      <UserPagination
        currentPage={1}
        totalPages={5}
        totalItems={50}
        itemsPerPage={10}
        onPageChange={mockOnPageChange}
      />
    );

    const container = screen.getByTestId('user-pagination');
    expect(container).toHaveClass('flex');
    expect(container).toHaveClass('flex-col');
    expect(container).toHaveClass('sm:flex-row');
    expect(container).toHaveClass('items-center');
    expect(container).toHaveClass('justify-between');
    expect(container).toHaveClass('gap-4');
    expect(container).toHaveClass('bg-white');
    expect(container).toHaveClass('dark:bg-gray-800');
    expect(container).toHaveClass('rounded-lg');
    expect(container).toHaveClass('shadow');
    expect(container).toHaveClass('p-4');
  });

  test('handles rapid page changes', () => {
    render(
      <UserPagination
        currentPage={1}
        totalPages={5}
        totalItems={50}
        itemsPerPage={10}
        onPageChange={mockOnPageChange}
      />
    );

    const page2Button = screen.getByTestId('page-2-button');
    const page3Button = screen.getByTestId('page-3-button');
    const nextButton = screen.getByTestId('next-page-button');

    fireEvent.click(page2Button);
    fireEvent.click(page3Button);
    fireEvent.click(nextButton);

    expect(mockOnPageChange).toHaveBeenCalledWith(2);
    expect(mockOnPageChange).toHaveBeenCalledWith(3);
    expect(mockOnPageChange).toHaveBeenCalledWith(2);
    expect(mockOnPageChange).toHaveBeenCalledTimes(3);
  });

  test('handles edge case with very large page numbers', () => {
    render(
      <UserPagination
        currentPage={100}
        totalPages={1000}
        totalItems={10000}
        itemsPerPage={10}
        onPageChange={mockOnPageChange}
      />
    );

    expect(screen.getByText('Showing 991 to 1000 of 10000 results')).toBeInTheDocument();
    expect(screen.getByTestId('page-1-button')).toBeInTheDocument();
    expect(screen.getByTestId('page-99-button')).toBeInTheDocument();
    expect(screen.getByTestId('page-100-button')).toBeInTheDocument();
    expect(screen.getByTestId('page-101-button')).toBeInTheDocument();
    expect(screen.getByTestId('page-1000-button')).toBeInTheDocument();
  });

  test('handles edge case with current page at boundaries', () => {
    const { rerender } = render(
      <UserPagination
        currentPage={1}
        totalPages={10}
        totalItems={100}
        itemsPerPage={10}
        onPageChange={mockOnPageChange}
      />
    );

    // Test first page - shows 1, 2, ellipsis, 10
    expect(screen.getByTestId('page-1-button')).toBeInTheDocument();
    expect(screen.getByTestId('page-2-button')).toBeInTheDocument();
    expect(screen.getByTestId('page-10-button')).toBeInTheDocument();

    // Test last page - shows 1, ellipsis, 9, 10
    rerender(
      <UserPagination
        currentPage={10}
        totalPages={10}
        totalItems={100}
        itemsPerPage={10}
        onPageChange={mockOnPageChange}
      />
    );

    expect(screen.getByTestId('page-1-button')).toBeInTheDocument();
    expect(screen.getByTestId('page-9-button')).toBeInTheDocument();
    expect(screen.getByTestId('page-10-button')).toBeInTheDocument();
  });

  test('handles edge case with null onPageChange', () => {
    render(
      <UserPagination
        currentPage={1}
        totalPages={5}
        totalItems={50}
        itemsPerPage={10}
        onPageChange={null as unknown as (page: number) => void}
      />
    );

    expect(screen.getByTestId('user-pagination')).toBeInTheDocument();
    expect(screen.getByText('Showing 1 to 10 of 50 results')).toBeInTheDocument();
  });

  test('handles edge case with undefined onPageChange', () => {
    render(
      <UserPagination
        currentPage={1}
        totalPages={5}
        totalItems={50}
        itemsPerPage={10}
        onPageChange={undefined as unknown as (page: number) => void}
      />
    );

    expect(screen.getByTestId('user-pagination')).toBeInTheDocument();
    expect(screen.getByText('Showing 1 to 10 of 50 results')).toBeInTheDocument();
  });

  test('maintains selected page after re-render', () => {
    const { rerender } = render(
      <UserPagination
        currentPage={3}
        totalPages={5}
        totalItems={50}
        itemsPerPage={10}
        onPageChange={mockOnPageChange}
      />
    );

    expect(screen.getByText('Showing 21 to 30 of 50 results')).toBeInTheDocument();

    rerender(
      <UserPagination
        currentPage={3}
        totalPages={5}
        totalItems={50}
        itemsPerPage={10}
        onPageChange={mockOnPageChange}
      />
    );

    expect(screen.getByText('Showing 21 to 30 of 50 results')).toBeInTheDocument();
  });

  test('updates display when props change', () => {
    const { rerender } = render(
      <UserPagination
        currentPage={1}
        totalPages={5}
        totalItems={50}
        itemsPerPage={10}
        onPageChange={mockOnPageChange}
      />
    );

    expect(screen.getByText('Showing 1 to 10 of 50 results')).toBeInTheDocument();

    rerender(
      <UserPagination
        currentPage={2}
        totalPages={5}
        totalItems={50}
        itemsPerPage={10}
        onPageChange={mockOnPageChange}
      />
    );

    expect(screen.getByText('Showing 11 to 20 of 50 results')).toBeInTheDocument();
  });
}); 