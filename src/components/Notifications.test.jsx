import { describe, test, expect, beforeEach, afterEach, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Notifications from "./Notifications";

describe("Notifications Component", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  test("displays loading message initially", () => {
    fetch.mockReturnValue(new Promise(() => {}));

    render(
      <MemoryRouter>
        <Notifications />
      </MemoryRouter>
    );

    expect(screen.getByText("Loading notifications...")).toBeInTheDocument();
  });

  test("displays notifications after successful API response", async () => {
    fetch.mockResolvedValue({
      ok: true,
      json: async () => [
        {
          id: 1,
          title: "New Learning Path",
          body: "Explore a new course."
        }
      ]
    });

    render(
      <MemoryRouter>
        <Notifications />
      </MemoryRouter>
    );

    expect(
      await screen.findByText(
        "Explore a new learning path and improve your skills."
      )
    ).toBeInTheDocument();
  });

  test("displays error when API request fails", async () => {
    fetch.mockRejectedValue(new Error("Network error"));

    render(
      <MemoryRouter>
        <Notifications />
      </MemoryRouter>
    );

    expect(await screen.findByText("Network error")).toBeInTheDocument();
  });

  test("displays empty message when no notifications are available", async () => {
    fetch.mockResolvedValue({
      ok: true,
      json: async () => []
    });

    render(
      <MemoryRouter>
        <Notifications />
      </MemoryRouter>
    );

    expect(
      await screen.findByText("No notifications available right now.")
    ).toBeInTheDocument();
  });

  test("displays toast when View Update is clicked", async () => {
    fetch.mockResolvedValue({
      ok: true,
      json: async () => [
        {
          id: 1,
          title: "New Update",
          body: "Check this update."
        }
      ]
    });

    render(
      <MemoryRouter>
        <Notifications />
      </MemoryRouter>
    );

    fireEvent.click(await screen.findByText("View Update"));

    expect(
      screen.getByText("You opened this update! ✨")
    ).toBeInTheDocument();
  });
});