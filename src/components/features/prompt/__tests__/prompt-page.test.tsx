import React from "react";
import { render, screen } from "@testing-library/react";
import PromptPage from "../prompt-page";

type FCWithDisplayName<P = object> = React.FC<P> & { displayName?: string };

jest.mock("../prompt-header", () => {
  const MockHeader: FCWithDisplayName = () => <h1>Admin Prompts</h1>;
  MockHeader.displayName = "MockPromptHeader";
  return MockHeader;
});

jest.mock("../prompt-table", () => {
  const MockTable: FCWithDisplayName = () => (
    <table role="table">
      <tbody>
        <tr>
          <td>row</td>
        </tr>
      </tbody>
    </table>
  );
  MockTable.displayName = "MockPromptTable";
  return MockTable;
});

describe("PromptPage", () => {
  it("renders header and table", () => {
    render(<PromptPage />);
    expect(screen.getByText("Admin Prompts")).toBeInTheDocument();
    expect(screen.getByRole("table")).toBeInTheDocument();
  });
});
