'use client';

import React from 'react';
import PropTypes from 'prop-types';
import Link from 'next/link';
import Image from 'next/image';
import { getImageUrl } from '@/utlis/imageUrlUtils';
function SeasonCard({ season,brand, linkBaseUrl, titleKey, className, imageHeight }) {
  const imageUrl = getImageUrl(season.image_url)
  const altText = season[titleKey] || 'Season Image';
  const linkUrl = `${linkBaseUrl}?season=${season.id}${brand?.id ? `&brand=${brand?.id}`: ''}`;
  const title = season[titleKey] || 'Unnamed Season';

  return (
    <div className={`collection-position-2 radius-lg style-3 hover-img ${className}`}>
      <Link href={linkUrl} className="img-style">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={altText}
            width={450}
            height={imageHeight}
            style={{
              objectFit: 'cover',
              borderRadius: '12px',
              width: '100%',
              height: `${imageHeight}px`,
            }}
            loading="lazy"
          />
        ) : (
          <div
            style={{
              width: '100%',
              height: `${imageHeight}px`,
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
      <div className="content">
        <Link href={linkUrl} className="cls-btn">
          <h6 className="text">{title}</h6>
          <i className="icon icon-arrowUpRight" />
        </Link>
      </div>
    </div>
  );
}

SeasonCard.propTypes = {
  season: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    slug: PropTypes.string,
    fullname: PropTypes.string,
    name: PropTypes.string,
    image_url: PropTypes.string,
  }).isRequired,
  linkBaseUrl: PropTypes.string.isRequired,
  titleKey: PropTypes.string.isRequired,
  className: PropTypes.string,
  imageHeight: PropTypes.number,
};

SeasonCard.defaultProps = {
  className: '',
  imageHeight: 600,
};

export default SeasonCard;