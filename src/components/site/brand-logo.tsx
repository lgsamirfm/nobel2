/**
 * BrandLogo — the نوین logo used in the header and footer.
 *
 * ─────────────────────────────────────────────────────────────
 *  HOW TO CHANGE THE LOGO IMAGE (svg / png / jpg / webp)
 * ─────────────────────────────────────────────────────────────
 *  Edit the `LOGO` config just below. Two ways to swap:
 *
 *  Option A — change the path:
 *    LOGO.src = "/images/my-new-logo.png"
 *    (drop the file into the /public folder, e.g. /public/images/my-new-logo.png)
 *
 *  Option B — keep the path, overwrite the file:
 *    Just replace /public/favicon.svg with your own file (same name).
 *
 *  Works with any format: .svg, .png, .jpg, .webp, .gif.
 *  Adjust LOGO.width / LOGO.height / LOGO.alt as needed.
 * ─────────────────────────────────────────────────────────────
 */

export const LOGO = {
  src: "/favicon.svg",
  alt: "نوبل",
  width: 40,
  height: 40,
  className: "rounded-xl", // optional extra classes on the logo image
};

interface BrandLogoProps {
  className?: string;
  /** Wordmark color: "dark" (default) follows theme text; "light" forces cream text for dark backgrounds */
  variant?: "dark" | "light";
  showTagline?: boolean;
}

export function BrandLogo({ className = "", variant = "dark", showTagline = true }: BrandLogoProps) {
  const main = variant === "light" ? "text-cream" : "text-foreground";
  const sub = variant === "light" ? "text-cream/70" : "text-muted-foreground";

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <img
        src={LOGO.src}
        alt={LOGO.alt}
        width={LOGO.width}
        height={LOGO.height}
        className={`h-9 w-9 shrink-0 object-contain ${LOGO.className ?? ""}`}
        // Keyed by src so swapping the file at runtime re-renders correctly
        draggable={false}
      />
      <span className="flex flex-col leading-none">
        <span className={`font-serif text-2xl font-semibold tracking-wide ${main}`}>نوبل</span>
        {showTagline && (
          <span className={`mt-0.5 text-[10px] font-medium uppercase tracking-[0.32em] ${sub}`}>
            noble Beauty
          </span>
        )}
      </span>
    </span>
  );
}
