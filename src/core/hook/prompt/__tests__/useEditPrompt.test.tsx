import React from "react";
import { renderHook, act } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEditPrompt } from "../useEditPrompt";
import { updatePrompt } from "@/core/services/api/prompt/prompt";
import type { EditPromptParams, Prompt } from "@/core/types/prompt.type";

jest.mock("@/core/services/api/prompt/prompt", () => ({
  updatePrompt: jest.fn(),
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

describe("useEditPrompt", () => {
  const updatePromptMock = updatePrompt as jest.MockedFunction<typeof updatePrompt>;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("success: calls API, resolves promise, shows toast", async () => {
    const params: EditPromptParams = {
      id: "p-123",
      data: {
        title: "Updated Title",
        description: "Updated desc",
        prompt: "New prompt",
        parameters: [],
        visible: true,
      },
    };

    const apiResult: Prompt = {
      id: params.id,
      title: params.data.title ?? '',
      description: params.data.description?? '',
      prompt: params.data.prompt??'',
      parameters: params.data.parameters ?? [],
      visible: params.data.visible ?? false,
      createdAt: "2025-01-01T00:00:00Z",
      updatedAt: "2025-01-03T00:00:00Z",
    };

    updatePromptMock.mockResolvedValueOnce(apiResult);

    const { result } = renderHook(() => useEditPrompt(), { wrapper: Wrapper });

    let resolved: Prompt | undefined;
    await act(async () => {
      const out = await result.current.mutate(params);
      resolved = out as Prompt;
    });

    expect(updatePromptMock).toHaveBeenCalledWith(params.id, params.data);
    expect(resolved?.id).toBe("p-123");
    expect(resolved?.title).toBe("Updated Title");
    expect(toastPromise).toHaveBeenCalled();
  });

  it("error: rejects promise, shows error toast", async () => {
    const params: EditPromptParams = {
      id: "p-err",
      data: {
        title: "Bad",
        description: "Bad",
        prompt: "Bad",
        parameters: [],
        visible: false,
      },
    };

    updatePromptMock.mockRejectedValueOnce(new Error("Update failed"));

    const { result } = renderHook(() => useEditPrompt(), { wrapper: Wrapper });

    let caught: unknown;
    await act(async () => {
      try {
        await result.current.mutate(params);
      } catch (e) {
        caught = e;
      }
    });

    expect(updatePromptMock).toHaveBeenCalledWith(params.id, params.data);
    expect(caught).toBeInstanceOf(Error);
    if (caught instanceof Error) {
      expect(caught.message).toBe("Update failed");
    }

    expect(toastPromise).toHaveBeenCalled();
  });
});
