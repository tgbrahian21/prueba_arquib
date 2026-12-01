import { SWAPI_GRAPHQL_URL } from "@/lib/apollo/config";

/**
 * Proxy hacia SWAPI. El navegador habla con este endpoint (mismo origen),
 * por lo que no dependemos de que el API externo tenga CORS habilitado.
 */
export async function POST(request: Request) {
  const body = await request.text();

  try {
    const upstream = await fetch(SWAPI_GRAPHQL_URL, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body,
      cache: "no-store",
    });

    return new Response(await upstream.text(), {
      status: upstream.status,
      headers: {
        "content-type":
          upstream.headers.get("content-type") ?? "application/json",
      },
    });
  } catch {
    return Response.json(
      { errors: [{ message: "No fue posible conectar con el API de SWAPI." }] },
      { status: 502 },
    );
  }
}
