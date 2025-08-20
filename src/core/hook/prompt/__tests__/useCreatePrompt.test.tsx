import React from "react";
import { renderHook, act } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useCreatePrompt } from "../useCreatePrompt";
import { createPrompt } from "@/core/services/api/prompt/prompt";
import type { Prompt } from "@/core/types/prompt.type";

jest.mock("@/core/services/api/prompt/prompt", () => ({
  createPrompt: jest.fn(),
}));

const toastPromise: jest.Mock<void, unknown[]> = jest.fn();
jest.mock("sonner", () => ({
  toast: {
    promise: (...args: unknown[]) => toastPromise(...args),
  },
}));

function Wrapper({ children }: { children: React.ReactNode }) {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return <QueryClientProvider client={qc}>{children}</QueryClientProvider>;
}

describe("useCreatePrompt", () => {
  const createPromptMock = createPrompt as jest.MockedFunction<typeof createPrompt>;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("success: calls API and resolves, shows toast", async () => {
    const apiResult: Prompt = {
      id: "123",
      title: "Test",
      description: "desc",
      prompt: "Hello",
      parameters: [],
      visible: true,
      createdAt: "2025-01-01",
      updatedAt: "2025-01-01",
    };

    createPromptMock.mockResolvedValueOnce(apiResult);

    const { result } = renderHook(() => useCreatePrompt(), { wrapper: Wrapper });
    type CreateInput = Parameters<typeof createPrompt>[0];

    let resolved: unknown;
    await act(async () => {
      resolved = await result.current.mutate({ title: "Test" } as CreateInput);
    });

    expect(createPromptMock).toHaveBeenCalledWith({ title: "Test" });
    expect(resolved && typeof resolved === "object").toBe(true);
    const out = resolved as Prompt;
    expect(out.id).toBe("123");

    expect(toastPromise).toHaveBeenCalled();
  });

  it("error: rejects promise and shows error toast", async () => {
    createPromptMock.mockRejectedValueOnce(new Error("Error"));

    const { result } = renderHook(() => useCreatePrompt(), { wrapper: Wrapper });

    type CreateInput = Parameters<typeof createPrompt>[0];

    let caught: unknown;
    await act(async () => {
      try {
        await result.current.mutate({ title: "Bad" } as CreateInput);
      } catch (e) {
        caught = e;
      }
    });

    expect(createPromptMock).toHaveBeenCalledWith({ title: "Bad" });

    expect(caught).toBeInstanceOf(Error);
    if (caught instanceof Error) {
      expect(caught.message).toBe("Error");
    }

    expect(toastPromise).toHaveBeenCalled();
  });
});