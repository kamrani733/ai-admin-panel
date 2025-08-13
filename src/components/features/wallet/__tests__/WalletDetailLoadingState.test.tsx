import React from "react";
import { render } from "@testing-library/react";
import WalletDetailLoadingState from "../WalletDetailLoadingState";

describe("WalletDetailLoadingState", () => {
  it("renders loading state without crashing", () => {
    render(<WalletDetailLoadingState />);

    // Check if the component renders by looking for skeleton elements
    const skeletonElements = document.querySelectorAll(".animate-pulse");
    expect(skeletonElements.length).toBeGreaterThan(0);
  });

  it("renders main container with proper styling", () => {
    const { container } = render(<WalletDetailLoadingState />);

    // Should have main container with proper classes
    const mainContainer = container.querySelector(
      ".container.mx-auto.px-4.py-8.max-w-4xl"
    );
    expect(mainContainer).toBeInTheDocument();
  });
});
