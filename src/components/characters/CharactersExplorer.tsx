"use client";

import { usePaginatedCharacters } from "@/hooks/usePaginatedCharacters";
import { CharacterList } from "./CharacterList";
import { LoadMore } from "./LoadMore";
import styles from "./CharactersExplorer.module.css";

/** Orquesta el listado: conecta los hooks de datos con los componentes visuales. */
export function CharactersExplorer() {
  const list = usePaginatedCharacters();

  const handleSelect = (id: string) => {
    // El detalle se implementa en la siguiente funcionalidad.
    console.info("Personaje seleccionado", id);
  };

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
        onSelect={handleSelect}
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
    </section>
  );
}
