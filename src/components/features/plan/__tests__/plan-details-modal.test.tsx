import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import PlanDetailsModal from "../plan-details-modal";
import useGetPlan from "@/core/hook/plan/useGetplan";
import { Plan } from "@/core/types/plan.type";

// Mock the useGetPlan hook
jest.mock("@/core/hook/plan/useGetplan");
const mockUseGetPlan = useGetPlan as jest.MockedFunction<typeof useGetPlan>;

// Mock UI components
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
  DialogDescription: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="dialog-description">{children}</div>
  ),
}));

jest.mock("@/components/ui/skeleton", () => ({
  Skeleton: ({ className }: { className?: string }) => (
    <div data-testid="skeleton" className={className}></div>
  ),
}));

// Mock icons
jest.mock("lucide-react", () => ({
  Calendar: () => <div data-testid="calendar-icon" />,
  DollarSign: () => <div data-testid="dollar-sign-icon" />,
  MessageSquare: () => <div data-testid="message-square-icon" />,
  Percent: () => <div data-testid="percent-icon" />,
  Clock: () => <div data-testid="clock-icon" />,
  FileText: () => <div data-testid="file-text-icon" />,
}));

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
  title: "Premium Plan",
  description: "This is a premium plan with advanced features",
  features: ["Feature 1", "Feature 2", "Feature 3"],
  duration: 30,
  price: 29.99,
  chatLimit: 1000,
  vat: 20,
  createdAt: "2024-01-01T00:00:00Z",
  updatedAt: "2024-01-02T00:00:00Z",
};

const defaultProps = {
  planId: "test-plan-id",
  isOpen: true,
  onClose: jest.fn(),
};

