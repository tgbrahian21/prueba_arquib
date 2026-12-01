"use client";

import { NetworkStatus } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import { useCallback, useMemo } from "react";
import { GET_ALL_CHARACTERS } from "@/graphql/characters";
import { isPresent, normalizeText } from "@/lib/characters/format";

/**
 * Búsqueda por nombre. SWAPI no tiene un argumento de filtro, así que se pide la
 * lista completa (solo la primera vez que se busca; luego sale de la caché)
 * y se filtra en el cliente ignorando mayúsculas y tildes.
 */
export function useCharacterSearch(term: string) {
  const normalizedTerm = normalizeText(term);
  const enabled = normalizedTerm.length > 0;

  const { data, loading, error, refetch, networkStatus } = useQuery(GET_ALL_CHARACTERS, {
    skip: !enabled,
    notifyOnNetworkStatusChange: true,
  });

  const results = useMemo(() => {
    if (!enabled) return [];
    return (data?.allPeople?.people ?? [])
      .filter(isPresent)
      .filter((person) => normalizeText(person.name ?? "").includes(normalizedTerm));
  }, [data, enabled, normalizedTerm]);

  const retry = useCallback(() => {
    refetch().catch(() => undefined);
  }, [refetch]);

  return {
    enabled,
    results,
    loading: enabled && loading && !data,
    retrying: networkStatus === NetworkStatus.refetch,
    error: error ?? null,
    retry,
  };
}
