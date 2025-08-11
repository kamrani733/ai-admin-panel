import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import ColumnAction from '../column-action';
import { useDeletePlan } from '@/core/hook/plan/useDeletePlan';
import { Plan } from '@/core/types/plan.type';
import { Row } from '@tanstack/react-table';

// Mock UI components
jest.mock('@/components/ui/dialog', () => ({
  Dialog: ({ children, open }: { children: React.ReactNode; open: boolean }) => open ? <div role="dialog">{children}</div> : null,
  DialogContent: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  DialogHeader: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  DialogTitle: ({ children }: { children: React.ReactNode }) => <h2>{children}</h2>,
  DialogDescription: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  DialogFooter: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

jest.mock('@/components/ui/dropdown-menu', () => ({
  DropdownMenu: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  DropdownMenuContent: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  DropdownMenuItem: ({ children, onSelect, variant }: { children: React.ReactNode; onSelect?: () => void; variant?: string }) => (
    <button onClick={onSelect} className={variant}>{children}</button>
  ),
  DropdownMenuSeparator: () => <hr />,
  DropdownMenuTrigger: ({ children }: { children: React.ReactNode }) => <button role="button">{children}</button>,
}));

// Mock lucide-react icons
jest.mock('lucide-react', () => ({
  MoreHorizontal: () => <span>MoreHorizontal</span>,
}));

// Mock modal components
jest.mock('../plan-details-modal', () => {
  return function PlanDetailsModal({ isOpen }: { isOpen: boolean }) {
    return isOpen ? <div>Plan Details Modal</div> : null;
  };
});

jest.mock('../plan-create-modal', () => {
  return function PlanCreateModal({ isOpen }: { isOpen: boolean }) {
    return isOpen ? <div>Plan Create Modal</div> : null;
  };
});

jest.mock('@/core/hook/plan/useDeletePlan');

const mockClipboard = jest.fn();
Object.assign(navigator, {
  clipboard: { writeText: mockClipboard },
});

const mockDeletePlan = jest.fn();
const mockUseDeletePlan = useDeletePlan as jest.MockedFunction<typeof useDeletePlan>;

const TestWrapper = ({ children }: { children: React.ReactNode }) => {
  const client = new QueryClient();
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
};

const testPlan: Plan = {
  id: '123',
  title: 'Basic',
  description: 'Basic plan',
  features: ['Chat'],
  duration: 30,
  price: 10,
  chatLimit: 100,
  vat: 20,
  createdAt: '2024-01-01T00:00:00Z',
  updatedAt: '2024-01-01T00:00:00Z',
};

const mockRow: Row<Plan> = { original: testPlan } as Row<Plan>;

describe('ColumnAction', () => {
  beforeEach(() => {
    mockUseDeletePlan.mockReturnValue({
      isPending: false,
      mutate: mockDeletePlan,
    });
  });

  it('shows menu options', () => {
    render(<ColumnAction row={mockRow} />, { wrapper: TestWrapper });
    
    expect(screen.getByText('Copy Plan ID')).toBeInTheDocument();
    expect(screen.getByText('View Detail')).toBeInTheDocument();
    expect(screen.getByText('Edit Plan')).toBeInTheDocument();
    expect(screen.getByText('Delete Plan')).toBeInTheDocument();
  });

  it('copies ID', () => {
    render(<ColumnAction row={mockRow} />, { wrapper: TestWrapper });
    fireEvent.click(screen.getByText('Copy Plan ID'));
    
    expect(mockClipboard).toHaveBeenCalledWith('123');
  });

  it('opens view details modal', () => {
    render(<ColumnAction row={mockRow} />, { wrapper: TestWrapper });
    fireEvent.click(screen.getByText('View Detail'));
    
    expect(screen.getByText('Plan Details Modal')).toBeInTheDocument();
  });

  it('opens edit plan modal', () => {
    render(<ColumnAction row={mockRow} />, { wrapper: TestWrapper });
    fireEvent.click(screen.getByText('Edit Plan'));
    
    expect(screen.getByText('Plan Create Modal')).toBeInTheDocument();
  });

  it('deletes plan', () => {
    render(<ColumnAction row={mockRow} />, { wrapper: TestWrapper });
    fireEvent.click(screen.getByText('Delete Plan'));
    fireEvent.click(screen.getByText('Yes'));
    
    expect(mockDeletePlan).toHaveBeenCalledWith('123');
  });
});
