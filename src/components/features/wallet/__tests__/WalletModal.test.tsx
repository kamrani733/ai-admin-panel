import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import WalletModal from "../WalletModal";
import { useCreateWallet, useUpdateWallet } from "@/core/hook/useWallets";
import { WalletData } from "@/core/types/wallet/wallet.types";
import {
  DialogProps,
  DialogContentProps,
  DialogHeaderProps,
  DialogTitleProps,
  DialogFooterProps,
  ButtonProps,
  InputProps,
  LabelProps,
  SelectProps,
  SelectItemProps,
  SelectTriggerProps,
  SelectContentProps,
  TextareaProps,
} from "@/core/types/wallet/ui.types";

jest.mock("@/core/hook/useWallets", () => ({
  useCreateWallet: jest.fn(),
  useUpdateWallet: jest.fn(),
}));

jest.mock("@/core/constants", () => ({
  NETWORK_OPTIONS: [
    { value: "ethereum", label: "Ethereum" },
    { value: "bitcoin", label: "Bitcoin" },
    { value: "tron", label: "Tron" },
  ],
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
  default: ({ children, onClick, type, disabled, className }: ButtonProps) => (
    <button
      onClick={onClick}
      type={type}
      disabled={disabled}
      className={className}
    >
      {children}
    </button>
  ),
}));

jest.mock("@/components/ui/input", () => ({
  __esModule: true,
  default: ({
    value,
    onChange,
    placeholder,
    className,
    type,
    required,
    id,
    ...props
  }: InputProps) => (
    <input
      id={id}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={className}
      type={type}
      required={required}
      data-testid={id ? `input-${id}` : undefined}
      {...props}
    />
  ),
}));

jest.mock("@/components/ui/label", () => ({
  Label: ({ children, htmlFor, required }: LabelProps) => (
    <label htmlFor={htmlFor} data-required={required}>
      {children}
      {required && " *"}
    </label>
  ),
}));

jest.mock("@/components/ui/select", () => ({
  Select: ({ children, value, onValueChange, required }: SelectProps) => (
    <div data-testid="select" data-value={value} data-required={required}>
      <button
        data-testid="select-trigger"
        onClick={() => onValueChange && onValueChange("ethereum")}
      >
        {value || "Select network"}
      </button>
      {children}
    </div>
  ),
  SelectContent: ({ children }: SelectContentProps) => (
    <div data-testid="select-content">{children}</div>
  ),
  SelectItem: ({ children, value }: SelectItemProps) => (
    <div data-testid={`select-item-${value}`} data-value={value}>
      {children}
    </div>
  ),
  SelectTrigger: ({ children, className }: SelectTriggerProps) => (
    <div data-testid="select-trigger-wrapper" className={className}>
      {children}
    </div>
  ),
  SelectValue: () => null,
}));

jest.mock("@/components/ui/textarea", () => ({
  Textarea: ({
    value,
    onChange,
    placeholder,
    className,
    id,
    required,
    rows,
    ...props
  }: TextareaProps) => (
    <textarea
      id={id}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={className}
      required={required}
      rows={rows}
      data-testid={`textarea-${id}`}
      {...props}
    />
  ),
}));

const mockCreateWallet = {
  mutate: jest.fn(),
  isPending: false,
};

const mockUpdateWallet = {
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
  mode: "create" as const,
};

describe("WalletModal", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (useCreateWallet as jest.Mock).mockReturnValue(mockCreateWallet);
    (useUpdateWallet as jest.Mock).mockReturnValue(mockUpdateWallet);
  });

  it("does not render when isOpen is false", () => {
    render(<WalletModal {...defaultProps} isOpen={false} />);
    expect(screen.queryByTestId("dialog")).not.toBeInTheDocument();
  });

  it("calls onClose when cancel button is clicked", () => {
    const mockOnClose = jest.fn();
    render(<WalletModal {...defaultProps} onClose={mockOnClose} />);
    fireEvent.click(screen.getByText("Cancel"));
    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });

  it("updates form data when input values change", () => {
    render(<WalletModal {...defaultProps} />);
    const titleInput = screen.getByTestId("input-title");
    fireEvent.change(titleInput, { target: { value: "New Wallet" } });
    expect(titleInput).toHaveValue("New Wallet");
  });

  it("calls createWallet mutation when form is submitted in create mode", async () => {
    render(<WalletModal {...defaultProps} />);

    fireEvent.change(screen.getByTestId("input-title"), {
      target: { value: "New Wallet" },
    });
    fireEvent.change(screen.getByTestId("input-mainAddress"), {
      target: { value: "0xabcd" },
    });
    fireEvent.change(screen.getByTestId("textarea-mnemonic"), {
      target: { value: "test mnemonic" },
    });

    fireEvent.click(screen.getByText("Select network"));
    fireEvent.click(screen.getByText("Create Wallet"));

    await waitFor(() => {
      expect(mockCreateWallet.mutate).toHaveBeenCalledWith(
        {
          title: "New Wallet",
          network: "ethereum",
          mainAddress: "0xabcd",
          mnemonic: "test mnemonic",
        },
        expect.any(Object)
      );
    });
  });

  it("calls updateWallet mutation when form is submitted in edit mode", async () => {
    render(<WalletModal {...defaultProps} mode="edit" wallet={mockWallet} />);

    fireEvent.change(screen.getByTestId("input-title"), {
      target: { value: "Updated Wallet" },
    });
    fireEvent.click(screen.getByText("Update Wallet"));

    await waitFor(() => {
      expect(mockUpdateWallet.mutate).toHaveBeenCalledWith(
        {
          id: "1",
          data: {
            title: "Updated Wallet",
            network: "ethereum",
            mainAddress: "0x1234567890abcdef1234567890abcdef12345678",
            mnemonic:
              "abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about",
          },
        },
        expect.any(Object)
      );
    });
  });
});
