import React from 'react';
import { useProductContext } from '../context/ProductContext';
import { Icon } from '@iconify/react';

const Pagination = ({ currentPage, totalItems, itemsPerPage }) => {
  const { dispatch } = useProductContext();

  const totalPages = Math.ceil(totalItems / itemsPerPage);

  if (totalPages <= 1) return null;

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      dispatch({ type: 'SET_CURRENT_PAGE', payload: page });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const getVisiblePages = () => {
    const pages = [];

    if (totalPages <= 10) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
      return pages;
    }

    pages.push(1);

    if (currentPage > 4) {
      pages.push('...');
    }

    const start = Math.max(2, currentPage - 1);
    const end = Math.min(totalPages - 1, currentPage + 1);

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (currentPage < totalPages - 3) {
      pages.push('...');
    }

    pages.push(totalPages);

    return pages;
  };

  return (
    <div className="flex justify-center py-6 px-4">
      <div className="flex items-center gap-1 overflow-x-auto scrollbar-hide">
        {/* Previous */}
        <button
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className={`
            flex items-center gap-1
            px-4 h-10
            border rounded-md
            text-sm font-medium
            whitespace-nowrap
            transition
            ${currentPage === 1
              ? 'text-gray-300 border-gray-200 cursor-not-allowed'
              : 'text-gray-700 border-gray-300 hover:bg-gray-50'
            }
          `}
        >
          <Icon icon="mdi:arrow-left" width="16" />
          Previous
        </button>

        {/* Page Numbers */}
        {getVisiblePages().map((page, index) =>
          page === '...' ? (
            <span
              key={`dots-${index}`}
              className="w-10 h-10 flex items-center justify-center text-gray-500"
            >
              ...
            </span>
          ) : (
            <button
              key={page}
              onClick={() => handlePageChange(page)}
              className={`
                w-10 h-10
                border
                rounded-md
                text-sm
                font-medium
                transition
                ${currentPage === page
                  ? 'bg-blue-500 border-blue-500 text-white'
                  : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                }
              `}
            >
              {page}
            </button>
          )
        )}

        {/* Next */}
        <button
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className={`
            flex items-center gap-1
            px-4 h-10
            border rounded-md
            text-sm font-medium
            whitespace-nowrap
            transition
            ${currentPage === totalPages
              ? 'text-gray-300 border-gray-200 cursor-not-allowed'
              : 'text-gray-700 border-gray-300 hover:bg-gray-50'
            }
          `}
        >
          Next
          <Icon icon="mdi:arrow-right" width="16" />
        </button>
      </div>
    </div>
  );
};

export default React.memo(Pagination);