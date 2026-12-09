import Image from "next/image";
import { site } from "@/data/site";

type Props = {
  /** light = header chiaro (NRS scuro); dark = footer scuro (NRS chiaro) */
  variant?: "light" | "dark";
  compact?: boolean;
  layout?: "horizontal" | "vertical";
};

/** Logo ufficiale sempre su PNG trasparente (v2 senza placca grigia) */
export const LOGO_SRC = "/brand/nrs-logo-v2.png";
export const LOGO_SRC_DARK = "/brand/nrs-logo-v2-dark.png";

/**
 * Logo ufficiale NRS Acustica HoReCa — sfondo sempre trasparente.
 * Non modificare file o aspetto del logo (solo scala responsive).
 */
export function Logo({ variant = "light", compact = true }: Props) {
  const src = variant === "dark" ? LOGO_SRC_DARK : LOGO_SRC;

  return (
    <a
      href="/"
      className="group inline-flex shrink-0 cursor-pointer items-center bg-transparent"
      aria-label={`${site.name} — home`}
    >
      <Image
        src={src}
        alt="NRS Acustica HoReCa"
        width={compact ? 148 : 220}
        height={Math.round((compact ? 148 : 220) * (178 / 344))}
        className={`pointer-events-none bg-transparent object-contain object-left ${
          compact ? "h-auto w-[108px] sm:w-[128px] md:w-[148px]" : "h-auto w-[180px] md:w-[220px]"
        }`}
        sizes={compact ? "(max-width: 640px) 108px, (max-width: 768px) 128px, 148px" : "220px"}
        priority
      />
    </a>
  );
}
