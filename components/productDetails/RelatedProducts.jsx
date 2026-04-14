"use client";
import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import ProductCard1 from "../productCards/ProductCard1";
import { fetchProducts } from "@/lib/api";
export default function RelatedProducts({
  collection = "All",
  category = "All",
}) {
  const [products, setProducts] = useState([]);
  const [loading, setloading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      setloading(true);
      try {
        const res = await fetchProducts(
          null,
          null,
          collection !== "All" ? collection : null,
          category !== "All" ? category : null,
          null,
          null,
          1,
          4
        );

        if (res.success) {
          const filteredProducts = res.data.map((product) => ({
            ...product,
            price: parseFloat(product.price || 0),
            discount: parseFloat(product.discount || 0),
            FilterBrands: product.brand ? [product.brand] : [],
            filterColor: product.colors
              ? product.colors.map((c) => c.name || "")
              : [],
            filterSizes: product.sizes
              ? product.sizes.map((s) => s.name || "")
              : [],
            inStock: product.inStock ?? true,
          }));
          setProducts(filteredProducts);
        }
      } catch (e) {
        console.error("Error Loading related products:", e);
      } finally {
        setloading(false);
      }
    };
    loadProducts();
  }, [collection, category]);
  return (
    <section className="flat-spacing pt-0">
      <div className="container flat-animate-tab">
        <ul
          className="tab-product justify-content-sm-center wow fadeInUp"
          data-wow-delay="0s"
          role="tablist"
        >
          <li className="nav-tab-item" role="presentation">
            <a href="#ralatedProducts" className="active" data-bs-toggle="tab">
              Ralated Products
            </a>
          </li>
        </ul>
        <div className="tab-content">
          <div
            className="tab-pane active show"
            id="ralatedProducts"
            role="tabpanel"
          >
            {loading ? (
              <p>Loading...</p>
            ) : (
              <Swiper
                className="swiper tf-sw-latest"
                dir="ltr"
                spaceBetween={15}
                breakpoints={{
                  0: { slidesPerView: 2, spaceBetween: 15 },

                  768: { slidesPerView: 3, spaceBetween: 30 },
                  1200: { slidesPerView: 4, spaceBetween: 30 },
                }}
                modules={[Pagination]}
                pagination={{
                  clickable: true,
                  el: ".spd4",
                }}
              >
                {products.slice(0, 4).map((product, i) => (
                  <SwiperSlide key={i} className="swiper-slide">
                    <ProductCard1 product={product} />
                  </SwiperSlide>
                ))}

                <div className="sw-pagination-latest spd4  sw-dots type-circle justify-content-center" />
              </Swiper>
            )}
          </div>
          <div className="tab-pane" id="recentlyViewed" role="tabpanel">
            <Swiper
              className="swiper tf-sw-latest"
              dir="ltr"
              spaceBetween={15}
              breakpoints={{
                0: { slidesPerView: 2, spaceBetween: 15 },

                768: { slidesPerView: 3, spaceBetween: 30 },
                1200: { slidesPerView: 4, spaceBetween: 30 },
              }}
              modules={[Pagination]}
              pagination={{
                clickable: true,
                el: ".spd5",
              }}
            >
              {products.slice(4).map((product, i) => (
                <SwiperSlide key={i} className="swiper-slide">
                  <ProductCard1 product={product} />
                </SwiperSlide>
              ))}

              <div className="sw-pagination-latest spd5  sw-dots type-circle justify-content-center" />
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
}
