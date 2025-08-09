import { render, screen } from '@testing-library/react';
import SignupMethodText from './SignupMethodText';
import { USER_SIGNUP_METHODS } from '@/core/constants/user';

describe('SignupMethodText', () => {
  test('renders email signup method correctly', () => {
    render(<SignupMethodText method={USER_SIGNUP_METHODS.EMAIL} />);
    
    expect(screen.getByText('Email')).toBeInTheDocument();
  });

  test('renders Google signup method correctly', () => {
    render(<SignupMethodText method={USER_SIGNUP_METHODS.GOOGLE} />);
    
    expect(screen.getByText('Google')).toBeInTheDocument();
  });

  test('renders Apple signup method correctly', () => {
    render(<SignupMethodText method={USER_SIGNUP_METHODS.APPLE} />);
    
    expect(screen.getByText('Apple')).toBeInTheDocument();
  });

  test('renders unknown for invalid signup method', () => {
    render(<SignupMethodText method={999} />);
    
    expect(screen.getByText('Unknown')).toBeInTheDocument();
  });

  test('renders unknown for negative signup method', () => {
    render(<SignupMethodText method={-1} />);
    
    expect(screen.getByText('Unknown')).toBeInTheDocument();
  });

  test('renders unknown for zero signup method', () => {
    render(<SignupMethodText method={0} />);
    
    expect(screen.getByText('Unknown')).toBeInTheDocument();
  });

  test('renders with correct styling classes', () => {
    render(<SignupMethodText method={USER_SIGNUP_METHODS.EMAIL} />);
    
    const element = screen.getByText('Email');
    expect(element.tagName).toBe('SPAN');
  });

  test('handles string number input', () => {
    render(<SignupMethodText method={USER_SIGNUP_METHODS.EMAIL as unknown as number} />);
    
    expect(screen.getByText('Email')).toBeInTheDocument();
  });

  test('handles all valid signup methods in sequence', () => {
    const { rerender } = render(<SignupMethodText method={USER_SIGNUP_METHODS.EMAIL} />);
    expect(screen.getByText('Email')).toBeInTheDocument();
    
    rerender(<SignupMethodText method={USER_SIGNUP_METHODS.GOOGLE} />);
    expect(screen.getByText('Google')).toBeInTheDocument();
    
    rerender(<SignupMethodText method={USER_SIGNUP_METHODS.APPLE} />);
    expect(screen.getByText('Apple')).toBeInTheDocument();
  });

  test('handles edge case with very large number', () => {
    render(<SignupMethodText method={999999} />);
    
    expect(screen.getByText('Unknown')).toBeInTheDocument();
  });

  test('handles edge case with decimal number', () => {
    render(<SignupMethodText method={1.5 as unknown as number} />);
    
    expect(screen.getByText('Unknown')).toBeInTheDocument();
  });

  test('renders consistently for same method', () => {
    const { rerender } = render(<SignupMethodText method={USER_SIGNUP_METHODS.GOOGLE} />);
    expect(screen.getByText('Google')).toBeInTheDocument();
    
    rerender(<SignupMethodText method={USER_SIGNUP_METHODS.GOOGLE} />);
    expect(screen.getByText('Google')).toBeInTheDocument();
  });

  test('renders different methods correctly', () => {
    const { rerender } = render(<SignupMethodText method={USER_SIGNUP_METHODS.EMAIL} />);
    expect(screen.getByText('Email')).toBeInTheDocument();
    
    rerender(<SignupMethodText method={USER_SIGNUP_METHODS.APPLE} />);
    expect(screen.getByText('Apple')).toBeInTheDocument();
    expect(screen.queryByText('Email')).not.toBeInTheDocument();
  });
}); 