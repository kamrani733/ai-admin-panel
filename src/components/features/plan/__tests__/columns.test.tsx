import React from "react";
import { render, screen } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { PlansColumns } from "../columns";
import { Plan } from "@/core/types/plan.type";
import { ColumnDef } from "@tanstack/react-table";

jest.mock("lucide-react", () => ({
  Calendar: () => <div data-testid="calendar-icon" />,
  Clock: () => <div data-testid="clock-icon" />,
  DollarSign: () => <div data-testid="dollar-icon" />,
  Crown: () => <div data-testid="crown-icon" />,
  Tag: () => <div data-testid="tag-icon" />,
}));

const TestProvider = ({ children }: { children: React.ReactNode }) => (
  <QueryClientProvider client={new QueryClient()}>{children}</QueryClientProvider>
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

const testRow = {
  original: mockPlan,
  getValue: (key: string) => (mockPlan as unknown as Record<string, unknown>)[key],
};

const renderCell = (column: ColumnDef<Plan>, row = testRow) => {
  if (typeof column.cell === "function") {
    const CellComponent = () => {
      const mockCell = {
        column,
        getContext: () => ({}),
        getValue: row.getValue,
        id: 'test-cell',
        row,
        table: {},
        renderValue: () => null,
        getIsAggregated: () => false,
        getIsGrouped: () => false,
        getIsPlaceholder: () => false,
        getUniqueValues: () => [],
      };
      const cellResult = (column.cell as unknown as (context: {
        row: typeof row;
        column: ColumnDef<Plan>;
        table: Record<string, unknown>;
        getValue: (key: string) => unknown;
        renderValue: () => null;
        cell: typeof mockCell;
      }) => React.ReactNode)({
        row,
        column,
        table: {},
        getValue: row.getValue,
        renderValue: () => null,
        cell: mockCell,
      });
      return <>{cellResult}</>;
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
    renderCell(PlansColumns[0]);
    expect(screen.getByText("Pro")).toBeInTheDocument();
  });

  it("shows duration", () => {
    renderCell(PlansColumns[1]);
    expect(screen.getByText("1 month")).toBeInTheDocument();
  });

  it("shows price", () => {
    renderCell(PlansColumns[2]);
    expect(screen.getByText("$30.00")).toBeInTheDocument();
  });

  it("shows free price", () => {
    const freeRow = { ...testRow, original: { ...mockPlan, price: 0 } };
    renderCell(PlansColumns[2], freeRow);
    expect(screen.getByText("Free")).toBeInTheDocument();
  });
});
