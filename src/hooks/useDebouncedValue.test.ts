import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useDebouncedValue } from "./useDebouncedValue";

describe("useDebouncedValue", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("solo actualiza el valor cuando deja de cambiar durante el delay", () => {
    const { result, rerender } = renderHook(({ value }) => useDebouncedValue(value, 400), {
      initialProps: { value: "l" },
    });

    rerender({ value: "lu" });
    rerender({ value: "luk" });
    act(() => vi.advanceTimersByTime(399));
    expect(result.current).toBe("l");

    act(() => vi.advanceTimersByTime(1));
    expect(result.current).toBe("luk");
  });
});
