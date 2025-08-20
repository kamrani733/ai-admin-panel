import React from "react";
import { render, screen } from "@testing-library/react";
import PromptCreateModal from "../prompt-create-modal";

jest.mock("@/components/ui/dialog", () => ({
  Dialog: ({ children, open }: any) => (
    <div data-testid="dialog" data-open={open}>
      {children}
    </div>
  ),
  DialogContent: ({ children }: any) => (
    <div data-testid="dialog-content">{children}</div>
  ),
  DialogHeader: ({ children }: any) => (
    <div data-testid="dialog-header">{children}</div>
  ),
  DialogTitle: ({ children }: any) => (
    <h2 data-testid="dialog-title">{children}</h2>
  ),
}));

jest.mock("lucide-react", () => {
  return new Proxy({}, {
    get: (_t, prop: string) => (p: any) => <i data-testid={`icon-${prop}`} {...p} />
  });
});

jest.mock("@/components/ui/button", () => (props: any) => <button {...props} />);
jest.mock("@/components/ui/input", () => (props: any) => <input {...props} />);
jest.mock("@/components/ui/textarea", () => ({
  Textarea: (props: any) => <textarea {...props} />,
}));
jest.mock("@/components/ui/select", () => ({
  Select: ({ children, value, onValueChange, disabled }: any) => (
    <select
      data-testid="select"
      value={value}
      onChange={(e) => onValueChange?.(e.target.value)}
      disabled={!!disabled}
    >
      {children}
    </select>
  ),
  SelectTrigger: ({ children }: any) => <div>{children}</div>,
  SelectContent: ({ children }: any) => <>{children}</>,
  SelectItem: ({ children, value }: any) => <option value={value}>{children}</option>,
  SelectValue: ({ placeholder }: any) => <span>{placeholder ?? ""}</span>,
}));

jest.mock("@/core/hook/prompt/useCreatePrompt", () => ({
  useCreatePrompt: () => ({ mutate: jest.fn(), isPending: false }),
}));
jest.mock("@/core/hook/prompt/useEditPrompt", () => ({
  useEditPrompt: () => ({ mutate: jest.fn(), isPending: false }),
}));
jest.mock("next/navigation", () => ({
  useRouter: () => ({ push: jest.fn() }),
}));

describe("PromptCreateModal", () => {
  it("renders in create mode with initialData values filled", () => {
    const initialData = {
      id: "p-1",
      title: "Test Title",
      description: "Test Description",
      prompt: "Test Prompt Content",
      parameters: [{ name: "param1", type: 1, description: "d1", required: true }],
      visible: true,
      createdAt: "",
      updatedAt: "",
    };

    render(
      <PromptCreateModal
        isOpen={true}
        onClose={jest.fn()}
        isEditing={false}
        initialData={initialData as any}
      />
    );

    expect(screen.getByTestId("dialog")).toHaveAttribute("data-open", "true");
    expect(screen.getByTestId("dialog-title")).toHaveTextContent("Create New Prompt");
    expect(screen.getByDisplayValue("Test Title")).toBeInTheDocument();
    expect(screen.getByDisplayValue("Test Description")).toBeInTheDocument();
    expect(screen.getByDisplayValue("Test Prompt Content")).toBeInTheDocument();
    expect(screen.getByText(/Parameter\s+1/)).toBeInTheDocument();
  });
});
