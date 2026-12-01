import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { empireStrikesBack, newHope } from "@/test/fixtures";
import { FilmList } from "./FilmList";

describe("FilmList", () => {
  it("ordena por episodio y muestra director y planetas como chips", () => {
    render(<FilmList films={[empireStrikesBack, newHope]} />);

    const titles = screen.getAllByRole("heading").map((heading) => heading.textContent);
    expect(titles).toEqual(["A New Hope", "The Empire Strikes Back"]);

    expect(screen.getByText("Irvin Kershner")).toBeInTheDocument();
    const planets = screen.getByRole("list", { name: "Planetas de The Empire Strikes Back" });
    expect(within(planets).getAllByRole("listitem").map((chip) => chip.textContent)).toEqual([
      "Hoth",
      "Dagobah",
    ]);
  });

  it("informa cuando no hay películas", () => {
    render(<FilmList films={[]} />);
    expect(screen.getByText("No aparece en ninguna película.")).toBeInTheDocument();
  });
});
