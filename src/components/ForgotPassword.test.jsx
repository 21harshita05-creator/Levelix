
import React from "react";
import { describe, it, expect, vi } from "vitest";
import {
  render,
  screen,
  fireEvent,
  waitFor,
} from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router-dom";
import ForgotPassword from "./ForgotPassword";

describe("ForgotPassword Component", () => {
  const mockOnBack = vi.fn();
  const mockOnResetPassword = vi.fn();

  const renderComponent = () =>
    render(
      <MemoryRouter>
        <ForgotPassword
          onBack={mockOnBack}
          onResetPassword={mockOnResetPassword}
        />
      </MemoryRouter>
    );

  it("renders forgot password form", () => {
    renderComponent();

    expect(
      screen.getByRole("heading", { name: /forgot password/i })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: /send reset instructions/i })
    ).toBeInTheDocument();
  });

  it("shows error when email is empty", () => {
    renderComponent();

    const form = screen
      .getByRole("button", { name: /send reset instructions/i })
      .closest("form");

    fireEvent.submit(form);

    expect(
  screen.getByText("Please enter your email address.")
).toBeInTheDocument();
  });

  it("shows error for invalid email", () => {
    renderComponent();

    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: "invalid-email" },
    });

    const form = screen
      .getByRole("button", { name: /send reset instructions/i })
      .closest("form");

    fireEvent.submit(form);

    expect(
      screen.getByText("Please enter a valid email address.")
    ).toBeInTheDocument();
  });

  it("calls reset password function with valid email", async () => {
    mockOnResetPassword.mockResolvedValueOnce(true);

    renderComponent();

    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: "test@example.com" },
    });

    const form = screen
      .getByRole("button", { name: /send reset instructions/i })
      .closest("form");

    fireEvent.submit(form);

    await waitFor(() => {
      expect(mockOnResetPassword).toHaveBeenCalledWith(
        "test@example.com"
      );
    });
  });

  it("shows success message after successful submission", async () => {
    mockOnResetPassword.mockResolvedValueOnce(true);

    renderComponent();

    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: "test@example.com" },
    });

    const form = screen
      .getByRole("button", { name: /send reset instructions/i })
      .closest("form");

    fireEvent.submit(form);

    await waitFor(() => {
  expect(
    screen.getByText(
      "Password reset instructions have been sent to your email."
    )
  ).toBeInTheDocument();
});
  });

  it("shows error when reset request fails", async () => {
    mockOnResetPassword.mockRejectedValueOnce(
      new Error("Something went wrong")
    );

    renderComponent();

    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: "test@example.com" },
    });

    const form = screen
      .getByRole("button", { name: /send reset instructions/i })
      .closest("form");

    fireEvent.submit(form);

    await waitFor(() => {
      expect(
        screen.getByText(/something went wrong/i)
      ).toBeInTheDocument();
    });
  });

  it("calls onBack when back button is clicked", () => {
    renderComponent();

    fireEvent.click(
      screen.getByRole("button", { name: /back/i })
    );

    expect(mockOnBack).toHaveBeenCalled();
  });
});
