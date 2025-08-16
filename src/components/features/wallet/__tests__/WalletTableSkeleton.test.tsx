import React from "react";
import { render } from "@testing-library/react";
import WalletTableSkeleton from "../WalletTableSkeleton";

describe("WalletTableSkeleton", () => {
  it("renders without crashing", () => {
    render(<WalletTableSkeleton />);

    // Check if the component renders by looking for skeleton elements
    const skeletonElements = document.querySelectorAll(".animate-pulse");
    expect(skeletonElements.length).toBeGreaterThan(0);
  });

  it("renders table header skeleton with 6 columns", () => {
    const { container } = render(<WalletTableSkeleton />);

    // Check for header row with 6 columns
    const headerRow = container.querySelector(
      ".grid.grid-cols-6.gap-4.pb-4.border-b"
    );
    expect(headerRow).toBeInTheDocument();

    // Check that header has 6 skeleton elements
    const headerSkeletons = headerRow?.querySelectorAll(".animate-pulse");
    expect(headerSkeletons).toHaveLength(6);
  });

  it("renders 5 table row skeletons", () => {
    const { container } = render(<WalletTableSkeleton />);

    // Check for 5 data rows
    const dataRows = container.querySelectorAll(
      ".grid.grid-cols-6.gap-4.py-4.border-b"
    );
    expect(dataRows).toHaveLength(5);
  });
});
