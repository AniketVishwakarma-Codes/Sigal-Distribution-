'use client';

import React, { useState, useEffect } from 'react';
import SeasonCard from '@/components/common/SeasonCard';
import { fetchSeasons } from '@/lib/api';

export default function SeasonCardSection({
  brand,
  linkBaseUrl = '/shop-collection',
  titleKey = 'title',
  imageHeight = 300,
}) {
  const [seasons, setSeasons] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadSeasons = async () => {
      try {
        setIsLoading(true);
        const response = await fetchSeasons();
        console.log('Seasons API response:', response);
        if (response.success) {
          const uniqueSeasons = Array.from(
            new Map(response.data.map((season) => [season.id, season])).values()
          );
          setSeasons(uniqueSeasons);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError('Failed to load seasons');
        console.error('Error fetching seasons:', err);
      } finally {
        setIsLoading(false);
      }
    };
    loadSeasons();
  }, []);

  if (isLoading) {
    return (
      <section className="py-0 text-center">
        <div className="container">
          <h4>Loading seasons...</h4>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-0 text-center">
        <div className="container">
          <div className="alert alert-danger">{error}</div>
        </div>
      </section>
    );
  }

  if (seasons.length === 0) return null;

  // Create rows of 4 seasons, padding with null if needed
  const rows = [];
  for (let i = 0; i < seasons.length; i += 4) {
    const row = seasons.slice(i, i + 4);
    while (row.length < 4) row.push(null);
    rows.push(row);
  }

  return (
    <section className="py-0 text-center">
      <div className="container">
        <h3 className="heading mb-3" style={{ color: 'var(--main)' }}>
          Shop By Seasons
        </h3>
        <p className="subheading mb-4" style={{ color: 'var(--secondary)' }}>
          Elevate your wardrobe with fresh finds today!
        </p>
        <div className="gy-4 d-flex flex-column">
          {rows.map((row, rowIndex) => (
            <div className="row gx-4 gy-4 justify-content-center" key={rowIndex}>
              {row.map((season, colIndex) => (
                <div key={colIndex} className="col-6 col-md-3 my-4">
                  {season ? (
                    <SeasonCard
                      season={season}
                      brand={brand}
                      linkBaseUrl={linkBaseUrl}
                      titleKey="fullname"
                      imageHeight={imageHeight}
                      className="shadow-sm"
                    />
                  ) : (
                    <div className="w-100" style={{ height: `${imageHeight}px`, visibility: 'hidden' }} />
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
