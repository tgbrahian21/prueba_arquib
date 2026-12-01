"use client";

import { CombinedGraphQLErrors, NetworkStatus } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import { useCallback, useMemo } from "react";
import { GET_CHARACTER_DETAIL } from "@/graphql/characters";
import { type CharacterDetail, toCharacterDetail } from "@/lib/characters/character-detail";

/**
 * Detalle de un personaje (datos + películas).
 * Si el servidor ya lo trajo (entrada directa por URL) se usa ese dato y no se
 * repite la petición; si se abre desde el listado, lo consulta Apollo (y queda en caché).
 */
export function useCharacterDetail(id: string | null, preloaded: CharacterDetail | null) {
  const initial = preloaded && preloaded.character.id === id ? preloaded : null;

  const { data, loading, error, refetch, networkStatus } = useQuery(GET_CHARACTER_DETAIL, {
    variables: { id: id ?? "" },
    skip: !id || initial !== null,
    notifyOnNetworkStatusChange: true,
  });

  const retry = useCallback(() => {
    refetch().catch(() => undefined);
  }, [refetch]);

  const fetched = useMemo(() => toCharacterDetail(data), [data]);
  const detail = initial ?? fetched;
  // Si el API respondió con un error de GraphQL (p. ej. ID inválido) no tiene
  // sentido reintentar: lo tratamos como "no encontrado". Los errores de red sí se reintentan.
  const isGraphQLError = CombinedGraphQLErrors.is(error);
  const notFound =
    !detail && !loading && (isGraphQLError || (data !== undefined && !data.person));

  return {
    detail,
    loading: !detail && loading,
    retrying: networkStatus === NetworkStatus.refetch,
    error: detail || notFound ? null : (error ?? null),
    notFound,
    retry,
  };
}
