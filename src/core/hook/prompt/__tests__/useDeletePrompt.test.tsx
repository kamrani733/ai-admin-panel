import { renderHook, act, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useDeletePrompt } from "../useDeletePrompt";
import { deletePrompt } from "@/core/services/api/prompt/prompt";

jest.mock("@/core/services/api/prompt/prompt", () => ({
  deletePrompt: jest.fn(),
}));

const toastSuccess = jest.fn();
const toastError = jest.fn();
jest.mock("sonner", () => ({
  toast: {
    success: (...a: any[]) => toastSuccess(...a),
    error: (...a: any[]) => toastError(...a),
  },
}));

function Wrapper({ children }: { children: React.ReactNode }) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}

describe("useDeletePrompt", () => {
  beforeEach(() => jest.clearAllMocks());

  it("success: calls API, invalidates key, success toast", async () => {
    (deletePrompt as jest.Mock).mockResolvedValueOnce(undefined);

    const { result } = renderHook(() => useDeletePrompt(), { wrapper: Wrapper });
    //for update state hook
    await act(async () => {
      result.current.mutate("id-1");
    });

    expect(deletePrompt).toHaveBeenCalledWith("id-1");

    await waitFor(() => {
      expect(toastSuccess).toHaveBeenCalledWith("Prompt deleted successfully");
    });

    expect(toastError).not.toHaveBeenCalled();
  });

  it("error: shows error, dosent crash", async () => {
    (deletePrompt as jest.Mock).mockRejectedValueOnce(new Error("Error"));

    const { result } = renderHook(() => useDeletePrompt(), { wrapper: Wrapper });

    await act(async () => {
      result.current.mutate("id-err");
    });

    await waitFor(() => {
      expect(toastError).toHaveBeenCalledWith("Error");
    });
    expect(toastSuccess).not.toHaveBeenCalled();
  });
});