describe("PlanDetailsModal", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders loading state correctly", () => {
    mockUseGetPlan.mockReturnValue({
      plan: undefined,
      isLoading: true,
      isError: false,
      error: null,
      data: undefined,
    });

    render(<PlanDetailsModal {...defaultProps} />, {
      wrapper: createWrapper(),
    });

    expect(screen.getByTestId("dialog")).toHaveAttribute("data-open", "true");
    expect(screen.getAllByTestId("skeleton")).toHaveLength(3);
  });

  it("renders error state correctly when plan is not found", () => {
    const errorMessage = "Plan not found";
    mockUseGetPlan.mockReturnValue({
      plan: undefined,
      isLoading: false,
      isError: true,
      error: new Error(errorMessage),
      data: undefined,
    });

    render(<PlanDetailsModal {...defaultProps} />, {
      wrapper: createWrapper(),
    });

    expect(screen.getByTestId("dialog-title")).toHaveTextContent(
      "Plan Not Found"
    );
    expect(screen.getByText("Error loading plan")).toBeInTheDocument();
    expect(screen.getByText(errorMessage)).toBeInTheDocument();
    expect(screen.getByTestId("file-text-icon")).toBeInTheDocument();
  });

  it("renders error state correctly when plan is null", () => {
    mockUseGetPlan.mockReturnValue({
      plan: undefined,
      isLoading: false,
      isError: false,
      error: null,
      data: undefined,
    });

    render(<PlanDetailsModal {...defaultProps} />, {
      wrapper: createWrapper(),
    });

    expect(screen.getByTestId("dialog-title")).toHaveTextContent(
      "Plan Not Found"
    );
    expect(screen.getByText("Error loading plan")).toBeInTheDocument();
    expect(
      screen.getByText("Plan may have been deleted or is unavailable")
    ).toBeInTheDocument();
  });

  it("renders plan details correctly when plan is loaded", () => {
    mockUseGetPlan.mockReturnValue({
      plan: mockPlan,
      isLoading: false,
      isError: false,
      error: null,
      data: { success: true, data: mockPlan, message: "Success", code: 200 },
    });

    render(<PlanDetailsModal {...defaultProps} />, {
      wrapper: createWrapper(),
    });

    // Check price display
    expect(screen.getByText("Price")).toBeInTheDocument();
    expect(screen.getByText("$29.99")).toBeInTheDocument();

    // Check duration display
    expect(screen.getByText("Duration")).toBeInTheDocument();
    expect(screen.getByText("30 days")).toBeInTheDocument();

    // Check chat limit display
    expect(screen.getByText("Chat Limit")).toBeInTheDocument();
    expect(screen.getByText("1000")).toBeInTheDocument();

    // Check VAT display
    expect(screen.getByText("VAT")).toBeInTheDocument();
    expect(screen.getByText("20%")).toBeInTheDocument();
  });

  it("renders plan metadata correctly", () => {
    mockUseGetPlan.mockReturnValue({
      plan: mockPlan,
      isLoading: false,
      isError: false,
      error: null,
      data: { success: true, data: mockPlan, message: "Success", code: 200 },
    });

    render(<PlanDetailsModal {...defaultProps} />, {
      wrapper: createWrapper(),
    });

    expect(screen.getByText(`Plan ID: ${mockPlan.id}`)).toBeInTheDocument();
    expect(screen.getByText(/Created:/)).toBeInTheDocument();
    expect(screen.getByText(/Updated:/)).toBeInTheDocument();
  });

  it("renders plan description correctly", () => {
    mockUseGetPlan.mockReturnValue({
      plan: mockPlan,
      isLoading: false,
      isError: false,
      error: null,
      data: { success: true, data: mockPlan, message: "Success", code: 200 },
    });

    render(<PlanDetailsModal {...defaultProps} />, {
      wrapper: createWrapper(),
    });

    expect(screen.getByText("Description")).toBeInTheDocument();
    expect(screen.getByText(mockPlan.description)).toBeInTheDocument();
  });

  it("renders plan features correctly", () => {
    mockUseGetPlan.mockReturnValue({
      plan: mockPlan,
      isLoading: false,
      isError: false,
      error: null,
      data: { success: true, data: mockPlan, message: "Success", code: 200 },
    });

    render(<PlanDetailsModal {...defaultProps} />, {
      wrapper: createWrapper(),
    });

    expect(screen.getByText("Features")).toBeInTheDocument();
    mockPlan.features.forEach((feature) => {
      expect(screen.getByText(feature)).toBeInTheDocument();
    });
  });

  it("renders fallback text when no description is provided", () => {
    const planWithoutDescription = { ...mockPlan, description: "" };
    mockUseGetPlan.mockReturnValue({
      plan: planWithoutDescription,
      isLoading: false,
      isError: false,
      error: null,
      data: {
        success: true,
        data: planWithoutDescription,
        message: "Success",
        code: 200,
      },
    });

    render(<PlanDetailsModal {...defaultProps} />, {
      wrapper: createWrapper(),
    });

    expect(screen.getByText("No description available")).toBeInTheDocument();
  });

  it("renders fallback text when no features are provided", () => {
    const planWithoutFeatures = { ...mockPlan, features: [] };
    mockUseGetPlan.mockReturnValue({
      plan: planWithoutFeatures,
      isLoading: false,
      isError: false,
      error: null,
      data: {
        success: true,
        data: planWithoutFeatures,
        message: "Success",
        code: 200,
      },
    });

    render(<PlanDetailsModal {...defaultProps} />, {
      wrapper: createWrapper(),
    });

    expect(screen.getByText("No features listed")).toBeInTheDocument();
  });

  it("renders all required icons", () => {
    mockUseGetPlan.mockReturnValue({
      plan: mockPlan,
      isLoading: false,
      isError: false,
      error: null,
      data: { success: true, data: mockPlan, message: "Success", code: 200 },
    });

    render(<PlanDetailsModal {...defaultProps} />, {
      wrapper: createWrapper(),
    });

    expect(screen.getAllByTestId("dollar-sign-icon")).toHaveLength(1);
    expect(screen.getAllByTestId("clock-icon")).toHaveLength(2); // One for duration, one for updated time
    expect(screen.getByTestId("message-square-icon")).toBeInTheDocument();
    expect(screen.getByTestId("percent-icon")).toBeInTheDocument();
    expect(screen.getByTestId("file-text-icon")).toBeInTheDocument();
    expect(screen.getByTestId("calendar-icon")).toBeInTheDocument();
  });

  it("calls onClose when dialog is closed", () => {
    const mockOnClose = jest.fn();
    mockUseGetPlan.mockReturnValue({
      plan: mockPlan,
      isLoading: false,
      isError: false,
      error: null,
      data: { success: true, data: mockPlan, message: "Success", code: 200 },
    });

    render(<PlanDetailsModal {...defaultProps} onClose={mockOnClose} />, {
      wrapper: createWrapper(),
    });

    fireEvent.click(screen.getByTestId("dialog-close"));
    expect(mockOnClose).toHaveBeenCalled();
  });

  it("does not render when isOpen is false", () => {
    mockUseGetPlan.mockReturnValue({
      plan: mockPlan,
      isLoading: false,
      isError: false,
      error: null,
      data: { success: true, data: mockPlan, message: "Success", code: 200 },
    });

    render(<PlanDetailsModal {...defaultProps} isOpen={false} />, {
      wrapper: createWrapper(),
    });

    expect(screen.getByTestId("dialog")).toHaveAttribute("data-open", "false");
  });

  it("handles plan without createdAt and updatedAt", () => {
    const planWithoutDates = {
      ...mockPlan,
      createdAt: undefined,
      updatedAt: undefined,
    };
    mockUseGetPlan.mockReturnValue({
      plan: { ...planWithoutDates, createdAt: "", updatedAt: "" },
      isLoading: false,
      isError: false,
      error: null,
      data: {
        success: true,
        data: { ...planWithoutDates, createdAt: "", updatedAt: "" },
        message: "Success",
        code: 200,
      },
    });

    render(<PlanDetailsModal {...defaultProps} />, {
      wrapper: createWrapper(),
    });

    expect(screen.getByText(`Plan ID: ${mockPlan.id}`)).toBeInTheDocument();
    expect(screen.queryByText(/Created:/)).not.toBeInTheDocument();
    expect(screen.queryByText(/Updated:/)).not.toBeInTheDocument();
  });

  it("calls useGetPlan with correct planId", () => {
    mockUseGetPlan.mockReturnValue({
      plan: mockPlan,
      isLoading: false,
      isError: false,
      error: null,
      data: { success: true, data: mockPlan, message: "Success", code: 200 },
    });

    render(<PlanDetailsModal {...defaultProps} />, {
      wrapper: createWrapper(),
    });

    expect(mockUseGetPlan).toHaveBeenCalledWith({ planId: "test-plan-id" });
  });

  it("formats price correctly with two decimal places", () => {
    const planWithWholePrice = { ...mockPlan, price: 30 };
    mockUseGetPlan.mockReturnValue({
      plan: planWithWholePrice,
      isLoading: false,
      isError: false,
      error: null,
      data: {
        success: true,
        data: planWithWholePrice,
        message: "Success",
        code: 200,
      },
    });

    render(<PlanDetailsModal {...defaultProps} />, {
      wrapper: createWrapper(),
    });

    expect(screen.getByText("$30.00")).toBeInTheDocument();
  });
});
