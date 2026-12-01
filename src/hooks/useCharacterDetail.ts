"use client";

import { CombinedGraphQLErrors, NetworkStatus } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import { useCallback } from "react";
import type { CharacterDetailsFragment } from "@/gql/graphql";
import { GET_CHARACTER_DETAIL } from "@/graphql/characters";

/**
 * Detalle de un personaje.
 * Si el servidor ya lo trajo (entrada directa por URL) se usa ese dato y no se
 * repite la petición; si se abre desde el listado, lo consulta Apollo (y queda en caché).
 */
export function useCharacterDetail(
  id: string | null,
  preloaded: CharacterDetailsFragment | null,
) {
  const initial = preloaded && preloaded.id === id ? preloaded : null;

  const { data, loading, error, refetch, networkStatus } = useQuery(
    GET_CHARACTER_DETAIL,
    {
      variables: { id: id ?? "" },
      skip: !id || initial !== null,
      notifyOnNetworkStatusChange: true,
    },
  );

  const retry = useCallback(() => {
    refetch().catch(() => undefined);
  }, [refetch]);

  const character = initial ?? data?.person ?? null;
  // Si el API respondió con un error de GraphQL (p. ej. ID inválido) no tiene
  // sentido reintentar: lo tratamos como "no encontrado". Los errores de red sí se reintentan.
  const isGraphQLError = CombinedGraphQLErrors.is(error);
  const notFound =
    !character && !loading && (isGraphQLError || (data !== undefined && !data.person));

  return {
    character,
    loading: !character && loading,
    retrying: networkStatus === NetworkStatus.refetch,
    error: character || notFound ? null : (error ?? null),
    notFound,
    retry,
  };
}
