import React from "react";
import { render, screen } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { PlansColumns } from "../columns";
import { Plan } from "@/core/types/plan.type";
import { ColumnDef } from "@tanstack/react-table";

jest.mock("../column-action", () => {
  const MockColumnAction = ({ row }: { row: { original: { id: string } } }) => {
    return (
      <div data-testid="column-action" data-plan-id={row.original.id}>
        Column Action
      </div>
    );
  };
  MockColumnAction.displayName = "MockColumnAction";
  return MockColumnAction;
});

jest.mock("lucide-react", () => ({
  Calendar: () => <div data-testid="calendar-icon" />,
  Clock: () => <div data-testid="clock-icon" />,
  DollarSign: () => <div data-testid="dollar-sign-icon" />,
  Crown: () => <div data-testid="crown-icon" />,
  Tag: () => <div data-testid="tag-icon" />,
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
  Wrapper.displayName = "TestWrapper";
  return Wrapper;
};

const mockPlan: Plan = {
  id: "test-plan-id",
  title: "Premium Plan",
  description: "Premium plan description",
  features: ["Feature 1", "Feature 2"],
  duration: 30,
  price: 29.99,
  chatLimit: 1000,
  vat: 20,
  createdAt: "2024-01-15T10:30:00Z",
  updatedAt: "2024-01-16T12:45:00Z",
};

const mockRow = {
  original: mockPlan,
  getValue: (key: string) =>
    (mockPlan as unknown as Record<string, unknown>)[key],
};

const renderColumnHeader = (column: ColumnDef<Plan>) => {
  if (typeof column.header === "function") {
    const HeaderComponent = column.header as React.ComponentType;
    return render(<HeaderComponent />, { wrapper: createWrapper() });
  }
  return null;
};

const renderColumnCell = (column: ColumnDef<Plan>, row = mockRow) => {
  if (typeof column.cell === "function") {
    const CellComponent = column.cell as React.ComponentType<{
      row: typeof row;
    }>;
    return render(<CellComponent row={row} />, { wrapper: createWrapper() });
  }
  return null;
};

describe("PlansColumns", () => {
  it("should have correct number of columns", () => {
    expect(PlansColumns).toHaveLength(5);
  });

  describe("Title Column", () => {
    const titleColumn = PlansColumns[0];

    it("should have correct accessor key", () => {
      expect((titleColumn as { accessorKey: string }).accessorKey).toBe(
        "title"
      );
    });

    it("should render header with crown icon and title", () => {
      renderColumnHeader(titleColumn);

      expect(screen.getByTestId("crown-icon")).toBeInTheDocument();
      expect(screen.getByText("Plan Title")).toBeInTheDocument();
    });

    it("should render cell with plan title and subscription badge", () => {
      renderColumnCell(titleColumn);

      expect(screen.getByText("Premium Plan")).toBeInTheDocument();
      expect(screen.getByTestId("tag-icon")).toBeInTheDocument();
      expect(screen.getByText("Subscription Plan")).toBeInTheDocument();
    });
  });

  describe("Duration Column", () => {
    const durationColumn = PlansColumns[1];

    it("should have correct accessor key", () => {
      expect((durationColumn as { accessorKey: string }).accessorKey).toBe(
        "duration"
      );
    });

    it("should render header with clock icon and duration", () => {
      renderColumnHeader(durationColumn);

      expect(screen.getByTestId("clock-icon")).toBeInTheDocument();
      expect(screen.getByText("Duration")).toBeInTheDocument();
    });

    it("should render monthly duration correctly", () => {
      renderColumnCell(durationColumn);

      expect(screen.getByTestId("clock-icon")).toBeInTheDocument();
      expect(screen.getByText("1 month")).toBeInTheDocument();
    });

    it("should render weekly duration correctly", () => {
      const weeklyRow = {
        ...mockRow,
        original: { ...mockPlan, duration: 7 },
      };

      renderColumnCell(durationColumn, weeklyRow);

      expect(screen.getByText("1 week")).toBeInTheDocument();
    });

    it("should render yearly duration correctly", () => {
      const yearlyRow = {
        ...mockRow,
        original: { ...mockPlan, duration: 365 },
      };

      renderColumnCell(durationColumn, yearlyRow);

      expect(screen.getByText("1 year")).toBeInTheDocument();
    });

    it("should render multiple years correctly", () => {
      const multiYearRow = {
        ...mockRow,
        original: { ...mockPlan, duration: 730 },
      };

      renderColumnCell(durationColumn, multiYearRow);

      expect(screen.getByText("2 years")).toBeInTheDocument();
    });

    it("should render multiple months correctly", () => {
      const multiMonthRow = {
        ...mockRow,
        original: { ...mockPlan, duration: 60 },
      };

      renderColumnCell(durationColumn, multiMonthRow);

      expect(screen.getByText("2 months")).toBeInTheDocument();
    });

    it("should render days for duration less than a week", () => {
      const daysRow = {
        ...mockRow,
        original: { ...mockPlan, duration: 5 },
      };

      renderColumnCell(durationColumn, daysRow);

      expect(screen.getByText("5 days")).toBeInTheDocument();
    });
  });

  describe("Price Column", () => {
    const priceColumn = PlansColumns[2];

    it("should have correct accessor key", () => {
      expect((priceColumn as { accessorKey: string }).accessorKey).toBe(
        "price"
      );
    });

    it("should render header with dollar sign icon and price", () => {
      renderColumnHeader(priceColumn);

      expect(screen.getByTestId("dollar-sign-icon")).toBeInTheDocument();
      expect(screen.getByText("Price")).toBeInTheDocument();
    });

    it("should render regular price correctly", () => {
      renderColumnCell(priceColumn);

      expect(screen.getByTestId("dollar-sign-icon")).toBeInTheDocument();
      expect(screen.getByText("$29.99")).toBeInTheDocument();
    });

    it("should render free price correctly", () => {
      const freeRow = {
        ...mockRow,
        original: { ...mockPlan, price: 0 },
      };

      renderColumnCell(priceColumn, freeRow);

      expect(screen.getByText("Free")).toBeInTheDocument();
    });

    it("should render low price correctly", () => {
      const lowPriceRow = {
        ...mockRow,
        original: { ...mockPlan, price: 5.99 },
      };

      renderColumnCell(priceColumn, lowPriceRow);

      expect(screen.getByText("$5.99")).toBeInTheDocument();
    });

    it("should render high price correctly", () => {
      const highPriceRow = {
        ...mockRow,
        original: { ...mockPlan, price: 199.99 },
      };

      renderColumnCell(priceColumn, highPriceRow);

      expect(screen.getByText("$199.99")).toBeInTheDocument();
    });
  });

  describe("Created At Column", () => {
    const createdAtColumn = PlansColumns[3];

    it("should have correct accessor key", () => {
      expect((createdAtColumn as { accessorKey: string }).accessorKey).toBe(
        "createdAt"
      );
    });

    it("should render header with calendar icon and created", () => {
      renderColumnHeader(createdAtColumn);

      expect(screen.getByTestId("calendar-icon")).toBeInTheDocument();
      expect(screen.getByText("Created")).toBeInTheDocument();
    });

    it("should render formatted date correctly", () => {
      renderColumnCell(createdAtColumn);

      expect(screen.getByText("Jan 15, 2024")).toBeInTheDocument();
      expect(
        screen.getByText(/January 15, 2024, \d{1,2}:\d{2} (AM|PM)/)
      ).toBeInTheDocument();
    });

    it("should handle invalid date gracefully", () => {
      const invalidDateRow = {
        ...mockRow,
        original: { ...mockPlan, createdAt: "invalid-date" },
      };

      renderColumnCell(createdAtColumn, invalidDateRow);

      expect(screen.getAllByText("Invalid Date")).toHaveLength(2);
    });
  });

  describe("Actions Column", () => {
    const actionsColumn = PlansColumns[4];

    it("should have correct id", () => {
      expect(actionsColumn.id).toBe("actions");
    });

    it("should render header with actions title", () => {
      renderColumnHeader(actionsColumn);

      expect(screen.getByText("Actions")).toBeInTheDocument();
    });

    it("should render ColumnAction component", () => {
      renderColumnCell(actionsColumn);

      expect(screen.getByTestId("column-action")).toBeInTheDocument();
      expect(screen.getByTestId("column-action")).toHaveAttribute(
        "data-plan-id",
        mockPlan.id
      );
      expect(screen.getByText("Column Action")).toBeInTheDocument();
    });
  });

  describe("Column Structure", () => {
    it("should have all required columns in correct order", () => {
      const expectedColumns = [
        "title",
        "duration",
        "price",
        "createdAt",
        "actions",
      ];

      PlansColumns.forEach((column, index) => {
        if (index < 4) {
          expect((column as { accessorKey: string }).accessorKey).toBe(
            expectedColumns[index]
          );
        } else {
          expect((column as { id: string }).id).toBe(expectedColumns[index]);
        }
      });
    });

    it("should have header and cell functions for all columns", () => {
      PlansColumns.forEach((column) => {
        expect(column.header).toBeDefined();
        expect(column.cell).toBeDefined();
      });
    });
  });

  describe("Date Formatting Functions", () => {
    it("should format valid dates correctly", () => {
      const createdAtColumn = PlansColumns[3];
      renderColumnCell(createdAtColumn);

      expect(screen.getByText("Jan 15, 2024")).toBeInTheDocument();
      expect(
        screen.getByText(/January 15, 2024, \d{1,2}:\d{2} (AM|PM)/)
      ).toBeInTheDocument();
    });
  });
});
