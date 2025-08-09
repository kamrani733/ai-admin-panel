import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import PlanCreateModal from "../plan-create-modal";
import { useCreatePlan } from "@/core/hook/plan/useCreatePlan";
import { useEditPlan } from "@/core/hook/plan/useEditPlan";
import { Plan } from "@/core/types/plan.type";

jest.mock("@/core/hook/plan/useCreatePlan");
jest.mock("@/core/hook/plan/useEditPlan");

const mockPush = jest.fn();
jest.mock("next/navigation", () => ({
  useRouter: () => ({
    push: mockPush,
    replace: jest.fn(),
    back: jest.fn(),
    forward: jest.fn(),
    refresh: jest.fn(),
    prefetch: jest.fn(),
  }),
}));

jest.mock("@/components/ui/dialog", () => ({
  Dialog: ({ children, open, onOpenChange }: { children: React.ReactNode; open: boolean; onOpenChange: (open: boolean) => void }) => (
    <div data-testid="dialog" data-open={open}>
      {open && children}
      <button data-testid="dialog-close" onClick={() => onOpenChange(false)}>
        Close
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
}));

jest.mock("@/components/ui/form", () => ({
  Form: ({ children }: { children: React.ReactNode }) => <div data-testid="form">{children}</div>,
  FormControl: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="form-control">{children}</div>
  ),
  FormField: ({ render, name }: { render: (props: { field: { name: string; onChange: () => void; value: string } }) => React.ReactNode; name: string }) => (
    <div data-testid={`form-field-${name}`}>
      {render({ field: { name, onChange: jest.fn(), value: "" } })}
    </div>
  ),
  FormItem: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="form-item">{children}</div>
  ),
  FormLabel: ({ children }: { children: React.ReactNode }) => (
    <label data-testid="form-label">{children}</label>
  ),
  FormMessage: () => <div data-testid="form-message"></div>,
}));

jest.mock("@/components/ui/input", () => {
  const MockInput = (props: {
    name?: string;
    placeholder?: string;
    disabled?: boolean;
    type?: string;
    step?: string;
    [key: string]: unknown;
  }) => {
    return (
      <input
        data-testid={`input-${props.name || "default"}`}
        placeholder={props.placeholder}
        disabled={props.disabled}
        type={props.type || "text"}
        step={props.step}
        {...props}
      />
    );
  };
  MockInput.displayName = 'MockInput';
  return MockInput;
});

jest.mock("@/components/ui/textarea", () => ({
  Textarea: (props: {
    placeholder?: string;
    disabled?: boolean;
    [key: string]: unknown;
  }) => (
    <textarea
      data-testid="textarea"
      placeholder={props.placeholder}
      disabled={props.disabled}
      {...props}
    />
  ),
}));

jest.mock("@/components/ui/button", () => {
  const MockButton = ({
    children,
    onClick,
    disabled,
    type,
    className,
    ...props
  }: {
    children?: React.ReactNode;
    onClick?: () => void;
    disabled?: boolean;
    type?: string;
    variant?: string;
    size?: string;
    className?: string;
    [key: string]: unknown;
  }) => {
    return (
      <button
        data-testid={`button-${type || "button"}`}
        onClick={onClick}
        disabled={disabled}
        className={className}
        {...props}
      >
        {children}
      </button>
    );
  };
  MockButton.displayName = 'MockButton';
  return MockButton;
});

jest.mock("lucide-react", () => ({
  Loader2: () => <div data-testid="loader2-icon" />,
  Plus: () => <div data-testid="plus-icon" />,
  Trash2: () => <div data-testid="trash2-icon" />,
  DollarSign: () => <div data-testid="dollar-sign-icon" />,
  Clock: () => <div data-testid="clock-icon" />,
  MessageSquare: () => <div data-testid="message-square-icon" />,
  Percent: () => <div data-testid="percent-icon" />,
  Save: () => <div data-testid="save-icon" />,
}));

const mockUseCreatePlan = useCreatePlan as jest.MockedFunction<
  typeof useCreatePlan
>;
const mockUseEditPlan = useEditPlan as jest.MockedFunction<typeof useEditPlan>;

const mockCreatePlan = jest.fn();
const mockEditPlan = jest.fn();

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
  id: "1",
  title: "Premium Plan",
  description: "Premium plan description",
  features: ["Feature 1", "Feature 2"],
  duration: 30,
  price: 25.99,
  chatLimit: 500,
  vat: 20,
  createdAt: "2024-01-01T00:00:00Z",
  updatedAt: "2024-01-01T00:00:00Z",
};

const defaultProps = {
  isOpen: true,
  onClose: jest.fn(),
  isEditing: false,
};

