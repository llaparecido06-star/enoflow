import { cn } from "@/lib/utils";

/** Marca da taça na mesa; o ponto dourado é o cliente que fica. Tamanho pelo font-size, cor pelo color. */
export default function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-[0.3em] font-['Bodoni_Moda'] font-semibold leading-none", className)}>
      <svg viewBox="-36 -36 72 72" className="h-[1.2em] w-[1.2em]" aria-hidden="true">
        <path d="M17.4 -24.8A30.3 30.3 0 1 0 29.2 -8" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" />
        <circle cx="25.5" cy="-18.5" r="5" fill="#d0a052" />
      </svg>
      EnoFlow
    </span>
  );
}
