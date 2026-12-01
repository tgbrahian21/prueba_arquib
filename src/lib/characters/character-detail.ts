import type {
  CharacterDetailsFragment,
  FilmDetailsFragment,
  GetCharacterDetailQuery,
} from "@/gql/graphql";
import { isPresent } from "./format";

/** Lo que necesita el drawer: los datos del personaje y sus películas. */
export type CharacterDetail = {
  character: CharacterDetailsFragment;
  films: FilmDetailsFragment[];
};

type FilmWithCharacters = NonNullable<
  NonNullable<NonNullable<GetCharacterDetailQuery["allFilms"]>["films"]>[number]
>;

/** Películas en las que aparece el personaje, buscándolo en el reparto de cada una. */
export function getFilmsForCharacter(
  films: ReadonlyArray<FilmWithCharacters | null> | null | undefined,
  characterId: string,
): FilmDetailsFragment[] {
  return (films ?? [])
    .filter(isPresent)
    .filter((film) =>
      (film.characterConnection?.characters ?? []).some(
        (character) => character?.id === characterId,
      ),
    );
}

/** Convierte la respuesta de GetCharacterDetail en el modelo del drawer. */
export function toCharacterDetail(
  data: GetCharacterDetailQuery | undefined,
): CharacterDetail | null {
  if (!data?.person) return null;
  return {
    character: data.person,
    films: getFilmsForCharacter(data.allFilms?.films, data.person.id),
  };
}