describe("PlanCreateModal", () => {
  beforeEach(() => {
    jest.clearAllMocks();

    mockUseCreatePlan.mockReturnValue({
      mutate: mockCreatePlan,
      isPending: false,
    });

    mockUseEditPlan.mockReturnValue({
      mutate: mockEditPlan,
      isPending: false,
    });
  });

  it("renders create modal correctly when isOpen is true", () => {
    render(<PlanCreateModal {...defaultProps} />, { wrapper: createWrapper() });

    expect(screen.getByTestId("dialog")).toHaveAttribute("data-open", "true");
    expect(screen.getByTestId("dialog-title")).toHaveTextContent(
      "Create New Plan"
    );
    expect(screen.getByTestId("form")).toBeInTheDocument();
  });

  it("renders edit modal correctly when isEditing is true", () => {
    render(
      <PlanCreateModal
        {...defaultProps}
        isEditing={true}
        initialData={mockPlan}
      />,
      { wrapper: createWrapper() }
    );

    expect(screen.getByTestId("dialog-title")).toHaveTextContent("Edit Plan");
    expect(screen.getByTestId("button-submit")).toHaveTextContent(
      "Update Plan"
    );
  });

  it("does not render when isOpen is false", () => {
    render(<PlanCreateModal {...defaultProps} isOpen={false} />, {
      wrapper: createWrapper(),
    });

    expect(screen.getByTestId("dialog")).toHaveAttribute("data-open", "false");
  });

  it("renders all form fields correctly", () => {
    render(<PlanCreateModal {...defaultProps} />, { wrapper: createWrapper() });

    expect(screen.getByTestId("form-field-title")).toBeInTheDocument();
    expect(screen.getByTestId("form-field-description")).toBeInTheDocument();
    expect(screen.getByTestId("form-field-features.0")).toBeInTheDocument();
    expect(screen.getByTestId("form-field-price")).toBeInTheDocument();
    expect(screen.getByTestId("form-field-vat")).toBeInTheDocument();
    expect(screen.getByTestId("form-field-duration")).toBeInTheDocument();
    expect(screen.getByTestId("form-field-chatLimit")).toBeInTheDocument();
  });

  it("renders icons correctly", () => {
    render(<PlanCreateModal {...defaultProps} />, { wrapper: createWrapper() });

    expect(screen.getByTestId("plus-icon")).toBeInTheDocument();
    expect(screen.getAllByTestId("dollar-sign-icon")).toHaveLength(2);
    expect(screen.getAllByTestId("percent-icon")).toHaveLength(2);
    expect(screen.getAllByTestId("clock-icon")).toHaveLength(2);
    expect(screen.getAllByTestId("message-square-icon")).toHaveLength(2);
    expect(screen.getByTestId("save-icon")).toBeInTheDocument();
  });

  it("shows loading state when creating", () => {
    mockUseCreatePlan.mockReturnValue({
      mutate: mockCreatePlan,
      isPending: true,
    });

    render(<PlanCreateModal {...defaultProps} />, { wrapper: createWrapper() });

    expect(screen.getByTestId("loader2-icon")).toBeInTheDocument();
    expect(screen.getByTestId("button-submit")).toBeDisabled();
  });

  it("shows loading state when editing", () => {
    mockUseEditPlan.mockReturnValue({
      mutate: mockEditPlan,
      isPending: true,
    });

    render(
      <PlanCreateModal
        {...defaultProps}
        isEditing={true}
        initialData={mockPlan}
      />,
      { wrapper: createWrapper() }
    );

    expect(screen.getByTestId("loader2-icon")).toBeInTheDocument();
    expect(screen.getByTestId("button-submit")).toBeDisabled();
  });

  it("calls onClose when dialog close button is clicked", () => {
    const mockOnClose = jest.fn();
    render(<PlanCreateModal {...defaultProps} onClose={mockOnClose} />, {
      wrapper: createWrapper(),
    });

    fireEvent.click(screen.getByTestId("dialog-close"));
    expect(mockOnClose).toHaveBeenCalled();
  });

  it("populates form with initial data when editing", () => {
    render(
      <PlanCreateModal
        {...defaultProps}
        isEditing={true}
        initialData={mockPlan}
      />,
      { wrapper: createWrapper() }
    );

    expect(screen.getByTestId("form")).toBeInTheDocument();
  });

  it("renders Add Feature button", () => {
    render(<PlanCreateModal {...defaultProps} />, { wrapper: createWrapper() });

    expect(screen.getByTestId("button-button")).toBeInTheDocument();
    expect(screen.getByTestId("plus-icon")).toBeInTheDocument();
  });

  it("renders submit button with correct text for create mode", () => {
    render(<PlanCreateModal {...defaultProps} />, { wrapper: createWrapper() });

    expect(screen.getByTestId("button-submit")).toHaveTextContent(
      "Create Plan"
    );
  });

  it("renders submit button with correct text for edit mode", () => {
    render(
      <PlanCreateModal
        {...defaultProps}
        isEditing={true}
        initialData={mockPlan}
      />,
      { wrapper: createWrapper() }
    );

    expect(screen.getByTestId("button-submit")).toHaveTextContent(
      "Update Plan"
    );
  });

  it("has correct form structure and sections", () => {
    render(<PlanCreateModal {...defaultProps} />, { wrapper: createWrapper() });

    expect(screen.getByText("Plan Features")).toBeInTheDocument();
    expect(
      screen.getByText("Add the key features and benefits of this plan")
    ).toBeInTheDocument();
    expect(screen.getByText("Pricing & Configuration")).toBeInTheDocument();
  });

  it("renders input placeholders correctly", () => {
    render(<PlanCreateModal {...defaultProps} />, { wrapper: createWrapper() });

    expect(
      screen.getByPlaceholderText("Enter a descriptive plan title")
    ).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText("Describe what this plan offers to customers")
    ).toBeInTheDocument();
    expect(screen.getByPlaceholderText("0.00")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("30")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("100")).toBeInTheDocument();
  });

  it("renders form labels correctly", () => {
    render(<PlanCreateModal {...defaultProps} />, { wrapper: createWrapper() });

    expect(screen.getByText("Plan Title")).toBeInTheDocument();
    expect(screen.getByText("Description")).toBeInTheDocument();
    expect(screen.getByText("Price")).toBeInTheDocument();
    expect(screen.getByText("VAT (%)")).toBeInTheDocument();
    expect(screen.getByText("Duration (days)")).toBeInTheDocument();
    expect(screen.getByText("Chat Limit")).toBeInTheDocument();
  });
});
