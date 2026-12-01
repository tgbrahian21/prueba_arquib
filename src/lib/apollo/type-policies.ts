import type { FieldPolicy, Reference, TypePolicies } from "@apollo/client";

type PeopleConnectionInCache = {
  people?: ReadonlyArray<Reference | null> | null;
} & Record<string, unknown>;

/**
 * Política de caché para `allPeople`.
 *
 * - keyArgs: guarda por separado el listado paginado (first/after) y la lista
 *   completa que usa el buscador (sin argumentos), para que no se pisen.
 * - merge: cuando llega una página nueva (hay `after`) se concatena a la anterior;
 *   si no hay `after` es la primera página y reemplaza lo que hubiera.
 */
const allPeoplePolicy: FieldPolicy<PeopleConnectionInCache> = {
  keyArgs: (args) => (args?.first != null ? "paginated" : "all"),
  merge(existing, incoming, { args }) {
    if (!existing || !args?.after) return incoming;
    return {
      ...incoming,
      people: [...(existing.people ?? []), ...(incoming.people ?? [])],
    };
  },
};

export const typePolicies: TypePolicies = {
  Query: {
    fields: {
      allPeople: allPeoplePolicy,
    },
  },
};
