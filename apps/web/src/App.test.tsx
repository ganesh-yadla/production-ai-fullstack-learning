/// <reference types="@testing-library/jest-dom" />

import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "./App";

describe("App", () => {
  it("renders the application", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", {
        name: "Production AI Full-Stack Learning"
      })
    ).toBeTruthy();
  });
});