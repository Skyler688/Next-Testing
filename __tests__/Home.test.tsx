import { render, screen } from "@testing-library/react";
import Home from "@/app/page";

describe("Home", () => {
  it("should have Docs text", () => {
    render(<Home />);

    const myElem = screen.getByText("Docs");

    expect(myElem).toBeInTheDocument();
  });

  it('should contain the test "information"', () => {
    render(<Home />);

    const myElem = screen.getByText(/information/i); // the /i means it is case insensitive.

    expect(myElem).toBeInTheDocument();
  });

  it("should have a heading", () => {
    render(<Home />);

    const myElem = screen.getByRole("heading", { name: "Learn" }); // the /i means it is case insensitive.

    expect(myElem).toBeInTheDocument();
  });
});
