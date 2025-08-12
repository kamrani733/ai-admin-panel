import React from "react";
import { render, screen } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import PlanDetailsModal from "../plan-details-modal";
import useGetPlan from "@/core/hook/plan/useGetplan";
import { Plan } from "@/core/types/plan.type";

// Mock UI components
jest.mock('@/components/ui/dialog', () => ({
  Dialog: ({ children, open }: { children: React.ReactNode; open: boolean }) => open ? <div role="dialog">{children}</div> : null,
  DialogContent: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  DialogHeader: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  DialogTitle: ({ children }: { children: React.ReactNode }) => <h2>{children}</h2>,
  DialogDescription: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

jest.mock("@/components/ui/skeleton", () => ({
  Skeleton: () => <div data-testid="skeleton" />,
}));

// Mock lucide-react icons
jest.mock("lucide-react", () => ({
  Calendar: () => <span>Calendar</span>,
  DollarSign: () => <span>DollarSign</span>,
  MessageSquare: () => <span>MessageSquare</span>,
  Percent: () => <span>Percent</span>,
  Clock: () => <span>Clock</span>,
  FileText: () => <span>FileText</span>,
}));

jest.mock("@/core/hook/plan/useGetplan");
const mockUseGetPlan = useGetPlan as jest.MockedFunction<typeof useGetPlan>;

const TestWrapper = ({ children }: { children: React.ReactNode }) => {
  const client = new QueryClient();
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
};

const mockPlan: Plan = {
  id: "123",
  title: "Premium",
  description: "Premium plan",
  features: ["Chat"],
  duration: 30,
  price: 30,
  chatLimit: 1000,
  vat: 20,
  createdAt: "2024-01-01T00:00:00Z",
  updatedAt: "2024-01-02T00:00:00Z",
};

const defaultProps = {
  planId: "123",
  isOpen: true,
  onClose: jest.fn(),
};

describe("PlanDetailsModal", () => {
  beforeEach(() => {
    mockUseGetPlan.mockReturnValue({
      plan: mockPlan,
      isLoading: false,
      isError: false,
      error: null,
      data: { success: true, data: mockPlan, message: "Success", code: 200 },
    });
  });

  it("renders modal", () => {
    render(<PlanDetailsModal {...defaultProps} />, { wrapper: TestWrapper });
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("shows loading state", () => {
    mockUseGetPlan.mockReturnValue({
      plan: undefined,
      isLoading: true,
      isError: false,
      error: null,
      data: undefined,
    });

    render(<PlanDetailsModal {...defaultProps} />, { wrapper: TestWrapper });
    expect(screen.getAllByTestId("skeleton")).toHaveLength(3);
  });

  it("shows error state", () => {
    mockUseGetPlan.mockReturnValue({
      plan: undefined,
      isLoading: false,
      isError: true,
      error: new Error("Plan not found"),
      data: undefined,
    });

    render(<PlanDetailsModal {...defaultProps} />, { wrapper: TestWrapper });
    expect(screen.getByText("Plan Not Found")).toBeInTheDocument();
  });

  it("shows plan details", () => {
    mockUseGetPlan.mockReturnValue({
      plan: mockPlan,
      isLoading: false,
      isError: false,
      error: null,
      data: { success: true, data: mockPlan, message: "Success", code: 200 },
    });

    render(<PlanDetailsModal {...defaultProps} />, { wrapper: TestWrapper });
    expect(screen.getByText("$30.00")).toBeInTheDocument();
    expect(screen.getByText("30 days")).toBeInTheDocument();
    expect(screen.getByText("1000")).toBeInTheDocument();
    expect(screen.getByText("20%")).toBeInTheDocument();
  });
});
