import React from "react";
import { render, screen } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import PlansPage from "../plans-page";
import useGetAllPlans from "@/core/hook/plan/useGetAllPlans";

jest.mock("@/core/hook/plan/useGetAllPlans");

// Mock UI components
jest.mock("@/components/ui/button", () => {
  return function Button({ children, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { children: React.ReactNode }) {
    return <button {...props}>{children}</button>;
  };
});

jest.mock("@/components/ui/data-table", () => ({
  DataTable: ({ data }: { data: Array<{ title: string }> }) => (
    <div>
      <table role="table">
        <thead>
          <tr>
            <th>Plans</th>
          </tr>
        </thead>
        <tbody>
          {data?.map((item: { title: string }, index: number) => (
            <tr key={index}>
              <td>{item.title}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  ),
}));

jest.mock("@/components/ui/skeleton", () => ({
  Skeleton: ({ className }: { className?: string }) => <div className={className} />,
}));

// Mock lucide-react icons
jest.mock("lucide-react", () => ({
  Plus: () => <div data-testid="plus-icon" />,
  Crown: () => <div data-testid="crown-icon" />,
  DollarSign: () => <div data-testid="dollar-icon" />,
  Timer: () => <div data-testid="timer-icon" />,
  ChevronLeft: () => <div data-testid="chevron-left-icon" />,
  ChevronRight: () => <div data-testid="chevron-right-icon" />,
  FileX: () => <div data-testid="file-x-icon" />,
  AlertCircle: () => <div data-testid="alert-circle-icon" />,
  RefreshCw: () => <div data-testid="refresh-icon" />,
}));

// Mock next/navigation
jest.mock("next/navigation", () => ({
  useSearchParams: () => ({
    get: () => null,
    toString: () => "",
  }),
  useRouter: () => ({
    push: jest.fn(),
  }),
}));

// Mock PlanCreateModal
jest.mock("../plan-create-modal", () => {
  return function PlanCreateModal({ isOpen }: { isOpen: boolean }) {
    return isOpen ? <div data-testid="plan-create-modal">Modal</div> : null;
  };
});

const mockUseGetAllPlans = useGetAllPlans as jest.MockedFunction<
  typeof useGetAllPlans
>;

const TestWrapper = ({ children }: { children: React.ReactNode }) => (
  <QueryClientProvider client={new QueryClient()}>
    {children}
  </QueryClientProvider>
);

describe("PlansPage", () => {
  beforeEach(() => {
    mockUseGetAllPlans.mockReturnValue({
      plans: [],
      isLoading: false,
      isError: false,
      error: null,
      totalPlan: 0,
      refetch: jest.fn(),
    });
  });

  it("renders page", () => {
    render(<PlansPage />, { wrapper: TestWrapper });
    expect(screen.getByText("Admin Plans")).toBeInTheDocument();
  });

  it("shows header and table", () => {
    mockUseGetAllPlans.mockReturnValue({
      plans: [
        {
          id: "1",
          title: "Test Plan",
          description: "Test Description",
          features: ["Feature 1"],
          duration: 30,
          price: 99.99,
          chatLimit: 1000,
          vat: 20,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ],
      isLoading: false,
      isError: false,
      error: null,
      totalPlan: 1,
      refetch: jest.fn(),
    });
    render(<PlansPage />, { wrapper: TestWrapper });
    expect(screen.getByText("Admin Plans")).toBeInTheDocument();
    expect(screen.getByRole("table")).toBeInTheDocument();
  });

  it("handles loading state", () => {
    mockUseGetAllPlans.mockReturnValue({
      plans: [],
      isLoading: true,
      isError: false,
      error: null,
      totalPlan: 0,
      refetch: jest.fn(),
    });

    render(<PlansPage />, { wrapper: TestWrapper });
    expect(screen.getByText("Loading...")).toBeInTheDocument();
  });
});
