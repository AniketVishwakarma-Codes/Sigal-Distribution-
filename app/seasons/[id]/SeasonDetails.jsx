"use client";

import { useEffect, useState, useReducer } from "react";

const initialState = {
  filtered: [],
  sorted: [],
  sortingOption: "",
  brands: [],
  activeFilterOnSale: false,
  currentPage: 1,
  itemPerPage: 12,
};

function reducer(state, action) {
  switch (action.type) {
    case "SET_FILTERED":
      return { ...state, filtered: action.payload };
    case "SET_SORTED":
      return { ...state, sorted: action.payload };
    case "SET_SORTING_OPTION":
      return { ...state, sortingOption: action.payload };
    case "SET_BRANDS":
      return { ...state, brands: action.payload };
    case "TOGGLE_FILTER_ON_SALE":
      return { ...state, activeFilterOnSale: !state.activeFilterOnSale };
    case "SET_CURRENT_PAGE":
      return { ...state, currentPage: action.payload };
    default:
      return state;
  }
}

export default function SeasonDetails({ name }) {
  const [products, setProducts] = useState([]);
  const [collections, setCollections] = useState([]);
  const [brandsList, setBrandsList] = useState([]);
  const [loading, setLoading] = useState(true);

  const [state, dispatch] = useReducer(reducer, initialState);
  const {
    filtered,
    sorted,
    sortingOption,
    brands: selectedBrands,
    activeFilterOnSale,
  } = state;

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        const seasonRes = await fetch(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}seasons?name=${encodeURIComponent(name)}`
        );
        const seasonData = await seasonRes.json();

        if (!seasonData.length) {
          setProducts([]);
          setCollections([]);
          setBrandsList([]);
          setLoading(false);
          return;
        }

        const seasonId = seasonData[0].id;

        const [productsRes, collectionsRes, brandsRes] = await Promise.all([
          fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}products?season_id=${seasonId}`),
          fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}collections`),
          fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}brands`),
        ]);

        const [productsData, collectionsData, brandsData] = await Promise.all([
          productsRes.json(),
          collectionsRes.json(),
          brandsRes.json(),
        ]);

        setProducts(productsData);
        setCollections(collectionsData);
        setBrandsList(brandsData);

        dispatch({ type: "SET_FILTERED", payload: productsData });
      } catch (error) {
        console.error("Error loading season details:", error);
      } finally {
        setLoading(false);
      }
    }

    if (name) fetchData();
  }, [name]);

  useEffect(() => {
    let sortedProducts = [...filtered];
    switch (sortingOption) {
      case "Price Ascending":
        sortedProducts.sort((a, b) => a.price - b.price);
        break;
      case "Price Descending":
        sortedProducts.sort((a, b) => b.price - a.price);
        break;
      case "Title Ascending":
        sortedProducts.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case "Title Descending":
        sortedProducts.sort((a, b) => b.title.localeCompare(a.title));
        break;
    }
    dispatch({ type: "SET_SORTED", payload: sortedProducts });
  }, [filtered, sortingOption]);

  useEffect(() => {
    let filteredByBrand = products;

    if (selectedBrands.length > 0) {
      filteredByBrand = filteredByBrand.filter((p) =>
        selectedBrands.includes(p.brand)
      );
    }

    if (activeFilterOnSale) {
      filteredByBrand = filteredByBrand.filter((p) => p.oldPrice);
    }

    dispatch({ type: "SET_FILTERED", payload: filteredByBrand });
  }, [selectedBrands, activeFilterOnSale, products]);

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <div>Loading season products...</div>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <p className="text-center py-5 fs-5 text-muted">
        No products found for this season.
      </p>
    );
  }

  return (
    <section className="py-4 container">
      <h2 className="mb-5 text-center">Season {name} Collections & Brands</h2>

      {/* Sorting and Filters */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3 mb-4">
        <select
          className="form-select w-auto"
          aria-label="Sort products"
          value={sortingOption}
          onChange={(e) =>
            dispatch({ type: "SET_SORTING_OPTION", payload: e.target.value })
          }
        >
          <option value="">Sort By</option>
          <option value="Price Ascending">Price Ascending</option>
          <option value="Price Descending">Price Descending</option>
          <option value="Title Ascending">Title Ascending</option>
          <option value="Title Descending">Title Descending</option>
        </select>

        <div className="form-check d-flex align-items-center gap-2">
          <input
            className="form-check-input"
            type="checkbox"
            id="onsaleCheck"
            checked={activeFilterOnSale}
            onChange={() => dispatch({ type: "TOGGLE_FILTER_ON_SALE" })}
          />
          <label className="form-check-label fw-semibold" htmlFor="onsaleCheck">
            On Sale Only
          </label>
        </div>
      </div>

      {/* Brands filter */}
      <div className="mb-4">
        <h5 className="mb-3">Filter by Brand:</h5>
        <div className="d-flex flex-wrap gap-2">
          {brandsList.map((brand) => (
            <button
              key={brand.id}
              className={`btn btn-sm ${
                selectedBrands.includes(brand.name)
                  ? "btn-primary"
                  : "btn-outline-primary"
              }`}
              onClick={() => {
                if (selectedBrands.includes(brand.name)) {
                  dispatch({
                    type: "SET_BRANDS",
                    payload: selectedBrands.filter((b) => b !== brand.name),
                  });
                } else {
                  dispatch({
                    type: "SET_BRANDS",
                    payload: [...selectedBrands, brand.name],
                  });
                }
              }}
              type="button"
            >
              {brand.name}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <div className="row g-4">
        {sorted.map((product) => {
          const collection = collections.find(
            (col) => col.id === product.collection_id
          );

          const collectionImage = collection?.image
            ? `${process.env.NEXT_PUBLIC_STORAGE_BASE_URL}${collection.image}`
            : null;

          const imageSrc = product.image_url || collectionImage || "/placeholder.png";

          return (
            <div key={product.id} className="col-6 col-md-4 col-lg-3">
              <div className="card h-100 shadow-sm border-0 rounded-3">
                <img
                  src={imageSrc}
                  className="card-img-top rounded-top"
                  alt={product.title || product.name || "Product"}
                  style={{ objectFit: "cover", height: "220px" }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title mb-2 fs-6">
                    {product.title || product.name}
                  </h5>
                  <p className="card-text mb-3 fw-semibold text-primary fs-5">
                    ${product.price ?? "N/A"}{" "}
                    {product.oldPrice && (
                      <span className="text-muted text-decoration-line-through fs-6 ms-2">
                        ${product.oldPrice}
                      </span>
                    )}
                  </p>
                  <button className="btn btn-outline-primary mt-auto" type="button">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
