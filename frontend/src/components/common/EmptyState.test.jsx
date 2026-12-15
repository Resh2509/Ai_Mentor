
import React from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import EmptyState from "./EmptyState";

afterEach(cleanup);

describe("EmptyState", () => {
  it("renders the title and description", () => {
    render(
      <EmptyState
        title="No courses available"
        description="Explore courses to start learning."
      />,
    );

    expect(screen.getByText("No courses available")).toBeTruthy();
    expect(screen.getByText("Explore courses to start learning.")).toBeTruthy();
  });

  it("calls the action callback when clicked", () => {
    const onAction = vi.fn();

    render(
      <EmptyState
        title="No enrolled courses"
        actionLabel="Browse Courses"
        onAction={onAction}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Browse Courses" }));

    expect(onAction).toHaveBeenCalledTimes(1);
  });

  it("does not render an action button without a callback", () => {
    render(
      <EmptyState title="No courses available" actionLabel="Browse Courses" />,
    );

    expect(screen.queryByRole("button")).toBeNull();
  });

  it("supports the compact variant", () => {
    const { container } = render(
      <EmptyState title="No courses" variant="compact" />,
    );

    expect(container.firstChild.className).toContain("py-8");
  });

  it("supports the full-page variant by default", () => {
    const { container } = render(<EmptyState title="No courses" />);

    expect(container.firstChild.className).toContain("min-h-[calc(100dvh-4rem)]");
  });
});
