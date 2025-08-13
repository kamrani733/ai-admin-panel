import { renderHook, act } from "@testing-library/react";
import { toast } from "sonner";
import { useDeleteWalletConfirm } from "../DeleteWalletConfirm";
import { useDeleteWallet } from "@/core/hook/useWallets";
import { WalletData } from "@/core/types/wallet/wallet.types";

jest.mock("sonner", () => ({
  toast: jest.fn(),
}));

jest.mock("@/core/hook/useWallets", () => ({
  useDeleteWallet: jest.fn(),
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

describe("useDeleteWalletConfirm", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (useDeleteWallet as jest.Mock).mockReturnValue(mockDeleteWallet);
  });

  it("calls delete mutation when toast action is clicked", () => {
    const { result } = renderHook(() => useDeleteWalletConfirm());
    const mockOnSuccess = jest.fn();

    act(() => {
      result.current.confirmDelete(mockWallet, mockOnSuccess);
    });

    const toastCall = (toast as unknown as jest.Mock).mock.calls[0];
    const actionOnClick = toastCall[1].action.onClick;

    act(() => {
      actionOnClick();
    });

    expect(mockDeleteWallet.mutate).toHaveBeenCalledWith("1", {
      onSuccess: expect.any(Function),
    });
  });

  it("calls onSuccess callback when deletion succeeds", () => {
    const { result } = renderHook(() => useDeleteWalletConfirm());
    const mockOnSuccess = jest.fn();

    act(() => {
      result.current.confirmDelete(mockWallet, mockOnSuccess);
    });

    const toastCall = (toast as unknown as jest.Mock).mock.calls[0];
    const actionOnClick = toastCall[1].action.onClick;

    act(() => {
      actionOnClick();
    });

    const mutateCall = mockDeleteWallet.mutate.mock.calls[0];
    const onSuccessCallback = mutateCall[1].onSuccess;

    act(() => {
      onSuccessCallback();
    });

    expect(mockOnSuccess).toHaveBeenCalledTimes(1);
  });
});
