"use client";

import { Button, Drawer, Grid } from "antd";
import { useEffect, useState } from "react";
import type { CharacterDetail } from "@/lib/characters/character-detail";
import { EmptyState } from "@/components/feedback/EmptyState";
import { ErrorState } from "@/components/feedback/ErrorState";
import { useCharacterDetail } from "@/hooks/useCharacterDetail";
import { CharacterDetailContent } from "./CharacterDetailContent";
import { CharacterDetailSkeleton } from "./CharacterDetailSkeleton";

const DEFAULT_TITLE = "Star Wars · Personajes";

type CharacterDetailDrawerProps = {
  /** ID abierto según la URL; `null` significa cerrado. */
  characterId: string | null;
  /** Detalle precargado en el servidor cuando se entra directo a la URL. */
  preloadedCharacter: CharacterDetail | null;
  onClose: () => void;
};

export function CharacterDetailDrawer({
  characterId,
  preloadedCharacter,
  onClose,
}: CharacterDetailDrawerProps) {
  const screens = Grid.useBreakpoint();

  // Guardamos el último ID abierto para que el contenido no desaparezca
  // durante la animación de cierre (cuando characterId ya es null).
  const [displayedId, setDisplayedId] = useState(characterId);
  if (characterId && characterId !== displayedId) {
    setDisplayedId(characterId);
  }

  const { detail, loading, error, notFound, retry, retrying } = useCharacterDetail(
    displayedId,
    preloadedCharacter,
  );

  // Como abrimos/cerramos con pushState (sin ir al servidor), actualizamos
  // el título de la pestaña en el cliente para que coincida con la URL.
  const isOpen = characterId !== null;
  const characterName = detail?.character.name ?? null;
  useEffect(() => {
    if (!isOpen || !characterName) return;
    document.title = `${characterName} · Star Wars`;
    return () => {
      document.title = DEFAULT_TITLE;
    };
  }, [isOpen, characterName]);

  const title = detail?.character.name ?? (loading ? "Cargando personaje…" : "Detalle del personaje");

  return (
    <Drawer
      open={isOpen}
      onClose={onClose}
      title={title}
      placement="right"
      size={screens.md ? 640 : "100%"}
      // Foco atrapado dentro del drawer y devuelto al botón que lo abrió al cerrar.
      focusable={{ trap: true, focusTriggerAfterClose: true }}
      closable={{ "aria-label": "Cerrar detalle" }}
    >
      {loading ? (
        <CharacterDetailSkeleton />
      ) : error ? (
        <ErrorState
          title="No pudimos cargar este personaje"
          onRetry={retry}
          retrying={retrying}
        />
      ) : notFound || !detail ? (
        <EmptyState
          description="No encontramos este personaje. Puede que el enlace no sea válido."
          action={
            <Button type="primary" onClick={onClose}>
              Volver al listado
            </Button>
          }
        />
      ) : (
        <CharacterDetailContent detail={detail} />
      )}
    </Drawer>
  );
}
