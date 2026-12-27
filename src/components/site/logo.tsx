import { cn } from "@/lib/utils";

/** Selo da marca: escudo vermelho com chama amarela, nas cores do logo do restaurante. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={cn("size-10", className)} aria-hidden="true">
      <path
        d="M32 3 57 11v21c0 15-10.5 24.5-25 29C17.5 56.5 7 47 7 32V11z"
        className="fill-primary stroke-accent"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M33 14c1 7 9 10 9 20a10 10 0 0 1-20 0c0-5 3-8 5-10 0 4 2 5 3 5 1-5 0-10 3-15z"
        className="fill-accent"
      />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <LogoMark className="shrink-0" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[0.7rem] uppercase tracking-[0.32em] text-muted-foreground">
          Varandão do
        </span>
        <span className="font-display text-2xl uppercase tracking-wide text-accent">Gordinho</span>
      </span>
    </span>
  );
}
