// components/filters/FilterDropdown.jsx
"use client";
import React, { useState } from "react";
import FilterSeasons from "./FilterSeasons";
import FilterBrands from "./FilterBrands";

const FilterDropdown = ({
  selectedSeason,
  onSeasonChange,
  selectedBrand,
  onBrandChange,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleCollapse = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div>
      <button
        className="btn btn-outline-secondary d-flex align-items-center gap-2"
        type="button"
        onClick={toggleCollapse}
        aria-expanded={isOpen}
        aria-controls="filterCollapse"
      >
        <i className="bi bi-funnel"></i> Filters
      </button>

      <div
        className={`collapse mt-3 ${isOpen ? "show" : ""}`}
        id="filterCollapse"
      >
        <div className="card card-body shadow-sm">
          <div className="mb-3">
            <label className="form-label fw-bold">Filter by Season</label>
            <FilterSeasons
              selectedSeason={selectedSeason}
              onSeasonChange={onSeasonChange}
            />
          </div>
          <div>
            <label className="form-label fw-bold">Filter by Brand</label>
            <FilterBrands
              selectedBrand={selectedBrand}
              onBrandChange={onBrandChange}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterDropdown;
