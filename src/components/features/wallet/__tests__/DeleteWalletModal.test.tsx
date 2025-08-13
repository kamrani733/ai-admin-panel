import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import DeleteWalletModal from "../DeleteWalletModal";
import { useDeleteWallet } from "@/core/hook/useWallets";
import { WalletData } from "@/core/types/wallet/wallet.types";
import {
  DialogProps,
  DialogContentProps,
  DialogHeaderProps,
  DialogTitleProps,
  DialogFooterProps,
  ButtonProps,
  LabelProps,
} from "@/core/types/wallet/ui.types";

jest.mock("@/core/hook/useWallets", () => ({
  useDeleteWallet: jest.fn(),
}));

jest.mock("@/core/constants", () => ({
  getNetworkColor: jest.fn(() => "#3B82F6"),
}));

jest.mock("date-fns", () => ({
  format: jest.fn(() => "Jan 1, 2024"),
}));

jest.mock("@/components/ui/dialog", () => ({
  Dialog: ({ children, open }: DialogProps) =>
    open ? <div data-testid="dialog">{children}</div> : null,
  DialogContent: ({ children, className }: DialogContentProps) => (
    <div data-testid="dialog-content" className={className}>
      {children}
    </div>
  ),
  DialogHeader: ({ children }: DialogHeaderProps) => (
    <div data-testid="dialog-header">{children}</div>
  ),
  DialogTitle: ({ children }: DialogTitleProps) => (
    <h2 data-testid="dialog-title">{children}</h2>
  ),
  DialogFooter: ({ children }: DialogFooterProps) => (
    <div data-testid="dialog-footer">{children}</div>
  ),
}));

jest.mock("@/components/ui/button", () => ({
  __esModule: true,
  default: ({
    children,
    onClick,
    variant,
    disabled,
    className,
    loading,
  }: ButtonProps) => (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className={className}
      data-variant={variant}
    >
      {loading && children === "Delete Wallet" ? "Deleting..." : children}
    </button>
  ),
}));

jest.mock("@/components/ui/label", () => ({
  Label: ({ children, htmlFor }: LabelProps) => (
    <label htmlFor={htmlFor}>{children}</label>
  ),
}));

jest.mock("lucide-react", () => ({
  Wallet: () => <div data-testid="wallet-icon">Wallet</div>,
  Network: () => <div data-testid="network-icon">Network</div>,
  Calendar: () => <div data-testid="calendar-icon">Calendar</div>,
  AlertTriangle: () => <div data-testid="alert-icon">AlertTriangle</div>,
}));

const mockDeleteWallet = {
  mutate: jest.fn(),
  isPending: false,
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

const defaultProps = {
  isOpen: true,
  onClose: jest.fn(),
  wallet: mockWallet,
};

describe("DeleteWalletModal", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (useDeleteWallet as jest.Mock).mockReturnValue(mockDeleteWallet);
  });

  it("calls onClose when cancel button is clicked", () => {
    const mockOnClose = jest.fn();
    render(<DeleteWalletModal {...defaultProps} onClose={mockOnClose} />);

    const cancelButton = screen.getByRole("button", { name: "Cancel" });
    fireEvent.click(cancelButton);

    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });

  it("calls delete mutation when delete button is clicked", async () => {
    render(<DeleteWalletModal {...defaultProps} />);

    const deleteButton = screen.getByRole("button", { name: "Delete Wallet" });
    fireEvent.click(deleteButton);

    await waitFor(() => {
      expect(mockDeleteWallet.mutate).toHaveBeenCalledWith(
        "1",
        expect.objectContaining({
          onSuccess: expect.any(Function),
        })
      );
    });
  });

  it("disables delete button when deletion is pending", () => {
    (useDeleteWallet as jest.Mock).mockReturnValue({
      ...mockDeleteWallet,
      isPending: true,
    });

    render(<DeleteWalletModal {...defaultProps} />);

    const deleteButton = screen.getByRole("button", { name: "Deleting..." });
    expect(deleteButton).toBeDisabled();
  });
});
