"use client";

import LayoutHandler from "./LayoutHandler";
import Sorting from "./Sorting";
import Listview from "./Listview";
import GridView from "./GridView";
import { useEffect, useReducer, useState } from "react";
import FilterMeta from "./FilterMeta";
import { initialState, reducer } from "@/reducer/filterReducer";
import { fetchBrands, fetchSeasons, fetchCollections, fetchCategoriesByFilters, fetchProducts } from "@/lib/api";
import { useSearchParams, useRouter } from "next/navigation";
import Pagination from "./Pagination";

// Custom hook for debouncing
function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

export default function Products1({ parentClass = "flat-spacing" }) {
  const [activeLayout, setActiveLayout] = useState(4);
  const [state, dispatch] = useReducer(reducer, initialState);
  const [brands, setBrands] = useState([]);
  const [seasons, setSeasons] = useState([]);
  const [collections, setCollections] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);
  const itemsPerPage = 100;
  const searchParams = useSearchParams();
  const router = useRouter();

  const {
    price,
    availability,
    color,
    size,
    brands: selectedBrands,
    brand,
    season,
    collection,
    category,
    search,
    filtered,
    sortingOption,
    sorted,
    activeFilterOnSale,
  } = state;

  // Debounce the search input
  const debouncedSearch = useDebounce(search, 500); // 500ms delay

  const allProps = {
    ...state,
    setBrands: (newBrand) => {
      const updated = selectedBrands.includes(newBrand)
        ? selectedBrands.filter((elm) => elm !== newBrand)
        : [...selectedBrands, newBrand];
      dispatch({ type: "SET_BRANDS", payload: updated });
    },
    removeBrand: (newBrand) => {
      const updated = selectedBrands.filter((b) => b !== newBrand);
      dispatch({ type: "SET_BRANDS", payload: updated });
    },
    setBrand: (value) => dispatch({ type: "SET_BRAND", payload: value }),
    setSeason: (value) => dispatch({ type: "SET_SEASON", payload: value }),
    setCollection: (value) => dispatch({ type: "SET_COLLECTION", payload: value }),
    setCategory: (value) => dispatch({ type: "SET_CATEGORY", payload: value }),
    setSearch: (value) => dispatch({ type: "SET_SEARCH", payload: value }),
    setSortingOption: (value) => dispatch({ type: "SET_SORTING_OPTION", payload: value }),
    toggleFilterWithOnSale: () => dispatch({ type: "TOGGLE_FILTER_ON_SALE" }),
    clearFilter: () => {
      dispatch({ type: "CLEAR_FILTER" });
      router.push('/shop');
      setCurrentPage(1);
    },
    resetPage: () => setCurrentPage(1), // For FilterMeta to reset page
  };

  // Fetch initial data
  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const [brandsRes, seasonsRes, collectionsRes, categoriesRes] = await Promise.all([
          fetchBrands(),
          fetchSeasons(),
          fetchCollections(),
          fetchCategoriesByFilters(),
        ]);

        if (brandsRes.success) setBrands(brandsRes.data);
        if (seasonsRes.success) setSeasons(seasonsRes.data);
        if (collectionsRes.success) setCollections(collectionsRes.data);
        if (categoriesRes.success) setCategories(categoriesRes.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  // Initialize filters from query params
  useEffect(() => {
    const brandId = searchParams.get('brand');
    const seasonId = searchParams.get('season');
    const collectionId = searchParams.get('collection');
    const categoryId = searchParams.get('category');
    const page = searchParams.get('page');

    if (brandId) allProps.setBrand(brandId);
    if (seasonId) allProps.setSeason(seasonId);
    if (collectionId) allProps.setCollection(collectionId);
    if (categoryId) allProps.setCategory(categoryId);
    if (page) setCurrentPage(parseInt(page) || 1);
  }, [searchParams]);

  // Fetch seasons when brand changes
  useEffect(() => {
    const loadSeasons = async () => {
      const res = await fetchSeasons(brand !== "All" ? brand : null);
      if (res.success) {
        setSeasons(res.data);
        if (brand !== "All") {
          allProps.setSeason("All");
          allProps.setCollection("All");
          allProps.setCategory("All");
        }
      }
    };
    loadSeasons();
  }, [brand]);

  // Fetch collections when brand or season changes
  useEffect(() => {
    const loadCollections = async () => {
      const res = await fetchCollections(
        brand !== "All" ? brand : null,
        season !== "All" ? season : null
      );
      if (res.success) {
        setCollections(res.data);
        if (season !== "All") {
          allProps.setCollection("All");
          allProps.setCategory("All");
        }
      }
    };
    loadCollections();
  }, [brand, season]);

  // Fetch categories when brand, season, or collection changes
  useEffect(() => {
    const loadCategories = async () => {
      const res = await fetchCategoriesByFilters(
        brand !== "All" ? brand : null,
        season !== "All" ? season : null,
        collection !== "All" ? collection : null
      );
      if (res.success) {
        setCategories(res.data);
        if (collection !== "All") {
          allProps.setCategory("All");
        }
      }
    };
    loadCategories();
  }, [brand, season, collection]);

  // Fetch products based on filters and page, using debounced search
  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      try {
        const res = await fetchProducts(
          brand !== "All" ? brand : null,
          season !== "All" ? season : null,
          collection !== "All" ? collection : null,
          category !== "All" ? category : null,
          debouncedSearch, // Use debounced search term
          null,
          currentPage,
          itemsPerPage
        );
        console.log("Fetched products:", res.data);
        if (res.success) {
          let filteredProducts = res.data.map((product) => ({
            ...product,
            price: parseFloat(product.price || 0),
            discount: parseFloat(product.discount || 0),
            filterBrands: product.brand ? [product.brand] : [],
            filterColor: product.colors ? product.colors.map((c) => c.name || "") : [],
            filterSizes: product.sizes ? product.sizes.map((s) => s.name || "") : [],
            inStock: product.inStock ?? true,
          }));

          console.log("Filter values:", { color, size, price, availability, selectedBrands });

          // Apply additional client-side filters with safeguards
          if (selectedBrands.length) {
            filteredProducts = filteredProducts.filter((elm) =>
              selectedBrands.every((b) => elm.filterBrands.includes(parseInt(b)))
            );
          }
          if (color !== "All" && color?.name) {
            filteredProducts = filteredProducts.filter((elm) =>
              elm.filterColor.includes(color.name)
            );
          }
          if (size !== "All" && size) {
            filteredProducts = filteredProducts.filter((elm) =>
              elm.filterSizes.includes(size)
            );
          }
          if (price[0] !== 10 || price[1] !== 450) {
            filteredProducts = filteredProducts.filter((elm) =>
              elm.price >= price[0] && elm.price <= price[1]
            );
          }
          if (availability !== "All" && availability?.value !== undefined) {
            filteredProducts = filteredProducts.filter((elm) =>
              elm.inStock === availability.value
            );
          }

          // Apply sorting immediately to avoid timing issues
          let sortedProducts = [...filteredProducts];
          if (sortingOption === "Price Ascending") {
            sortedProducts = sortedProducts.sort((a, b) => a.price - b.price);
          } else if (sortingOption === "Price Descending") {
            sortedProducts = sortedProducts.sort((a, b) => b.price - b.price);
          } else if (sortingOption === "Title Ascending") {
            sortedProducts = sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
          } else if (sortingOption === "Title Descending") {
            sortedProducts = sortedProducts.sort((a, b) => b.name.localeCompare(a.name));
          }

          console.log("Filtered products:", filteredProducts);
          console.log("Sorted products:", sortedProducts);
          dispatch({ type: "SET_FILTERED", payload: filteredProducts });
          dispatch({ type: "SET_SORTED", payload: sortedProducts });
          setTotalPages(res.meta.last_page);
          setTotalProducts(res.meta.total);
        } else {
          console.error("Fetch failed:", res.message);
          dispatch({ type: "SET_FILTERED", payload: [] });
          dispatch({ type: "SET_SORTED", payload: [] });
        }
      } catch (error) {
        console.error("Error fetching products:", error);
        dispatch({ type: "SET_FILTERED", payload: [] });
        dispatch({ type: "SET_SORTED", payload: [] });
      } finally {
        setLoading(false);
      }
    };
    loadProducts();

    // Update URL with query params
    const params = new URLSearchParams();
    if (brand !== "All") params.set('brand', brand);
    if (season !== "All") params.set('season', season);
    if (collection !== "All") params.set('collection', collection);
    if (category !== "All") params.set('category', category);
    if (currentPage !== 1) params.set('page', currentPage);
    router.push(`/shop?${params.toString()}`, { scroll: false });
  }, [brand, season, collection, category, debouncedSearch, price, availability, color, size, selectedBrands, activeFilterOnSale, currentPage, sortingOption]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className={parentClass}>
      <div className="container">
        <div className="tf-control-filter">
  <div className="d-flex flex-wrap flex-md-nowrap align-items-stretch gap-2">
    <div className="flex-grow-1">
      <select
        value={brand}
        onChange={(e) => {
          allProps.setBrand(e.target.value);
          setCurrentPage(1);
        }}
        className="form-select w-100"
      >
        <option value="All">All Brands</option>
        {brands.map((b) => (
          <option key={b.id} value={b.id}>{b.name}</option>
        ))}
      </select>
    </div>
    <div className="flex-grow-1">
      <select
        value={season}
        onChange={(e) => {
          allProps.setSeason(e.target.value);
          setCurrentPage(1);
        }}
        className="form-select w-100"
      >
        <option value="All">All Seasons</option>
        {seasons.map((s) => (
          <option key={s.id} value={s.id}>{s.fullname}</option>
        ))}
      </select>
    </div>
    <div className="flex-grow-1">
      <select
        value={collection}
        onChange={(e) => {
          allProps.setCollection(e.target.value);
          setCurrentPage(1);
        }}
        className="form-select w-100"
      >
        <option value="All">All Collections</option>
        {collections.map((c) => (
          <option key={c.id} value={c.id}>{c.name}</option>
        ))}
      </select>
    </div>
    <div className="flex-grow-1">
      <select
        value={category}
        onChange={(e) => {
          allProps.setCategory(e.target.value);
          setCurrentPage(1);
        }}
        className="form-select w-100"
      >
        <option value="All">All Categories</option>
        {categories.map((c) => (
          <option key={c.id} value={c.id}>{c.name}</option>
        ))}
      </select>
    </div>
    <div className="flex-grow-1">
      <input
        type="text"
        value={search}
        onChange={(e) => {
          allProps.setSearch(e.target.value);
          setCurrentPage(1);
        }}
        placeholder="Search products..."
        className="form-control w-100"
      />
    </div>
  </div>
