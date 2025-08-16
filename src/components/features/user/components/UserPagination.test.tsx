import { render, screen, fireEvent } from "@testing-library/react";
import UserPagination from "./UserPagination";

describe("userPagination Component", () => {
  const defaultProps = {
    currentPage: 2,
    totalPages: 5,
    totalItems: 50,
    itemsPerPage: 10,
    onPageChange: jest.fn(),
  };
  test("render pagintation with currect value", () => {
    render(<UserPagination {...defaultProps} />);
    expect(
      screen.getByText("Showing 11 to 20 of 50 results")
    ).toBeInTheDocument();
    expect(screen.getByTestId("user-pagination")).toBeInTheDocument();
  });
  test("render currect page number", () => {
    render(<UserPagination {...defaultProps} />);
    expect(screen.getByTestId("page-1-button")).toBeInTheDocument();
    expect(screen.getByTestId("page-2-button")).toBeInTheDocument();
    expect(screen.getByTestId("page-3-button")).toBeInTheDocument();
    expect(screen.getByText("5")).toBeInTheDocument();
  });
  test("triggers onPageChange on page click", () => {
    render(<UserPagination {...defaultProps} />);
    const page3Button = screen.getByTestId("page-3-button");
    fireEvent.click(page3Button);
    expect(defaultProps.onPageChange).toHaveBeenCalledWith(3);
  });

  test("disables previous button on first page", () => {
    render(<UserPagination {...defaultProps} currentPage={1} />);
    const prevButton = screen.getByTestId("prev-page-button");
    expect(prevButton).toHaveClass("pointer-events-none opacity-50");
  });

  test("disables next button on last page", () => {
    render(<UserPagination {...defaultProps} currentPage={5} />);
    const nextButton = screen.getByTestId("next-page-button");
    expect(nextButton).toHaveClass("pointer-events-none opacity-50");
  });
});
