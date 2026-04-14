"use client";

import React, { useState, useEffect } from 'react';
import { fetchCategoriesByFilters } from '../../lib/api';
import Image from "next/image";
import Link from "next/link";
import { Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { useSearchParams } from 'next/navigation';
import { getImageUrl } from '@/utlis/imageUrlUtils';

export default function ShopCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const searchParams = useSearchParams();
  const brand = searchParams.get('brand') || null;
  const season = searchParams.get('season') || null;
  const collection = searchParams.get('collection') || null;

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const response = await fetchCategoriesByFilters(brand, season, collection);
        if (response.success) {
          setCategories(response.data);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError('Failed to fetch categories');
      } finally {
        setLoading(false);
      }
    };

    loadCategories();
  }, [brand, season, collection]);

  if (loading) {
    return (
      <section className="flat-spacing">
        <div className="container">
          <div>Loading categories...</div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="flat-spacing">
        <div className="container">
          <div>Error: {error}</div>
        </div>
      </section>
    );
  }

  return (
    <section className="flat-spacing-sm">
      <div className="container">
        <Swiper
          dir="ltr"
          slidesPerView={10}
          spaceBetween={20}
          breakpoints={{
            1200: { slidesPerView: 10, spaceBetween: 20 },
            1000: { slidesPerView: 8, spaceBetween: 20 },
            768: { slidesPerView: 6, spaceBetween: 20 },
            480: { slidesPerView: 6, spaceBetween: 15 },
            0: { slidesPerView: 4, spaceBetween: 15 },
          }}
          modules={[Pagination, Navigation]}
          pagination={{
            clickable: true,
            el: ".spd54",
          }}
          navigation={{
            prevEl: ".snbp12",
            nextEl: ".snbn12",
          }}
        >
          {categories.map((category) => {
            const imageUrl = getImageUrl(category.image_url) || "/images/logo/logo.webp";
            const altText = category.name || "Category Image";

            return (
              <SwiperSlide key={category.id}>
                <div className="collection-circle hover-img">
                  <Link
                    href={`/shop?brand=${brand || ''}&season=${season || ''}&collection=${collection || ''}&category=${category.id}`}
                    className="img-style"
                  >
                    <div className="image-wrapper border-2 border-solid border-red-500 hover:border-opacity-0 transition-all duration-300">
                      <Image
                        className="lazyload w-[75px] h-[75px]"
                        src={imageUrl}
                        alt={altText}
                        width={75}
                        height={75}
                        loading="lazy"
                      />
                    </div>
                  </Link>
                  <div className="collection-content text-center">
                    <div>
                      <Link
                        href={`/shop?brand=${brand || ''}&season=${season || ''}&collection=${collection || ''}&category=${category.id}`}
                        className="cls-title"
                      >
                        <p className="text display-10">{category.name}</p>
                      </Link>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
        <div className="d-flex d-lg-none sw-pagination-collection sw-dots type-circle justify-content-center spd54" />
      </div>
    </section>
  );
}