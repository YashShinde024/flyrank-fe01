import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import Settings from "./Settings";

describe("Settings form", () => {
  it("renders all fields", () => {
    render(<Settings />);

    expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/theme/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /save/i })
    ).toBeInTheDocument();
  });

  it("shows validation errors", async () => {
    const user = userEvent.setup();

    render(<Settings />);

    await user.click(screen.getByRole("button", { name: /save/i }));

    expect(await screen.findByText(/name is required/i)).toBeInTheDocument();
    expect(await screen.findByText(/email is required/i)).toBeInTheDocument();
  });

  it("accepts valid input", async () => {
    const user = userEvent.setup();

    render(<Settings />);

    await user.type(screen.getByLabelText(/name/i), "John Doe");

    await user.type(
      screen.getByLabelText(/email/i),
      "john@example.com"
    );

    await user.selectOptions(
      screen.getByLabelText(/theme/i),
      "Dark"
    );

    await user.click(
      screen.getByRole("button", { name: /save/i })
    );

    expect(
      await screen.findByText(/settings saved successfully/i)
    ).toBeInTheDocument();
  });

  it("rejects invalid email", async () => {
    const user = userEvent.setup();

    render(<Settings />);

    await user.type(screen.getByLabelText(/name/i), "John");

    await user.type(
      screen.getByLabelText(/email/i),
      "invalid-email"
    );

    await user.click(
      screen.getByRole("button", { name: /save/i })
    );

    expect(
      await screen.findByText(/valid email/i)
    ).toBeInTheDocument();
  });
});