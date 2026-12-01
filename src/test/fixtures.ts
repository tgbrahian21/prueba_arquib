import type { CharacterSummaryFragment, FilmDetailsFragment } from "@/gql/graphql";

export const luke: CharacterSummaryFragment = {
  id: "cGVvcGxlOjE=",
  name: "Luke Skywalker",
  gender: "male",
  birthYear: "19BBY",
  species: null,
};

export const c3po: CharacterSummaryFragment = {
  id: "cGVvcGxlOjI=",
  name: "C-3PO",
  gender: "n/a",
  birthYear: "112BBY",
  species: { id: "c3BlY2llczoy", name: "Droid" },
};

export const empireStrikesBack: FilmDetailsFragment = {
  id: "ZmlsbXM6Mg==",
  title: "The Empire Strikes Back",
  episodeID: 5,
  director: "Irvin Kershner",
  releaseDate: "1980-05-17",
  planetConnection: {
    planets: [
      { id: "cGxhbmV0czo0", name: "Hoth" },
      { id: "cGxhbmV0czo1", name: "Dagobah" },
    ],
  },
};

export const newHope: FilmDetailsFragment = {
  id: "ZmlsbXM6MQ==",
  title: "A New Hope",
  episodeID: 4,
  director: "George Lucas",
  releaseDate: "1977-05-25",
  planetConnection: { planets: [{ id: "cGxhbmV0czox", name: "Tatooine" }] },
};
