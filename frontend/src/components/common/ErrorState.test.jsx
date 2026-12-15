
import React from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import ErrorState from "./ErrorState";

afterEach(cleanup);

describe("ErrorState", () => {
  it("renders the error title and message", () => {
    render(
      <ErrorState
        title="Unable to load courses"
        message="Please check your connection."
      />,
    );

    expect(screen.getByText("Unable to load courses")).toBeTruthy();
    expect(screen.getByText("Please check your connection.")).toBeTruthy();
  });

  it("calls the retry callback when clicked", () => {
    const onRetry = vi.fn();

    render(
      <ErrorState
        title="Something went wrong"
        message="Please try again."
        onRetry={onRetry}
        retryLabel="Try again"
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Try again" }));

    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it("does not render a retry button without a callback", () => {
    render(<ErrorState title="Something went wrong" />);

    expect(screen.queryByRole("button")).toBeNull();
  });

  it("renders with alert accessibility semantics", () => {
    render(<ErrorState title="Loading failed" />);

    expect(screen.getByRole("alert")).toBeTruthy();
  });

  it("supports the compact variant", () => {
    const { container } = render(
      <ErrorState title="Loading failed" variant="compact" />,
    );

    expect(container.firstChild.className).toContain("py-8");
  });

  it("supports the full-page variant by default", () => {
    const { container } = render(<ErrorState title="Loading failed" />);

    expect(container.firstChild.className).toContain("min-h-[calc(100dvh-4rem)]");
  });

  it("calls the secondary action callback when clicked", () => {
    const onSecondaryAction = vi.fn();

    render(
      <ErrorState
        title="Unable to load this course"
        secondaryActionLabel="Back to courses"
        onSecondaryAction={onSecondaryAction}
      />,
    );

    fireEvent.click(
      screen.getByRole("button", { name: "Back to courses" }),
    );

    expect(onSecondaryAction).toHaveBeenCalledTimes(1);
  });
});
