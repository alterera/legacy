import React from "react";
import LogoSlider from "@/ui/LogoWall";

const logoImgs = [
  { imgUrl: '/assets/brands/brand-1.svg', altText: "React Bits Logo" },
  { imgUrl: '/assets/brands/brand-2.avif', altText: "React Bits Logo" },
  { imgUrl: '/assets/brands/brand-3.avif', altText: "React Bits Logo" },
  { imgUrl: '/assets/brands/brand-4.avif', altText: "React Bits Logo" },
];

const Brands = () => {
  return (
    <div style={{ height: "auto", width: "100%", position: "relative" }}>
      <LogoSlider
        items={logoImgs}
        direction="horizontal"
        pauseOnHover={true}
        size="clamp(8rem, 1rem + 20vmin, 25rem)"
        duration="30s"
        bgColor="#FFFFFF"
        bgAccentColor="#FFFFFF"
      />
    </div>
  );
};

export default Brands;
