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

  it("renders header skeleton section", () => {
    render(<WalletDetailLoadingState />);

    // Check for header section with back button and title skeletons
    const headerSection = document.querySelector(
      ".flex.items-center.justify-between.mb-8"
    );
    expect(headerSection).toBeInTheDocument();
  });

  it("renders wallet detail card skeleton", () => {
    render(<WalletDetailLoadingState />);

    // Check for main card skeleton
    const cardSkeleton = document.querySelector(
      ".bg-white.dark\\:bg-gray-800.rounded-xl.shadow-lg"
    );
    expect(cardSkeleton).toBeInTheDocument();
  });

  it("renders wallet info header skeleton", () => {
    render(<WalletDetailLoadingState />);

    // Check for wallet icon and title skeleton
    const walletHeader = document.querySelector(
      ".flex.items-center.gap-4.pb-6.border-b"
    );
    expect(walletHeader).toBeInTheDocument();
  });

  it("renders wallet ID skeleton section", () => {
    render(<WalletDetailLoadingState />);

    // Check for wallet ID section skeletons
    const walletIdSections = document.querySelectorAll(".space-y-3");
    expect(walletIdSections.length).toBeGreaterThan(0);
  });

  it("renders address and mnemonic skeleton sections", () => {
    render(<WalletDetailLoadingState />);

    // Check for address and mnemonic sections with toggle buttons
    const toggleButtons = document.querySelectorAll(
      ".flex.items-center.justify-between"
    );
    expect(toggleButtons.length).toBeGreaterThan(1);
  });

  it("renders footer info skeleton", () => {
    render(<WalletDetailLoadingState />);

    // Check for footer grid with creation and update info
    const footerGrid = document.querySelector(
      ".grid.grid-cols-1.md\\:grid-cols-2.gap-6"
    );
    expect(footerGrid).toBeInTheDocument();
  });
});
