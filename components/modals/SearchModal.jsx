"use client";
import React, { useEffect, useState } from "react";
import ProductCard1 from "../productCards/ProductCard1";
import { fetchProductInSearch } from "@/lib/api";

export default function SearchModal() {
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const [searchFilter, setSearchFilter] = useState("name"); // name or code
  const [searchText, setSearchText] = useState("");
  const [debouncedText, setDebouncedText] = useState("");

  // Debounce logic (300ms delay)
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedText(searchText);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchText]);

  // Fetch products when debounced text changes
  useEffect(() => {
    const loadProducts = async () => {
      if (!debouncedText) {
        setProducts([]);
        return;
      }

      setLoading(true);
      const result = await fetchProductInSearch(debouncedText, 1, 12, searchFilter);
      if (result.success) {
        setProducts(result.data);
      } else {
        console.error("Error fetching products");
        setProducts([]);
      }
      setLoading(false);
    };

    loadProducts();
  }, [debouncedText, searchFilter]);

  return (
    <div className="modal fade modal-search" id="search">
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content p-4">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="mb-0">Search</h5>
            <span className="icon-close icon-close-popup" data-bs-dismiss="modal" />
          </div>

          {/* Search Form */}
          <form
            className="form-search d-flex flex-column flex-sm-row gap-2 mb-4"
            onSubmit={(e) => e.preventDefault()} // prevent actual submit
          >
            {/* Dropdown */}
            <select
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              className="form-select"
              style={{ flex: "0 0 20%" }}
            >
              <option value="name">Product Name</option>
              <option value="code">Product Code</option>
            </select>

            {/* Input */}
            <div className="position-relative w-100">
              <input
                type="text"
                placeholder="Search products..."
                className="form-control pe-5"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />

              <button
                type="button"
                className="btn position-absolute top-50 end-0 translate-middle-y me-2 p-0 border-0 bg-transparent"
                style={{ height: "30px", width: "30px" }}
              >
                <svg
                  className="icon"
                  width={20}
                  height={20}
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M11 19C15.4183 19 19 15.4183 19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11C3 15.4183 6.58172 19 11 19Z"
                    stroke="#181818"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M21.35 21.0004L17 16.6504"
                    stroke="#181818"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </form>

          {/* Products */}
          <div>
            <h6 className="mb_16">
              {loading
                ? "Loading..."
                : products.length
                ? "Search Results"
                : debouncedText
                ? "No products found"
                : ""}
            </h6>

            <div className="row g-3">
              {products.map((product, i) => (
                <div className="col-12 col-sm-6 col-lg-4" key={i}>
                  <ProductCard1 product={product} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
