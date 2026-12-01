"use client";

import { NetworkStatus } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import { useCallback, useMemo, useRef, useState } from "react";
import { GET_CHARACTERS } from "@/graphql/characters";
import { isPresent } from "@/lib/characters/format";

export const PAGE_SIZE = 12;

/**
 * Encapsula la paginación por cursor de `allPeople`.
 * El componente solo recibe datos listos para pintar y funciones (loadMore, retry).
 */
export function usePaginatedCharacters() {
  const { data, loading, error, fetchMore, refetch, networkStatus } = useQuery(
    GET_CHARACTERS,
    {
      variables: { first: PAGE_SIZE },
      notifyOnNetworkStatusChange: true,
    },
  );

  const [loadMoreError, setLoadMoreError] = useState<Error | null>(null);
  // Evita peticiones duplicadas si el observer se dispara varias veces seguidas.
  const inFlight = useRef(false);

  const connection = data?.allPeople;
  const characters = useMemo(
    () => (connection?.people ?? []).filter(isPresent),
    [connection?.people],
  );
  const hasNextPage = connection?.pageInfo.hasNextPage ?? false;
  const endCursor = connection?.pageInfo.endCursor ?? null;
  const isFetchingMore = networkStatus === NetworkStatus.fetchMore;

  const loadMore = useCallback(async () => {
    if (!hasNextPage || inFlight.current) return;
    inFlight.current = true;
    setLoadMoreError(null);
    try {
      // La typePolicy de `allPeople` concatena esta página con las anteriores.
      await fetchMore({ variables: { after: endCursor } });
    } catch (err) {
      setLoadMoreError(err instanceof Error ? err : new Error(String(err)));
    } finally {
      inFlight.current = false;
    }
  }, [fetchMore, hasNextPage, endCursor]);

  const retry = useCallback(() => {
    // El error queda expuesto en `error`; aquí solo evitamos una promesa sin manejar.
    refetch().catch(() => undefined);
  }, [refetch]);

  return {
    characters,
    totalCount: connection?.totalCount ?? null,
    hasNextPage,
    loading: loading && characters.length === 0,
    retrying: networkStatus === NetworkStatus.refetch,
    error: error ?? null,
    isFetchingMore,
    loadMoreError,
    loadMore,
    retry,
  };
}
