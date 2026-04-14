import React from "react";

export default function SizeSelect({ sizes, selectedSizeId, setSelectedSizeId }) {
  if (!sizes || sizes.length === 0) return null;

  return (
    <div className="size-select">
      <div className="title mb_12">Size:</div>
      <select
        value={selectedSizeId || ""}
        onChange={(e) => setSelectedSizeId(Number(e.target.value))}
        className="form-select"
      >
        {sizes.map((size) => (
          <option key={size.id} value={size.id}>
            {size.name}
          </option>
        ))}
      </select>
    </div>
  );
}