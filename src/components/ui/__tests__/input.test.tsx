import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Input from "../input";

describe("Input Component", () => {
  // Success Cases - حالات موفق
  describe("Rendering Tests", () => {
    it("renders input with placeholder correctly", () => {
      render(<Input placeholder="Enter text" />);
      expect(screen.getByPlaceholderText("Enter text")).toBeDefined();
    });

    it("renders input with label", () => {
      render(<Input label="Username" placeholder="Enter username" />);
      expect(screen.getByPlaceholderText("Enter username")).toBeDefined();
      expect(screen.getByText("Username")).toBeDefined();
    });

    it("renders search variant correctly", () => {
      render(<Input variant="search" placeholder="Search..." />);
      const input = screen.getByPlaceholderText("Search...");
      expect(input.classList.contains("ps-10")).toBe(true);
      expect(screen.getByRole("button")).toBeDefined();
    });

    it("applies correct radius classes", () => {
      const { rerender } = render(<Input radius="sm" placeholder="Small" />);
      expect(
        screen.getByPlaceholderText("Small").classList.contains("rounded-sm")
      ).toBe(true);

      rerender(<Input radius="md" placeholder="Medium" />);
      expect(
        screen.getByPlaceholderText("Medium").classList.contains("rounded-md")
      ).toBe(true);

      rerender(<Input radius="lg" placeholder="Large" />);
      expect(
        screen.getByPlaceholderText("Large").classList.contains("rounded-lg")
      ).toBe(true);

      rerender(<Input radius="xl" placeholder="Extra Large" />);
      expect(
        screen
          .getByPlaceholderText("Extra Large")
          .classList.contains("rounded-xl")
      ).toBe(true);

      rerender(<Input radius="full" placeholder="Full" />);
      expect(
        screen.getByPlaceholderText("Full").classList.contains("rounded-full")
      ).toBe(true);
    });
  });

  describe("User Interaction Tests", () => {
    it("handles typing correctly", async () => {
      const user = userEvent.setup();
      render(<Input placeholder="Type here" />);

      const input = screen.getByPlaceholderText("Type here");
      await user.type(input, "Hello World");

      expect((input as HTMLInputElement).value).toBe("Hello World");
    });

    it("handles onChange events", async () => {
      const user = userEvent.setup();
      const handleChange = jest.fn();

      render(<Input placeholder="Type here" onChange={handleChange} />);

      const input = screen.getByPlaceholderText("Type here");
      await user.type(input, "test");

      expect(handleChange).toHaveBeenCalledTimes(4);
    });

    it("handles search button click", async () => {
      const user = userEvent.setup();
      const handleSearchClick = jest.fn();

      render(
        <Input
          variant="search"
          placeholder="Search..."
          onSearchClick={handleSearchClick}
        />
      );

      const searchButton = screen.getByRole("button");
      await user.click(searchButton);

      expect(handleSearchClick).toHaveBeenCalledTimes(1);
    });

    it("handles focus and blur events", async () => {
      const user = userEvent.setup();
      const handleFocus = jest.fn();
      const handleBlur = jest.fn();

      render(
        <Input
          placeholder="Focus test"
          onFocus={handleFocus}
          onBlur={handleBlur}
        />
      );

      const input = screen.getByPlaceholderText("Focus test");

      await user.click(input); // Focus
      expect(handleFocus).toHaveBeenCalledTimes(1);

      await user.tab(); // Blur
      expect(handleBlur).toHaveBeenCalledTimes(1);
    });
  });

  describe("Input Type Tests", () => {
    it("renders different input types correctly", () => {
      const { rerender } = render(<Input type="text" placeholder="Text" />);
      expect(screen.getByPlaceholderText("Text")).toHaveProperty(
        "type",
        "text"
      );

      rerender(<Input type="email" placeholder="Email" />);
      expect(screen.getByPlaceholderText("Email")).toHaveProperty(
        "type",
        "email"
      );

      rerender(<Input type="password" placeholder="Password" />);
      expect(screen.getByPlaceholderText("Password")).toHaveProperty(
        "type",
        "password"
      );

      rerender(<Input type="number" placeholder="Number" />);
      expect(screen.getByPlaceholderText("Number")).toHaveProperty(
        "type",
        "number"
      );
    });
  });

  // Error Cases - حالات خطا
  describe("Error State Tests", () => {
    it("shows error message when error prop is provided", () => {
      render(<Input placeholder="Test input" error="This field is required" />);

      expect(screen.getByText("This field is required")).toBeDefined();
      expect(
        screen
          .getByText("This field is required")
          .classList.contains("text-red-600")
      ).toBe(true);
    });

    it("applies error styling correctly", () => {
      render(<Input placeholder="Error test" error="Error message" />);

      const errorMessage = screen.getByText("Error message");
      expect(errorMessage.classList.contains("text-red-600")).toBe(true);
      expect(errorMessage.classList.contains("text-sm")).toBe(true);
    });
  });

  describe("Disabled State Tests", () => {
    it("disables input when disabled prop is true", () => {
      render(<Input disabled placeholder="Disabled input" />);

      const input = screen.getByPlaceholderText("Disabled input");
      expect(input.classList.contains("disabled:opacity-50")).toBe(true);
    });

    it("prevents typing when disabled", async () => {
      const user = userEvent.setup();
      const handleChange = jest.fn();

      render(
        <Input disabled placeholder="Disabled input" onChange={handleChange} />
      );

      const input = screen.getByPlaceholderText("Disabled input");
      await user.type(input, "test");

      expect(handleChange).not.toHaveBeenCalled();
      expect((input as HTMLInputElement).value).toBe("");
    });
  });

  describe("Custom Props Tests", () => {
    it("forwards custom props correctly", () => {
      render(
        <Input
          data-testid="custom-input"
          aria-label="Custom input"
          maxLength={10}
          placeholder="Custom"
        />
      );

      const input = screen.getByTestId("custom-input");
      expect(input.getAttribute("aria-label")).toBe("Custom input");
      expect(input.getAttribute("maxLength")).toBe("10");
    });

    it("applies custom className", () => {
      render(<Input className="custom-class" placeholder="Custom" />);
      expect(
        screen.getByPlaceholderText("Custom").classList.contains("custom-class")
      ).toBe(true);
    });
  });

  describe("Ref Tests", () => {
    it("forwards ref correctly", () => {
      const ref = React.createRef<HTMLInputElement>();
      render(<Input ref={ref} placeholder="Ref test" />);

      expect(ref.current).toBeInstanceOf(HTMLInputElement);
      expect(ref.current?.placeholder).toBe("Ref test");
    });
  });

  describe("Search Variant Specific Tests", () => {
    it("applies search variant styles correctly", () => {
      render(<Input variant="search" placeholder="Search test" />);

      const input = screen.getByPlaceholderText("Search test");
      expect(input.classList.contains("ps-10")).toBe(true);
    });

    it("does not show search icon for default variant", () => {
      render(<Input variant="default" placeholder="Default test" />);

      expect(screen.queryByRole("button")).toBeNull();
    });

    it("search button has correct accessibility", () => {
      render(
        <Input
          variant="search"
          placeholder="Search..."
          onSearchClick={jest.fn()}
        />
      );

      const searchButton = screen.getByRole("button");
      expect(searchButton.getAttribute("type")).toBe("button");
    });
  });

  describe("Label Association Tests", () => {
    it("associates label with input correctly", () => {
      render(<Input label="Email Address" placeholder="Enter email" />);

      const input = screen.getByPlaceholderText("Enter email");
      const label = screen.getByText("Email Address");

      expect(input).toBeDefined();
      expect(label).toBeDefined();
      expect(label.getAttribute("for")).toBe(input.getAttribute("id"));
    });

    it("works with custom id", () => {
      render(
        <Input id="custom-id" label="Custom Label" placeholder="Custom" />
      );

      const input = screen.getByPlaceholderText("Custom");

      expect(input.getAttribute("id")).toBe("custom-id");
    });
  });
});
