/** Utilidades puras de formato: fáciles de probar y reutilizar. */

const UNKNOWN_VALUES = new Set(["unknown", "none", ""]);

const GENDER_LABELS: Record<string, string> = {
  male: "Masculino",
  female: "Femenino",
  hermaphrodite: "Hermafrodita",
  "n/a": "No aplica",
  none: "Ninguno",
};

/** Type guard para limpiar los `null` que devuelven las listas de SWAPI. */
export function isPresent<T>(value: T | null | undefined): value is T {
  return value !== null && value !== undefined;
}

/** true si el API trae un valor real (no null, vacío ni "unknown"). */
export function isKnown(value: string | number | null | undefined): boolean {
  if (value === null || value === undefined) return false;
  const text = String(value).trim().toLowerCase();
  return text !== "" && text !== "unknown";
}

export function formatGender(gender: string | null | undefined): string {
  if (!gender || gender === "unknown") return "Desconocido";
  return GENDER_LABELS[gender] ?? gender;
}

/** Muestra "Desconocido" para valores vacíos o "unknown" y agrega una unidad opcional. */
export function formatValue(
  value: string | number | null | undefined,
  unit?: string,
): string {
  if (value === null || value === undefined) return "Desconocido";
  const text = String(value).trim();
  if (UNKNOWN_VALUES.has(text.toLowerCase())) return "Desconocido";
  if (text.toLowerCase() === "n/a") return "No aplica";
  return unit ? `${text} ${unit}` : text;
}

export function getInitials(name: string | null | undefined): string {
  if (!name) return "?";
  // Solo letras y números: "C-3PO" → "C3", "Luke Skywalker" → "LS".
  const parts = name
    .split(/\s+/)
    .map((part) => part.replace(/[^\p{L}\p{N}]/gu, ""))
    .filter(Boolean);
  if (parts.length === 0) return "?";
  const initials =
    parts.length > 1 ? parts[0][0] + parts[parts.length - 1][0] : parts[0].slice(0, 2);
  return initials.toUpperCase();
}

/** Minúsculas y sin tildes, para comparar nombres en el buscador. */
export function normalizeText(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();
}

const ROMAN_NUMERALS = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

export function formatEpisode(episode: number | null | undefined): string | null {
  if (!episode) return null;
  return `Episodio ${ROMAN_NUMERALS[episode] ?? episode}`;
}

export function getYear(date: string | null | undefined): string | null {
  return date ? date.slice(0, 4) : null;
}
