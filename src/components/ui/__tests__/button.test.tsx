import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Button from "../button";
import { Home } from "lucide-react";

describe("Button Component", () => {
  // Success Cases - حالات موفق
  describe("Rendering Tests", () => {
    it("renders button with text correctly", () => {
      render(<Button>Click me</Button>);
      expect(screen.getByRole("button", { name: /click me/i })).toBeDefined();
    });

    it("renders button with icon", () => {
      render(<Button icon={<Home data-testid="home-icon" />}>Home</Button>);
      expect(screen.getByTestId("home-icon")).toBeDefined();
      expect(screen.getByText("Home")).toBeDefined();
    });

    it("applies correct variant classes", () => {
      const { rerender } = render(<Button variant="primary">Primary</Button>);
      expect(screen.getByRole("button").classList.contains("bg-primary")).toBe(
        true
      );

      rerender(<Button variant="destructive">Delete</Button>);
      expect(screen.getByRole("button").classList.contains("bg-red-500")).toBe(
        true
      );

      rerender(<Button variant="outline">Outline</Button>);
      expect(screen.getByRole("button").classList.contains("border")).toBe(
        true
      );
    });

    it("applies correct size classes", () => {
      const { rerender } = render(<Button size="sm">Small</Button>);
      expect(screen.getByRole("button").classList.contains("h-8")).toBe(true);

      rerender(<Button size="md">Medium</Button>);
      expect(screen.getByRole("button").classList.contains("h-10")).toBe(true);

      rerender(<Button size="lg">Large</Button>);
      expect(screen.getByRole("button").classList.contains("h-12")).toBe(true);
    });
  });

  describe("Interaction Tests", () => {
    it("handles click events correctly", async () => {
      const user = userEvent.setup();
      const handleClick = jest.fn();

      render(<Button onClick={handleClick}>Click me</Button>);

      await user.click(screen.getByRole("button"));
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it("handles multiple clicks", async () => {
      const user = userEvent.setup();
      const handleClick = jest.fn();

      render(<Button onClick={handleClick}>Click me</Button>);

      await user.click(screen.getByRole("button"));
      await user.click(screen.getByRole("button"));
      await user.click(screen.getByRole("button"));

      expect(handleClick).toHaveBeenCalledTimes(3);
    });
  });

  describe("Loading State Tests", () => {
    it("shows loading state correctly", () => {
      render(<Button loading>Loading</Button>);

      const button = screen.getByRole("button");
      expect(button.classList.contains("disabled:opacity-50")).toBe(true);

      expect(screen.getByTestId("loader-icon")).toBeDefined();
    });

    it("hides icon when loading", () => {
      render(
        <Button loading icon={<Home data-testid="home-icon" />}>
          Loading
        </Button>
      );

      expect(screen.queryByTestId("home-icon")).toBeNull();
      expect(screen.getByTestId("loader-icon")).toBeDefined();
    });

    it("prevents clicks when loading", async () => {
      const user = userEvent.setup();
      const handleClick = jest.fn();

      render(
        <Button loading onClick={handleClick}>
          Loading
        </Button>
      );

      await user.click(screen.getByRole("button"));
      expect(handleClick).not.toHaveBeenCalled();
    });
  });

  // Error Cases - حالات خطا
  describe("Disabled State Tests", () => {
    it("disables button when disabled prop is true", () => {
      render(<Button disabled>Disabled</Button>);
      expect(
        screen.getByRole("button").classList.contains("disabled:opacity-50")
      ).toBe(true);
    });

    it("prevents clicks when disabled", async () => {
      const user = userEvent.setup();
      const handleClick = jest.fn();

      render(
        <Button disabled onClick={handleClick}>
          Disabled
        </Button>
      );

      await user.click(screen.getByRole("button"));
      expect(handleClick).not.toHaveBeenCalled();
    });

    it("applies disabled styles", () => {
      render(<Button disabled>Disabled</Button>);
      expect(
        screen.getByRole("button").classList.contains("disabled:opacity-50")
      ).toBe(true);
    });
  });

  describe("Custom Props Tests", () => {
    it("forwards custom props correctly", () => {
      render(
        <Button
          data-testid="custom-button"
          aria-label="Custom button"
          type="submit"
        >
          Custom
        </Button>
      );

      const button = screen.getByTestId("custom-button");
      expect(button.getAttribute("aria-label")).toBe("Custom button");
      expect(button.getAttribute("type")).toBe("submit");
    });

    it("applies custom className", () => {
      render(<Button className="custom-class">Custom</Button>);
      expect(
        screen.getByRole("button").classList.contains("custom-class")
      ).toBe(true);
    });
  });

  describe("Ref Tests", () => {
    it("forwards ref correctly", () => {
      const ref = React.createRef<HTMLButtonElement>();
      render(<Button ref={ref}>Ref Test</Button>);

      expect(ref.current).toBeInstanceOf(HTMLButtonElement);
      expect(ref.current?.textContent).toBe("Ref Test");
    });
  });
});
