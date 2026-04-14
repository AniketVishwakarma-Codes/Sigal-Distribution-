"use client";
import { useState, useEffect } from "react";
import { getBrands, getSeasonsByBrand, getCollectionsBySeason } from "@/lib/api";

export default function FilterDropdowns({ filters }) {
  const [brands, setBrands] = useState([]);
  const [seasons, setSeasons] = useState([]);
  const [collections, setCollections] = useState([]);
  const [searchInput, setSearchInput] = useState(filters.searchQuery);

  useEffect(() => {
    const fetchInitialFilters = async () => {
      try {
        const [brandsResult, seasonsResult, collectionsResult] = await Promise.all([
          getBrands(),
          getSeasonsByBrand(), // No brandId for all seasons
          getCollectionsBySeason(), // No seasonId for all collections
        ]);
        setBrands(brandsResult.success && brandsResult.data.length
          ? brandsResult.data
          : [{ id: 1, name: "O'Reilly, Lindgren and Rempel" }]);
        setSeasons(seasonsResult.success && seasonsResult.data.length
          ? seasonsResult.data
          : [{ id: 1, name: "Spring" }, { id: 2, name: "Summer" }]);
        setCollections(collectionsResult.success && collectionsResult.data.length
          ? collectionsResult.data
          : [{ id: 1, name: "Luxury" }, { id: 2, name: "Casual" }]);
      } catch (error) {
        console.error("Error fetching initial filters:", error);
      }
    };
    fetchInitialFilters();
  }, []);

  useEffect(() => {
    const fetchSeasons = async () => {
      try {
        const seasonsResult = await getSeasonsByBrand(filters.brands[0] || undefined);
        setSeasons(seasonsResult.success && seasonsResult.data.length
          ? seasonsResult.data
          : [{ id: 1, name: "Spring" }, { id: 2, name: "Summer" }]);
        filters.setSeasons([]);
        filters.setCollections([]);
        setCollections([]);
      } catch (error) {
        console.error("Error fetching seasons:", error);
      }
    };
    fetchSeasons();
  }, [filters.brands]);

  useEffect(() => {
    const fetchCollections = async () => {
      try {
        const collectionsResult = await getCollectionsBySeason(filters.seasons[0] || undefined);
        setCollections(collectionsResult.success && collectionsResult.data.length
          ? collectionsResult.data
          : [{ id: 1, name: "Luxury" }, { id: 2, name: "Casual" }]);
        filters.setCollections([]);
      } catch (error) {
        console.error("Error fetching collections:", error);
      }
    };
    fetchCollections();
  }, [filters.seasons]);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchInput(value);
    filters.setSearchQuery(value);
  };

  return (
    <div className="filter-dropdowns d-flex align-items-center flex-wrap gap-3">
      <div className="filter-item">
        <input
          type="text"
          className="form-control"
          placeholder="Search products..."
          value={searchInput}
          onChange={handleSearchChange}
        />
      </div>
      <div className="filter-item">
        <label className="form-label">Brand</label>
        <select
          className="form-select"
          onChange={(e) => filters.setBrands(e.target.value)}
          value={filters.brands[0] || ""}
        >
          <option value="">All Brands</option>
          {brands.map((brand) => (
            <option key={brand.id} value={brand.id}>
              {brand.name}
            </option>
          ))}
        </select>
      </div>
      <div className="filter-item">
        <label className="form-label">Season</label>
        <select
          className="form-select"
          onChange={(e) => filters.setSeasons(e.target.value)}
          value={filters.seasons[0] || ""}
        >
          <option value="">All Seasons</option>
          {seasons.map((season) => (
            <option key={season.id} value={season.id}>
              {season.name}
            </option>
          ))}
        </select>
      </div>
      <div className="filter-item">
        <label className="form-label">Collection</label>
        <select
          className="form-select"
          onChange={(e) => filters.setCollections(e.target.value)}
          value={filters.collections[0] || ""}
        >
          <option value="">All Collections</option>
          {collections.map((collection) => (
            <option key={collection.id} value={collection.id}>
              {collection.name}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}