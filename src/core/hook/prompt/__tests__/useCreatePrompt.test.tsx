import { renderHook, act } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useCreatePrompt } from "../useCreatePrompt";
import { createPrompt } from "@/core/services/api/prompt/prompt";

jest.mock("@/core/services/api/prompt/prompt", () => ({
  createPrompt: jest.fn(),
}));

const toastPromise = jest.fn();
jest.mock("sonner", () => ({
  toast: {
    promise: (...args: any[]) => toastPromise(...args),
  },
}));

function Wrapper({ children }: { children: React.ReactNode }) {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return <QueryClientProvider client={qc}>{children}</QueryClientProvider>;
}

describe("useCreatePrompt", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("success: calls API , promise", async () => {
    (createPrompt as jest.Mock).mockResolvedValueOnce({
      id: "123",
      title: "Test",
      description: "desc",
      prompt: "Hello",
      parameters: [],
      visible: true,
      createdAt: "2025-01-01",
      updatedAt: "2025-01-01",
    });

    const { result } = renderHook(() => useCreatePrompt(), { wrapper: Wrapper });

    let resolved: any;
    await act(async () => {
      resolved = await result.current.mutate({ title: "Test" } as any);
    });

    expect(createPrompt).toHaveBeenCalledWith({ title: "Test" });
    expect(resolved.id).toBe("123");
    expect(toastPromise).toHaveBeenCalled();
  });

  it("error: rejects promise , shows error", async () => {
    (createPrompt as jest.Mock).mockRejectedValueOnce(new Error("Error"));

    const { result } = renderHook(() => useCreatePrompt(), { wrapper: Wrapper });

    let error;
    await act(async () => {
      try {
        await result.current.mutate({ title: "Bad" } as any);
      } catch (e) {
        error = e;
      }
    });

    expect(createPrompt).toHaveBeenCalledWith({ title: "Bad" });
    expect(error).toBeInstanceOf(Error);
    expect(error.message).toBe("Error");
    expect(toastPromise).toHaveBeenCalled(); 
  });
});
