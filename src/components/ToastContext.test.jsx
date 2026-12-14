import React from "react";
import { render, screen, fireEvent, act } from "@testing-library/react";
import "@testing-library/jest-dom";
import { ToastProvider, useToast } from "./ToastContext";

function TestComponent() {
  const { showToast, hideToast } = useToast();

  return (
    <div>
      <button onClick={() => showToast("Success message", "success")}>
        Show Success
      </button>

      <button onClick={() => showToast("Error message", "error")}>
        Show Error
      </button>

      <button onClick={() => showToast("Warning message", "warning")}>
        Show Warning
      </button>

      <button onClick={() => showToast("Information message", "info")}>
        Show Info
      </button>

      <button onClick={hideToast}>Hide Toast</button>
    </div>
  );
}

describe("ToastContext", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  const renderComponent = () =>
    render(
      <ToastProvider>
        <TestComponent />
      </ToastProvider>
    );

  test("displays success toast", () => {
    renderComponent();

    fireEvent.click(screen.getByText("Show Success"));

    expect(screen.getByRole("status")).toHaveTextContent(
      "Success message"
    );
  });

  test("displays error toast", () => {
    renderComponent();

    fireEvent.click(screen.getByText("Show Error"));

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Error message"
    );
  });

  test("displays warning toast", () => {
    renderComponent();

    fireEvent.click(screen.getByText("Show Warning"));

    expect(screen.getByRole("status")).toHaveTextContent(
      "Warning message"
    );
  });

  test("displays info toast", () => {
    renderComponent();

    fireEvent.click(screen.getByText("Show Info"));

    expect(screen.getByRole("status")).toHaveTextContent(
      "Information message"
    );
  });

  test("hides toast when hideToast is called", () => {
    renderComponent();

    fireEvent.click(screen.getByText("Show Success"));

    expect(screen.getByRole("status")).toBeInTheDocument();

    fireEvent.click(screen.getByText("Hide Toast"));

    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });

  test("automatically hides toast after duration", () => {
    renderComponent();

    fireEvent.click(screen.getByText("Show Success"));

    expect(screen.getByRole("status")).toBeInTheDocument();

    act(() => {
      jest.advanceTimersByTime(3000);
    });

    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });
});