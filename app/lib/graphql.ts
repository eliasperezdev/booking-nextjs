// src/lib/graphql.ts
import { TypedDocumentNode } from "@graphql-typed-document-node/core";
import { print } from "graphql";

// Definimos la URL base (idealmente desde .env)
const GRAPHQL_ENDPOINT = process.env.NEXT_PUBLIC_GRAPHQL_API || "http://localhost:4000/graphql";

export async function fetchGraphQL<TResult, TVariables>(
  document: TypedDocumentNode<TResult, TVariables>,
  variables?: TVariables,
  options?: RequestInit & { next?: NextFetchRequestConfig } // Para revalidate y tags
): Promise<TResult> {
  
  const response = await fetch(GRAPHQL_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      // "Authorization": `Bearer ${token}`, 
    },
    body: JSON.stringify({
      query: print(document),
      variables,
    }),
    ...options, // Pasamos opciones de caché de Next.js
  });

  if (!response.ok) {
    throw new Error(`Error de red: ${response.statusText}`);
  }

  const json = await response.json();

  if (json.errors) {
    const errorMessage = json.errors[0]?.message || "Error en GraphQL";
    throw new Error(errorMessage);
  }

  return json.data;
}