</div>

        <div className="tf-shop-control mt-2">
          <div className="tf-control-filter">
            {/* Add FilterModal button if needed */}
          </div>
          <ul className="tf-control-layout">
            <LayoutHandler
              setActiveLayout={setActiveLayout}
              activeLayout={activeLayout}
            />
          </ul>
          <div className="tf-control-sorting">
            <p className="d-none d-lg-block text-caption-1">Sort by:</p>
            <Sorting allProps={allProps} />
          </div>
        </div>
        <div className="wrapper-control-shop">
          <FilterMeta
            productLength={totalProducts}
            allProps={allProps}
            brands={brands}
            seasons={seasons}
            collections={collections}
            categories={categories}
          />
          {loading ? (
            <div>Loading products...</div>
          ) : (
            <>
              {activeLayout === 1 ? (
                <div className="tf-list-layout wrapper-shop" id="listLayout">
                  <Listview products={sorted} pagination={false} />
                </div>
              ) : (
                <div
                  className={`tf-grid-layout wrapper-shop tf-col-${activeLayout}`}
                  id="gridLayout"
                >
                  <GridView products={sorted} pagination={false} />
                </div>
              )}
              <ul className="wg-pagination justify-content-center mt-4">
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                />
              </ul>
            </>
          )}
        </div>
      </div>
    </section>
  );
}