import logoAsset from "@/assets/neumosoft-logo.png.asset.json";

export function LogoMark({ className = "h-7 w-7" }: { className?: string }) {
  // Crop just the mark from the wordmark image (left ~23% of the source).
  return (
    <div
      className={className}
      role="img"
      aria-label="Neumosoft mark"
      style={{
        backgroundImage: `url(${logoAsset.url})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "auto 100%",
        backgroundPosition: "left center",
        aspectRatio: "1 / 1",
      }}
    />
  );
}

export function Logo({ withTagline = false }: { withTagline?: boolean }) {
  // Use the full wordmark PNG so the brand reads exactly as supplied.
  return (
    <div className="flex items-center">
      <img
        src={logoAsset.url}
        alt="Neumosoft"
        className={withTagline ? "h-10 w-auto sm:h-12" : "h-7 w-auto sm:h-8"}
        draggable={false}
      />
    </div>
  );
}
