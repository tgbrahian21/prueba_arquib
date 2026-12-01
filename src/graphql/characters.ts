import { graphql } from "@/gql";

/** Datos mínimos de un personaje para pintarlo en el listado. */
export const CHARACTER_SUMMARY_FRAGMENT = graphql(`
  fragment CharacterSummary on Person {
    id
    name
    gender
    birthYear
    species {
      id
      name
    }
  }
`);

/** Listado paginado por cursor (query base de la prueba). */
export const GET_CHARACTERS = graphql(`
  query GetCharacters($first: Int, $after: String) {
    allPeople(first: $first, after: $after) {
      totalCount
      pageInfo {
        hasNextPage
        endCursor
      }
      people {
        ...CharacterSummary
      }
    }
  }
`);

/**
 * Todos los personajes, sin argumentos. El API no permite filtrar por nombre,
 * así que el buscador descarga la lista completa (82 registros) una sola vez
 * y filtra en el cliente; Apollo la deja en caché para las siguientes búsquedas.
 */
export const GET_ALL_CHARACTERS = graphql(`
  query GetAllCharacters {
    allPeople {
      totalCount
      people {
        ...CharacterSummary
      }
    }
  }
`);

export const FILM_DETAILS_FRAGMENT = graphql(`
  fragment FilmDetails on Film {
    id
    title
    episodeID
    director
    releaseDate
    planetConnection {
      planets {
        id
        name
      }
    }
  }
`);

export const CHARACTER_DETAILS_FRAGMENT = graphql(`
  fragment CharacterDetails on Person {
    id
    name
    birthYear
    gender
    height
    mass
    hairColor
    skinColor
    eyeColor
    homeworld {
      id
      name
    }
    species {
      id
      name
    }
  }
`);

/**
 * Detalle de un personaje con sus películas, directores y planetas.
 *
 * El API publicado solo guarda el nombre de cada personaje (su `filmConnection`
 * llega vacío), pero las películas sí traen su lista de personajes. Por eso
 * pedimos `allFilms` (son pocas y quedan en caché) y nos quedamos con las que
 * incluyen a este personaje: ver `getFilmsForCharacter`.
 */
export const GET_CHARACTER_DETAIL = graphql(`
  query GetCharacterDetail($id: ID!) {
    person(id: $id) {
      ...CharacterDetails
    }
    allFilms {
      films {
        ...FilmDetails
        characterConnection {
          characters {
            id
          }
        }
      }
    }
  }
`);
