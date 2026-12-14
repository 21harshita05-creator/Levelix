import { describe, test, expect } from "vitest";
import helpReducer, { toggleSavedCategory } from "./helpSlice";

describe("Help Redux Slice", () => {
  test("initial state contains an empty savedCategories array", () => {
    const state = helpReducer(undefined, { type: "unknown" });

    expect(state.savedCategories).toEqual([]);
  });

  test("adds a category to savedCategories", () => {
    const state = helpReducer(
      undefined,
      toggleSavedCategory("Learning Paths")
    );

    expect(state.savedCategories).toContain("Learning Paths");
  });

  test("removes an already saved category", () => {
    const initialState = {
      savedCategories: ["Learning Paths"]
    };

    const state = helpReducer(
      initialState,
      toggleSavedCategory("Learning Paths")
    );

    expect(state.savedCategories).not.toContain("Learning Paths");
  });

  test("saves multiple categories", () => {
    let state = helpReducer(undefined, { type: "unknown" });

    state = helpReducer(state, toggleSavedCategory("Learning Paths"));
    state = helpReducer(state, toggleSavedCategory("Projects"));

    expect(state.savedCategories).toEqual([
      "Learning Paths",
      "Projects"
    ]);
  });
});