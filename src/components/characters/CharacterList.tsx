"use client";

import { Col, Row } from "antd";
import type { ReactNode } from "react";
import type { CharacterSummaryFragment } from "@/gql/graphql";
import { EmptyState } from "@/components/feedback/EmptyState";
import { ErrorState } from "@/components/feedback/ErrorState";
import { CharacterCard } from "./CharacterCard";
import { CharacterGridSkeleton } from "./CharacterGridSkeleton";

type CharacterListProps = {
  characters: CharacterSummaryFragment[];
  loading: boolean;
  error: Error | null | undefined;
  onRetry: () => void;
  onSelect: (id: string) => void;
  emptyMessage?: ReactNode;
};

/**
 * Componente presentacional: no sabe de Apollo ni de la URL.
 * Decide qué pintar según el estado: carga → error → vacío → datos.
 */
export function CharacterList({
  characters,
  loading,
  error,
  onRetry,
  onSelect,
  emptyMessage = "No hay personajes para mostrar.",
}: CharacterListProps) {
  if (loading && characters.length === 0) return <CharacterGridSkeleton />;
  if (error && characters.length === 0) return <ErrorState onRetry={onRetry} />;
  if (characters.length === 0) return <EmptyState description={emptyMessage} />;

  return (
    <Row gutter={[16, 16]} role="list" aria-label="Personajes">
      {characters.map((character) => (
        <Col key={character.id} xs={24} sm={12} md={8} lg={6} role="listitem">
          <CharacterCard character={character} onSelect={onSelect} />
        </Col>
      ))}
    </Row>
  );
}
