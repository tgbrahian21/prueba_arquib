import { theme, type ThemeConfig } from "antd";

/** Amarillo característico de la saga sobre un fondo espacial oscuro. */
export const STAR_WARS_YELLOW = "#FFE81F";

export const appTheme: ThemeConfig = {
  algorithm: theme.darkAlgorithm,
  token: {
    colorPrimary: STAR_WARS_YELLOW,
    colorLink: STAR_WARS_YELLOW,
    colorInfo: "#4fb3ff",
    colorBgBase: "#07080d",
    colorBgContainer: "#11131c",
    colorBgElevated: "#161927",
    colorBorderSecondary: "#232738",
    borderRadius: 10,
    fontFamily:
      'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  },
  components: {
    // Texto negro sobre el botón amarillo para mantener buen contraste (WCAG AA).
    Button: { primaryColor: "#000000", fontWeight: 600 },
    Card: { colorBgContainer: "#11131c" },
  },
};
