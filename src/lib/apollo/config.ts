/** Endpoint real de SWAPI. Solo se lee en el servidor (RSC, SSR y Route Handler). */
export const SWAPI_GRAPHQL_URL =
  process.env.SWAPI_GRAPHQL_URL ?? "https://swapi-graphql.netlify.app/graphql";

/**
 * En el navegador las peticiones pasan por nuestra Route Handler (/api/graphql).
 * Así evitamos cualquier bloqueo por CORS y el endpoint real se puede cambiar
 * con una variable de entorno sin tocar el código del cliente.
 */
export const BROWSER_GRAPHQL_PATH = "/api/graphql";
