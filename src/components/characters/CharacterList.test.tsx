import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { c3po, luke } from "@/test/fixtures";
import { CharacterList } from "./CharacterList";

const baseProps = {
  characters: [],
  loading: false,
  error: null,
  onRetry: vi.fn(),
  onSelect: vi.fn(),
};

describe("CharacterList", () => {
  it("muestra el skeleton mientras carga", () => {
    render(<CharacterList {...baseProps} loading />);
    expect(screen.getByRole("status", { name: "Cargando personajes" })).toBeInTheDocument();
  });

  it("muestra el error y permite reintentar", async () => {
    const onRetry = vi.fn();
    render(<CharacterList {...baseProps} error={new Error("boom")} onRetry={onRetry} />);

    expect(screen.getByText("No pudimos cargar la información")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: /reintentar/i }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it("muestra el estado vacío con el mensaje recibido", () => {
    render(<CharacterList {...baseProps} emptyMessage="Sin resultados para “xyz”" />);
    expect(screen.getByText("Sin resultados para “xyz”")).toBeInTheDocument();
  });

  it("pinta una tarjeta por personaje", () => {
    render(<CharacterList {...baseProps} characters={[luke, c3po]} />);
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.getByRole("button", { name: "Ver detalle de Luke Skywalker" })).toBeInTheDocument();
  });
});
