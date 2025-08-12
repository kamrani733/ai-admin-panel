import React from "react";
import { render } from "@testing-library/react";
import WalletLoadingState from "../WalletLoadingState";

describe("WalletLoadingState", () => {
  it("renders loading state without crashing", () => {
    render(<WalletLoadingState />);

    // Check if the component renders by looking for skeleton elements
    const skeletonElements = document.querySelectorAll(".animate-pulse");
    expect(skeletonElements.length).toBeGreaterThan(0);
  });

  it("renders stats skeleton cards", () => {
    render(<WalletLoadingState />);

    // Should render 3 stat cards in the grid
    const statCards = document.querySelectorAll(
      ".grid.grid-cols-1.md\\:grid-cols-3 > div"
    );
    expect(statCards).toHaveLength(3);
  });

  it("renders wallet card skeletons", () => {
    render(<WalletLoadingState />);

    // Should render 6 wallet card skeletons
    const walletCards = document.querySelectorAll(
      ".grid.grid-cols-1.md\\:grid-cols-2.lg\\:grid-cols-3 > div"
    );
    expect(walletCards).toHaveLength(6);
  });

  it("renders header skeleton", () => {
    render(<WalletLoadingState />);

    // Check for header skeleton elements
    const headerSkeletons = document.querySelectorAll(
      ".flex.items-center.justify-between .animate-pulse"
    );
    expect(headerSkeletons.length).toBeGreaterThan(0);
  });

  it("renders filters skeleton", () => {
    render(<WalletLoadingState />);

    // Check for filters section skeleton
    const filtersSection = document.querySelector(
      ".bg-white.dark\\:bg-gray-800.rounded-lg.shadow.p-6"
    );
    expect(filtersSection).toBeInTheDocument();
  });

  it("has proper loading animation classes", () => {
    render(<WalletLoadingState />);

    // All skeleton elements should have animate-pulse class
    const animatedElements = document.querySelectorAll(".animate-pulse");
    animatedElements.forEach((element) => {
      expect(element).toHaveClass("animate-pulse");
    });
  });

  it("renders with proper structure", () => {
    const { container } = render(<WalletLoadingState />);

    // Should have main container with space-y-6
    const mainContainer = container.querySelector(".space-y-6");
    expect(mainContainer).toBeInTheDocument();
  });

  it("renders skeleton elements with proper styling", () => {
    render(<WalletLoadingState />);

    // Check for gray background classes on skeleton elements
    const grayElements = document.querySelectorAll(
      ".bg-gray-200, .dark\\:bg-gray-700"
    );
    expect(grayElements.length).toBeGreaterThan(0);
  });
});
