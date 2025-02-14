import React from "react";
import LogoSlider from "@/ui/LogoWall";

// ✅ Explicitly define the type
interface LogoItem {
  imgUrl: string;
  altText: string;
}

const logoImgs: LogoItem[] = [
  { imgUrl: "/assets/brands/brand-1.svg", altText: "Brand 1" },
  { imgUrl: "/assets/brands/brand-2.avif", altText: "Brand 2" },
  { imgUrl: "/assets/brands/brand-3.avif", altText: "Brand 3" },
  { imgUrl: "/assets/brands/brand-4.avif", altText: "Brand 4" },
];

const Brands = () => {
  return (
    <div style={{ height: "max-content", width: "100%", position: "relative" }}>
      <LogoSlider
        items={logoImgs} // ✅ Type now correctly recognized
        direction="horizontal"
        pauseOnHover={true}
        size="clamp(8rem, 1rem + 20vmin, 25rem)"
        duration="30s"
        bgColor="#FFFFFF00"
        bgAccentColor="#FFFFFF00"
      />
    </div>
  );
};

export default Brands;
