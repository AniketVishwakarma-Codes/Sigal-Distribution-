"use client";

import LayoutHandler from "./LayoutHandler";
import Sorting from "./Sorting";
import Listview from "./Listview";
import GridView from "./GridView";
import { useEffect, useReducer, useState, useRef, useCallback } from "react";
import { initialState, reducer } from "@/reducer/filterReducer";
import { fetchSeasons, fetchCollections, fetchProductsByCategory } from "@/lib/api";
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

export default function ProductsByCategory({ parentClass = "flat-spacing" }) {
  const [activeLayout, setActiveLayout] = useState(4);
  const [state, dispatch] = useReducer(reducer, initialState);
  const [seasons, setSeasons] = useState([]);
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);
  const [error, setError] = useState(null);
  const itemsPerPage = 100;
  const searchParams = useSearchParams();
  const router = useRouter();

  const {
    price,
    availability,
    color,
    size,
    season,
    collection,
    search,
    sortingOption,
    activeFilterOnSale,
  } = state;

  // Debounce the search input
  const debouncedSearch = useDebounce(search, 500);

  // Refs to track state
  const lastUrlRef = useRef('');
  const isInitialMount = useRef(true);
  const initialCollectionRef = useRef(searchParams.get('collection') || 'All');

  // Memoized dispatch functions
  const setSeason = useCallback((value) => dispatch({ type: "SET_SEASON", payload: value }), []);
  const setCollection = useCallback((value) => dispatch({ type: "SET_COLLECTION", payload: value }), []);
  const setSearch = useCallback((value) => dispatch({ type: "SET_SEARCH", payload: value }), []);
  const setSortingOption = useCallback((value) => dispatch({ type: "SET_SORTING_OPTION", payload: value }), []);
  const toggleFilterWithOnSale = useCallback(() => dispatch({ type: "TOGGLE_FILTER_ON_SALE" }), []);
  const clearFilter = useCallback(() => {
    dispatch({ type: "CLEAR_FILTER" });
    router.push('/shopbycategory', { scroll: false });
    setCurrentPage(1);
  }, [router]);

  const allProps = {
    ...state,
    setSeason,
    setCollection,
    setSearch,
    setSortingOption,
    toggleFilterWithOnSale,
    clearFilter,
    resetPage: () => setCurrentPage(1),
  };

  // Fetch initial data
  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      setError(null);
      try {
        const seasonId = searchParams.get('season') || 'All';
        const [seasonsRes, collectionsRes] = await Promise.all([
          fetchSeasons(),
          fetchCollections(null, seasonId !== 'All' ? seasonId : null),
        ]);

        if (seasonsRes.success) setSeasons(seasonsRes.data || []);
        if (collectionsRes.success) {
          setCollections(collectionsRes.data || []);
          // Validate initial collection
          const initialCollection = initialCollectionRef.current;
          if (initialCollection !== 'All' && !collectionsRes.data.some((c) => c.id == initialCollection)) {
            setError('Selected collection is not available for this season.');
            setCollection('All');
          } else {
            setCollection(initialCollection);
          }
        }
      } catch (error) {
        console.error("Error fetching data:", error);
        setError('Failed to load seasons or collections.');
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []); // Runs once on mount

  // Initialize filters from query params only on mount
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      const seasonId = searchParams.get('season') || 'All';
      const page = searchParams.get('page');

      setSeason(seasonId);
      if (page) setCurrentPage(parseInt(page) || 1);
    }
  }, [searchParams, setSeason]);

  // Fetch collections when season changes
  useEffect(() => {
    if (season === 'All') {
      setCollections([]);
      setCollection('All');
      return;
    }

    const loadCollections = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetchCollections(null, season);
        if (res.success) {
          const newCollections = res.data || [];
          setCollections(newCollections);
          // Only reset collection if not in the new list and not the initial URL collection
          const initialCollection = initialCollectionRef.current;
          if (collection !== 'All' && !newCollections.some((c) => c.id == collection) && collection !== initialCollection) {
            setCollection('All');
          }
        } else {
          setError('Failed to load collections.');
        }
      } catch (error) {
        console.error("Error fetching collections:", error);
        setError('Failed to load collections.');
      } finally {
        setLoading(false);
      }
    };
    loadCollections();
  }, [season, setCollection, collection]);

  // Fetch grouped products and update URL
  useEffect(() => {
    const loadProducts = async () => {
      if (collection === "All") {
        dispatch({ type: "SET_FILTERED", payload: [] });
        dispatch({ type: "SET_SORTED", payload: [] });
        setTotalPages(1);
        setTotalProducts(0);
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);
      try {
        const res = await fetchProductsByCategory(
          null, // No brand
          season !== "All" ? season : null,
          collection,
          debouncedSearch,
          currentPage,
          itemsPerPage
        );
        if (res.success) {
          let groupedProducts = res.data.map((group) => ({
            ...group,
            products: group.products.map((product) => ({
              ...product,
              price: parseFloat(product.price || 0),
              discount: parseFloat(product.discount || 0),
              filterColor: product.colors ? product.colors.map((c) => c.name || "") : [],
              filterSizes: product.sizes ? product.sizes.map((s) => s.name || "") : [],
              inStock: product.inStock ?? true,
            })),
          }));

          // Apply client-side filters
          groupedProducts = groupedProducts.map((group) => {
            let filteredProducts = group.products;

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
            if (price[0] !== 20 || price[1] !== 300) {
              filteredProducts = filteredProducts.filter((elm) =>
                elm.price >= price[0] && elm.price <= price[1]
              );
            }
            if (availability !== "All" && availability?.value !== undefined) {
              filteredProducts = filteredProducts.filter((elm) =>
                elm.inStock === availability.value
              );
            }

            // Apply sorting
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

            return {
              ...group,
              products: sortedProducts,
            };
          });

          // Filter out empty groups
          groupedProducts = groupedProducts.filter((group) => group.products.length > 0);

          dispatch({ type: "SET_FILTERED", payload: groupedProducts });
          dispatch({ type: "SET_SORTED", payload: groupedProducts });
          setTotalPages(res.meta?.last_page || 1);
          setTotalProducts(groupedProducts.reduce((acc, group) => acc + group.products.length, 0));
        } else {
          console.error("Fetch failed:", res.message);
          setError('Failed to load products.');
        }
      } catch (error) {
        console.error("Error fetching grouped products:", error);
        setError('Failed to load products.');
      } finally {
        setLoading(false);
      }
    };
    loadProducts();

    // Update URL with query params
    const params = new URLSearchParams();
    if (season !== "All") params.set('season', season);
    if (collection !== "All") params.set('collection', collection);
    if (currentPage !== 1) params.set('page', currentPage);
    const newUrl = `/shopbycategory?${params.toString()}`;
    if (newUrl !== lastUrlRef.current && !isInitialMount.current) {
      lastUrlRef.current = newUrl;
      router.push(newUrl, { scroll: false });
    }
  }, [season, collection, debouncedSearch, price, availability, color, size, activeFilterOnSale, currentPage, router]);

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
                value={season}
                onChange={(e) => {
                  setSeason(e.target.value);
                  setCurrentPage(1);
                }}
                className="form-select w-100"
                disabled={loading}
              >
                <option value="All">Select Season</option>
                {seasons.map((s) => (
                  <option key={s.id} value={s.id}>{s.fullname}</option>
                ))}
              </select>
            </div>
            <div className="flex-grow-1">
              <select
                value={collection}
                onChange={(e) => {
                  setCollection(e.target.value);
                  setCurrentPage(1);
                }}
                className="form-select w-100"
                disabled={season === "All" || loading}
              >
                <option value="All">Select Collection (Required)</option>
                {collections.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
            <div className="flex-grow-1">
              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search products..."
                className="form-control w-100"
                disabled={collection === "All" || loading}
              />
            </div>
          </div>
          {error && <div className="text-danger mt-2">{error}</div>}
          {collection === "All" && !error && (
            <div className="text-danger mt-2">Please select a collection to view products.</div>
          )}
        </div>

        <div className="tf-shop-control mt-2">
          <div className="tf-control-filter">
            {/* Filter button commented out */}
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
          {loading ? (
            <div>Loading products...</div>
          ) : (
            <>
              {state.sorted.length === 0 ? (
                <div>No products found. Please select a collection or adjust filters.</div>
              ) : (
                state.sorted.map((group, index) => (
                  <div key={index} className="mb-5">
                    <h3 className="mb-3">{group.category_name}</h3>
                    {activeLayout === 1 ? (
                      <div className="tf-list-layout wrapper-shop" id={`listLayout-${group.category_id}`}>
                        <Listview products={group.products} pagination={false} />
                      </div>
                    ) : (
                      <div
                        className={`tf-grid-layout wrapper-shop tf-col-${activeLayout}`}
                        id={`gridLayout-${group.category_id}`}
                      >
                        <GridView products={group.products} pagination={false} />
                      </div>
                    )}
                  </div>
                ))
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