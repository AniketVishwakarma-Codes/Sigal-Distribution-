"use client";

import React, { useState, useEffect, useCallback, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import FilterBrands from '@/components/filters/FilterBrands';
import { fetchSeasons, fetchBrands } from '@/lib/api';
import dynamic from "next/dynamic";

const SeasonCard= dynamic(()=> import ("@/components/common/SeasonCard"),{
  suspense: true,
});

export default function SeasonContent({ showFilters = true }) {
  const searchParams = useSearchParams();
  const brandIdFromUrl = searchParams.get('brand') || '';

  const [seasons, setSeasons] = useState([]);
  const [brands, setBrands] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState(brandIdFromUrl);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadBrands = async () => {
      try {
        const response = await fetchBrands();
        if (response.success) {
          setBrands(response.data);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError('Failed to load brands');
      }
    };
    loadBrands();
  }, []);

  useEffect(() => {
    const loadSeasons = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const response = await fetchSeasons(selectedBrand || null);
        if (response.success) {
          setSeasons(response.data);
        } else {
          setError(response.message);
          setSeasons([]);
        }
      } catch (err) {
        setError('Failed to load seasons');
        setSeasons([]);
      } finally {
        setIsLoading(false);
      }
    };
    loadSeasons();
  }, [selectedBrand]);

  

  const handleBrandChange = useCallback((brandId) => {
    setSelectedBrand(brandId);
    const params = new URLSearchParams(searchParams);
    if (brandId) {
      params.set('brand', brandId);
    } else {
      params.delete('brand');
    }
    window.history.pushState({}, '', `${window.location.pathname}?${params}`);
  }, [searchParams]);

  return (
    <section className="flat-spacing">
      <div className="container">
        {showFilters && (
          <div className="row mb-4">
            <div className="col-12 col-md-3">
              <FilterBrands
                selectedBrand={selectedBrand}
                onBrandChange={handleBrandChange}
                brands={brands}
              />
            </div>
          </div>
        )}

        {isLoading ? (
          <div className="text-center">
            <h4>Loading seasons...</h4>
          </div>
        ) : error ? (
          <div className="alert alert-danger">{error}</div>
        ) : seasons.length === 0 ? (
          <p>No seasons available for the selected brand.</p>
        ) : (
          <Suspense fallback={<div className='text-center'>Loading Cards...</div>}>
          <div className="row">
            {seasons.map((season) => (
              <div key={season.id} className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4">
                
                  <SeasonCard
                  season={season}
                  brand={brandIdFromUrl ? { id: brandIdFromUrl } : null}
                  linkBaseUrl="/shop-collection"
                  titleKey="fullname"
                  imageHeight={360}
                />
               
              </div>
            ))}
          </div>
          </Suspense>
        )}
      </div>
    </section>
  );
}
