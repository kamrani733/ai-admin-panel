import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { useRouter } from "next/navigation";
import WalletTable from "../WalletTable";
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

// Mock UI components
jest.mock("@/components/ui/button", () => {
  return function MockButton({
    children,
    onClick,
    variant,
    size,
    className,
    title,
    ...props
  }: {
    children: React.ReactNode;
    onClick?: () => void;
    variant?: string;
    size?: string;
    className?: string;
    title?: string;
  }) {
    return (
      <button
        onClick={onClick}
        className={className}
        title={title}
        data-variant={variant}
        data-size={size}
        {...props}
      >
        {children}
      </button>
    );
  };
});

jest.mock("@/components/ui/table", () => ({
  Table: ({ children }: { children: React.ReactNode }) => (
    <table data-testid="wallet-table">{children}</table>
  ),
  TableHeader: ({ children }: { children: React.ReactNode }) => (
    <thead>{children}</thead>
  ),
  TableBody: ({ children }: { children: React.ReactNode }) => (
    <tbody>{children}</tbody>
  ),
  TableRow: ({ children }: { children: React.ReactNode }) => (
    <tr>{children}</tr>
  ),
  TableHead: ({ children }: { children: React.ReactNode }) => (
    <th>{children}</th>
  ),
  TableCell: ({
    children,
    className,
  }: {
    children: React.ReactNode;
    className?: string;
  }) => <td className={className}>{children}</td>,
}));

// Mock lucide-react icons
jest.mock("lucide-react", () => ({
  Copy: () => <div data-testid="copy-icon">Copy</div>,
  Edit: () => <div data-testid="edit-icon">Edit</div>,
  Trash2: () => <div data-testid="trash-icon">Trash</div>,
  Eye: () => <div data-testid="eye-icon">Eye</div>,
  EyeOff: () => <div data-testid="eye-off-icon">EyeOff</div>,
  ExternalLink: () => <div data-testid="external-link-icon">ExternalLink</div>,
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

const mockWallets: WalletData[] = [
  {
    id: "1",
    title: "Test Wallet 1",
    network: "ethereum",
    mainAddress: "0x1234567890abcdef1234567890abcdef12345678",
    mnemonic:
      "abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z",
  },
  {
    id: "2",
    title: "Test Wallet 2",
    network: "bitcoin",
    mainAddress: "1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa",
    mnemonic: "test test test test test test test test test test test test",
    createdAt: "2024-01-02T00:00:00Z",
    updatedAt: "2024-01-02T00:00:00Z",
  },
];

const mockProps = {
  wallets: mockWallets,
  onCopy: jest.fn(),
  onEdit: jest.fn(),
  onDelete: jest.fn(),
};

describe("WalletTable", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (useRouter as jest.Mock).mockReturnValue(mockRouter);
    (navigator.clipboard.writeText as jest.Mock).mockResolvedValue(undefined);
  });

  it("copies address to clipboard when copy button is clicked", async () => {
    render(<WalletTable {...mockProps} />);

    const copyButtons = screen.getAllByTestId("copy-icon");
    fireEvent.click(copyButtons[0].closest("button")!);

    await waitFor(() => {
      expect(navigator.clipboard.writeText).toHaveBeenCalledWith(
        "0x1234567890abcdef1234567890abcdef12345678"
      );
      expect(toast.success).toHaveBeenCalledWith(
        "Address copied successfully!"
      );
      expect(mockProps.onCopy).toHaveBeenCalledWith(
        "0x1234567890abcdef1234567890abcdef12345678",
        "address"
      );
    });
  });

  it("copies mnemonic to clipboard when mnemonic copy button is clicked", async () => {
    render(<WalletTable {...mockProps} />);

    const copyButtons = screen.getAllByTestId("copy-icon");
    fireEvent.click(copyButtons[1].closest("button")!);

    await waitFor(() => {
      expect(navigator.clipboard.writeText).toHaveBeenCalledWith(
        "abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about"
      );
      expect(toast.success).toHaveBeenCalledWith(
        "Mnemonic copied successfully!"
      );
      expect(mockProps.onCopy).toHaveBeenCalledWith(
        "abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about",
        "mnemonic"
      );
    });
  });

  it("calls onEdit when edit button is clicked", () => {
    render(<WalletTable {...mockProps} />);

    const editButtons = screen.getAllByTestId("edit-icon");
    fireEvent.click(editButtons[0].closest("button")!);

    expect(mockProps.onEdit).toHaveBeenCalledWith(mockWallets[0]);
  });

  it("calls onDelete when delete button is clicked", () => {
    render(<WalletTable {...mockProps} />);

    const deleteButtons = screen.getAllByTestId("trash-icon");
    fireEvent.click(deleteButtons[0].closest("button")!);

    expect(mockProps.onDelete).toHaveBeenCalledWith(mockWallets[0]);
  });
});
