import { renderHook, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import useGetPrompt from "../useGetPrompt";
import { getPromptById } from "@/core/services/api/prompt/prompt";
import type {Parameter, Prompt,PromptResponse } from "@/core/types/prompt.type";

jest.mock("@/core/services/api/prompt/prompt", () => ({
  getPromptById: jest.fn(),
}));

function createWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
    },
  });

  const Wrapper = ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );

  return Wrapper;
}

describe("useGetPrompt", () => {
  const mockPromptId = "123";

  const mockParameters: Parameter[] = [
    {
        name: "test1",
        type: 1, 
        description: "test1 test1",
        required: false,
    },
    {
        name: "test2",
        type: 1,
        description: "test1 test1",
        required: true,
    }
  ];
  const mockPrompt: Prompt = {
      id: mockPromptId,
      title: "Prompt",
      description: "This is a test prompt",
      prompt: "xxxxxx",
      parameters: mockParameters,
      visible: true,
      createdAt: "2024-01-01T00:00:00Z",
      updatedAt: "2024-01-02T00:00:00Z",
  };
  const mockPromptResponse: PromptResponse = {
        success: true,
        message: "OK",
        code: 200,  
        data: mockPrompt,
    };
  
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should return data when API succeeds", async () => {
    (getPromptById as jest.Mock).mockResolvedValueOnce(mockPromptResponse);

    const { result } = renderHook(
      () => useGetPrompt({ promptId: mockPromptId }),
      { wrapper: createWrapper() }
    );
    expect(result.current.isLoading).toBe(true);

    await waitFor(() => expect(result.current.isLoading).toBe(false));

    expect(result.current.error).toBeNull();

    expect(result.current.prompt).toEqual(mockPromptResponse.data);
  });

  it("should handle error when API fails", async () => {
    (getPromptById as jest.Mock).mockRejectedValueOnce(new Error("API Error"));

    const { result } = renderHook(
      () => useGetPrompt({ promptId: mockPromptId }),
      { wrapper: createWrapper() }
    );

    expect(result.current.isLoading).toBe(true);

    await waitFor(() => expect(result.current.isLoading).toBe(false));

    expect(result.current.isError).toBe(true);
    expect(result.current.prompt).toBeUndefined();
    expect(result.current.error).toBeInstanceOf(Error);
  });
});
