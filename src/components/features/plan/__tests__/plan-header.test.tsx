import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import PlanHeader from "../plan-header";
import useGetAllPlans from "@/core/hook/plan/useGetAllPlans";

// Mock UI components
jest.mock("@/components/ui/button", () => {
  return function Button({ children, onClick, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { children: React.ReactNode }) {
    return (
      <button onClick={onClick} {...props}>
        {children}
      </button>
    );
  };
});

jest.mock("../plan-create-modal", () => {
  return function PlanCreateModal({ isOpen }: { isOpen: boolean }) {
    return isOpen ? <div role="dialog">Plan Create Modal</div> : null;
  };
});

// Mock lucide-react icons
jest.mock("lucide-react", () => ({
  Plus: () => <span>Plus</span>,
  Crown: () => <span>Crown</span>,
  DollarSign: () => <span>DollarSign</span>,
  Timer: () => <span>Timer</span>,
}));

jest.mock("@/core/hook/plan/useGetAllPlans");

const mockUseGetAllPlans = useGetAllPlans as jest.MockedFunction<typeof useGetAllPlans>;

const TestWrapper = ({ children }: { children: React.ReactNode }) => {
  const client = new QueryClient();
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
};

describe("PlanHeader", () => {
  beforeEach(() => {
    mockUseGetAllPlans.mockReturnValue({
      totalPlan: 5,
      isLoading: false,
      plans: [],
      isError: false,
      error: null,
      refetch: jest.fn(),
    });
  });

  it("renders header", () => {
    render(<PlanHeader />, { wrapper: TestWrapper });
    expect(screen.getByText("Admin Plans")).toBeInTheDocument();
  });

  it("shows plan count", () => {
    render(<PlanHeader />, { wrapper: TestWrapper });
    expect(screen.getByText("5 Plans")).toBeInTheDocument();
  });

  it("shows loading state", () => {
    mockUseGetAllPlans.mockReturnValue({
      totalPlan: 0,
      isLoading: true,
      plans: [],
      isError: false,
      error: null,
      refetch: jest.fn(),
    });

    render(<PlanHeader />, { wrapper: TestWrapper });
    expect(screen.getByText("Loading...")).toBeInTheDocument();
  });

  it("opens modal", () => {
    render(<PlanHeader />, { wrapper: TestWrapper });
    fireEvent.click(screen.getByText("Create New Plan"));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });
});
