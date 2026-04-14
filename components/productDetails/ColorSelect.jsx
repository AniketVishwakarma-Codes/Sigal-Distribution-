import React from "react";
import Image from "next/image";
import { getImageUrl } from "@/utlis/imageUrlUtils";
export default function ColorSelect({ colors, selectedColorId, setSelectedColorId }) {
  if (!colors || colors.length === 0) return null;

  const getSafeImage = (img) => {
    if (img && img.trim() !== "") {
      return getImageUrl(img);
    }
    return "/images/logo/logo.webp";
  };

  return (
    <div className="color-select">
      <div className="title mb_12">Color:</div>
      <ul className="list-color-product">
        {colors.map((color) => (
          <li
            key={color.id}
            className={`list-color-item color-swatch ${
              selectedColorId === color.id ? "active" : ""
            }`}
            onClick={() => setSelectedColorId(color.id)}
          >
            <span className="tooltip">{color.name}</span>
            <Image
              className="swatch-image"
              src={getSafeImage(color.image_url)}
              alt={color.name}
              width={30}
              height={30}
              onError={(e) => {
                e.currentTarget.src = "/images/logo/favicon.png";
              }}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}