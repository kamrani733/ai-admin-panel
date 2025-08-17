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


jest.mock("../prompt-create-modal", () => {
  const MockModal = ({ isOpen }: { isOpen: boolean }) =>
    isOpen ? <div data-testid="prompt-create-modal">Modal</div> : null;
  (MockModal as any).displayName = "MockPromptCreateModal";
    (Wrapper as any).displayName = "QueryClientTestWrapper";
  return MockModal;
});


const mockUseGetAllPrompts = useGetAllPrompts as jest.MockedFunction<
  typeof useGetAllPrompts
>;

describe("PromptHeader", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders title", () => {
    mockUseGetAllPrompts.mockReturnValue({
      totalPrompts: 0,
      isLoading: false,
    } as any);

    render(<PromptHeader />);
    expect(screen.getByText("Admin Prompts")).toBeInTheDocument();
  });

  it("shows loading state", () => {
    mockUseGetAllPrompts.mockReturnValue({
      totalPrompts: 0,
      isLoading: true,
    } as any);

    render(<PromptHeader />);
    expect(screen.getByText("Loading...")).toBeInTheDocument();
  });

  it("shows total prompts when loaded", () => {
    mockUseGetAllPrompts.mockReturnValue({
      totalPrompts: 7,
      isLoading: false,
    } as any);

    render(<PromptHeader />);
    expect(screen.getByText("7 Prompts")).toBeInTheDocument();
  });

  it("opens create modal on button click", async () => {
    mockUseGetAllPrompts.mockReturnValue({
      totalPrompts: 0,
      isLoading: false,
    } as any);

    render(<PromptHeader />);
    await userEvent.click(screen.getByText("Create New Prompt"));
    expect(screen.getByTestId("prompt-create-modal")).toBeInTheDocument();
  });
});
