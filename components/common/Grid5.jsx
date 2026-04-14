"use client";

import Image from "next/image";
import { useContextElement } from "@/context/Context";
import { getImageUrl } from "@/utlis/imageUrlUtils";
export default function Grid5({ firstItem, activeColor, setActiveColor }) {
  const { quickViewItem } = useContextElement();

  if (!quickViewItem) {
    return null;
  }

  return (
    <div className="tf-product-media-sticky">
      <div className="tf-product-media-main p-2">
        <div className="list-product-image">
            <div className="image-item">
              <Image
                src={getImageUrl(quickViewItem.large_image_url)}
                alt={quickViewItem.name}
                width={600}
                height={800}
                onError={(e) => {
                  e.currentTarget.src = "/images/logo/logo.webp";
                }}
              />
            </div>
        </div>
      </div>
    </div>
  );
}