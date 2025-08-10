import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import Input from "../input";

describe("Input", () => {
  test("shows placeholder text", () => {
    render(<Input placeholder="Enter your name" />);
    expect(screen.getByPlaceholderText("Enter your name")).toBeInTheDocument();
  });

  test("shows label when provided", () => {
    render(<Input label="Username" placeholder="Enter username" />);
    expect(screen.getByText("Username")).toBeInTheDocument();
  });

  test("calls onChange when typing", () => {
    const handleChange = jest.fn();
    render(<Input placeholder="Type here" onChange={handleChange} />);

    const input = screen.getByPlaceholderText("Type here");
    fireEvent.change(input, { target: { value: "hello" } });

    expect(handleChange).toHaveBeenCalled();
  });

  test("shows search icon for search variant", () => {
    render(<Input variant="search" placeholder="Search..." />);
    expect(screen.getByRole("button")).toBeInTheDocument();
  });

  test("calls onSearchClick when search icon clicked", () => {
    const handleSearchClick = jest.fn();
    render(
      <Input
        variant="search"
        placeholder="Search..."
        onSearchClick={handleSearchClick}
      />
    );

    fireEvent.click(screen.getByRole("button"));
    expect(handleSearchClick).toHaveBeenCalled();
  });

  test("shows error message when error provided", () => {
    render(<Input placeholder="Test" error="Required field" />);
    expect(screen.getByText("Required field")).toBeInTheDocument();
  });

  test("applies error styling", () => {
    render(<Input placeholder="Test" error="Error message" />);
    const errorText = screen.getByText("Error message");
    expect(errorText).toHaveClass("text-red-600");
  });

  test("does not accept input when disabled", () => {
    render(<Input disabled placeholder="Disabled input" />);
    const input = screen.getByPlaceholderText("Disabled input");
    expect(input).toBeDisabled();
  });

  test("supports different input types", () => {
    render(<Input type="email" placeholder="Email" />);
    const input = screen.getByPlaceholderText("Email");
    expect(input).toHaveAttribute("type", "email");
  });

  test("applies custom className", () => {
    render(<Input className="my-custom-class" placeholder="Custom" />);
    const input = screen.getByPlaceholderText("Custom");
    expect(input).toHaveClass("my-custom-class");
  });
});
