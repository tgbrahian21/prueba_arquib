"use client";

import { HttpLink } from "@apollo/client";
import {
  ApolloClient,
  ApolloNextAppProvider,
  InMemoryCache,
} from "@apollo/client-integration-nextjs";
import type { ReactNode } from "react";
import { BROWSER_GRAPHQL_PATH, SWAPI_GRAPHQL_URL } from "./config";
import { typePolicies } from "./type-policies";

function makeClient() {
  // Durante el SSR no existen URLs relativas: se usa el endpoint absoluto.
  const uri =
    typeof window === "undefined" ? SWAPI_GRAPHQL_URL : BROWSER_GRAPHQL_PATH;

  return new ApolloClient({
    cache: new InMemoryCache({ typePolicies }),
    link: new HttpLink({ uri }),
  });
}

export function ApolloWrapper({ children }: { children: ReactNode }) {
  return (
    <ApolloNextAppProvider makeClient={makeClient}>
      {children}
    </ApolloNextAppProvider>
  );
}
