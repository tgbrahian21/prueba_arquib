import { HttpLink } from "@apollo/client";
import {
  ApolloClient,
  InMemoryCache,
  registerApolloClient,
} from "@apollo/client-integration-nextjs";
import { SWAPI_GRAPHQL_URL } from "./config";
import { typePolicies } from "./type-policies";

/**
 * Cliente Apollo para Server Components. `registerApolloClient` crea una
 * instancia por petición, así generateMetadata y la página comparten caché
 * y no se repite la misma query.
 */
export const { getClient } = registerApolloClient(
  () =>
    new ApolloClient({
      cache: new InMemoryCache({ typePolicies }),
      link: new HttpLink({
        uri: SWAPI_GRAPHQL_URL,
        // Los datos de SWAPI casi no cambian: se cachean una hora en el servidor.
        fetchOptions: { next: { revalidate: 3600 } },
      }),
    }),
);
