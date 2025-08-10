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
  {
    id: "1",
    name: "Test User 1",
    email: "user1@example.com",
    status: "active",
  },
  {
    id: "2",
    name: "Test User 2",
    email: "user2@example.com",
    status: "inactive",
  },
  {
    id: "3",
    name: "Test User 3",
    email: "user3@example.com",
    status: "active",
  },
];

const mockColumns: ColumnDef<TestData>[] = [
  { accessorKey: "name", header: "Name" },
  { accessorKey: "email", header: "Email" },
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

describe("DataTable", () => {
  test("renders table headers and data", () => {
    render(<DataTable columns={mockColumns} data={mockData} />);

    expect(screen.getByText("Name")).toBeInTheDocument();
    expect(screen.getByText("Email")).toBeInTheDocument();
    expect(screen.getByText("Status")).toBeInTheDocument();
    expect(screen.getByText("Test User 1")).toBeInTheDocument();
    expect(screen.getByText("user1@example.com")).toBeInTheDocument();
  });

  test("shows empty state when no data", () => {
    render(<DataTable columns={mockColumns} data={[]} />);
    expect(screen.getByText("No results.")).toBeInTheDocument();
  });

  test("renders custom cell components", () => {
    render(<DataTable columns={mockColumns} data={mockData} />);
    expect(screen.getAllByText("active")).toHaveLength(2);
    expect(screen.getByText("inactive")).toBeInTheDocument();
  });

  test("calls onRowClick when row is clicked", () => {
    const handleRowClick = jest.fn();
    render(
      <DataTable
        columns={mockColumns}
        data={mockData}
        onRowClick={handleRowClick}
      />
    );

    const firstRow = screen.getByText("Test User 1").closest("tr");

    fireEvent.click(firstRow!);
    expect(handleRowClick).toHaveBeenCalled();
  });

  test("renders correct number of columns and rows", () => {
    render(<DataTable columns={mockColumns} data={mockData} />);

    const headers = screen.getAllByRole("columnheader");
    expect(headers).toHaveLength(3);

    const rows = screen.getAllByRole("row");
    expect(rows).toHaveLength(4);
  });

  test("handles custom column headers", () => {
    const customColumns: ColumnDef<TestData>[] = [
      { accessorKey: "name", header: "Full Name" },
      { accessorKey: "email", header: "Email Address" },
    ];

    render(<DataTable columns={customColumns} data={mockData} />);
    expect(screen.getByText("Full Name")).toBeInTheDocument();
    expect(screen.getByText("Email Address")).toBeInTheDocument();
  });

  test("handles empty columns array", () => {
    render(<DataTable columns={[]} data={mockData} />);
    const table = screen.getByRole("table");
    expect(table).toBeInTheDocument();
  });
});
