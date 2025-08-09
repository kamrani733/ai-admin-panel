import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import ColumnAction from "../column-action";
import { useDeletePlan } from "@/core/hook/plan/useDeletePlan";
import { Plan } from "@/core/types/plan.type";
import { Row } from "@tanstack/react-table";

jest.mock("@/core/hook/plan/useDeletePlan");
const mockUseDeletePlan = useDeletePlan as jest.MockedFunction<
  typeof useDeletePlan
>;

jest.mock("../plan-details-modal", () => {
  const MockPlanDetailsModal = ({ isOpen, onClose, planId }: { isOpen: boolean; onClose: () => void; planId: string }) => {
    return (
      <div
        data-testid="plan-details-modal"
        data-open={isOpen}
        data-plan-id={planId}
      >
        {isOpen && (
          <>
            <div>Plan Details Modal</div>
            <button data-testid="close-details-modal" onClick={onClose}>
              Close Details
            </button>
          </>
        )}
      </div>
    );
  };
  MockPlanDetailsModal.displayName = 'MockPlanDetailsModal';
  return MockPlanDetailsModal;
});

jest.mock("../plan-create-modal", () => {
  const MockPlanCreateModal = ({
    isOpen,
    onClose,
    isEditing,
    initialData,
  }: {
    isOpen: boolean;
    onClose: () => void;
    isEditing: boolean;
    initialData?: unknown;
  }) => {
    return (
      <div
        data-testid="plan-create-modal"
        data-open={isOpen}
        data-editing={isEditing}
        data-initial-data={initialData ? JSON.stringify(initialData) : ""}
      >
        {isOpen && (
          <>
            <div>Plan Create Modal</div>
            <button data-testid="close-create-modal" onClick={onClose}>
              Close Create
            </button>
          </>
        )}
      </div>
    );
  };
  MockPlanCreateModal.displayName = 'MockPlanCreateModal';
  return MockPlanCreateModal;
});

jest.mock("@/components/ui/dialog", () => ({
  Dialog: ({ children, open, onOpenChange }: { children: React.ReactNode; open: boolean; onOpenChange: (open: boolean) => void }) => (
    <div data-testid="dialog" data-open={open}>
      {open && children}
      <button data-testid="dialog-close" onClick={() => onOpenChange(false)}>
        Close Dialog
      </button>
    </div>
  ),
  DialogContent: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="dialog-content">{children}</div>
  ),
  DialogHeader: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="dialog-header">{children}</div>
  ),
  DialogTitle: ({ children }: { children: React.ReactNode }) => (
    <h2 data-testid="dialog-title">{children}</h2>
  ),
  DialogDescription: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="dialog-description">{children}</div>
  ),
  DialogFooter: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="dialog-footer">{children}</div>
  ),
}));

jest.mock("@/components/ui/dropdown-menu", () => ({
  DropdownMenu: ({ children, open, onOpenChange }: { children: React.ReactNode; open?: boolean; onOpenChange?: (open: boolean) => void }) => (
    <div data-testid="dropdown-menu" data-open={open}>
      {children}
      <button data-testid="dropdown-close" onClick={() => onOpenChange?.(false)}>
        Close Dropdown
      </button>
    </div>
  ),
  DropdownMenuTrigger: ({ children, className, onClick }: { children: React.ReactNode; className?: string; onClick?: () => void }) => (
    <button
      data-testid="dropdown-trigger"
      className={className}
      onClick={onClick}
    >
      {children}
    </button>
  ),
  DropdownMenuContent: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="dropdown-content">{children}</div>
  ),
  DropdownMenuItem: ({ children, onSelect, variant }: { children: React.ReactNode; onSelect?: () => void; variant?: string }) => (
    <button
      data-testid="dropdown-item"
      data-variant={variant}
      onClick={() => onSelect && onSelect()}
    >
      {children}
    </button>
  ),
  DropdownMenuSeparator: () => <div data-testid="dropdown-separator" />,
}));

jest.mock("lucide-react", () => ({
  MoreHorizontal: () => <div data-testid="more-horizontal-icon" />,
}));

