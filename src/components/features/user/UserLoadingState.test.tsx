import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import UserLoadingState from "./UserLoadingState";

describe("UserLoadingState Component", () => {
  it("renders loading state", () => {
    render(<UserLoadingState />);

    expect(screen.getByTestId("user-loading-state")).toBeInTheDocument();
  });

  it("renders skeleton cards", () => {
    render(<UserLoadingState />);

    // Check that the loading state container is present
    const loadingState = screen.getByTestId("user-loading-state");
    expect(loadingState).toBeInTheDocument();

    // The component renders 6 skeleton cards by default
    // We can check for the presence of skeleton elements by looking for elements with animate-pulse class
    const skeletonElements = loadingState.querySelectorAll('.animate-pulse');
    expect(skeletonElements.length).toBeGreaterThan(0);
  });

  it("renders header skeleton", () => {
    render(<UserLoadingState />);

    const loadingState = screen.getByTestId("user-loading-state");
    
    // Check for header skeleton elements
    const headerSkeleton = loadingState.querySelector('.bg-white');
    expect(headerSkeleton).toBeInTheDocument();
  });

  it("renders grid layout", () => {
    render(<UserLoadingState />);

    const loadingState = screen.getByTestId("user-loading-state");
    
    // Check for grid layout classes
    const gridContainer = loadingState.querySelector('.grid');
    expect(gridContainer).toBeInTheDocument();
  });
});
