import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useSearchParams, useRouter } from "next/navigation";
import PlanTable from "../plan-table";
import useGetAllPlans from "@/core/hook/plan/useGetAllPlans";
import { toast } from "sonner";

jest.mock("next/navigation", () => ({
  useSearchParams: jest.fn(),
  useRouter: jest.fn(),
}));

jest.mock("@/core/hook/plan/useGetAllPlans");
jest.mock("sonner", () => ({
  toast: {
    error: jest.fn(),
  },
}));

jest.mock("@/components/ui/data-table", () => ({
  DataTable: ({ data }: { columns: unknown; data: unknown }) => (
    <div data-testid="data-table">
      <div data-testid="table-data">{JSON.stringify(data)}</div>
    </div>
  ),
}));

jest.mock("lucide-react", () => ({
  ChevronLeft: () => <div data-testid="chevron-left" />,
  ChevronRight: () => <div data-testid="chevron-right" />,
  FileX: () => <div data-testid="file-x" />,
  Crown: () => <div data-testid="crown" />,
  AlertCircle: () => <div data-testid="alert-circle" />,
  RefreshCw: () => <div data-testid="refresh-cw" />,
}));

jest.mock("../columns", () => ({
  PlansColumns: [],
}));

jest.mock("@/components/ui/skeleton", () => ({
  Skeleton: ({ className }: { className?: string }) => (
    <div data-testid="skeleton" className={className}></div>
  ),
}));

const mockUseSearchParams = useSearchParams as jest.MockedFunction<
  typeof useSearchParams
>;
const mockUseRouter = useRouter as jest.MockedFunction<typeof useRouter>;
const mockUseGetAllPlans = useGetAllPlans as jest.MockedFunction<
  typeof useGetAllPlans
>;
const mockToast = toast as jest.Mocked<typeof toast>;

const mockPush = jest.fn();
const mockSearchParams = {
  get: jest.fn(),
  toString: jest.fn(() => "page=1&perPage=8"),
};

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
  Wrapper.displayName = "TestWrapper";
  return Wrapper;
};

