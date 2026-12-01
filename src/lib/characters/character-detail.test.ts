import { describe, expect, it } from "vitest";
import type { GetCharacterDetailQuery } from "@/gql/graphql";
import { empireStrikesBack, newHope } from "@/test/fixtures";
import { getFilmsForCharacter, toCharacterDetail } from "./character-detail";

const LUKE = "cGVvcGxlOjE=";
const VADER = "cGVvcGxlOjQ=";
const YODA = "cGVvcGxlOjIw";

// Así responde hoy el API: el personaje solo trae su nombre y las películas traen el reparto.
const response: GetCharacterDetailQuery = {
  person: {
    id: YODA,
    name: "Yoda",
    birthYear: null,
    gender: null,
    height: null,
    mass: null,
    hairColor: null,
    skinColor: null,
    eyeColor: null,
    homeworld: null,
    species: null,
  },
  allFilms: {
    films: [
      { ...newHope, characterConnection: { characters: [{ id: LUKE }, { id: VADER }] } },
      {
        ...empireStrikesBack,
        characterConnection: { characters: [{ id: LUKE }, { id: VADER }, { id: YODA }] },
      },
      null,
    ],
  },
};

describe("getFilmsForCharacter", () => {
  it("devuelve solo las películas cuyo reparto incluye al personaje", () => {
    const films = getFilmsForCharacter(response.allFilms?.films, YODA);
    expect(films.map((film) => film.title)).toEqual(["The Empire Strikes Back"]);
  });

  it("devuelve una lista vacía si no aparece en ninguna", () => {
    expect(getFilmsForCharacter(response.allFilms?.films, "inexistente")).toEqual([]);
    expect(getFilmsForCharacter(null, YODA)).toEqual([]);
  });
});

describe("toCharacterDetail", () => {
  it("une el personaje con sus películas", () => {
    const detail = toCharacterDetail(response);
    expect(detail?.character.name).toBe("Yoda");
    expect(detail?.films).toHaveLength(1);
  });

  it("devuelve null si el personaje no existe", () => {
    expect(toCharacterDetail({ ...response, person: null })).toBeNull();
    expect(toCharacterDetail(undefined)).toBeNull();
  });
});
