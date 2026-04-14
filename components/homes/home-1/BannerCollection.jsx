"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { fetchSeasons } from "@/lib/api";
import { getImageUrl } from "@/utlis/imageUrlUtils";

export default function BannerCollection() {
  const [seasons, setSeasons] = useState([]);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadSeasons = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const response = await fetchSeasons();

        if (response.success) {
          setSeasons(response.data);
        } else {
          setError(response.message);
          setSeasons([]);
        }
      } catch (error) {
        setError("Failed to load Seasons");
        setSeasons([]);
      } finally {
        setIsLoading(false);
      }
    };

    loadSeasons();
  }, []);

  return (
    <section className="py-5">
      <div className="container">
        <div className="text-center mb-5">
          <h3 className="mb-3">Seasons</h3>
        </div>

        <div className="row g-4">
          {seasons.map((season) => (
            <div
              key={season.id}
              className="col-12 col-md-6 d-flex justify-content-center"
            >
              <div
                className="position-relative w-100 rounded overflow-hidden shadow"
                style={{ aspectRatio: "1 / 1", maxWidth: "600px" }}
              >
                
                <Link
                  href={`/shop-collection?brand=${season.brand}&season=${season.id}`}
                  className="d-block"
                  style={{ zIndex: 1 }}
                >
                  <Image
                    alt={season.name}
                    src={getImageUrl(season.image_url)}
                    width={600}
                    height={600}
                    className="w-100 h-auto object-fit-cover"
                    style={{ position: "relative", zIndex: 1 }}
                  />
                </Link>

                
                <div className="position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-end text-center">
                  <div
                    className="w-100 p-2 p-md-3"
                    style={{
                      backgroundColor: "rgba(255,255,255,0.5)",
                      zIndex: 2,
                      position: "relative",
                    }}
                  >
                    <h5 className="text-black mb-1 title wow fadeInUp">
                      {season.name} Collection
                    </h5>
                    <p className="small text-black desc wow fadeInUp mb-1">
                      Shop for special occasions from {season.name}
                    </p>

                    
                    <Link
                      href={`/shop-collection?brand=${season.brand}&season=${season.id}`}
                      className="btn-line"
                    >
                      Shop Now
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        
        {error && <div className="text-danger text-center mt-3">{error}</div>}
        {isLoading && <div className="text-center mt-3">Loading...</div>}
      </div>
    </section>
  );
}
