import { TypedDocumentNode } from "@graphql-typed-document-node/core";
import { print } from "graphql";

const GRAPHQL_ENDPOINT = process.env.NEXT_PUBLIC_GRAPHQL_API || "http://localhost:4000/graphql";

export async function fetchGraphQL<TResult, TVariables>(
  document: TypedDocumentNode<TResult, TVariables>,
  variables?: TVariables,
  options?: RequestInit & { next?: NextFetchRequestConfig } 
): Promise<TResult> {
  
  const response = await fetch(GRAPHQL_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
    body: JSON.stringify({
      query: print(document),
      variables,
    }),
    
  });

  const json = await response.json();

  console.log(json);
  
    
  if (!response.ok) {
      console.error("❌ Error GraphQL Detallado:", JSON.stringify(json, null, 2));
      const errorMessage = json.errors?.[0]?.message || response.statusText;
      throw new Error(`Error GraphQL (${response.status}): ${errorMessage}`);
    }

    if (json.errors) {
      console.error("❌ Error GraphQL Ejecución:", json.errors);
      throw new Error(json.errors[0].message);
    }
  return json.data;
}