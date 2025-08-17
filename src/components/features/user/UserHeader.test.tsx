import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import UserHeader from "./UserHeader";
import { UserViewMode, UserFilters } from "@/core/types/user.types";

describe("UserHeader Component", () => {
  const mockOnViewModeChange = jest.fn();
  const mockOnFiltersChange = jest.fn();
  const mockOnRefresh = jest.fn();
  const mockOnFilterUpdate = jest.fn();

  const defaultProps = {
    viewMode: "grid" as UserViewMode,
    onViewModeChange: mockOnViewModeChange,
    filters: {
      search: "",
      accountVerified: "all",
      isBlocked: "all",
    } as UserFilters,
    onFiltersChange: mockOnFiltersChange,
    onRefresh: mockOnRefresh,
    isRefreshing: false,
    totalUsers: 10,
    onFilterUpdate: mockOnFilterUpdate,
  };

  beforeEach(() => {
    mockOnViewModeChange.mockClear();
    mockOnFiltersChange.mockClear();
    mockOnRefresh.mockClear();
    mockOnFilterUpdate.mockClear();
  });

  it("renders header with title and user count", () => {
    render(<UserHeader {...defaultProps} />);

    expect(screen.getByText("Users Management")).toBeInTheDocument();
    expect(screen.getByText("Total: 10 users")).toBeInTheDocument();
  });

  it("renders refresh button", () => {
    render(<UserHeader {...defaultProps} />);

    expect(screen.getByTestId("refresh-button")).toBeInTheDocument();
    expect(screen.getByText("Refresh")).toBeInTheDocument();
  });

  it("calls onRefresh when refresh button is clicked", () => {
    render(<UserHeader {...defaultProps} />);

    const refreshButton = screen.getByTestId("refresh-button");
    fireEvent.click(refreshButton);

    expect(mockOnRefresh).toHaveBeenCalledTimes(1);
  });

  it("disables refresh button when isRefreshing is true", () => {
    render(<UserHeader {...defaultProps} isRefreshing={true} />);

    const refreshButton = screen.getByTestId("refresh-button");
    expect(refreshButton).toBeDisabled();
  });

  it("renders search input", () => {
    render(<UserHeader {...defaultProps} />);

    expect(screen.getByPlaceholderText("Search by name or email...")).toBeInTheDocument();
  });

  it("calls onFilterUpdate when search input changes", () => {
    render(<UserHeader {...defaultProps} />);

    const searchInput = screen.getByPlaceholderText("Search by name or email...");
    fireEvent.change(searchInput, { target: { value: "test" } });

    expect(mockOnFilterUpdate).toHaveBeenCalledWith("search", "test");
  });
});
