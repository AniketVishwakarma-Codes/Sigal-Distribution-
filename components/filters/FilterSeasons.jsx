import React, { useEffect, useState } from "react";

const FilterSeasons = ({ selectedSeason, onSeasonChange, seasons=[], loading=false }) => {

  return (
    <>
      <select
        className="form-select w-100"
        value={selectedSeason}
        onChange={(e) => onSeasonChange(e.target.value)}
        disabled={loading}
      >
        <option value="">All Seasons</option>
        {seasons.map((season) => (
          <option key={season.id} value={season.id}>
            {season.name}
          </option>
        ))}
      </select>
      {loading && (
        <div className="form-text text-muted mt-1">Loading seasons...</div>
      )}
      {loading && seasons.length === 0 && (
        <div className="form-text text-muted mt-1">No seasons available for brand.</div>
      )}
    </>
  );
};

export default FilterSeasons;
