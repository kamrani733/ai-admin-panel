import React from "react";
import { renderHook, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import useGetAllPrompts from "../useGetAllPrompt";
import { getPrompts } from "@/core/services/api/prompt/prompt";
import type { Prompt, PromptsResponse } from "@/core/types/prompt.type";

const makePrompt = (overrides: Partial<Prompt> = {}): Prompt => ({
  id: "1",
  title: "Prompt 1",
  description: "",
  prompt: "Hello",
  parameters: [],
  visible: true,
  createdAt: "2025-01-01T00:00:00Z",
  updatedAt: "2025-01-01T00:00:00Z",
  ...overrides,
});

const makeResp = (data: Prompt[]): PromptsResponse => ({
  success: true,
  message: "ok",
  code: 200,
  data,
});

jest.mock("@/core/services/api/prompt/prompt", () => ({
  getPrompts: jest.fn(),
}));
jest.mock("next/navigation", () => ({
  useSearchParams: () => ({
    get: (key: string) => {
      if (key === "page") return "1";
      if (key === "perPage") return "5";
      return null;
    },
  }),
}));

const getPromptsMock = getPrompts as jest.MockedFunction<typeof getPrompts>;
type WrapperProps = { children: React.ReactNode };
type FCWithDisplayName<P = Record<string, unknown>> = React.FC<P> & { displayName?: string };

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  const Wrapper: FCWithDisplayName<WrapperProps> = ({ children }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
  Wrapper.displayName = "QueryClientTestWrapper";

  return Wrapper;
};

describe("useGetAllPrompts", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("returns loading state initially", async () => {
    getPromptsMock.mockResolvedValue(makeResp([]));

    const { result } = renderHook(() => useGetAllPrompts(), { wrapper: createWrapper() });
    expect(result.current.isLoading).toBe(true);
  });

  it("returns prompts after fetch", async () => {
    const list = [makePrompt({ id: "p-1", title: "Prompt 1" })];
    getPromptsMock.mockResolvedValue(makeResp(list));

    const { result } = renderHook(() => useGetAllPrompts(), { wrapper: createWrapper() });

    await waitFor(() => expect(result.current.isLoading).toBe(false));

    expect(result.current.prompts).toHaveLength(1);
    expect(result.current.prompts[0].id).toBe("p-1");
    expect(result.current.totalPrompts).toBe(1);
  });

  it("handles error state", async () => {
    getPromptsMock.mockRejectedValue(new Error("API failed"));

    const { result } = renderHook(() => useGetAllPrompts(), { wrapper: createWrapper() });

    await waitFor(() => expect(result.current.isError).toBe(true));
    expect(result.current.error).toBeInstanceOf(Error);
  });
});