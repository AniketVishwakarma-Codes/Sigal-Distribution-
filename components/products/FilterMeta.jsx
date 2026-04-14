import React from "react";

export default function FilterMeta({ allProps, productLength, brands, seasons, collections, categories }) {
  const { availability, size, color, brands: selectedBrands, brand, season, collection, category, clearFilter } = allProps;

  const getBrandName = (id) => brands.find(b => b.id === parseInt(id))?.name || id;
  const getSeasonName = (id) => seasons.find(s => s.id === parseInt(id))?.fullname || id;
  const getCollectionName = (id) => collections.find(c => c.id === parseInt(id))?.name || id;
  const getCategoryName = (id) => categories.find(c => c.id === parseInt(id))?.name || id;

  return (
    <div className="meta-filter-shop">
      <div id="product-count-grid" className="count-text">
        <span className="count">{productLength}</span> Products Found
      </div>

      <div id="applied-filters">
        {availability !== "All" && (
          <span
            className="filter-tag"
            onClick={() => allProps.setAvailability("All")}
          >
            {availability.label}
            <span className="remove-tag icon-close" />
          </span>
        )}
        {size !== "All" && (
          <span className="filter-tag" onClick={() => allProps.setSize("All")}>
            {size}
            <span className="remove-tag icon-close" />
          </span>
        )}
        {color !== "All" && (
          <span
            className="filter-tag color-tag"
            onClick={() => allProps.setColor("All")}
          >
            <span className={`color bg-red ${color.className}`} />
            {color.name}
            <span className="remove-tag icon-close" />
          </span>
        )}
        {selectedBrands.length > 0 && (
          selectedBrands.map((b, i) => (
            <span
              key={i}
              className="filter-tag"
              onClick={() => allProps.removeBrand(b)}
            >
              {b}
              <span className="remove-tag icon-close" />
            </span>
          ))
        )}
        {brand !== "All" && (
          <span
            className="filter-tag"
            onClick={() => allProps.setBrand("All")}
          >
            {getBrandName(brand)}
            <span className="remove-tag icon-close" />
          </span>
        )}
        {season !== "All" && (
          <span
            className="filter-tag"
            onClick={() => allProps.setSeason("All")}
          >
            {getSeasonName(season)}
            <span className="remove-tag icon-close" />
          </span>
        )}
        {collection !== "All" && (
          <span
            className="filter-tag"
            onClick={() => allProps.setCollection("All")}
          >
            {getCollectionName(collection)}
            <span className="remove-tag icon-close" />
          </span>
        )}
        {category !== "All" && (
          <span
            className="filter-tag"
            onClick={() => allProps.setCategory("All")}
          >
            {getCategoryName(category)}
            <span className="remove-tag icon-close" />
          </span>
        )}
      </div>
      {(availability !== "All" ||
        size !== "All" ||
        color !== "All" ||
        selectedBrands.length ||
        brand !== "All" ||
        season !== "All" ||
        collection !== "All" ||
        category !== "All") && (
        <button
          id="remove-all"
          className="remove-all-filters text-btn-uppercase"
          onClick={() => {
            allProps.clearFilter();
            // Reset page in parent component via a new prop
            allProps.resetPage?.();
          }}
        >
          REMOVE ALL <i className="icon icon-close" />
        </button>
      )}
    </div>
  );
}