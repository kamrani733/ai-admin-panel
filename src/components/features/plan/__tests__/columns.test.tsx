import React from "react";
import { render, screen } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { PlansColumns } from "../columns";
import { Plan } from "@/core/types/plan.type";

jest.mock("lucide-react", () => ({
  Calendar: () => <div data-testid="calendar-icon" />,
  Clock: () => <div data-testid="clock-icon" />,
  DollarSign: () => <div data-testid="dollar-icon" />,
  Crown: () => <div data-testid="crown-icon" />,
  Tag: () => <div data-testid="tag-icon" />,
}));

const TestProvider = ({ children }: { children: React.ReactNode }) => (
  <QueryClientProvider client={new QueryClient()}>
    {children}
  </QueryClientProvider>
);

const mockPlan: Plan = {
  id: "456",
  title: "Pro",
  description: "Pro plan",
  features: ["Chat"],
  duration: 30,
  price: 30,
  chatLimit: 1000,
  vat: 20,
  createdAt: "2024-01-01T00:00:00Z",
  updatedAt: "2024-01-01T00:00:00Z",
};

const mockRow = {
  original: mockPlan,
  getValue: (key: string) => mockPlan[key as keyof Plan],
};

const renderCell = (columnIndex: number, customRow = mockRow) => {
  const column = PlansColumns[columnIndex];

  if (typeof column.cell === "function") {
    const mockContext = {
      row: customRow,
      column,
      table: {},
      getValue: customRow.getValue,
      renderValue: () => null,
      cell: {
        column,
        getValue: customRow.getValue,
        row: customRow,
        table: {},
        renderValue: () => null,
      },
    };

    const CellComponent = () => {
      const result = (
        column.cell as unknown as (
          context: typeof mockContext
        ) => React.ReactNode
      )(mockContext);
      return <>{result}</>;
    };

    return render(<CellComponent />, { wrapper: TestProvider });
  }
  return null;
};

describe("PlansColumns", () => {
  it("has 5 columns", () => {
    expect(PlansColumns).toHaveLength(5);
  });

  it("shows title", () => {
    renderCell(0);
    expect(screen.getByText("Pro")).toBeInTheDocument();
  });

  it("shows duration", () => {
    renderCell(1);
    expect(screen.getByText("1 month")).toBeInTheDocument();
  });

  it("shows price", () => {
    renderCell(2);
    expect(screen.getByText("$30.00")).toBeInTheDocument();
  });

  it("shows free price", () => {
    const freeRow = { ...mockRow, original: { ...mockPlan, price: 0 } };
    renderCell(2, freeRow);
    expect(screen.getByText("Free")).toBeInTheDocument();
  });
});
