"use client";
import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import Image from "next/image";

import "swiper/css";
import Link from "next/link";

export default function ShopGram() {
  const [seasonProducts, setSeasonProducts] = useState([]);
  const [loadingSeasons, setLoadingSeasons] = useState(true);
  const [selectedSeason, setSelectedSeason] = useState(null);
  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(false);

  useEffect(() => {
    const fetchSeasons = async () => {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}seasons`
        );
        if (!res.ok) {
      throw new Error(`Failed to fetch seasons, status: ${res.status}`);
    }
        const data = await res.json();
        const baseUrl = `${process.env.NEXT_PUBLIC_STORAGE_BASE_URL}`;

        const seasons = data.map((item, index) => ({
          id: item.id,
          name: item.name,
          imgSrc: baseUrl + item.image_url,
          delay: `${index * 0.1}s`,
        }));
        setSeasonProducts(seasons);

        if (seasons.length > 0) setSelectedSeason(seasons[0]);
      } catch (error) {
        console.error("Error fetching seasons: ", error);
      } finally {
        setLoadingSeasons(false);
      }
    };

    fetchSeasons();
  }, []);

  useEffect(() => {
    if (!selectedSeason) return;

    const fetchProductsForSeason = async () => {
      setLoadingProducts(true);
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}products?season_id=${selectedSeason.id}`
        );
        const data = await res.json();

        setProducts(data);
      } catch (error) {
        console.error("Error fetching products for season: ", error);
      } finally {
        setLoadingProducts(false);
      }
    };

    fetchProductsForSeason();
  }, [selectedSeason]);

  if (loadingSeasons) {
    return <p className="text-center">Loading Seasons...</p>;
  }

  return (
    <section>
      <div className="heading-section text-center wow fadeInUp">
        <h3 className="heading">Shop By Seasons</h3>
        <p className="subheading text-secondary">
          Elevate your wardrobe with fresh finds today!
        </p>
      </div>

      <Swiper
        dir="ltr"
        className="swiper tf-sw-shop-gallery"
        spaceBetween={0}
        slidesPerView={Math.min(seasonProducts.length, 2)}
        breakpoints={{
          640: { slidesPerView: Math.min(seasonProducts.length, 2) },
          768: { slidesPerView: Math.min(seasonProducts.length, 3) },
          1200: { slidesPerView: seasonProducts.length },
        }}
      >
        {seasonProducts.map((season) => (
          <SwiperSlide
            key={season.id}
            className="swiper-slide">
            <Link href={`/seasons/${season.id}`}>
  <div
    className="gallery-item rounded-0 hover-overlay hover-img wow fadeInUp"
    data-wow-delay={season.delay}
  >

      
              <div className="img-style">
                {season.imgSrc && (
                  <Image
                    className="lazyload img-hover"
                    alt={`${season.name} image`}
                    src={season.imgSrc}
                    width={640}
                    height={640}
                  />
                )}
              </div>
              <div className="box-icon hover-tooltip">
                <span className="icon icon-eye" />
                <span className="tooltip">View {season.name} Products</span>
              </div>
            </div> 
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
