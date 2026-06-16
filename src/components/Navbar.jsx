import React, { useState, useEffect } from 'react';
import { useProductContext } from '../context/ProductContext';
import { Icon } from '@iconify/react';
import { useNavigate, useLocation } from 'react-router-dom';
import useResponsive from '../hooks/useResponsive';
import useDebounce from '../hooks/useDebounce';

const Navbar = () => {
  const { state, dispatch } = useProductContext();
  const navigate = useNavigate();
  const location = useLocation();
  const { searchQuery } = state;
  const { deviceType } = useResponsive();

  // Local state for instant input feedback
  const [localSearch, setLocalSearch] = useState(searchQuery);

  // Debounced value — only updates after 500ms of inactivity
  const debouncedSearch = useDebounce(localSearch, 500);

  // Sync debounced value to Redux
  useEffect(() => {
    if (debouncedSearch !== searchQuery) {
      dispatch({ type: 'SET_SEARCH_QUERY', payload: debouncedSearch });
      if (location.pathname !== '/') {
        navigate('/');
      }
    }
  }, [debouncedSearch, dispatch, navigate, location.pathname, searchQuery]);

  // Sync Redux → local when navigating back (state preserved in Redux)
  useEffect(() => {
    setLocalSearch(searchQuery);
  }, [searchQuery]);

  const handleSearchChange = (e) => {
    setLocalSearch(e.target.value);
  };

  const handleClearSearch = () => {
    setLocalSearch('');
    dispatch({ type: 'SET_SEARCH_QUERY', payload: '' });
  };

  const handleMenuClick = () => {
    if (deviceType === 'mobile') {
      dispatch({ type: 'OPEN_FILTER_DRAWER' });
    } else {
      dispatch({ type: 'TOGGLE_FILTER' });
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-[#222f3f] text-white px-4 md:px-6 py-3 shadow-md border-b border-white/10">
      <div className="max-w-7xl mx-auto flex items-center gap-4">
        {/* Menu Toggle */}
        <button
          type="button"
          onClick={handleMenuClick}
          className="grid place-items-center rounded-2xl border border-white/10 bg-slate-900/70 p-3 text-white hover:bg-slate-800 transition cursor-pointer"
        >
          <Icon icon="mdi:menu" className="text-xl" />
        </button>

        {/* Logo */}
        <button
          type="button"
          onClick={() => navigate('/')}
          className="hidden sm:flex items-center gap-1.5 shrink-0 cursor-pointer bg-transparent border-none"
        >
          <Icon icon="mdi:shopping" className="text-2xl text-sky-400" />
          <span className="text-lg font-extrabold tracking-tight">
            Shop<span className="text-sky-400">Zone</span>
          </span>
        </button>

        {/* Search Input */}
        <div className="flex-1 min-w-0">
          <div className="relative mx-auto max-w-2xl">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
              <Icon icon="mdi:magnify" className="text-lg text=[1.7rem]" />
            </span>
            <input
              type="text"
              value={localSearch}
              onChange={handleSearchChange}
              placeholder="Search products..."
              className="w-full rounded-lg border border-slate-200 bg-white py-3 pl-12 pr-12 text-slate-800 text-sm shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 transition"
            />
            {localSearch && (
              <button
                type="button"
                onClick={handleClearSearch}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-800 cursor-pointer bg-transparent border-none"
              >
                <Icon icon="mdi:close-circle" className="text-lg" />
              </button>
            )}
          </div>
        </div>

        {/* Right Icons */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="grid place-items-center rounded-2xl border border-white/10 bg-slate-900/70 p-3 text-white hover:bg-slate-800 transition cursor-pointer"
          >
            <Icon icon="mdi:cart-outline" className="text-xl" />
          </button>
          <button
            type="button"
            className="hidden md:grid place-items-center rounded-2xl border border-white/10 bg-slate-900/70 p-3 text-white hover:bg-slate-800 transition cursor-pointer"
          >
            <Icon icon="mdi:heart-outline" className="text-xl" />
          </button>
          <button
            type="button"
            className="grid place-items-center rounded-2xl border border-white/10 bg-slate-900/70 p-3 text-white hover:bg-slate-800 transition cursor-pointer"
          >
            <Icon icon="mdi:account-circle-outline" className="text-xl" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
