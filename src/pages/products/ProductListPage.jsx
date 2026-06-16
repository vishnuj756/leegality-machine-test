import React, { useEffect, useState, useMemo } from 'react';
import { useProductContext } from '../../context/ProductContext';
import { fetchProductsAPI, fetchCategoriesAPI } from '../../services/productService';
import Filters from '../../components/Filters';
import ProductCard from '../../components/ProductCard';
import Pagination from '../../components/Pagination';
import { GridSkeleton } from '../../components/LoadingSkeleton';
import { Icon } from '@iconify/react';
import { useFetch } from '../../hooks/useFetch';

const filterProducts = (products, { minPrice, maxPrice, selectedBrands, searchQuery }) => {
  if (!products) return [];
  return products.filter((product) => {
    if (minPrice !== '' && product.price < Number(minPrice)) return false;
    if (maxPrice !== '' && product.price > Number(maxPrice)) return false;
    if (selectedBrands.length > 0 && !selectedBrands.includes(product.brand)) return false;
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase().trim();
      const matchesTitle = product.title?.toLowerCase().includes(query);
      const matchesDesc = product.description?.toLowerCase().includes(query);
      const matchesBrand = product.brand?.toLowerCase().includes(query);
      if (!matchesTitle && !matchesDesc && !matchesBrand) return false;
    }
    return true;
  });
};



const ProductListPage = () => {
  const { state, dispatch } = useProductContext();

  const {
    products,
    selectedCategory,
    minPrice,
    maxPrice,
    mobileFiltersOpen,
    itemsPerPage,
    currentPage,
    searchQuery,
    selectedBrands,
    filterSidebar,
  } = state;

  // Local State (per requirements — sort belongs to this component only)
  const [sortBy, setSortBy] = useState('default');

  // Fetch categories once on mount
  const { loading: categoriesLoading, error: categoriesError } = useFetch(
    fetchCategoriesAPI,
    (cats) => dispatch({ type: 'FETCH_CATEGORIES_SUCCESS', payload: cats }),
    [dispatch]
  );

  // Re-fetch products when category changes
  const { loading: productsLoading, error: productsError } = useFetch(
    () => fetchProductsAPI(selectedCategory),
    (prods) => dispatch({ type: 'FETCH_PRODUCTS_SUCCESS', payload: prods }),
    [dispatch, selectedCategory]
  );

  // Extract unique brands from current product set
  const uniqueBrands = useMemo(() => {
    if (!products) return [];
    return [...new Set(products.map((p) => p.brand).filter(Boolean))].sort();
  }, [products]);

  // Client-side filtering: search + brand + price
  const filteredProducts = useMemo(() => {
    return filterProducts(products, { minPrice, maxPrice, selectedBrands, searchQuery });
  }, [products, minPrice, maxPrice, selectedBrands, searchQuery]);



  // Pagination
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredProducts, currentPage, itemsPerPage]);

  return (
    <div className="min-h-screen bg-[#f0f2f5]">
      <div className="max-w-[1440px] mx-auto px-4 md:px-6 py-6">
        <div className="flex gap-6">

          {/* ═══════════════════════════════════════════
              LEFT SIDEBAR — Desktop (collapsible)
          ═══════════════════════════════════════════ */}
          <aside
            className={`hidden md:block shrink-0 transition-all duration-300 ease-in-out overflow-hidden ${filterSidebar ? 'w-0 opacity-0' : 'w-[280px] opacity-100'
              }`}
          >
            <div className="sticky  w-[280px]">
              <Filters
                uniqueBrands={uniqueBrands}
                categoriesLoading={categoriesLoading}
                categoriesError={categoriesError}
              />
            </div>
          </aside>

          {/* ═══════════════════════════════════════════
              RIGHT SECTION — Product Grid
          ═══════════════════════════════════════════ */}
          <main className="flex-1 min-w-0">



            {/* Content Area */}
            {productsLoading ? (
              <GridSkeleton count={8} />
            ) : productsError ? (
              /* ── Error State ── */
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
                  <Icon icon="mdi:alert-circle-outline" className="text-3xl text-red-500" />
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-2">Something went wrong</h3>
                <p className="text-sm text-slate-500 max-w-md">{productsError}</p>
              </div>
            ) : paginatedProducts.length === 0 ? (
              /* ── Empty State ── */
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-5">
                  <Icon icon="mdi:package-variant-closed-remove" className="text-4xl text-slate-400" />
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-2">No products found</h3>
                <p className="text-sm text-slate-500 max-w-md">
                  Try adjusting your filters or search query to find what you're looking for.
                </p>
              </div>
            ) : (
              <>
                {/* Product Grid */}
                <div className={`grid grid-cols-1 sm:grid-cols-2  ${filterSidebar ? 'lg:grid-cols-3 xl:grid-cols-4' : 'lg:grid-cols-3 xl:grid-cols-3'} gap-5 mb-8`}>
                  {paginatedProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>

                {/* Pagination */}
                <div className="flex justify-center pt-2">
                  <Pagination
                    currentPage={currentPage}
                    totalItems={filteredProducts.length}
                    itemsPerPage={itemsPerPage}
                  />
                </div>
              </>
            )}
          </main>
        </div>
      </div>

      {/* ═══════════════════════════════════════════
          MOBILE FILTER DRAWER (slide-over)
      ═══════════════════════════════════════════ */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex justify-end md:hidden">
          {/* Backdrop */}
          <div
            onClick={() => dispatch({ type: 'CLOSE_FILTER_DRAWER' })}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          />
          {/* Drawer Panel */}
          <div className="relative w-[320px] max-w-full h-full bg-white p-6 overflow-y-auto shadow-2xl animate-slide-in-right">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-bold text-slate-900">Filters</h2>
              <button
                onClick={() => dispatch({ type: 'CLOSE_FILTER_DRAWER' })}
                className="grid place-items-center w-9 h-9 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 transition cursor-pointer border-none"
              >
                <Icon icon="mdi:close" className="text-lg" />
              </button>
            </div>
            <Filters
              uniqueBrands={uniqueBrands}
              categoriesLoading={categoriesLoading}
              categoriesError={categoriesError}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductListPage;