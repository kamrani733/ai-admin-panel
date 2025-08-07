import React from "react";
import { render, screen } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import PlansPage from "../plans-page";

jest.mock("../plan-header", () => {
  return function MockPlanHeader() {
    return <div data-testid="plan-header">Plan Header</div>;
  };
});

jest.mock("../plan-table", () => {
  return function MockPlanTable() {
    return <div data-testid="plan-table">Plan Table</div>;
  };
});

jest.mock("next/navigation", () => ({
  useSearchParams: () => ({
    get: jest.fn((key: string) => {
      if (key === "page") return "1";
      if (key === "perPage") return "8";
      return null;
    }),
  }),
  useRouter: () => ({
    push: jest.fn(),
    replace: jest.fn(),
    prefetch: jest.fn(),
  }),
}));

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

  return function TestWrapper({ children }: { children: React.ReactNode }) {
    return (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );
  };
};

describe("PlansPage", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should render without crashing", () => {
    render(<PlansPage />, { wrapper: createWrapper() });

    expect(screen.getByTestId("plan-header")).toBeInTheDocument();
    expect(screen.getByTestId("plan-table")).toBeInTheDocument();
  });

  it("should have correct CSS classes for layout", () => {
    const { container } = render(<PlansPage />, { wrapper: createWrapper() });

    const mainDiv = container.firstChild as HTMLElement;
    expect(mainDiv).toHaveClass(
      "min-h-screen",
      "bg-gradient-to-br",
      "from-slate-50",
      "via-green-50/30",
      "to-emerald-50/20",
      "dark:from-gray-900",
      "dark:via-gray-900",
      "dark:to-gray-800"
    );

    const innerDiv = mainDiv.firstChild as HTMLElement;
    expect(innerDiv).toHaveClass("space-y-8");
  });

  it("should render PlanHeader and PlanTable components in correct order", () => {
    render(<PlansPage />, { wrapper: createWrapper() });

    const planHeader = screen.getByTestId("plan-header");
    const planTable = screen.getByTestId("plan-table");

    expect(planHeader).toBeInTheDocument();
    expect(planTable).toBeInTheDocument();

    const container = screen.getByTestId("plan-header").parentElement;
    const children = Array.from(container?.children || []);
    const headerIndex = children.findIndex(
      (child) => child.getAttribute("data-testid") === "plan-header"
    );
    const tableIndex = children.findIndex(
      (child) => child.getAttribute("data-testid") === "plan-table"
    );

    expect(headerIndex).toBeLessThan(tableIndex);
  });

  it("should have proper structure with main container and inner wrapper", () => {
    const { container } = render(<PlansPage />, { wrapper: createWrapper() });

    const mainDiv = container.firstChild as HTMLElement;
    expect(mainDiv.tagName).toBe("DIV");
    expect(mainDiv.children).toHaveLength(1);

    const innerDiv = mainDiv.firstChild as HTMLElement;
    expect(innerDiv.tagName).toBe("DIV");
    expect(innerDiv.children).toHaveLength(2);
  });
});
