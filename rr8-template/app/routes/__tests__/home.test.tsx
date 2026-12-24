import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import Home from "../home";

describe("Home route", () => {
  it("renders the welcome heading", () => {
    render(<Home />);
    expect(
      screen.getByRole("heading", { level: 1, name: /welcome to your app/i })
    ).toBeInTheDocument();
  });
});
