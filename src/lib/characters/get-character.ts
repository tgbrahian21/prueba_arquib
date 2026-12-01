import { CombinedGraphQLErrors } from "@apollo/client";
import { cache } from "react";
import type { CharacterDetailsFragment } from "@/gql/graphql";
import { GET_CHARACTER_DETAIL } from "@/graphql/characters";
import { getClient } from "@/lib/apollo/server-client";
import { formatGender, isPresent } from "./format";

export type CharacterResult =
  | { status: "found"; character: CharacterDetailsFragment }
  | { status: "not-found" }
  | { status: "error" };

/**
 * Consulta el detalle en el servidor (para SSR y metadatos).
 * `cache` de React deduplica la llamada entre generateMetadata y la página.
 */
export const getCharacter = cache(async (id: string): Promise<CharacterResult> => {
  try {
    const { data } = await getClient().query({
      query: GET_CHARACTER_DETAIL,
      variables: { id },
    });
    return data?.person
      ? { status: "found", character: data.person }
      : { status: "not-found" };
  } catch (error) {
    // El API respondió pero rechazó el ID → no existe; cualquier otro caso es error.
    if (CombinedGraphQLErrors.is(error)) return { status: "not-found" };
    console.error(`[getCharacter] No se pudo cargar el personaje ${id}`, error);
    return { status: "error" };
  }
});

/** Texto corto para la etiqueta <meta name="description">. */
export function describeCharacter(character: CharacterDetailsFragment): string {
  const films = (character.filmConnection?.films ?? [])
    .filter(isPresent)
    .map((film) => film.title)
    .filter(isPresent);

  const parts = [
    `${character.name ?? "Personaje"} · ${formatGender(character.gender)}`,
    character.birthYear && character.birthYear !== "unknown"
      ? `nacido en ${character.birthYear}`
      : null,
    character.homeworld?.name ? `de ${character.homeworld.name}` : null,
  ].filter(isPresent);

  const filmsText =
    films.length > 0
      ? ` Aparece en ${films.length} ${films.length === 1 ? "película" : "películas"}: ${films.join(", ")}.`
      : "";

  return `${parts.join(", ")}.${filmsText}`;
}
