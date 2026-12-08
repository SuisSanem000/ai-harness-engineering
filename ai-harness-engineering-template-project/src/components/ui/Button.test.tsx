import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Button } from "./Button";

afterEach(cleanup);

describe("Button", () => {
  it("defaults to type='button' and renders accessible name", () => {
    render(<Button variant="primary">Run Verify</Button>);
    const button = screen.getByRole("button", { name: "Run Verify" });
    expect(button).toHaveAttribute("type", "button");
    expect(button).toHaveClass("ui-btn--primary", "ui-btn--md");
  });

  it("invokes onClick when activated", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Button size="sm" onClick={onClick}>
        Reset
      </Button>,
    );

    await user.click(screen.getByRole("button", { name: "Reset" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