describe("PlanTable", () => {
  beforeEach(() => {
    mockUseRouter.mockReturnValue({
      push: mockPush,
      replace: jest.fn(),
      back: jest.fn(),
      forward: jest.fn(),
      refresh: jest.fn(),
      prefetch: jest.fn(),
    });

    mockUseSearchParams.mockReturnValue(
      mockSearchParams as unknown as ReturnType<typeof useSearchParams>
    );
    mockSearchParams.get.mockImplementation((key: string) => {
      if (key === "page") return "1";
      if (key === "perPage") return "8";
      return null;
    });

    jest.clearAllMocks();
  });

  it("renders loading state correctly", () => {
    mockUseGetAllPlans.mockReturnValue({
      plans: [],
      isLoading: true,
      totalPlan: 0,
      isError: false,
      error: null,
    });

    render(<PlanTable />, { wrapper: createWrapper() });

    expect(screen.getAllByTestId("skeleton").length).toBeGreaterThan(0);
  });

  it("renders error state correctly", () => {
    const errorMessage = "Authentication failed";
    mockUseGetAllPlans.mockReturnValue({
      plans: [],
      isLoading: false,
      totalPlan: 0,
      isError: true,
      error: new Error(errorMessage),
    });

    render(<PlanTable />, { wrapper: createWrapper() });

    expect(screen.getByText("Something went wrong")).toBeInTheDocument();
    expect(screen.getByText(errorMessage)).toBeInTheDocument();
    expect(screen.getByText("Try Again")).toBeInTheDocument();
    expect(screen.getByText("Log In")).toBeInTheDocument();
    expect(mockToast.error).toHaveBeenCalledWith(errorMessage, {
      action: {
        label: "Log In",
        onClick: expect.any(Function),
      },
    });
  });

  it("renders empty state correctly", () => {
    mockUseGetAllPlans.mockReturnValue({
      plans: [],
      isLoading: false,
      totalPlan: 0,
      isError: false,
      error: null,
    });

    render(<PlanTable />, { wrapper: createWrapper() });

    expect(screen.getByText("No plans found")).toBeInTheDocument();
    expect(
      screen.getByText(
        "There are no subscription plans to display. Get started by creating your first plan to offer to your users."
      )
    ).toBeInTheDocument();
    expect(screen.getByText("Create Your First Plan")).toBeInTheDocument();
  });

  it("renders plans data correctly", () => {
    const mockPlans = [
      {
        id: "1",
        title: "Basic Plan",
        description: "Basic plan description",
        features: ["Feature 1", "Feature 2"],
        duration: 30,
        price: 10,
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
        price: 20,
        chatLimit: 500,
        vat: 20,
        createdAt: "2024-01-01T00:00:00Z",
        updatedAt: "2024-01-01T00:00:00Z",
      },
    ];

    mockUseGetAllPlans.mockReturnValue({
      plans: mockPlans,
      isLoading: false,
      totalPlan: 2,
      isError: false,
      error: null,
    });

    render(<PlanTable />, { wrapper: createWrapper() });

    expect(screen.getByTestId("data-table")).toBeInTheDocument();
    expect(screen.getByTestId("table-data")).toHaveTextContent(
      JSON.stringify(mockPlans)
    );
  });

  it("renders pagination when total plans exceed perPage", () => {
    const mockPlans = Array.from({ length: 8 }, (_, i) => ({
      id: `${i + 1}`,
      title: `Plan ${i + 1}`,
      description: `Plan ${i + 1} description`,
      features: ["Feature 1", "Feature 2"],
      duration: 30,
      price: 10,
      chatLimit: 100,
      vat: 20,
      createdAt: "2024-01-01T00:00:00Z",
      updatedAt: "2024-01-01T00:00:00Z",
    }));

    mockUseGetAllPlans.mockReturnValue({
      plans: mockPlans,
      isLoading: false,
      totalPlan: 20,
      isError: false,
      error: null,
    });

    render(<PlanTable />, { wrapper: createWrapper() });

    expect(screen.getByText(/Showing/)).toBeInTheDocument();
    expect(screen.getByText("Previous")).toBeInTheDocument();
    expect(screen.getByText("Next")).toBeInTheDocument();
    expect(screen.getByText(/to/)).toBeInTheDocument();
    expect(screen.getByText(/of/)).toBeInTheDocument();
  });

  it("handles pagination navigation correctly", async () => {
    const mockPlans = Array.from({ length: 8 }, (_, i) => ({
      id: `${i + 1}`,
      title: `Plan ${i + 1}`,
      description: `Plan ${i + 1} description`,
      features: ["Feature 1", "Feature 2"],
      duration: 30,
      price: 10,
      chatLimit: 100,
      vat: 20,
      createdAt: "2024-01-01T00:00:00Z",
      updatedAt: "2024-01-01T00:00:00Z",
    }));

    mockUseGetAllPlans.mockReturnValue({
      plans: mockPlans,
      isLoading: false,
      totalPlan: 20,
      isError: false,
      error: null,
    });

    render(<PlanTable />, { wrapper: createWrapper() });

    const nextButton = screen.getByText("Next");
    fireEvent.click(nextButton);

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith("?page=2&perPage=8");
    });
  });

  it("handles error state navigation correctly", () => {
    mockUseGetAllPlans.mockReturnValue({
      plans: [],
      isLoading: false,
      totalPlan: 0,
      isError: true,
      error: new Error("Test error"),
    });

    render(<PlanTable />, { wrapper: createWrapper() });

    const loginButton = screen.getByText("Log In");
    fireEvent.click(loginButton);

    expect(mockPush).toHaveBeenCalledWith("/auth/login");
  });

  it("handles empty state navigation correctly", () => {
    mockUseGetAllPlans.mockReturnValue({
      plans: [],
      isLoading: false,
      totalPlan: 0,
      isError: false,
      error: null,
    });

    render(<PlanTable />, { wrapper: createWrapper() });

    const createButton = screen.getByText("Create Your First Plan");
    fireEvent.click(createButton);

    expect(mockPush).toHaveBeenCalledWith("/plans/create");
  });
});
