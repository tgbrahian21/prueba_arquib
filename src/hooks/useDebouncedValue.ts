"use client";

import { useEffect, useState } from "react";

/** Devuelve `value` solo cuando deja de cambiar durante `delay` ms. */
export function useDebouncedValue<T>(value: T, delay = 400): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    // Si el usuario sigue escribiendo, se cancela el timer anterior.
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
