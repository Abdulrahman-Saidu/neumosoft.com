import logoAsset from "@/assets/logo1.png";

export function LogoMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <div
      className={className}
      role="img"
      aria-label="Neumosoft mark"
      style={{
        backgroundImage: `url(${logoAsset})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "auto 100%",
        backgroundPosition: "left center",
        aspectRatio: "1 / 1",
      }}
    />
  );
}

export function Logo({ withTagline = false }: { withTagline?: boolean }) {
  return (
    <div className="flex items-center">
      <img
        src={logoAsset}
        alt="Neumosoft"
        className={withTagline ? "h-10 w-auto sm:h-12" : "h-11.5 w-auto sm:h-15"}
        draggable={false}
      />
    </div>
  );
}