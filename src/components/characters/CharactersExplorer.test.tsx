import { InMemoryCache } from "@apollo/client";
import { MockedProvider } from "@apollo/client/testing/react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { GET_CHARACTERS } from "@/graphql/characters";
import { PAGE_SIZE } from "@/hooks/usePaginatedCharacters";
import { typePolicies } from "@/lib/apollo/type-policies";
import { CharactersExplorer } from "./CharactersExplorer";

// La URL real la maneja Next.js; en el test leemos window.location directamente.
vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(window.location.search),
}));

const person = (id: string, name: string) => ({
  __typename: "Person" as const,
  id,
  name,
  gender: "male",
  birthYear: "19BBY",
  species: null,
});

const mocks = [
  {
    request: { query: GET_CHARACTERS, variables: { first: PAGE_SIZE } },
    result: {
      data: {
        allPeople: {
          __typename: "PeopleConnection" as const,
          totalCount: 2,
          pageInfo: { __typename: "PageInfo" as const, hasNextPage: false, endCursor: "YXJyYXljb25uZWN0aW9uOjE=" },
          people: [person("cGVvcGxlOjE=", "Luke Skywalker"), person("cGVvcGxlOjQ=", "Darth Vader")],
        },
      },
    },
  },
];

describe("CharactersExplorer", () => {
  it("carga personajes del API y abre el detalle actualizando la URL", async () => {
    const user = userEvent.setup();
    render(
      <MockedProvider mocks={mocks} cache={new InMemoryCache({ typePolicies })}>
        <CharactersExplorer preloadedCharacter={null} />
      </MockedProvider>,
    );

    // Primero el skeleton, luego los datos.
    expect(screen.getByRole("status", { name: "Cargando personajes" })).toBeInTheDocument();
    expect(await screen.findByRole("heading", { name: "Darth Vader" })).toBeInTheDocument();
    expect(screen.getByText("Mostrando 2 de 2 personajes")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Ver detalle de Darth Vader" }));
    expect(window.location.search).toBe("?character=cGVvcGxlOjQ=");
  });
});
