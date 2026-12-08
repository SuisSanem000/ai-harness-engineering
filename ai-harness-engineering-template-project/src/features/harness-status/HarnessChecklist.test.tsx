import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { HarnessChecklist } from "./HarnessChecklist";

afterEach(cleanup);

describe("HarnessChecklist", () => {
  it("starts with 0 of 5 items complete and updates progress on toggle", async () => {
    const user = userEvent.setup();
    render(<HarnessChecklist />);

    expect(screen.getByText("0 of 5 complete")).toBeInTheDocument();

    const firstCheckbox = screen.getByRole("checkbox", {
      name: /Tailor \.harness\/AGENTS\.md to your team stack/i,
    });
    await user.click(firstCheckbox);

    expect(firstCheckbox).toBeChecked();
    expect(screen.getByText("1 of 5 complete")).toBeInTheDocument();
  });

  it("filters between All, Remaining, and Done states and handles empty Done state", async () => {
    const user = userEvent.setup();
    render(<HarnessChecklist />);

    await user.click(screen.getByRole("button", { name: "Done" }));
    expect(screen.getByText("No checklist items match this filter yet.")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "All" }));
    await user.click(
      screen.getByRole("checkbox", { name: /Run npm run verify after every change/i }),
    );

    await user.click(screen.getByRole("button", { name: "Done" }));
    expect(screen.getAllByRole("checkbox")).toHaveLength(1);

    await user.click(screen.getByRole("button", { name: "Remaining" }));
    expect(screen.getAllByRole("checkbox")).toHaveLength(4);
  });

  it("resets checked items and active filter", async () => {
    const user = userEvent.setup();
    render(<HarnessChecklist />);

    await user.click(
      screen.getByRole("checkbox", { name: /Tailor \.harness\/AGENTS\.md to your team stack/i }),
    );
    await user.click(screen.getByRole("button", { name: "Done" }));
    await user.click(screen.getByRole("button", { name: "Reset" }));

    expect(screen.getByText("0 of 5 complete")).toBeInTheDocument();
    expect(screen.getAllByRole("checkbox")).toHaveLength(5);
  });
});
