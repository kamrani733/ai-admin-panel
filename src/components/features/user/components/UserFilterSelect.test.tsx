import { render, screen, fireEvent } from '@testing-library/react';
import UserFilterSelect from './UserFilterSelect';

describe('UserFilterSelect Component', () => {
  const mockOptions = [
    { value: 'all', label: 'All' },
    { value: 'verified', label: 'Verified' },
    { value: 'unverified', label: 'Unverified' },
  ];
  const mockOnChange = jest.fn();

  test('renders select with options', () => {
    render(<UserFilterSelect value="all" onChange={mockOnChange} options={mockOptions} />);
    expect(screen.getByRole('combobox')).toBeInTheDocument();
    expect(screen.getByText('All')).toBeInTheDocument();
    expect(screen.getByText('Verified')).toBeInTheDocument();
    expect(screen.getByText('Unverified')).toBeInTheDocument();
  });

  test('displays correct selected value', () => {
    render(<UserFilterSelect value="verified" onChange={mockOnChange} options={mockOptions} />);
    const select = screen.getByRole('combobox');
    expect(select).toHaveValue('verified');
  });

  test('triggers onChange when value changes', () => {
    render(<UserFilterSelect value="all" onChange={mockOnChange} options={mockOptions} />);
    const select = screen.getByRole('combobox');
    fireEvent.change(select, { target: { value: 'verified' } });
    expect(mockOnChange).toHaveBeenCalledWith('verified');
  });
});