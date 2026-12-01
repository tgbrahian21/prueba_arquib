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
  it("avisa cuando el API no trae datos biográficos, sin llenar la tabla de 'Desconocido'", () => {
    render(<CharacterDetailContent detail={{ character: onlyName, films: [newHope] }} />);

    expect(
      screen.getByText("El API no incluye datos biográficos de este personaje."),
    ).toBeInTheDocument();
    expect(screen.queryByText("Desconocido")).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Películas (1)" })).toBeInTheDocument();
    expect(screen.getByText("George Lucas")).toBeInTheDocument();
  });

  it("muestra solo los datos que existen", () => {
    render(
      <CharacterDetailContent
        detail={{ character: { ...onlyName, birthYear: "19BBY", height: 172 }, films: [] }}
      />,
    );

    expect(screen.getByText("19BBY")).toBeInTheDocument();
    expect(screen.getByText("172 cm")).toBeInTheDocument();
    expect(screen.queryByText("Peso")).not.toBeInTheDocument();
  });
});
