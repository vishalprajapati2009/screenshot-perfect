export function Logo() {
  return (
    <span className="flex items-center gap-3">
      <svg viewBox="8 6 23 28" className="h-8 w-auto shrink-0" aria-hidden="true">
        <path d="M10 8h6v24h-6z" className="fill-foreground" />
        <path d="M18.5 20 28 8h-7.4l-2.1 2.7z" className="fill-foreground" />
        <path d="M18.5 20 28.5 32H21l-2.5-3z" className="fill-signal" />
      </svg>
      <span className="font-display leading-none">
        <span className="block text-[1.0625rem] font-bold tracking-[0.08em]">KRUPAL</span>
        <span className="mt-1 block text-[0.625rem] font-medium tracking-[0.205em] text-muted-foreground">
          ENGINEERING
        </span>
      </span>
    </span>
  );
}
