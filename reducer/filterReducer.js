import { productMain } from "@/data/products";

export const initialState = {
  price: [20, 300],
  availability: "All",
  color: "All",
  size: "All",
  activeFilterOnSale: false,
  brands: [],
  brand: "All",
  season: "All",
  collection: "All",
  category: "All",
  search: "",
  filtered: productMain,
  sortingOption: "Sort by (Default)",
  sorted: productMain,
  currentPage: 1,
  itemPerPage: 6,
};

export function reducer(state, action) {
  switch (action.type) {
    case "SET_PRICE":
      return { ...state, price: action.payload };
    case "SET_COLOR":
      return { ...state, color: action.payload };
    case "SET_SIZE":
      return { ...state, size: action.payload };
    case "SET_AVAILABILITY":
      return { ...state, availability: action.payload };
    case "SET_BRANDS":
      return { ...state, brands: action.payload };
    case "SET_BRAND":
      return { ...state, brand: action.payload };
    case "SET_SEASON":
      return { ...state, season: action.payload };
    case "SET_COLLECTION":
      return { ...state, collection: action.payload };
    case "SET_CATEGORY":
      return { ...state, category: action.payload };
    case "SET_SEARCH":
      return { ...state, search: action.payload };
    case "SET_FILTERED":
      return { ...state, filtered: [...action.payload] };
    case "SET_SORTING_OPTION":
      return { ...state, sortingOption: action.payload };
    case "SET_SORTED":
      return { ...state, sorted: [...action.payload] };
    case "SET_CURRENT_PAGE":
      return { ...state, currentPage: action.payload };
    case "TOGGLE_FILTER_ON_SALE":
      return { ...state, activeFilterOnSale: !state.activeFilterOnSale };
    case "SET_ITEM_PER_PAGE":
      return { ...state, itemPerPage: action.payload };
    case "CLEAR_FILTER":
      return {
        ...state,
        price: [20, 300],
        availability: "All",
        color: "All",
        size: "All",
        brands: [],
        brand: "All",
        season: "All",
        collection: "All",
        category: "All",
        search: "",
        activeFilterOnSale: false,
      };
    default:
      return state;
  }
}