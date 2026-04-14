"use client";

import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import React, { useEffect, useState } from "react";

export default function ShopCategories2() {
  const [collections, setCollections] = useState([]);

  useEffect(() => {
    const fetchCollections = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}seasons`);
        const data = await res.json();
        // Flatten collections from all seasons
        const allCollections = data.flatMap((season) =>
          (season.collections || []).map((collection) => ({
            ...collection,
            brandName: season.brands?.name,
            seasonName: season.fullname,
          }))
        );
        setCollections(allCollections);
      } catch (error) {
        console.error("Error fetching collections:", error);
      }
    };

    fetchCollections();
  }, []);

  return (
    <section className="flat-spacing">
      <div className="container">
        <Swiper
          dir="ltr"
          spaceBetween={15}
          className="swiper tf-sw-categories"
          breakpoints={{
            0: { slidesPerView: 2, spaceBetween: 15 },
            568: { slidesPerView: 3, spaceBetween: 20 },
            968: { slidesPerView: 4, spaceBetween: 20 },
            1224: { slidesPerView: 5, spaceBetween: 20 },
          }}
        >
          {collections.map((item, index) => {
            const imageUrl = item.image_url
              ? `${process.env.NEXT_PUBLIC_STORAGE_BASE_URL}${item.image_url}`
              : null;

            return (
              <SwiperSlide key={index}>
                <div className="collection-position-2 hover-img">
                  <Link className="img-style" href={`/shop-collection/${item.slug}`}>
                    {imageUrl ? (
                      <Image
                        className="lazyload"
                        src={imageUrl}
                        alt={item.name}
                        width={363}
                        height={483}
                      />
                    ) : (
                      <div
                        style={{
                          width: "100%",
                          height: "483px",
                          backgroundColor: "#f0f0f0",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        No Image
                      </div>
                    )}
                  </Link>
                  <div className="content">
                    <Link href={`/shop-collection/${item.slug}`} className="cls-btn">
                      <h6 className="text">
                        {item.brandName || "Brand"} – {item.seasonName || "Season"}
                      </h6>
                      <i className="icon icon-arrowUpRight" />
                    </Link>
                  </div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </section>
  );
}
