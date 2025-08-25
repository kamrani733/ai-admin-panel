import React from "react";
import { render, screen } from "@testing-library/react";
import PromptCreateModal from "../prompt-create-modal";
import type { Prompt } from "@/core/types/prompt.type";

jest.mock("@/components/ui/dialog", () => ({
  Dialog: ({
    children,
    open,
    onOpenChange,
  }: {
    children: React.ReactNode;
    open: boolean;
    onOpenChange: () => void;
  }) => (open ? <div role="dialog" onClick={onOpenChange}>{children}</div> : null),

  DialogContent: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  DialogHeader: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  DialogTitle: ({ children }: { children: React.ReactNode }) => <h2>{children}</h2>,
}));
jest.mock("lucide-react", () => {
  const Icon = (props: React.SVGProps<SVGSVGElement>) => <svg {...props} />;
  return {
    __esModule: true,
    Loader2: Icon,
    Plus: Icon,
    Trash2: Icon,
    Save: Icon,
  };
});

jest.mock("@/components/ui/button", () => ({
  __esModule: true,
  default: ({
    children,
    ...rest
  }: React.ButtonHTMLAttributes<HTMLButtonElement> & { children?: React.ReactNode }) => (
    <button {...rest}>{children}</button>
  ),
}));

jest.mock("@/components/ui/input", () => ({
  __esModule: true,
  default: (props: React.InputHTMLAttributes<HTMLInputElement>) => <input {...props} />,
}));

jest.mock("@/components/ui/textarea", () => ({
  Textarea: (props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) => <textarea {...props} />,
}));

jest.mock("@/components/ui/select", () => ({
  Select: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  SelectTrigger: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  SelectContent: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  SelectItem: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  SelectValue: ({ placeholder }: { placeholder?: string }) => <span>{placeholder}</span>,
}));

jest.mock("@/components/ui/form", () => ({
  Form: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  FormControl: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  FormField: ({
    children,
  }: {
    children: React.ReactNode | ((args: { field: { value?: unknown; onChange: (v: unknown) => void } }) => React.ReactNode);
  }) => {
    if (typeof children === "function") {
      return <div>{children({ field: { value: "", onChange: () => {} } })}</div>;
    }
    return <div>{children}</div>;
  },
  FormItem: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  FormLabel: ({ children }: { children: React.ReactNode }) => <label>{children}</label>,
  FormMessage: () => <div />,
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
  const baseProps = { isOpen: true, onClose: jest.fn() };

  it("renders Create mode title", () => {
    render(<PromptCreateModal {...baseProps} isEditing={false} />);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByText("Create New Prompt")).toBeInTheDocument();
  });
  it("renders Edit mode title", () => {
    const initialData: Prompt = {
      id: "p-1",
      title: "Test",
      description: "Desc",
      prompt: "Hello",
      parameters: [],
      visible: true,
      createdAt: "2025-01-01T00:00:00Z",
      updatedAt: "2025-01-02T00:00:00Z",
    };
    render(<PromptCreateModal {...baseProps} isEditing initialData={initialData} />);
    expect(screen.getByText("Edit Prompt")).toBeInTheDocument();
  });
});