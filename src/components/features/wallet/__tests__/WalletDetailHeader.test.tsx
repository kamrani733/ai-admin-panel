import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import WalletDetailHeader from "../WalletDetailHeader";
import { WalletData } from "@/core/types/wallet/wallet.types";

describe("WalletDetailHeader", () => {
  const mockWallet: WalletData = {
    id: "1",
    title: "Test Wallet",
    network: "ethereum",
    mnemonic: "test mnemonic phrase",
    mainAddress: "0x123456789",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z",
  };

  const mockOnBack = jest.fn();
  const mockOnEdit = jest.fn();
  const mockOnDelete = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("calls onBack when back button is clicked", () => {
    render(
      <WalletDetailHeader
        wallet={mockWallet}
        onBack={mockOnBack}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
      />
    );

    const backButton = screen.getByText("Back");
    fireEvent.click(backButton);

    expect(mockOnBack).toHaveBeenCalledTimes(1);
  });

  it("calls onEdit when edit button is clicked", () => {
    render(
      <WalletDetailHeader
        wallet={mockWallet}
        onBack={mockOnBack}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
      />
    );

    const editButton = screen.getByText("Edit");
    fireEvent.click(editButton);

    expect(mockOnEdit).toHaveBeenCalledTimes(1);
  });

  it("calls onDelete when delete button is clicked", () => {
    render(
      <WalletDetailHeader
        wallet={mockWallet}
        onBack={mockOnBack}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
      />
    );

    const deleteButton = screen.getByText("Delete");
    fireEvent.click(deleteButton);

    expect(mockOnDelete).toHaveBeenCalledTimes(1);
  });
});
