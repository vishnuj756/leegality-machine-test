import React, { useState } from 'react';
import { useProductContext } from '../context/ProductContext';
import { Icon } from '@iconify/react';

const Filters = ({ uniqueBrands, categoriesLoading, categoriesError }) => {
  const { state, dispatch } = useProductContext();

  const {
    categories,
    selectedCategory,
    minPrice,
    maxPrice,
    selectedBrands,
    mobileFiltersOpen,
  } = state;

  // Local search input states
  const [brandSearch, setBrandSearch] = useState('');
  const [categorySearch, setCategorySearch] = useState('');

  // Handle price range inputs
  const handlePriceChange = (field, value) => {
    const sanitized = value.replace(/[^0-9]/g, '');
    dispatch({ type: 'SET_PRICE_RANGE', payload: { [field]: sanitized } });
  };

  const filteredBrands = uniqueBrands.filter((brand) =>
    brand?.toLowerCase().includes(brandSearch.toLowerCase())
  );

  return (
    <div className=" p-3 space-y-6">
      <div className="flex flex-col gap-3 pb-3 border-b border-slate-100">
        <div className="flex items-center justify-between">
          <h2 className="font-bold text-slate-900 text-base flex items-center gap-2">
            <Icon icon="mdi:filter-variant" className="text-lg text-sky-600" />
            Filters
          </h2>
          <button
            onClick={() => {
              dispatch({ type: 'RESET_FILTERS' });
              setBrandSearch('');
              setCategorySearch('');
              if (mobileFiltersOpen) dispatch({ type: 'CLOSE_FILTER_DRAWER' });
            }}
            className="text-xs font-semibold text-slate-500 hover:text-slate-700 flex items-center gap-1"
          >
            <Icon icon="mdi:filter-variant-remove" className="text-base" />
            Clear
          </button>
        </div>

        <div className="relative">
          <Icon icon="mdi:magnify" className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search categories..."
            value={categorySearch}
            onChange={(e) => setCategorySearch(e.target.value)}
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-xs text-slate-700 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500/20"
          />
        </div>
      </div>

      <div>
        <h3 className="font-bold text-slate-700 text-sm mb-3 flex items-center gap-1.5">
          <Icon icon="mdi:shape-outline" className="text-slate-400" />
          Category
        </h3>
        {categoriesLoading ? (
          <div className="space-y-2 pl-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-4 w-5/6 bg-slate-100 shimmer rounded" />
            ))}
          </div>
        ) : (
          <div className="max-h-56 overflow-y-auto space-y-2 pr-1">
            <label className="flex items-center gap-2 text-xs text-slate-700 rounded-xl px-2 py-2 bg-slate-50 border border-slate-200">
              <input
                type="checkbox"
                checked={selectedCategory === 'all'}
                onChange={() => dispatch({ type: 'SET_CATEGORY', payload: 'all' })}
                className="h-4 w-4 rounded border-slate-300 accent-sky-500"
              />
              All Categories
            </label>
            {categories
              .filter((cat) => cat.name.toLowerCase().includes(categorySearch.toLowerCase()))
              .map((cat) => (
              <label
                key={cat.slug}
                className="flex items-center gap-2 text-xs text-slate-700 rounded-xl px-2 py-2 bg-slate-50 border border-slate-200 capitalize"
              >
                <input
                  type="checkbox"
                  checked={selectedCategory === cat.slug}
                  onChange={() => dispatch({ type: 'SET_CATEGORY', payload: cat.slug })}
                  className="h-4 w-4 rounded border-slate-300 accent-sky-500"
                />
                {cat.name}
              </label>
            ))}
          </div>
        )}
      </div>

      <hr className="border-slate-100" />

      <div>
        <h3 className="font-bold text-slate-700 text-sm mb-3 flex items-center gap-1.5">
          <Icon icon="mdi:cash" className="text-slate-400" />
          Price Range ($)
        </h3>
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Min"
              value={minPrice}
              onChange={(e) => handlePriceChange('minPrice', e.target.value)}
              className="w-full text-xs bg-slate-50 border border-slate-200 focus:outline-none focus:ring-1 focus:ring-sky-500 focus:border-transparent rounded-lg py-2 px-3 pl-6 text-slate-800"
            />
            <span className="absolute left-2.5 top-2.5 text-[10px] text-slate-400 font-semibold">$</span>
          </div>
          <span className="text-slate-400 text-xs">-</span>
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Max"
              value={maxPrice}
              onChange={(e) => handlePriceChange('maxPrice', e.target.value)}
              className="w-full text-xs bg-slate-50 border border-slate-200 focus:outline-none focus:ring-1 focus:ring-sky-500 focus:border-transparent rounded-lg py-2 px-3 pl-6 text-slate-800"
            />
            <span className="absolute left-2.5 top-2.5 text-[10px] text-slate-400 font-semibold">$</span>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => {
          if (mobileFiltersOpen) dispatch({ type: 'CLOSE_FILTER_DRAWER' });
        }}
        className="w-full mt-4 bg-sky-600 text-white font-bold text-xs uppercase tracking-[0.08em] px-4 py-2 rounded-2xl shadow-sm hover:bg-sky-700 transition-colors"
      >
        Apply Filters
      </button>

      <hr className="border-slate-100" />

      <div>
        <h3 className="font-bold text-slate-700 text-sm mb-2 flex items-center gap-1.5">
          <Icon icon="mdi:tag-outline" className="text-slate-400" />
          Brand
        </h3>
        {uniqueBrands.length === 0 ? (
          <p className="text-xs text-slate-400 italic pl-1">No brands available</p>
        ) : (
          <div className="space-y-2">
            <div className="relative">
              <input
                type="text"
                placeholder="Search brands..."
                value={brandSearch}
                onChange={(e) => setBrandSearch(e.target.value)}
                className="w-full text-xs bg-slate-50 border border-slate-200 focus:outline-none focus:ring-1 focus:ring-sky-500 focus:border-transparent rounded-lg py-1.5 pl-8 pr-3 text-slate-700"
              />
              <Icon icon="mdi:magnify" className="absolute left-2.5 top-2 text-slate-400 text-sm" />
            </div>

            <div className="max-h-48 overflow-y-auto space-y-2 pr-1 pt-1">
              {filteredBrands.length === 0 ? (
                <p className="text-xs text-slate-400 italic pl-1">No brands match search</p>
              ) : (
                filteredBrands.map((brand) => {
                  const isChecked = selectedBrands.includes(brand);
                  return (
                    <label
                      key={brand}
                      className="flex items-center gap-2 px-1 py-0.5 text-xs text-slate-600 hover:text-slate-900 cursor-pointer select-none"
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => dispatch({ type: 'TOGGLE_BRAND', payload: brand })}
                        className="rounded border-slate-300 text-sky-500 focus:ring-sky-500 h-3.5 w-3.5 cursor-pointer accent-sky-500"
                      />
                      <span className="capitalize">{brand}</span>
                    </label>
                  );
                })
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default React.memo(Filters);
