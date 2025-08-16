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
});
