import { render, screen } from "@testing-library/react";
import { App } from "../App";

describe("Web App", () => {
  it("renders project heading", () => {
    render(<App />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("__PROJECT_NAME__");
  });
});
