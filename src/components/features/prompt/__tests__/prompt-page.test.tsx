import React from "react";
import { render, screen } from "@testing-library/react";
import PromptPage from "../prompt-page";


//It only relates to testing the rendering of two components. The child components are tested in their own respective files



jest.mock("../prompt-header", () => {
  const MockHeader = () => <h1>Admin Prompts</h1>;
  (MockHeader as any).displayName = "MockPromptHeader";
  return MockHeader;
});

jest.mock("../prompt-table", () => {
  const MockTable = () => (
    <table role="table">
      <tbody>
        <tr><td>row</td></tr>
      </tbody>
    </table>
  );
  (MockTable as any).displayName = "MockPromptTable";
  return MockTable;
});

describe("PromptPage", () => {
  it("renders header and table", () => {
    render(<PromptPage />);
    expect(screen.getByText("Admin Prompts")).toBeInTheDocument();
    expect(screen.getByRole("table")).toBeInTheDocument();
  });
});
