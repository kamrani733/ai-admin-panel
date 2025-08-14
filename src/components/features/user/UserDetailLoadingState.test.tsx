
import React from 'react';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom';
import UserDetailLoadingState from './UserDetailLoadingState'; 

describe('UserDetailLoadingState Component', () => {
  it('renders loading header correctly', () => {
    const { container } = render(<UserDetailLoadingState />);
    const pulseElements = container.querySelectorAll('.animate-pulse');
    expect(pulseElements.length).toBeGreaterThan(0); 
    expect(container.firstChild).toHaveClass('space-y-6'); 
  });

  it('renders personal information section placeholders', () => {
    const { container } = render(<UserDetailLoadingState />);
    const infoPlaceholders = container.querySelectorAll('.h-4.bg-gray-200.dark\\:bg-gray-700.rounded.w-full.animate-pulse');
    expect(infoPlaceholders.length).toBe(6); 
  });

  it('renders stats section placeholders', () => {
    const { container } = render(<UserDetailLoadingState />);
    const statsBoxes = container.querySelectorAll('.p-4.border.border-gray-200.dark\\:border-gray-700.rounded-lg');
    expect(statsBoxes.length).toBe(4); 
  });

  it('renders activity section placeholders', () => {
    const { container } = render(<UserDetailLoadingState />);
    const activityItems = container.querySelectorAll('.flex.items-center.gap-3.p-3.border.border-gray-200.dark\\:border-gray-700.rounded-lg');
    expect(activityItems.length).toBe(3); 
  });
});