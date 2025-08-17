import React from "react";
import { render, screen } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import PlanTable from "../plan-table";
import useGetAllPlans from "@/core/hook/plan/useGetAllPlans";

// Mock UI components
jest.mock("@/components/ui/data-table", () => ({
  DataTable: ({ data }: { data: Array<{ id: string; title: string }> }) => (
    <table role="table">
      <thead>
        <tr>
          <th>Title</th>
        </tr>
      </thead>
      <tbody>
        {data?.map((item: { id: string; title: string }) => (
          <tr key={item.id}>
            <td>{item.title}</td>
          </tr>
        ))}
      </tbody>
    </table>
  ),
}));

jest.mock("@/components/ui/skeleton", () => ({
  Skeleton: () => <div data-testid="skeleton" />,
}));

// Mock lucide-react icons
jest.mock("lucide-react", () => ({
  ChevronLeft: () => <span>ChevronLeft</span>,
  ChevronRight: () => <span>ChevronRight</span>,
  FileX: () => <span>FileX</span>,
  Crown: () => <span>Crown</span>,
  AlertCircle: () => <span>AlertCircle</span>,
  RefreshCw: () => <span>RefreshCw</span>,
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

// Mock sonner
jest.mock("sonner", () => ({
  toast: {
    error: jest.fn(),
  },
}));

// Mock columns
jest.mock("../columns", () => ({
  PlansColumns: [] as Array<unknown>,
}));

jest.mock("@/core/hook/plan/useGetAllPlans");

const mockUseGetAllPlans = useGetAllPlans as jest.MockedFunction<
  typeof useGetAllPlans
>;

const TestWrapper = ({ children }: { children: React.ReactNode }) => {
  const client = new QueryClient();
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
};

const mockPlans = [
  {
    id: "1",
    title: "Basic Plan",
    description: "Basic plan description",
    features: ["Feature 1", "Feature 2"],
    duration: 30,
    price: 9.99,
    chatLimit: 100,
    vat: 20,
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z",
  },
  {
    id: "2",
    title: "Premium Plan",
    description: "Premium plan description",
    features: ["Feature 1", "Feature 2", "Feature 3"],
    duration: 30,
    price: 19.99,
    chatLimit: 500,
    vat: 20,
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z",
  },
];

describe("PlanTable", () => {
  beforeEach(() => {
    mockUseGetAllPlans.mockReturnValue({
      plans: mockPlans,
      isLoading: false,
      isError: false,
      error: null,
      totalPlan: 2,
      refetch: jest.fn(),
    });
  });

  it("renders table", () => {
    render(<PlanTable />, { wrapper: TestWrapper });
    expect(screen.getByRole("table")).toBeInTheDocument();
  });

  it("shows plans data", () => {
    render(<PlanTable />, { wrapper: TestWrapper });
    expect(screen.getByText("Basic Plan")).toBeInTheDocument();
    expect(screen.getByText("Premium Plan")).toBeInTheDocument();
  });

  it("handles empty data", () => {
    mockUseGetAllPlans.mockReturnValue({
      plans: [],
      isLoading: false,
      isError: false,
      error: null,
      totalPlan: 0,
      refetch: jest.fn(),
    });

    render(<PlanTable />, { wrapper: TestWrapper });
    expect(screen.getByText("No plans found")).toBeInTheDocument();
  });
});
