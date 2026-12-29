import { Infinity as InfinityIcon } from "lucide-react";

export function Brand() {
  return (
    <span className="inline-flex items-center gap-2">
      <InfinityIcon className="size-5 text-primary" strokeWidth={2.4} aria-hidden="true" />
      <span className="text-sm font-medium tracking-tight text-foreground">
        sem recusa
      </span>
    </span>
  );
}
