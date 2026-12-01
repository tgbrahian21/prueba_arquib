"use client";

import { Alert, Button, Flex, Typography } from "antd";
import { useEffect, useRef } from "react";

type LoadMoreProps = {
  loadedCount: number;
  totalCount: number | null | undefined;
  hasMore: boolean;
  loading: boolean;
  error: Error | null;
  onLoadMore: () => void;
};

/**
 * Scroll infinito con IntersectionObserver + botón "Cargar más" como respaldo
 * (para teclado, lectores de pantalla o navegadores sin el API).
 */
export function LoadMore({
  loadedCount,
  totalCount,
  hasMore,
  loading,
  error,
  onLoadMore,
}: LoadMoreProps) {
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    // Si hubo error no seguimos disparando peticiones automáticamente.
    if (!sentinel || !hasMore || error) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) onLoadMore();
      },
      { rootMargin: "400px 0px" },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasMore, error, onLoadMore]);

  return (
    <Flex vertical align="center" gap={12} style={{ padding: "32px 0" }}>
      <div ref={sentinelRef} aria-hidden="true" />

      <Typography.Text type="secondary" aria-live="polite">
        Mostrando {loadedCount}
        {totalCount ? ` de ${totalCount}` : ""} personajes
      </Typography.Text>

      {error ? (
        <Alert
          type="error"
          showIcon
          title="No pudimos cargar más personajes."
          action={
            <Button size="small" onClick={onLoadMore}>
              Reintentar
            </Button>
          }
        />
      ) : hasMore ? (
        <Button onClick={onLoadMore} loading={loading}>
          {loading ? "Cargando…" : "Cargar más personajes"}
        </Button>
      ) : (
        <Typography.Text type="secondary">Has llegado al final de la lista.</Typography.Text>
      )}
    </Flex>
  );
}
