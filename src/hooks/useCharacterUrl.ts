"use client";

import { useSearchParams } from "next/navigation";
import { useCallback } from "react";

export const CHARACTER_PARAM = "character";

/** Los IDs de SWAPI son base64 y terminan en "="; lo dejamos legible en la URL. */
function buildUrl(params: URLSearchParams): string {
  const query = params.toString().replace(/%3D/g, "=");
  return query ? `${window.location.pathname}?${query}` : window.location.pathname;
}

/**
 * La URL es la fuente de verdad de qué personaje está abierto (?character=ID).
 *
 * Usamos `window.history.pushState`, que Next.js integra con `useSearchParams`:
 * la URL cambia y el componente se vuelve a renderizar, pero sin pedir de nuevo
 * la página al servidor. El botón "atrás" del navegador también cierra el detalle.
 */
export function useCharacterUrl() {
  const searchParams = useSearchParams();
  const selectedId = searchParams.get(CHARACTER_PARAM);

  const openCharacter = useCallback((id: string) => {
    const params = new URLSearchParams(window.location.search);
    params.set(CHARACTER_PARAM, id);
    window.history.pushState(null, "", buildUrl(params));
  }, []);

  const closeCharacter = useCallback(() => {
    const params = new URLSearchParams(window.location.search);
    params.delete(CHARACTER_PARAM);
    window.history.pushState(null, "", buildUrl(params));
  }, []);

  return { selectedId, openCharacter, closeCharacter };
}
