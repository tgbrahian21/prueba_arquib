import type { Metadata } from "next";
import { Suspense } from "react";
import { CharactersExplorer } from "@/components/characters/CharactersExplorer";
import { CharacterGridSkeleton } from "@/components/characters/CharacterGridSkeleton";
import { AppHeader } from "@/components/layout/AppHeader";
import { describeCharacter, getCharacter } from "@/lib/characters/get-character";

type HomePageProps = {
  searchParams: Promise<{ character?: string | string[] }>;
};

function readCharacterId(params: { character?: string | string[] }): string | null {
  return typeof params.character === "string" && params.character.length > 0
    ? params.character
    : null;
}

/**
 * Metadatos dinámicos: si la URL compartida trae ?character=ID, el título y la
 * descripción son los del personaje (útil para SEO y vistas previas al compartir).
 */
export async function generateMetadata({ searchParams }: HomePageProps): Promise<Metadata> {
  const id = readCharacterId(await searchParams);
  if (!id) return {};

  const result = await getCharacter(id);
  if (result.status === "not-found") {
    return { title: "Personaje no encontrado · Star Wars" };
  }
  if (result.status !== "found") return {};

  const title = `${result.detail.character.name} · Star Wars`;
  const description = describeCharacter(result.detail);
  return { title, description, openGraph: { title, description } };
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const id = readCharacterId(await searchParams);
  // Entrada directa: el detalle se resuelve en el servidor y llega con el HTML.
  const result = id ? await getCharacter(id) : null;
  const preloadedCharacter = result?.status === "found" ? result.detail : null;

  return (
    <>
      <AppHeader />
      <main id="contenido">
        <Suspense fallback={<CharacterGridSkeleton />}>
          <CharactersExplorer preloadedCharacter={preloadedCharacter} />
        </Suspense>
      </main>
    </>
  );
}
