"use client";

import { CharacterDetailDrawer } from "@/components/character-detail/CharacterDetailDrawer";
import { Typography } from "antd";
import { useState } from "react";
import { useCharacterSearch } from "@/hooks/useCharacterSearch";
import { useCharacterUrl } from "@/hooks/useCharacterUrl";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import type { CharacterDetail } from "@/lib/characters/character-detail";
import { usePaginatedCharacters } from "@/hooks/usePaginatedCharacters";
import { CharacterList } from "./CharacterList";
import { CharacterSearch } from "./CharacterSearch";
import { LoadMore } from "./LoadMore";
import styles from "./CharactersExplorer.module.css";

type CharactersExplorerProps = {
  /** Detalle resuelto en el servidor cuando la URL trae ?character=ID. */
  preloadedCharacter: CharacterDetail | null;
};

/** Orquesta el listado: conecta los hooks de datos y la URL con los componentes visuales. */
export function CharactersExplorer({ preloadedCharacter }: CharactersExplorerProps) {
  const [searchInput, setSearchInput] = useState("");
  const searchTerm = useDebouncedValue(searchInput, 400);

  const list = usePaginatedCharacters();
  const search = useCharacterSearch(searchTerm);
  const { selectedId, openCharacter, closeCharacter } = useCharacterUrl();

  // Misma vista para ambos modos: cambia solo la fuente de los datos.
  const view = search.enabled
    ? {
        characters: search.results,
        loading: search.loading,
        error: search.error,
        retry: search.retry,
      }
    : {
        characters: list.characters,
        loading: list.loading,
        error: list.error,
        retry: list.retry,
      };

  return (
    <section className={styles.explorer} aria-labelledby="listado-titulo">
      <h2 id="listado-titulo" className="visually-hidden">
        Listado de personajes
      </h2>

      <div className={styles.toolbar}>
        <CharacterSearch
          value={searchInput}
          onChange={setSearchInput}
          className={styles.search}
        />
        {search.enabled && !search.loading && !search.error && (
          <Typography.Text type="secondary" role="status">
            {search.results.length}{" "}
            {search.results.length === 1 ? "resultado" : "resultados"} para “{searchTerm.trim()}”
          </Typography.Text>
        )}
      </div>

      <CharacterList
        characters={view.characters}
        loading={view.loading}
        error={view.error}
        onRetry={view.retry}
        onSelect={openCharacter}
        emptyMessage={
          search.enabled
            ? `No encontramos personajes que coincidan con “${searchTerm.trim()}”.`
            : undefined
        }
      />

      {!search.enabled && list.characters.length > 0 && (
        <LoadMore
          loadedCount={list.characters.length}
          totalCount={list.totalCount}
          hasMore={list.hasNextPage}
          loading={list.isFetchingMore}
          error={list.loadMoreError}
          onLoadMore={list.loadMore}
        />
      )}

      <CharacterDetailDrawer
        characterId={selectedId}
        preloadedCharacter={preloadedCharacter}
        onClose={closeCharacter}
      />
    </section>
  );
}
