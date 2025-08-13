import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import WalletFiltersComponent from "../WalletFilters";
import { WalletFilters, ViewMode } from "@/core/types/wallet/wallet.types";

// Mock UI components
jest.mock("@/components/ui/input", () => {
  return function MockInput({
    placeholder,
    value,
    onChange,
    className,
    ...props
  }: {
    placeholder?: string;
    value?: string;
    onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
    className?: string;
  }) {
    return (
      <input
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={className}
        data-testid="search-input"
        {...props}
      />
    );
  };
});

// Mock lucide-react icons
jest.mock("lucide-react", () => ({
  Grid: () => <div data-testid="grid-icon">Grid</div>,
  List: () => <div data-testid="list-icon">List</div>,
}));

describe("WalletFiltersComponent", () => {
  const mockFilters: WalletFilters = {
    search: "",
    network: "all",
  };

  const mockOnFiltersChange = jest.fn();
  const mockOnViewModeChange = jest.fn();
  const mockAvailableNetworks = ["ethereum", "bitcoin", "polygon"];

  const defaultProps = {
    filters: mockFilters,
    onFiltersChange: mockOnFiltersChange,
    availableNetworks: mockAvailableNetworks,
    viewMode: "grid" as ViewMode,
    onViewModeChange: mockOnViewModeChange,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("calls onFiltersChange when search input changes", () => {
    render(<WalletFiltersComponent {...defaultProps} />);

    const searchInput = screen.getByTestId("search-input");
    fireEvent.change(searchInput, { target: { value: "test wallet" } });

    expect(mockOnFiltersChange).toHaveBeenCalledWith({
      ...mockFilters,
      search: "test wallet",
    });
  });

  it("calls onFiltersChange when network select changes", () => {
    render(<WalletFiltersComponent {...defaultProps} />);

    const networkSelect = screen.getByDisplayValue("All Networks");
    fireEvent.change(networkSelect, { target: { value: "ethereum" } });

    expect(mockOnFiltersChange).toHaveBeenCalledWith({
      ...mockFilters,
      network: "ethereum",
    });
  });

  it("calls onViewModeChange when grid button is clicked", () => {
    render(<WalletFiltersComponent {...defaultProps} viewMode="table" />);

    const gridButton = screen.getByTestId("grid-icon").closest("button");
    fireEvent.click(gridButton!);

    expect(mockOnViewModeChange).toHaveBeenCalledWith("grid");
  });

  it("calls onViewModeChange when list button is clicked", () => {
    render(<WalletFiltersComponent {...defaultProps} viewMode="grid" />);

    const listButton = screen.getByTestId("list-icon").closest("button");
    fireEvent.click(listButton!);

    expect(mockOnViewModeChange).toHaveBeenCalledWith("table");
  });

  it("displays current search value in input", () => {
    const filtersWithSearch = { ...mockFilters, search: "my wallet" };
    render(
      <WalletFiltersComponent {...defaultProps} filters={filtersWithSearch} />
    );

    const searchInput = screen.getByTestId("search-input");
    expect(searchInput).toHaveValue("my wallet");
  });

  it("displays current network selection", () => {
    const filtersWithNetwork = { ...mockFilters, network: "ethereum" };
    render(
      <WalletFiltersComponent {...defaultProps} filters={filtersWithNetwork} />
    );

    const networkSelect = screen.getByDisplayValue("Ethereum");
    expect(networkSelect).toBeInTheDocument();
  });
});
