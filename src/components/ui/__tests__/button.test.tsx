import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import Button from "../button";
import { Home } from "lucide-react";

describe("Button", () => {
  test("shows button text", () => {
    render(<Button>Save</Button>);
    expect(screen.getByText("Save")).toBeInTheDocument();
  });

  test("calls onClick when clicked", () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click me</Button>);

    fireEvent.click(screen.getByText("Click me"));
    expect(handleClick).toHaveBeenCalled();
  });

  test("shows loading spinner when loading", () => {
    render(<Button loading>Submit</Button>);
    expect(screen.getByTestId("loader-icon")).toBeInTheDocument();
  });

  test("hides icon when loading", () => {
    render(
      <Button loading icon={<Home data-testid="home-icon" />}>
        Submit
      </Button>
    );

    expect(screen.queryByTestId("home-icon")).not.toBeInTheDocument();
    expect(screen.getByTestId("loader-icon")).toBeInTheDocument();
  });

  test("does not call onClick when loading", () => {
    const handleClick = jest.fn();
    render(
      <Button loading onClick={handleClick}>
        Submit
      </Button>
    );

    fireEvent.click(screen.getByText("Submit"));
    expect(handleClick).not.toHaveBeenCalled();
  });

  test("does not call onClick when disabled", () => {
    const handleClick = jest.fn();
    render(
      <Button disabled onClick={handleClick}>
        Submit
      </Button>
    );

    fireEvent.click(screen.getByText("Submit"));
    expect(handleClick).not.toHaveBeenCalled();
  });

  test("applies primary variant styles", () => {
    render(<Button variant="primary">Primary</Button>);
    const button = screen.getByText("Primary");
    expect(button).toHaveClass("bg-primary");
  });

  test("applies destructive variant styles", () => {
    render(<Button variant="destructive">Delete</Button>);
    const button = screen.getByText("Delete");
    expect(button).toHaveClass("bg-red-500");
  });

  test("applies small size styles", () => {
    render(<Button size="sm">Small</Button>);
    const button = screen.getByText("Small");
    expect(button).toHaveClass("h-8");
  });

  test("applies large size styles", () => {
    render(<Button size="lg">Large</Button>);
    const button = screen.getByText("Large");
    expect(button).toHaveClass("h-12");
  });
});
