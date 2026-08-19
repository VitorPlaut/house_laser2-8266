import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { orpc } from "../lib/api";

const TOKEN_KEY = "houselaser.admin.token";

export function getAdminToken() {
  try {
    return localStorage.getItem(TOKEN_KEY) ?? "";
  } catch {
    return "";
  }
}

export function setAdminToken(token: string) {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch {
    /* storage indisponível */
  }
}

export function useAdminLogin() {
  return useMutation(orpc.admin.login.mutationOptions());
}

export function useAdminCheck(token: string) {
  return useQuery(
    orpc.admin.check.queryOptions({
      input: { token },
      enabled: Boolean(token),
      retry: false,
    }),
  );
}

export function useAdminOverview(token: string) {
  return useQuery(
    orpc.admin.overview.queryOptions({ input: { token }, enabled: Boolean(token), retry: false }),
  );
}

export function useAdminProducts(token: string) {
  return useQuery(
    orpc.admin.products.queryOptions({ input: { token }, enabled: Boolean(token), retry: false }),
  );
}

export function useAdminQuotes(token: string) {
  return useQuery(
    orpc.admin.quotes.queryOptions({ input: { token }, enabled: Boolean(token), retry: false }),
  );
}

export function useAdminTestimonials(token: string) {
  return useQuery(
    orpc.admin.testimonials.queryOptions({ input: { token }, enabled: Boolean(token), retry: false }),
  );
}

export function useAdminMessages(token: string) {
  return useQuery(
    orpc.admin.messages.queryOptions({ input: { token }, enabled: Boolean(token), retry: false }),
  );
}

/** Invalida todas as consultas do admin após uma mutação. */
export function useAdminRefresh() {
  const queryClient = useQueryClient();
  return () => {
    void queryClient.invalidateQueries({ queryKey: orpc.admin.key() });
    void queryClient.invalidateQueries({ queryKey: orpc.products.key() });
    void queryClient.invalidateQueries({ queryKey: orpc.testimonials.key() });
  };
}

export function useSaveProduct() {
  return useMutation(orpc.admin.saveProduct.mutationOptions());
}

export function useSetPrice() {
  return useMutation(orpc.admin.setPrice.mutationOptions());
}

export function useDeleteProduct() {
  return useMutation(orpc.admin.deleteProduct.mutationOptions());
}

export function useUpdateQuote() {
  return useMutation(orpc.admin.updateQuote.mutationOptions());
}

export function useCreatePaymentLink() {
  return useMutation(orpc.admin.createPaymentLink.mutationOptions());
}

export function useSaveTestimonial() {
  return useMutation(orpc.admin.saveTestimonial.mutationOptions());
}

export function useDeleteTestimonial() {
  return useMutation(orpc.admin.deleteTestimonial.mutationOptions());
}

export function useMarkMessage() {
  return useMutation(orpc.admin.markMessage.mutationOptions());
}
