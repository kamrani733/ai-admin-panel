import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import WalletHeader from "../WalletHeader";

describe("WalletHeader", () => {
  const mockOnRefresh = jest.fn();
  const mockOnAddWallet = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("calls onRefresh when refresh button is clicked", () => {
    render(
      <WalletHeader
        onRefresh={mockOnRefresh}
        onAddWallet={mockOnAddWallet}
        isRefetching={false}
      />
    );

    const refreshButton = screen.getByText("Refresh");
    fireEvent.click(refreshButton);

    expect(mockOnRefresh).toHaveBeenCalledTimes(1);
  });

  it("calls onAddWallet when add wallet button is clicked", () => {
    render(
      <WalletHeader
        onRefresh={mockOnRefresh}
        onAddWallet={mockOnAddWallet}
        isRefetching={false}
      />
    );

    const addButton = screen.getByText("Add Wallet");
    fireEvent.click(addButton);

    expect(mockOnAddWallet).toHaveBeenCalledTimes(1);
  });

  it("disables refresh button when isRefetching is true", () => {
    render(
      <WalletHeader
        onRefresh={mockOnRefresh}
        onAddWallet={mockOnAddWallet}
        isRefetching={true}
      />
    );

    const refreshButton = screen.getByText("Refresh");
    expect(refreshButton).toBeDisabled();
  });

  it("enables refresh button when isRefetching is false", () => {
    render(
      <WalletHeader
        onRefresh={mockOnRefresh}
        onAddWallet={mockOnAddWallet}
        isRefetching={false}
      />
    );

    const refreshButton = screen.getByText("Refresh");
    expect(refreshButton).not.toBeDisabled();
  });
});
