"use client";

import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import Image from "next/image";
import Link from "next/link";
import { Navigation, Pagination } from "swiper/modules";
import { getImageUrl } from "@/utlis/imageUrlUtils";
import { fetchCollections } from "@/lib/api";

export default function Collections() {
  const [collections, setCollections] = useState([]);
  const [error, setError]= useState(null);

  useEffect(() => {
    const LoadCollections = async () => {
      try {
        const response = await fetchCollections();

        if(response.success){
          setCollections(response.data);
        }else{
          setError(response.message);
        }
      } catch (error) {
        console.error("Failed to fetch collections:", error);
      }
    };

    LoadCollections();
  }, []);

  return (
    <section className="flat-spacing-2">
      <div className="container">
        <div className="heading-section-2 wow fadeInUp">
          <h3>Collections</h3>
          <Link href={`/shop-collection`} className="btn-line">
            View All Collection
          </Link>
        </div>
        <div
          className="flat-collection-circle wow fadeInUp"
          data-wow-delay="0.1s"
        >
          <Swiper
            dir="ltr"
            slidesPerView={10}
            spaceBetween={20}
            breakpoints={{
              1200: { slidesPerView: 10, spaceBetween: 20 },
              1000: { slidesPerView: 6, spaceBetween: 20 },
              768: { slidesPerView: 5, spaceBetween: 20 },
              480: { slidesPerView: 4, spaceBetween: 15 },
              0: { slidesPerView: 3, spaceBetween: 15 },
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
            {collections.map((collections, index) => {

              const imageUrl = getImageUrl(collections.image_url);

              const altText = collections.name || "Collection Image";
              const title = collections.name || "Untitled";
              const season =
                collections.seasons?.year_name || "Season not available";
              const linkUrl = `/shop-collection/${collections.slug}`;

              return (
                <SwiperSlide key={index}>
                  <div className="collection-circle hover-img">
                    <Link href={linkUrl} className="img-style">
                      {imageUrl ? (
                        <Image
                          className="lazyload"
                          src={imageUrl}
                          alt={altText}
                          width={363}
                          height={363}
                        />
                      ) : (
                        <div
                          style={{
                            width: 363,
                            height: 363,
                            backgroundColor: "#eee",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "0.875rem",
                            color: "#999",
                          }}
                        >
                          No Image
                        </div>
                      )}
                    </Link>
                    <div className="collection-content text-center">
                      <div>
                        <Link href={linkUrl} className="cls-title">
                          <p className="text fw-bold">{title}</p>
                          <i className="icon icon-arrowUpRight" />
                        </Link>
                      </div>
                      <div className="count text-secondary">{season}</div>
                    </div>
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>
          <div className="d-flex d-lg-none sw-pagination-collection sw-dots type-circle justify-content-center spd54" />
          <div className="nav-prev-collection d-none d-lg-flex nav-sw style-line nav-sw-left snbp12">
            <i className="icon icon-arrLeft" />
          </div>
          <div className="nav-next-collection d-none d-lg-flex nav-sw style-line nav-sw-right snbn12">
            <i className="icon icon-arrRight" />
          </div>
        </div>
        {error && <div className="text-danger text-center mt-3">{error}</div>}
      </div>
    </section>
  );
}
