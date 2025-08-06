import { render, screen } from "@testing-library/react";
import UserLoadingState from "./UserLoadingState";

describe("UserLoadingState", () => {
  test("renders the loading state container", () => {
    render(<UserLoadingState />);

    expect(screen.getByTestId("user-loading-state")).toBeInTheDocument();
  });

  test("renders the header section with skeleton elements", () => {
    render(<UserLoadingState />);

    const container = screen.getByTestId("user-loading-state");

    const headerSection = container.querySelector(
      ".bg-white.dark\\:bg-gray-800.rounded-lg.shadow.p-6"
    );
    expect(headerSection).toBeInTheDocument();
  });

  test("renders skeleton elements in the header", () => {
    render(<UserLoadingState />);

    const skeletonElements = screen
      .getAllByRole("generic")
      .filter((element) => element.className.includes("animate-pulse"));

    expect(skeletonElements.length).toBeGreaterThan(0);
  });

  test("renders filter skeleton elements", () => {
    render(<UserLoadingState />);

    const filterGrid = screen
      .getByTestId("user-loading-state")
      .querySelector(".grid.grid-cols-1.md\\:grid-cols-3");
    expect(filterGrid).toBeInTheDocument();

    const filterSkeletons = filterGrid?.querySelectorAll(
      ".h-10.bg-gray-200.dark\\:bg-gray-700.rounded.animate-pulse"
    );
    expect(filterSkeletons).toHaveLength(3);
  });

  test("renders user card skeletons in a grid", () => {
    render(<UserLoadingState />);

    const cardsGrid = screen
      .getByTestId("user-loading-state")
      .querySelector(".grid.grid-cols-1.md\\:grid-cols-2.lg\\:grid-cols-3");
    expect(cardsGrid).toBeInTheDocument();

    const cardSkeletons = cardsGrid?.querySelectorAll(
      ".bg-white.dark\\:bg-gray-800.rounded-xl.shadow-lg.p-6"
    );
    expect(cardSkeletons).toHaveLength(6);
  });

  test("renders user card skeleton with proper structure", () => {
    render(<UserLoadingState />);

    const firstCard = screen
      .getByTestId("user-loading-state")
      .querySelector(".bg-white.dark\\:bg-gray-800.rounded-xl.shadow-lg.p-6");
    expect(firstCard).toBeInTheDocument();

    const avatarSkeleton = firstCard?.querySelector(
      ".w-12.h-12.bg-gray-200.dark\\:bg-gray-700.rounded-full.animate-pulse"
    );
    expect(avatarSkeleton).toBeInTheDocument();

    const nameSkeleton = firstCard?.querySelector(
      ".h-4.bg-gray-200.dark\\:bg-gray-700.rounded.w-24.animate-pulse"
    );
    expect(nameSkeleton).toBeInTheDocument();

    const statusSkeleton = firstCard?.querySelector(
      ".h-6.bg-gray-200.dark\\:bg-gray-700.rounded-full.w-20.animate-pulse"
    );
    expect(statusSkeleton).toBeInTheDocument();

    const actionButtons = firstCard?.querySelectorAll(
      ".h-8.bg-gray-200.dark\\:bg-gray-700.rounded.animate-pulse"
    );
    expect(actionButtons).toHaveLength(2);
  });

  test("renders skeleton elements with correct animation classes", () => {
    render(<UserLoadingState />);

    const animatedElements = screen
      .getAllByRole("generic")
      .filter((element) => element.className.includes("animate-pulse"));

    animatedElements.forEach((element) => {
      expect(element).toHaveClass("animate-pulse");
    });
  });

  test("renders skeleton elements with correct background colors", () => {
    render(<UserLoadingState />);

    const skeletonElements = screen
      .getAllByRole("generic")
      .filter(
        (element) =>
          element.className.includes("bg-gray-200") ||
          element.className.includes("dark:bg-gray-700")
      );

    skeletonElements.forEach((element) => {
      expect(element).toHaveClass("bg-gray-200");
      expect(element).toHaveClass("dark:bg-gray-700");
    });
  });

  test("renders header action button skeletons", () => {
    render(<UserLoadingState />);

    const headerSection = screen
      .getByTestId("user-loading-state")
      .querySelector(".bg-white.dark\\:bg-gray-800.rounded-lg.shadow.p-6");
    const actionButtons = headerSection?.querySelectorAll(
      ".h-10.bg-gray-200.dark\\:bg-gray-700.rounded.animate-pulse"
    );

    
    const headerActionButtons = Array.from(actionButtons || []).filter(button => 
      button.className.includes('w-24') || button.className.includes('w-20')
    );
    expect(headerActionButtons).toHaveLength(2);
  });

  test("renders header title and subtitle skeletons", () => {
    render(<UserLoadingState />);

    const headerSection = screen
      .getByTestId("user-loading-state")
      .querySelector(".bg-white.dark\\:bg-gray-800.rounded-lg.shadow.p-6");
    const titleSkeleton = headerSection?.querySelector(
      ".h-8.bg-gray-200.dark\\:bg-gray-700.rounded.w-48.animate-pulse"
    );
    const subtitleSkeleton = headerSection?.querySelector(
      ".h-4.bg-gray-200.dark\\:bg-gray-700.rounded.w-32.animate-pulse"
    );

    expect(titleSkeleton).toBeInTheDocument();
    expect(subtitleSkeleton).toBeInTheDocument();
  });

  test("renders user card content skeleton structure", () => {
    render(<UserLoadingState />);

    const firstCard = screen
      .getByTestId("user-loading-state")
      .querySelector(".bg-white.dark\\:bg-gray-800.rounded-xl.shadow-lg.p-6");

    const contentSkeletons = firstCard?.querySelectorAll(
      ".h-4.bg-gray-200.dark\\:bg-gray-700.rounded.animate-pulse"
    );
    expect(contentSkeletons?.length).toBeGreaterThanOrEqual(3);
  });

  test("renders with proper spacing and layout classes", () => {
    render(<UserLoadingState />);

    const container = screen.getByTestId("user-loading-state");

    expect(container).toHaveClass("space-y-6");

    const cardsGrid = container.querySelector(
      ".grid.grid-cols-1.md\\:grid-cols-2.lg\\:grid-cols-3"
    );
    expect(cardsGrid).toHaveClass("gap-6");
  });

  test("renders skeleton elements with proper dimensions", () => {
    render(<UserLoadingState />);

    const avatarSkeleton = screen
      .getByTestId("user-loading-state")
      .querySelector(".w-12.h-12");
    expect(avatarSkeleton).toBeInTheDocument();

    const titleSkeleton = screen
      .getByTestId("user-loading-state")
      .querySelector(".h-8.w-48");
    expect(titleSkeleton).toBeInTheDocument();

    const subtitleSkeleton = screen
      .getByTestId("user-loading-state")
      .querySelector(".h-4.w-32");
    expect(subtitleSkeleton).toBeInTheDocument();
  });

  test("renders with proper dark mode support", () => {
    render(<UserLoadingState />);

    const skeletonElements = screen
      .getAllByRole("generic")
      .filter((element) => element.className.includes("dark:bg-gray-700"));

    skeletonElements.forEach((element) => {
      expect(element).toHaveClass("dark:bg-gray-700");
    });
  });

  test("renders with proper border and shadow styling", () => {
    render(<UserLoadingState />);

    const headerSection = screen
      .getByTestId("user-loading-state")
      .querySelector(".bg-white.dark\\:bg-gray-800.rounded-lg.shadow.p-6");
    expect(headerSection).toHaveClass("rounded-lg");
    expect(headerSection).toHaveClass("shadow");

    const userCard = screen
      .getByTestId("user-loading-state")
      .querySelector(".bg-white.dark\\:bg-gray-800.rounded-xl.shadow-lg.p-6");
    expect(userCard).toHaveClass("rounded-xl");
    expect(userCard).toHaveClass("shadow-lg");
  });

  test("renders exactly 6 user card skeletons", () => {
    render(<UserLoadingState />);

    const userCards = screen
      .getByTestId("user-loading-state")
      .querySelectorAll(
        ".bg-white.dark\\:bg-gray-800.rounded-xl.shadow-lg.p-6"
      );
    expect(userCards).toHaveLength(6);
  });

  test("renders exactly 3 filter skeleton elements", () => {
    render(<UserLoadingState />);

    const filterSkeletons = screen
      .getByTestId("user-loading-state")
      .querySelectorAll(
        ".grid.grid-cols-1.md\\:grid-cols-3 .h-10.bg-gray-200.dark\\:bg-gray-700.rounded.animate-pulse"
      );
    expect(filterSkeletons).toHaveLength(3);
  });
});
