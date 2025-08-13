import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { useRouter } from "next/navigation";
import WalletCard from "../WalletCard";
import { toast } from "sonner";
import { WalletData } from "@/core/types/wallet/wallet.types";

// Mock dependencies
jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
}));

jest.mock("sonner", () => ({
  toast: {
    success: jest.fn(),
    error: jest.fn(),
  },
}));

// Mock clipboard API
Object.assign(navigator, {
  clipboard: {
    writeText: jest.fn(),
  },
});

const mockRouter = {
  push: jest.fn(),
};

const mockWallet: WalletData = {
  id: "1",
  title: "Test Wallet",
  network: "ethereum",
  mainAddress: "0x1234567890abcdef1234567890abcdef12345678",
  mnemonic:
    "abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about",
  createdAt: "2024-01-01T00:00:00Z",
  updatedAt: "2024-01-01T00:00:00Z",
};

const mockProps = {
  wallet: mockWallet,
  onCopy: jest.fn(),
  onEdit: jest.fn(),
  onDelete: jest.fn(),
};

describe("WalletCard", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (useRouter as jest.Mock).mockReturnValue(mockRouter);
    (navigator.clipboard.writeText as jest.Mock).mockResolvedValue(undefined);
  });

  it("renders wallet card with basic information", () => {
    render(<WalletCard {...mockProps} />);

    expect(screen.getByText("Test Wallet")).toBeInTheDocument();
    expect(screen.getByText("Ethereum")).toBeInTheDocument();
    expect(screen.getByText(mockWallet.mainAddress)).toBeInTheDocument();
    expect(screen.getByText("Created Jan 01, 2024")).toBeInTheDocument();
  });

  it("copies address to clipboard when copy button is clicked", async () => {
    render(<WalletCard {...mockProps} />);

    const copyButtons = screen
      .getAllByRole("button")
      .filter(
        (btn) =>
          btn.querySelector("svg")?.getAttribute("data-lucide") === "copy"
      );

    // Click the first copy button (address)
    fireEvent.click(copyButtons[0]);

    await waitFor(() => {
      expect(navigator.clipboard.writeText).toHaveBeenCalledWith(
        mockWallet.mainAddress
      );
      expect(toast.success).toHaveBeenCalledWith(
        "Address copied successfully!"
      );
      expect(mockProps.onCopy).toHaveBeenCalledWith(
        mockWallet.mainAddress,
        "address"
      );
    });
  });

  it("copies mnemonic to clipboard when copy button is clicked", async () => {
    render(<WalletCard {...mockProps} />);

    const copyButtons = screen
      .getAllByRole("button")
      .filter(
        (btn) =>
          btn.querySelector("svg")?.getAttribute("data-lucide") === "copy"
      );

    // Click the second copy button (mnemonic)
    fireEvent.click(copyButtons[1]);

    await waitFor(() => {
      expect(navigator.clipboard.writeText).toHaveBeenCalledWith(
        mockWallet.mnemonic
      );
      expect(toast.success).toHaveBeenCalledWith(
        "Mnemonic copied successfully!"
      );
      expect(mockProps.onCopy).toHaveBeenCalledWith(
        mockWallet.mnemonic,
        "mnemonic"
      );
    });
  });

  it("handles clipboard copy failure", async () => {
    (navigator.clipboard.writeText as jest.Mock).mockRejectedValue(
      new Error("Copy failed")
    );

    render(<WalletCard {...mockProps} />);

    const copyButtons = screen
      .getAllByRole("button")
      .filter(
        (btn) =>
          btn.querySelector("svg")?.getAttribute("data-lucide") === "copy"
      );

    fireEvent.click(copyButtons[0]);

    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith("Failed to copy to clipboard");
    });
  });

  it("navigates to wallet details when view details button is clicked", () => {
    render(<WalletCard {...mockProps} />);

    const viewDetailsButton = screen
      .getAllByRole("button")
      .find(
        (btn) =>
          btn.querySelector("svg")?.getAttribute("data-lucide") ===
          "external-link"
      );

    fireEvent.click(viewDetailsButton!);

    expect(mockRouter.push).toHaveBeenCalledWith("/wallet/1");
  });

  it("calls onEdit when edit button is clicked", () => {
    render(<WalletCard {...mockProps} />);

    const editButton = screen
      .getAllByRole("button")
      .find(
        (btn) =>
          btn.querySelector("svg")?.getAttribute("data-lucide") === "edit"
      );

    fireEvent.click(editButton!);

    expect(mockProps.onEdit).toHaveBeenCalledWith(mockWallet);
  });

  it("calls onDelete when delete button is clicked", () => {
    render(<WalletCard {...mockProps} />);

    const deleteButton = screen
      .getAllByRole("button")
      .find(
        (btn) =>
          btn.querySelector("svg")?.getAttribute("data-lucide") === "trash-2"
      );

    fireEvent.click(deleteButton!);

    expect(mockProps.onDelete).toHaveBeenCalledWith(mockWallet);
  });

  it("formats date correctly", () => {
    const walletWithDifferentDate = {
      ...mockWallet,
      createdAt: "2023-12-25T10:30:00Z",
    };

    render(<WalletCard {...mockProps} wallet={walletWithDifferentDate} />);

    expect(screen.getByText("Created Dec 25, 2023")).toBeInTheDocument();
  });
});