const mockWriteText = jest.fn();
Object.assign(navigator, {
  clipboard: {
    writeText: mockWriteText,
  },
});

const mockDeletePlan = jest.fn();

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });
  const Wrapper = ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
  Wrapper.displayName = 'TestWrapper';
  return Wrapper;
};

const mockPlan: Plan = {
  id: "test-plan-id",
  title: "Test Plan",
  description: "Test plan description",
  features: ["Feature 1", "Feature 2"],
  duration: 30,
  price: 29.99,
  chatLimit: 1000,
  vat: 20,
  createdAt: "2024-01-01T00:00:00Z",
  updatedAt: "2024-01-02T00:00:00Z",
};

const mockRow: Row<Plan> = {
  original: mockPlan,
} as Row<Plan>;

describe("ColumnAction", () => {
  beforeEach(() => {
    jest.clearAllMocks();

    mockUseDeletePlan.mockReturnValue({
      isPending: false,
      mutate: mockDeletePlan,
    });
  });

  it("renders dropdown trigger correctly", () => {
    render(<ColumnAction row={mockRow} />, { wrapper: createWrapper() });

    expect(screen.getByTestId("dropdown-trigger")).toBeInTheDocument();
    expect(screen.getByTestId("more-horizontal-icon")).toBeInTheDocument();
    expect(screen.getByText("Open menu")).toBeInTheDocument();
  });

  it("renders dropdown menu items when opened", () => {
    render(<ColumnAction row={mockRow} />, { wrapper: createWrapper() });

    fireEvent.click(screen.getByTestId("dropdown-trigger"));

    expect(screen.getByTestId("dropdown-content")).toBeInTheDocument();
    expect(screen.getByText("Copy Plan ID")).toBeInTheDocument();
    expect(screen.getByText("View Detail")).toBeInTheDocument();
    expect(screen.getByText("Edit Plan")).toBeInTheDocument();
    expect(screen.getByText("Delete Plan")).toBeInTheDocument();
    expect(screen.getByTestId("dropdown-separator")).toBeInTheDocument();
  });

  it("copies plan ID to clipboard when Copy Plan ID is clicked", () => {
    render(<ColumnAction row={mockRow} />, { wrapper: createWrapper() });

    fireEvent.click(screen.getByTestId("dropdown-trigger"));

    const copyButton = screen.getByText("Copy Plan ID");
    fireEvent.click(copyButton);

    expect(mockWriteText).toHaveBeenCalledWith(mockPlan.id);
  });

  it("opens plan details modal when View Detail is clicked", () => {
    render(<ColumnAction row={mockRow} />, { wrapper: createWrapper() });

    fireEvent.click(screen.getByTestId("dropdown-trigger"));

    fireEvent.click(screen.getByText("View Detail"));

    expect(screen.getByTestId("plan-details-modal")).toHaveAttribute(
      "data-open",
      "true"
    );
    expect(screen.getByTestId("plan-details-modal")).toHaveAttribute(
      "data-plan-id",
      mockPlan.id
    );
    expect(screen.getByText("Plan Details Modal")).toBeInTheDocument();
  });

  it("opens plan create modal in edit mode when Edit Plan is clicked", () => {
    render(<ColumnAction row={mockRow} />, { wrapper: createWrapper() });

    fireEvent.click(screen.getByTestId("dropdown-trigger"));

    fireEvent.click(screen.getByText("Edit Plan"));

    expect(screen.getByTestId("plan-create-modal")).toHaveAttribute(
      "data-open",
      "true"
    );
    expect(screen.getByTestId("plan-create-modal")).toHaveAttribute(
      "data-editing",
      "true"
    );
    expect(screen.getByTestId("plan-create-modal")).toHaveAttribute(
      "data-initial-data",
      JSON.stringify(mockPlan)
    );
    expect(screen.getByText("Plan Create Modal")).toBeInTheDocument();
  });

  it("opens delete confirmation dialog when Delete Plan is clicked", () => {
    render(<ColumnAction row={mockRow} />, { wrapper: createWrapper() });

    fireEvent.click(screen.getByTestId("dropdown-trigger"));

    fireEvent.click(screen.getByText("Delete Plan"));

    expect(screen.getByTestId("dialog")).toHaveAttribute("data-open", "true");
    expect(screen.getByTestId("dialog-title")).toHaveTextContent("Delete Plan");
    expect(screen.getByTestId("dialog-description")).toHaveTextContent(
      `Are you sure you want to delete the Plan with ${mockPlan.id} ID?`
    );
    expect(screen.getByText("Cancel")).toBeInTheDocument();
    expect(screen.getByText("Yes")).toBeInTheDocument();
  });

  it("closes delete dialog when Cancel is clicked", () => {
    render(<ColumnAction row={mockRow} />, { wrapper: createWrapper() });

    fireEvent.click(screen.getByTestId("dropdown-trigger"));
    fireEvent.click(screen.getByText("Delete Plan"));

    fireEvent.click(screen.getByText("Cancel"));

    expect(screen.getByTestId("dialog")).toHaveAttribute("data-open", "false");
  });

  it("calls delete function when Yes is clicked in delete dialog", () => {
    render(<ColumnAction row={mockRow} />, { wrapper: createWrapper() });

    fireEvent.click(screen.getByTestId("dropdown-trigger"));
    fireEvent.click(screen.getByText("Delete Plan"));

    fireEvent.click(screen.getByText("Yes"));

    expect(mockDeletePlan).toHaveBeenCalledWith(mockPlan.id);
  });

  it("disables buttons when delete is pending", () => {
    mockUseDeletePlan.mockReturnValue({
      isPending: true,
      mutate: mockDeletePlan,
    });

    render(<ColumnAction row={mockRow} />, { wrapper: createWrapper() });

    fireEvent.click(screen.getByTestId("dropdown-trigger"));
    fireEvent.click(screen.getByText("Delete Plan"));

    expect(screen.getByText("Cancel")).toBeDisabled();
    expect(screen.getByText("Yes")).toBeDisabled();
  });

  it("closes plan details modal when close button is clicked", () => {
    render(<ColumnAction row={mockRow} />, { wrapper: createWrapper() });

    fireEvent.click(screen.getByTestId("dropdown-trigger"));
    fireEvent.click(screen.getByText("View Detail"));

    fireEvent.click(screen.getByTestId("close-details-modal"));

    expect(screen.getByTestId("plan-details-modal")).toHaveAttribute(
      "data-open",
      "false"
    );
  });

  it("closes plan create modal when close button is clicked", () => {
    render(<ColumnAction row={mockRow} />, { wrapper: createWrapper() });

    fireEvent.click(screen.getByTestId("dropdown-trigger"));
    fireEvent.click(screen.getByText("Edit Plan"));

    fireEvent.click(screen.getByTestId("close-create-modal"));

    expect(screen.getByTestId("plan-create-modal")).toHaveAttribute(
      "data-open",
      "false"
    );
  });

  it("renders delete menu item with destructive variant", () => {
    render(<ColumnAction row={mockRow} />, { wrapper: createWrapper() });

    fireEvent.click(screen.getByTestId("dropdown-trigger"));

    const deleteItem = screen
      .getByText("Delete Plan")
      .closest('[data-testid="dropdown-item"]');
    expect(deleteItem).toHaveAttribute("data-variant", "destructive");
  });

  it("has correct styling classes for dropdown trigger", () => {
    render(<ColumnAction row={mockRow} />, { wrapper: createWrapper() });

    const trigger = screen.getByTestId("dropdown-trigger");
    expect(trigger).toHaveClass(
      "h-8",
      "w-8",
      "p-0",
      "flex",
      "items-center",
      "justify-center",
      "rounded-full",
      "hover:bg-gray-100",
      "focus:bg-gray-100"
    );
  });

  it("opens correct modal when menu items are clicked", () => {
    render(<ColumnAction row={mockRow} />, { wrapper: createWrapper() });

    fireEvent.click(screen.getByTestId("dropdown-trigger"));

    fireEvent.click(screen.getByText("View Detail"));

    expect(screen.getByTestId("plan-details-modal")).toHaveAttribute(
      "data-open",
      "true"
    );
  });
});
