import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import UserErrorState from "./UserErrorState";

describe("UserErrorState Component", () => {
  const mockOnRetry = jest.fn();

  beforeEach(() => {
    mockOnRetry.mockClear();
  });

  it("renders error state with error message", () => {
    const error = new Error("Failed to fetch users");
    render(<UserErrorState error={error} onRetry={mockOnRetry} />);

    expect(screen.getByText("Failed to Load Users")).toBeInTheDocument();
    expect(screen.getByText("Failed to fetch users")).toBeInTheDocument();
    expect(screen.getByText("Try Again")).toBeInTheDocument();
    expect(screen.getByTestId("user-error-state")).toBeInTheDocument();
  });

  it("renders generic error message for unknown error", () => {
    const error = "Unknown error";
    render(<UserErrorState error={error} onRetry={mockOnRetry} />);

    expect(screen.getByText("Failed to Load Users")).toBeInTheDocument();
    expect(screen.getByText("An unknown error occurred while fetching users. Please try again.")).toBeInTheDocument();
  });

  it("calls onRetry when try again button is clicked", () => {
    const error = new Error("Test error");
    render(<UserErrorState error={error} onRetry={mockOnRetry} />);

    const tryAgainButton = screen.getByText("Try Again");
    fireEvent.click(tryAgainButton);

    expect(mockOnRetry).toHaveBeenCalledTimes(1);
  });
});
