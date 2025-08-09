import { render, screen, fireEvent } from '@testing-library/react';
import UserFilterSelect from './UserFilterSelect';

describe('UserFilterSelect', () => {
  const mockOptions = [
    { value: 'all', label: 'All Users' },
    { value: 'verified', label: 'Verified Users' },
    { value: 'unverified', label: 'Unverified Users' },
  ];

  const mockOnChange = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders select element with correct value', () => {
    render(
      <UserFilterSelect
        value="all"
        onChange={mockOnChange}
        options={mockOptions}
      />
    );

    const select = screen.getByRole('combobox');
    expect(select).toBeInTheDocument();
    expect(select).toHaveValue('all');
  });

  test('renders all options correctly', () => {
    render(
      <UserFilterSelect
        value="all"
        onChange={mockOnChange}
        options={mockOptions}
      />
    );

    expect(screen.getByText('All Users')).toBeInTheDocument();
    expect(screen.getByText('Verified Users')).toBeInTheDocument();
    expect(screen.getByText('Unverified Users')).toBeInTheDocument();
  });

  test('calls onChange when option is selected', () => {
    render(
      <UserFilterSelect
        value="all"
        onChange={mockOnChange}
        options={mockOptions}
      />
    );

    const select = screen.getByRole('combobox');
    fireEvent.change(select, { target: { value: 'verified' } });

    expect(mockOnChange).toHaveBeenCalledWith('verified');
    expect(mockOnChange).toHaveBeenCalledTimes(1);
  });

  test('renders with correct styling classes', () => {
    render(
      <UserFilterSelect
        value="all"
        onChange={mockOnChange}
        options={mockOptions}
      />
    );

    const select = screen.getByRole('combobox');
    expect(select).toHaveClass('w-full');
    expect(select).toHaveClass('px-3');
    expect(select).toHaveClass('py-2');
    expect(select).toHaveClass('border');
    expect(select).toHaveClass('border-gray-300');
    expect(select).toHaveClass('dark:border-gray-600');
    expect(select).toHaveClass('rounded-md');
    expect(select).toHaveClass('bg-white');
    expect(select).toHaveClass('dark:bg-gray-700');
    expect(select).toHaveClass('text-gray-900');
    expect(select).toHaveClass('dark:text-white');
  });

  test('handles empty options array', () => {
    render(
      <UserFilterSelect
        value=""
        onChange={mockOnChange}
        options={[]}
      />
    );

    const select = screen.getByRole('combobox');
    expect(select).toBeInTheDocument();
    // When there are no options, the select element doesn't have a value
    expect(select.children.length).toBe(0);
  });

  test('handles single option', () => {
    const singleOption = [{ value: 'single', label: 'Single Option' }];
    
    render(
      <UserFilterSelect
        value="single"
        onChange={mockOnChange}
        options={singleOption}
      />
    );

    expect(screen.getByText('Single Option')).toBeInTheDocument();
    expect(screen.getByRole('combobox')).toHaveValue('single');
  });

  test('handles multiple option selections', () => {
    render(
      <UserFilterSelect
        value="all"
        onChange={mockOnChange}
        options={mockOptions}
      />
    );

    const select = screen.getByRole('combobox');
    
    fireEvent.change(select, { target: { value: 'verified' } });
    expect(mockOnChange).toHaveBeenCalledWith('verified');
    
    fireEvent.change(select, { target: { value: 'unverified' } });
    expect(mockOnChange).toHaveBeenCalledWith('unverified');
    
    expect(mockOnChange).toHaveBeenCalledTimes(2);
  });

  test('handles options with special characters', () => {
    const specialOptions = [
      { value: 'special', label: 'Special & Characters' },
      { value: 'unicode', label: 'Unicode: 测试' },
    ];

    render(
      <UserFilterSelect
        value="special"
        onChange={mockOnChange}
        options={specialOptions}
      />
    );

    expect(screen.getByText('Special & Characters')).toBeInTheDocument();
    expect(screen.getByText('Unicode: 测试')).toBeInTheDocument();
  });

  test('handles options with numbers', () => {
    const numberOptions = [
      { value: 'option1', label: 'Option 1' },
      { value: 'option2', label: 'Option 2' },
    ];

    render(
      <UserFilterSelect
        value="option1"
        onChange={mockOnChange}
        options={numberOptions}
      />
    );

    expect(screen.getByText('Option 1')).toBeInTheDocument();
    expect(screen.getByText('Option 2')).toBeInTheDocument();
  });

  test('handles very long option labels', () => {
    const longOptions = [
      { value: 'long', label: 'This is a very long option label that should be displayed correctly' },
    ];

    render(
      <UserFilterSelect
        value="long"
        onChange={mockOnChange}
        options={longOptions}
      />
    );

    expect(screen.getByText('This is a very long option label that should be displayed correctly')).toBeInTheDocument();
  });

  test('handles options with empty values', () => {
    const emptyValueOptions = [
      { value: '', label: 'Empty Value' },
      { value: 'valid', label: 'Valid Value' },
    ];

    render(
      <UserFilterSelect
        value=""
        onChange={mockOnChange}
        options={emptyValueOptions}
      />
    );

    expect(screen.getByText('Empty Value')).toBeInTheDocument();
    expect(screen.getByText('Valid Value')).toBeInTheDocument();
  });

  test('handles options with empty labels', () => {
    const emptyLabelOptions = [
      { value: 'empty', label: '' },
      { value: 'valid', label: 'Valid Label' },
    ];

    render(
      <UserFilterSelect
        value="empty"
        onChange={mockOnChange}
        options={emptyLabelOptions}
      />
    );

    expect(screen.getByText('Valid Label')).toBeInTheDocument();
  });

  test('maintains selected value after re-render', () => {
    const { rerender } = render(
      <UserFilterSelect
        value="verified"
        onChange={mockOnChange}
        options={mockOptions}
      />
    );

    expect(screen.getByRole('combobox')).toHaveValue('verified');

    rerender(
      <UserFilterSelect
        value="verified"
        onChange={mockOnChange}
        options={mockOptions}
      />
    );

    expect(screen.getByRole('combobox')).toHaveValue('verified');
  });

  test('updates value when prop changes', () => {
    const { rerender } = render(
      <UserFilterSelect
        value="all"
        onChange={mockOnChange}
        options={mockOptions}
      />
    );

    expect(screen.getByRole('combobox')).toHaveValue('all');

    rerender(
      <UserFilterSelect
        value="unverified"
        onChange={mockOnChange}
        options={mockOptions}
      />
    );

    expect(screen.getByRole('combobox')).toHaveValue('unverified');
  });

  test('handles rapid option changes', () => {
    render(
      <UserFilterSelect
        value="all"
        onChange={mockOnChange}
        options={mockOptions}
      />
    );

    const select = screen.getByRole('combobox');
    
    fireEvent.change(select, { target: { value: 'verified' } });
    fireEvent.change(select, { target: { value: 'unverified' } });
    fireEvent.change(select, { target: { value: 'all' } });

    expect(mockOnChange).toHaveBeenCalledWith('verified');
    expect(mockOnChange).toHaveBeenCalledWith('unverified');
    expect(mockOnChange).toHaveBeenCalledWith('all');
    expect(mockOnChange).toHaveBeenCalledTimes(3);
  });

  test('handles edge case with null onChange', () => {
    render(
      <UserFilterSelect
        value="all"
        onChange={null as unknown as (value: string) => void}
        options={mockOptions}
      />
    );

    const select = screen.getByRole('combobox');
    expect(select).toBeInTheDocument();
    expect(screen.getByText('All Users')).toBeInTheDocument();
  });

  test('handles edge case with undefined onChange', () => {
    render(
      <UserFilterSelect
        value="all"
        onChange={undefined as unknown as (value: string) => void}
        options={mockOptions}
      />
    );

    const select = screen.getByRole('combobox');
    expect(select).toBeInTheDocument();
    expect(screen.getByText('All Users')).toBeInTheDocument();
  });

  test('renders with different initial values', () => {
    const { rerender } = render(
      <UserFilterSelect
        value="verified"
        onChange={mockOnChange}
        options={mockOptions}
      />
    );

    expect(screen.getByRole('combobox')).toHaveValue('verified');

    rerender(
      <UserFilterSelect
        value="unverified"
        onChange={mockOnChange}
        options={mockOptions}
      />
    );

    expect(screen.getByRole('combobox')).toHaveValue('unverified');
  });

  test('handles options with duplicate values', () => {
    const duplicateOptions = [
      { value: 'duplicate', label: 'First Option' },
      { value: 'duplicate', label: 'Second Option' },
    ];

    // Suppress console warning for duplicate keys in this test
    const originalError = console.error;
    console.error = jest.fn();

    render(
      <UserFilterSelect
        value="duplicate"
        onChange={mockOnChange}
        options={duplicateOptions}
      />
    );

    expect(screen.getByText('First Option')).toBeInTheDocument();
    expect(screen.getByText('Second Option')).toBeInTheDocument();

    // Restore console.error
    console.error = originalError;
  });
}); 