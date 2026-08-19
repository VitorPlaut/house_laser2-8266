import { useQuery } from "@tanstack/react-query";
import { orpc } from "../lib/api";

export function useTestimonials() {
  return useQuery(orpc.testimonials.list.queryOptions({ staleTime: 300_000 }));
}
