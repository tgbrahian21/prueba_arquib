# Star Wars · Personajes

Sitio para fanáticos de Star Wars hecho con **React 19 + Next.js 16 (App Router)**, **TypeScript**, **Apollo Client 4** y **Ant Design 6**. Consume el API pública de GraphQL [`swapi-graphql.netlify.app`](https://swapi-graphql.netlify.app/graphql).

🔗 **Sitio desplegado:** [prueba-arquib.vercel.app](https://prueba-arquib.vercel.app)

## Funcionalidades

| Requisito | Cómo se resolvió |
| --- | --- |
| Listado con paginación | Tarjetas con **scroll infinito** (IntersectionObserver) sobre la paginación por cursor de `allPeople(first, after)`, más un botón "Cargar más" para teclado. |
| CTA para ver detalle | Botón "Ver detalle" en cada tarjeta, con `aria-label` que incluye el nombre del personaje. |
| Detalle en drawer | Datos generales, películas ordenadas por episodio, **director** de cada una y **planetas como chips**. |
| URL sincronizada | Al abrir: `/?character=cGVvcGxlOjE=`. Al cerrar: `/`. El botón "atrás" del navegador también funciona. |
| Entrada directa | Si se entra a `/?character=ID`, la página carga con el drawer abierto y la información completa. |
| Estados de UI | Skeletons de carga, error con **Reintentar**, estado vacío, y "no encontrado" para IDs inválidos. |
| Tipado | TypeScript estricto, sin `any`; tipos **generados desde el schema** con GraphQL Code Generator. |
| Buscador (extra) | Búsqueda por nombre con **debounce** (400 ms), sin distinguir mayúsculas ni tildes. |
| UX y accesibilidad (extra) | Tema oscuro con el amarillo de la saga, responsive (drawer a pantalla completa en móvil), foco atrapado dentro del drawer y devuelto al botón al cerrar, cierre con `Esc`, enlace "Saltar al contenido", textos para lectores de pantalla. |
| Pruebas (extra) | 22 pruebas con Vitest + React Testing Library (componentes, hooks y un test de integración con `MockedProvider`). |
| SSR del detalle (extra) | El detalle se consulta en el servidor: la URL compartida trae `<title>`, `description` y Open Graph del personaje. |

## Cómo ejecutarlo

Requisitos: Node.js 20.9 o superior.

```bash
npm install
cp .env.example .env.local   # opcional, ver "Variables de entorno"
npm run dev                  # http://localhost:3000
```

Otros scripts:

```bash
npm run build && npm start   # build y servidor de producción
npm test                     # pruebas (Vitest + RTL)
npm run lint                 # ESLint
npm run typecheck            # TypeScript sin emitir
npm run codegen              # regenera los tipos desde el schema de SWAPI
```

### Variables de entorno

| Variable | Obligatoria | Valor por defecto | Uso |
| --- | --- | --- | --- |
| `SWAPI_GRAPHQL_URL` | No | `https://swapi-graphql.netlify.app/graphql` | Endpoint de SWAPI. Si el principal no responde se puede cambiar por `https://swapi.loquenecesito.co/graphql` sin tocar código. |

## Despliegue e integración continua

**CI (GitHub Actions).** [`.github/workflows/ci.yml`](.github/workflows/ci.yml) se ejecuta en cada push a `main` y en cada pull request. Instala con `npm ci` y corre `lint`, `typecheck`, `test` y `build`. La versión de Node sale de [`.nvmrc`](.nvmrc).

**CD (Vercel).** El proyecto se despliega con la integración de Git de Vercel ([`vercel.json`](vercel.json) fija el framework y los comandos):

1. En [vercel.com/new](https://vercel.com/new) importar el repositorio `prueba_arquib` (Vercel detecta Next.js).
2. En *Settings → Environment Variables* definir `SWAPI_GRAPHQL_URL` (opcional, tiene valor por defecto).
3. Cada push a `main` publica en producción y cada pull request recibe una URL de preview.
4. Recomendado: en GitHub, *Settings → Branches*, proteger `main` y exigir el check **CI / Lint, tipos, pruebas y build** antes de hacer merge.

## Estructura

```
src/
├── app/
│   ├── api/graphql/route.ts      # Proxy hacia SWAPI (evita CORS)
│   ├── layout.tsx                # Providers: AntdRegistry, tema y Apollo
│   └── page.tsx                  # Página (Server Component) + generateMetadata
├── components/
│   ├── characters/               # Listado: tarjeta, grilla, skeleton, buscador, scroll infinito
│   ├── character-detail/         # Drawer de detalle, películas y skeleton
│   ├── feedback/                 # Estados reutilizables de error y vacío
│   └── layout/                   # Encabezado
├── graphql/characters.ts         # Queries y fragments
├── gql/                          # Tipos generados (no editar a mano)
├── hooks/                        # Lógica de datos y URL separada de la UI
├── lib/
│   ├── apollo/                   # Clientes Apollo (navegador/SSR y servidor) y typePolicies
│   └── characters/               # Formatos y consulta del detalle en el servidor
├── test/                         # Setup de Vitest y datos de prueba
└── theme/                        # Tema de Ant Design
```

## Decisiones técnicas

- **El API publicado solo trae el nombre de cada personaje.** Hoy `swapi-graphql.netlify.app` toma sus datos de swapi.tech, cuyo listado de personajes incluye solo `uid`, `name` y `url`. Por eso `birthYear`, `gender`, `homeworld` y `filmConnection` llegan en `null`. Las películas, en cambio, sí llegan completas con su reparto (`characterConnection`), su director y sus planetas. La query del detalle pide `allFilms` (solo 6 o 7 películas, que quedan en caché) y se queda con las que incluyen al personaje (`getFilmsForCharacter`). En el detalle, la tabla de datos generales siempre muestra todos los campos ("Desconocido" cuando el API no los trae); en las tarjetas del listado solo se muestran los datos que existen. Si el API vuelve a traer los datos completos, se muestran sin cambiar código.
- **La URL es la fuente de verdad del detalle.** El drawer se abre o cierra según `?character=ID`. Para cambiarla uso `window.history.pushState`, que Next.js integra con `useSearchParams`: la URL cambia sin pedir otra vez la página al servidor, así el drawer abre de inmediato con su skeleton. Elegí query param en lugar de una ruta `/characters/[id]` con *intercepting routes* porque es más simple, conserva el listado debajo y funciona igual al recargar.
- **SSR solo donde aporta.** `page.tsx` es un Server Component: si la URL trae un personaje, lo consulta en el servidor (`registerApolloClient`) para generar los metadatos y le pasa los datos al drawer, que se muestra sin una segunda petición. `React.cache` evita que `generateMetadata` y la página consulten dos veces.
- **Proxy `/api/graphql`.** El navegador nunca llama a SWAPI directamente: usa una Route Handler del mismo origen. Así no dependo de que el API externo tenga CORS, y el endpoint se cambia con una variable de entorno.
- **Caché de Apollo con `typePolicies`.** `allPeople` tiene un `merge` que concatena páginas cuando llega `after`, y un `keyArgs` que separa el listado paginado de la lista completa del buscador para que no se pisen.
- **Buscador en el cliente.** SWAPI no tiene argumento para filtrar por nombre. Al buscar se piden los 82 personajes una sola vez (quedan en caché) y se filtran en memoria con debounce.
- **Errores de red vs. errores del API.** Un error de red muestra "Reintentar". Si el API responde con un error de GraphQL (por ejemplo, un ID que no existe) se muestra "Personaje no encontrado", porque reintentar no lo resolvería.
- **Componentes presentacionales + hooks.** Los componentes visuales (`CharacterList`, `CharacterCard`, `FilmList`) no saben de Apollo ni de la URL; reciben props. La lógica vive en hooks (`usePaginatedCharacters`, `useCharacterSearch`, `useCharacterDetail`, `useCharacterUrl`). Eso los hace fáciles de probar y de reutilizar.
- **Tipos generados.** Con GraphQL Code Generator (`client-preset`), cada query devuelve datos tipados automáticamente; los componentes usan los tipos de los fragments (`CharacterSummaryFragment`, `FilmDetailsFragment`).

## Qué mejoraría con más tiempo

- Llevar también la búsqueda a la URL (`?q=`) para poder compartir resultados.
- Renderizar en servidor la primera página del listado (`PreloadQuery` + `useSuspenseQuery`) para mejorar el primer pintado.
- Pruebas end-to-end con Playwright del flujo completo (abrir, compartir URL, volver atrás).
- Precargar el detalle al pasar el mouse o enfocar la tarjeta.
- Traducir los valores que el API entrega en inglés (colores de pelo, piel, etc.).
- Monitoreo de errores en producción (por ejemplo, Sentry).

## Flujo de trabajo con git

Cada funcionalidad se trabajó en su propia rama y se integró a `main` mediante Pull Request, con commits siguiendo **Conventional Commits** (`feat:`, `fix:`, `test:`, `chore:`, `docs:`).
