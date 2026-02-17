import { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
  schema: "schema.graphql",
  documents: ["app/**/*.tsx", "app/**/*.ts"], // Dónde buscarás tus queries
  ignoreNoDocuments: true,
  generates: {
    "./gql/": {
      preset: "client",
      plugins: [],
    },
  },
};

export default config;