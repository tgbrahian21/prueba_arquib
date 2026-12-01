import { CombinedGraphQLErrors } from "@apollo/client";
import { cache } from "react";
import { GET_CHARACTER_DETAIL } from "@/graphql/characters";
import { getClient } from "@/lib/apollo/server-client";
import { type CharacterDetail, toCharacterDetail } from "./character-detail";
import { formatGender, isKnown, isPresent } from "./format";

export type CharacterResult =
  | { status: "found"; detail: CharacterDetail }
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
    const detail = toCharacterDetail(data);
    return detail ? { status: "found", detail } : { status: "not-found" };
  } catch (error) {
    // El API respondió pero rechazó el ID → no existe; cualquier otro caso es error.
    if (CombinedGraphQLErrors.is(error)) return { status: "not-found" };
    console.error(`[getCharacter] No se pudo cargar el personaje ${id}`, error);
    return { status: "error" };
  }
});

/** Texto corto para la etiqueta <meta name="description">. */
export function describeCharacter({ character, films: characterFilms }: CharacterDetail): string {
  const films = characterFilms.map((film) => film.title).filter(isPresent);

  // El API puede no traer género, nacimiento ni planeta: solo usamos lo que exista.
  const details = [
    isKnown(character.gender) ? formatGender(character.gender) : null,
    isKnown(character.birthYear) ? `nacido en ${character.birthYear}` : null,
    isKnown(character.homeworld?.name) ? `de ${character.homeworld?.name}` : null,
  ].filter(isPresent);
  const intro = details.length
    ? `${character.name ?? "Personaje"} · ${details.join(", ")}.`
    : `${character.name ?? "Personaje"}, personaje de Star Wars.`;

  const filmsText =
    films.length > 0
      ? ` Aparece en ${films.length} ${films.length === 1 ? "película" : "películas"}: ${films.join(", ")}.`
      : "";

  return `${intro}${filmsText}`;
}
