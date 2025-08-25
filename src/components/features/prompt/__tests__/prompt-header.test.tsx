import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import PromptHeader from "../prompt-header";
import useGetAllPrompts from "@/core/hook/prompt/useGetAllPrompt";

jest.mock("lucide-react", () => ({
  Plus: () => <span />,
  Sparkles: () => <span />,
  BookOpen: () => <span />,
  Zap: () => <span />,
}));

jest.mock("@/core/hook/prompt/useGetAllPrompt");

jest.mock("@/components/ui/button", () => {
  return function Button({
    children,
    onClick,
    ...props
  }: React.ButtonHTMLAttributes<HTMLButtonElement> & { children: React.ReactNode }) {
    return (
      <button onClick={onClick} {...props}>
        {children}
      </button>
    );
  };
});

type FCWithDisplayName<P = Record<string, unknown>> = React.FC<P> & { displayName?: string };

jest.mock("../prompt-create-modal", () => {
  const MockModal: FCWithDisplayName<{ isOpen: boolean }> = ({ isOpen }) =>
    isOpen ? <div data-testid="prompt-create-modal">Modal</div> : null;
  MockModal.displayName = "MockPromptCreateModal";
  return MockModal;
});

const mockUseGetAllPrompts = useGetAllPrompts as jest.MockedFunction<
  typeof useGetAllPrompts
>;

type HookResult = ReturnType<typeof useGetAllPrompts>;

describe("PromptHeader", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders title", () => {
    const value: HookResult = {
      prompts: [],
      totalPrompts: 0,
      isLoading: false,
      isError: false,
      error: null,
    };
    mockUseGetAllPrompts.mockReturnValue(value);

    render(<PromptHeader />);
    expect(screen.getByText("Admin Prompts")).toBeInTheDocument();
  });

  it("shows loading state", () => {
    const value: HookResult = {
      prompts: [],
      totalPrompts: 0,
      isLoading: true,
      isError: false,
      error: null,
    };
    mockUseGetAllPrompts.mockReturnValue(value);

    render(<PromptHeader />);
    expect(screen.getByText("Loading...")).toBeInTheDocument();
  });

  it("shows total prompts when loaded", () => {
    const value: HookResult = {
      prompts: [],
      totalPrompts: 7,
      isLoading: false,
      isError: false,
      error: null,
    };
    mockUseGetAllPrompts.mockReturnValue(value);

    render(<PromptHeader />);
    expect(screen.getByText("7 Prompts")).toBeInTheDocument();
  });

  it("opens create modal on button click", async () => {
    const value: HookResult = {
      prompts: [],
      totalPrompts: 0,
      isLoading: false,
      isError: false,
      error: null,
    };
    mockUseGetAllPrompts.mockReturnValue(value);

    render(<PromptHeader />);
    await userEvent.click(screen.getByRole("button", { name: /create new prompt/i }));
    expect(screen.getByTestId("prompt-create-modal")).toBeInTheDocument();
  });
});
