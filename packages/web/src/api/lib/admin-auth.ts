import { createHash } from "node:crypto";
import { ORPCError } from "@orpc/server";

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "houselaser2026";
const SECRET = process.env.BETTER_AUTH_SECRET || "house-laser-secret";

/** Token estável derivado da senha — permite sessão sem tabela de sessões. */
export function adminToken(password: string) {
  return createHash("sha256").update(`${password}::${SECRET}`).digest("hex");
}

export function isValidPassword(password: string) {
  return password === ADMIN_PASSWORD;
}

export function assertAdmin(token: string | undefined) {
  if (!token || token !== adminToken(ADMIN_PASSWORD)) {
    throw new ORPCError("UNAUTHORIZED", { message: "Acesso restrito. Faça login novamente." });
  }
}
