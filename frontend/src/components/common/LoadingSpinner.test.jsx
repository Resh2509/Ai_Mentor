
import React from "react";
import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import LoadingSpinner from "./LoadingSpinner";

afterEach(cleanup);

describe("LoadingSpinner", () => {
  it("renders the full-page loading status by default", () => {
    render(<LoadingSpinner label="Loading courses..." />);

    expect(screen.getByRole("status")).toBeTruthy();
    expect(screen.getByText("Loading courses...")).toBeTruthy();
  });

  it("renders the compact loading variant", () => {
    render(<LoadingSpinner variant="compact" label="Loading..." />);

    expect(screen.getByRole("status")).toBeTruthy();
    expect(screen.getByLabelText("Loading...")).toBeTruthy();
  });

  it("supports reduced motion", () => {
    const { container } = render(<LoadingSpinner />);

    expect(
      container.querySelector(".motion-reduce\\:animate-none"),
    ).toBeTruthy();
  });
});
