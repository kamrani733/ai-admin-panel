import { render, screen, fireEvent } from '@testing-library/react';
import UserErrorState from './UserErrorState';

describe('UserErrorState', () => {
  const mockOnRetry = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders the error state container', () => {
    const error = new Error('Failed to fetch users');
    render(<UserErrorState error={error} onRetry={mockOnRetry} />);

    expect(screen.getByTestId('user-error-state')).toBeInTheDocument();
  });

  test('renders the error title', () => {
    const error = new Error('Failed to fetch users');
    render(<UserErrorState error={error} onRetry={mockOnRetry} />);

    expect(screen.getByText('Failed to Load Users')).toBeInTheDocument();
  });

  test('renders error message from Error instance', () => {
    const error = new Error('Network connection failed');
    render(<UserErrorState error={error} onRetry={mockOnRetry} />);

    expect(screen.getByText('Network connection failed')).toBeInTheDocument();
  });

  test('renders default error message when Error has no message', () => {
    const error = new Error();
    render(<UserErrorState error={error} onRetry={mockOnRetry} />);

    expect(screen.getByText('An error occurred while fetching users. Please try again.')).toBeInTheDocument();
  });

  test('renders default error message for unknown error types', () => {
    const error = 'Some string error';
    render(<UserErrorState error={error} onRetry={mockOnRetry} />);

    expect(screen.getByText('An unknown error occurred while fetching users. Please try again.')).toBeInTheDocument();
  });

  test('renders retry button with correct text', () => {
    const error = new Error('Failed to fetch users');
    render(<UserErrorState error={error} onRetry={mockOnRetry} />);

    const retryButton = screen.getByRole('button', { name: /try again/i });
    expect(retryButton).toBeInTheDocument();
    expect(retryButton).toHaveTextContent('Try Again');
  });

  test('calls onRetry when retry button is clicked', () => {
    const error = new Error('Failed to fetch users');
    render(<UserErrorState error={error} onRetry={mockOnRetry} />);

    const retryButton = screen.getByRole('button', { name: /try again/i });
    fireEvent.click(retryButton);

    expect(mockOnRetry).toHaveBeenCalledTimes(1);
  });

  test('renders with correct styling classes', () => {
    const error = new Error('Failed to fetch users');
    render(<UserErrorState error={error} onRetry={mockOnRetry} />);

    const container = screen.getByTestId('user-error-state');
    expect(container).toHaveClass('bg-white');
    expect(container).toHaveClass('dark:bg-gray-800');
    expect(container).toHaveClass('rounded-lg');
    expect(container).toHaveClass('shadow');
    expect(container).toHaveClass('p-12');
    expect(container).toHaveClass('text-center');
  });

  test('renders title with correct styling', () => {
    const error = new Error('Failed to fetch users');
    render(<UserErrorState error={error} onRetry={mockOnRetry} />);

    const title = screen.getByText('Failed to Load Users');
    expect(title).toHaveClass('text-lg');
    expect(title).toHaveClass('font-semibold');
    expect(title).toHaveClass('text-gray-900');
    expect(title).toHaveClass('dark:text-white');
    expect(title).toHaveClass('mb-2');
  });

  test('renders error message with correct styling', () => {
    const error = new Error('Network connection failed');
    render(<UserErrorState error={error} onRetry={mockOnRetry} />);

    const errorMessage = screen.getByText('Network connection failed');
    expect(errorMessage).toHaveClass('text-gray-500');
    expect(errorMessage).toHaveClass('dark:text-gray-400');
    expect(errorMessage).toHaveClass('mb-6');
  });

  test('renders retry button with correct styling', () => {
    const error = new Error('Failed to fetch users');
    render(<UserErrorState error={error} onRetry={mockOnRetry} />);

    const retryButton = screen.getByRole('button', { name: /try again/i });
    expect(retryButton).toHaveClass('flex');
    expect(retryButton).toHaveClass('items-center');
    expect(retryButton).toHaveClass('gap-2');
  });

  test('handles multiple retry button clicks', () => {
    const error = new Error('Failed to fetch users');
    render(<UserErrorState error={error} onRetry={mockOnRetry} />);

    const retryButton = screen.getByRole('button', { name: /try again/i });
    
    fireEvent.click(retryButton);
    fireEvent.click(retryButton);
    fireEvent.click(retryButton);

    expect(mockOnRetry).toHaveBeenCalledTimes(3);
  });

  test('renders with null error', () => {
    render(<UserErrorState error={null} onRetry={mockOnRetry} />);

    expect(screen.getByText('An unknown error occurred while fetching users. Please try again.')).toBeInTheDocument();
  });

  test('renders with undefined error', () => {
    render(<UserErrorState error={undefined} onRetry={mockOnRetry} />);

    expect(screen.getByText('An unknown error occurred while fetching users. Please try again.')).toBeInTheDocument();
  });

  test('renders with number error', () => {
    const error = 404;
    render(<UserErrorState error={error} onRetry={mockOnRetry} />);

    expect(screen.getByText('An unknown error occurred while fetching users. Please try again.')).toBeInTheDocument();
  });

  test('renders with object error', () => {
    const error = { message: 'Custom error object' };
    render(<UserErrorState error={error} onRetry={mockOnRetry} />);

    expect(screen.getByText('An unknown error occurred while fetching users. Please try again.')).toBeInTheDocument();
  });

  test('renders with Error instance that has empty message', () => {
    const error = new Error('');
    render(<UserErrorState error={error} onRetry={mockOnRetry} />);

    expect(screen.getByText('An error occurred while fetching users. Please try again.')).toBeInTheDocument();
  });

  test('renders with Error instance that has whitespace message', () => {
    const error = new Error('   ');
    render(<UserErrorState error={error} onRetry={mockOnRetry} />);

    // The component renders the whitespace message as-is
    const errorMessageElement = screen.getByTestId('user-error-state').querySelector('p');
    expect(errorMessageElement).toBeInTheDocument();
    expect(errorMessageElement?.textContent).toBe('   ');
  });

  test('renders with complex error message', () => {
    const error = new Error('Failed to connect to database: Connection timeout after 30 seconds');
    render(<UserErrorState error={error} onRetry={mockOnRetry} />);

    expect(screen.getByText('Failed to connect to database: Connection timeout after 30 seconds')).toBeInTheDocument();
  });

  test('renders with special characters in error message', () => {
    const error = new Error('Error with special chars: !@#$%^&*()');
    render(<UserErrorState error={error} onRetry={mockOnRetry} />);

    expect(screen.getByText('Error with special chars: !@#$%^&*()')).toBeInTheDocument();
  });

  test('renders with HTML in error message', () => {
    const error = new Error('<script>alert("xss")</script>');
    render(<UserErrorState error={error} onRetry={mockOnRetry} />);

    expect(screen.getByText('<script>alert("xss")</script>')).toBeInTheDocument();
  });

  test('renders with very long error message', () => {
    const longMessage = 'A'.repeat(1000);
    const error = new Error(longMessage);
    render(<UserErrorState error={error} onRetry={mockOnRetry} />);

    expect(screen.getByText(longMessage)).toBeInTheDocument();
  });

  test('renders with emoji in error message', () => {
    const error = new Error('Error with emoji: 🚀 💻 🔥');
    render(<UserErrorState error={error} onRetry={mockOnRetry} />);

    expect(screen.getByText('Error with emoji: 🚀 💻 🔥')).toBeInTheDocument();
  });

  test('renders with unicode characters in error message', () => {
    const error = new Error('Error with unicode: 你好世界 🌍');
    render(<UserErrorState error={error} onRetry={mockOnRetry} />);

    expect(screen.getByText('Error with unicode: 你好世界 🌍')).toBeInTheDocument();
  });

  test('renders with dark mode support', () => {
    const error = new Error('Failed to fetch users');
    render(<UserErrorState error={error} onRetry={mockOnRetry} />);

    const container = screen.getByTestId('user-error-state');
    expect(container).toHaveClass('dark:bg-gray-800');

    const title = screen.getByText('Failed to Load Users');
    expect(title).toHaveClass('dark:text-white');

    const errorMessage = screen.getByText('Failed to fetch users');
    expect(errorMessage).toHaveClass('dark:text-gray-400');
  });

  test('renders with proper spacing and layout', () => {
    const error = new Error('Failed to fetch users');
    render(<UserErrorState error={error} onRetry={mockOnRetry} />);

    const container = screen.getByTestId('user-error-state');
    expect(container).toHaveClass('p-12');
    expect(container).toHaveClass('text-center');

    const title = screen.getByText('Failed to Load Users');
    expect(title).toHaveClass('mb-2');

    const errorMessage = screen.getByText('Failed to fetch users');
    expect(errorMessage).toHaveClass('mb-6');
  });

  test('renders with proper button accessibility', () => {
    const error = new Error('Failed to fetch users');
    render(<UserErrorState error={error} onRetry={mockOnRetry} />);

    const retryButton = screen.getByRole('button', { name: /try again/i });
    expect(retryButton).toBeInTheDocument();
    expect(retryButton).not.toBeDisabled();
  });

  test('renders with proper semantic structure', () => {
    const error = new Error('Failed to fetch users');
    render(<UserErrorState error={error} onRetry={mockOnRetry} />);

    // Check that the title is an h3 element
    const title = screen.getByRole('heading', { level: 3 });
    expect(title).toHaveTextContent('Failed to Load Users');

    // Check that the error message is a paragraph
    const errorMessage = screen.getByText('Failed to fetch users');
    expect(errorMessage.tagName).toBe('P');
  });
});