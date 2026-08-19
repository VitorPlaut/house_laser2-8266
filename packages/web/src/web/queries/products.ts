import { useQuery } from "@tanstack/react-query";
import { orpc } from "../lib/api";

export function useProducts(filters?: { category?: string; search?: string; featuredOnly?: boolean }) {
  return useQuery(orpc.products.list.queryOptions({ input: filters ?? {}, staleTime: 60_000 }));
}

export function useProduct(ref: string) {
  return useQuery(
    orpc.products.byRef.queryOptions({ input: { ref }, staleTime: 60_000, enabled: Boolean(ref) }),
  );
}

export function useCategories() {
  return useQuery(orpc.products.categories.queryOptions({ staleTime: Infinity }));
}
