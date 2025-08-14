import { renderHook, act } from "@testing-library/react";
import { useUsersPageState } from "@/core/hook/user/useUsersPageState";
import { initialUsersPageState } from "@/core/reducers/usersPageReducer";

describe("useUsersPageState", () => {
  it("returns initial state", () => {
    const { result } = renderHook(() => useUsersPageState());

    expect(result.current.state).toEqual(initialUsersPageState);
  });

  it("sets view mode", () => {
    const { result } = renderHook(() => useUsersPageState());

    act(() => {
      result.current.actions.setViewMode("table");
    });

    expect(result.current.state.viewMode).toBe("table");
  });

  it("sets filters and resets page to 1", () => {
    const { result } = renderHook(() => useUsersPageState());

    act(() => {
      result.current.actions.setCurrentPage(3);
    });
    expect(result.current.state.currentPage).toBe(3);

    const newFilters = {
      search: "john",
      accountVerified: "verified",
      isBlocked: "active",
    } as const;

    act(() => {
      result.current.actions.setFilters(newFilters);
    });

    expect(result.current.state.filters).toEqual(newFilters);
    expect(result.current.state.currentPage).toBe(1);
  });

  it("updates a single filter and resets page to 1", () => {
    const { result } = renderHook(() => useUsersPageState());

    act(() => {
      result.current.actions.setCurrentPage(2);
    });
    expect(result.current.state.currentPage).toBe(2);

    act(() => {
      result.current.actions.updateFilter("search", "doe");
    });

    expect(result.current.state.filters.search).toBe("doe");
    expect(result.current.state.currentPage).toBe(1);
  });

  it("sets current page", () => {
    const { result } = renderHook(() => useUsersPageState());

    act(() => {
      result.current.actions.setCurrentPage(5);
    });

    expect(result.current.state.currentPage).toBe(5);
  });

  it("resets filters to initial and page to 1", () => {
    const { result } = renderHook(() => useUsersPageState());

    act(() => {
      result.current.actions.setFilters({
        search: "abc",
        accountVerified: "unverified",
        isBlocked: "blocked",
      });
      result.current.actions.setCurrentPage(4);
    });

    expect(result.current.state.currentPage).toBe(4);

    act(() => {
      result.current.actions.resetFilters();
    });

    expect(result.current.state.filters).toEqual(initialUsersPageState.filters);
    expect(result.current.state.currentPage).toBe(1);
  });

  it("resets page only", () => {
    const { result } = renderHook(() => useUsersPageState());

    act(() => {
      result.current.actions.setCurrentPage(6);
    });
    expect(result.current.state.currentPage).toBe(6);

    act(() => {
      result.current.actions.resetPage();
    });

    expect(result.current.state.currentPage).toBe(1);
  });
});


