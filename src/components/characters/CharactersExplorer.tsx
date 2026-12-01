"use client";

import { CharacterDetailDrawer } from "@/components/character-detail/CharacterDetailDrawer";
import type { CharacterDetailsFragment } from "@/gql/graphql";
import { useCharacterUrl } from "@/hooks/useCharacterUrl";
import { usePaginatedCharacters } from "@/hooks/usePaginatedCharacters";
import { CharacterList } from "./CharacterList";
import { LoadMore } from "./LoadMore";
import styles from "./CharactersExplorer.module.css";

type CharactersExplorerProps = {
  /** Detalle resuelto en el servidor cuando la URL trae ?character=ID. */
  preloadedCharacter: CharacterDetailsFragment | null;
};

/** Orquesta el listado: conecta los hooks de datos y la URL con los componentes visuales. */
export function CharactersExplorer({ preloadedCharacter }: CharactersExplorerProps) {
  const list = usePaginatedCharacters();
  const { selectedId, openCharacter, closeCharacter } = useCharacterUrl();

  return (
    <section className={styles.explorer} aria-labelledby="listado-titulo">
      <h2 id="listado-titulo" className="visually-hidden">
        Listado de personajes
      </h2>

      <CharacterList
        characters={list.characters}
        loading={list.loading}
        error={list.error}
        onRetry={list.retry}
        onSelect={openCharacter}
      />

      {list.characters.length > 0 && (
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
