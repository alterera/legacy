"use client";

import { useState } from "react";

// ✅ Define the type for the items prop
interface LogoItem {
  imgUrl: string;
  altText: string;
}

interface LogoWallProps {
  items: LogoItem[]; // ✅ Ensure TypeScript recognizes items as an array of LogoItem objects
  direction?: "horizontal" | "vertical";
  pauseOnHover?: boolean;
  size?: string;
  duration?: string;
  textColor?: string;
  bgColor?: string;
  bgAccentColor?: string;
}

const LogoWall: React.FC<LogoWallProps> = ({
  items = [], // ✅ Default empty array to avoid undefined issues
  direction = "horizontal",
  pauseOnHover = false,
  size = "clamp(8rem, 1rem + 30vmin, 25rem)",
  duration = "60s",
  textColor = "#ffffff",
  bgColor = "#060606",
  bgAccentColor = "#111111",
}) => {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <article
      className="flex flex-col gap-[calc(var(--size)/14)] mx-auto max-w-full p-[20px_10px]"
      style={{
        ["--size" as any]: size,
        ["--duration" as any]: duration,
        ["--color-text" as any]: textColor,
        ["--color-bg" as any]: bgColor,
        ["--color-bg-accent" as any]: bgAccentColor,
        color: "var(--color-text)",
        backgroundColor: "var(--color-bg)",
      }}
    >
      <div
        className={`relative flex overflow-hidden select-none gap-[calc(var(--size)/14)] justify-start w-full mask-horizontal ${
          direction === "vertical" ? "flex-col h-full mask-vertical" : ""
        } ${isPaused ? "paused" : ""}`}
        onMouseEnter={() => pauseOnHover && setIsPaused(true)}
        onMouseLeave={() => pauseOnHover && setIsPaused(false)}
      >
        {[...Array(2)].map((_, i) => (
          <div
            key={i}
            aria-hidden={i === 1}
            className="flex-shrink-0 flex items-center justify-around gap-[calc(var(--size)/14)] min-w-full animate-scrollX"
          >
            {items.map((item, idx) => (
              <img
                key={`${i}-${idx}`}
                src={item.imgUrl}
                alt={item.altText}
                className="bg-[var(--color-bg-accent)] rounded-md object-contain aspect-video w-[var(--size)] p-[calc(var(--size)/10)]"
              />
            ))}
          </div>
        ))}
      </div>
    </article>
  );
};

export default LogoWall;
