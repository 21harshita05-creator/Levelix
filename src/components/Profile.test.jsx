import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, it, expect, vi } from "vitest";
import Profile from "./Profile";
it("shows error for invalid email", async () => {
  render(
    <MemoryRouter>
      <Profile
        user={{ name: "Harshita", email: "harshita@gmail.com" }}
        onUpdateProfile={vi.fn()}
      />
    </MemoryRouter>
  );

  fireEvent.change(screen.getByLabelText(/email address/i), {
    target: { value: "invalid-email" },
  });

  fireEvent.submit(screen.getByRole("button", { name: /save changes/i }).closest("form"));

  expect(
    await screen.findByText("Please enter a valid email address.")
  ).toBeInTheDocument();
});