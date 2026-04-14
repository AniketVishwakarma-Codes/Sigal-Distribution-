'use client';

import { useSearchParams } from 'next/navigation';
import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import FilterBrands from '@/components/filters/FilterBrands';
import FilterSeasons from '@/components/filters/FilterSeasons';
import { fetchBrands, fetchSeasons } from '@/lib/api';
import { useRouter } from 'next/navigation';
import { getImageUrl } from '@/utlis/imageUrlUtils';

export default function ShopCollectionContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialSeasonId = searchParams.get('season') || '';
  const initialBrandId = searchParams.get('brand') || '';

  const [collections, setCollections] = useState([]);
  const [brands, setBrands] = useState([]);
  const [seasons, setSeasons] = useState([]);

  const [selectedSeason, setSelectedSeason] = useState(initialSeasonId);
  const [selectedBrand, setSelectedBrand] = useState(initialBrandId);

  const [brandsLoading, setBrandsLoading] = useState(false);
  const [seasonsLoading, setSeasonsLoading] = useState(false);

  useEffect(() => {
    const fetchInitialFilters = async () => {
      setBrandsLoading(true);
      setSeasonsLoading(true);

      const [brandsRes, seasonsRes] = await Promise.all([
        fetchBrands(null),
        fetchSeasons(null),
      ]);

      if (brandsRes.success) setBrands(brandsRes.data);
      if (seasonsRes.success) setSeasons(seasonsRes.data);

      setBrandsLoading(false);
      setSeasonsLoading(false);
    };

    fetchInitialFilters();
  }, []);

  const handleBrandChange = useCallback(
    async (brandId) => {
      setSelectedBrand(brandId);
      setSeasonsLoading(true);

      const seasonsRes = await fetchSeasons(brandId || null);
      if (seasonsRes.success) {
        setSeasons(seasonsRes.data);

        const selectedSeasonExists = seasonsRes.data.some(
          (season) => season.id == selectedSeason
        );

        if (!selectedSeasonExists) {
          setSelectedSeason('All');

          const newQuery = new URLSearchParams(window.location.search);
          newQuery.set('brand', brandId);
          newQuery.delete('season');

          router.replace(`/shop-collection?${newQuery.toString()}`);
        }
      }

      setSeasonsLoading(false);
    },
    [router, selectedSeason]
  );

  const handleSeasonChange = useCallback(async (seasonId) => {
    setSelectedSeason(seasonId);
    setBrandsLoading(true);

    const brandsRes = await fetchBrands(seasonId || null);
    if (brandsRes.success) {
      setBrands(brandsRes.data);
    }
    setBrandsLoading(false);
  }, []);

  useEffect(() => {
    const fetchCollections = async () => {
      try {
        const params = new URLSearchParams();
        if (selectedBrand && selectedBrand !== 'All')
          params.append('brand', selectedBrand);
        if (selectedSeason && selectedSeason !== 'All')
          params.append('season', selectedSeason);

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}collections?${params.toString()}`
        );
        const data = await response.json();
        setCollections(data);

        router.replace(`/shop-collection?${params.toString()}`);
      } catch (error) {
        console.error('Error fetching collections:', error);
      }
    };

    fetchCollections();
  }, [selectedSeason, selectedBrand, router]);

  return (
    <section className="flat-spacing">
      <div className="container">
        <div className="row mb-4">
          <div className="col-md-3 mb-3 ">
            <FilterBrands
              selectedBrand={selectedBrand}
              brands={brands}
              onBrandChange={handleBrandChange}
              loading={brandsLoading}
            />
          </div>
          <div className="col-md-3 mb-3">
            <FilterSeasons
              selectedSeason={selectedSeason}
              seasons={seasons}
              onSeasonChange={handleSeasonChange}
              loading={seasonsLoading}
            />
          </div>
        </div>

        <div className="row">
          {collections.length > 0 ? (
            collections.map((collection, index) => {
              const imageUrl = getImageUrl(collection.image_url);
              const seasonName =
                collection.seasons?.fullname || 'Season Not Available';
              const altText = collection.name || 'Collection Image';
              const linkUrl = `/shopbycategory?season=${collection.seasons.id}&collection=${collection.id}`;

              return (
                <div
                  key={index}
                  className="col-12 col-sm-12 col-md-6 col-lg-4 col-xl-3 mb-4 "
                >
                  <div className='border shadow radius-lg style-3 collection-position-3'>
                  <div className="hover-img ">
                    <Link href={linkUrl} className="img-style">
                      {imageUrl ? (
                        <Image
                          src={imageUrl}
                          alt={altText}
                          width={450}
                          height={600}
                          style={{
                            objectFit: 'cover',
                            borderRadius: '12px',
                            width: '100%',
                          }}
                          loading="lazy"
                        />
                      ) : (
                        <div
                          style={{
                            width: '100%',
                            height: '600px',
                            backgroundColor: '#f0f0f0',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            borderRadius: '12px',
                            color: '#999',
                          }}
                        >
                          No Image Available
                        </div>
                      )}
                    </Link>
                    
                  </div>
                  <div className="content d-flex justify-content-center btn">
                      <Link href={linkUrl} className="cls-btn d-block">
                        <h6 className="text">{collection.name}</h6>
                        <p>{seasonName}</p>
                      </Link>
                    </div>
                    </div>
                </div>
              );
            })
          ) : (
            <p>No collections found for the selected filters.</p>
          )}
        </div>
      </div>
    </section>
  );
}
