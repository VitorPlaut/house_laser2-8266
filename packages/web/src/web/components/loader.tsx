import { Loader2 } from "lucide-react";

export function Loader({ label = "Carregando..." }: { label?: string }) {
  return (
    <div className="flex items-center justify-center gap-3 py-20 text-sm text-muted">
      <Loader2 className="size-4 animate-spin text-gold" />
      {label}
    </div>
  );
}

export function CardSkeleton() {
  return (
    <div className="card overflow-hidden">
      <div className="aspect-square animate-pulse bg-ink-3/60" />
      <div className="space-y-3 p-5">
        <div className="h-3.5 w-4/5 animate-pulse rounded bg-ink-3/60" />
        <div className="h-3 w-2/5 animate-pulse rounded bg-ink-3/60" />
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
      {Array.from({ length: count }).map((_, index) => (
        <CardSkeleton key={index} />
      ))}
    </div>
  );
}
