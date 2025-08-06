import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { DataTable } from "../data-table";
import { ColumnDef } from "@tanstack/react-table";

interface TestData {
  id: string;
  name: string;
  email: string;
  status: string;
}

const mockData: TestData[] = [
  { id: "1", name: "John Doe", email: "john@example.com", status: "active" },
  {
    id: "2",
    name: "Jane Smith",
    email: "jane@example.com",
    status: "inactive",
  },
  { id: "3", name: "Bob Johnson", email: "bob@example.com", status: "active" },
];

const mockColumns: ColumnDef<TestData>[] = [
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => (
      <span className={`status-${row.getValue("status")}`}>
        {row.getValue("status")}
      </span>
    ),
  },
];

describe("DataTable Component", () => {
  describe("Rendering Tests", () => {
    it("renders table with data", () => {
      render(<DataTable columns={mockColumns} data={mockData} />);

      expect(screen.getByText("Name")).toBeTruthy();
      expect(screen.getByText("Email")).toBeTruthy();
      expect(screen.getByText("Status")).toBeTruthy();

      expect(screen.getByText("John Doe")).toBeTruthy();
      expect(screen.getByText("john@example.com")).toBeTruthy();
      expect(screen.getByText("Jane Smith")).toBeTruthy();
    });

    it("renders empty state when no data", () => {
      render(<DataTable columns={mockColumns} data={[]} />);

      expect(screen.getByText("No results.")).toBeTruthy();
    });

    it("renders with custom cell components", () => {
      render(<DataTable columns={mockColumns} data={mockData} />);

      expect(screen.getAllByText("active")).toHaveLength(2);
      expect(screen.getByText("inactive")).toBeTruthy();
    });

    it("applies correct CSS classes", () => {
      const { container } = render(
        <DataTable columns={mockColumns} data={mockData} />
      );

      const tableWrapper = container.querySelector("div");
      expect(tableWrapper?.classList.contains("bg-white/80")).toBeTruthy();
      expect(
        tableWrapper?.classList.contains("dark:bg-gray-800/80")
      ).toBeTruthy();
      expect(tableWrapper?.classList.contains("backdrop-blur-sm")).toBeTruthy();
      expect(tableWrapper?.classList.contains("rounded-2xl")).toBeTruthy();
      expect(tableWrapper?.classList.contains("border")).toBeTruthy();
      expect(tableWrapper?.classList.contains("shadow-lg")).toBeTruthy();
    });
  });

  describe("Row Interaction Tests", () => {
    it("handles row click when onRowClick is provided", () => {
      const mockOnRowClick = jest.fn();
      render(
        <DataTable
          columns={mockColumns}
          data={mockData}
          onRowClick={mockOnRowClick}
        />
      );

      const firstRow = screen.getByText("John Doe").closest("tr");
      expect(firstRow?.classList.contains("cursor-pointer")).toBe(true);
      expect(firstRow?.classList.contains("hover:bg-gray-50")).toBe(true);

      fireEvent.click(firstRow!);
      expect(mockOnRowClick).toHaveBeenCalledTimes(1);
      expect(mockOnRowClick).toHaveBeenCalledWith(
        expect.objectContaining({
          id: "0",
        })
      );
    });

    it("does not add click styles when onRowClick is not provided", () => {
      render(<DataTable columns={mockColumns} data={mockData} />);

      const firstRow = screen.getByText("John Doe").closest("tr");
      expect(firstRow?.className).not.toContain("hover:bg-gray-50");
    });

    it("calls onRowClick with correct row data", () => {
      const mockOnRowClick = jest.fn();
      render(
        <DataTable
          columns={mockColumns}
          data={mockData}
          onRowClick={mockOnRowClick}
        />
      );

      const secondRow = screen.getByText("Jane Smith").closest("tr");
      fireEvent.click(secondRow!);

      expect(mockOnRowClick).toHaveBeenCalledWith(
        expect.objectContaining({
          original: mockData[1],
        })
      );
    });
  });

  describe("Table Structure Tests", () => {
    it("renders correct number of columns", () => {
      render(<DataTable columns={mockColumns} data={mockData} />);

      const headers = screen.getAllByRole("columnheader");
      expect(headers).toHaveLength(3);
    });

    it("renders correct number of rows", () => {
      render(<DataTable columns={mockColumns} data={mockData} />);

      const rows = screen.getAllByRole("row");
      expect(rows).toHaveLength(4);
    });

    it("renders table cells with correct data", () => {
      render(<DataTable columns={mockColumns} data={mockData} />);

      expect(screen.getByText("bob@example.com")).toBeTruthy();
      expect(screen.getByText("Bob Johnson")).toBeTruthy();
    });
  });

  describe("Column Definition Tests", () => {
    it("handles columns with accessorKey", () => {
      const simpleColumns: ColumnDef<TestData>[] = [
        { accessorKey: "name", header: "Full Name" },
        { accessorKey: "email", header: "Email Address" },
      ];

      render(<DataTable columns={simpleColumns} data={mockData} />);

      expect(screen.getByText("Full Name")).toBeTruthy();
      expect(screen.getByText("Email Address")).toBeTruthy();
    });

    it("handles columns with custom header function", () => {
      const customColumns: ColumnDef<TestData>[] = [
        {
          accessorKey: "name",
          header: () => <span data-testid="custom-header">Custom Name</span>,
        },
      ];

      render(<DataTable columns={customColumns} data={mockData} />);

      expect(screen.getByTestId("custom-header")).toBeTruthy();
      expect(screen.getByText("Custom Name")).toBeTruthy();
    });

    it("handles columns with custom cell renderer", () => {
      const customColumns: ColumnDef<TestData>[] = [
        {
          accessorKey: "status",
          header: "Status",
          cell: ({ row }) => (
            <div data-testid={`status-${row.original.id}`}>
              Status: {row.getValue("status")}
            </div>
          ),
        },
      ];

      render(<DataTable columns={customColumns} data={mockData} />);

      expect(screen.getByTestId("status-1")).toBeTruthy();
      const statusElements = screen.getAllByText(/Status: active/);
      expect(statusElements).toHaveLength(2);
    });
  });

  describe("Edge Cases", () => {
    it("handles empty columns array", () => {
      render(<DataTable columns={[]} data={mockData} />);

      const table = screen.getByRole("table");
      expect(table).toBeTruthy();
    });

    it("handles data with missing properties", () => {
      const incompleteData = [{ id: "1", name: "John" }] as TestData[];

      render(<DataTable columns={mockColumns} data={incompleteData} />);

      expect(screen.getByText("John")).toBeTruthy();
    });

    it("handles large datasets", () => {
      const largeData = Array.from({ length: 100 }, (_, i) => ({
        id: `${i + 1}`,
        name: `User ${i + 1}`,
        email: `user${i + 1}@example.com`,
        status: i % 2 === 0 ? "active" : "inactive",
      }));

      render(<DataTable columns={mockColumns} data={largeData} />);

      expect(screen.getByText("User 1")).toBeTruthy();
      expect(screen.getByText("User 100")).toBeTruthy();
    });
  });

  describe("Accessibility Tests", () => {
    it("has proper table structure for screen readers", () => {
      render(<DataTable columns={mockColumns} data={mockData} />);

      const table = screen.getByRole("table");
      const columnHeaders = screen.getAllByRole("columnheader");
      const rows = screen.getAllByRole("row");

      expect(table).toBeTruthy();
      expect(columnHeaders).toHaveLength(3);
      expect(rows).toHaveLength(4);
    });

    it("maintains row selection state", () => {
      render(<DataTable columns={mockColumns} data={mockData} />);

      const rows = screen.getAllByRole("row");
      rows.slice(1).forEach((row) => {
        expect(row.getAttribute("data-state")).not.toBe("selected");
      });
    });
  });
});
