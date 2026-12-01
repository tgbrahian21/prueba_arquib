import type { CodegenConfig } from "@graphql-codegen/cli";

/**
 * Genera tipos TypeScript a partir del schema real de SWAPI.
 * Ejecutar con `npm run codegen` cada vez que cambie una query o fragment.
 * SWAPI_SCHEMA permite apuntar a un archivo .graphql local si no hay red.
 */
const config: CodegenConfig = {
  schema:
    process.env.SWAPI_SCHEMA ?? "https://swapi-graphql.netlify.app/graphql",
  documents: ["src/graphql/**/*.ts"],
  ignoreNoDocuments: true,
  generates: {
    "src/gql/": {
      preset: "client",
      presetConfig: {
        // Sin "fragment masking": los componentes reciben los datos planos y tipados.
        fragmentMasking: false,
      },
      config: {
        useTypeImports: true,
        enumsAsTypes: true,
        skipTypename: false,
      },
    },
  },
};

export default config;
