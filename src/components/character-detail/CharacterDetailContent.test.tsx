import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { CharacterDetailsFragment } from "@/gql/graphql";
import { newHope } from "@/test/fixtures";
import { CharacterDetailContent } from "./CharacterDetailContent";

const onlyName: CharacterDetailsFragment = {
  id: "cGVvcGxlOjE=",
  name: "Luke Skywalker",
  birthYear: null,
  gender: null,
  height: null,
  mass: null,
  hairColor: null,
  skinColor: null,
  eyeColor: null,
  homeworld: null,
  species: null,
};

describe("CharacterDetailContent", () => {
  it("muestra la tabla de datos generales con 'Desconocido' cuando el API no trae datos", () => {
    render(<CharacterDetailContent detail={{ character: onlyName, films: [newHope] }} />);

    expect(screen.getByText("Año de nacimiento")).toBeInTheDocument();
    expect(screen.getAllByText("Desconocido")).toHaveLength(9);
    expect(screen.getByRole("heading", { name: "Películas (1)" })).toBeInTheDocument();
    expect(screen.getByText("George Lucas")).toBeInTheDocument();
  });

  it("muestra los datos que existen y 'Desconocido' en el resto", () => {
    render(
      <CharacterDetailContent
        detail={{ character: { ...onlyName, birthYear: "19BBY", height: 172 }, films: [] }}
      />,
    );

    expect(screen.getByText("19BBY")).toBeInTheDocument();
    expect(screen.getByText("172 cm")).toBeInTheDocument();
    expect(screen.getByText("Peso")).toBeInTheDocument();
    expect(screen.getAllByText("Desconocido")).toHaveLength(7);
  });
});
