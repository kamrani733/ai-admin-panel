import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import WalletDetailCard from "../WalletDetailCard";
import { toast } from "sonner";
import { WalletData } from "@/core/types/wallet/wallet.types";

// Mock dependencies
jest.mock("sonner", () => ({
  toast: {
    success: jest.fn(),
    error: jest.fn(),
  },
}));

// Mock lucide-react icons
jest.mock("lucide-react", () => ({
  Copy: () => <div data-testid="copy-icon">Copy</div>,
  Eye: () => <div data-testid="eye-icon">Eye</div>,
  EyeOff: () => <div data-testid="eye-off-icon">EyeOff</div>,
  Calendar: () => <div data-testid="calendar-icon">Calendar</div>,
  Network: () => <div data-testid="network-icon">Network</div>,
  Wallet: () => <div data-testid="wallet-icon">Wallet</div>,
}));

// Mock clipboard API
Object.assign(navigator, {
  clipboard: {
    writeText: jest.fn(),
  },
});

const mockWallet: WalletData = {
  id: "123e4567-e89b-12d3-a456-426614174000",
  title: "Test Wallet",
  network: "ethereum",
  mainAddress: "0x1234567890abcdef1234567890abcdef12345678",
  mnemonic:
    "abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about",
  createdAt: "2024-01-01T12:00:00Z",
  updatedAt: "2024-01-02T12:00:00Z",
};

describe("WalletDetailCard", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (navigator.clipboard.writeText as jest.Mock).mockResolvedValue(undefined);
  });

  it("renders wallet information correctly", () => {
    render(<WalletDetailCard wallet={mockWallet} />);

    expect(screen.getByText("Test Wallet")).toBeInTheDocument();
    expect(screen.getByText("Ethereum")).toBeInTheDocument();
    expect(
      screen.getByText("123e4567-e89b-12d3-a456-426614174000")
    ).toBeInTheDocument();
    expect(
      screen.getByText("0x1234567890abcdef1234567890abcdef12345678")
    ).toBeInTheDocument();
  });

  it("copies address to clipboard when address copy button is clicked", async () => {
    render(<WalletDetailCard wallet={mockWallet} />);

    const copyButton = screen.getByTestId("copy-address-button");
    fireEvent.click(copyButton);

    await waitFor(() => {
      expect(navigator.clipboard.writeText).toHaveBeenCalledWith(
        "0x1234567890abcdef1234567890abcdef12345678"
      );
      expect(toast.success).toHaveBeenCalledWith(
        "Address copied successfully!"
      );
    });
  });

  it("copies mnemonic to clipboard when mnemonic copy button is clicked", async () => {
    render(<WalletDetailCard wallet={mockWallet} />);

    const copyButton = screen.getByTestId("copy-mnemonic-button");
    fireEvent.click(copyButton);

    await waitFor(() => {
      expect(navigator.clipboard.writeText).toHaveBeenCalledWith(
        "abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about"
      );
      expect(toast.success).toHaveBeenCalledWith(
        "Mnemonic copied successfully!"
      );
    });
  });

  it("renders all section labels correctly", () => {
    render(<WalletDetailCard wallet={mockWallet} />);

    expect(screen.getByText("Wallet ID")).toBeInTheDocument();
    expect(screen.getByText("Main Address")).toBeInTheDocument();
    expect(screen.getByText("Mnemonic Phrase")).toBeInTheDocument();
  });
});
