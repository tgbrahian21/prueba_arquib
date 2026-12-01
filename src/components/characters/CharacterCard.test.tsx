import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { c3po } from "@/test/fixtures";
import { CharacterCard } from "./CharacterCard";

describe("CharacterCard", () => {
  it("muestra los datos del personaje", () => {
    render(<CharacterCard character={c3po} onSelect={vi.fn()} />);

    expect(screen.getByRole("heading", { name: "C-3PO" })).toBeInTheDocument();
    expect(screen.getByText("Nacimiento: 112BBY")).toBeInTheDocument();
    expect(screen.getByText("No aplica")).toBeInTheDocument();
    expect(screen.getByText("Droid")).toBeInTheDocument();
  });

  it("llama a onSelect con el id al usar el CTA (mouse o teclado)", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(<CharacterCard character={c3po} onSelect={onSelect} />);

    const cta = screen.getByRole("button", { name: "Ver detalle de C-3PO" });
    await user.click(cta);
    expect(onSelect).toHaveBeenCalledWith("cGVvcGxlOjI=");

    cta.focus();
    await user.keyboard("{Enter}");
    expect(onSelect).toHaveBeenCalledTimes(2);
  });
});

describe("CharacterCard sin datos opcionales", () => {
  it("no muestra 'Desconocido' cuando el API solo trae el nombre", () => {
    render(
      <CharacterCard
        character={{ id: "x", name: "Yoda", gender: null, birthYear: null, species: null }}
        onSelect={vi.fn()}
      />,
    );
    expect(screen.getByRole("heading", { name: "Yoda" })).toBeInTheDocument();
    expect(screen.queryByText(/Desconocido/)).not.toBeInTheDocument();
  });
});
