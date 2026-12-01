import { CharactersExplorer } from "@/components/characters/CharactersExplorer";
import { AppHeader } from "@/components/layout/AppHeader";

export default function HomePage() {
  return (
    <>
      <AppHeader />
      <main id="contenido">
        <CharactersExplorer />
      </main>
    </>
  );
}
