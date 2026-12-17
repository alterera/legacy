import Image from "next/image";
import { mediaUrl } from "@/lib/media";
import { cn } from "@/lib/utils";

/**
 * 3D icons from Microsoft Fluent Emoji (MIT licence), stored at
 * /assets/icons/3d/<name>.png and served from R2 like all media.
 * Decorative: always pair one with a visible text label.
 */

export const ICONS_3D = [
  "robot", "laptop", "globe", "mobile", "cloud", "office", "memo", "envelope",
  "computer", "graduation-cap", "truck", "stethoscope", "bank", "shopping-bags",
  "magnifier", "gear", "document", "puzzle", "chart", "lock", "rocket", "bolt",
] as const;
export type Icon3DName = (typeof ICONS_3D)[number];

/** Tile behind the icon. "none" shows the icon on its own. */
export type Icon3DTone = "none" | "light" | "dark" | "green";
type Size = "sm" | "md" | "lg" | "xl";

const sizes: Record<Size, { box: string; img: number; pad: string; radius: string }> = {
  sm: { box: "size-10", img: 26, pad: "p-[7px]", radius: "rounded-xl" },
  md: { box: "size-12", img: 32, pad: "p-2", radius: "rounded-[14px]" },
  lg: { box: "size-16", img: 44, pad: "p-2.5", radius: "rounded-[18px]" },
  xl: { box: "size-24", img: 64, pad: "p-4", radius: "rounded-[26px]" },
};

const tiles: Record<Exclude<Icon3DTone, "none">, string> = {
  light:
    "bg-gradient-to-b from-white to-slate-100 shadow-[inset_0_1px_0_rgb(255_255_255),0_1px_2px_rgb(11_17_41/0.08),0_8px_20px_-12px_rgb(11_17_41/0.35)] ring-1 ring-slate-200/80",
  dark: "bg-gradient-to-b from-white/[0.14] to-white/[0.04] ring-1 ring-white/15 shadow-[inset_0_1px_0_rgb(255_255_255/0.15)]",
  green:
    "bg-gradient-to-b from-[#e9fbef] to-[#c8f3d6] ring-1 ring-[#44d975]/40 shadow-[inset_0_1px_0_rgb(255_255_255),0_10px_24px_-12px_rgb(68_217_117/0.7)]",
};

interface Icon3DProps {
  name: Icon3DName;
  size?: Size;
  tone?: Icon3DTone;
  className?: string;
  /** Lift slightly when an ancestor with the `group` class is hovered. */
  interactive?: boolean;
  priority?: boolean;
}

export function Icon3D({
  name,
  size = "md",
  tone = "light",
  className,
  interactive = true,
  priority = false,
}: Icon3DProps) {
  const s = sizes[size];
  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative inline-grid shrink-0 place-items-center",
        s.box,
        tone !== "none" && [s.pad, s.radius, tiles[tone]],
        interactive &&
          "transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:scale-[1.04]",
        className
      )}
    >
      <Image
        src={mediaUrl(`/assets/icons/3d/${name}.png`)}
        alt=""
        width={s.img * 2}
        height={s.img * 2}
        priority={priority}
        className="size-full object-contain drop-shadow-[0_4px_6px_rgb(11_17_41/0.18)]"
      />
    </span>
  );
}
