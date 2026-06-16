import React, { createContext, useContext, useReducer, useMemo } from 'react';

// 1. Initial State Definition
const initialState = {
  products: [],
  categories: [],
  singleProduct: null,
  selectedCategory: 'all',
  minPrice: '',
  maxPrice: '',
  selectedBrands: [],
  searchQuery: '',
  currentPage: 1,
  itemsPerPage: 12,
  mobileFiltersOpen: false,
  filterSidebar: false,
};

// 2. Helper Functions
const toggleItemInArray = (array, item) => 
  array.includes(item)
    ? array.filter((i) => i !== item)
    : [...array, item];

// 3. Reducer Function
const productReducer = (state, { type, payload }) => {
  switch (type) {
    case 'FETCH_PRODUCTS_SUCCESS':
      return { ...state, products: payload };

    case 'FETCH_CATEGORIES_SUCCESS':
      return { ...state, categories: payload };

    case 'FETCH_PRODUCT_BY_ID_SUCCESS':
      return { ...state, singleProduct: payload };

    case 'SET_CATEGORY':
      return {
        ...state,
        selectedCategory: payload,
        selectedBrands: [], // Reset brands when category changes
        currentPage: 1,     // Reset to first page
      };

    case 'OPEN_FILTER_DRAWER':
      return { ...state, mobileFiltersOpen: true };

    case 'CLOSE_FILTER_DRAWER':
      return { ...state, mobileFiltersOpen: false };

    case 'TOGGLE_BRAND':
      return { 
        ...state, 
        selectedBrands: toggleItemInArray(state.selectedBrands, payload), 
        currentPage: 1 
      };

    case 'SET_PRICE_RANGE':
      return {
        ...state,
        // Use nullish coalescing to fall back to existing state
        minPrice: payload.minPrice ?? state.minPrice,
        maxPrice: payload.maxPrice ?? state.maxPrice,
        currentPage: 1,
      };

    case 'SET_SEARCH_QUERY':
      return { ...state, searchQuery: payload, currentPage: 1 };

    case 'SET_CURRENT_PAGE':
      return { ...state, currentPage: payload };

    case 'RESET_FILTERS':
      return {
        ...state,
        selectedCategory: 'all',
        minPrice: '',
        maxPrice: '',
        selectedBrands: [],
        searchQuery: '',
        currentPage: 1,
      };

    case 'CLEAR_SINGLE_PRODUCT':
      return { ...state, singleProduct: null };

    case 'TOGGLE_FILTER':
      return { ...state, filterSidebar: !state.filterSidebar };

    default:
      console.warn(`[ProductContext] Unhandled action type: ${type}`);
      return state;
  }
};

// 4. Context Creation
const ProductContext = createContext(null);

// 5. Provider Component
export const ProductProvider = ({ children }) => {
  const [state, dispatch] = useReducer(productReducer, initialState);

  // Memoize the context value to prevent unnecessary re-renders of consumers
  const contextValue = useMemo(() => ({ state, dispatch }), [state]);

  return (
    <ProductContext.Provider value={contextValue}>
      {children}
    </ProductContext.Provider>
  );
};

// 6. Custom Hook
export const useProductContext = () => {
  const context = useContext(ProductContext);
  
  if (!context) {
    throw new Error('useProductContext must be used within a ProductProvider component');
  }
  
  return context;
};
