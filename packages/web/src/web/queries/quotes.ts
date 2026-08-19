import { useMutation, useQuery } from "@tanstack/react-query";
import { orpc } from "../lib/api";

export function useCreateQuote() {
  return useMutation(orpc.quotes.create.mutationOptions());
}

export function useQuote(code: string) {
  return useQuery(
    orpc.quotes.byCode.queryOptions({ input: { code }, enabled: Boolean(code), retry: false }),
  );
}

export function usePayQuote() {
  return useMutation(orpc.quotes.pay.mutationOptions());
}

export function useSendMessage() {
  return useMutation(orpc.messages.create.mutationOptions());
}

export function usePresignUpload() {
  return useMutation(orpc.upload.presign.mutationOptions());
}
