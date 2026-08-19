import { useEffect, useState } from "react";

export type CartItem = {
  ref: string;
  name: string;
  imageUrl: string;
  priceCents: number | null;
  quantity: number;
  personalization: string;
  artFileKey: string;
  artFileName: string;
};

const KEY = "houselaser.cart.v1";
const listeners = new Set<(items: CartItem[]) => void>();
let items: CartItem[] = load();

function load(): CartItem[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as CartItem[]) : [];
  } catch {
    return [];
  }
}

function commit(next: CartItem[]) {
  items = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage cheio ou indisponível */
  }
  listeners.forEach((fn) => fn(next));
}

export const cart = {
  get: () => items,
  add(item: CartItem) {
    const index = items.findIndex(
      (i) => i.ref === item.ref && i.personalization === item.personalization,
    );
    if (index >= 0) {
      const next = [...items];
      next[index] = { ...next[index], quantity: next[index].quantity + item.quantity };
      commit(next);
      return;
    }
    commit([...items, item]);
  },
  setQuantity(index: number, quantity: number) {
    const next = [...items];
    if (!next[index]) return;
    next[index] = { ...next[index], quantity: Math.max(1, quantity) };
    commit(next);
  },
  setPersonalization(index: number, personalization: string) {
    const next = [...items];
    if (!next[index]) return;
    next[index] = { ...next[index], personalization };
    commit(next);
  },
  remove(index: number) {
    commit(items.filter((_, i) => i !== index));
  },
  clear() {
    commit([]);
  },
  subscribe(fn: (items: CartItem[]) => void) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },
};

export function useCart() {
  const [state, setState] = useState<CartItem[]>(items);
  useEffect(() => cart.subscribe(setState) as unknown as () => void, []);
  return state;
}

export function cartCount(list: CartItem[]) {
  return list.reduce((sum, item) => sum + item.quantity, 0);
}

export function cartTotalCents(list: CartItem[]) {
  if (list.length === 0 || list.some((i) => i.priceCents === null)) return null;
  return list.reduce((sum, item) => sum + (item.priceCents ?? 0) * item.quantity, 0);
}
