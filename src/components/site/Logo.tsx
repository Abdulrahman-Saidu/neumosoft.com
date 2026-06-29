export function LogoMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <div className={`${className} relative grid grid-cols-2 grid-rows-2 gap-[10%]`}>
      <span className="rounded-[22%]" style={{ background: "var(--cyan-glow)" }} />
      <span className="rounded-[22%]" style={{ background: "var(--blue-glow)" }} />
      <span className="rounded-[22%]" style={{ background: "var(--purple-glow)" }} />
      <span className="rounded-[22%]" style={{ background: "var(--pink-glow)" }} />
    </div>
  );
}

export function Logo({ withTagline = false }: { withTagline?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <LogoMark className="h-7 w-7" />
      <div className="flex flex-col leading-none">
        <span className="text-[17px] font-semibold tracking-tight text-foreground">
          Neumosoft
        </span>
        {withTagline && (
          <span className="mt-0.5 text-[10px] tracking-wide text-muted-foreground">
            Let&apos;s build the future…
          </span>
        )}
      </div>
    </div>
  );
}
