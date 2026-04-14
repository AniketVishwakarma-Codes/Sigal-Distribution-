import React, { useEffect, useState } from "react";

const FilterBrands = ({ selectedBrand, onBrandChange, brands=[], loading=false }) => {
  return (
    <>
      <select
        className="form-select w-100"
        value={selectedBrand}
        onChange={(e) => onBrandChange(e.target.value)}
        disabled={loading}
      >
        <option value="">All Brands</option>
        {brands.map((brand) => (
          <option key={brand.id} value={brand.id}>
            {brand.name}
          </option>
        ))}
      </select>
      {loading && (
        <div className="form-text text-muted mt-1">Loading brands...</div>
      )}
      {!loading && brands.length === 0 && (
        <div className="form-text text-muted mt-1">No brands available for selected season.</div>
      )}
    </>
  );
};

export default FilterBrands;
