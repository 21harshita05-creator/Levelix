import React from "react";
import { render, screen, fireEvent, act } from "@testing-library/react";
import "@testing-library/jest-dom";
import Toast from "./Toast";

describe("Toast Component", () => {
  afterEach(() => {
    jest.useRealTimers();
  });

  test("renders success message", () => {
    render(<Toast message="Saved successfully" type="success" />);

    expect(screen.getByRole("status")).toHaveTextContent(
      "Saved successfully"
    );
  });

  test("renders error message", () => {
    render(<Toast message="Something went wrong" type="error" />);

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Something went wrong"
    );
  });

  test("renders warning message", () => {
    render(<Toast message="Please be careful" type="warning" />);

    expect(screen.getByRole("status")).toHaveTextContent(
      "Please be careful"
    );
  });

  test("renders info message", () => {
    render(<Toast message="New update available" type="info" />);

    expect(screen.getByRole("status")).toHaveTextContent(
      "New update available"
    );
  });

  test("calls onClose when close button is clicked", () => {
    const onClose = jest.fn();

    render(
      <Toast
        message="Test message"
        type="success"
        onClose={onClose}
      />
    );

    fireEvent.click(
      screen.getByRole("button", { name: "Close notification" })
    );

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  test("automatically closes after specified duration", () => {
    jest.useFakeTimers();

    const onClose = jest.fn();

    render(
      <Toast
        message="Test message"
        duration={2000}
        onClose={onClose}
      />
    );

    act(() => {
      jest.advanceTimersByTime(2000);
    });

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  test("does not render when message is empty", () => {
    const { container } = render(<Toast message="" />);

    expect(container.firstChild).toBeNull();
  });
});